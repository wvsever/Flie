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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 25b18636b17fd0faf6ea5077a192d45f03f72695"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 25b18636b17fd0faf6ea5077a192d45f03f72695"
 }
]
```

## lk-6de3eaea-96eb-485b-ad8a-5be9359918e4

- inputSha256: `3b74e8d87a3eb0f27cd86448339d373152004781e0921af6e0b1ab3380ebfb57`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6de3eaea-96eb-485b-ad8a-5be9359918e4","kind":"exception","title":"Permit-free acts decree art. 2.1, 11°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed for outbuildings detached from the main building and not intended for residence, including carports, in the side garden at least 3 m from the plot boundaries or in the rear garden at least 1 m from the plot boundaries (in the rear garden also on or against the boundary if built against an existing party wall that is not changed), with a total area of at most 40 m² per property including all existing detached outbuildings ('property' includes adjoining cadastral parcels of the same owner), at most 3.5 m high, the rainwater falling on them not drained off the property; the acts are carried out entirely within 30 m of the dwelling and not in a spatially vulnerable area other than a park area, with no permit-bound change of function and no change in the number of dwelling units","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt."},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder erecting garden sheds, carports or other detached outbuildings.","evidenceIds":["e1","e2"]},"action":{"text":"May erect detached outbuildings not intended for residence, including carports, without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"In the side garden at least 3 m from the plot boundaries, or in the rear garden at least 1 m from the plot boundaries; in the rear garden they may also stand on or against the plot boundary if built against an existing party wall that is not changed.","evidenceIds":["e2","e3"]},{"text":"Total area at most 40 m² per property, including all existing detached outbuildings; maximum height 3.5 m; the rainwater falling on them is not drained off the property.","evidenceIds":["e4"]},{"text":"The property (goed) is the cadastral parcel or parcels concerned (or, without a cadastral number, the land concerned); adjoining cadastral parcels with the same owner count as part of it (art. 1.1, 4°).","evidenceIds":["e5"]},{"text":"Carried out entirely within a radius of 30 m of the mainly permitted or deemed-permitted residential dwelling or business dwelling concerned (art. 2.2, 1°).","evidenceIds":["e6"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e8"]}],"exceptions":[{"text":"Not exempt in a spatially vulnerable area, except a park area (art. 2.2, 5°).","evidenceIds":["e7"]}],"quantities":[{"text":"3 m (side garden) and 1 m (rear garden) from the plot boundaries; 40 m² total per property; 3.5 m height; 30 m radius.","evidenceIds":["e2","e4","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 2.1 from 5 September 2026 and of art. 2.2 from 1 March 2026, each with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","'Spatially vulnerable area' (ruimtelijk kwetsbaar gebied) is not defined in art. 1.1 of this decree; the Flemish Spatial Planning Code defines 'ruimtelijk kwetsbare gebieden' in art. 1.1.2, 10°, for the application of that codex (archived vcro-codex, p-cbd7e860d2a5a3d63def2606), and its list includes park areas (parkgebieden). That the decree uses this definition is a reading, not stated in the decree.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 2.1 (items 5° to 11°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 2.1, 11° (detached outbuildings and carports). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44311a43-16ed-4519-bd6e-ccdd6460d09f","evidenceIds":["e2"],"note":"Atomic successor: art. 2.1, 11° (detached outbuildings and carports)."}]}
```

## lk-d3bc81f3-c1db-4419-b2c8-b108e5b6ee3c

- inputSha256: `363d47bd0d31af3ea1121b7895f12a7d48cf15c387cee724773682b892d33683`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (context), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (cited), flemish-permit-free-acts-decree-2010-07-16/p-8e12af729958e11f0e97f1e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3bc81f3-c1db-4419-b2c8-b108e5b6ee3c","kind":"exception","title":"Permit-free acts decree art. 12.1, 2° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to place a telecommunication installation on the outside of existing buildings or constructions, in the colour of the façade or construction or in a neutral, unobtrusive colour, if the installation does not rise above the building or construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"2° [1 de plaatsing van een installatie voor telecommunicatie aan de buitenkant van bestaande gebouwen of constructies, in de kleur van de gevel of de constructie, of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt;]1"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"(1)<BVR 2016-07-15/42, art. 29, 008; Inwerkingtreding : 29-09-2016>"}],"actor":{"text":"Telecom operators and the installers placing transmitting and receiving installations.","evidenceIds":["e1"]},"action":{"text":"May place a telecom installation on the outside of existing buildings or constructions without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is on the outside of existing buildings or constructions, in the colour of the façade or construction or in a neutral, unobtrusive colour, and does not rise above the building or construction.","evidenceIds":["e2"]}],"timing":[{"text":"According to Justel footnote (1), the wording of item 2° dates from the amendment marked (1), art. 29 of the Flemish Government decree of 15 July 2016 (BVR 2016-07-15/42), in force on 29 September 2016.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 12.1 from 22 November 2018 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Radiation standards for transmitting antennas (VLAREM II part 6) and any environmental permit for the installation's operation were not researched. Art. 11.9 (no exemption for acts on annex 1 of the EIA decree) is stated for arts. 11.1 to 11.8 only and is not applied to art. 12.1; the general art. 1.5 limit on acts needing an EIA does apply (companion proposition).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-24: split from lk-52495d4d-b9db-4f9c-bd54-aa40debd297c, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a3e832f6bd45509df9e81ed2) both found joined separately listed items of the article with distinct triggers and conditions (ATOMICITY). This record states art. 12.1, 2° (installation on the outside of existing buildings or constructions) only. Quotations re-checked against the archived Justel text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-52495d4d-b9db-4f9c-bd54-aa40debd297c","evidenceIds":["e2"],"note":"Atomic successor: art. 12.1, 2° (installation on the outside of existing buildings or constructions)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-6de3eaea-96eb-485b-ad8a-5be9359918e4)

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

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-6de3eaea-96eb-485b-ad8a-5be9359918e4)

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

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (context by lk-6de3eaea-96eb-485b-ad8a-5be9359918e4)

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

### flemish-permit-free-acts-decree-2010-07-16 p-8875e1801c927d596c64b197 (context by lk-6de3eaea-96eb-485b-ad8a-5be9359918e4)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-cc97b77cfc8a04a3df02d513 (cited by lk-6de3eaea-96eb-485b-ad8a-5be9359918e4)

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

### flemish-permit-free-acts-decree-2010-07-16 p-5e852954790032a399c3d2f7 (context by lk-6de3eaea-96eb-485b-ad8a-5be9359918e4)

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

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-6de3eaea-96eb-485b-ad8a-5be9359918e4)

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

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-6de3eaea-96eb-485b-ad8a-5be9359918e4)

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

### flemish-permit-free-acts-decree-2010-07-16 p-b3a030b9950e11441a623c65 (context by lk-d3bc81f3-c1db-4419-b2c8-b108e5b6ee3c)

```text
Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2.
----------
(1)<BVR 2018-09-28/07, art. 23, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2025-10-24/24, art. 84, 022; Inwerkingtreding : 01-12-2025>
HOOFDSTUK 12. - Telecommunicatie
```

### flemish-permit-free-acts-decree-2010-07-16 p-605c949c5f9e5c928b77d09d (cited by lk-d3bc81f3-c1db-4419-b2c8-b108e5b6ee3c)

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

### flemish-permit-free-acts-decree-2010-07-16 p-8e12af729958e11f0e97f1e9 (context by lk-d3bc81f3-c1db-4419-b2c8-b108e5b6ee3c)

```text
Art. 12.2.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de plaatsing van de volgende schotelantennes :
1° een schotelantenne met een maximale diameter van 80 centimeter, geplaatst op hellende daken achter de dakrand of tegen de achtergevel van gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur;
2° een schotelantenne met een maximale diameter van 120 centimeter, geplaatst op een plat dak, op voorwaarde dat de hoogte beperkt blijft tot 150 centimeter;
3° een schotelantenne met een maximale diameter van 120 centimeter, in de achtertuin, op voorwaarde dat de hoogte beperkt blijft tot 150 centimeter.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

