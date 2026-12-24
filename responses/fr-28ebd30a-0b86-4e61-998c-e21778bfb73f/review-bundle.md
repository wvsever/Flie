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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-e2c025ea-0afa-4b08-9f0f-b532009be713

- inputSha256: `ad48d14082233b92e026b17071a380b5b11e632765342bed4ec9f5667d180704`
- dependencyDigests: `{}`
- passages: flemish-permit-function-changes-decree-2000-04-14/p-95a161bf10fea659a2ec65e5 (context), flemish-permit-function-changes-decree-2000-04-14/p-60c6805fc434bec818b3f052 (cited), flemish-permit-function-changes-decree-2000-04-14/p-3b72e2a9abdcbc950c4ac101 (cited), flemish-permit-function-changes-decree-2000-04-14/p-edab6e8420b95da4730947d2 (cited), flemish-permit-function-changes-decree-2000-04-14/p-eddf9d6f2ce57bf83b2c3ef1 (context), flemish-permit-function-changes-decree-2000-04-14/p-2ce78a5c1a1b0ae2edb69986 (cited), flemish-permit-function-changes-decree-2000-04-14/p-95e3bd8ef4dfb2aa1c35b644 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-83071c8a245e25a72d5d8ba5 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-d8f1965fd41d3549d869bd89 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-01f3451f37685cba5383ab62 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-0c8063a1ad7f92270adf7575 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-90a8f0e2cc1c29fb75a168d7 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-d79192081c539466771db15e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-66fb8ed275e13f9eb47e4e27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-45fa62d45d468a32cb9e75ae (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-ba59975285746dbdc3d93c41 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-a6815242aed29e097b6ef95e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-b96fd09345b8d4b3b29cbca2 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-000fb21dcd7d7fa6b24ebae2 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-3f9d3840f6bc7c844b33904f (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-0f5ad8fe58a68d98104d64ce (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-9e62d66272d0efde347aca6c (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-e26148ef6ef9aa5dd8439b31 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e2c025ea-0afa-4b08-9f0f-b532009be713","kind":"obligation","title":"Flemish government decree of 14 April 2000 setting the permit-requiring function changes, art. 2 (version from 28 July 2025) and art. 6: an environmental permit for urban planning acts is needed when one of ten listed main functions of a built immovable property (housing; residential recreation; day recreation including sport; agriculture and horticulture in the broad sense; retail; dancing, restaurant and café; office, services and liberal professions; industry and business; community and public utility facilities; military) is wholly or partly changed into another listed main function; no permit is needed for a change to the military function in areas marked as military domain for installations or buildings of military strategic importance, or for a change to temporary grouped emergency shelter under listed conditions; a permit is always needed for an operator's dwelling at an agricultural or industrial building whose new main function no longer has a link with the operation after transfer of a real right; complementary functions in a dwelling building in a residential area are exempt where housing stays the main function and the complementary function covers less floor area than housing and at most 100 square metres and does not conflict with the listed regulations, plans and permits; under art. 7.3 of the permit-free acts decree of 16 July 2010 no permit is needed for a temporary change of the main function of an existing, mainly permitted or deemed-permitted building not exceeding four periods of thirty consecutive days per calendar year, or for a temporary change of a building regularly used for youth work into temporary overnight accommodation for youth under three conditions, both only within the general limits of arts. 1.2 to 1.6 of that decree (no conflict with urban planning regulations, express permit conditions, municipal spatial implementation plans, special plans or recent parcelling permits; not where an environmental impact report, appropriate assessment or mobility study is required; not in listed watercourse strips, ditch easement zones or bank zones; heritage and archaeology rules still apply); the decree entered into force on 1 May 2000","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"§ 1. Een omgevingsvergunning voor stedenbouwkundige handelingen is nodig als een van de volgende hoofdfuncties van een bebouwd onroerend goed geheel of gedeeltelijk wordt gewijzigd in een andere hierna vermelde hoofdfunctie."},{"id":"e2","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"1° wonen;\n2° verblijfsrecreatie;\n3° dagrecreatie, met inbegrip van sport;\n4° land- en tuinbouw in de ruime zin;\n5° detailhandel;\n6° dancing, restaurant en café;\n7° kantoorfunctie, dienstverlening en vrije beroepen;\n8° industrie en bedrijvigheid;\n9° gemeenschapsvoorzieningen en openbare nutsvoorzieningen;\n10° militaire functie."},{"id":"e3","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is evenwel niet vereist in gebieden die op de plannen van aanleg of op de uitvoeringsplannen aangegeven zijn als militair domein, als de hoofdfunctie van een bebouwd onroerend goed geheel of gedeeltelijk wordt gewijzigd van een hoofdfunctie, vermeld in het eerste lid, 1° tot 9°, naar de hoofdfunctie militaire functie, voor zover het gaat om installaties of gebouwen van militair strategisch belang."},{"id":"e4","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is evenmin vereist als de hoofdfunctie van een bebouwd onroerend goed geheel of gedeeltelijk wordt gewijzigd van een van de in het eerste lid opgesomde hoofdfuncties naar een hoofdfunctie die bestaat uit noodopvang, als aan al de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"1° het betreft gegroepeerde opvang van asielzoekers, daklozen, burgers van wie de woning onbewoonbaar is of personen die tijdelijk beschermd worden"},{"id":"e6","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"2° onvoorziene omstandigheden geven aanleiding tot een dringende opvangbehoefte;\n3° de opvang is nodig om humanitaire redenen;"},{"id":"e7","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"a) in geval van personen die tijdelijk beschermd worden als vermeld in punt 1°, voor een periode tot maximaal zes maanden na de beëindiging van de tijdelijke bescherming;"},{"id":"e8","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"b) in geval van asielzoekers, daklozen en burgers van wie de woning onbewoonbaar is als vermeld in punt 1°, voor een totale duur van maximaal drie jaar."},{"id":"e9","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-3b72e2a9abdcbc950c4ac101","versionId":"1529277","versionStart":"2025-07-28","quote":"§ 2. Een omgevingsvergunning voor stedenbouwkundige handelingen is steeds nodig als het onroerende bebouwde goed een exploitatiewoning bij een gebouw dat onder de functiecategorie \"land- en tuinbouw in de ruime zin\" of \"industrie en bedrijvigheid\" valt, betreft en de nieuwe hoofdfunctie na overdracht van enig zakelijk recht geen binding meer heeft met de al dan niet beëindigde exploitatie."},{"id":"e10","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-edab6e8420b95da4730947d2","versionId":"1529277","versionStart":"2025-07-28","quote":"§ 3. Vrijgesteld van deze omgevingsvergunning voor stedenbouwkundige handelingen is het in een woongebouw uitoefenen van functies, complementair aan het wonen, zoals kantoorfunctie, dienstverlening en vrije beroepen, verblijfsrecreatie, detailhandel, restaurant, café en bedrijvigheid, mits aan alle van de volgende vereisten voldaan is:"},{"id":"e11","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-edab6e8420b95da4730947d2","versionId":"1529277","versionStart":"2025-07-28","quote":"1° het woongebouw is gelegen in een woongebied of in een daarmee vergelijkbaar gebied;\n2° de woonfunctie blijft behouden als hoofdfunctie;\n3° de complementaire functie beslaat een geringere oppervlakte dan de woonfunctie met een totale maximale vloeroppervlakte van 100 vierkante meter;"},{"id":"e12","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-edab6e8420b95da4730947d2","versionId":"1529277","versionStart":"2025-07-28","quote":"4° de complementaire functie is niet strijdig met de voorschriften van stedenbouwkundige verordeningen, bouwverordeningen, verkavelingsverordeningen, gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg, minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden."},{"id":"e13","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-2ce78a5c1a1b0ae2edb69986","versionId":"1032482","quote":"Dit besluit treedt in werking op 1 mei 2000."},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-83071c8a245e25a72d5d8ba5","versionId":"1285455","versionStart":"2017-02-23","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, als de tijdelijke functiewijziging een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschrijdt."},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-83071c8a245e25a72d5d8ba5","versionId":"1285455","versionStart":"2017-02-23","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, waar op regelmatige basis aan jeugdwerk wordt gedaan, naar tijdelijke overnachtingsplaats voor jeugd, als aan al volgende voorwaarden is voldaan:"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-83071c8a245e25a72d5d8ba5","versionId":"1285455","versionStart":"2017-02-23","quote":"1° het jeugdwerk wordt georganiseerd door een lokaal jeugdwerkinitiatief als bedoeld in artikel 9, § 3, tweede lid, van het decreet van 20 januari 2012 houdende een vernieuwd jeugd- en kinderrechtenbeleid;\n2° het lokaal jeugdwerkinitiatief is aangesloten bij een landelijk georganiseerde jeugdvereniging, erkend met toepassing van artikel 9, § 2, van het voormelde decreet;\n3° het jeugdwerk wordt voornamelijk georganiseerd voor jongeren tot en met zestien jaar."},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-83071c8a245e25a72d5d8ba5","versionId":"1285455","versionStart":"2017-02-23","quote":"Op de eerste dag van de functiewijziging begint de periode van dertig dagen te lopen, ongeacht of de functiewijziging de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet."},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-d7a4fccf269555d4f8f83cd0","versionId":"1278933","versionStart":"2016-06-01","quote":"De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, cultuurhistorische landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt, en de regelgeving inzake archeologie."},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-90a8f0e2cc1c29fb75a168d7","versionId":"1354741","versionStart":"2018-11-22","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg, minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening."},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0c8063a1ad7f92270adf7575","versionId":"1299054","versionStart":"2016-09-29","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e22","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen die volledig of gedeeltelijk zijn gelegen in:\n1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;\n2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;\n3° een afgebakende oeverzone"},{"id":"e23","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"in opdracht van of na goedkeuring of machtiging van de beheerder van de waterloop of gracht"},{"id":"e24","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen"},{"id":"e25","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-60c6805fc434bec818b3f052","versionId":"1529277","versionStart":"2025-07-28","quote":"4° de opvang is tijdelijk:"},{"id":"e26","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-000fb21dcd7d7fa6b24ebae2","versionId":"1158319","versionStart":"2010-12-01","quote":"In het opschrift van het besluit van de Vlaamse Regering van 14 april 2000 tot bepaling van de vergunningsplichtige functiewijzigingen"},{"id":"e27","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-3f9d3840f6bc7c844b33904f","versionId":"1158320","versionStart":"2010-12-01","quote":"In hetzelfde besluit worden de volgende artikelen opgeheven :\n1° artikel 1, gewijzigd bij de besluiten van de Vlaamse Regering van 26 april 2002 en 1 september 2006;\n2° artikel 3, gewijzigd bij de besluiten van de Vlaamse Regering van 26 april 2002, 1 september 2006, 7 maart 2008 en 5 september 2008;\n3° artikel 4, vervangen bij het besluit van de Vlaamse Regering van 1 september 2006."},{"id":"e28","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-e26148ef6ef9aa5dd8439b31","versionId":"1158323","versionStart":"2010-12-01","quote":"Dit besluit treedt in werking op 1 december 2010."}],"actor":{"text":"Whoever wholly or partly changes the main function of a built immovable property in the Flemish Region (the article names no actor).","evidenceIds":["e1"]},"action":{"text":"An environmental permit for urban planning acts is needed for a change from one listed main function to another.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The main functions are: housing; residential recreation; day recreation, including sport; agriculture and horticulture in the broad sense; retail; dancing, restaurant and café; office, services and liberal professions; industry and business; community and public utility facilities; military function.","evidenceIds":["e2"]},{"text":"A permit is always needed when the property is an operator's dwelling at a building in the category agriculture and horticulture in the broad sense or industry and business, and the new main function no longer has a link with the operation, ended or not, after transfer of any real right.","evidenceIds":["e9"]}],"exceptions":[{"text":"No permit for a change from a main function in 1° to 9° to the military function in areas marked as military domain on the plans, for installations or buildings of military strategic importance.","evidenceIds":["e3"]},{"text":"No permit for a change to emergency shelter when all conditions are met: grouped shelter of asylum seekers, homeless people, citizens whose dwelling is uninhabitable or persons temporarily protected under arts. 57/29 to 57/36 of the Act of 15 December 1980 on foreigners; an urgent need caused by unforeseen circumstances; shelter needed for humanitarian reasons; and the shelter is temporary, within the periods stated under timing.","evidenceIds":["e4","e5","e24","e6","e25","e7","e8"]},{"text":"Exempt: exercising functions complementary to housing (such as office, services and liberal professions, residential recreation, retail, restaurant, café and business) in a dwelling building in a residential or comparable area, where housing stays the main function, the complementary function covers less floor area than housing and at most 100 square metres in total, and it does not conflict with the listed regulations, plans and parcelling or environmental permits for parcelling less than fifteen years old.","evidenceIds":["e10","e11","e12"]},{"text":"Permit-free acts decree art. 7.3, first subparagraph: no permit is needed for a temporary change of the main function of an existing, mainly permitted or deemed-permitted building if it does not exceed four periods of thirty consecutive days per calendar year; each period starts on the first day of the change, whether or not the change lasts the full thirty days, and periods may follow each other but not overlap. Subject to the general limits of the permit-free acts decree stated in the last exception.","evidenceIds":["e14","e17"]},{"text":"Permit-free acts decree art. 7.3, second subparagraph: no permit is needed for a temporary change of an existing, mainly permitted or deemed-permitted building regularly used for youth work into temporary overnight accommodation for youth, if the youth work is organised by a local youth-work initiative, that initiative is affiliated to a recognised nationally organised youth association, and the youth work is mainly for young people up to and including sixteen. Subject to the same general limits of the permit-free acts decree.","evidenceIds":["e15","e16"]},{"text":"General limits of the permit-free acts decree of 16 July 2010 on both art. 7.3 exemptions: art. 1.2, the decree applies without prejudice to other rules, in particular on protected monuments, protected town and village views, cultural-historical landscapes and archaeological sites, which have their own system of authorisations, and on archaeology; art. 1.3, it applies only where the acts do not conflict with regional, provincial or municipal urban planning regulations or the express conditions of environmental permits for urban planning acts; art. 1.4, only where they do not conflict with municipal spatial implementation plans, special plans of aanleg, or parcelling permits or environmental permits for parcelling less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code; art. 1.5, it does not apply to acts for which an environmental impact report, an appropriate assessment or a mobility study must be drawn up; art. 1.6, it does not apply to acts wholly or partly in a five-metre strip from the top of the bank of classified watercourses or their bed, the easement zone along ditches of general interest, or a delimited bank zone, except acts carried out by, on behalf of or with the approval or authorisation of the manager of the watercourse or ditch (or demolition acts under its chapter 13).","evidenceIds":["e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"The decree entered into force on 1 May 2000.","evidenceIds":["e13"]},{"text":"Emergency shelter: for temporarily protected persons up to six months after the end of temporary protection; for asylum seekers, homeless people and citizens whose dwelling is uninhabitable at most three years in total.","evidenceIds":["e7","e8"]},{"text":"Arts. 1, 3 and 4 of the decree of 14 April 2000 were repealed by art. 14.2 of the permit-free acts decree of 16 July 2010, which entered into force on 1 December 2010.","evidenceIds":["e26","e27","e28"]}],"quantities":[{"text":"Complementary function: less floor area than housing, at most 100 square metres in total.","evidenceIds":["e11"]},{"text":"Parcelling permits and environmental permits for parcelling less than fifteen years old are among the instruments the complementary function may not conflict with.","evidenceIds":["e12"]},{"text":"Temporary function change: at most four periods of thirty consecutive days per calendar year.","evidenceIds":["e14"]},{"text":"Permit-free acts decree art. 1.4: parcelling permits and environmental permits for parcelling less than fifteen years old (not on the municipal list) are among the instruments the art. 7.3 exemptions may not conflict with; art. 1.6: a five-metre strip from the top of the bank of classified watercourses.","evidenceIds":["e20","e22"]}],"limitations":["9 December 2026 follow-up of lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd (the list of permit-requiring function changes referred to in art. 4, 5°, of the decree of 23 May 2003). Passages read: all passages of flemish-permit-function-changes-decree-2000-04-14: art. 2, §§ 1-3 (p-60c6805fc434bec818b3f052, p-3b72e2a9abdcbc950c4ac101, p-edab6e8420b95da4730947d2), art. 5, §§ 1-3, art. 6 and art. 7; arts. 1, 3 and 4 appear only as '...' in the archived Codex text (versions from 1 December 2010) because art. 14.2 of the permit-free acts decree of 16 July 2010 repealed them from 1 December 2010 (its art. 15.1).","Source: Codex Vlaanderen consolidated text of the Flemish government decree of 14 April 2000. Art. 2 is quoted in the version in force from 28 July 2025; earlier versions are not archived, the amending decrees were not identified and the changes were not compared. Force on 9 December 2026 not verified beyond the archived version.","Whether this decree is the list referred to in art. 4, 5°, of the decree of 23 May 2003 is a reading: that article speaks of a list 'op te stellen' by the Flemish government and names no instrument. How art. 2 interacts with the Flemish Spatial Planning Code, the decree on acts exempt from a permit and other permit rules was not researched; whether a given change needs a permit, or involves a construction problem or a stability change, is not decided here. The repeals in art. 5 are in lk-8ed02982-9ce2-4a39-8fc7-c392d497b816.","For Flie: Flie does not decide whether a change of function needs a permit or an architect. A project or site may record the permit reference and the company's or the architect's own assessment as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-15: two blind Opus initial reviews (run-lr5-opus-w5-7e13-a and -b) found the art. 7.3 exemptions of the permit-free acts decree of 16 July 2010 missing; they are added from the Codex Vlaanderen version from 23 February 2017 (flemish-permit-free-acts-decree-2010-07-16-codex, no end date in the archive; the Justel copy shows the same text, with the second subparagraph still saying 'stedenbouwkundige vergunning'). The other exemptions of that decree and those of the Flemish Spatial Planning Code were not checked for this record. The architect-exemption rule (decree of 23 May 2003, art. 4, 5°) was removed from the conditions: it answers a different question (whether an architect is needed) and is stated in lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd. Arts. 1, 3 and 4 of the decree of 14 April 2000 were repealed from 1 December 2010; the archived decree contains no definitions of the listed main functions, and none were researched elsewhere. Art. 2 § 2 (operator dwelling) is kept as a condition: it qualifies the same permit duty for the same change of function and is not split.","LR5 improvement 2026-12-15: two blind Opus final reviews (run-lr5-opus-w5-7e132-fin-a and -b) found the art. 7.3 exemptions stated without the general limits of the permit-free acts decree of 16 July 2010; arts. 1.2 to 1.6 of that decree (Codex versions from 1 June 2016, 23 February 2017, 22 November 2018, 29 September 2016 and 1 January 2025, no end date in the archive) are added to the title and the exceptions. The statements that arts. 1, 3 and 4 of the decree of 14 April 2000 were not read are corrected: art. 14.2 of the decree of 16 July 2010 repealed them from 1 December 2010. The emergency-shelter exception now names the statutory basis of temporary protection (arts. 57/29 to 57/36 of the Act of 15 December 1980) and states condition 4° (temporary shelter) explicitly. How arts. 1.3 and 1.4 apply to a mere change of function, and whether a given location falls within art. 1.6, are not decided here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-28","evidenceIds":["e1","e9","e10"],"note":"Latest start among the quoted parts: art. 2 of the Flemish government decree of 14 April 2000 on function changes stands in its Codex version from 28 July 2025. The quoted articles of the permit-free acts decree of 16 July 2010 stand in versions from 1 January 2025 or earlier. The amending decree behind the 2025 version was not identified. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8963d75-a18c-48ba-ac62-115169a0138b

- inputSha256: `1c77be9779c03267b66f15fd637c45ad79ba5c6a4b6cc901e3f74c5d5e989965`
- dependencyDigests: `{}`
- passages: flemish-social-supervision-amendment-decree-2023-10-27/p-2eb505c2dfddf3b2df0ab9d9 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-34b79d2606ed83d6a7980276 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-89e1152178f729ecb31a4f58 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-8095ef04504b79054e1ff000 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-4850a00d0dfa9caa77eaaab2 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-386eb0535ffd1a70e846ea91 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-fa1d542ac38580a180ce8b8c (context), flemish-social-supervision-amendment-decree-2023-10-27/p-c607e6fe65e626959511db39 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-9f4c27cd412b82bfefc07df0 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8963d75-a18c-48ba-ac62-115169a0138b","kind":"amendment","title":"Decree of 27 October 2023, art. 8: social supervision decree art. 13/6 extended to misleading intermediaries and to self-employed foreign nationals","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-34b79d2606ed83d6a7980276","quote":"Art. 8. In artikel 13/6 van hetzelfde decreet, ingevoegd bij het decreet van 23 december 2016, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-34b79d2606ed83d6a7980276","quote":"c) een werkgever en de vermelde autoriteiten en waarbij daden zijn gesteld die hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de vermelde autoriteiten op een dwaalspoor kunnen brengen.\""},{"id":"e3","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-34b79d2606ed83d6a7980276","quote":"van de voormelde wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan.\""},{"id":"e4","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-4850a00d0dfa9caa77eaaab2","quote":"Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt."},{"id":"e5","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-c607e6fe65e626959511db39","quote":"Inwerkingtreding : 10 december 2023"},{"id":"e6","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"}],"actor":{"text":"Persons sanctioned administratively under art. 13/6 of the Flemish social supervision decree of 30 April 2004 (intermediaries, and chain parties in §5).","evidenceIds":["e1"]},"action":{"text":"§4, 4° is replaced to cover acting between a foreign national and an employer or the authorities, or between an employer and the authorities, with misleading acts; §5 references are extended to arts. 12/1, §1 and 12/2 of the Act and art. 22, 1° of the decree of 15 October 2021 (self-employed foreign nationals).","evidenceIds":["e2","e3"]},"timing":[{"text":"Art. 8, 2° (the §5 change) enters into force on a date set by the Flemish Government; art. 8, 1° is not listed in art. 15 and so follows the general entry into force of the decree.","evidenceIds":["e4"]}],"limitations":["Research package rq-38bd92f62c2853583c78ea399cb65086; Flemish decree of 27 October 2023 amending the Act of 30 April 1999, the social supervision decree of 30 April 2004 and other decrees (Vlaamse Codex HTML of the published text, Belgisch Staatsblad 30 November 2023), art. 8.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The content of art. 13/6 (fine amounts) was not read; the government decree of 26 April 2024 sets 1 January 2026 for art. 8, 2°.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-social-supervision-amendment-decree-2023-10-27 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5","e6","e7","e8"],"note":"Start of art. 8, 2°, of the decree of 27 October 2023, the later of its two parts: the Flemish Government first set 1 January 2025 and then replaced 2025 by 2026. Art. 8, 1°, already applies since 10 December 2023. Later amendments of art. 13/6 were not checked."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5

- inputSha256: `4a13f534e7234e470a4fb262ad936bb80f1d4e603114b502cf82575023504939`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (context), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (cited), flemish-vlarel-2010/p-1020ee5bc78e63a4e05c73a1 (context), flemish-dabm-decree-1995/p-ca6d3938a4e0cf3048fc10b2 (context), flemish-dabm-decree-1995/p-0128c32a44cf25f3683d516c (cited), flemish-dabm-decree-1995/p-1b704643deced24823b3b0cd (context), flemish-dabm-decree-1995/p-0b802a5822ce916ea7113438 (context), flemish-dabm-decree-1995/p-7e8eff7bd9138c8a1c61406c (cited), flemish-dabm-decree-1995/p-d37322f1abba79f7b0b5e380 (context), flemish-dabm-decree-1995/p-4d126f591b7c502832ded422 (context), flemish-dabm-decree-1995/p-cfa6b7df65da7899d31c0aee (cited), flemish-dabm-decree-1995/p-4f857b82e234371549086bb4 (context), flemish-dabm-decree-1995/p-cbeb6b395b31cc6ea6619737 (context), flemish-dabm-decree-1995/p-9bc854bf58775971295099e9 (cited), flemish-dabm-decree-1995/p-d1db74dd11ecb1e09e6a66ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5","kind":"reference","title":"VLAREL art. 58 still refers for supervision, administrative enforcement and safety measures to chapters III, IV and VII of title XVI of the decree of 5 April 1995, whose articles the Codex shows without text from 1 April 2026, except art. 16.4.19 on the enforcement college","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"ART. 58. (vanaf 2011-01-01)"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-0128c32a44cf25f3683d516c","versionStart":"2026-04-01","quote":"ART. 16.3.1. (vanaf 2026-04-01)\n..."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-7e8eff7bd9138c8a1c61406c","versionStart":"2026-04-01","quote":"ART. 16.4.1. (vanaf 2026-04-01)\n..."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-cfa6b7df65da7899d31c0aee","versionStart":"2026-04-01","quote":"ART. 16.7.1. (vanaf 2026-04-01)\n..."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-9bc854bf58775971295099e9","versionStart":"2026-04-01","versionEnd":"2999-12-31","quote":"Er wordt een handhavingscollege opgericht."}],"actor":{"text":"The supervisors and enforcement authorities for VLAREL. Which authorities these are since 1 April 2026 is UNKNOWN here.","evidenceIds":["e1"]},"action":{"text":"Art. 58 says that supervision and administrative enforcement are carried out, and safety measures taken, under chapters III, IV and VII of title XVI of the decree of 5 April 1995. From 1 April 2026 those chapters no longer hold these rules in the archived consolidation of that decree.","evidenceIds":["e1","e3","e4","e5"]},"timing":[{"text":"The archived text of art. 58 is dated from 1 January 2011 and shows no end date.","evidenceIds":["e2"]},{"text":"From 1 April 2026 the archived consolidation of the decree of 5 April 1995 shows the articles of chapters III, IV and VII of title XVI without text; arts. 16.3.1, 16.4.1 and 16.7.1 are quoted as examples. Art. 16.4.19 on the enforcement college keeps its text.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Which rules replace the emptied chapters for VLAREL is UNKNOWN. How art. 58 works beside the Flemish enforcement framework decree of 14 July 2023 and the enforcement decree of 23 May 2025 was not verified. Do not rely on this record for current powers or sanctions.","Some articles of chapter IV lost their text before 1 April 2026. The consolidation also shows versions of arts. 16.4.7 and 16.4.19 dated from 1 January 3000; what that date means is not explained in the text read.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-631d9121-aeec-4d2e-9507-653e896cea07; this record states only the enforcement rules that VLAREL art. 58 refers to.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-631d9121-aeec-4d2e-9507-653e896cea07","evidenceIds":["e1"],"note":"Atomic successor: the enforcement rules that VLAREL art. 58 refers to."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e3","e4","e5"],"note":"Latest start of the parts: arts. 16.3.1, 16.4.1 and 16.7.1 of the DABM decree of 5 April 1995 are archived in the versions that start on 1 April 2026. Art. 58 of VLAREL is older, and an earlier version of the DABM chapters applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1b03d918-10ed-4611-b81c-40d385874420

- inputSha256: `3df6c224b6269e9e719d20680e90a647dacf7a894ed98d8c089954a80403db0b`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (cited), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-79cff4229780f473ec515fbb (context), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (cited), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1b03d918-10ed-4611-b81c-40d385874420","kind":"reference","title":"VLAREL art. 55, § 1/1: the recognition of a laboratory under art. 6, 5°, a), for a subdomain of a package lapses when the minister no longer sets that subdomain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-a2f55c5bc4aae5cbaf3e09c5","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5e66257c3c50671a5a39ea76","versionStart":"2027-01-01","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°, a).","evidenceIds":["e1"]},"action":{"text":"Loses the recognition for a subdomain of a package by operation of law.","evidenceIds":["e1"]},"conditions":[{"text":"The subdomain is no longer set by the minister.","evidenceIds":["e1"]}],"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same sentence.","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The ministerial decisions that set the subdomains were not read.","The record does not show that any laboratory is recognised.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the lapse for a subdomain of a laboratory (§ 1/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the lapse for a subdomain of a laboratory (§ 1/1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e3"],"note":"Start of the version of art. 55 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. The version from 1 January 2027 keeps the quoted wording."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a

- inputSha256: `8c54fba86dfb62b5f80b57eab1e8e160bd3fee024585c491c714d5d832d912cb`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (cited), flemish-vlarel-2010/p-c59e8ec2abe1a2f8560d0dcb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a","kind":"obligation","title":"VLAREL art. 55, § 4: the competent division informs the person of the suspension or lapse of the recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-90bb5697c77a526a3d608f02","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-ee65ef8e6b5eb45aab9672b2","versionStart":"2027-01-01","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."}],"actor":{"text":"The competent division.","evidenceIds":["e1"]},"action":{"text":"Informs the person of the suspension or the lapse by operation of law of the recognition.","evidenceIds":["e1"]},"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same sentence.","evidenceIds":["e2","e3"]}],"limitations":["The paragraph states no period or form for the information, and does not make the lapse depend on it.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the duty of the competent division to inform (§ 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the duty of the competent division to inform (§ 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e3"],"note":"Start of the version of art. 55 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. The version from 1 January 2027 keeps the quoted wording."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-253a81e8-61cd-470c-af0b-98a65d0cf544

- inputSha256: `32556e3444f7eea2918205f70fe8fb11f8353acd7f93614e905070d92ff30a72`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-21e809de639142ac5015ab75 (context), flemish-vlarel-2010/p-9d664c85229c7e0f3cec31bc (cited), flemish-vlarel-2010/p-63cc7b45f86e0cae2ea3795a (context), flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (context), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (cited), flemish-vlarel-2010/p-22bcfafe5ee0b32b7c9ec273 (context), flemish-vlarel-2010/p-973ef77545704b99a006f985 (context), flemish-vlarel-2010/p-c2e52a9041e9e6698f0693f9 (cited), flemish-vlarel-2010/p-1d38b99ade3ee9fdcc16de03 (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (context), flemish-vlarel-2010/p-aed38ff61fc47a975f6c7f93 (cited), flemish-vlarel-2010/p-f18698fe15aea237113d4cd9 (context), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (context), flemish-vlarel-2010/p-51b97d46d0a78c39a0e3e32e (cited), flemish-vlarel-2010/p-eec6b26d15613f505dd4f0a5 (context), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-7a638b41063392e22465d023 (context), flemish-vlarel-2010/p-396accb1a31fa2a2c575874f (cited), flemish-vlarel-2010/p-f8e0d81f68f9bcd790a21191 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-fde56b28a1cff9f1f50d0f17 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-5d04eb0b383c6b31cff47666 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-d4321230bb365cd07d0fc5d8 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-c88c0c78b9ffa72441812fcf (context), eu-fgas-certification-implementing-regulation-2024-2215/p-05f1d5c0bc796a1f9906f534 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-49e856619f4aeff8f9e64d93 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-6ec293cc9b28631d9ff0d24a (context), flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-253a81e8-61cd-470c-af0b-98a65d0cf544","kind":"obligation","title":"VLAREL arts. 6, 2°, e), 4, 55°, 8, 17/1, 32, §§ 2 and 3, and 40/1, 1° (wording from 26 November 2022; arts. 4 and 32 from 2 March 2025; art. 6 from 11 December 2026): a refrigeration technician (koeltechnicus) of category I, II, III or IV is recognised by right as a natural person holding a certificate of competence in refrigeration of that category from a recognised training centre, or a valid certificate obtained in another Belgian region or EEA state under art. 4 of Regulation (EU) 2015/2067; the recognition by right takes effect only on the date its use is notified to the competent department with the identification data of annex 19, and does not apply to a person who does not meet the general recognition conditions of art. 8; VLAREL links each category to the activities of art. 3(2)(a) to (d) of Regulation 2015/2067, which Implementing Regulation (EU) 2024/2215 repealed and replaced by certificate types A1, A2, B, C, D and E, so how the categories map to activities under current EU law is unknown","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-9d664c85229c7e0f3cec31bc","versionStart":"2022-11-26","quote":"1° een natuurlijke persoon zijn;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-9d664c85229c7e0f3cec31bc","versionStart":"2022-11-26","quote":"2° in het bezit zijn van een certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/6, § 1."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;\nb) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-7fc6019a34d12a819c34a36c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"1° die in het bezit is van een certificaat van categorie I, II, III of IV mag de volgende werkzaamheden uitvoeren aan stationaire koelinstallaties of warmtepompen met zowel gefluoreerde broeikasgassen als ozonlaagafbrekende stoffen of aan koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten :"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-9d664c85229c7e0f3cec31bc","versionStart":"2022-11-26","quote":"Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, legt de koeltechnicus een bewijs voor dat hij geslaagd is voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen als vermeld in artikel 40/1, 4°;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-51b97d46d0a78c39a0e3e32e","versionStart":"2024-07-01","quote":"een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;\nc) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;\nd) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"De volgende algemene erkenningsvoorwaarden gelden voor alle erkenningen, vermeld in artikel 6:\n1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;\n2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning."},{"id":"e16","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-5d04eb0b383c6b31cff47666","quote":"Uitvoeringsverordening (EU) 2015/2067 wordt ingetrokken."},{"id":"e17","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-5d04eb0b383c6b31cff47666","quote":"Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II."},{"id":"e18","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-05f1d5c0bc796a1f9906f534","quote":"2. Uit de volgende typen certificaten blijkt dat de houder voldoet aan de eisen om de in artikel 2, lid 1, bedoelde activiteiten te ondernemen:\na) | certificaat A1, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot gefluoreerde broeikasgassen en koolwaterstoffen mogen uitvoeren;\nb) | certificaat A2, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot gefluoreerde broeikasgassen en koolwaterstoffen mogen uitvoeren die beperkt zijn tot apparatuur die een vulling van minder dan 3 kg bevat, of die, indien het om hermetisch afgesloten systemen gaat die als zodanig zijn gelabeld, een vulling van minder dan 6 kg bevat;\nc) | certificaat B, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot kooldioxide (CO2) mogen uitvoeren;\nd) | certificaat C, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot ammoniak (NH3) mogen uitvoeren;\ne) | certificaat D, waaruit blijkt dat houders de in artikel 2, lid 1, punt d), bepaalde activiteit mogen uitvoeren in verband met apparatuur die minder dan 3 kg gefluoreerde broeikasgassen bevat, of die, indien het om hermetisch afgesloten systemen gaat die als zodanig zijn gelabeld, minder dan 6 kg gefluoreerde broeikasgassen bevat;\nf) | certificaat E, waaruit blijkt dat houders de in artikel 2, lid 1, punt a), bepaalde activiteit mogen uitvoeren, mits hierbij het koelcircuit dat de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen bevat, niet wordt geopend."},{"id":"e19","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-fde56b28a1cff9f1f50d0f17","quote":"a) | houders van certificaten van categorie I en categorie II overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor respectievelijk certificaat A1 en certificaat A2, zoals bedoeld in artikel 3, lid 2, punten a) en b), van deze verordening en zoals vermeld in bijlage I bij deze verordening;\nb) | houders van certificaten van categorie III overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat D, zoals bedoeld in artikel 3, lid 2, punt e), van deze verordening en zoals vermeld in bijlage I bij deze verordening;\nc) | houders van certificaten van categorie IV overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat E, zoals bedoeld in artikel 3, lid 2, punt f), van deze verordening en zoals vermeld in bijlage I bij deze verordening."},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"ART. 6. (vanaf 2026-12-11 tot 2026-12-31)"}],"actor":{"text":"A person who installs, maintains, repairs, leak-checks, recovers refrigerant from or decommissions stationary refrigeration installations, air-conditioning or heat pumps with fluorinated greenhouse gases or ozone-depleting substances, as recognised refrigeration technician.","evidenceIds":["e1","e5","e6","e11"]},"action":{"text":"Be a natural person holding a refrigeration certificate of category I, II, III or IV from a training centre recognised under art. 6, 4°, h), or a valid certificate from another Belgian region or EEA state under art. 4 of Regulation 2015/2067; such persons are recognised by right, subject to the notification and the general conditions below.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"In VLAREL's wording, the category of the certificate sets the activities allowed: category I the activities of art. 3(2)(a) of Regulation 2015/2067, and categories II, III and IV the activities of art. 3(2)(b), (c) and (d) respectively. Regulation 2015/2067 is repealed by Implementing Regulation (EU) 2024/2215, whose art. 11 reads references to it through the concordance table of its annex II (art. 3 to art. 3); the new art. 3(2) lists certificate types A1, A2, B (CO2), C (ammonia), D and E, so letters (c) and (d) no longer name the activities they did. Which activities each VLAREL category covers under current EU law is unknown until VLAREL is amended. Art. 10 of 2024/2215 requires Member States to let holders of category I to IV certificates keep using them only after upgrading to the A1, A2, D or E level respectively.","evidenceIds":["e6","e7","e12","e16","e17","e18","e19"]},{"text":"The recognition by right (for every holder, not only holders of foreign certificates) takes effect on the date its use is notified to the competent department and the identification data of annex 19 are provided to it.","evidenceIds":["e13"]},{"text":"A holder of a certificate from another region or state that is not in Dutch, French, German or English has a translation into one of them, and presents the certificate (and translation) to the competent authority when notifying use of the recognition.","evidenceIds":["e8"]},{"text":"If more than five years have passed since the date the exam was passed, the refrigeration technician presents proof of a passed actualisation exam at a recognised training centre (art. 6, 4°, h)) or of an equivalent exam (art. 40/1, 4°).","evidenceIds":["e9"]},{"text":"Extending the recognition with another category is exempt from the recognition fees.","evidenceIds":["e10"]}],"exceptions":[{"text":"The recognition by right does not apply to persons who do not meet the general recognition conditions of art. 8 (no criminal conviction in an EEA state for environmental offences linked to the use of the recognition in the three years before the application, and no recognition with the same object revoked under art. 54, § 1, 2° in the two years before the application).","evidenceIds":["e14","e15"]}],"limitations":["The EU activity lists are not reproduced in VLAREL, which still refers to Implementing Regulation (EU) 2015/2067 and Regulation (EU) No 517/2014. Implementing Regulation (EU) 2024/2215 (archived, published in the Official Journal on 9 September 2024, in force on the twentieth day after publication) repeals 2015/2067 (art. 11) and replaces categories I to IV by certificate types A1, A2, B, C, D and E (art. 3(2)); its art. 10 requires Member States to let holders of category I and II certificates keep using them only after upgrading their knowledge and skills to the A1 and A2 level, category III to the D level and category IV to the E level, by refresher courses or evaluation processes. How Flanders implements that upgrade, and how the VLAREL category references are read after the repeal, was not found in the archived VLAREL and is unknown. EU duties under Regulation (EU) 2024/573 are in the eu-f-gas-regulation-2024-573 propositions.","Which work needs a recognised refrigeration technician is set by VLAREM II (art. 6.8.1.1 and related articles; existing proposition lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69), not by VLAREL.","For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 2°, e), keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027); art. 32, § 2, 7°, and the sentence on a translation of the certificate keep the same wording in the art. 32 version from 1 January 2027 (passages p-e4bd613e027208511758215f, p-4e9e00198ad5a2a7f8c7170b and p-f3fa961199e40ec881d162ff), which only empties points 5° and 15° (environmental verifiers and coordinators) and drops the sentence on the coordinator's certificate; art. 4, § 1, 55°, keeps the same wording in the art. 4 version from 1 January 2027 (passages p-10feb13475555b3adcffdb45, p-2bdcd3c7fe1ec29387601495, p-dd21ee0031dfe004fad89eaa and p-70776ac28a89af87a215d368), whose only change is that § 1, 43°, a) no longer names art. 6, 3° (environmental coordinators); art. 54/1, § 4, 5°, keeps the same wording in the art. 54/1 version from 1 January 2027 (passages p-482fa78652b49843b57c8df2, p-05ca564b477692740f383bdc, p-299cc69857e00108a6372012, p-8b8dd39db440c2b699a22c88, p-c92d628ecb95fd10fc84e843, p-a1783c31a444c6e256d03d1e and p-d3e2c0b2088ecfe8d0048d03), whose only change is that § 2, 1° lists art. 32, § 2, first subparagraph, '1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°' instead of '1° tot en met 10°, 12°, b), 13° en 15°' (the emptied points 5° and 15° for environmental verifiers and coordinators). No successor proposition is needed because the quoted wording does not change.","Added in the Fable review of 10 December 2026: the list of activities in the actor (installing, maintaining, repairing, decommissioning, leak checking and recovering refrigerant) is taken from art. 58/1, § 4 (wording from 1 July 2024), the supervision article that names the work of a recognised refrigeration technician; it is not itself the scope rule, which is in VLAREM II.","LR5 improvement 2026-12-11: added that the recognition by right starts only on notification of its use with the annex 19 data (art. 32, § 2, second subparagraph) and does not apply to persons failing the general conditions of art. 8 (art. 32, § 3), both unchanged in the art. 32 version from 1 January 2027 (passages p-4e9e00198ad5a2a7f8c7170b and p-f3fa961199e40ec881d162ff); bounded the category-to-activity mapping in time with the repeal of Regulation 2015/2067 by Regulation 2024/2215 (arts. 3(2), 10 and 11) and marked the current mapping unknown; re-cited e1 from the art. 6 version from 11 December 2026 (same wording); corrected the five-year actualisation paraphrase. The formal review no longer binds this wording and was cleared.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e20"],"note":"Start of the version of art. 6 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. Point 2°, e), of art. 6 already read the same in the version from 1 January 2026. The version from 1 January 2027 keeps the quoted wording."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42f99247-63b1-4968-8184-61a8e0314cf0

- inputSha256: `020a48644b0a8de3f8f5f9547fecb92352b86a2c52cf6e6a42ba04904eb004c1`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (cited), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (context), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42f99247-63b1-4968-8184-61a8e0314cf0","kind":"reference","title":"VLAREL art. 55, §§ 1 and 4 (wording from 1 January 2025; the version from 1 January 2027 keeps these paragraphs): any VLAREL recognition lapses by right on the day its holder notifies the competent division that he stops using it, and the division informs the person of the lapse","actor":{"text":"The holder of any VLAREL recognition (erkenninghouder).","evidenceIds":["e1"]},"action":{"text":"The recognition lapses by right on the day the holder notifies the competent division that he stops using it.","evidenceIds":["e1"]},"timing":[{"text":"Lapse takes effect on the day of the notification.","evidenceIds":["e1"]},{"text":"The competent division informs the person of the lapse by right; the text does not make the lapse depend on that notice.","evidenceIds":["e2"]},{"text":"Cited wording in force from 1 January 2025 to 31 December 2026.","evidenceIds":["e3"]}],"limitations":["Kind 'reference': § 1 states a legal effect, not a duty. The duty to report the final stop of use without delay is art. 34, § 5 (lk-2019bcaf-0cd9-4cf8-bc30-0fdf8097a00d).","Not triggered: a temporary pause in using the recognition that the holder does not notify as a stop of use does not make it lapse under § 1.","Successor wording (checked 10 December 2026 in the same saved Codex copy): the cited paragraphs keep the same wording in the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2).","LR5 improvement 2026-12-11: split from the compound record lk-86fe1719-b458-4464-8664-3f41dd6c894b, which two blind Opus initial reviews of package lp-50b3572888de8c9d364813c2 (sessions run-lr5-opus-w1-50b3-a and -b, 11 December 2026) found joined independently amendable provisions with different actors or triggers. This record carries only art. 55, § 1 (and the § 4 notice as it applies to that lapse), whose actor (any recognition holder) and trigger (notified stop of use) differ from § 2 (MAJOR finding of review a, minor finding of review b); the original keeps its text, evidence and history.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-a2f55c5bc4aae5cbaf3e09c5","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-90bb5697c77a526a3d608f02","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-86fe1719-b458-4464-8664-3f41dd6c894b","evidenceIds":["e1"],"note":"Atomic successor for art. 55, § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3"],"note":"Start of the version of art. 55 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. The version from 1 January 2027 keeps the quoted wording."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f

- inputSha256: `d2236aba2b0ab86c0005edd16dce5abce64ccb3ed76d094f1c1c5d2794874de5`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (cited), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-d5411360676eb7e3cdffc8b9 (context), flemish-vlarel-2010/p-90ed5adcd2b760ecbca9e441 (cited), flemish-vlarel-2010/p-3a944176a2535dd71eb3528f (cited), flemish-vlarel-2010/p-8f211c5d52e491c7e34ca322 (cited), flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-a416a80903a40d303982eaa3 (context), flemish-vlarel-2010/p-b0de7ca454ae0497acd691a9 (cited), flemish-vlarel-2010/p-9fda19d21d510fa9ec05260a (context), flemish-vlarel-2010/p-0cff77ad372bbf0b887db626 (context), flemish-vlarel-2010/p-7afd02cc5767da062bf55672 (cited), flemish-vlarel-2010/p-2a25f128679f322b5e3df4a2 (cited), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (context), flemish-vlarel-2010/p-f517ae79632f44ea03a2198b (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (context), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (cited), flemish-vlarel-2010/p-22bcfafe5ee0b32b7c9ec273 (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-7a638b41063392e22465d023 (context), flemish-vlarel-2010/p-396accb1a31fa2a2c575874f (cited), flemish-vlarel-2010/p-f8e0d81f68f9bcd790a21191 (context), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f","kind":"obligation","title":"VLAREL arts. 6, 2°, f) to h), 17/2 to 17/4, 32, § 2, 8° to 10°, 40/2 and 40/3, § 1 (wording: art. 6 from 1 January to 10 December 2026, arts. 4 and 32 from 2 March 2025 to 31 December 2026, arts. 17/2 to 17/4 from 1 January 2020, the duties of the technicians from 5 September 2016 and 8 April 2024): technicians for fire-protection equipment, for electrical switchgear and for equipment containing solvents, each under the VLAREM II articles named, are recognised by right (from the date their use of the recognition is notified to the competent department with the annex 19 data; not for persons who fail the general recognition conditions of art. 8) as natural persons holding the matching certificate of competence from a recognised training centre, or a valid certificate from another Belgian region or EEA state under art. 5 of Regulation 304/2008 (fire protection), art. 3 of Regulation 2015/2066 (switchgear) or art. 3 of Regulation 306/2008 (solvents); they show their equipment on request, prevent or minimise leaks of fluorinated gases and arrange recycling, reclamation or destruction, and a fire-protection technician gives the owner or manager copies of registrations of installation, top-up, leak checks and decommissioning","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-90ed5adcd2b760ecbca9e441","versionStart":"2020-01-01","quote":"2° in het bezit zijn van een certificaat van bekwaamheid voor brandbeveiligingsapparatuur, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, i), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/7, § 1;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-3a944176a2535dd71eb3528f","versionStart":"2020-01-01","quote":"2° in het bezit zijn van een certificaat van bekwaamheid voor elektrische schakelinrichtingen, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, j), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/8, § 1;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-b0de7ca454ae0497acd691a9","versionStart":"2024-04-08","quote":"§1. De erkende technicus, vermeld in artikel 6, 2°, g) tot en met i) :\n1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;\n2° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-7afd02cc5767da062bf55672","versionStart":"2016-09-05","quote":"1° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de brandbeveiligingsapparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat :"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-2a25f128679f322b5e3df4a2","versionStart":"2016-09-05","quote":"3° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;\n4° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-8f211c5d52e491c7e34ca322","versionStart":"2020-01-01","quote":"2° in het bezit zijn van een certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, k), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/9, § 1;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-7fc6019a34d12a819c34a36c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 2. De volgende personen zijn van rechtswege erkend als :"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :\na) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-90ed5adcd2b760ecbca9e441","versionStart":"2020-01-01","quote":"1° een natuurlijke persoon zijn;"},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-b0de7ca454ae0497acd691a9","versionStart":"2024-04-08","quote":"1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;\n2° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-2a25f128679f322b5e3df4a2","versionStart":"2016-09-05","quote":"4° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning."},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;\n2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning."},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;"},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;"},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"ART. 6. (vanaf 2026-01-01 tot 2026-12-10)"}],"actor":{"text":"A person working as technician on fire-protection equipment, electrical switchgear or solvent-containing equipment under VLAREM II arts. 4.4.8.1-4.4.8.3 or 6.8.2.1-6.8.4.1 (art. 6, 2°, f) to h)).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Hold the matching certificate of competence from a recognised training centre (art. 6, 4°, i) to k)), or a valid certificate from another Belgian region or EEA state (for switchgear under art. 3 of Regulation 2015/2066); such persons are recognised by right, with effect from the notification of use described under timing, and subject to the exception for art. 8.","evidenceIds":["e12","e13","e14","e4","e5","e6","e10","e17","e21","e22"]},"conditions":[{"text":"Switchgear and solvent-equipment technicians show their equipment on request and do everything possible to prevent or minimise leaks of fluorinated greenhouse gases (which include sulphur hexafluoride) or ozone-depleting substances.","evidenceIds":["e7","e15","e11"]},{"text":"A fire-protection technician gives the owner or manager of fire-protection equipment with fluorinated gases or ozone-depleting substances copies of registrations (installation or change, top-up or recovery, leak checks, nominal content, decommissioning), prevents leaks and arranges recycling, reclamation or destruction.","evidenceIds":["e8","e9","e16"]}],"exceptions":[{"text":"Recognition by right does not apply to persons who do not meet the general recognition conditions of art. 8: no criminal conviction in an EEA state in the three years before the application for environmental offences linked to the use of the recognition, and no recognition of the applicant with the same object revoked under art. 54, § 1, 2°, in the two years before the application, for breach of the general or specific conditions of use.","evidenceIds":["e19","e20"]}],"timing":[{"text":"The recognition by right takes effect on the date its use is notified to the competent department and the identification data of annex 19 are sent to it.","evidenceIds":["e17"]},{"text":"A person holding a certificate from another Belgian region or EEA state (8° b), 9° b) and 10° b)) must hold a translation into Dutch, French, German or English if the certificate is in another language, and presents the certificate and any translation to the competent department when notifying use of the recognition.","evidenceIds":["e18"]}],"limitations":["Unlike the refrigeration technician, no five-yearly actualisation or refresher duty was found for technicians f) to h) in arts. 17/2-17/4, 40/2 and 40/3; art. 40/3, § 2, sets a refresher only for vehicle air-conditioning technicians in end-of-life vehicle centres. Absence was not proven.","Not claimed: art. 40/2, 5° and art. 40/3, § 1, 3° and 4° (translation of a foreign-language certificate; recycling, reclamation or destruction when a cylinder is removed) are only partly quoted per technician category (the recycling duty is quoted in e9 and e16 for the fire-protection technician; the title's attribution of it to switchgear and solvent technicians is not quoted). This record bundles three technician categories, their recognition (arts. 17/2 to 17/4, 32) and operating duties (arts. 40/2, 40/3), which can be amended independently; it was not split here.","Which work on switchgear (for example SF6 switchgear handled by electrical contractors) or fire-protection equipment needs these technicians is set by VLAREM II and EU law, not read here.","For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 2°, f) to h), keep the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027); art. 32, § 2, 8° to 10°, keep the same wording in the art. 32 version from 1 January 2027 (passages p-e4bd613e027208511758215f, p-4e9e00198ad5a2a7f8c7170b and p-f3fa961199e40ec881d162ff), which only empties points 5° and 15° (environmental verifiers and coordinators) and drops the sentence on the coordinator's certificate; art. 4, § 1, 53°, keeps the same wording in the art. 4 version from 1 January 2027 (passages p-10feb13475555b3adcffdb45, p-2bdcd3c7fe1ec29387601495, p-dd21ee0031dfe004fad89eaa and p-70776ac28a89af87a215d368), whose only change is that § 1, 43°, a) no longer names art. 6, 3° (environmental coordinators). No successor proposition is needed because the quoted wording does not change.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e23"],"note":"Start of the version of art. 6 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. The versions from 11 December 2026 and 1 January 2027 keep the quoted wording."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8

- inputSha256: `2eae0406971e0680d017edb4f5f7abbe5b018a8fde7c24acfb2b8f231cac4037`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-0a232e8b40c2c14e9d3dc819 (context), flemish-vlarel-2010/p-4928544dceeba0615a6167bf (cited), flemish-vlarel-2010/p-966d1b0d196c38925b00da98 (context), flemish-vlarel-2010/p-ac456eca7367476d307cf8f1 (context), flemish-vlarel-2010/p-b873c7662f21c10567fb68d9 (cited), flemish-vlarel-2010/p-de86651375e820edf1d94250 (context), flemish-vlarel-2010/p-fd68e43b952eb6b4cee3eeeb (context), flemish-vlarel-2010/p-fabd1eb3866f26def234c802 (cited), flemish-vlarel-2010/p-fca6dd88105cf6f1f8ac18e4 (context), flemish-vlarel-2010/p-6159a8db934c602ae74a3b6d (cited), flemish-vlarel-2010/p-5a1fcd7cff1e1beabaf537ac (context), flemish-vlarel-2010/p-93f744db59ba5bfe30380e89 (context), flemish-vlarel-2010/p-0cff77ad372bbf0b887db626 (cited), flemish-vlarel-2010/p-7afd02cc5767da062bf55672 (context), flemish-vlarel-2010/p-f92605f6a45319d2a2a29260 (context), flemish-vlarel-2010/p-a2159a9688e74fe7b131d156 (cited), flemish-vlarel-2010/p-b836f64f4ab9dda3c95104f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8","kind":"definition","title":"VLAREL annex 3, 2° (air laboratory packages, annex wording from 7 February 2026), with art. 27, § 2, and art. 25, 1°: an air laboratory is recognised per package; package L.11 covers non-ducted emissions — L.11.1 leak detection and repair programmes (LDAR) and emission determination, L.11.2 other diffuse sources, L.11.3 the use of Optical Gas Imaging in leak detection — and package L.15 covers determining the load of asbestos fibres and other fibres in ambient air by electron microscopy","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4928544dceeba0615a6167bf","versionStart":"2026-02-07","quote":"BIJLAGE 3 (vanaf 2026-02-07)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-b873c7662f21c10567fb68d9","versionStart":"2026-02-07","quote":"2° lijst met pakketten voor een laboratorium als vermeld in artikel 6, 5°, b):"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-fabd1eb3866f26def234c802","versionStart":"2026-02-07","quote":"L.11. bepaling van niet-geleide emissies:"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-fabd1eb3866f26def234c802","versionStart":"2026-02-07","quote":"L.11.1 uitvoeren van lekdetectieprogramma's (LDAR) en emissiebepaling"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-fabd1eb3866f26def234c802","versionStart":"2026-02-07","quote":"L.11.2 meting van andere diffuse bronnen: te specificeren"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-fabd1eb3866f26def234c802","versionStart":"2026-02-07","quote":"L.11.3 gebruik van Optical Gas Imaging bij lekdetectie"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-6159a8db934c602ae74a3b6d","versionStart":"2026-02-07","quote":"L.15 bepaling van de belasting aan asbestvezels en andere vezels in omgevingslucht met behulp van elektronenmicroscopie"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-0cff77ad372bbf0b887db626","versionStart":"2016-09-05","quote":"Als een erkenning als vermeld in artikel 6, 5°, wordt aangevraagd, wordt het voorwerp van de aanvraag gespecificeerd op basis van de pakketten, vermeld in bijlage 3, die bij dit besluit is gevoegd"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-a2159a9688e74fe7b131d156","versionStart":"2021-07-10","quote":"1° voor de aangevraagde pakketten over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest beschikken"}],"actor":{"text":"An air laboratory recognised under VLAREL art. 6, 5°, b).","evidenceIds":["e2"]},"action":{"text":"Is recognised for the annex 3, 2° packages it applied and qualified for, which include L.11 (non-ducted emissions: L.11.1 LDAR programmes and emission determination, L.11.2 other diffuse sources, L.11.3 Optical Gas Imaging in leak detection) and L.15 (asbestos and other fibres in ambient air by electron microscopy).","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"The application specifies the packages, and recognition requires, for the packages applied for, a favourable assessment by the Flemish reference laboratory.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Annex 3 wording in force from 7 February 2026.","evidenceIds":["e1"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","lk-c50f66c2-0170-47fc-af45-e9555aa98701 (VLAREM II from 12 December 2026: IR-camera leak checks of certain above-ground tanks to EN 17628 by a recognised air laboratory) does not name a package; L.11.3 is the package whose name matches Optical Gas Imaging, but whether VLAREM II or the LUC requires exactly L.11.3 (or L.11.1) for that inspection was not verified.","Package L.15 concerns ambient-air fibre measurements under environmental law; asbestos exposure measurements at work and clearance after asbestos removal fall under federal well-being-at-work rules with their own laboratory approval (see the asbestos guidance in lk-2c12b9ae-0464-4b59-bd08-49ec45af3685); recognitions a contractor holds itself for asbestos work are covered by the part A research on VLAREL. The other air packages (L.1-L.10, L.12-L.23) were read and not restated.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-07","evidenceIds":["e1"],"note":"Start of the version of annex 3 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. The other quoted articles are older or read the same in their later versions."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-941b97a1-6e39-4b4c-9230-c37c1956ac07

- inputSha256: `7aa2950da7a13ac9bad4e8231e7e6f9421afdf471e00acca300bcc43a5be15c9`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-46b3e575b85bf330373e3693 (context), flemish-vlarel-2010/p-af7dd40d0e5faf6aaef94a7a (cited), flemish-vlarel-2010/p-ed0c7883cb3b61c89f0314b2 (context), flemish-vlarel-2010/p-c806afa56d0711e6caf0ebb2 (context), flemish-vlarel-2010/p-d8d06b1064da24d23e6db8b5 (cited), flemish-vlarel-2010/p-555a01a92d9021555760ea19 (context), flemish-vlarel-2010/p-0349e7e666dd78e636e4e654 (context), flemish-vlarel-2010/p-ad1c217b5235e790957a9802 (cited), flemish-vlarel-2010/p-f3c0fe062280f40d25a164fb (context), flemish-vlarel-2010/p-fb4a33de1209b7572b17229a (context), flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (cited), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-941b97a1-6e39-4b4c-9230-c37c1956ac07","kind":"obligation","title":"VLAREL art. 40, first subparagraph, 1° and 2°, with annex 6 (wording from 1 July 2024 and 3 May 2013), subject to the art. 33, § 2 derogation for service providers established in another Belgian region or another EEA state: a recognised liquid-fuel, gaseous-fuel or fuel-oil tank technician shows on simple request the equipment he uses for the tasks of the recognition and uses only equipment that meets all regulatory requirements of annex 6; annex 6, headed as the requirements for the measuring equipment of the liquid-fuel or gaseous-fuel technician, sets minimum specifications per parameter, requires the instruments to be in good working order, checked and zero-calibrated before each measurement, and electronic equipment to be checked and calibrated by the manufacturer or importer at least every two years","actor":{"text":"A recognised technician for liquid fuel, gaseous fuel or fuel-oil tanks (art. 6, 2°, a), b) and d)).","evidenceIds":["e1"]},"action":{"text":"Show, on simple request, the equipment used for the tasks of the recognition; use only equipment meeting all regulatory requirements of annex 6, keeping the measuring instruments in good working order, checking (working order, tightness) and zero-calibrating them before each measurement according to the manufacturer's instructions, and having electronic measuring equipment checked and calibrated by the manufacturer or importer.","evidenceIds":["e2","e3","e5","e6","e7"]},"exceptions":[{"text":"Art. 33, § 2 (wording from 1 January 2011): the requirements on the use of equipment and material, here art. 40, first subparagraph, 1° and 2°, and annex 6, do not apply to service providers established in another member state of the European Economic Area or in another Belgian region, provided the good quality of the tasks to be performed is not compromised. The text does not say who judges that proviso or how.","evidenceIds":["e9"]}],"timing":[{"text":"Before each measurement: check and zero calibration of the measuring instrument.","evidenceIds":["e6"]},{"text":"Electronic measuring equipment: checked and calibrated by its manufacturer or importer at least once every two years.","evidenceIds":["e7"]}],"quantities":[{"text":"Annex 6 minimum specifications per parameter, for example a carbon-monoxide analyser with 1 ppm resolution and an absolute error printed as '+ 20 ppm'.","evidenceIds":["e8","e4"]}],"limitations":["Scope of annex 6: its heading in the archived text names only the measuring equipment of the liquid-fuel or gaseous-fuel technician (art. 6, 2°, a) and b)), while art. 40, 2° names technicians a), b) and d) together. Which equipment requirements apply to the fuel-oil tank technician (d) is unknown here.","The archived annex 6 table prints every absolute error with '+' (for example '+ 20 ppm', '+ 0,3 %'); a '±' sign may have been lost in extraction. The sign was not checked against the Belgian Official Gazette.","Not triggered: equipment a technician does not use for the tasks of the recognition (for example tools for unrelated building work) is not covered by 1° or annex 6. Excluded: a recognised technician established in the Walloon or Brussels-Capital Region or another EEA state is not bound by these equipment and material requirements under art. 33, § 2, as long as the quality of the tasks is not compromised; where that proviso fails, the requirements apply.","LR5 improvement 2026-12-11: split from the compound record lk-c3417750-f65e-4015-b5cd-b6cf03225173, which two blind Opus initial reviews of package lp-50b3572888de8c9d364813c2 (sessions run-lr5-opus-w1-50b3-a and -b, 11 December 2026) found joined independently amendable provisions with different actors or triggers. This record carries only art. 40, first subparagraph, 1° and 2°, with annex 6. Annex 6 calibration is now stated as a duty, not as a condition, and its scope is limited to the annex heading (minor findings); the original keeps its text, evidence and history.","LR5 improvement 2026-12-11: added the art. 33, § 2 derogation (passage p-1f4fd8383f69e5caead85efd, the only archived wording, from 1 January 2011, also the current one in the archive) as an exception, qualified the title and added the excluded scenario, after the MAJOR EXCEPTIONS finding of both blind Opus final reviews of package lp-74143de19c648b61a0a487cd (sessions run-lr5-opus-w1-finB-a and -b). Applying the derogation to 1° (showing the equipment on request) as well as 2° follows the wording 'requirements on the use of equipment and material'; no official guidance on its reach was read.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"De erkende technicus, vermeld in artikel 6, 2°, a) , b) en d) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"1° toont, op eenvoudig verzoek, het materiaal dat hij gebruikt bij het uitvoeren van de taken met betrekking tot de verleende erkenning;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"2° maakt uitsluitend gebruik van apparatuur die voldoet aan alle reglementaire eisen, vermeld in bijlage 6, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-d8d06b1064da24d23e6db8b5","quote":"BIJLAGE 6 Technische vereisten waaraan de meetapparatuur van de technicus vloeibare brandstof of gasvormige brandstof moet voldoen"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-ad1c217b5235e790957a9802","versionStart":"2013-05-03","quote":"De verschillende meettoestellen bevinden zich steeds in goede staat van werking en onderhoud."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-ad1c217b5235e790957a9802","versionStart":"2013-05-03","quote":"Vóór elke meting wordt het meettoestel gecontroleerd (goede werking, lekdichtheid) en gekalibreerd (nulpuntinstelling) volgens de voorschriften van de fabrikant."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-ad1c217b5235e790957a9802","versionStart":"2013-05-03","quote":"Elektronische meetapparatuur wordt minstens eenmaal om de twee jaar door de fabrikant of invoerder ervan nagekeken en geijkt."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-ad1c217b5235e790957a9802","versionStart":"2013-05-03","quote":"koolstofmonoxide (CO) | koolstofmonoxide-analysator | 1 ppm | + 20 ppm"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-1f4fd8383f69e5caead85efd","versionStart":"2011-01-01","quote":"De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"ART. 40. (vanaf 2024-07-01)"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-ad1c217b5235e790957a9802","versionStart":"2013-05-03","quote":"BIJLAGE 6 (vanaf 2013-05-03)"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-c3417750-f65e-4015-b5cd-b6cf03225173","evidenceIds":["e2","e3"],"note":"Atomic successor for art. 40, first subparagraph, 1° and 2°, with annex 6."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e10","e11"],"note":"Start of the version of art. 40 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. Annex 6 has the version from 3 May 2013."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df

- inputSha256: `90a36dfe34f41f880b66620d9f1d01dec9eb50cdad64accbbb3028346ab2c05f`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-0a232e8b40c2c14e9d3dc819 (context), flemish-vlarel-2010/p-4928544dceeba0615a6167bf (cited), flemish-vlarel-2010/p-966d1b0d196c38925b00da98 (context), flemish-vlarel-2010/p-f58611f9ed97cc3aef096b47 (context), flemish-vlarel-2010/p-931048c9a2dc51319926ef73 (cited), flemish-vlarel-2010/p-42191917017617e23ced8543 (context), flemish-vlarel-2010/p-6214afad17e3b2bbd2f4c976 (cited), flemish-vlarel-2010/p-c3b9d6178a4519e0beb64652 (cited), flemish-vlarel-2010/p-0d8ea750ee6956fe4e2b8004 (cited), flemish-vlarel-2010/p-eb58e943dce870477415328a (cited), flemish-vlarel-2010/p-1e5d78a8932a1f2b447c6bc8 (cited), flemish-vlarel-2010/p-4190b689823f94bcacabdabe (context), flemish-vlarel-2010/p-f92605f6a45319d2a2a29260 (context), flemish-vlarel-2010/p-a2159a9688e74fe7b131d156 (cited), flemish-vlarel-2010/p-b836f64f4ab9dda3c95104f4 (context), flemish-vlarel-2010/p-868235482633cf9f27f59aa5 (context), flemish-vlarel-2010/p-f18e10e73c904d6b77295e70 (cited), flemish-vlarel-2010/p-5fec183ff821d95b8b6c69b7 (cited), flemish-vlarel-2010/p-697098bea8d0e7cef87bfdaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df","kind":"definition","title":"VLAREL annex 3, 5° and 6° (packages for laboratories for waste and other materials and for soil-remediation laboratories, annex wording from 7 February 2026): the waste-material list has two series: MA packages, listed under the heading 'MA. monsternemingen van afvalstoffen en andere materialen en monstervoorbehandeling ter plaatse' without parameters (sampling and on-site sample pre-treatment per destination), including use as building material — solids (MA.3), landfilling (MA.5) and asbestos (MA.7, with MA.7.1 in heaps and MA.7.2 in layers), the 'MA.' line being either that series heading or MA.1 with its digit lost; and A packages with parameter lists (analysis), including use as building material (A.3, with A.3.4 and A.3.5 PFAS in building material), landfilling (A.5.1 general and A.5.2 specific organic parameters) and asbestos (A.7); the soil-remediation packages include soil solid part (B.1), asbestos in soil (B.4), water bed sediment (B.5), use of soil materials (B.6), landfilling of soil materials (B.7) and PFAS in soil or water bed sediment (B.8)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4928544dceeba0615a6167bf","versionStart":"2026-02-07","quote":"BIJLAGE 3 (vanaf 2026-02-07)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-931048c9a2dc51319926ef73","versionStart":"2026-02-07","quote":"5° lijst met pakketten voor een laboratorium als vermeld in artikel 6, 5°, e) :"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-931048c9a2dc51319926ef73","versionStart":"2026-02-07","quote":"MA. monsternemingen van afvalstoffen en andere materialen en monstervoorbehandeling ter plaatse"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-931048c9a2dc51319926ef73","versionStart":"2026-02-07","quote":"MA.3 gebruik als bouwstof - vaste stoffen"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-931048c9a2dc51319926ef73","versionStart":"2026-02-07","quote":"MA.5 storten"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-931048c9a2dc51319926ef73","versionStart":"2026-02-07","quote":"MA.7.1 asbest in hopen"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-931048c9a2dc51319926ef73","versionStart":"2026-02-07","quote":"MA.7.2 asbest in lagen"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-c3b9d6178a4519e0beb64652","versionStart":"2026-02-07","quote":"6° lijst met pakketten voor een laboratorium als vermeld in artikel 6, 5°, f) :"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-c3b9d6178a4519e0beb64652","versionStart":"2026-02-07","quote":"B.1 bodem - vast deel"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-0d8ea750ee6956fe4e2b8004","versionStart":"2026-02-07","quote":"B.4 asbest in bodem"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-0d8ea750ee6956fe4e2b8004","versionStart":"2026-02-07","quote":"B.5 waterbodem"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-eb58e943dce870477415328a","versionStart":"2026-02-07","quote":"B.6 gebruik van bodemmaterialen"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-1e5d78a8932a1f2b447c6bc8","versionStart":"2026-02-07","quote":"B.7 storten van bodemmaterialen"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-1e5d78a8932a1f2b447c6bc8","versionStart":"2026-02-07","quote":"B.8 PFAS in bodem of waterbodem"},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-a2159a9688e74fe7b131d156","versionStart":"2021-07-10","quote":"4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend wil worden voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd."},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-931048c9a2dc51319926ef73","versionStart":"2026-02-07","quote":"MA.7 asbest"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-f18e10e73c904d6b77295e70","versionStart":"2026-02-07","quote":"A.3 gebruik als bouwstof"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-f18e10e73c904d6b77295e70","versionStart":"2026-02-07","quote":"A.3.4 gebruik als bouwstof"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-5fec183ff821d95b8b6c69b7","versionStart":"2026-02-07","quote":"A.3.5 PFAS in bouwstof"},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-5fec183ff821d95b8b6c69b7","versionStart":"2026-02-07","quote":"Dit pakket is een uitbreiding van het volledige pakket A.3.1 of A.3.4."},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-6214afad17e3b2bbd2f4c976","versionStart":"2026-02-07","quote":"A.5 storten"},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-6214afad17e3b2bbd2f4c976","versionStart":"2026-02-07","quote":"A.5.1 storten - algemene parameters :"},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-c3b9d6178a4519e0beb64652","versionStart":"2026-02-07","quote":"A.5.2 storten - specifieke organische parameters :"},{"id":"e24","sourceId":"flemish-vlarel-2010","passageId":"p-c3b9d6178a4519e0beb64652","versionStart":"2026-02-07","quote":"A.7 asbest"},{"id":"e25","sourceId":"flemish-vlarel-2010","passageId":"p-f18e10e73c904d6b77295e70","versionStart":"2026-02-07","quote":"A.3.1 ..."}],"actor":{"text":"Laboratories recognised under VLAREL art. 6, 5°, e) (waste and other materials) and f) (soil, subdomain soil remediation).","evidenceIds":["e2","e8"]},"action":{"text":"Are recognised per package. In annex 3, 5° the construction-relevant packages are, on the sampling side (MA series, listed without parameters under the heading on sampling of waste and other materials and on-site sample pre-treatment): MA.1 (named in art. 25; the archived annex shows only an 'MA.' line, which is either the heading of the MA series or MA.1 with its digit lost), MA.3 (use as building material, solids), MA.5 (landfilling), MA.7 (asbestos) with MA.7.1 and MA.7.2 (asbestos in heaps and in layers); and, on the analysis side (A series, each with a parameter list): A.3 (use as building material, including A.3.4 and A.3.5 PFAS in building material, an extension of the full package A.3.1 or A.3.4), A.5 (landfilling: A.5.1 general parameters, A.5.2 specific organic parameters) and A.7 (asbestos). In annex 3, 6°: B.1 (soil solid part), B.4 (asbestos in soil), B.5 (water bed sediment), B.6 (use of soil materials), B.7 (landfilling of soil materials) and B.8 (PFAS in soil or water bed sediment). A recognition for an MA sampling package does not by itself show recognition for the matching A analysis package.","evidenceIds":["e3","e4","e5","e16","e6","e7","e15","e17","e25","e18","e19","e20","e21","e22","e23","e24","e9","e10","e11","e12","e13","e14"]},"timing":[{"text":"Annex 3 wording in force from 7 February 2026.","evidenceIds":["e1"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Which package a given duty requires (for example analysis of excavated soil for a technical report, acceptance at a soil treatment installation or landfill, recycled aggregates as building material, or asbestos in soil) is set by VLAREBO, VLAREMA, VLAREM II and the CMA, not by this annex; the parameter lists of each package were read but not restated. A company asking a laboratory for such an analysis would check the package on the laboratory's recognition; Flie can show the package code the company enters, not validate it.","Related propositions: soil materials and excavations (lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8, lk-720dbea7-a8b0-4693-ab57-e1c5ea2475a9, lk-3b97731e-7026-40a6-a1c5-6492fec690fe); the soil remediation expert ensures that Soil Decree samples are analysed by a soil-remediation laboratory (lk-87b6d2f8-922e-425d-a848-492856161abf).","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","LR5 improvement 2026-12-11: named the sampling package MA.1: the archived annex 3, 5° line reads 'MA. monsternemingen ...', but art. 25 of the same copy lists the packages 'MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2' and annex 3, 5° has no other first package, so the digit was most likely lost in the Codex text or its extraction; not checked against the Official Gazette. The formal review no longer binds this wording and was cleared.","LR5 improvement 2026-12-11: corrected the description of the MA packages as the sampling (and on-site pre-treatment) series, which the annex lists without parameters, and added the analysis packages A.3 (incl. A.3.4, A.3.5 PFAS), A.5 (A.5.1, A.5.2) and A.7 (asbestos) that the record had omitted; the 'MA.' line is now stated as either the series heading or MA.1 with its digit lost. The 'sampling' versus 'analysis' reading rests on the heading and on the presence or absence of parameter lists, not on an express definition in the annex. The archived annex shows A.3.1 and A.3.2 only as '...' and has no A.1 line; their content was not read. The formal review no longer binds this wording.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-07","evidenceIds":["e1"],"note":"Start of the version of annex 3 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. The other quoted articles are older or read the same in their later versions."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e258fab1-61b2-4dd3-997f-cbb327f247f1

- inputSha256: `a14bffeffa8770bbe7f90cf046756a9a116cc577fb7017fcf13186c0387f60f5`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e258fab1-61b2-4dd3-997f-cbb327f247f1","kind":"obligation","title":"VLAREL art. 53/6, 1° to 6° (wording from 8 April 2025 to 31 December 2026; repeated in the version from 1 January 2027): a recognised drilling company keeps current technical literature, makes sure each drilling rig is operated by, or under the direct supervision of, a person with at least three years of experience, or by an employee with the annex 16 training certificate, has its staff pass the general training or a refresher every five years, gives its staff suitable equipment in good condition, makes sure staff take the necessary notes and, where applicable, draw up a complete drilling report under VLAREM II annex 5.53.1, and stays informed of developments and legislation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;\nb) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"ART. 53/6. (vanaf 2025-04-08 tot 2026-12-31)"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e10"]},"action":{"text":"Keep current technical literature; have every drilling rig operated by, or under the direct supervision of, a person with three years of experience, or by an employee with the annex 16 general-training certificate; give staff suitable equipment in good condition; ensure notes and, where applicable, a complete drilling report; stay informed.","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"The five-yearly training is the annex 16 general training or, for staff who already passed it, a refresher under the same annex.","evidenceIds":["e9"]}],"timing":[{"text":"Staff who carry out the recognised work pass a training every five years.","evidenceIds":["e3"]},{"text":"Cited wording in force from 8 April 2025 to 31 December 2026.","evidenceIds":["e7"]}],"limitations":["For Flie, a worker's drilling training date could be stored as a company-entered qualification with a five-year reminder; Flie cannot verify the certificate.","Annex 5.53.1 (drilling report content) is in VLAREM II; see existing propositions on rubric 53 and 55.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): points 1° to 6°, with the subparagraph on the annex 16 training, keep the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b). No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e7"],"note":"Start of the version of art. 53/6 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. The version from 1 January 2027 keeps the quoted wording."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee1f8484-bc59-401a-bf68-71aac119f223

- inputSha256: `49a185d7fa95aed56b3b57befabb513ba787e7ee9087c981bbc812f953335706`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (context), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (context), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (cited), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee1f8484-bc59-401a-bf68-71aac119f223","kind":"deadline","title":"VLAREL art. 55, § 3/1: the recognition of a soil remediation expert lapses after ninety consecutive days without a person with the required signing authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-92c93f871f810ae9ca235d5a","versionStart":"2027-01-01","quote":"§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :"}],"actor":{"text":"A soil remediation expert of type 1 or type 2 recognised under art. 6, 6°.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Loses the recognition by operation of law.","evidenceIds":["e1"]},"conditions":[{"text":"Type 1: for ninety consecutive days the expert has no person with an individual signing authority under art. 53/4, § 2, first subparagraph.","evidenceIds":["e2"]},{"text":"Type 2: the same period without a person with an individual signing authority under art. 53/4, § 2, second subparagraph.","evidenceIds":["e3"]}],"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same rule.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Ninety consecutive days.","evidenceIds":["e2","e3"]}],"limitations":["The exception for force majeure in § 3 concerns training and tests and does not mention this ground.","Art. 53/4 was not examined for this record.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The record does not show that any expert is recognised.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the lapse for soil remediation experts (§ 3/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the lapse for soil remediation experts (§ 3/1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4","e5"],"note":"Start of the version of art. 55 of VLAREL printed in the Codex Vlaanderen text, the latest start among the parts of this record. An earlier version may have applied before that date. The version from 1 January 2027 keeps the quoted wording."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1761ec88-5fae-4839-a30b-a4c8fb167fec

- inputSha256: `fdafb593b7f8fefda66118bf91ac1d8358f39272391ff82d8d6b0dcf522b1e51`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6ee5a1d9868da5e9a3e5cddf (context), flemish-vlarem-ii-1995/p-74830bbf1e3eecfff0ca3afd (cited), flemish-vlarem-ii-1995/p-77b3aa24dec34e26b88c98ba (context), flemish-vlarem-ii-1995/p-f9fa26506596a8e69f35bbed (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-0e5178b43d95c59ff10c46f9 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-68597ebd5853327cae86f819 (context), vehicle-technical-royal-decree-1968/p-7a5b60c1ce02d6c60d2255ba (context), vehicle-technical-royal-decree-1968/p-274ab3b9bde924a8e76beabd (cited), vehicle-technical-royal-decree-1968/p-0d19587eef5802e93ec92219 (cited), vehicle-technical-royal-decree-1968/p-dbc2cd715c75827e6747757a (context), vehicle-technical-royal-decree-1968/p-96dc6b82f818c753f9caa6b2 (cited), vehicle-technical-royal-decree-1968/p-da6c081d9d5c596f646cb17b (cited), vehicle-technical-royal-decree-1968/p-825647deb7f308a753b0a035 (context), vehicle-technical-royal-decree-1968/p-013d8cfaf8094f130b682198 (context), vehicle-technical-royal-decree-1968/p-a6ade412b8c1204384053e87 (cited), vehicle-technical-royal-decree-1968/p-3e69f4d66255c71a3b05e1fd (context), vehicle-technical-royal-decree-1968/p-14ca8b0b82b6a0e62a8c8d0c (context), vehicle-technical-royal-decree-1968/p-e13cf0daeea7f09742138475 (cited), vehicle-technical-royal-decree-1968/p-b0f7b856825fd57740613fc3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1761ec88-5fae-4839-a30b-a4c8fb167fec","kind":"prohibition","title":"VLAREM II art. 5.15.0.5 § 2: in car parks for motor vehicles, garages and repair workshops (rubric 15) it is prohibited to stack easily flammable materials or products with hazard pictogram GHS02 under CLP, except dangerous liquids of group 2, or to place cans that contain or have contained petrol","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-74830bbf1e3eecfff0ca3afd","versionStart":"2019-10-01","quote":"§ 2. Het is verboden in de parkeerruimten voor motorvoertuigen, in de garages en herstellingswerkplaatsen:\n1° gemakkelijk brandbare materialen of producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening, met uitzondering van de gevaarlijke vloeistoffen van groep 2, op te stapelen;\n2° bussen met benzine of waarin benzine geweest is te plaatsen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f6be92769453c9643f4fb0e2","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:\n15.1. | 1° | | | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 3\n15.1. | 2° | | | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 2"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | | | | | | | 3 | | | | A"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:\n15.3. | 1° | | | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | | | | 2 | | | | A\n15.3. | 2° | | | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | | | | 2 | | | | A"},{"id":"e7","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-274ab3b9bde924a8e76beabd","quote":"Art. 1_VLAAMS_GEWEST.\n<KB 16-11-1984, art. 1> § 1. Classificatie volgens de internationale voertuigcategorieën :\n(1. (Categorie M : Voor het vervoer van passagiers ontworpen en gebouwde motorvoertuigen met tenminste vier wielen.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>\n(Categorie M1 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met ten hoogste acht zitplaatsen, die van de bestuurder niet meegerekend.)"},{"id":"e8","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-0d19587eef5802e93ec92219","quote":"AF - Voertuig voor meerdere doeleinden\nAndere motorvoertuigen dan die genoemd onder AA tot en met AC bestemd voor het vervoer van personen en hun bagage of goederen, in één enkele ruimte.\nEvenwel, zal een voertuig van type AF niet beschouwd worden als van categorie M1, maar van categorie N en gecodificeerd als FA, indien het aan de twee volgende voorwaarden voldoet :\n1. Het aantal zitplaatsen met uitzondering van die voor de bestuurder bedraagt niet meer dan zes;\nEen \"zitplaats\" wordt als aanwezig beschouwd indien het voertuig is uitgerust met \"toegankelijke\" zitplaatsverankeringen;\nOnder \"toegankelijke zitplaatsverankeringen\" worden verstaan verankeringen die kunnen worden gebruikt. Om te voorkomen dat verankeringen \"toegankelijk\" zijn maakt de fabrikant het gebruik ervan fysiek onmogelijk, door bijvoorbeeld de afdekplaten vast te lassen of door soortgelijke vaste bevestigingsmiddelen aan te brengen die niet met behulp van gewoonlijk beschikbaar gereedschap kunnen worden verwijderd;\n2. P - (M + N x 68) > N x 68, waarin :\nP = de technische toelaatbare maximummassa in beladen toestand (in kg);\nM = massa in rijklare toestand (in kg);\nN = aantal zitplaatsen met uitzondering van die van de bestuurder."},{"id":"e9","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-96dc6b82f818c753f9caa6b2","quote":"2. [Categorie N : Voor het vervoer van goederen ontworpen en gebouwde motorvoertuigen met ten minste vier wielen."},{"id":"e10","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-da6c081d9d5c596f646cb17b","quote":"Categorie N1 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van ten hoogste 3,5 ton."},{"id":"e11","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-da6c081d9d5c596f646cb17b","quote":"BB Bestelwagen\nBC Opleggertrekkend voertuig\nBD Aanhangwagentrekkend voertuig (aanhangwagentrekker)\nEen als BB geclassificeerd voertuig met een technisch toelaatbare maximummassa van niet meer dan 3500 kg wordt echter niet als een voertuig van de categorie N beschouwd indien :\n1. het meer dan zes zitplaatsen heeft, die van de bestuurder niet meegerekend,\nof\n2. het aan beide hierna genoemde voorwaarden voldoet :\ni) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt niet meer dan zes, en\nii) P - (M + N x 68) <= N x 68, waarbij :\nP = technisch toelaatbare maximummassa in beladen toestand (in kg);\nM = massa in rijklare toestand (in kg);\nN = aantal zitplaatsen, die van de bestuurder niet meegerekend.\nEen zitplaats wordt als aanwezig beschouwd indien het voertuig met \"toegankelijke\" zitplaatsverankeringen is uitgerust."},{"id":"e12","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-a6ade412b8c1204384053e87","quote":"44. \"personenwagen\" : elk voertuig van de categorie M1 waarvan de passagiersruimte uitsluitend is ontworpen en gebouwd voor het vervoer van personen en dat, bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;"},{"id":"e13","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-a6ade412b8c1204384053e87","quote":"47. \"wagen voor dubbel gebruik\" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen en zaken dat, bij het gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;"},{"id":"e14","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-e13cf0daeea7f09742138475","quote":"4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;"},{"id":"e15","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-e13cf0daeea7f09742138475","quote":"1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;"}],"actor":{"text":"Operator of a car park, garage or repair workshop for motor vehicles classified under rubric 15.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Do not stack GHS02 easily flammable materials or products (other than group 2 dangerous liquids) and do not keep petrol cans, full or empty, in the parking areas, garages and repair workshops.","evidenceIds":["e1"]},"conditions":[{"text":"Rubric 15 (classification list, version from 3 November 2026) covers: 15.1, a covered or open space where 3 to 25 motor vehicles or trailers that are not passenger cars, mopeds, motorcycles or rail vehicles are parked (class 3), or more than 25 (class 2); 15.2, workshops for inspecting, repairing and maintaining motor vehicles, bodywork included, other than those of 15.3 (class 3); 15.3, such workshops using more than 10 inspection pits or lifts when wholly in an industrial area, or more than 4 elsewhere (class 2).","evidenceIds":["e3","e4","e5","e6"]},{"text":"How vehicles count for rubric 15.1: the rubric itself refers to art. 1, § 2, 44° of the royal decree of 15 March 1968 for the definition of 'personenwagen'. In the version of art. 1 for the Flemish Region, 44° defines a 'personenwagen' as a category M1 vehicle whose passenger space is designed and built exclusively for carrying persons. Category N1 covers vehicles designed and built for carrying goods with a maximum mass of at most 3.5 tonnes, § 3 places dual-use cars fitted for goods, tractors and light lorries up to 3 500 kg in N1, and places passenger cars, dual-use cars and minibuses in M1. A contractor's van of category N1 is not of category M1, so it is not a 'personenwagen' and counts towards rubric 15.1, as do its lorries and trailers. An M1 multi-purpose vehicle of body type AF is treated as category N (code FA) when it has at most six seats besides the driver's and P - (M + N x 68) > N x 68; such a vehicle also counts. A van of body type BB of at most 3 500 kg is not treated as category N when it has more than six seats besides the driver's, or at most six and P - (M + N x 68) <= N x 68. An employee's private car of category M1 whose passenger space is built only to carry persons is a 'personenwagen' and is not counted.","evidenceIds":["e3","e4","e7","e8","e9","e10","e11","e12","e13","e14","e15"]}],"exceptions":[{"text":"Dangerous liquids of group 2 are excluded from the stacking ban.","evidenceIds":["e1"]}],"limitations":["Research proposition reviewed by Opus against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines.","Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Chapter 5.15 applies to installations under rubric 15 of the classification list (art. 5.15.0.1). Rubric 15 is quoted from the saved annex extract (flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03, publisher version 1553165 from 3 November 2026, passage p-0e5178b43d95c59ff10c46f9), read on 10 December 2026. On that reading, a contractor's depot falls under 15.1 when 3 or more motor vehicles or trailers other than passenger cars, mopeds, motorcycles and rail vehicles are parked there, covered or not, and a workshop where it inspects, repairs or maintains its own vehicles falls under 15.2 or 15.3; 15.2 names no lower threshold in the quoted row. The definition of 'personenwagen' that rubric 15 relies on is stated by the rubric itself: its heading refers to art. 1, § 2, 44° of the royal decree of 15 March 1968. VLAREM II art. 1.1.2 gives no definition of its own, and the saved VLAREM II text does not define the term elsewhere. That decree is saved (vehicle-technical-royal-decree-1968, Justel consolidation updated to 27 November 2026) and was read on 10 December 2026: art. 1, §§ 1 to 3, in the version for the Flemish Region (last footnote: decree of the Flemish Government of 15 July 2022, in force 1 November 2022). Point 44° reads the same in the federal, Walloon and Brussels versions. The rubric does not say which regional version or which date of the decree it means; using the Flemish version as in force now is a reading. That a dual-use M1 car ('wagen voor dubbel gebruik', 47°) is not a 'personenwagen' and so counts is a literal reading of 44° and 47°, not stated. The rubric counts the vehicles parked in the space and does not distinguish who owns them; that an employee's private N1 van parked at the depot counts, and a private M1 passenger car does not, is a reading. Which category a BB van of at most 3 500 kg has when it is not treated as category N, and so whether it counts, is not stated in the quoted text and is not claimed. Whether a minibus (48°, category M1 with a van or bus body) is a 'personenwagen' is not claimed. Where a vehicle's category is shown (for instance on its registration papers) is not in the quoted text. The class figure is read from the position in the extracted table rows, which carry no column headings. The letter A at the end of the 15.2 and 15.3 rows is not claimed: counted by position it stands four cells after the class figure, in the last column of the row, and not in column 5 (the environmental coordinator column of art. 4.1.9.2.1). Rubrics 15.4 (vehicle washing) and 15.6 (damaged vehicles and wrecks) were read and are not claimed.","'Group 2' refers to VLAREM's grouping of dangerous liquids in the definitions, which was not read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from vehicle-technical-royal-decree-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e1"],"note":"Latest start of the parts: rubric 15 of annex 1 to VLAREM II is archived in the version from 3 November 2026. Art. 5.15.0.5 is archived in the version from 1 October 2019, so the prohibition applied before with an earlier version of the rubric."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b6173ff4-186b-4592-96d9-35ee09030624

- inputSha256: `9d1459ecf66f1fbc53390de4e465178875c1e4040ccfcc4767ee184816d2f6af`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-9117f6a10a717232d14646b3 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-d7bb7622496979dfc4c63119 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-691f6a9b1154ac250f77b9fa (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-ed5043d2ae17b4de0d109a53 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-5d69ebd45935f092cf6ad895 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-89118c2d3f09955af212ff02 (cited), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-6f72d359089d3cf56e9ec0cc (context), flemish-vlarem-ii-1995/p-014c2f795b109e0e7507ffa1 (cited), flemish-vlarem-ii-1995/p-197aefc9cb343bca65084472 (cited), flemish-vlarem-ii-1995/p-12f9ee81d16646acd937415a (cited), flemish-vlarem-ii-1995/p-648af40d7f95eb3afd58f2c3 (cited), flemish-vlarem-ii-annex-5-17-1-clp-decree-2014-05-16-gazette/p-fe9b4e6ef3fb6e265cdaa891 (cited), flemish-vlarem-ii-1995/p-f5b7b6cf6e9d373ed70a5f8e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6173ff4-186b-4592-96d9-35ee09030624","kind":"threshold","title":"VLAREM II annex 5.17.1 part D (version from 1 June 2015, binding text in the Official Gazette of 24 September 2014) with art. 5.17.4.1.6, separation distances for above-ground storage of hazardous solids and liquids, unless the permit says otherwise not applicable to laboratory stores, stores below the class 3 lower limit of the matching rubric or rubric 17.4 stores (art. 5.17.4.1.6 § 4): the largest distance from all tables applies; explosive products (GHS01) are kept in a separate room unless a code of good practice allows otherwise; gases (GHS04) follow the gas separation distances; oxidising products (GHS03) are kept at least 5 m from flammable products (GHS02), 10, 15 or 20 m where the store is class 2, class 1 or rubric 17.2.2, applying the strictest class; products liable to self-ignite or to give flammable gases with water are kept at least 5 m from other hazardous products; for other products the pictogram with precedence (GHS02, GHS06, GHS05, GHS08, GHS07, GHS09) sets the mutual distance (GHS02 to GHS06 or GHS08 3 m, GHS05 to any other 1 m, GHS02 to GHS07 or GHS09 1 m, otherwise 0 m); distance 0 m allows stacking together; in doubt the largest distance applies; distances to the property boundary range from 1 m (GHS07) to 7.5 m (GHS01 liquids, GHS03 liquids), to a liquid-oxygen tank from 1/0 m (GHS03) to 7.5/5 m (GHS01), to a liquid inert-gas tank 1 m (5/3 m for GHS02), to more than 3,000 l of hydrogen in a battery from 1 m (GHS07) to 7.5/5 m (GHS01, GHS03); a safety screen may shorten the distances and the permit may deviate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-d7bb7622496979dfc4c63119","versionId":"1255941","versionStart":"2015-06-01","quote":"De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in de tabellen."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"D. Scheidingsafstanden voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"De opslag van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 moet gescheiden worden van andere gevaarlijke producten. Deze scheiding betekent een afzonderlijk lokaal tenzij op basis van een code van goede praktijk voor vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 andere situaties kunnen toegelaten worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"De opslag van oxiderende vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS03 wordt gescheiden gehouden van alle brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02 met een minimum scheidingsafstand van 5 m."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"· 10 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in klasse 2"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"· 15 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in klasse 1"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"· 20 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in rubriek 17.2.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"Indien de klasse-indeling per opslagplaats verschilt voor beide categorieën van producten, wordt de strengste voorwaarde nageleefd."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"Indien er geen scheidingsafstand is voorgeschreven of indien de scheidingsafstand gelijk is aan 0 m, mogen de betrokken gevaarlijke producten samen gestapeld worden."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"Algemeen geldt dat bij twijfel de te hanteren scheidingsafstand de grootste is van de afstanden die uit deze bijlage volgen."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"Gevaarlijk product gekenmerkt door gevarenpictogram** | GHS06 | GHS09 | GHS05 | GHS07 | GHS01 | GHS03 | GHS02 | GHS08"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"Limieten eigendom | 5 / 3 | 3 / 2 | 2 | 1 | 7,5 / 5 | 7,5 / 2 | 5 | 5 / 3"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"scheidingsafstand vloeistoffen/scheidingsafstand vaste stoffen"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"** Voor gevaarlijke producten gekenmerkt door meerdere gevarenpictogrammen is de te hanteren scheidingsafstand de grootste van de afstanden die uit deze tabel volgen."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"Tank vloeibare inerte gassen (bv. N2, Ar, ...) | 1 | 1 | 1 | 1 | 1 | 1 | 5 / 3 | 1"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"Tank vloeibare zuurstof | 5 / 3 | 3 | 3 | 3 | 7,5 / 5 | 1 / 0 | 5 | 5 / 3"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"Opslag van meer dan 3.000 l H2 in een batterij | 5 | 3 | 2 / 1 | 1 | 7,5 / 5 | 7,5 / 5 | 5 | 5"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-89118c2d3f09955af212ff02","versionId":"1255941","versionStart":"2015-06-01","quote":"(schema: niet opgenomen)"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-014c2f795b109e0e7507ffa1","versionStart":"2017-02-23","quote":"§1. Ten opzichte van bovengrondse compartimenten voor producten gekenmerkt door een of meerdere gevarenpictogrammen worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.17.1."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12f9ee81d16646acd937415a","versionStart":"2017-02-23","quote":"§3. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden tussen gevaarlijke producten onderling:"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-197aefc9cb343bca65084472","versionStart":"2017-02-23","quote":"§2. De afstanden, vermeld in paragraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand die horizontaal omheen dit scherm wordt gemeten tussen het beschouwde compartiment en de elementen, vermeld in bijlage 5.17.1, minstens gelijk is aan de minimale scheidingsafstanden, vermeld in paragraaf 1."},{"id":"e24","sourceId":"flemish-vlarem-ii-annex-5-17-1-clp-decree-2014-05-16-gazette","passageId":"p-fe9b4e6ef3fb6e265cdaa891","quote":"75328 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE"},{"id":"e25","sourceId":"flemish-vlarem-ii-annex-5-17-1-clp-decree-2014-05-16-gazette","passageId":"p-fe9b4e6ef3fb6e265cdaa891","quote":"75330 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE"},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-648af40d7f95eb3afd58f2c3","versionStart":"2017-02-23","quote":"§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de scheidingsafstanden niet van toepassing op :"},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-648af40d7f95eb3afd58f2c3","versionStart":"2017-02-23","quote":"1° de vloeistoffen en vaste stoffen opgeslagen in laboratoria;"},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-648af40d7f95eb3afd58f2c3","versionStart":"2017-02-23","quote":"2° de vloeistoffen en vaste stoffen waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in klasse 3 van de overeenkomstige indelingsrubriek bepaald aan de hand van het gevarenpictogram dat voor de scheidingsafstand determinerend is;"},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-648af40d7f95eb3afd58f2c3","versionStart":"2017-02-23","quote":"3° de opslagplaatsen vermeld in rubriek 17.4."}],"actor":{"text":"The operator of a classified above-ground storage of hazardous solids and liquids (rubric 17; section 5.17.4 of VLAREM II).","evidenceIds":["e2","e20"]},"action":{"text":"Respects the separation distances of annex 5.17.1 towards above-ground compartments, keeping explosive products in a separate room, oxidising products away from flammable products, and the other hazardous products at the mutual distances of the scheme of part D.","evidenceIds":["e1","e3","e5","e21","e24","e25"]},"conditions":[{"text":"The distance to apply between two elements is the largest of the distances in all tables; in doubt, the largest distance resulting from the annex applies.","evidenceIds":["e1","e11"]},{"text":"In the table of other separation distances (property boundary, tanks of liquid inert gas or oxygen, hydrogen batteries), a product with several pictograms takes the largest distance that table gives for its pictograms.","evidenceIds":["e15","e12"]},{"text":"Where the class of the store differs for the two product categories (GHS03 and GHS02), the strictest condition applies.","evidenceIds":["e9"]},{"text":"Where no separation distance is prescribed or it is 0 m, the products may be stacked together.","evidenceIds":["e10"]},{"text":"The scheme of part D (binding Gazette text, printed page 75330; Codex states 'schema: niet opgenomen') works in this order: separate products that can react dangerously with each other; GHS01 products are stored under a code of good practice for explosive products; gases (GHS04) are stored under the separation distances for gases; GHS03 products follow the oxidising-products rule; products liable to self-ignite or to form flammable gases on contact with water are stored at least 5 m from other hazardous products; for the remaining products the pictogram with precedence on the label decides, in the order GHS02, GHS06, GHS05, GHS08, GHS07, GHS09, and the mutual distance follows the scheme's table.","evidenceIds":["e19","e25"]},{"text":"A safety screen may reduce the distances if the distance measured horizontally around it still meets the minimum.","evidenceIds":["e23"]}],"exceptions":[{"text":"A code of good practice for GHS01 products may allow situations other than a separate room.","evidenceIds":["e3"]},{"text":"The environmental permit may deviate from the minimum distances between hazardous products (code of good practice, safety report or risk analysis by a safety-report expert).","evidenceIds":["e22"]},{"text":"Unless the environmental permit says otherwise, the separation distances do not apply to liquids and solids stored in laboratories, to liquids and solids whose total storage capacity per store is below the lower limit of class 3 of the matching classification rubric, determined by the pictogram that decides the separation distance, or to stores of rubric 17.4 (art. 5.17.4.1.6 § 4).","evidenceIds":["e26","e27","e28","e29"]}],"quantities":[{"text":"GHS03 (oxidising) from GHS02 (flammable): at least 5 m; where both are present, 10 m for a store classified in class 2, 15 m in class 1 and 20 m under rubric 17.2.2.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Mutual distances by pictogram with precedence (scheme of part D): GHS02 to GHS06 3 m, to GHS08 3 m, to GHS05 1 m, to GHS07 1 m, to GHS09 1 m; GHS05 to every other of these pictograms 1 m; GHS06, GHS08, GHS07 and GHS09 among themselves 0 m; products liable to self-ignite or to form flammable gases with water at least 5 m from other hazardous products.","evidenceIds":["e25","e19"]},{"text":"Distance to the property boundary (liquids / solids where two values are given): GHS06 5/3 m, GHS09 3/2 m, GHS05 2 m, GHS07 1 m, GHS01 7.5/5 m, GHS03 7.5/2 m, GHS02 5 m, GHS08 5/3 m.","evidenceIds":["e12","e13","e14"]},{"text":"Distance to a tank of liquid inert gas (N2, Ar): 1 m for every pictogram except GHS02 (5 m liquids / 3 m solids).","evidenceIds":["e12","e16","e14"]},{"text":"Distance to a tank of liquid oxygen: GHS06 5/3 m, GHS09, GHS05 and GHS07 3 m, GHS01 7.5/5 m, GHS03 1/0 m, GHS02 5 m, GHS08 5/3 m.","evidenceIds":["e12","e17","e14"]},{"text":"Distance to more than 3,000 l of hydrogen in a battery: GHS06 5 m, GHS09 3 m, GHS05 2/1 m, GHS07 1 m, GHS01 7.5/5 m, GHS03 7.5/5 m, GHS02 5 m, GHS08 5 m.","evidenceIds":["e12","e18","e14"]}],"limitations":["Research package rq-4a2a48c6a2bca1e93f04553000214886 (flemish-vlarem-ii-1995). Assigned passages p-f97771924fbafd20529f451e, p-58e37740847ab55b907a42c9; context passages p-54bc7c31cbf13a32f770c955. Phase 2 (9 December 2026): the annex is now quoted from the separately archived Codex article version (flemish-vlarem-ii-annex-5-17-1-2015-06-01, version ID 1255941, passages p-d7bb7622496979dfc4c63119, p-5d69ebd45935f092cf6ad895, p-89118c2d3f09955af212ff02), whose extraction keeps one table row per line with the header row of pictograms. Every distance of the earlier reading (GHS03/GHS02 5, 10, 15, 20 m; property boundary per pictogram) was checked against those rows and is unchanged; the rows for liquid inert-gas and oxygen tanks and hydrogen batteries were added, as were art. 5.17.4.1.1 and art. 5.17.4.1.6 §§ 1-3 (context passages of flemish-vlarem-ii-1995).","Source: Codex Vlaanderen open data. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of annex 5.17.1 (from 1 June 2015, version ID 1255941, no end date), art. 5.17.4.1.1 (from 1 June 2015) and art. 5.17.4.1.6 (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends annex 5.17.1, art. 5.17.4.1.1 or art. 5.17.4.1.6; the chemical waste-gas decree (arts. 16 to 19, from 12 December 2026) amends only arts. 5.17.4.5.1 to 5.17.4.5.4 of the same section (vapour losses of storage tanks), which are not quoted here. A fourth saved decree, of 16 October 2026 (flemish-environment-technical-amending-decree-2026-10-16, Gazette 26 November 2026, in force 6 December 2026 according to the source list), corrects a cross-reference in art. 5.17.4.3.19 § 7 of the same section (its art. 4); that paragraph is not quoted here. The version from 23 February 2017 of art. 5.17.4.1.6 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 397 (p-70c28ad262b61fd06fff56ef) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in §§ 3 and 4, and states that the article was inserted by the decree of 16 May 2014. That decree and the decree behind the versions from 1 June 2015 of annex 5.17.1 and art. 5.17.4.1.1 are not archived, so that wording still rests on Codex.","The annex keeps an editorial note before a sentence on gases ('Niet weerhouden was vroeger n=ook niet expliciet opgenomen!') in both the old copy and the separately archived Codex version, followed by 'De opslag van gassen (zoals typisch flessen ; aerosolen worden hiermee niet bedoeld) wordt gescheiden gehouden van de opslag van gevaarlijke vaste stoffen en vloeistoffen.' The binding text of annex 8 of the decree of 16 May 2014 in the Official Gazette of 24 September 2014 (flemish-vlarem-ii-annex-5-17-1-clp-decree-2014-05-16-gazette, printed page 75328) lists only the GHS01 and GHS03 rules in part D, point 1, so that sentence is a drafting remark copied into the consolidation and is not stated here as law. The scheme for mutual distances that Codex leaves out ('schema: niet opgenomen') is in the same Gazette excerpt (printed page 75330).","Tables A to C of the annex (aerosols, gases in portable containers, fixed gas reservoirs) are not part of this proposition; table B is proposed in lk-e523e72d-89b1-4f26-9948-6dcd71ac8975.","Scope: section 5.17.4 applies to rubric 17 installations for hazardous solids or liquids (art. 5.17.4.1.1). Whether a company's paint, solvent or fuel store is classified depends on rubric 17.3 of the classification list (for example 17.3.2.1.1 for diesel and gas oil from 100 kg outside a dwelling, class 3); the office enters the classification from its permit or notification. Art. 3.1.1 § 5 exempts existing storage (art. 3.2.3.1) from siting rules that became applicable or stricter only through the CLP adaptation.","For Flie: a store record could show these distances as an office reminder; Flie must not decide a store complies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: the gas-cylinder separation was removed from the title, action and evidence (old e4), because the binding Gazette text of part D (printed page 75328) does not contain it and Codex places it after an editorial 'not retained' remark; the Gazette scheme instead sends gases (GHS04) to the gas separation distances.","LR5 improvement 2026-12-15: the scheme of part D was read visually in the archived Gazette scan (printed page 75330) and added: order of the decision steps, the 5 m rule for products liable to self-ignite or to form flammable gases with water, the precedence GHS02, GHS06, GHS05, GHS08, GHS07, GHS09 and the table of mutual distances (GHS02-GHS06 3 m, GHS02-GHS08 3 m, GHS05 to any other 1 m, GHS02-GHS07 and GHS02-GHS09 1 m, the others 0 m). The scan has no text layer and no OCR transcription is archived, so the evidence quotes (e24, e25) only anchor the printed pages; the values rest on a visual reading of the scan and need a transcription before any automated use. The footnote of the scheme gives examples of products that react dangerously (acids with hypochlorite, peroxides with strong bases, strong acids with strong bases); it is not quoted.","LR5 improvement 2026-12-15: the 'largest distance for several pictograms' rule is now limited to the table of other separation distances, where footnote ** places it; mutual distances follow the precedence of the scheme.","LR5 improvement 2026-12-15: art. 5.17.4.1.6 § 4 (p-648af40d7f95eb3afd58f2c3, version from 23 February 2017) was added as an exception: unless the permit says otherwise, the separation distances do not apply to laboratory stores, to stores below the class 3 lower limit of the matching rubric for the determining pictogram, or to rubric 17.4 stores. Many small packaged depot stores of a construction company may fall under point 2° or 3°; whether they do depends on the rubric and quantities, which Flie does not decide."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e21"],"note":"Start of the archived version of art. 5.17.4.1.6 of VLAREM II, the latest among the quoted parts; it follows from the version date of that text. Annex 5.17.1 applies since 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-26eaf349-5ed5-4df7-9913-a49021a30ab2

- inputSha256: `c0b45d7bfbfb408dca429117980f32e5b5e2cec07e01609559e8d8166b1b724f`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-086ec861b24246a8bd8064a6 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (cited), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (context), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-5f544342d50d21fece20ff34 (context), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-b09067feb4c0bcbacd3f64e0 (cited), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-9fc7e09db768841fb7e6fe44 (context), flemish-foreign-workers-amendment-2025-10-24/p-93b5afb094bb53ead2422728 (cited), flemish-foreign-workers-amendment-2025-10-24/p-51bf827e066fae7a8796759e (context), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (context), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (cited), flemish-foreign-workers-amendment-2025-10-24/p-61192a52ebb98aa7acc054ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26eaf349-5ed5-4df7-9913-a49021a30ab2","kind":"definition","title":"Flemish Region chain liability: from 1 January 2026 the principal, the contractor, the intermediate contractor and the direct contractor or subcontractor each act as GDPR controllers for the personal data of the third paragraph processed to meet the due-diligence condition (Act of 30 April 1999, art. 12/4_VLAAMS_GEWEST, par. 1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679"},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid"},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend"},{"id":"e5","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e6","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal"},{"id":"e7","sourceId":"flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19","passageId":"p-b09067feb4c0bcbacd3f64e0","quote":"ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025"},{"id":"e8","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid"},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-93b5afb094bb53ead2422728","versionId":"1534511","quote":"artikel 12/4, §1, tweede lid, 2°, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025"},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-24e2c76e5a7c6a910761d0bf","versionId":"1534517","versionStart":"2025-12-12","quote":"Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026."},{"id":"e11","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"From 1 January 2026: the principal, the contractor, the intermediate contractor and the direct contractor or subcontractor, each ('elk'); a principal who is a natural person engaging a contractor for exclusively private purposes is outside par. 1. Historical: the 2023 wording named the contractor, the intermediate contractor and the direct subcontractor, without 'elk'.","evidenceIds":["e2","e4","e1","e9","e10"]},"action":{"text":"Each acts as controller within the meaning of art. 4, 7) of Regulation (EU) 2016/679 for the processing of the personal data referred to in art. 12/4, § 1, third paragraph (the direct (sub)contractor's identification and contact data and the personal, residence-status and employment data of the foreign workers and foreign self-employed persons) in the context of meeting the condition of art. 12/4, § 1, first to third paragraphs. The 2023 wording designated the controllers for the processing of personal data in the context of meeting that condition, without limiting it to the data of the third paragraph.","evidenceIds":["e2","e8","e1","e3"]},"exceptions":[{"text":"From 1 January 2026, par. 1 does not apply to a principal who is a natural person engaging a contractor for exclusively private purposes.","evidenceIds":["e4"]}],"timing":[{"text":"Commencement and transitional rules: art. 6 of the Flemish decree of 27 October 2023 inserted this text in art. 12/4, § 1; art. 2 of the Flemish Government decree of 26 April 2024 set its commencement at 1 January 2025, and art. 1 of the decree of 20 December 2024 replaced the year 2025 by 2026 (the Justel annotation still shows 1 January 2025; the instrument prevails). The decree of 27 June 2025 (not archived; Justel annotation: in force 1 January 2026) replaced art. 12/4, § 1, second paragraph, 2° and added the principal and the direct contractor to par. 1, including the controller designation. The archived Flemish Government decree of 24 October 2025 is based on art. 12/4, § 1, second paragraph, 2° 'vervangen bij het decreet van 27 juni 2025' and brings arts. 79/1 to 79/3 of the 2018 decree into line from 1 January 2026 (its art. 6), so the later wording is the one applying on the research date; the 2023 wording, which on the archived instruments took effect the same day, never applied on its own. The exact commencement of the June 2025 decree rests on the Justel annotation and the implementing decree, not on its archived text. The decree of 19 June 2026 amended the risk-sector clause (Justel annotation: in force 19 July 2026). No transitional rule for subcontracts concluded before 1 January 2026 was found in the archived texts; whether the text covers them is unknown.","evidenceIds":["e5","e6","e9","e10","e7"]}],"limitations":["As controllers each party bears the GDPR duties, including the principles of art. 5 (lk-0b282307-282f-4da5-b428-b11ae03f133b and its successors), information of the data subjects (arts. 13 and 14) and security; the page's reminders of purpose limitation, minimisation, secure storage and processor selection, and its recommendation of contractual arrangements on informing the data subject, are guidance restating those GDPR duties, not separate Flemish rules. Whether the parties are joint controllers under GDPR art. 26 was not assessed; the later wording says each ('elk') acts as controller.","Research package of the original record (Flemish chain liability, privacy section).","Sources: the Justel consolidated Dutch text of the Act of 30 April 1999 (foreign-workers-act-1999, text updated to 9 July 2026), which shows art. 12/4_VLAAMS_GEWEST in the 2023 wording (passage p-ac4635f9c9cf11d58d29efa7) and in a later version marked 'TOEKOMSTIG RECHT' (passages p-8c702c801b37e52b62548619 and p-17de30dafa592b7fe1c5fd10, with the decrees of 27 June 2025, annotated in force 1 January 2026, and 19 June 2026, annotated in force 19 July 2026, a date after the text update, which explains the label). Justel consolidations and their annotations are reading aids, not the Official Gazette; the decree of 27 June 2025 is not archived, so the exact commencement of the later wording is not verified against the Official Gazette (research date 16 December 2026).","Regional rule: art. 12/4_VLAAMS_GEWEST applies to activities in the Flemish Region; the Brussels and Walloon regimes were not examined.","Government guidance (Flemish chain-liability page, flemish-chain-liability-page, INSTRUCTION, not law): the page says the direct (sub)contractor 'mag een kopie van documenten met persoonsgegevens van buitenlandse werknemers of zelfstandigen overmaken' to the principal or the contractor one level up, that the data may be used only for chain liability, that only the listed documents may be requested or shared, that documents must be stored securely and accessible only to authorised persons, that contractual arrangements on informing the data subject are recommended, that data may be kept 'vijf jaar na het afronden van het betrokken project' (p-603b19c18196140366423fde) and documents kept for inspection 'tot vijf jaar na de samenwerking' (p-f96f22644bdd902bb6d1be4d), and that complying with the due-diligence duty 'is niet verplicht, maar wordt sterk aangeraden' (p-8048b88b1fe9b1be568ec636). These statements are guidance only and set no rule in this record; the five-year figure is found in no archived binding text.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-b8c59b20-7de7-41e8-b508-db17001361f0, which two blind Opus initial reviews (run-lr5-opus-w7-c961-a and -b) found stated the Flemish guidance page as law and bundled a transfer permission, purpose limitation, minimisation, security, a recommendation and a retention period. This record rests on the binding text of art. 12/4_VLAAMS_GEWEST, § 1 of the Act of 30 April 1999; the page is kept as guidance in limitations. The original keeps its text and history.","LR5 improvement 2026-12-16 (Opus, fix after final review): stated the wording applying from 1 January 2026 as current, consistently with lk-b5622c8e (archived Flemish Government decree of 24 October 2025, legal basis and arts. 2 to 5 in force 1 January 2026), narrowed the designation to the personal data of the third paragraph and confined 'elk' to that wording, and kept the 2023 wording as historical, after the blind final reviews run-lr5-opus-w7-c961-fin-a and -b.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b8c59b20-7de7-41e8-b508-db17001361f0","evidenceIds":["e1","e2","e3"],"note":"Successor of the compound original, rebased on the binding art. 12/4_VLAAMS_GEWEST, par. 1 text instead of the guidance page."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11","e10"],"note":"Art. 12/4 (Flemish version) of the Act of 30 April 1999: the controller wording and the exception for private principals carry marker 4 (Flemish decree of 27 June 2025, art. 3), in force 1 January 2026. The decree of 27 June 2025 itself is not archived. A narrower wording was inserted by the decree of 27 October 2023, with a marker of 1 January 2025 whose start was later postponed to 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6bccbf7d-2890-4358-8016-26daeeaeece4

- inputSha256: `2cf020005ec5f58a3d20749189f587d85be9f4f5b0f26accd8fe3ae36ac128b7`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (context), flemish-chain-liability-page/p-37f8b49758cc49080abc85b9 (context), flemish-chain-liability-page/p-9bcaf61a978761fee51a94d9 (cited), flemish-chain-liability-page/p-2f76486c71fe7b3b3a3dc66e (context), foreign-workers-act-1999/p-7ad104335a4eec8aea4ed0c3 (context), foreign-workers-act-1999/p-5f6cd773b23bae6b9ca9835e (cited), foreign-workers-act-1999/p-599c6db4cbefc28d16480e9c (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6bccbf7d-2890-4358-8016-26daeeaeece4","kind":"prohibition","title":"Flemish art. 12/4, § 2 (wording from 1 January 2026): a principal, main contractor or intermediate contractor in a chain of subcontractors is punished for an infringement by its indirect subcontractor only if, before its own infringement, it knew that this subcontractor employs illegally staying third-country nationals","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"[3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3"},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e5","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e6","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk"},{"id":"e7","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e8","sourceId":"flemish-chain-liability-page","passageId":"p-9bcaf61a978761fee51a94d9","quote":"U bent als opdrachtgever, hoofdaannemer of intermediaire aannemer enkel aansprakelijk als u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders door uw onrechtstreekse (onder)aannemer. De inspectiediensten moeten dit aantonen."},{"id":"e9","sourceId":"flemish-chain-liability-page","passageId":"p-9bcaf61a978761fee51a94d9","quote":"sowieso aansprakelijk bent als de inspectiediensten kunnen aantonen dat u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders."},{"id":"e10","sourceId":"foreign-workers-act-1999","passageId":"p-5f6cd773b23bae6b9ca9835e","quote":"Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet."},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e13","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e17","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e18","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e19","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"Principal (opdrachtgever), main contractor or intermediate contractor in a chain of subcontractors, for activities in the Flemish Region, whose indirect subcontractor (not its direct contractor or subcontractor) commits an infringement of art. 12/1, § 1 or art. 12/2 of the Act of 30 April 1999 or of art. 22, 1° of the decree of 15 October 2021.","evidenceIds":["e1"]},"action":{"text":"Is punished with prison of six months to three years and a criminal fine of EUR 600 to 6,000, or one of these (nominal amounts of the special law; for facts from 1 September 2026 read under Criminal Code art. 78 as a level-2 penalty with fines of EUR 4,800 to 48,000 per foreign national, see quantities), only if, before its own infringement, it knew that its indirect subcontractor employs one or more illegally staying third-country nationals; the social-law inspectors may prove that knowledge by any means. Without such prior knowledge § 2 does not punish it; no written declaration or due diligence is required towards indirect subcontractors.","evidenceIds":["e1","e2","e3","e8","e9","e10","e13"]},"conditions":[{"text":"Prior knowledge, before its own infringement, that the indirect subcontractor employs illegally staying third-country nationals; proof by the social-law inspectors with all means of evidence.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The principal was added to § 2 by art. 3 of the decree of 27 June 2025, in force on 1 January 2026 according to the Justel note. In the earlier wording § 2 named only the main contractor and the intermediate contractor, and a principal within a subcontracting chain was punished under the earlier § 3, 2° only on prior knowledge and only for an infringement of art. 12/2 by a subcontractor following its contractor.","evidenceIds":["e5","e6","e7"]},{"text":"Book I of the Criminal Code (Act of 29 February 2024) entered into force on 1 September 2026 (art. 38), as did art. 1, third paragraph, of the Act of 5 March 1952 (Act of 16 March 2026); the level-2 reading and x8 fine multiplication apply to facts from that date, earlier facts keep the surcharge reading.","evidenceIds":["e16","e13","e14","e19"]}],"quantities":[{"text":"The fine is multiplied by the number of foreign nationals concerned, but the multiplied fine may not exceed one hundred times the maximum fine.","evidenceIds":["e4"]},{"text":"The penalty amounts of art. 12/4 (six months to three years and/or EUR 600 to 6,000) are the nominal amounts of the special law. For facts from 1 September 2026 Book I of the Criminal Code applies to this offence (Flemish art. 16 of the Act; Criminal Code art. 77), and art. 78, § 1, 7° reads the penalty (maximum three years' imprisonment) as a level-2 penalty; under its second paragraph the minimum and maximum fine are the statutory amounts multiplied by 8 (EUR 4,800 to 48,000, multiplied by the number of foreign nationals concerned), and under art. 78, § 6 the judge may not impose a heavier penalty than the special law provides. How the one-hundred-times cap combines with the x8 multiplication is not stated in the archived texts and stays unknown. Art. 1, third paragraph, of the Act of 5 March 1952 (added by art. 2 of the Act of 16 March 2026, in force 1 September 2026) sends special laws and regulations that set no penalty level to art. 78, § 1, second paragraph, of the Criminal Code, so the multiplication by 8 is the reading of these amounts; the explanatory memorandum of the Social Penal Code bill (Chamber 56-1373/001) reads the 2.5 surcharge decimes of art. 1, first paragraph, on top (a multiplication by 10), which is a parliamentary reading and not law (open question 49 in docs/open-questions-details.md, closed on 10 December 2026 on the value of the legal instruments, 8).","evidenceIds":["e10","e11","e12","e13","e15","e16","e17","e18","e19"]},{"text":"For facts before 1 September 2026 the statutory fine amounts are increased by the criminal surcharges (opdeciemen) applicable at the time of the facts (Criminal Code art. 78, § 1, second paragraph).","evidenceIds":["e13","e14"]}],"limitations":["Only § 2 of art. 12/4 is stated. The direct-link rule (§ 1: no penalty with the written declaration and, in risk sectors, due diligence; still punished on prior knowledge) is in lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e; the natural-person principal acting for exclusively private purposes (§ 3) is in lk-2d87b730-d26c-4be5-90e3-dd942da75b56. § 2 contains no exclusion for a private natural-person principal; whether it reaches such a principal in a chain was not analysed.","The Flemish guidance page states the same (e8, e9: 'enkel aansprakelijk als u vooraf op de hoogte was'), and that whatever one's role one is punishable on proven prior knowledge.","Regional rule (Flemish Region): art. 12/4_VLAAMS_GEWEST of the Act of 30 April 1999 as consolidated by Justel (version marked 'TOEKOMSTIG RECHT', with the decree of 27 June 2025, art. 3, noted in force on 1 January 2026). The decree of 27 June 2025 is not archived and is known only through this consolidation; the Brussels and Walloon regimes were not examined.","The infringements referred to (art. 12/1, § 1 and art. 12/2 of the Act; art. 22, 1° of the decree of 15 October 2021) were not analysed for this record. The penalty amounts in the consolidated text are the nominal amounts of the special law; their reading under Book I of the Criminal Code is stated in quantities. Whether an administrative-fine alternative exists under the Flemish decree of 30 April 2004 was not established and stays unknown.","The Flemish guidance page (flemish-chain-liability-page) describes the same rule in terms of 'aansprakelijkheid'; in law the consequence is punishability under art. 12/4, not civil liability. The page is kept only as corroboration.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule; Flie never assesses residence status or prior knowledge.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-c7cd0d76-b5c0-45ad-b238-59490300ef4a, which two blind Opus initial reviews (run-lr5-opus-w12-d83b-a and -b) found joined the direct-link, indirect-link and private-principal rules and stated them from the guidance page only; this record states § 2 from the binding text.","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-d845-fa and -fb): the nominal penalty of art. 12/4 was presented without its in-force reading. Added the reading under Criminal Code Book I (Flemish art. 16 of the Act; Criminal Code arts. 77 and 78, § 1, 7°, second paragraph and § 6; Book I in force 1 September 2026, art. 38): level 2, fines x8 (EUR 4,800 to 48,000 per foreign national), no heavier penalty than the special law; surcharges for earlier facts. As in lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468; other consequences of art. 78 and the interaction of the 100x cap with x8 are not stated.","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-fin2-fa and -fb): cited art. 1, third paragraph, of the Act of 5 March 1952 (added by the Act of 16 March 2026, in force 1 September 2026; criminal-surcharges-act-1952-03-05, p-ffcd467d4bd7204ab2e43494) as the basis of the multiplication by 8 for facts from 1 September 2026, and recorded that the explanatory memorandum's reading of 2.5 surcharge decimes on top (x10) is a parliamentary reading, not law (open question 49, closed 10 December 2026). The final review's proposal to add x1.25 on top of x8 was dismissed on that paragraph and art. 78, § 1, second paragraph ('vermenigvuldigd met 8')."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c7cd0d76-b5c0-45ad-b238-59490300ef4a","evidenceIds":["e1","e8"],"note":"Indirect-link rule of art. 12/4, § 2, split from the compound guidance-based record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e16","e19","e5"],"note":"Latest start of the parts: the surcharge and criminal-law wording the record relies on applies from 1 September 2026. The offence itself, art. 12/4, § 2 (Flemish version) of the Act of 30 April 1999, has its present wording from 1 January 2026, and an earlier version applied before that."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7549aa6e-797a-4b00-8a50-637f785a7e1e

- inputSha256: `722ea29e308e1f7443782ced659c3f0d01da8c4444b87459b8fac4d2150481bf`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-b73071527318f5e476287704 (context), foreign-workers-act-1999/p-1ebd6ae9f0cab141cfb0f6ce (cited), foreign-workers-act-1999/p-cede6f62eac9388bf56ddfdf (context), foreign-workers-act-1999/p-66ac7d49da23267eabb7c862 (context), foreign-workers-act-1999/p-572192016d78b82a09153180 (cited), foreign-workers-act-1999/p-a1fd2f9dda44f223e287c4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7549aa6e-797a-4b00-8a50-637f785a7e1e","kind":"reference","title":"Act of 30 April 1999 on foreign workers: regional variants apply; repealed for the Brussels-Capital Region from 1 October 2024; consolidated text to 9 July 2026","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-1ebd6ae9f0cab141cfb0f6ce","quote":"Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-1ebd6ae9f0cab141cfb0f6ce","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-572192016d78b82a09153180","quote":"Art. 12_VLAAMS_GEWEST."},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-1ebd6ae9f0cab141cfb0f6ce","quote":"Inwerkingtreding : 1 juli 1999 (ART. A22)"}],"actor":{"text":"Anyone determining which version of the Act applies to a worksite or employer.","evidenceIds":["e1"]},"action":{"text":"Must read the regional variant of each article (Flemish, Walloon, German-speaking Community) because the Act was regionalised; for Brussels the Act was repealed by the ordinance of 1 February 2024 from 1 October 2024.","evidenceIds":["e1","e3"]},"timing":[{"text":"Original entry into force 1 July 1999; Brussels repeal from 1 October 2024; this copy is updated to 9 July 2026.","evidenceIds":["e1","e2","e4"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, title block.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The archived Justel HTML contains legacy-encoded characters rendered as U+FFFD (and some numeric entities) by the extractor; quotes keep them exactly. Check the original with its declared encoding. The title note on a 2018 federal repeal except for young au pairs was not interpreted. The Brussels replacement ordinance was not read. Which region's variant applies (place of work, employer seat) was not verified from this source.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-01","evidenceIds":["e1"],"note":"Latest start of the parts stated: the repeal for the Brussels-Capital Region by the ordinance of 1 February 2024, in force 1 October 2024. The regional versions of single articles start on different dates, some earlier and some later; this date does not date them."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8de24940-1a82-4ebe-a9ae-99d63303431a

- inputSha256: `c53e43331f652ca56c53b11de51556b821a66825b2494a2a16991d0ab41101db`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-a1fd2f9dda44f223e287c4cb (context), foreign-workers-act-1999/p-9e275a8584fc15f557e39f99 (cited), foreign-workers-act-1999/p-086ec861b24246a8bd8064a6 (context), foreign-workers-act-1999/p-7ad104335a4eec8aea4ed0c3 (context), foreign-workers-act-1999/p-5f6cd773b23bae6b9ca9835e (cited), foreign-workers-act-1999/p-599c6db4cbefc28d16480e9c (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8de24940-1a82-4ebe-a9ae-99d63303431a","kind":"prohibition","title":"Flemish Region, Act of 30 April 1999 art. 12/2: an employer, its mandatary or appointee who, on employing a third-country national, did not check the residence permit beforehand or did not keep a copy or its data available is punished with six months to three years' imprisonment and/or a criminal fine of EUR 600 to 6,000 per foreign national (capped at 100 times the maximum), with a forged permit punished only if the employer knew; for facts from 1 September 2026 read as a level 2 penalty with fine amounts multiplied by 8 (Criminal Code Book I art. 78, via Flemish art. 16)","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"Art. 12/2_VLAAMS_GEWEST."},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan op het ogenblik van de tewerkstelling van een onderdaan van een derde land :"},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"niet vooraf nagegaan heeft of die over een geldige verblijfsvergunning of een andere machtiging tot verblijf beschikt;"},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"niet, ten minste voor de duur van de tewerkstelling, een afschrift of de gegevens van zijn verblijfsvergunning of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten."},{"id":"e5","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"Als de verblijfsvergunning of de andere machtiging tot verblijf die de buitenlandse onderdaan voorlegt, een vervalsing is, is de sanctie, vermeld in het eerste lid, van toepassing als de werkgever ervan op de hoogte was dat het document vervalst was."},{"id":"e6","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2."},{"id":"e7","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e8","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"(1)<Ingevoegd bij DVR 2016-12-23/67, art. 29, 009; Inwerkingtreding : 01-01-2017>"},{"id":"e9","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"(2)<DVR 2023-10-27/21, art. 9, 016; Inwerkingtreding : 01-01-2024>"},{"id":"e10","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken."},{"id":"e11","sourceId":"foreign-workers-act-1999","passageId":"p-5f6cd773b23bae6b9ca9835e","quote":"Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet."},{"id":"e12","sourceId":"foreign-workers-act-1999","passageId":"p-5f6cd773b23bae6b9ca9835e","quote":"(1)<DVR 2023-10-27/21, art. 14, 016; Inwerkingtreding : 01-01-2024>"},{"id":"e13","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, "},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;"},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met "},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e19","sourceId":"foreign-workers-act-1999","passageId":"p-9e275a8584fc15f557e39f99","quote":"Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft"}],"actor":{"text":"In the Flemish Region: the employer, its mandatary or an appointee who employs a third-country national.","evidenceIds":["e1","e2","e19"]},"action":{"text":"Is punished if, in breach of the Act and its implementing decrees, at the time of employing a third-country national it (1°) did not check beforehand whether the person holds a valid residence permit or other authorisation to stay, or (2°) did not keep a copy or the data of that permit or authorisation available for the competent inspection services at least for the duration of the employment. The judge may also impose the penalties of arts. 12/5 and 12/6.","evidenceIds":["e2","e3","e4","e10"]},"conditions":[{"text":"Applies to the Flemish Region variant of the Act (Art. 12/2_VLAAMS_GEWEST); Book 1 of the Criminal Code, except chapter V, applies to the offences under the Act (Flemish art. 16, from 1 January 2024).","evidenceIds":["e1","e11","e12"]}],"exceptions":[{"text":"If the residence permit or other authorisation the foreign national shows is forged, the penalty applies only if the employer knew the document was forged.","evidenceIds":["e5"]}],"timing":[{"text":"Art. 12/2 (Flemish) in force since 1 January 2017; the multiplication by the number of foreign nationals concerned in its current wording since 1 January 2024.","evidenceIds":["e8","e9"]},{"text":"Book I of the Criminal Code of 29 February 2024 entered into force on 1 September 2026; the multiplication of fine amounts by 8 applies to facts from that date, and earlier facts keep the surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e17","e15","e16"]}],"quantities":[{"text":"Statutory penalty: imprisonment of six months to three years and a criminal fine of EUR 600 to 6,000, or one of those penalties alone; the fine is multiplied by the number of foreign nationals concerned, but the multiplied fine may not exceed 100 times the maximum fine.","evidenceIds":["e2","e6","e7"]},{"text":"Facts from 1 September 2026: art. 12/2 sets no penalty level and its maximum is three years' imprisonment, so it is read as a level 2 penalty (art. 78, § 1, first paragraph, 7°), and the minimum and maximum fine are the amounts of the special law multiplied by 8, i.e. EUR 4,800 to 48,000 before multiplication per foreign national (arithmetic on the quoted rule, not an amount stated in a saved text). Within the level the judge imposes no heavier penalty than the special law sets (art. 78, § 6). How the 100-times cap combines with the multiplication by 8 is not stated in the archived texts and stays unknown.","evidenceIds":["e13","e14","e15","e18","e11"]}],"limitations":["Split successor (LR5 improvement 2026-12-16) of lk-ac6788d8-052b-4e64-b381-feec20085732; the underlying duty is lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515. Two blind Opus reviews (run-lr5-opus-w12-78f8-a/-b) asked to state the Flemish penalty separately and to read it under art. 78 of Book I of the Criminal Code.","Sources: Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text updated to 9 July 2026, Flemish variant of arts. 12/2 and 16 (foreign-workers-act-1999); Act of 29 February 2024 introducing Book I of the Criminal Code, Justel text updated to 2 April 2026 (criminal-code-book-1-introduction-act-2024-02-29, arts. 38 and 78). Applying art. 78 to a penalty set by a Flemish decree in this federal Act follows Flemish art. 16; no court or official reading of that link was archived. Federal, Walloon and German-speaking penalty provisions differ and are not covered; the Act is repealed for the Brussels-Capital Region from 1 October 2024.","Art. 12/2 does not penalise the declaration duty of art. 4/1, 3°; that penalty was not read. Art. 12/2, § 2 (special confiscation of movable and immovable goods even if not owned by the offender) and arts. 12/5 and 12/6 were not analysed. The archived Justel HTML renders some accented characters as U+FFFD; quotes stop before them or keep them exactly. Force on 16 December 2026 and amendments after the archived copies were not verified against the Belgian Official Gazette. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ac6788d8-052b-4e64-b381-feec20085732","evidenceIds":["e2","e5","e7"],"note":"Atomic successor: the Flemish art. 12/2 penalty, its forged-document knowledge condition and the fine multiplication, read under Criminal Code Book I art. 78."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e17"],"note":"Latest start of the parts: Book 1 of the new Criminal Code, on which the penalty side rests, applies from 1 September 2026. Art. 12/2 (Flemish version) of the Act of 30 April 1999 is older, so an earlier version of the rule applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab43e406-813f-435f-b551-730099501a93

- inputSha256: `f7f1b1cf318eb206c093c5153b7c9851d8c421a33374023f245e4dbea23f59aa`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-7ad104335a4eec8aea4ed0c3 (context), foreign-workers-act-1999/p-5f6cd773b23bae6b9ca9835e (cited), foreign-workers-act-1999/p-599c6db4cbefc28d16480e9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab43e406-813f-435f-b551-730099501a93","kind":"reference","title":"Flemish version of art. 16 of the Act of 30 April 1999: Book 1 of the Criminal Code, except chapter V, applies to infringements of the act (from 1 January 2024)","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-5f6cd773b23bae6b9ca9835e","quote":"Art. 16_VLAAMS_GEWEST.[1 Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet.]1"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-5f6cd773b23bae6b9ca9835e","quote":"(1)<DVR 2023-10-27/21, art. 14, 016; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"Infringements of the Act of 30 April 1999 as it applies in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"All provisions of Book 1 of the Criminal Code apply to those infringements, except chapter V.","evidenceIds":["e1"]},"timing":[{"text":"Inserted by the Flemish decree DVR 2023-10-27/21, art. 14, in force on 1 January 2024.","evidenceIds":["e2"]}],"limitations":["Research package rq-de0dad3d2d2adf8ca04150a1c9aa796a (batch P1-034).","Source: Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (LEGISLATION, Dutch). The passage shows both the federal article and the Flemish Region version; the regional versions of other regions are not in this passage.","Which chapter V is meant (of the 1867 Criminal Code or of the new Criminal Code) and its subject are not stated in the passage and were not verified; the new Criminal Code's entry into force may change the cross-reference. The Flemish sanction provisions themselves (fines) are elsewhere and were not read for this proposition.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e2"],"note":"The Flemish version of art. 16 of the Act of 30 April 1999 has this wording from 1 January 2024 (Flemish decree of 27 October 2023, art. 14). The Criminal Code to which it refers was itself replaced later; the article was not adapted in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-function-changes-decree-2000-04-14 p-95a161bf10fea659a2ec65e5 (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
...
```

### flemish-permit-function-changes-decree-2000-04-14 p-60c6805fc434bec818b3f052 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
§ 1. Een omgevingsvergunning voor stedenbouwkundige handelingen is nodig als een van de volgende hoofdfuncties van een bebouwd onroerend goed geheel of gedeeltelijk wordt gewijzigd in een andere hierna vermelde hoofdfunctie. De volgende functies worden als hoofdfunctie beschouwd :
1° wonen;
2° verblijfsrecreatie;
3° dagrecreatie, met inbegrip van sport;
4° land- en tuinbouw in de ruime zin;
5° detailhandel;
6° dancing, restaurant en café;
7° kantoorfunctie, dienstverlening en vrije beroepen;
8° industrie en bedrijvigheid;
9° gemeenschapsvoorzieningen en openbare nutsvoorzieningen;
10° militaire functie.
Een omgevingsvergunning voor stedenbouwkundige handelingen is evenwel niet vereist in gebieden die op de plannen van aanleg of op de uitvoeringsplannen aangegeven zijn als militair domein, als de hoofdfunctie van een bebouwd onroerend goed geheel of gedeeltelijk wordt gewijzigd van een hoofdfunctie, vermeld in het eerste lid, 1° tot 9°, naar de hoofdfunctie militaire functie, voor zover het gaat om installaties of gebouwen van militair strategisch belang.
Een omgevingsvergunning voor stedenbouwkundige handelingen is evenmin vereist als de hoofdfunctie van een bebouwd onroerend goed geheel of gedeeltelijk wordt gewijzigd van een van de in het eerste lid opgesomde hoofdfuncties naar een hoofdfunctie die bestaat uit noodopvang, als aan al de volgende voorwaarden is voldaan:
1° het betreft gegroepeerde opvang van asielzoekers, daklozen, burgers van wie de woning onbewoonbaar is of personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
2° onvoorziene omstandigheden geven aanleiding tot een dringende opvangbehoefte;
3° de opvang is nodig om humanitaire redenen;
4° de opvang is tijdelijk:
a) in geval van personen die tijdelijk beschermd worden als vermeld in punt 1°, voor een periode tot maximaal zes maanden na de beëindiging van de tijdelijke bescherming;
b) in geval van asielzoekers, daklozen en burgers van wie de woning onbewoonbaar is als vermeld in punt 1°, voor een totale duur van maximaal drie jaar.
```

### flemish-permit-function-changes-decree-2000-04-14 p-3b72e2a9abdcbc950c4ac101 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
§ 2. Een omgevingsvergunning voor stedenbouwkundige handelingen is steeds nodig als het onroerende bebouwde goed een exploitatiewoning bij een gebouw dat onder de functiecategorie "land- en tuinbouw in de ruime zin" of "industrie en bedrijvigheid" valt, betreft en de nieuwe hoofdfunctie na overdracht van enig zakelijk recht geen binding meer heeft met de al dan niet beëindigde exploitatie.
```

### flemish-permit-function-changes-decree-2000-04-14 p-edab6e8420b95da4730947d2 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
§ 3. Vrijgesteld van deze omgevingsvergunning voor stedenbouwkundige handelingen is het in een woongebouw uitoefenen van functies, complementair aan het wonen, zoals kantoorfunctie, dienstverlening en vrije beroepen, verblijfsrecreatie, detailhandel, restaurant, café en bedrijvigheid, mits aan alle van de volgende vereisten voldaan is:
1° het woongebouw is gelegen in een woongebied of in een daarmee vergelijkbaar gebied;
2° de woonfunctie blijft behouden als hoofdfunctie;
3° de complementaire functie beslaat een geringere oppervlakte dan de woonfunctie met een totale maximale vloeroppervlakte van 100 vierkante meter;
4° de complementaire functie is niet strijdig met de voorschriften van stedenbouwkundige verordeningen, bouwverordeningen, verkavelingsverordeningen, gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg, minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden.
```

### flemish-permit-function-changes-decree-2000-04-14 p-eddf9d6f2ce57bf83b2c3ef1 (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
§ 3. (niet opgenomen)
(Heft het besluit van de Vlaamse regering van 17 juli 1984 houdende het vergunningsplichtig maken van sommige gebruikswijzigingen op)
```

### flemish-permit-function-changes-decree-2000-04-14 p-2ce78a5c1a1b0ae2edb69986 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Dit besluit treedt in werking op 1 mei 2000.
```

### flemish-permit-function-changes-decree-2000-04-14 p-95e3bd8ef4dfb2aa1c35b644 (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-f0429990d80e1b406a810b27 (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-83071c8a245e25a72d5d8ba5 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, als de tijdelijke functiewijziging een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschrijdt. Op de eerste dag van de functiewijziging begint de periode van dertig dagen te lopen, ongeacht of de functiewijziging de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, waar op regelmatige basis aan jeugdwerk wordt gedaan, naar tijdelijke overnachtingsplaats voor jeugd, als aan al volgende voorwaarden is voldaan:
1° het jeugdwerk wordt georganiseerd door een lokaal jeugdwerkinitiatief als bedoeld in artikel 9, § 3, tweede lid, van het decreet van 20 januari 2012 houdende een vernieuwd jeugd- en kinderrechtenbeleid;
2° het lokaal jeugdwerkinitiatief is aangesloten bij een landelijk georganiseerde jeugdvereniging, erkend met toepassing van artikel 9, § 2, van het voormelde decreet;
3° het jeugdwerk wordt voornamelijk georganiseerd voor jongeren tot en met zestien jaar.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d8f1965fd41d3549d869bd89 (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke reliëfwijzigingen voor de organisatie van sportmanifestaties, als :
1° die maximaal driemaal per jaar worden georganiseerd;
2° die worden georganiseerd in recreatiegebied in de ruime zin, industriegebied in de ruime zin, gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen of agrarisch gebied in de ruime zin;
3° die niet worden georganiseerd :
a) in Speciale Beschermingszones;
b) in de Ramsargebieden;
c) in de als beschermd aangeduide duingebieden of als voor het duingebied belangrijke landbouwgebieden;
d) in de beschermde landschappen;
e) in ruimtelijk kwetsbare gebieden;
4° het reliëf wordt hersteld in zijn oorspronkelijke staat binnen 10 dagen na de aanvang van de werken.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-01f3451f37685cba5383ab62 (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d7a4fccf269555d4f8f83cd0 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, cultuurhistorische landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt, en de regelgeving inzake archeologie.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-03c47f66de1acf65fdf8a19a (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-0c8063a1ad7f92270adf7575 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-90a8f0e2cc1c29fb75a168d7 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg, minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d79192081c539466771db15e (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het tijdelijk gebruiken van een terrein om op te kamperen in het kader van een evenement of door georganiseerde groepen kampeerders die onder toezicht van een of meer begeleiders staan als aan al de volgende voorwaarden is voldaan:
1° een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar wordt niet overschreden. Op de eerste dag van het gebruik begint de periode van dertig dagen te lopen, ongeacht of het gebruik de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° het terrein ligt niet in een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
3° het gebruik brengt de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° het gebruik gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-66fb8ed275e13f9eb47e4e27 (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-45fa62d45d468a32cb9e75ae (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Voor de toepassing van dit artikel zijn de definities, vermeld in artikel 2 van de Publiciteitsverordening van 12 mei 2023, van toepassing.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig om de volgende handelingen uit te voeren, voor zover de handelingen voldoen aan de voorwaarden, vermeld in artikel 5, 6, 7 en 8 van de Publiciteitsverordening van 12 mei 2023:
1° het plaatsen of aanbrengen van niet-lichtgevende zaakgebonden publiciteitsinrichtingen aan een vergund of vergund geacht gebouw, met een totale oppervlakte van maximaal 4 vierkante meter per zaak;
2° het plaatsen of aanbrengen van publiciteitsinrichtingen op straatmeubilair dat geplaatst is door of in opdracht van een overheid, of op nutsvoorzieningen die behoren tot het openbaar domein, op voorwaarde dat de publiciteitsboodschap maximaal de helft van de oppervlakte of tijd inneemt;
3° het plaatsen of aanbrengen van publiciteitsinrichtingen die voortvloeien uit wettelijke of reglementaire bepalingen;
4° het plaatsen of aanbrengen van publiciteitsinrichtingen die alleen informatie van de overheid bevatten of die deel uitmaken van sensibiliseringscampagnes van de overheid;
5° het plaatsen of aanbrengen van publiciteitsinrichtingen door of in opdracht van een overheid met het oog op politieke affichage of affichage voor activiteiten van sociale, culturele, pedagogische, caritatieve, levensbeschouwelijke, sportieve en recreatieve aard;
6° het plaatsen of aanbrengen van publiciteitsinrichtingen voor verkiezingen van het Europees, Federaal of Vlaams Parlement, of voor provincie-, gemeente- of districtsraadsverkiezingen als de voorwaarden van het Lokaal en Provinciaal Kiesdecreet van 8 juli 2011 vervuld zijn;
7° het plaatsen of aanbrengen van publiciteitsinrichtingen op een onroerend goed, waarbij wordt bekendgemaakt dat dat goed te koop of te huur is als al de volgende voorwaarden vervuld zijn:
a) de totale maximale oppervlakte bedraagt niet meer dan vier vierkante meter per onroerend goed;
b) de publiciteitsinrichting wordt uiterlijk veertien dagen na de verhuring of verkoop verwijderd;
8° het plaatsen of aanbrengen van publiciteitsinrichtingen waarmee het publiek geïnformeerd wordt over tijdelijke en kleinschalige activiteiten van sociale, culturele, pedagogische, caritatieve, levensbeschouwelijke, sportieve en recreatieve aard als al de volgende voorwaarden vervuld zijn:
a) de publiciteitsinrichting wordt niet geplaatst of aangebracht op plaatsen waar de publiciteitsboodschap herkenbaar is vanaf autosnelwegen;
b) de publiciteitsinrichting wordt geplaatst of aangebracht in de gemeente waar de activiteit plaatsvindt of in de omliggende gemeenten;
c) de activiteit wordt georganiseerd door een niet-commerciële organisator;
d) de totale maximale oppervlakte bedraagt niet meer dan vier vierkante meter per bord;
e) er wordt maximaal een bord per perceel geplaatst of, bij percelen die een straatbreedte van meer dan vijftig lopende meter hebben, maximaal een bord per begonnen vijftig lopende meter aan de straat;
f) eventuele vermeldingen van sponsors bedragen maximaal een derde van de totale oppervlakte;
g) de publiciteitsinrichting wordt maximaal zestig dagen voor het begin van de activiteit geplaatst of aangebracht en wordt uiterlijk veertien dagen na de activiteit verwijderd.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-ba59975285746dbdc3d93c41 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
De bepalingen van dit besluit zijn niet van toepassing op handelingen die volledig of gedeeltelijk zijn gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
3° een afgebakende oeverzone als vermeld in artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
In afwijking van het eerste lid, is dit besluit van toepassing op handelingen, uitgevoerd door“, in opdracht van of na goedkeuring of machtiging van de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-a6815242aed29e097b6ef95e (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.
6° het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b96fd09345b8d4b3b29cbca2 (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
De Vlaamse Regering,
Gelet op de Vlaamse Codex Ruimtelijke Ordening, artikel 4.2.3;
Gelet op de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van de architect, artikel 4, derde lid;
Gelet op het besluit van de Vlaamse Regering van 14 april 2000 tot bepaling van de vergunningsplichtige functiewijzigingen en van de werken, handelingen en wijzigingen waarvoor geen stedenbouwkundige vergunning nodig is;
Gelet op het besluit van de Vlaamse Regering van 5 mei 2000 tot aanwijzing van de handelingen in de zin van artikel 4.1.1, 5°, artikel 4.4.7, § 2, en artikel 4.7.1, § 2, tweede lid, van de Vlaamse Codex Ruimtelijke Ordening en tot regeling van het vooroverleg met de Vlaamse bouwmeester;
Gelet op het besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de handelingen die vrijgesteld zijn van de medewerking van de architect;
Gelet op het advies van de Inspectie van Financiën, gegeven op 31 maart 2010;
Gelet op advies 48.112/1 van de Raad van State, gegeven op 4 mei 2010, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Financiën, Begroting, Werk, Ruimtelijke Ordening en Sport;
Na beraadslaging,
Besluit :
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-000fb21dcd7d7fa6b24ebae2 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
In het opschrift van het besluit van de Vlaamse Regering van 14 april 2000 tot bepaling van de vergunningsplichtige functiewijzigingen en van de werken, handelingen en wijzigingen waarvoor geen stedenbouwkundige vergunning nodig is, worden de woorden « en van de werken, handelingen en wijzigingen waarvoor geen stedenbouwkundige vergunning nodig is » opgeheven.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-3f9d3840f6bc7c844b33904f (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven :
1° artikel 1, gewijzigd bij de besluiten van de Vlaamse Regering van 26 april 2002 en 1 september 2006;
2° artikel 3, gewijzigd bij de besluiten van de Vlaamse Regering van 26 april 2002, 1 september 2006, 7 maart 2008 en 5 september 2008;
3° artikel 4, vervangen bij het besluit van de Vlaamse Regering van 1 september 2006.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-0f5ad8fe58a68d98104d64ce (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
In artikel 3/1 van het besluit van de Vlaamse Regering van 5 mei 2000 tot aanwijzing van de handelingen in de zin van artikel 4.1.1, 5°, artikel 4.4.7, § 2, en artikel 4.7.1, § 2, tweede lid, van de Vlaamse Codex Ruimtelijke Ordening en tot regeling van het vooroverleg met de Vlaamse bouwmeester, ingevoegd bij het besluit van de Vlaamse Regering van 24 juli 2009, wordt het tweede lid opgeheven.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-9e62d66272d0efde347aca6c (context by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
In artikel 1/1, 3°, van het besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de handelingen die vrijgesteld zijn van de medewerking van de architect, vernummerd bij het besluit van de Vlaamse Regering van 29 mei 2009, wordt het getal « 30 » vervangen door het getal « 40 ».
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-e26148ef6ef9aa5dd8439b31 (cited by lk-e2c025ea-0afa-4b08-9f0f-b532009be713)

```text
Dit besluit treedt in werking op 1 december 2010.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-2eb505c2dfddf3b2df0ab9d9 (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

```text
Art. 7. Aan artikel 13/2, § 2, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, ingevoegd bij het decreet van 12 juli 2013, wordt een tweede lid toegevoegd, dat luidt als volgt:
"Onder de voorwaarden, vermeld in dit decreet, en als de feiten ook voor strafvervolging vatbaar zijn, kan een administratieve geldboete opgelegd worden van 50 euro tot 500 euro aan de werkgever, zijn lasthebber of aangestelde als hij in strijd met de bepalingen van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers en de uitvoeringsbesluiten ervan de arbeidsovereenkomst van de buitenlandse onderdaan verbreekt of een betekenisvolle wijziging aan de arbeidsvoorwaarden doorvoert, en moedwillig nalaat de bevoegde overheid hiervan schriftelijk te verwittigen.".
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-34b79d2606ed83d6a7980276 (cited by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

```text
Art. 8. In artikel 13/6 van hetzelfde decreet, ingevoegd bij het decreet van 23 december 2016, worden de volgende wijzigingen aangebracht:
1° in paragraaf 4 worden de volgende wijzigingen aangebracht:
a) in punt 3° wordt het woord "geëist" vervangen door het woord "gevraagd";
b) punt 4° wordt vervangen door wat volgt:
"4° zijn opgetreden tussen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of de controle en het toezicht op de wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de vermelde autoriteiten en waarbij daden zijn gesteld die hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de vermelde autoriteiten op een dwaalspoor kunnen brengen.";
2° in paragraaf 5 wordt de zinsnede "artikel 12/2 van de voormelde wet" telkens vervangen door de zinsnede "artikel 12/1, § 1, en 12/2 van de voormelde wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan.".
HOOFDSTUK 4. - Wijzigingen van het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-89e1152178f729ecb31a4f58 (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

```text
Art. 9. In het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren wordt een hoofdstuk 3/1 ingevoegd, dat luidt als volgt:
"Hoofdstuk 3/1. Verwerking van persoonsgegevens".
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-8095ef04504b79054e1ff000 (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

```text
Art. 14. In artikel 3 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij de decreten van 13 juli 2012 en 29 maart 2019, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° werknemer:
a) de natuurlijke persoon die een beroepsactiviteit uitoefent of wil uitoefenen onder het gezag van een werkgever. Met werknemer worden zowel werkzoekende als zelfstandige gelijkgesteld;
b) de jonge au pair;";
2° er wordt een punt 14° toegevoegd, dat luidt als volgt:
"14° jonge au pair: de Unieburger, vermeld in artikel 2, 5, van verordening (EU) 2016/399 van het Europees Parlement en de Raad van 9 maart 2016 betreffende een Uniecode voor de overschrijding van de grenzen door personen (Schengengrenscode), of de onderdaan van een derde land, vermeld in artikel 2, 6, van de voormelde verordening (EU) 2016/399, die tijdelijk in een gastgezin wordt opgenomen waar hij kost en inwoning geniet in ruil voor lichte dagdagelijkse huishoudelijke taken, om zijn taalkennis te vervolmaken en zijn algemene ontwikkeling te verruimen door een betere kennis van het land door deel te nemen aan het gezinsleven van het gastgezin.".
HOOFDSTUK 6. - Slotbepaling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-4850a00d0dfa9caa77eaaab2 (cited by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

```text
Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-386eb0535ffd1a70e846ea91 (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

```text
Artikel 7 treedt in werking op 1 januari 2024.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-fa1d542ac38580a180ce8b8c (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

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
Justel databank
Dossiernummer : 2023102717
Naar boven
Naar boven
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-c607e6fe65e626959511db39 (cited by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

```text
Titel
2023047351
27 OKTOBER 2023. - Decreet tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling
Bron: Vlaamse Overheid
Publicatie: 30 november 2023
Nummer: 2023047351
bladzijde: 111569
Dossiernummer: 2023-10-27/17
Inwerkingtreding : 10 december 2023
Deze tekst heeft de volgende teksten gewijzigd:
2018010227 1999012338 2010036022 2004036200
2 uitvoeringbesluiten
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-9f4c27cd412b82bfefc07df0 (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b, lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-f8963d75-a18c-48ba-ac62-115169a0138b, lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b, lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b, lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-f8963d75-a18c-48ba-ac62-115169a0138b, lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (context by lk-f8963d75-a18c-48ba-ac62-115169a0138b, lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5, lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5, lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-1020ee5bc78e63a4e05c73a1 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 59. (vanaf 2011-01-01)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2010, worden onder « afvalwatercontroles » in de definitie « referentiemeetmethode » de woorden « Naast de meetmethoden in het compendium kunnen ook andere meetmethoden worden gebruikt die door de afdeling bevoegd voor erkenningen gelijkwaardig zijn verklaard aan het betrokken laboratorium. Als het laboratorium andere analysemethoden wil gebruiken dan opgenomen in het compendium, moet het de gelijkwaardigheid aantonen. De resultaten van het gelijkwaardigheidsonderzoek worden aan de afdeling bevoegd voor erkenningen en de VITO bezorgd. De afdeling bevoegd voor erkenningen beslist na advies van de VITO of de analysemethode al dan niet gelijkwaardig is en deelt de beslissing mee met een aangetekende brief aan het laboratorium. » opgeheven.
```

### flemish-dabm-decree-1995 p-ca6d3938a4e0cf3048fc10b2 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.2.4. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-0128c32a44cf25f3683d516c (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.3.1. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-1b704643deced24823b3b0cd (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.3.2. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-0b802a5822ce916ea7113438 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.3.27. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-7e8eff7bd9138c8a1c61406c (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.4.1. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-d37322f1abba79f7b0b5e380 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.4.2. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-4d126f591b7c502832ded422 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.6.10. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-cfa6b7df65da7899d31c0aee (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.7.1. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-4f857b82e234371549086bb4 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.7.2. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-cbeb6b395b31cc6ea6619737 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.4.19. (vanaf 2026-04-01 tot 2999-12-31)
```

### flemish-dabm-decree-1995 p-9bc854bf58775971295099e9 (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
§ 1. Er wordt een handhavingscollege opgericht.
Het handhavingscollege is een administratief rechtscollege als vermeld in artikel 161 van de Grondwet.
```

### flemish-dabm-decree-1995 p-d1db74dd11ecb1e09e6a66ed (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
§ 2. ...;
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-42f99247-63b1-4968-8184-61a8e0314cf0, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-42f99247-63b1-4968-8184-61a8e0314cf0, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (context by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-42f99247-63b1-4968-8184-61a8e0314cf0, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-42f99247-63b1-4968-8184-61a8e0314cf0, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-79cff4229780f473ec515fbb (context by lk-1b03d918-10ed-4611-b81c-40d385874420)

```text
ART. 55. (vanaf 2027-01-01)
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (context by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-42f99247-63b1-4968-8184-61a8e0314cf0, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-42f99247-63b1-4968-8184-61a8e0314cf0, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-42f99247-63b1-4968-8184-61a8e0314cf0, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-ee65ef8e6b5eb45aab9672b2 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-c59e8ec2abe1a2f8560d0dcb (context by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a)

```text
ART. 94. (vanaf 2027-01-01)
...
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-21e809de639142ac5015ab75 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
ART. 17. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een stookolietechnicus als vermeld in artikel 6, 2°, d) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, e) ;
3° ...
```

### flemish-vlarel-2010 p-9d664c85229c7e0f3cec31bc (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
ART 17/1. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnicus als vermeld in artikel 6, 2°, e) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/6, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, legt de koeltechnicus een bewijs voor dat hij geslaagd is voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen als vermeld in artikel 40/1, 4°;
3° ...
```

### flemish-vlarel-2010 p-63cc7b45f86e0cae2ea3795a (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
ART. 34. (vanaf 2022-11-26)
```

### flemish-vlarel-2010 p-45e8a7f3f8ff9be486288012 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-22bcfafe5ee0b32b7c9ec273 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
§ 2. Voor de toepassing van artikel 25/1, 25/2 en 53/3, § 1, 10° wordt verstaan onder beschikken over : ofwel zelf beschikken over, ofwel op continue basis ter beschikking hebben via :
1° een werknemer die zich via arbeidsovereenkomst ertoe verbindt om tegen loon en onder het gezag van de bodemsaneringsdeskundige arbeid te verrichten;
2° een zelfstandige op voorwaarde dat hij zijn dienstverlening met betrekking tot die kennis of ervaring maximaal aan drie bodemsaneringsdeskundigen ter beschikking stelt.
```

### flemish-vlarel-2010 p-973ef77545704b99a006f985 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
§ 10. De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
```

### flemish-vlarel-2010 p-c2e52a9041e9e6698f0693f9 (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
ART 40/1. (vanaf 2022-11-26)
De erkende koeltechnicus, vermeld in artikel 6, 2°, e) :
1° die in het bezit is van een certificaat van categorie I, II, III of IV mag de volgende werkzaamheden uitvoeren aan stationaire koelinstallaties of warmtepompen met zowel gefluoreerde broeikasgassen als ozonlaagafbrekende stoffen of aan koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten :
a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;
b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;
c) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;
d) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert ze, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
```

### flemish-vlarel-2010 p-1d38b99ade3ee9fdcc16de03 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
4° slaagt vijfjaarlijks voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen dat aanvaard is door de bevoegde afdeling. Als het certificaat van bekwaamheid als vermeld in artikel 17/1, 2°, of artikel 32, § 2, eerste lid, 7°, b), ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, slaagt hij voor het actualisatie-examen of voor een gelijkwaardig examen vóór hij de erkenning kan gebruiken. De examens die gelijkwaardig worden bevonden, worden gepubliceerd op de website van de bevoegde afdeling;
5° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
6° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
7° beschikt over een vertaling van zijn certificaat van categorie I, II, III of IV naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven;
8° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de koelwagen of koelaanhangwagen die een koeleenheid met gefluoreerde broeikasgassen bevat:
a) bij de initiële installatie of een aanpassing van de koeleenheid waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt:
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid en eveneens in ton CO2-equivalent;
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-aed38ff61fc47a975f6c7f93 (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :
1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;
2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;
3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);
4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.
5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;
6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);
7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);
8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f18698fe15aea237113d4cd9 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-51b97d46d0a78c39a0e3e32e (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
§ 4. de bevoegde afdeling kan een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling. Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-eec6b26d15613f505dd4f0a5 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
ART. 58/2. (vanaf 2024-07-01)
Om aangewezen te worden als keuringsinstelling, moet een instelling aan de volgende voorwaarden voldoen :
1° een rechtspersoon zijn;
2° een of meer keurders aanwijzen die aan de volgende voorwaarden voldoen :
a) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1 : een erkenning als technicus vloeibare brandstof, of gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 1°,of 2°, bezitten en beschikken over minstens drie jaar praktijkervaring in de verwarmingssector;
b) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2 : een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°, bezitten;
c) in geval van een keuringsinstelling als vermeld in artikel 58/1, §3: een erkenning als stookolietechnicus als vermeld in artikel 32, §2, eerste lid, 4°, of een erkenning als milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als vermeld in artikel 6, 1°, a), bezitten;
d) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4 : een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I bezitten en beschikken over minstens drie jaar praktijkervaring in de koelsector;
3° in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1, voor de activiteiten, vermeld in artikel 58/1, § 1, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2, voor de activiteiten, vermeld in artikel 58/1, § 2, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, §3, voor de activiteiten, vermeld in artikel 58/1, §3, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4, voor de activiteiten, vermeld in artikel 58/1, § 4, geaccrediteerd zijn als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020, hetzij een bewijs leveren dat een aanvraag om die accreditatie te verkrijgen, aanvaard is door BELAC of een gelijkwaardig accreditatiesysteem.
de bevoegde afdeling wijst een keuringsinstelling aan voor een periode van maximaal vier jaar.
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
De technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk met betrekking tot de centrale stooktoestellen, gevoed met vloeibare brandstof, waarbij het totale aantal te besteden lesuren als richtwaarde geldt.
Het programma omvat minstens de volgende leerstof :
1° de kenmerken van de stookoliën;
2° toegepaste elektriciteit voor verwarmingstechnieken;
3° de technologie en de uitrusting van stookketels;
4° de verschillende types van oliebranders;
5° de onderdelen van een oliebrander;
```

### flemish-vlarel-2010 p-43c656f01510132aba3e3a4d (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART 38. (vanaf 2025-03-02)
De erkende MER-deskundige, vermeld in artikel 6, 1°, d) :
1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu en kan die hanteren en de resultaten ervan correct interpreteren;
2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving over de discipline waarvoor hij erkend is, door jaarlijks acht bijscholingspunten te verzamelen als vermeld in bijlage 26, die bij dit besluit is gevoegd;
4° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-7a638b41063392e22465d023 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
3° het concentratieniveau van de te bepalen parameters moet relevant zijn voor de toetsingswaarden die opgenomen zijn in de wetgeving die van toepassing is in het Vlaamse Gewest. Als in die wetgeving een meetbereik is vastgelegd, moet het concentratieniveau bij de ringtesten daaraan voldoen;
4° de te bepalen componenten in de monsters moeten overeenstemmen met die welke opgelijst zijn in de verschillende analysemethodes, beschreven in het desbetreffende compendium. Van die componenten moet voor iedere analysemethode minstens hetzelfde aantal aanwezig zijn in een concentratie die niet lager is dan tweemaal de rapportagegrens volgens de wetgeving die van toepassing is in het Vlaamse Gewest, en niet hoger dan vijfmaal de toetsingswaarde die van toepassing is in het Vlaamse Gewest, als in een vergelijkbare ringtest, georganiseerd door het referentielaboratorium van het Vlaamse Gewest;
5° de ringtest moet, wat de algemene bepalingen, gegevensverwerking en beoordeling betreft, voldoen aan alle criteria die opgenomen zijn in hoofdstuk 1 van bijlage 10;
6° als bij de beoordeling een scoringssysteem gebruikt wordt op basis van een consensuswaarde of spreiding van de deelnemers, moeten die waarden gebaseerd zijn op minimaal vijf laboratoria, en mogen daarbij alleen resultaten in rekening gebracht worden die verkregen zijn volgens de methode, vastgelegd in artikel 45;
7° in geval van een ringtest waarbij de beoordeling berust op vergelijking met een vaste toegestane afwijking, moeten de resultaten beoordeeld worden op basis van de vaste toegestane afwijking die gebruikt wordt in de ringtest, georganiseerd door het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-396accb1a31fa2a2c575874f (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART. 8. (vanaf 2014-10-04)
De volgende algemene erkenningsvoorwaarden gelden voor alle erkenningen, vermeld in artikel 6:
1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;
2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning.
```

### flemish-vlarel-2010 p-f8e0d81f68f9bcd790a21191 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART. 22. (vanaf 2014-10-04)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 6, 4°, c) :
1° beschikken over degelijke procedures om de opleiding of de opleiding en de bijscholing inzake gasvormige brandstof module GI of de modules GI en GII met het bijhorende examen, vermeld in artikel 43/1, § 1 en § 2, te organiseren;
2° beschikken over bevoegd technisch personeel dat belast wordt met het theoretische en praktische onderricht. Het personeel dat belast wordt met het onderricht, beschikt over een erkenning als technicus gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 2°. Het certificaat van bekwaamheid inzake gasvormige brandstof werd behaald in een ander opleidingscentrum dan waar het personeelslid onderricht geeft;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de jury bestaat uit minstens drie specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master of een bachelor uit een afstudeerrichting of opleiding als vermeld in bijlage 5, die bij dit besluit is gevoegd, of een persoon met minstens tien jaar ervaring in de materie die erkend is als technicus gasvormige brandstof en die actief is in het vak;
b) minstens twee juryleden beschikken over een erkenning als technicus gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 2°. Het certificaat van bekwaamheid inzake gasvormige brandstof werd behaald in een ander opleidingscentrum dan waar ze jureren;
c) minstens een van de leden van de examenjury is een erkende technicus gasvormige brandstof die extern is aan het opleidingscentrum en die actief is in de verwarmingswereld.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-fde56b28a1cff9f1f50d0f17 (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
Artikel 10
Bestaande certificaten, opfriscursussen of evaluatieprocessen
De lidstaten zorgen ervoor dat de in artikel 10, lid 9, van Verordening (EU) 2024/573 voorgeschreven opfriscursussen of evaluatieprocedures de in bijlage I bij deze verordening vermelde praktische vaardigheden en theoretische kennis van de gecertificeerde natuurlijke personen aantonen. Daartoe zien zij erop toe dat:
a) | houders van certificaten van categorie I en categorie II overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor respectievelijk certificaat A1 en certificaat A2, zoals bedoeld in artikel 3, lid 2, punten a) en b), van deze verordening en zoals vermeld in bijlage I bij deze verordening;
b) | houders van certificaten van categorie III overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat D, zoals bedoeld in artikel 3, lid 2, punt e), van deze verordening en zoals vermeld in bijlage I bij deze verordening;
c) | houders van certificaten van categorie IV overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat E, zoals bedoeld in artikel 3, lid 2, punt f), van deze verordening en zoals vermeld in bijlage I bij deze verordening.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-5d04eb0b383c6b31cff47666 (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
Artikel 11
Uitvoeringsverordening (EU) 2015/2067 wordt ingetrokken.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-d4321230bb365cd07d0fc5d8 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 12
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 6 september 2024.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L, 2024/573, 20.2.2024, ELI: http://data.europa.eu/eli/reg/2024/573/oj.
(2) Uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat (PB L 301 van 18.11.2015, blz. 28, ELI: http://http://data.europa.eu/eli/reg_impl/2015/2067/oj).
(3) Richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA) (PB L 197 van 24.7.2012, blz. 38, ELI: http://data.europa.eu/eli/dir/2012/19/oj).
BIJLAGE I
Minimumeisen ten aanzien van de vaardigheden en kennis die de evalueringsinstanties moeten testen
1) | Het examen voor elk van de in artikel 3, lid 2, genoemde certificaten omvat het volgende: a) | een theoretische test met een of meer vragen om die vaardigheid of kennis te testen, zoals in de categoriekolommen aangegeven met “T”. In verband met de certificaten A1 en A2 heeft ten minste één vraag betrekking op de specifieke kenmerken van CO2 en ammoniak en heeft ten minste één vraag betrekking op de energie-efficiëntie van apparatuur; in verband met de certificaten B en C heeft ten minste één vraag betrekking op de specifieke kenmerken van koolwaterstoffen; b) | een praktische test waarbij de aanvrager de overeenkomstige taak verricht met de relevante materialen, instrumenten en apparatuur, zoals in de categoriekolommen aangegeven met “P”.
2) | Het examen heeft betrekking op elk van de in de rubrieken 1, 2, 3, 4, 5, 10 en 11 van onderstaande tabel genoemde vaardigheids- en kennisgroepen. Daarnaast omvat het voor de certificaten A1 en A2 de in rubriek 12 van die tabel vermelde vaardigheids- en kennisgroep, voor certificaat B de in rubriek 13 van die tabel vermelde vaardigheids- en kennisgroep en voor certificaat C de in rubriek 14 van die tabel vermelde vaardigheids- en kennisgroep.
3) | Het examen heeft betrekking op ten minste één van de in de rubrieken 6, 7, 8 of 9 van onderstaande tabel genoemde vaardigheids- en kennisgroepen. De kandidaat weet vóór het examen niet in welke van deze vier onderdelen hij/zij zal worden geëxamineerd.
4) | De lidstaten zorgen ervoor dat hun certificerings- en opleidingsprogramma’s in overeenstemming zijn met de toepasselijke normen. | Certificaat VAARDIGHEDEN EN KENNIS | A1 | A2 | B | C | D | E 1 | Wetgeving en elementaire thermodynamica 1.00 | Basiskennis van de toepasselijke EU- en nationale wetgeving, met name de F-gassenverordening, de richtlijn afgedankte elektrische en elektronische apparatuur (AEEA) en de richtlijn ecologisch ontwerp | T | T | T | T | T | T 1.01 | Kennis van de elementaire ISO-standaardeenheden voor temperatuur, druk, massa, dichtheid en energie | T | T | T | T | T | T 1.02 | Begrip van de basistheorie van koelsystemen: elementaire thermodynamica (kernbegrippen, -parameters en -processen zoals oververhitting, hogedrukzijde, compressiewarmte, enthalpie, koelwerking, lagedrukzijde, onderkoeling), eigenschappen en thermodynamische transformaties van koelmiddelen inclusief identificatie van zeotropische mengsels en vloeibare toestanden | T | T | T | T | T | — 1.03 | Gebruik van relevante tabellen en diagrammen en interpretatie ervan in de context van indirecte lekkagecontrole (inclusief controle van de goede werking van het systeem): log (p),h-diagram, verzadigingstabellen voor een koelmiddel, diagram van één compressiekoelkringloop | T | T | T | T | — | T 1.04 | Beschrijving van de functie van de hoofdonderdelen van het systeem (compressor, verdamper, condensor, thermostatische expansieventielen) en de thermodynamische transformaties van het koelmiddel | T | T | T | T | T | — 1.05 | Kennis van de basiswerking van de volgende onderdelen van een koelsysteem en de rol en het belang ervan voor de preventie en identificatie van koelmiddellekkage: a) ventielen (kogelventielen, membranen, bolventielen, ontlastventielen), b) temperatuur- en drukregelaars, c) kijkglazen en vochtindicators, d) ontdooiingsregelaars, e) systeembeschermers, f) meetinstrumenten zoals een manifoldthermometer, g) olieregelsystemen, h) ontvangers, i) vloeistof- en olieafscheiders, rekening houdend met de specifieke kenmerken van de werking met licht ontvlambare of giftige koelmiddelen (koolwaterstoffen of NH3) en onder hoge druk staande koelmiddelen (CO2) | T | T | T | T | — | — 1.06 | Kennis van het specifieke gedrag, de fysieke parameters, de oplossingen, de systemen, afwijkingen van alle alternatieve koelmiddelen in de koelkringloop en van de onderdelen voor het gebruik ervan | T | T | T | T | T | T 1.07 | Kennis van de eigenschappen van koolwaterstoffen, CO2, NH3 en andere niet-gefluoreerde koelmiddelen in vergelijking met koelmiddelen met F-gas | T | T | T | T | T | T 1.08 | Kennis van ontvlambaarheid, vlamverspreiding, beperkingen van de hoeveelheid vulling, maximale personeelsbezetting bij aanwezigheid van HFK’s, H(C)FO’s en koolwaterstoffen | T | T | T | T | T | T 1.09 | Kennis van de druk van CO2, transkritische en subkritische processen, log (p),h-diagram, verzadigingstabellen van CO2, aggregatietoestand van CO2 (vorming van droogijs) | — | — | T | — | — | — 1.10 | Kennis van de toxiciteit van NH3, de verschillen tussen systemen
[... 23192 more characters]
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-c88c0c78b9ffa72441812fcf (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op natuurlijke personen die de volgende activiteiten uitvoeren:
a) | controles op lekken van de in artikel 1 vermelde apparatuur die de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen bevat;
b) | de installatie van de in artikel 1 vermelde apparatuur die de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen of de alternatieve stoffen ammoniak (NH3), kooldioxide (CO2) of koolwaterstoffen bevat;
c) | de reparatie, het onderhoud of de service en de buitengebruikstelling van de in artikel 1 vermelde apparatuur die de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen of de alternatieve stoffen ammoniak (NH3), kooldioxide (CO2) of koolwaterstoffen bevat;
d) | de terugwinning van gefluoreerde broeikasgassen uit koelcircuits van stationaire koel- en klimaatregelingsapparatuur, warmtepompen en koeleenheden van koelwagens en koelaanhangwagens.
2. Daarnaast is deze verordening van toepassing op rechtspersonen die namens derden de installatie, de reparatie, het onderhoud, de service of de buitengebruikstelling verrichten van de in artikel 1 vermelde apparatuur die de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen en de alternatieve stoffen ammoniak (NH3), kooldioxide (CO2) of koolwaterstoffen bevat;
3. Deze verordening is niet van toepassing op de fabricage van de in artikel 1 bedoelde apparatuur op de vestigingen van de fabrikant.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-05f1d5c0bc796a1f9906f534 (cited by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
Artikel 3
Certificaten voor natuurlijke personen
1. Natuurlijke personen die de in artikel 2, lid 1, bedoelde activiteiten uitoefenen, moeten houder zijn van een certificaat van het in lid 2 van dit artikel bedoelde type. De lidstaten kunnen de afgifte toestaan van afzonderlijke typen certificaten of van een certificaat dat verschillende typen certificaten dekt, waarbij de onder het certificaat vallende activiteiten worden vermeld.
2. Uit de volgende typen certificaten blijkt dat de houder voldoet aan de eisen om de in artikel 2, lid 1, bedoelde activiteiten te ondernemen:
a) | certificaat A1, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot gefluoreerde broeikasgassen en koolwaterstoffen mogen uitvoeren;
b) | certificaat A2, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot gefluoreerde broeikasgassen en koolwaterstoffen mogen uitvoeren die beperkt zijn tot apparatuur die een vulling van minder dan 3 kg bevat, of die, indien het om hermetisch afgesloten systemen gaat die als zodanig zijn gelabeld, een vulling van minder dan 6 kg bevat;
c) | certificaat B, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot kooldioxide (CO2) mogen uitvoeren;
d) | certificaat C, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot ammoniak (NH3) mogen uitvoeren;
e) | certificaat D, waaruit blijkt dat houders de in artikel 2, lid 1, punt d), bepaalde activiteit mogen uitvoeren in verband met apparatuur die minder dan 3 kg gefluoreerde broeikasgassen bevat, of die, indien het om hermetisch afgesloten systemen gaat die als zodanig zijn gelabeld, minder dan 6 kg gefluoreerde broeikasgassen bevat;
f) | certificaat E, waaruit blijkt dat houders de in artikel 2, lid 1, punt a), bepaalde activiteit mogen uitvoeren, mits hierbij het koelcircuit dat de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen bevat, niet wordt geopend.
3. Lid 1 is niet van toepassing op natuurlijke personen die:
a) | systeem- of apparatuuronderdelen hardsolderen, zachtsolderen of lassen in de context van een van de in artikel 2, lid 1, bedoelde activiteiten en houder zijn van de krachtens de nationale wetgeving vereiste kwalificatie voor het verrichten van dergelijke activiteiten, mits zij onder toezicht staan van een persoon die houder is van een certificaat betreffende de activiteit in kwestie die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de activiteit;
b) | gefluoreerde broeikasgassen terugwinnen uit onder Richtlijn 2012/19/EU van het Europees Parlement en de Raad (3) vallende apparatuur die minder dan 3 kg gefluoreerde broeikasgassen en minder dan 5 ton CO2-equivalent bevat, in ruimten waarvoor een vergunning is afgegeven in overeenstemming met artikel 9, leden 1 en 2, van die richtlijn, mits zij in dienst zijn van het bedrijf dat houder is van de vergunning en een opleidingscursus hebben voltooid over de minimumvaardigheden en -kennis die overeenkomen met certificaat D als vastgesteld in bijlage I bij deze verordening, gestaafd met een door de vergunninghouder afgegeven bevoegdheidsattest.
4. Natuurlijke personen die een van de in artikel 2, lid 1, bedoelde activiteiten verrichten, zijn niet onderworpen aan de in lid 1 van dat artikel bedoelde vereiste, mits zij aan de volgende voorwaarden voldoen:
a) | zij zijn ingeschreven voor een opleidingscursus voor het behalen van een certificaat voor de betrokken activiteit, en
b) | zij voeren de activiteit uit onder toezicht van een persoon die houder is van een certificaat voor die activiteit die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de activiteit.
De in de eerste alinea vastgestelde afwijking is van toepassing voor de duur van de perioden waarin de door artikel 2, lid 1, bedoelde activiteiten worden uitgevoerd, voor een totale duur van ten hoogste 24 maanden.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-49e856619f4aeff8f9e64d93 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
Artikel 4
Certificering van natuurlijke personen
1. Een certificeringsinstantie als bedoeld in artikel 7 geeft een in artikel 3, lid 2, bedoeld certificaat af aan natuurlijke personen die zijn geslaagd voor een theoretisch en praktisch examen dat door een evalueringsinstantie als bedoeld in artikel 8 is georganiseerd en betrekking heeft op de in bijlage I voor het betrokken certificaat vastgestelde minimumvaardigheden en -kennis.
2. Het certificaat bevat ten minste het volgende:
a) | de naam van de certificeringsinstantie, de volledige naam van de houder, een certificaatnummer en de eventuele vervaldatum;
b) | het type certificaat voor natuurlijke personen als bedoeld in artikel 3, lid 2, met vermelding van de activiteiten die de houder op grond daarvan mag uitvoeren en van het soort betrokken apparatuur;
c) | de afgiftedatum en de handtekening van de afgever.
3. De lidstaten kunnen certificeringsinstanties toestaan om aanvragers vrij te stellen van de verplichting om te slagen voor het in lid 1 bedoelde examen wanneer zij over eerder verworven kwalificaties, vaardigheden en kennis beschikken die gelijkwaardig zijn aan de in bijlage I vermelde kwalificaties, vaardigheden en kennis, of om aanvragers alleen te verplichten een aanvullend examen af te leggen wanneer de eerder verworven kwalificaties, vaardigheden en kennis van de aanvrager gedeeltelijk overeenstemmen met de in bijlage I vermelde kwalificaties, vaardigheden en kennis.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-6ec293cc9b28631d9ff0d24a (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
Artikel 9
Voorwaarden voor wederzijdse erkenning
1. De wederzijdse erkenning van certificaten tussen de lidstaten geldt alleen voor certificaten die overeenkomstig artikel 4 voor natuurlijke personen en artikel 6 voor rechtspersonen zijn afgegeven voor de in die certificaten vermelde activiteiten.
2. De lidstaten mogen houders van in een andere lidstaat afgegeven certificaten geen evaluatie- of andere beoordelingsprocedures of onevenredige administratieve eisen opleggen met het oog op de erkenning van deze certificaten of met het oog op het in dienst nemen van houders van deze certificaten voor de daarin vermelde activiteiten.
3. De lidstaten mogen houders van een in een andere lidstaat afgegeven certificaat om een vertaling vragen van dat certificaat in een andere officiële taal van de Unie.
```

### flemish-vlarel-2010 p-eeeb36bf7260f9a9679f5e85 (context by lk-253a81e8-61cd-470c-af0b-98a65d0cf544)

```text
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (cited by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-d5411360676eb7e3cdffc8b9 (context by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART 13/2. (vanaf 2019-10-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de MER-coördinator, vermeld in artikel 6, 1°, g):
1° een natuurlijke persoon zijn;
2° minstens de graad van master, bachelor of een daarmee gelijkgeschakelde graad hebben behaald;
3° minstens drie jaar praktische ervaring hebben met het meewerken aan de coördinatie van milieueffectrapporten, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
4° met gunstig gevolg een opleiding hebben gevolgd waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-90ed5adcd2b760ecbca9e441 (cited by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART 17/2. (vanaf 2020-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid voor brandbeveiligingsapparatuur, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, i), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/7, § 1;
3° ...
```

### flemish-vlarel-2010 p-3a944176a2535dd71eb3528f (cited by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART 17/3. (vanaf 2020-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid voor elektrische schakelinrichtingen, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, j), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/8, § 1;
3° ...
```

### flemish-vlarel-2010 p-8f211c5d52e491c7e34ca322 (cited by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART 17/4. (vanaf 2020-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, k), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/9, § 1;
3° ...
```

### flemish-vlarel-2010 p-a416a80903a40d303982eaa3 (context by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART 40/3. (vanaf 2024-04-08)
```

### flemish-vlarel-2010 p-b0de7ca454ae0497acd691a9 (cited by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
§1. De erkende technicus, vermeld in artikel 6, 2°, g) tot en met i) :
1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
2° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
3° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
4° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-9fda19d21d510fa9ec05260a (context by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
§2. De erkende technicus, vermeld in artikel 6, 2°, i), die werkt in een centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen als vermeld in artikel 5.2.4.4, 3°, van het VLAREMA, volgt vijfjaarlijks de bijscholing, vermeld in artikel 43/10, §1, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, l), of een gelijkwaardige bijscholing die aanvaard is door de bevoegde afdeling, tenzij aan het erkende centrum voor minstens drie van de vijf afgelopen jaren een opvolgingskeuring is opgelegd zoals vermeld in artikel 5.2.4.7, §3, van het VLAREMA, en slaagt voor het bijscholingsexamen of voor een gelijkwaardig examen dat aanvaard is door de bevoegde afdeling. Als het certificaat van bekwaamheid, vermeld in artikel 17/5, 2°, of artikel 32, §2, eerste lid, 11°, b), ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, of als het meest recente certificaat van bijscholing ouder is dan vijf jaar na de afgiftedatum, moet de technicus de bijscholing gevolgd hebben, tenzij aan het erkende centrum voor minstens drie van de vijf afgelopen jaren een opvolgingskeuring is opgelegd zoals vermeld in artikel 5.2.4.7, §3, van het VLAREMA, en voor het bijscholingsexamen geslaagd zijn vóór hij de erkenning kan gebruiken. De bijscholingen en examens die als gelijkwaardig worden beschouwd, worden gepubliceerd op de website van de bevoegde afdeling.
```

### flemish-vlarel-2010 p-0cff77ad372bbf0b887db626 (cited by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f, lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
§ 2. De aanvraag bevat minstens :
1° het aanvraagformulier, waarvan het model wordt vastgesteld door de bevoegde afdeling, dat minstens de volgende gegevens omvat :
a) de identificatiegegevens van de aanvrager, vermeld in bijlage 19, die bij dit besluit is gevoegd;
b) een omschrijving van het voorwerp van de erkenning die wordt aangevraagd. Als een erkenning als vermeld in artikel 6, 1°, a), wordt aangevraagd, wordt het voorwerp van de aanvraag gespecificeerd op basis van de deeldomeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd. Als een erkenning als vermeld in artikel 6, 1°, c) en d), wordt aangevraagd, wordt het voorwerp van de aanvraag gespecificeerd op basis van de deeldomeinen, vermeld in de respectieve artikels. Als een erkenning als vermeld in artikel 6, 5°, wordt aangevraagd, wordt het voorwerp van de aanvraag gespecificeerd op basis van de pakketten, vermeld in bijlage 3, die bij dit besluit is gevoegd, en, in voorkomend geval, op basis van een of meer van de deeldomeinen, vermeld in artikel 6, 5°, a). Als een erkenning als vermeld in artikel 6, 7°, a), wordt aangevraagd, wordt het voorwerp van de aanvraag gespecificeerd op basis van een of meer van de disciplines, vermeld in artikel 6, 7°, a);
c) de gegevens en verklaringen die bewijzen dat voldaan is aan de van toepassing zijnde erkenningsvoorwaarden, vermeld in hoofdstuk 4;
2° een ondertekende verklaring van de aanvrager dat alle gegevens naar waarheid zijn ingevuld;
3° in voorkomend geval, een kopie van de diploma's en getuigschriften, alsook de andere bewijsstukken, vermeld in de erkenningsvoorwaarden;
4° in voorkomend geval, als een laboratorium als vermeld in artikel 6, 5°, e) of f), geen volledig pakket ontleedt en gebruikmaakt van de mogelijkheid, vermeld in artikel 25, vierde lid : alle schriftelijke overeenkomsten met erkende laboratoria waaraan parameters worden uitbesteed met vermelding van welke parameters worden uitbesteed;
5° in voorkomend geval, het bewijs van betaling van de retributie, vermeld in artikel 54/1, § 1.
```

### flemish-vlarel-2010 p-7afd02cc5767da062bf55672 (cited by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f, lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
ART 40/2. (vanaf 2016-09-05)
De erkende technicus voor brandbeveiligingsapparatuur, vermeld in artikel 6, 2°, f) :
1° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de brandbeveiligingsapparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat :
a) bij de initiële installatie of een aanpassing van de brandbeveiligingsapparatuur waardoor de nominale inhoud aan blusmiddel of het type blusmiddel wijzigt :
1) de nominale inhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type blusmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de initiële installatie of de aanpassing van de brandbeveiligingsapparatuur uitgevoerd heeft;
5) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type blusmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de lekkagecontrole uitgevoerd heeft;
```

### flemish-vlarel-2010 p-2a25f128679f322b5e3df4a2 (cited by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
d) de nominale inhoud van de brandbeveiligingsapparatuur, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
2° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
3° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
4° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
5° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-efaba3f47c17a52d8a6294cc (context by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART. 41. (vanaf 2016-09-05 tot 2026-12-31)
```

### flemish-vlarel-2010 p-f517ae79632f44ea03a2198b (context by lk-6de98690-ea02-4954-a1c8-38b1cb9ae41f)

```text
ART 17/5. (vanaf 2020-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, l), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/10, § 1;
3° ...
```

### flemish-vlarel-2010 p-0a232e8b40c2c14e9d3dc819 (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8, lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-4928544dceeba0615a6167bf (cited by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8, lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
ART. 103/1. (vanaf 2026-01-01)
...
BIJLAGE 13. (vanaf 2026-01-01)
Bijlage 13. Bijzondere erkenningsvoorwaarde als vermeld in artikel 13/1, 2°, en toelatingsvoorwaarden voor de opleiding voor het behalen van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen met een nominaal koelvermogen van meer dan 70 kW als vermeld in artikel 24/1, 1°
Een airco-energiedeskundige als vermeld in artikel 6, 1°, f), voldoet aan minstens een van de volgende voorwaarden:
1° een certificaat van categorie I of II als vermeld in artikel 3, lid 2, van verordening nr. 2015/2067 behaald hebben;
2° een master in de Ingenieurswetenschappen, een master in de Bioingenieurswetenschappen, een master in de Industriële Wetenschappen of een bachelor in de Elektromechanica, afstudeerrichting Klimatisering behaald hebben;
3° een diploma van het secundair onderwijs in koel- en warmtetechnieken, industriële koeltechnieken of koeltechnische installaties behaald hebben;
4° een van de volgende door de Vlaamse overheid erkende getuigschriften behaald hebben:
a) een getuigschrift van technicus klimaatbeheersing - airconditioning;
b) een getuigschrift van installateur airco- en warmtepompen;
c) een getuigschrift van koeltechnicus;
d) een modulegetuigschrift airco;
5° in het volwassenenonderwijs het diploma van koeltechnicus, het certificaat van aircotechnicus of het certificaat van koeltechnicus behaald hebben;
6° onderdaan zijn van een lidstaat van de Europese Economische Ruimte en in het bezit zijn van de kwalificatie of erkenning die in het andere gewest of in de andere lidstaat van de Europese Economische Ruimte verplicht wordt gesteld voor de keuring van airconditioningsystemen als vermeld in artikel 15 van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen (herschikking);
7° minstens drie jaar aantoonbare ervaring hebben in onderhoud en af regelaspecten van airconditioningsystemen met een nominaal koelvermogen van meer dan 70 kW.
Een opleidingscentrum als vermeld in artikel 6, 4°, f), laat alleen personen tot de opleiding toe die voldoen aan minstens een van de bovenstaande voorwaarden.
BIJLAGE 3 (vanaf 2026-02-07)
Lijst met pakketten voor de laboratoria, vermeld in artikel 6, 5°, van dit besluit
1° lijst met pakketten voor een laboratorium als vermeld in artikel 6, 5°, a):
```

### flemish-vlarel-2010 p-966d1b0d196c38925b00da98 (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8, lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
W.1 monsternemingen, inclusief conservering, transport en metingen ter plaatse:
W.1.1 ogenblikkelijke staalname (aan kraan) van water:
W.1.1 .1 voor chemische analyses
W.1.1.2 voor bacteriologische analyses
Pakket W.1.1 is een uitbreiding van pakket W.1.5.1.
W.1.2 ogenblikkelijke staalname (schepstaal) van water
W.1.3 tijds- en/of debietsgebonden staalname
W.1.4 staalname van water uit peilbuizen:
W.1.4.1 met ondiepe (<30 m) waterstand
W.1.4.2 met diepe (≥ 30 m) waterstand
De pakketten onder W.1.4 zijn telkens een uitbreiding van pakket W.1.5.1 en W.1.5.2.
W.1.5 meting ter plaatse van de volgende parameters:
W.1.5.1 temperatuur
W.1.5.2 zuurtegraad en elektrische geleidbaarheid
W.1.6 meting ter plaatse van opgeloste zuurstof
W.1. 7 meting ter plaatse van vrije chloor en gebonden chloor
W.1.8 afmeting zwevende stoffen"
W.1.9 ...
W.2 organoleptische parameters in water, bestemd voor menselijke consumptie:
W.2.1 kleur, troebelingsgraad en de kwalitatieve bepaling van reuk en smaak
```

### flemish-vlarel-2010 p-ac456eca7367476d307cf8f1 (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
W.7.9.2 korte keten per- en polyfluoralkylverbindingen (WAC/IV/A/026)
W. 7.10 organotinverbindingen
W.7.11 organochloorpesticiden
W. 7. 12 organofosforpesticiden
W. 7 .13 triazinetype herbiciden
W. 7.14 uronen (fenylurea), carbamaten en anilides
W. 7 .15 zure herbiciden
W.7.16 glyfosaat en AMPA
W.7.17 pesticiden, opgenomen in WAC/IV/A/027 of WAC/IV/A/028, die niet behoren tot de overige pakketten onder W. 7.
W. 7. 19 ...
W.7.20 ftalaten
W.7.21 gehalogeneerde azijnzuren
W.7.22 microcystine-LR
W.7.23 17-bèta-estradiol
W.8 bacteriologische parameters:
W.8.1 totaal kiemgetal (22 ° C, 36 ° C), coliformen, Escherichia coli en enterokokken
W.8.2 Salmonella
W.8.3 Legionella pneumophila en Legionella species
W.8.4 Coagulase positieve stafylokokken
W.8.5 Clostridium perfringens
```

### flemish-vlarel-2010 p-b873c7662f21c10567fb68d9 (cited by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
W.8.6 Pseudomonas aeruginosa
W.9 hydrobiologische parameters:
W.9.1 biodiversiteitsindexen: Belgische biotische index (BBI) en multimetrische macro-invertebratenindex Vlaanderen (MMIF)
W.9.2 ecotoxiciteit:
W.9.2.1 acute toxiciteit voor watervlooien
W.9.2.2 acute toxiciteit voor vissen:
W.9.2.2.1 test met regenboogforel Oncorhynchus mykiss
W.9.2.2.2 test met embryo's van zebravis Danio rerio
W.9.2.3 groei-inhibitie voor eencellige algen
W.9.2.4 inhibitie van de bioluminescentie in Vibrio fischeri
W.9.2.5 elimineerbaarheid via de Zahn-Wellens test
W.10 andere monsternemingen, analyses, metingen of beproevingen :
W.10.1 chlorofyl A
W.10.2 kwalitatieve karakterisatie van minerale olie met GC-MS
W.10.3 oppervlakteactieve stoffen
W.10.3.1 kationische oppervlakteactieve stoffen
W.10.3.2 anionische oppervlakteactieve stoffen
W.10.3.3 niet-ionogene oppervlakteactieve stoffen
2° lijst met pakketten voor een laboratorium als vermeld in artikel 6, 5°, b):
L.1 monsterneming en analyse met testbuisjes van afgassen (emissie) en omgevingslucht (immissie) in daartoe geëigende situaties
```

### flemish-vlarel-2010 p-de86651375e820edf1d94250 (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
L.2 emissiemetingen - basispakket: rookgastemperatuur, druk, watergehalte, gassnelheid, gasdebiet, stofgehalte in een gaskanaal en een continue meting van zwaveldioxide, stikstofoxide, zuurstof, koolstofdioxide, koolstofmonoxide en vluchtige organische componenten als totaal organische koolstof
L.3 emissiemetingen - stookinstallaties tot 10 MW:
L.3.1 basispakket: rookgastemperatuur, druk, watergehalte, gassnelheid, gasdebiet, stofgehalte in een gaskanaal en een continue meting van zwaveldioxide, stikstofoxide, zuurstof, koolstofdioxide en koolstofmonoxide
L.3.2 gasgestookte installaties: rookgastemperatuur, druk, watergehalte, gassnelheid, gasdebiet en een continue meting van zwaveldioxide, stikstofoxide, zuurstof, koolstofdioxide en koolstofmonoxide
L.4 emissiemetingen - monsterneming en analyse van zware metalen:
L.4.1 Cd, Tl, As, Sb, Pb, Cr, Co, Cu, Mn, Ni, V, Se, Sn en Hg als totaalgehalte (als som van stof- en gasvormig) en als gehalte stofvormig
L.4.2 andere metalen, als totaalgehalte (als som van stof- en gasvormig):
L.4.2.1 Be
L.4.2.2 Ti
L.4.2.3 In
L.4.2.4 Mo
De pakketten onder L.4.2 zijn telkens een uitbreiding van pakket L.4.1.
L 4.3 Pt (gehalte stofvormig)
Pakket L.4.3 is een uitbreiding van pakket L.4.1.
L.4.4 specifieke metaalverbindingen:
L.4.4.1 arseenwaterstof
L.4.4.2 Cr(Vl)-verbindingen zoals calciumchromaat
L.4.4.3 Cr(lll)-chromaat, zinkchromaat en strontiumchromaat
L.4.4.4 arseentrioxide en arseenpentoxide
L.4.4.5 arseenzuren en hun zouten
```

### flemish-vlarel-2010 p-fd68e43b952eb6b4cee3eeeb (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
L.7. emissiemetingen - monsterneming en analyse van organische stoffen:
L. 7 .1 olefinische koolwaterstoffen
L. 7 .2 glycolethers
L. 7 .3 chloorbenzenen en chloortoluenen
L. 7.4 methylmethacrylaat
L.7.5 naftaleen
L.7.6 dimethylformamide
L. 7. 7 pinenen
L.7.8 N-methylpyrrolidon
De pakketten onder L.7 zijn telkens een uitbreiding van pakket L.6.
L.8. emissiemetingen - monsterneming en analyse van zeer vluchtige organische stoffen (ZVOS):
L.8.1 ZVOS met uitzondering van methaan, ethyleenoxide en vinylchloride
L.8.2 methaan
L.8.3 ethyleenoxide
L.8.4 vinylchloride
L.9. emissiemetingen - monsterneming en analyse van weinig vluchtige organische stoffen:
L.9.1 dioxines (PCDD's en PCDF's)
L.9.2 dioxineachtige PCB's
L.9.3 PCB's
L.9.4 polyaromatische koolwaterstoffen (PAK's)
```

### flemish-vlarel-2010 p-fabd1eb3866f26def234c802 (cited by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
De pakketten onder L.9 zijn telkens een uitbreiding van pakket L.2.
L.10. emissiemetingen - monsterneming en analyse van reactieve organische stoffen:
L.10.1 formaldehyde
L.10.2 andere aldehydes dan formaldehyde
L.10.3 fenol
L.10.4 alifatische amines
L.10.5 zwavelkoolstof
L.10.6 carbonzuren
L.10. 7 isocyanaten
L.10.8 maleïnezuuranhydride
L.10.9 thio-alcoholen (mercaptanen) en thio-ethers
L.11. bepaling van niet-geleide emissies:
L.11.1 uitvoeren van lekdetectieprogramma's (LDAR) en emissiebepaling
L.11.2 meting van andere diffuse bronnen: te specificeren
Pakket L.11.2 is een uitbreiding van een pakket onder L.4, L.5, L.6, L.7, L.8, L.9, L.10, L.15 en L.17.
L.11.3 gebruik van Optical Gas Imaging bij lekdetectie
L.12. immissiemetingen:
L.12.1 de continue meting van zwaveldioxide, stikstofoxiden, koolstofmonoxide, ozon en zwevend stof met specifieke groottekarakteristiek PM10 en PM2,s
L.12.2 bepaling van neervallend stof
L.12.3 bepaling van de metalen Cd, Tl, As, Sb, Pb, Cr, Co, Cu, Mn, Ni, V, Se, Sn en Hg:
```

### flemish-vlarel-2010 p-fca6dd88105cf6f1f8ac18e4 (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
L.12.3.1 in zwevend stof
L.12.3.2 in neervallend stof
L.12.4 bepaling van gasvormig kwik in omgevingslucht
L.13. immissiemetingen - monsterneming en analyse van vluchtige en zeer vluchtige stoffen ((Z)VOS) in omgevingslucht:
L. 13. 1 benzeen
L.13.2 vinylchloride
L.14. immissiemetingen - monsterneming en analyse van organische stoffen en andere stoffen:
L.14.1 vluchtige polycyclische aromatische koolwaterstoffen (PAK's) naftaleen, acenafteen, acenaftyleen, fenantheen, antraceen en fluoreen
L.14.2 niet-vluchtige polycyclische aromatische koolwaterstoffen (PAK's):
fluorantheen, pyreen, benzo(a)antraceen, chryseen, benzo(b)fluorantheen, benzo(k)fluorantheen, benzo(a)pyreen,
benzo(g,h,i)peryleen, indeno(1,2,3,c,d)pyreen en dibenzo( a, h )anthraceen
L.14.3 dioxines (PCDD's en PCDF's):
L.14.3.1 gesuspendeerd in omgevingslucht of als gas
L.14.3.2 als depositie in neerslagkruik
L.14.4 PCB’s met uitzondering van dioxineachtige PCB’s:
L.14.4.1 gesuspendeerd in omgevingslucht of als gas
L.14.4.2 als depositie in een neerslagkruik
L.14.5 dioxineachtige PCB's:
L.14.5.1 gesuspendeerd in omgevingslucht of als gas
L.14.5.2 als depositie in een neerslagkruik
```

### flemish-vlarel-2010 p-6159a8db934c602ae74a3b6d (cited by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
L.14.6 BTEX: veldmeting met automatische monitoren
L.14.7 HFenHCI
L.14.8 S02, N02, O3 en BTEX door middel van passieve samplers en
analyse
L.14.9 NH3
L.15 bepaling van de belasting aan asbestvezels en andere vezels in omgevingslucht met behulp van elektronenmicroscopie
L.16 keuring en kalibratie van vast opgestelde apparatuur voor de volgende metingen en bemonsteringen in emissies:
L.16.1 anorganische gasvormige componenten:
L.16.1.1 O2
L.16.1.2 CO
L.16.1.3 NOx
L.16.1.4 S02
L.16.1.5 HCl
L.16.1.6 HF
L.16.1.7 NH3
L.16.1.8 N2O
L.16.1.9 Hg
L.16.1.10 Cl2
L.16.2 stof
L.16.3 organische gasvormige componenten:
```

### flemish-vlarel-2010 p-5a1fcd7cff1e1beabaf537ac (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
L.16.3.1 TOC via FID
L.16.3.2 fosgeen
L.16.4 langetermijnbemonstering van dioxines en PCB's
De pakketten onder L.16 zijn telkens een uitbreiding van pakket L.2 en van een pakket dat de desbetreffende parameter bevat.
L.17 nemen van geurmonsters en uitvoeren van geuranalyses door middel van olfactometrie
L.18 bepaling van geurverspreiding door middel van snuffelploegmetingen
L.19 meting van het NH3-verwijderingsrendement van gaswassers, opgenomen in de lijst van ammoniakemissiearme stalsystemen
L.20 monsterneming en analyse van trichlooramine in zwembadlucht
L.21 monsterneming en analyse van tetrachlooretheen in de lucht van textielreinigingsmachines die gebruikmaken van tetrachlooretheen als reinigingsmiddel
L.22 bepaling van het geurverwijderingsrendement van gaswassers en biofilters bij stallen. Het pakket L.22 is een uitbreiding van het pakket L.17.
L.23 emissiemetingen - monsterneming en analyse van per- en polyfluoralkylverbindingen (PFAS):
L.23.1 per- en polyfluoralkylverbindingen, vermeld in het toepassingsgebied van LUC/VI/003
3° pakket voor een laboratorium als vermeld in artikel 6, 5°, c): uitvoering van de volgende monsternemingen en bodemanalyses:
a) monsterneming en analyse van het organische koolstofgehalte(% OC) van de
bodem
b) monsterneming en analyse van de zuurtegraad (pH) van de bodem
c) bepaling van de bodemtextuur op een van de volgende manieren:
1) volgens de handmatige bepaling;
2) volgens de granulometrische bepaling;
3) volgens de handmatige en de granulometrische bepaling.
```

### flemish-vlarel-2010 p-93f744db59ba5bfe30380e89 (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8)

```text
§ 1. De aanvraag tot erkenning wordt aangetekend, tegen afgifte van ontvangstbewijs of elektronisch via het één-loket ingediend bij de bevoegde afdeling.
```

### flemish-vlarel-2010 p-f92605f6a45319d2a2a29260 (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8, lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
ART 53/9. (vanaf 2021-01-01)
De erkende keuringsinstelling, vermeld in artikel 6, 8° :
1° is geaccrediteerd als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, of behaalt die accreditatie binnen een termijn van een jaar, te rekenen vanaf de dag nadat de erkenning verkregen is;
2° wijst een of meer keurders aan die beschikken over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I of die over minstens drie jaar praktijkervaring in de koelsector beschikken;
3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit. Het certificaat bevat minstens de gegevens, vermeld in bijlage 24, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt de keuringsinstelling de instructies van de bevoegde afdeling. Het model van het certificaat wordt ter goedkeuring voorgelegd aan de de bevoegde afdeling. Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;
4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn. Dat overzicht bevat minstens de gegevens, vermeld in bijlage 22, die bij dit besluit is gevoegd;
5° behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling;
6° moet, als daarom wordt verzocht door de bevoegde afdeling personeelsleden de mogelijkheid bieden om de keuring bij te wonen;
7° bewaart de keuringsrapporten minstens vijf jaar.
```

### flemish-vlarel-2010 p-a2159a9688e74fe7b131d156 (cited by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8, lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
ART. 25. (vanaf 2021-07-10)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een laboratorium als vermeld in artikel 6, 5° :
1° voor de aangevraagde pakketten over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest beschikken, gegeven op basis van de evaluatie van beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen die door een referentielaboratorium ter beschikking gesteld zijn en die door de aanvrager uitgevoerd zijn, of op basis van de evaluatie van een technische proef. De beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen of de technische proef zijn uitgevoerd volgens de methoden, vermeld in artikel 45. Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
a) in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd. Alleen de resultaten van ringtesten die georganiseerd zijn conform de voorwaarden, vermeld in bijlage 10/1, die bij dit besluit is gevoegd, komen in aanmerking voor evaluatie;
b) in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd;
2° voor ten minste één parameter per discipline waarvoor het laboratorium de erkenning aanvraagt, over een ISO/IEC 17025-accreditatie beschikken voor de te volgen methoden, vermeld in artikel 45. Als het laboratorium over een ISO/IEC 17025-accreditatie beschikt voor een parameter waarvoor het al een erkenning heeft verkregen en die deel uitmaakt van dezelfde discipline als de parameter waarvoor het de erkenning aanvraagt, wordt deze erkenningsvoorwaarde als vervuld beschouwd;
3° voor de overige parameters die het voorwerp uitmaken van de erkenningsaanvraag, beschikken over :
a) hetzij een ISO/IEC 17025-accreditatie voor de te volgen methoden, vermeld in artikel 45;
b) hetzij een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45.
In de volgende gevallen is het laboratorium vrijgesteld van de erkenningsvoorwaarde, vermeld in het eerste lid, 2° en 3°, a), op voorwaarde dat het beschikt over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45 :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend wil worden voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend wil worden voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend wil worden voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend wil worden voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
De gunstige beoordeling, vermeld in het eerste lid, 1°, en 3°, b), en het tweede lid, mag niet ouder zijn dan één jaar, voorafgaand aan de datum van de indiening van de volledige erkenningsaanvraag.
Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat. De laboratoria waaraan de parameters worden uitbesteed, moeten erkend zijn voor de analyse van de desbetreffende parameters en moeten de analyses zelf uitvoeren.
```

### flemish-vlarel-2010 p-b836f64f4ab9dda3c95104f4 (context by lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8, lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
ART. 48. (vanaf 2021-07-10)
Het erkende laboratorium beschikt voor ten minste één parameter per discipline waarvoor het erkend is, over een ISO/IEC 17025-accreditatie met betrekking tot de te volgen methoden, vermeld in artikel 45. Voor de overige parameters waarvoor het laboratorium erkend is, wordt ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toegepast.
In de volgende gevallen is het laboratorium vrijgesteld van de gebruikseis, vermeld in het eerste lid, op voorwaarde dat het ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toepast :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend is voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend is voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend is voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend is voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-46b3e575b85bf330373e3693 (context by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
ART. 23. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-af7dd40d0e5faf6aaef94a7a (cited by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
ART. 40. (vanaf 2024-07-01)
De erkende technicus, vermeld in artikel 6, 2°, a) , b) en d) :
1° toont, op eenvoudig verzoek, het materiaal dat hij gebruikt bij het uitvoeren van de taken met betrekking tot de verleende erkenning;
2° maakt uitsluitend gebruik van apparatuur die voldoet aan alle reglementaire eisen, vermeld in bijlage 6, die bij dit besluit is gevoegd;
3° volgt vijfjaarlijks de bijscholing, vermeld in bijlage 1, hoofdstuk 3, die bij dit besluit is gevoegd, en slaagt voor de bijhorende proef. Die bijscholing wordt gevolgd in een daartoe erkend opleidingscentrum.
4° voert de keuring, onderhoudsbeurt, vermeld in artikel 12 en 13 van het besluit inzake het onderhoud en nazicht van stooktoestellen, correct uit;
5° levert de attesten en rapporten af en houdt die ter beschikking, zoals bepaald in artikel 15 van het besluit inzake het onderhoud en nazicht van stooktoestellen.
Als het certificaat van bekwaamheid, vermeld in artikel 14, 2°, artikel 15, 2°, of artikel 17, 2°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de technicus de bijscholing, vermeld in het eerste lid, 3°, gevolgd hebben, en voor het bijhorende examen, vermeld in het eerste lid, 3°, geslaagd zijn voor hij de desbetreffende erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 1°, 2° en 4°, kan gebruiken.
```

### flemish-vlarel-2010 p-ed0c7883cb3b61c89f0314b2 (context by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
ART. 43. (vanaf 2024-07-01)
```

### flemish-vlarel-2010 p-c806afa56d0711e6caf0ebb2 (context by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
Onderafdeling 3 [... (opgeh. BVR 18 maart 2016, art. 258, I: 5 september 2016)]
(05/09/2016 - ...)
Onderafdeling 1 Inleiding
(04/10/2014 - ...)
Onderafdeling 2 [Programma van de technische opleiding gasvormige brandstof, module GI (verv. BVR 16 mei 2014, art. 624, I: 4 oktober 2014)]
(01/07/2024 - ...)
Onderafdeling 4 [Programma van de technische opleiding gasvormige brandstof, module GII (verv. BVR 16 mei 2014, art. 624, I: 4 oktober 2014)]
(05/09/2016 - ...)
Onderafdeling 5 Programma van de opleiding van de Vlaamse wetgeving en de daarin opgenomen terminologie inzake gasvormige brandstof
(03/05/2013 - ...)
Onderafdeling 6 Programma van de bijscholing gasvormige brandstof
(05/09/2016 - ...)
Afdeling 3...
(03/05/2013 - ...)
Afdeling 4 ...
Onderafdeling 1 ...
(01/07/2024 - ...)
Onderafdeling 2 ...
(01/07/2024 - ...)
Afdeling 5 Opleiding stookolietechnicus : minimumprogramma van de algemene opleiding en van de bijscholing
```

### flemish-vlarel-2010 p-d8d06b1064da24d23e6db8b5 (cited by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
Onderafdeling 1 Het programma van de technische opleiding stookolietechnicus
(03/05/2013 - ...)
Onderafdeling 2 Programma van de opleiding van de Vlaamse wetgeving en de daarin opgenomen terminologie inzake de controle en het onderhoud van stookolietanks
(01/10/2019 - ...)
Onderafdeling 3 Programma van de bijscholing inzake de controle en het onderhoud van stookolietanks
(03/05/2013 - ...)
BIJLAGE 2 Programma's van de cursussen van aanvullende vorming voor milieucoördinator
BIJLAGE 2
2 (03/11/2026 - ...)
BIJLAGE 3 Lijst met pakketten voor de laboratoria, vermeld in artikel 6, 5°, van dit besluit
BIJLAGE 3
3 (07/02/2026 - ...)
BIJLAGE 4 [Erkenning milieudeskundigen houders voor gassen of gevaarlijke stoffen - (deel)domeinen (verv. BVR 16 mei 2014, art. 625, I: 4 oktober 2014)]
BIJLAGE 4
4 (04/10/2014 - ...)
BIJLAGE 5 Graden als bedoeld in artikel 9 en 10 (milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en de discipline bodemcorrosie) en artikel 21 tot en met 24 (juryvoorzitter van de examencommissie bij de opleiding als technicus vloeibare brandstof, gasvormige brandstof of stookolietechnicus)
BIJLAGE 5
5 (01/01/2011 - ...)
BIJLAGE 6 Technische vereisten waaraan de meetapparatuur van de technicus vloeibare brandstof of gasvormige brandstof moet voldoen als [vermeld in artikel 40, eerste lid, 2° (verv. BVR 1 maart 2013, art. 172)]
BIJLAGE 6
```

### flemish-vlarel-2010 p-555a01a92d9021555760ea19 (context by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
6 (03/05/2013 - ...)
BIJLAGE 7 Overzicht van de minimuminhoud van het kwaliteitshandboek voor erkende milieudeskundigen in de discipline geluid en trillingen
BIJLAGE 7
7 (04/10/2014 - ...)
[BIJLAGE 7/1 [De logboeken en de procedures voor erkende milieudeskundigen in de discipline geluid en trillingen (ing. BVR 1 maart 2013, art. 175)]
BIJLAGE 7/1
7/1. (03/05/2013 - ...)
BIJLAGE 8 Apparatuurvereisten deskundigen
BIJLAGE 8
8 (05/09/2016 - ...)
BIJLAGE 9 Onderwerpen van de opleiding voor de milieudeskundige in de discipline geluid en trillingen, [de MER-deskundige, de VR-deskundige en de MER-coördinator, vermeld in artikel 11, 12, 13 en 13/2 van dit besluit (verv. BVR 3 mei 2019, art. 272, I: 1 oktober 2019)]
BIJLAGE 9
9 (01/10/2019 - ...)
BIJLAGE 10 Criteria voor een gunstige beoordeling van de pakketten, vermeld in artikel 25, 2°, tweede lid, b), en artikel 44, vierde lid, 2°, voor laboratoria als vermeld in artikel 6, 5°
BIJLAGE 10
10 (01/10/2019 - ...)
[BIJLAGE 10/1 Voorwaarden voor acceptatie van ringtesten (ing. BVR 1 maart 2013, art. 179)]
BIJLAGE 10/1
10/1. (03/05/2013 - ...)
BIJLAGE 11 Bijlage ter toevoeging van bijlage XXII aan het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarel-2010 p-0349e7e666dd78e636e4e654 (context by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
9) lekdetectie - controle van het lekdetectiesyteem;
10) controle van het peilmeetsysteem;
11) controle van het mangat en de aansluitingen;
12) afpersen/dichtheidsbeproevingen (tank, leidingen);
13) controle van de bekleding van de tank;
14) meten van het potentiaalverschil tussen (metalen tank) en de omhulling;
15) definitieve buitengebruikstelling van de houder;
5° methodes en systemen voor lekdetectie :
1) organoleptisch;
2) door overdruk of onderdruk;
3) ultrasoon;
4) (andere) systemen en principes (permanente en niet permanente);
6° basiskennis brandertechniek (4 uur) :
1) werking brander;
2) types stookolieaanvoer;
3) soorten stookoliefilters;
4) ontluchten stookolieleiding;
5) interpreteren van pompdruk en vacuümmeting.
(vanaf 2013-05-03)
Het programma van de bijscholing inzake de controle en het onderhoud van stookolietanks bestaat uit een herhaling van de belangrijkste aspecten met betrekking tot de controle en het onderhoud van stookolietanks, de vigerende wetgeving, naast de rol en verplichtingen van een erkende stookolietechnicus. Het programma omvat minstens 4 uur en wordt gevolgd door proeven.
```

### flemish-vlarel-2010 p-ad1c217b5235e790957a9802 (cited by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
BIJLAGE 6 (vanaf 2013-05-03)
Voor het opmeten van de verschillende parameters worden uitsluitend meettoestellen gebruikt die voldoen aan de volgende minimale technische specificaties :
Parameter | Toestel | Resolutie | Absolute fout
rookindex | lekdichte rookindexpomp, filterpapier, referentieschaal | | 1
zuurstof (O2) | zuurstofanalysator | 0,1 % | + 0,3 %
koolstofdioxide (CO2) | koolstofdioxide analysator | 0,1 % | + 0,3 %
koolstofmonoxide (CO) | koolstofmonoxide-analysator | 1 ppm | + 20 ppm
rookgastemperatuur omgevingstemperatuur | thermometer | 1 °C | + 3 °C
onderdruk/trek | onderdrukmeter | 1 Pa | + 2 Pa
De verschillende meettoestellen bevinden zich steeds in goede staat van werking en onderhoud.
Vóór elke meting wordt het meettoestel gecontroleerd (goede werking, lekdichtheid) en gekalibreerd (nulpuntinstelling) volgens de voorschriften van de fabrikant.
Elektronische meetapparatuur wordt minstens eenmaal om de twee jaar door de fabrikant of invoerder ervan nagekeken en geijkt.
BIJLAGE 7/1. (vanaf 2013-05-03)
Bijlage 7/1. De logboeken en de procedures voor erkende milieudeskundigen in de discipline geluid en trillingen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° Het minimumaantal logboeken
Onder logboek wordt verstaan: een eenduidige verw1Jz1ng naar een bestand of document waarin informatie wordt bijgehouden om alles traceerbaar te maken. Per logboek wordt de minimuminhoud weergegeven:
1) log offerten en bestellingen: bevat alle gegevens (details, opvolging ... ) van offerteaanvragen en bestellingen;
2) log beheer van apparatuur: bevat gegevens, zoals de datum van aankoop, de laatste ijking, buitendienststellingen van de apparatuur, en bevat ook alle gegevens over de uitgeleende apparatuur;
3) log methodologie van alle procedures: bevat alle gegevens over de manier van werken in het laboratorium;
4) log klachten: bevat alle gegevens over de klachten;
```

### flemish-vlarel-2010 p-f3c0fe062280f40d25a164fb (context by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
5) log corrigerende maatregelen: bevat alle gegevens over correcties die zijn uitgevoerd;
6) log personeel: bevat onder meer een omschrijving van wie welke taken uitvoert in het bedrijf;
7) log registratie: is een lijst zonder details van alle uitgevoerde projecten.
2° Het minimumaantal procedures
In de procedures wordt de manier van werken van het laboratorium omschreven. De procedures kunnen rechtstreeks opgenomen worden in het kwaliteitshandboek of er kan naar verwezen worden in het kwaliteitshandboek:
1) administratieve dossierbehandeling (offertes, bestellingen, facturen ... );
2) kalibratie en onderhoud van de apparatuur;
3) beheer van de apparatuur;
4) rapportage;
5) klachtenbehandeling;
6) archivering;
7) corrigerende maatregelen;
8) opleiding van personeel;
9) beheersing kwaliteitssysteem.
BIJLAGE 10/1. (vanaf 2013-05-03)
Bijlage 10/1 bij het VLAREL<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Bijlage 10/1. Voorwaarden voor acceptatie van ringtesten
De ringtesten voldoen aan de volgende voorwaarden:
1° de aan de deelnemende laboratoria ter beschikking gestelde monsters dienen als dusdanig geschikt te zijn voor monstervoorbehandeling en analyse, zonder dat de deelnemende laboratoria nog een voorafgaande additie moeten uitvoeren. Voor microbiologische bepalingen kan daarop een uitzondering gemaakt worden. Die uitzondering moet goedgekeurd zijn door het referentielaboratorium van het Vlaamse Gewest;
2° de monsters moeten qua samenstelling behoren tot, of representatief zijn voor, de discipline of, in voorkomend geval, het deeldomein waarvoor een erkenning wordt aangevraagd. De monsters moeten qua complexiteit vergelijkbaar zijn met die welke aangeboden worden door het referentielaboratorium van het Vlaamse Gewest (gebruik van reële of synthetische matrices en voldoende afwisseling in de matrices). Dat moet gestaafd kunnen worden op basis van hun samenstelling of oorsprong;
```

### flemish-vlarel-2010 p-fb4a33de1209b7572b17229a (context by lk-941b97a1-6e39-4b4c-9230-c37c1956ac07)

```text
§ 1. Het gebruik van de erkenning, met inbegrip van de erkenning van rechtswege, is onderworpen aan de naleving van de algemene en bijzondere gebruikseisen.
```

### flemish-vlarel-2010 p-f58611f9ed97cc3aef096b47 (context by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
M-M1 pakket meststoffen - voor het nemen van monsters met het oog op de analyse van anorganische parameters, van volgende meststoffen:
a) vloeibare mest uit mestkelders;
b) vloeibare mest bij simulatie van mesttransport;
c) vaste mest.
M-M2. pakket meststoffen-anorganische parameters, voor het uitvoeren van de volgende anorganische analyses op meststoffen:
a) bepaling van drogestofgehalte;
b) bepaling van totale fosfor;
c) bepaling van ammoniumstikstof;
d) bepaling van totale stikstof.
M-M3. pakket meststoffen-bemonstering voor microbiologische parameters, voor het nemen van monsters van meststoffen met het oog op het uitvoeren van microbiologische analyses.
M-M4. pakket meststoffen-microbiologische parameters, voor het uitvoeren van de volgende microbiologische analyses op meststoffen:
a) detectie van Escherichia coli;
b) detectie van Enterococcacea;
c) detectie van Salmonella;
d) detectie van Clostridium perfringens.
M-M5 pakket meststoffen - voor het nemen van monsters met het oog op de analyse van anorganische parameters, van volgende meststoffen:
a) behandelde mest;
b) vloeibare mest uit een mestopslag andere dan een mestkelder.
M-M6 pakket meststoffen - voor het nemen van monsters met het oog op de analyse van anorganische parameters, van vloeibare mest bij mesttransport.
M-D1. pakket diervoeders, voor het nemen van monsters van diervoeders en het
```

### flemish-vlarel-2010 p-931048c9a2dc51319926ef73 (cited by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
uitvoeren van de volgende analyses op diervoeders:
a) bepaling van drogestofgehalte;
b) bepaling van totale fosfor;
c) bepaling van ruw eiwit.
5° lijst met pakketten voor een laboratorium als vermeld in artikel 6, 5°, e) :
MA. monsternemingen van afvalstoffen en andere materialen en monstervoorbehandeling ter plaatse
MA.2 gebruik als meststof/bodemverbeterend middel
MA.3 gebruik als bouwstof - vaste stoffen
MA.4 verbranden
MA.5 storten
MA.6 eindproducten bij de verwerking van dierlijke bijproducten
MA.7 asbest
MA.7.1 asbest in hopen
MA.7.2 asbest in lagen
A.2 gebruik als meststof/bodemverbeterend middel
A.2.1 gebruik als meststof/bodemverbeterend middel - anorganische parameters :
zuurtegraad, droogrest/vocht, organische stof, totale stikstof, difosforpentoxide, nitraatstikstof en ammoniakale stikstof, geleidbaarheid
metalen (totaalconcentratie) :
arseen, cadmium, chroom, koper, kwik, lood, nikkel en zink
A.2.2 gebruik als meststof/bodemverbeterend middel - organische parameters:
```

### flemish-vlarel-2010 p-42191917017617e23ced8543 (context by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
chloorkoolwaterstoffen: som van 1,2,3,5-tetrachloorbenzeen en 1,2,4,5-tetrachloorbenzeen, 1,2,3,4-tetrachloorbenzeen, pentachloorbenzeen en hexachloorbenzeen
polycyclische aromatische koolwaterstoffen (PAK): naftaleen, benzo(a)pyreen, fenantreen, fluoranteen, benzo(a)antraceen, chryseen, benzo(b)fluoranteen, benzo(k)fluoranteen, benzo(ghi)peryleen, indeno(1,2,3-cd)pyreen, acenafteen, acenaftyleen, antraceen, dibenzo(a,h)antraceen, fluoreen, pyreen
minerale olie: fractie C10-C20 en fractie C20-C40
polychloorbifenylen (PCB): PCB 28, PCB 52, PCB 101, PCB 118, PCB 138, PCB 153, PCB 180
A.2.3 gebruik als meststof/bodemverbeterend middel - specifieke parameters :
steentjes, groter dan 5 mm
graad van verontreiniging (glas, metaal, kunststoffen) groter dan 2 mm
kiem krachtige zaden
rijpheidsgraad
stabiliteit met gesloten respirometer
A.2.4 PFAS in meststof/bodemverbeterend middel
Dit pakket is een uitbreiding van het volledige pakket A.2.2.perfluor-n-butaanzuur (PFBA) -n-butaanzuur (PFBA)
perfluor-n-pentaanzuur (PFPeA)
perfluor-n-hexaanzuur (PFHxA)
perfluor-n-heptaanzuur (PFHpA)
perfluor-n-octaanzuur (PFOA)
perfluor-n-nonaanzuur (PFNA)
perfluor-n-decaanzuur (PFDA)
perfluor-n-undecaanzuur (PFUnDA)
perfluor-n-dodecaanzuur (PFDoDA)
```

### flemish-vlarel-2010 p-6214afad17e3b2bbd2f4c976 (cited by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
perfluor-4-ethylcyclohexaansulfonzuur (PFECHS)
perfluor-n-butaansulfonamide (PFBSA)
N-methylperfluor-n-butaansulfonamide (MePFBSA)
perfluor-n-hexaansulfonamide (PFHxSA)
perfluor-n-octadecaanzuur (PFODA)
perfluor-n-dodecaansulfonzuur (PFDoDS)
6:2 fluortelomeerfosfaat diester (6:2 diPAP)
6:2/8:2 fluortelomeerfosfaat diester (6:2/8:2 diPAP)
10:2 fluortelomeersulfonzuur (10:2 FTS)
N-methylperfluor-n-butaansulfonylamide azijnzuur (MePFBSAA)
A.4 verbranden
droogrest, vlampunt, gloeiverlies, totaal organische koolstof (TOC), calorische waarde, pentachloorfenol (PCP), benzo(a)pyreen, chloriden, fluoriden, zwavel, extraheerbare organohalogeenverbindingen (EOX)
metalen (totaalconcentratie) : cadmium, thallium, kwik, antimoon, arseen, lood, chroom, kobalt, koper, mangaan, nikkel, vanadium en tin
polychloorbifenylen (PCB) : PCB 28, PCB 52, PCB 101, PCB 118, PCB 138, PCB 153, PCB 180
A.5 storten
A.5.1 storten - algemene parameters :
droogrest, minerale olie met GC-FID, extraheerbare apolaire koolwaterstoffen met IR, gloeiverlies, totaal organische koolstof (TOC), totaal oplosmiddelen (aspecifiek), totaal extraheerbare organohalogeenverbindingen (EOX), steekvastheid (afschuifspanning)
metalen (totaalconcentratie) : arseen, thallium, kwik, cadmium, beryllium, barium, lood, chroom, koper, nikkel, zink, molybdeen, antimoon en seleen
vrije cyaniden
fluoriden
```

### flemish-vlarel-2010 p-c3b9d6178a4519e0beb64652 (cited by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
1-stapsschudproef met bepaling in eluaat van : pH, arseen, barium, lood, cadmium, chroom totaal, chroom VI, koper, nikkel, kwik, zink, molybdeen, antimoon, seleen, fluoride, cyanide (totaal), ammonium, nitriet, chloride, sulfaat, totaal opgeloste vaste stoffen (TOS), opgeloste organische koolstof (DOC), fenolindex
A.5.2 storten - specifieke organische parameters :
monocyclische aromatische koolwaterstoffen (BTEXS) :benzeen, tolueen, ethylbenzeen, som xylenen, styreen
polycyclische aromatische koolwaterstoffen (PAK) :naftaleen, benzo(a)pyreen, fenantreen, fluoranteen, benzo(a)antraceen, chryseen, benzo(b)fluoranteen, benzo(k)fluoranteen, benzo(ghi)peryleen, indeno(1,2,3-cd)pyreen
polychloorbifenylen (PCB) : PCB 28, PCB 52, PCB 101, PCB 118, PCB 138, PCB 153, PCB 180
A.6 microbiologische bepalingen op de eindproducten bij de verwerking van dierlijke bijproducten :
Salmonella
Enterobacteriaceae
Clostridium perfringens
A.7 asbest
6° lijst met pakketten voor een laboratorium als vermeld in artikel 6, 5°, f) :
B.1 bodem - vast deel
klei
organisch materiaal (TOC)
metalen (totaalconcentratie) :
arseen, cadmium, chroom, koper, kwik, lood, nikkel, zink
cyaniden :
vrije cyaniden, niet-chlooroxideerbare cyaniden
monocyclische aromatische koolwaterstoffen :
benzeen, tolueen, ethylbenzeen, som xylenen, styreen
```

### flemish-vlarel-2010 p-0d8ea750ee6956fe4e2b8004 (cited by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
1,2,3-trimethylbenzeen, 1,2,4-trimethylbenzeen, 1,3,5-trimethylbenzeen
alkanen :
hexaan, heptaan en octaan
chloorkoolwaterstoffen :
dichloormethaan, trichloormethaan, tetrachloormethaan, vinylchloride, 1,1-dichloorethaan, 1,2-dichloorethaan, cis+trans-1,2-dichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, trichlooretheen, tetrachlooretheen, monochloorbenzeen, 1,2-dichloorbenzeen, 1,3-dichloorbenzeen, 1,4-dichloorbenzeen, som trichloorbenzenen, som tetrachloorbenzenen, pentachloorbenzeen en hexachloorbenzeen
chloorfenolen :
2-chloorfenol, 2,4-dichloorfenol, 2,4,5-trichloorfenol, 2,4,6-trichloorfenol, 2,3,4,6-tetrachloorfenol, pentachloorfenol
methyltertiairbutylether
minerale olie
polycyclische aromatische koolwaterstoffen (PAK) :
naftaleen, acenaftyleen, acenafteen, fluoreen, fenantreen, antraceen, fluoranteen, pyreen, benzo(a)antraceen, chryseen, benzo(b)fluoranteen, benzo(k)fluoranteen, benzo(a)pyreen, indeno(1,2,3-cd)pyreen, dibenzo(a,h)antraceen, benzo(ghi)peryleen
pH (KCl)
B.4 asbest in bodem
Dit pakket is geen uitbreidingspakket.
B.5 waterbodem
droogrest
klei
organisch materiaal (TOC)
metalen (totaalconcentratie) :
arseen, cadmium, chroom, koper, kwik, lood, nikkel, zink
```

### flemish-vlarel-2010 p-eb58e943dce870477415328a (cited by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
cyaniden :
vrije cyaniden, niet-chlooroxideerbare cyaniden
monocyclische aromatische koolwaterstoffen :
benzeen, tolueen, ethylbenzeen, som xylenen, styreen
alkanen :
hexaan, heptaan en octaan
minerale olie
organochloorpesticiden (OCP) :
aldrin, dieldrin, chloordaan ( en - isomeer), DDT, DDE, DDD, hexachloorcyclohexaan (, - en - isomeer), endosulfan (, en sulfaat)
polychloorbifenylen (PCB) :
PCB 28, PCB 52, PCB 101, PCB 118, PCB 138, PCB 153, PCB 180
polycyclische aromatische koolwaterstoffen (PAK) :
naftaleen, acenaftyleen, acenafteen, fluoreen, fenantreen, antraceen, fluoranteen, pyreen, benzo(a)antraceen, chryseen, benzo(b)fluoranteen, benzo(k)fluoranteen, benzo(a)pyreen, indeno(1,2,3-cd)pyreen, dibenzo(a,h)antraceen, benzo(ghi)peryleen
pH (KCl)
B.6 gebruik van bodemmaterialen
Dit pakket is een uitbreiding van het volledige pakket B.1 of het volledige pakket B.5.
polychloorbifenylen (PCB) :
PCB 28, PCB 52, PCB 101, PCB 118, PCB 138, PCB 153, PCB 180
stenen
bodemvreemde materialen
```

### flemish-vlarel-2010 p-1e5d78a8932a1f2b447c6bc8 (cited by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
schudtest met bepaling in eluaat van :
arseen, cadmium, chroom, koper, kwik, lood, nikkel, zink, pH en geleidbaarheid
B.7 storten van bodemmaterialen
Dit pakket is een uitbreiding van het volledige pakket B.1 of het volledige pakket B.5.
extraheerbare apolaire koolwaterstoffen met IR
gloeiverlies
totaal oplosmiddelen (aspecifiek)
totaal extraheerbare organohalogeenverbindingen (EOX)
steekvastheid (afschuifspanning)
1-stapsschudproef (CMA/2/II/A12) met bepaling in eluaat van :
pH, arseen, barium, lood, cadmium, chroom totaal, chroom VI, koper, nikkel, kwik, zink,
molybdeen, antimoon, seleen, fluoride, cyanide, ammonium, nitriet, chloride, sulfaat, totaal opgeloste vaste stoffen (TDS), opgeloste organische koolstof (DOC), fenolindex
B.8 PFAS in bodem of waterbodem
Dit pakket is een uitbreiding van het volledige pakket B.1 of het volledige pakket B.5.
perfluor-n-butaanzuur (PFBA);
perfluor-n-pentaanzuur (PFPeA);
perfluor-n-hexaanzuur (PFHxA);
perfluor-n-heptaanzuur (PFHpA);
perfluor-n-octaanzuur (PFOA);
perfluor-n-nonaanzuur (PFNA);
```

### flemish-vlarel-2010 p-4190b689823f94bcacabdabe (context by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
perfluor-n-decaanzuur (PFDA);
perfluor-n-undecaanzuur (PFUnDA);
perfluor-n-dodecaanzuur (PFDoDA);
perfluor-n-tridecaanzuur (PFTrDA);
perfluor-n-tetradecaanzuur (PFTeDA);
perfluor-n-hexadecaanzuur (PFHxDA);
perfluor-n-butaansulfonzuur (PFBS);
perfluor-n-pentaansulfonzuur (PFPeS);
perfluor-n-hexaansulfonzuur (PFHxS);
perfluor-n-heptaansulfonzuur (PFHpS);
perfluor-n-octaansulfonzuur (PFOS);
perfluor-n-nonaansulfonzuur (PFNS);
perfluor-1-decaansulfonzuur (PFDS);
perfluor-1-octaansulfonamide (PFOSA);
N-methylperfluoroctaansulfonamide (MePFOSA);
N-ethylperfluoroctaansulfonamide (EtPFOSA);
N-methylperfluoroctaansulfonamidoazijnzuur (MePFOSAA);
N-ethylperfluoroctaansulfonamidoazijnzuur (EtPFOSAA);
4:2 fluortelomeersulfonzuur (4:2 FTS);
6:2 fluortelomeersulfonzuur (6:2 FTS);
```

### flemish-vlarel-2010 p-868235482633cf9f27f59aa5 (context by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
perfluor-n-tridecaanzuur (PFTrDA)
perfluor-n-tetradecaanzuur (PFTeDA)
perfluor-n-hexadecaanzuur (PFHxDA)
perfluor-n-butaansulfonzuur (PFBS)
perfluor-n-pentaansulfonzuur (PFPeS)
perfluor-n-hexaansulfonzuur (PFHxS)
perfluor-n-heptaansulfonzuur (PFHpS)
perfluor-n-octaansulfonzuur (PFOS)
perfluor-n-nonaansulfonzuur (PFNS)
perfluor-n-octaansulfonamide (PFOSA)
N-methylperfluor-n-octaansulfonamide (MePFOSA)
4:2 fluortelomeersulfonzuur (4:2 FTS)
6:2 fluortelomeersulfonzuur (6:2 FTS)
8:2 fluortelomeersulfonzuur (8:2 FTS)
4,8-dioxa-3H-perfluornonaanzuur (DONA)
perfluor-4-ethylcyclohexaansulfonzuur (PFECHS)
perfluor-n-hexaansulfonamide (PFHxSA)
perfluor-n-octadecaanzuur (PFODA)
perfluor-n-decaansulfonzuur (PFDS)
perfluor-n-dodecaansulfonzuur (PFDoDS)
```

### flemish-vlarel-2010 p-f18e10e73c904d6b77295e70 (cited by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
10:2 fluortelomeersulfonzuur (10:2 FTS)
perfluor-2-propoxypropaanzuur (HFPO-DA)
6:2 fluortelomeerfosfaat diester (6:2 diPAP)
8:2 fluortelomeerfosfaat diester (8:2 diPAP)
6:2/8:2 fluortelomeerfosfaat diester (6:2/8:2 diPAP)
perfluor-n-butaansulfonamide (PFBSA)
N-methylperfluor-n-butaansulfonamide (MePFBSA)
N-methylperfluor-n-butaansulfonylamide azijnzuur (MePFBSAA)
N-ethylperfluor-n-octaansulfonamide (EtPFOSA)
N-methylperfluor-noctaansulfonamidoazijnzuur (MePFOSAA)
N-ethylperfluor-n-octaansulfonamidoazijnzuur (EtPFOSAA)
perfluor-n-undecaansulfonzuur (PFUnDS)
perfluor-n-trisdecaansulfonzuur (PFTrDS)
A.3 gebruik als bouwstof
A.3.1 ...
A.3.2 ...
A.3.3 fysische verontreinigingen :
vlottende verontreinigingen, niet-vlottende verontreinigingen en glas
A.3.4 gebruik als bouwstof
droogrest
```

### flemish-vlarel-2010 p-5fec183ff821d95b8b6c69b7 (cited by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
metalen (totaalconcentratie en uitloogbare fractie via de kolomtest): arseen, cadmium, chroom, koper, kwik, lood, nikkel, zink, antimoon, barium, molybdeen, vanadium, kobalt, seleen, tin
anionen (uitloogbare fractie via de kolomtest): bromide, chloride, fluoride en sulfaat
BTEXS: benzeen, tolueen, ethylbenzeen, som xylenen en styreen
alkanen: hexaan, heptaan en octaan
polycyclische aromatische koolwaterstoffen (PAK): naftaleen, benzo(a)pyreen, fenantreen, fluoranteen, benzo(a)antraceen, chryseen, benzo(b)fluoranteen, benzo(k)fluoranteen, benzo(ghi)peryleen, indeno(1,2,3-cd)pyreen, acenafteen, acenaftyleen, antraceen, dibenzo(a,h)antraceen, fluoreen en pyreen
minerale olie
polychloorbifenylen (PCB): PCB 28, PCB 52, PCB 101, PCB 118, PCB 138, PCB 153, PCB 180
cyanides: vrij cyanide, niet-chlooroxideerbare cyanides
A.3.5 PFAS in bouwstof
Dit pakket is een uitbreiding van het volledige pakket A.3.1 of A.3.4.
perfluoro-n-butaanzuur (PFBA)
perfluor-n-pentaanzuur (PFPeA)
perfluor-n-hexaanzuur (PFHxA)
perfluor-n-heptaanzuur (PFHpA)
perfluor-n-octaanzuur (PFOA)
perfluor-n-nonaanzuur (PFNA)
perfluor-n-decaanzuur (PFDA)
perfluor-n-undecaanzuur (PFUnDA)
perfluor-n-dodecaanzuur (PFDoDA)
perfluor-n-tridecaanzuur (PFTrDA)
```

### flemish-vlarel-2010 p-697098bea8d0e7cef87bfdaf (context by lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df)

```text
perfluor-n-tetradecaanzuur (PFTeDA)
perfluor-n-hexadecaanzuur (PFHxDA)
perfluor-n-butaansulfonzuur (PFBS)
Perfluor-n-pentaansulfonzuur (PFPeS)
perfluor-n-hexaansulfonzuur (PFHxS)
perfluor-n-heptaansulfonzuur (PFHpS)
perfluor-n-octaansulfonzuur (PFOS)
perfluor-n-nonaansulfonzuur (PFNS)
perfluor-1-decaansulfonzuur (PFDS)
perfluor-1-octaansulfonamide (PFOSA)
N-methylperfluoroctaansulfonamide (MePFOSA)
N-ethylperfluoroctaansulfonamide (EtPFOSA)
N-methylperfluoroctaansulfonamidoazijnzuur (MePFOSAA)
N-ethylperfluoroctaansulfonamidoazijnzuur (EtPFOSAA)
4:2 fluortelomeersulfonzuur (4:2 FTS)
6:2 fluortelomeersulfonzuur (6:2 FTS)
8:2 fluortelomeersulfonzuur (8:2 FTS)
8:2 fluortelomeerfosfaat diester (8:2 diPAP)
perfluor-2-propoxypropaanzuur (HFPO-DA)
4,8-dioxa-3H-perfluornonaanzuur (DONA)
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-e258fab1-61b2-4dd3-997f-cbb327f247f1)

```text
8° toegepaste elektriciteit (16 uur) :
a) opzoeken van fouten;
b) lezen van een elektrisch schema;
c) meten van een spanning;
d) meten van een weerstand;
9° onderhoud, nazicht en ontstoring van het gastoestel (11 uur) :
a) onderhoud en nazicht van de brander en de warmtewisselaar;
b) onderhoud en nazicht van de onderdelen;
c) opsporen en verhelpen van storingen;
d) controle van het toestel na onderhoud en ontstoring;
e) uitvoeren van de controleproeven;
f) het verbrandingsrendement;
g) invullen van de verschillende attesten;
10° ...
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-845b0f007a8dcbd78183f0e1 (cited by lk-e258fab1-61b2-4dd3-997f-cbb327f247f1)

```text
ART. 53/6. (vanaf 2025-04-08 tot 2026-12-31)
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
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-308148606eb1e7f5dcd435ee (context by lk-e258fab1-61b2-4dd3-997f-cbb327f247f1)

```text
ART. 25/1. (vanaf 2025-01-23)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bodemsaneringsdeskundige van type 1 als vermeld in artikel 6, 6° :
1° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de discipline scheikunde aan bod komt;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
2° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de disciplines geologie en bodemkunde aan bod komen;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring hebben in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
3° beschikken over minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar, voorafgaand aan de erkenningsaanvraag;
4° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 1, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
5° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, §1, 8°, uitvoert.
```

### flemish-vlarem-ii-1995 p-6ee5a1d9868da5e9a3e5cddf (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
§ 1. ...
```

### flemish-vlarem-ii-1995 p-74830bbf1e3eecfff0ca3afd (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
§ 2. Het is verboden in de parkeerruimten voor motorvoertuigen, in de garages en herstellingswerkplaatsen:
1° gemakkelijk brandbare materialen of producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening, met uitzondering van de gevaarlijke vloeistoffen van groep 2, op te stapelen;
2° bussen met benzine of waarin benzine geweest is te plaatsen.
```

### flemish-vlarem-ii-1995 p-77b3aa24dec34e26b88c98ba (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
ART. 5.15.0.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-f9fa26506596a8e69f35bbed (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
§ 3. De verbodsbepalingen van § 2 gelden niet voor bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-c2ca6aae462061f1a3378721 (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
12.4. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | A
12.4. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A
12.4. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | A
12.4. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | A
12.5. | | | | | | Shuntreactoren | | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
12.6 | 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 2
12.6 | 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 1 | | B | M2 | O
12.6 | 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | | | | | | | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
13.2. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
13.2. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
13.2. | 2° | | | a) | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2
13.2. | 2° | | | b) | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | | | | | | | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
14. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | O
14. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3 | | | | O
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-0e5178b43d95c59ff10c46f9 (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
14. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | A
14. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A
14. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | B
14. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
15.1. | 1° | | | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 3
15.1. | 2° | | | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | | | | | | | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
15.3. | 1° | | | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | | | | 2 | | | | A
15.3. | 2° | | | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | | | | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
15.4. | 1° | | | volledig gelegen in een industriegebied | | | | 3
15.4. | 2° | | | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
15.4. | 2° | | | a) | | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | | 3
15.4. | 2° | | | b) | | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
15.6. | 1° | | | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | | | | 3 | | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-68597ebd5853327cae86f819 (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
15.6. | 2° | | | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | | | | 2 | | | | B
15.6. | | | | Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
```

### vehicle-technical-royal-decree-1968 p-7a5b60c1ce02d6c60d2255ba (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
[8 126. "gebreken": de technische defecten of andere incidenten van niet-naleving die tijdens een technische controle langs de weg worden vastgesteld;]8
[7 127. "kleine gebreken": gebreken die geen belangrijke gevolgen hebben voor de veiligheid van het voertuig of geen gevolgen voor het milieu, en andere kleine vormen van niet-naleving;]7
[7 128. "grote gebreken": gebreken die de veiligheid van het voertuig in gevaar kunnen brengen of gevolgen kunnen hebben voor het milieu, of andere weggebruikers in gevaar kunnen brengen, en andere belangrijke gevallen van niet-naleving;]7
[7 129. "gevaarlijke gebreken": gebreken die een direct en onmiddellijk gevaar vormen voor de verkeersveiligheid of gevolgen hebben voor het milieu, en die rechtvaardigen dat een lidstaat of zijn bevoegde instanties het gebruik van het voertuig op de openbare weg kan of kunnen verbieden.]7
[9 130. "intermodale vervoerverrichting":
a) gecombineerd vervoer als gedefinieerd in artikel 1 van richtlijn 92/106/EEG van de Raad (*) voor het vervoer van een of meer containers of wissellaadbakken, met een totale lengte van ten hoogste 45 voet, of
b) het vervoer van een of meer containers of wissellaadbakken, met een totale lengte van ten hoogste 45 voet, waarbij gebruik wordt gemaakt van vervoer over water, op voorwaarde dat de afstand van het begin- of het eindvervoer over de weg op het grondgebied van de Unie niet groter is dan 150 km. De bovenvermelde afstand van 150 km mag worden overschreden om de dichtstbij gelegen, geschikte vervoersterminal voor de voorgenomen dienst te bereiken, indien het vervoer wordt verricht met:
i) voertuigen die voldoen aan artikel 32bis, 3.2.3., eerste lid, c), e), f), of
ii) voertuigen die voldoen aan artikel 32bis, eerste lid, 1 3.2.3., d) et g), indien dergelijke afstanden zijn toegelaten in de betrokken lidstaat.
Voor intermodale vervoersverrichtingen kan de dichtstbij gelegen, geschikte vervoersterminal die de dienst verleent, gelegen zijn in een andere lidstaat dan de lidstaat waarin de zending werd ingeladen of uitgeladen;]9
[9 "Emissievrij voertuig": een emissievrij zwaar voertuig, zoals gedefinieerd in artikel 3, punt 11, van Verordening EU 2019/1242 van het Europees Parlement en de Raad."]9
§ 3. Verhoudingen tussen de internationale en de nationale voertuigcategorieën :
1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;
2. categorie M2 omvat de autobussen en autocars met een maximale massa kleiner of gelijk aan 5 000 kg;
3. categorie M3 omvat de autobussen en autocars met een maximale massa boven 5 000 kg;
4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;
5. categorie N2 omvat de vrachtwagens en de trekkers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 12 000 kg;
6. categorie N3 omvat de vrachtwagens en de trekkers met een maximale massa boven 12 000 kg;
7. categorie 01 omvat de aanhangers met een maximale massa beneden of gelijk aan 750 kg;
8. categorie 02 omvat de aanhangwagens en opleggers met een maximale massa boven 750 kg maar kleiner of gelijk aan 3 500 kg;
```

### vehicle-technical-royal-decree-1968 p-274ab3b9bde924a8e76beabd (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
9. categorie 03 omvat de aanhangwagens en opleggers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 10 000 kg.
10. categorie 04 omvat de aanhangwagens en opleggers met een maximale massa boven 10 000 kg.
----------
(1)<KB 2009-04-14/22, art. 2, 040; Inwerkingtreding : 08-05-2009>
(2)<KB 2009-04-14/25, art. 2, 041; Inwerkingtreding : 29-04-2009 of later, volgens categorieën>
(3)<KB 2013-06-17/03, art. 1, 055; Inwerkingtreding : 01-07-2013>
(4)<KB 2013-07-10/38, art. 1, 056; Inwerkingtreding : 01-09-2013>
(5)<KB 2013-10-18/24, art. 1, 059; Inwerkingtreding : 05-12-2013>
(6)<KB 2017-10-02/06, art. 1, 074; Inwerkingtreding : 03-11-2017>
(7)<BESL 2018-11-29/02, art. 2, 082; Inwerkingtreding : 01-12-2018>
(8)<BWG 2018-05-17/18, art. 1, 083; Inwerkingtreding : 20-05-2018>
(9)<BESL 2022-09-01/11, art. 4, 095; Inwerkingtreding : 06-10-2022>
Art. 1_VLAAMS_GEWEST.
<KB 16-11-1984, art. 1> § 1. Classificatie volgens de internationale voertuigcategorieën :
(1. (Categorie M : Voor het vervoer van passagiers ontworpen en gebouwde motorvoertuigen met tenminste vier wielen.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
(Categorie M1 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met ten hoogste acht zitplaatsen, die van de bestuurder niet meegerekend.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
Voertuigen van categorie M1 worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
[2 ...]2
AA - Sedan
ISO norm 3833 - 1977, punt 3.1.1.1, met inbegrip van voertuigen met meer dan vier zijramen.
```

### vehicle-technical-royal-decree-1968 p-0d19587eef5802e93ec92219 (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
AB - Voertuig met achterklep
Sedan (AA) met een klep aan de achterzijde van het voertuig.
AC - Stationwagen
ISO norm 333 - 1977, punt 3.1.1.4.
AD - Coupé
ISO norm 3833 - 1977, punt 3.1.1.5.
AE - Cabriolet
ISO norm 3833 - 1977, punt 3.1.1.6.
AF - Voertuig voor meerdere doeleinden
Andere motorvoertuigen dan die genoemd onder AA tot en met AC bestemd voor het vervoer van personen en hun bagage of goederen, in één enkele ruimte.
Evenwel, zal een voertuig van type AF niet beschouwd worden als van categorie M1, maar van categorie N en gecodificeerd als FA, indien het aan de twee volgende voorwaarden voldoet :
1. Het aantal zitplaatsen met uitzondering van die voor de bestuurder bedraagt niet meer dan zes;
Een "zitplaats" wordt als aanwezig beschouwd indien het voertuig is uitgerust met "toegankelijke" zitplaatsverankeringen;
Onder "toegankelijke zitplaatsverankeringen" worden verstaan verankeringen die kunnen worden gebruikt. Om te voorkomen dat verankeringen "toegankelijk" zijn maakt de fabrikant het gebruik ervan fysiek onmogelijk, door bijvoorbeeld de afdekplaten vast te lassen of door soortgelijke vaste bevestigingsmiddelen aan te brengen die niet met behulp van gewoonlijk beschikbaar gereedschap kunnen worden verwijderd;
2. P - (M + N x 68) > N x 68, waarin :
P = de technische toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen met uitzondering van die van de bestuurder.
[2 ...]2
(Categorie M2 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend, en met een maximale massa van ten hoogste 5 ton.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
```

### vehicle-technical-royal-decree-1968 p-dbc2cd715c75827e6747757a (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
(Categorie M3 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend, en met een maximale massa van meer dan 5 ton.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
Afzonderlijke classificatie voor voertuigen van de categorieën M2 en M3 :
Voertuigen van de categorieën M2 en M3 zijn onderverdeeld in klassen volgens volgende criteria :
a) voor de voertuigen met een capaciteit van meer dan 22 passagiers, de bestuurder niet inbegrepen :
Klasse I : voertuigen gebouwd met ruimte voor staande passagiers, zodat passagiers vaak kunnen in- en uitstappen;
Klasse II: voertuigen voornamelijk gebouwd voor het vervoer van zittende passagiers en ontworpen voor het vervoer van staande passagiers in het gangpad en/of op een zone die overeenkomt met maximaal twee dubbele zitplaatsen;
Klasse III : voertuigen uitsluitend gebouwd voor het vervoer van zittende passagiers;
b) voor voertuigen met een capaciteit van maximaal 22 passagiers, de bestuurder niet meegerekend :
Klasse A : voertuigen bestemd voor het vervoer van staande passagiers; een voertuig van deze klasse heeft zitplaatsen en moet zones voor staande passagiers hebben;
Klasse B : voertuigen bestemd voor het vervoer van zittende passagiers; een voertuig van deze klasse heeft geen enkele voorziening voor staande passagiers.) <KB 2002-10-21/32, art. 1, 023; Inwerkingtreding : 30-10-2002>
[2 De voertuigen van de categorieën M2 en M3 worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
a) Voertuigen van klasse I
CA enkeldeks
CB dubbeldeks
CC geleed en enkeldeks
CD geleed en dubbeldeks
CE enkeldeks met lage vloer
CF dubbeldeks met lage vloer
CG geleed enkeldeks met lage vloer
CH geleed dubbeldeks met lage vloer
```

### vehicle-technical-royal-decree-1968 p-96dc6b82f818c753f9caa6b2 (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
b) Voertuigen van klasse II
CI enkeldeks
CJ dubbeldeks
CK geleed enkeldeks
CL geleed dubbeldeks
CM enkeldeks met lage vloer
CN dubbeldeks met lage vloer
CO geleed enkeldeks met lage vloer
CP geleed dubbeldeks met lage vloer
c) Voertuigen van klasse III
CQ enkeldeks
CR dubbeldeks
CS geleed enkeldeks
CT geleed dubbeldeks
d) Voertuigen van klasse A
CU enkeldeks
CV enkeldeks met lage vloer
e) Voertuigen van klasse B
CW enkeldeks]2
2. [Categorie N : Voor het vervoer van goederen ontworpen en gebouwde motorvoertuigen met ten minste vier wielen.
```

### vehicle-technical-royal-decree-1968 p-da6c081d9d5c596f646cb17b (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
Categorie N1 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van ten hoogste 3,5 ton.
Categorie N2 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van meer dan 3,5 ton, doch niet meer dan 12 ton.
Categorie N3 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van meer dan 12 ton.]2
[2 De voertuigen van de categorie N worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
BA Vrachtwagen
BB Bestelwagen
BC Opleggertrekkend voertuig
BD Aanhangwagentrekkend voertuig (aanhangwagentrekker)
Een als BB geclassificeerd voertuig met een technisch toelaatbare maximummassa van niet meer dan 3500 kg wordt echter niet als een voertuig van de categorie N beschouwd indien :
1. het meer dan zes zitplaatsen heeft, die van de bestuurder niet meegerekend,
of
2. het aan beide hierna genoemde voorwaarden voldoet :
i) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt niet meer dan zes, en
ii) P - (M + N x 68) <= N x 68, waarbij :
P = technisch toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen, die van de bestuurder niet meegerekend.
Een zitplaats wordt als aanwezig beschouwd indien het voertuig met "toegankelijke" zitplaatsverankeringen is uitgerust.
Een voertuig dat als BA, BB geclassificeerd is met een technisch toelaatbare maximummassa van meer dan 3500 kg en dat voor BC of BD aan ten minste één van de onderstaande voorwaarden voldoet, wordt echter niet als een voertuig van de categorie N beschouwd :
1) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt meer dan acht, of
```

### vehicle-technical-royal-decree-1968 p-825647deb7f308a753b0a035 (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
2) P - (M + N x 68) <= N x 68 waarbij :
P = technisch toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen, die van de bestuurder niet meegerekend.
Een zitplaats wordt als aanwezig beschouwd indien het voertuig met "toegankelijke" zitplaatsverankeringen is uitgerust]2
3. Categorie 0 : Aanhangwagens (met inbegrip van opleggers).
- Categorie 01 : Aanhangwagens met een maximale massa van ten hoogste 0,75 ton.
- Categorie 02 : Aanhangwagens met een maximale massa van meer dan 0,75 ton, doch niet meer dan 3,5 ton.
- Categorie 03 : Aanhangwagens met een maximale massa van meer dan 3,5 ton, doch niet meer dan 10 ton.
- Categorie 04 : Aanhangwagens met een maximale massa van meer dan 10 ton.
[2 De voertuigen van de categorie O worden op de volgende manier gecodeerd :
DA Oplegger
DB Autonome aanhangwagen
DC Middenasaanhangwagen]2
(4. Terreinvoertuigen (symbool G).
a) De voertuigen van categorie N1 met een maximale massa van ten hoogste 2 ton en de voertuigen van categorie M1 worden als terreinvoertuigen beschouwd, indien ze voorzien zijn van :
- ten minste één vooras en ten minste één achteras die ontworpen zijn om gelijktijdig te worden aangedreven, met inbegrip van voertuigen waarvan de aandrijving op één van de assen kan worden ontkoppeld,
- ten minste één differentieelblokkerings-mechanisme of ten minste één mechanisme waarmee een soortgelijk effect wordt bewerkstelligd, en indien met het voertuig een helling van 30 % kan worden overwonnen, berekend voor een voertuig zonder aanhangwagen.
Voorts voldoen ze aan ten minste vijf van de volgende zes eisen :
- een oploophoek hebben van ten minste 25°,
```

### vehicle-technical-royal-decree-1968 p-013d8cfaf8094f130b682198 (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
15. "eenstapstypegoedkeuring" : de procedure voor de goedkeuring van een voertuig in zijn geheel in één handeling;
16. "gemengde typegoedkeuring" : de stapsgewijze typegoedkeuringsprocedure waarbij in de laatste fase van de goedkeuring van het gehele voertuig een of meer systemen worden goedgekeurd zonder dat voor deze systemen een goedkeuringscertificaat moet worden afgegeven;
17. "typegoedkeuringscertificaat" : het document waarmee de goedkeuringsinstantie officieel certificeert dat aan een type voertuig, systeem, onderdeel of technische eenheid goedkeuring is verleend;
18. "individueel goedkeuringscertificaat" : het document waarmee de goedkeuringsinstantie officieel certificeert dat voor een bepaald voertuig goedkeuring is verleend;
19. "certificaat van overeenstemming" : het document in bijlage 31 dat door de fabrikant wordt afgegeven om te certificeren dat een voertuig op het ogenblik van de productie aan alle regelgevingen voldeed;
20. "keuringsbewijs" : document dat aan diegene die het voertuig aanbiedt, door het keuringsstation wordt afgeleverd en dat het resultaat van de keuring vermeldt;
21. "de inverkeerstelling van een voertuig in België" : de handeling waarbij het voertuig in het verkeer wordt gebracht onder dekking van een Belgische kentekenplaat;
22. "technische fiche" : document dat door de fabrikant of zijn gemachtigde voor de voertuigen van de categorieën N2, N3, O3 en O4 wordt afgeleverd en dat de specifieke technische gegevens van het voertuig vermeldt;
23. "keuringsvignet" : klever die de geldigheidsduur van het keuringsbewijs voor bedrijfsvoertuigen vermeldt;
24. "voertuigtype" : alle tot een categorie behorende voertuigen die ten minste op de in bijlage 24 vermelde essentiële punten identiek zijn. Een voertuigtype kan varianten en uitvoeringen omvatten;
25. "basisvoertuig" : elk voertuig dat in de eerste fase van een meerfasentypegoedkeuringsprocedure wordt gebruikt;
26. "incompleet voertuig" : elk voertuig dat nog minstens één voltooiingsfase moet ondergaan om aan de toepasselijke technische voorschriften van dit besluit te voldoen;
27. "voltooid voertuig" : elk voertuig dat na de meerfasentypegoedkeuringsprocedure te hebben doorlopen aan de toepasselijke technische voorschriften van dit besluit voldoet;
28. "compleet voertuig" : elk voertuig dat niet hoeft te worden voltooid om aan de toepasselijke technische voorschriften van dit besluit te voldoen;
29. "voertuig uit restantvoorraad" : elk voertuig dat deel uitmaakt van een voorraad en dat niet kan worden geregistreerd, verkocht of in het verkeer gebracht omdat nieuwe technische voorschriften in werking zijn getreden waarvoor het niet is goedgekeurd;
30. "systeem" : een geheel van inrichtingen die gecombineerd zijn om in een voertuig een of meer specifieke functies te vervullen, en dat aan de voorschriften van de regelgevingen moet voldoen;
31. "onderdeel" : een inrichting die aan de voorschriften van een regelgeving moet voldoen, en die bedoeld is om deel uit te maken van een voertuig en waarvoor onafhankelijk van een voertuig typegoedkeuring kan worden verleend indien de regelgeving daarin uitdrukkelijk voorziet;
32. "technische eenheid" : een inrichting die aan de voorschriften van een regelgeving moet voldoen, en die bedoeld is om deel uit te maken van een voertuig en waarvoor afzonderlijk, maar alleen met betrekking tot een of meer specifieke voertuigtypes, typegoedkeuring kan worden verleend indien de regelgeving daarin uitdrukkelijk voorziet;
33. "originele onderdelen of uitrustingsstukken" : onderdelen of uitrustingsstukken die worden geproduceerd volgens de specificaties en productienormen die de voertuigfabrikant heeft verstrekt voor de productie van onderdelen of uitrustingsstukken die bestemd zijn voor de montage van het betrokken motorvoertuig. Hieronder vallen ook onderdelen en uitrustingsstukken die in dezelfde productielijn als de betrokken onderdelen of uitrustingsstukken zijn geproduceerd. Tot het bewijs van het tegendeel wordt ervan uitgegaan dat onderdelen originele onderdelen zijn, indien de onderdelenfabrikant certificeert dat de onderdelen van gelijke kwaliteit zijn als de onderdelen die voor de montage van het betrokken motorvoertuig zijn gebruikt en dat zij volgens de specificaties en productienormen van de fabrikant van het voertuig zijn vervaardigd;
34. "fabrikant" : persoon of instantie die tegenover de goedkeuringsinstantie verantwoordelijk is voor alle aspecten van de goedkeurings- en vergunningsprocedure en die instaat voor de overeenstemming van de productie. Het is niet noodzakelijk dat deze persoon of instantie rechtstreeks betrokken is bij alle fasen van de constructie van het voertuig, het systeem, het onderdeel of de technische eenheid dat/die aan de goedkeuringsprocedure wordt onderworpen;
```

### vehicle-technical-royal-decree-1968 p-a6ade412b8c1204384053e87 (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
35. "vertegenwoordiger van de fabrikant" : elke in de Gemeenschap gevestigde natuurlijke of rechtspersoon die door de fabrikant is aangewezen om hem bij de goedkeuringsinstantie te vertegenwoordigen en namens hem op te treden bij aangelegenheden die onder dit besluit vallen. Wanneer de term "fabrikant" wordt gebruikt, wordt daaronder de fabrikant of zijn vertegenwoordiger verstaan;
36. "virtuele testmethode" : computer-simulatie, daaronder begrepen berekeningen die aantonen dat een voertuig, systeem, onderdeel of technische eenheid aan de technische voorschriften van een regelgeving voldoet. Voor testdoeleinden hoeft bij de virtuele methode geen gebruik te worden gemaakt van fysieke voertuigen, systemen, onderdelen of technische eenheden;
37. "informatiedossier" : het complete dossier met, naargelang het gewenste type goedkeuring, de informatie bedoeld in artikel 7, die door de aanvrager is verstrekt;
38. "informatiepakket" : het informatiedossier met de testrapporten en alle andere documenten die de technische dienst of de goedkeuringsinstantie tijdens de uitoefening van haar functie aan het informatiedossier heeft toegevoegd;
39. "inhoudsopgave bij het informatiepakket" : het document met de inhoudsopgave van het informatiepakket, waarvan alle bladzijden zijn genummerd of van andere tekens zijn voorzien. Dit document geeft een overzicht van de opeenvolgende stappen in het beheer van de typegoedkeuringsprocedure, met name de data van alle herzieningen en bijwerkingen;
40. "voertuig" : elk motorvoertuig of zijn aanhangwagen, volgens de onderstaande definities;
41. "motorvoertuig" : elk gemotoriseerd voertuig dat zich op eigen kracht voortbeweegt, ten minste vier wielen heeft, compleet, voltooid of incompleet is en een door de constructie bepaalde maximumsnelheid van meer dan 25 km/h kan bereiken, met uitzondering van motorvoertuigen van de categorie L bepaald in richtlijn 2002/24/EG en omgezet in het koninklijk besluit van 26 februari 2003 tot wijziging van artikel 1 van het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
42. "hybride motorvoertuig" : een voertuig met ten minste twee verschillende energie-omzetters en twee verschillende energieopslagsystemen (aan boord) ten behoeve van de aandrijving van het voertuig;
43. "hybride elektrisch voertuig" : een hybride voertuig dat ten behoeve van de mechanische aandrijving energie put uit beide van de volgende aan boord opgeslagen energiebronnen/krachtbronnen :
- een verbruiksbrandstof;
- een opslagvoorziening voor elektrische energie/kracht (bv. accu, condensator, vliegwiel/generator enz.);
44. "personenwagen" : elk voertuig van de categorie M1 waarvan de passagiersruimte uitsluitend is ontworpen en gebouwd voor het vervoer van personen en dat, bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;
45. "voertuig voor speciale doeleinden" : een voertuig dat bedoeld is voor het verrichten van diensten waarvoor een bijzondere carrosserie-uitvoering en/of uitrusting vereist is. Deze categorie omvat ook de voor rolstoelen toegankelijke voertuigen;
46. "voertuigen voor speciale doeleinden andere dan een kampeerwagen, gepantserd voertuig, ambulance, lijkwagen, voor rolstoelen toegankelijk voertuig" : voertuigen bedoeld voor het verrichten van diensten waarvoor een bijzondere koetswerkuitvoering en/of uitrusting is vereist. De code voor deze voertuigen is SG;
47. "wagen voor dubbel gebruik" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen en zaken dat, bij het gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;
48. "minibus" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen, dat bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend, en dat is voorzien van een koetswerk van hetzelfde type als dat van bestelwagens of autobussen;
49. "autobus" of "autocar" : elk voertuig van de categorie M2 of M3 ontworpen en gebouwd voor het vervoer van zittende passagiers of zittende en staande passagiers;
50. "gelede autobus of autocar" : elke autobus of autocar bestaande uit twee of meer stijve delen met een scharnierende verbinding. Een verbinding tussen de passagiersruimten van de onderscheiden delen biedt de passagiers vrije doorgang; de stijve delen zijn permanent verbonden, zodat zij slechts kunnen worden gescheiden door een ingreep met behulp van faciliteiten die normaliter alleen in een werkplaats aanwezig zijn;
51. "dubbeldeksbus of - autocar" : elke autobus of autocar waarvan de passagiersruimten zich ten minste in één deel boven elkaar bevinden en waarvan de bovenruimte geen plaats biedt aan staande passagiers;
52. "trolleybus" : elke met een elektrische motor uitgeruste autobus die de nodige voortbewegingsenergie via een bovenleiding opneemt. Het uitrusten van een trolleybus met een hulpmotor die toelaat de opname van elektrische energie te onderbreken zonder het voortbewegen van het voertuig daarbij te moeten onderbreken, wijzigt de aard van het voertuig niet;
```

### vehicle-technical-royal-decree-1968 p-3e69f4d66255c71a3b05e1fd (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec; excerpt; retrieve the complete passage with source.passages)

```text
53. "met bezoldigd vervoer van personen gelijkgesteld gratis vervoer" : de vervoerdiensten voorzien bij artikel 2, tweede lid, 1° en 2°, van de besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en bij artikel 1 van de wet van 26 april 1962 betreffende het gemeenschappelijk vervoer van de leerlingen van de onderwijsinrichtingen;
54. "bestelwagen" : een vrachtwagen met een in het koetswerk geïntegreerde cabine;
55. "vrachtwagen" : elk motorvoertuig van de categorie N1, N2 of N3 dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het vervoer van goederen.
Hij kan ook een aanhangwagen trekken;
56. "trekker" : elk motorvoertuig van de categorie N1, N2 of N3 dat uitsluitend of hoofdzakelijk is ontworpen of gebouwd voor het trekken van opleggers of aanhangwagens;
57. "aanhangwagentrekkend voertuig" ("aanhangwagentrekker") : elk trekkend voertuig dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het trekken van aanhangwagens anders dan opleggers. Een dergelijk voertuig kan zijn uitgerust met een laadplatform;
58. "opleggertrekkend voertuig" ("opleggertrekker") : elk trekkend voertuig dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het trekken van opleggers;
59. "landbouw- of bosbouwtrekker" : elk motorvoertuig op wielen of rupsbanden, met ten minste twee assen en een door de constructie bepaalde maximumsnelheid van niet minder dan 6 km/h, dat voornamelijk voor tractiedoeleinden is bestemd en in het bijzonder is ontworpen voor het trekken, duwen, dragen of in beweging brengen van bepaalde verwisselbare uitrustingsstukken die voor gebruik in de land- of bosbouw zijn bestemd, of voor het trekken van aanhangwagens voor de land- of bosbouw. Hij kan zijn ingericht om een lading te vervoeren voor landbouw- of bosbouwdoeleinden en/of kan met zitplaatsen voor meerijders worden uitgerust;
60. "aanhangwagen voor de land- of bosbouw" : elk voertuig dat is bestemd voor het vervoeren van ladingen en is ontworpen om door een landbouw- of bosbouwtrekker te worden getrokken. Aanhangwagens waarvan een gedeelte van de lading door het trekkende voertuig wordt gedragen, vallen onder deze categorie. Elk voertuig dat aan een trekker is gekoppeld en van een vast gemonteerd werktuig is voorzien, wordt gelijkgesteld met een aanhangwagen voor de land- of bosbouw indien de verhouding tussen de totale technisch toelaatbare massa en de lege massa van dit voertuig ten minste 3,0 bedraagt en het voertuig niet is ontworpen om materiaal te bewerken;
61. "verwisselbare getrokken landbouw- of bosbouwmachine" : elke in de landbouw of bosbouw gebruikte inrichting die is ontworpen om door een trekker te worden getrokken en die de trekker een andere of extra functie geeft. Zij kan bovendien een laadplatform omvatten dat is ontworpen en gebouwd om de voor de uitvoering van de werkzaamheden noodzakelijke gereed-schappen en hulpstukken te dragen en om het tijdens het werk geproduceerde of benodigde materiaal tijdelijk op te slaan. Elk landbouw- of bosbouwvoertuig dat bestemd is om door een trekker te worden getrokken en van een vast gemonteerd werktuig is voorzien of voor de bewerking van materiaal is ontworpen, wordt gelijkgesteld met een verwisselbare getrokken machine, indien de verhouding tussen de totale technisch toelaatbare massa en de lege massa van dit voertuig kleiner is dan 3,0;
[4 61bis. "gedragen machine voor land- of bosbouwdoeleinden" : iedere in de landbouw of bosbouw gebruikte inrichting die niet tot de categorie R of de categorie S behoort, die ontworpen is om volledig door een landbouw- of bosbouwtrekker te worden gedragen, en die deze landbouw- of bosbouwtrekker een andere of extra functie geeft. De gedragen machine voor land- of bosbouwdoeleinden kan aan de voorzijde, de achterzijde of op een tussenpunt van de landbouw- of bosbouwtrekker los worden gemonteerd. Onder "inrichting bestemd om in zijn geheel door een landbouw- of bosbouwtrekker te worden gedragen" dient te worden begrepen : een inrichting die niet beschikt over een verticale scharnieras ten opzichte van de landbouw- of bosbouwtrekker, wanneer deze trekker op de openbare weg wordt gebruikt.]4
62. "landbouwmotor" : elk landbouw-motorvoertuig voor verschillend gebruik dat slechts één as bezit en door middel van armen wordt bestuurd door een bestuurder die normaal te voet is; sommige landbouwmotors kunnen worden uitgerust met een aanhangwagen of een getrokken landbouwwerktuig voorzien van een zitplaats;
63. "niet voor de weg bestemde mobiele machine" : elk mobiel werktuig, vervoerbare industriële uitrusting of voertuig met of zonder koetswerk, niet bestemd voor personen- of goederenvervoer over de weg, waarin een inwendige verbrandingsmotor is gemonteerd, met uitzondering van de motorvoertuigen van de categorieën L en T;
64. "voertuigen speciaal ontworpen voor het vervoer van goederen bij een geregelde temperatuur" : voertuigen van de categorieën N en O uitgerust met "geïsoleerde", "niet-mechanisch gekoelde", "mechanisch gekoelde", "cryogeen gekoelde" of "verwarmde" vervoermiddelen;
65. "speciale vervoermiddelen voor het internationale vervoer van aan bederf onderhevige levensmiddelen (ATP)" : "geïsoleerde", "niet-mechanisch gekoelde", "mechanisch gekoelde" of verwarmde vervoermiddelen die aan de bepalingen en normen van de Overeenkomst van Genève van 1 september 1970 voldoen. Deze overeenkomst is omgezet door de wet van 11 juli 1979. Deze vervoermiddelen behoren tot de categorieën N en O;
66. "voertuigen en containers op voertuigen speciaal ontworpen voor het vervoer van dieren" : vervoermiddelen ontworpen, gebouwd, onderhouden en gebruikt om ervoor te zorgen dat de dieren geen letsel oplopen of onnodig lijden en om hun veiligheid te waarborgen. Deze vervoermiddelen moeten aan de technische voorschriften van Verordening (EG) nr. 1/2005 voldoen;
67. "voertuigen bestemd voor het vervoer van gevaarlijke goederen over de weg (ADR)" : voertuigen van de cat
[... 646 more characters]
```

### vehicle-technical-royal-decree-1968 p-14ca8b0b82b6a0e62a8c8d0c (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
De controle van de massa's en de belastingen per as van motorvoertuigen van de categorie M1 en van kampeerwagens (categorie M) wordt uitgevoerd conform bijlage II, aanhangsel bij richtlijn 95/48/EG van de Commissie van 20 september 1995 houdende aanpassing aan de technische vooruitgang van richtlijn 92/21/EEG van de Raad betreffende massa's en afmetingen van motorvoertuigen van categorie M1.
114. "laadvermogen" : het verschil tussen de technisch toelaatbare maximummassa in beladen toestand en de massa in rijklare toestand, voor zover dat de maximummassa op de grond onder elk van de assen niet hoger is dan de door de fabrikant voorziene waarde en dat de door de fabrikant voorziene minimummassa op de grond onder de vooras wordt bereikt.
Het maximumlaadvermogen kan om technische (berekening van de massaverdeling, te hoog zwaartepunt) en fysieke (ladingzekering) redenen worden beperkt.
115. "massa van de additionele belasting bij voertuigen van de categorie M1" : het verschil tussen de technisch toelaatbare massa in beladen toestand en de massa in rijklare toestand verhoogd met de massa van 75 kg vermenigvuldigd met het aantal passagierszitplaatsen (inclusief klapstoeltjes).
De massa van de additionele belasting kan de massa van de optionele uitrusting omvatten bijvoorbeeld open dak, airconditioning, koppelinrichting;
Code : e-DIV : S.1 (het aantal zitplaatsen, die van de bestuurder meegerekend)
S.2 (desgevallend, het aantal staanplaatsen).
116. "datum van eerste inverkeerstelling" :het ogenblik waarop het voertuig in nieuwe staat voor de eerste maal wordt gebruikt;
117. "datum van eerste inverkeerstelling in België" :het ogenblik waarop het voertuig voor de eerste maal in België wordt gebruikt, hetzij als voertuig in nieuwe staat, hetzij als ingevoerd voertuig in gebruikte staat;
118. "datum van opnieuw in het verkeer stellen in België" :het ogenblik waarop het voertuig opnieuw in het verkeer wordt gesteld in België na verandering van titularis of op het ogenblik waarop het voertuig, dat in België slechts tijdelijk was ingeschreven, opnieuw in het verkeer wordt gesteld onder een Belgische nummerplaat.]2
[3 119° " commercieel gebruik " : elk gebruik dat bedoeld is voor of gericht is op zakelijk of persoonlijk financieel gewin;
120° " professioneel gebruik " : elk gebruik ten behoeve van de beroepsuitoefening of de bedrijfsvoering;
121° " woon-werkverkeer " : de verplaatsing van en naar de plaats van tewerkstelling;
122° " woon-schoolverkeer " : de verplaatsing van en naar een onderwijsinstelling door studerenden;]3
[7 124° gebreken: de technische defecten of andere vormen van niet-naleving die tijdens een technische controle worden vastgesteld;
125° kleine gebreken: de gebreken die geen belangrijke gevolgen hebben voor de veiligheid van het voertuig of geen gevolgen hebben voor het milieu, en andere kleine vormen van niet-naleving;
126° grote gebreken: de gebreken die de veiligheid van het voertuig in gevaar brengen of gevolgen hebben voor het milieu, of andere weggebruikers in gevaar brengen en andere belangrijke gevallen van niet-naleving;
127° gevaarlijke gebreken: de gebreken die een direct en onmiddellijk gevaar voor de verkeersveiligheid vormen of gevolgen hebben voor het milieu;]7
[9 128° algemene verordening gegevensbescherming: verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming).]9
[5 De RD methode is een methode ontwikkeld voor de evaluatie van de remdoelmatigheid bij MTM op een leeg voertuig. In de grafiek remkracht in functie van remcilinderdruk wordt voor elke as en het voertuig de minimumcriteria, die overeenkomen met de vereiste remdoelmatigheid voor dat specifiek voertuig met zijn specifieke maximale massa's en MTM, opgesteld waaraan het opgemeten voertuig minimaal dient te voldoen.]5
```

### vehicle-technical-royal-decree-1968 p-e13cf0daeea7f09742138475 (cited by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
§ 3. Verhoudingen tussen de internationale en de nationale voertuigcategorieën :
1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;
2. categorie M2 omvat de autobussen en autocars met een maximale massa kleiner of gelijk aan 5 000 kg;
3. categorie M3 omvat de autobussen en autocars met een maximale massa boven 5 000 kg;
4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;
5. categorie N2 omvat de vrachtwagens en de trekkers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 12 000 kg;
6. categorie N3 omvat de vrachtwagens en de trekkers met een maximale massa boven 12 000 kg;
7. categorie 01 omvat de aanhangers met een maximale massa beneden of gelijk aan 750 kg;
8. categorie 02 omvat de aanhangwagens en opleggers met een maximale massa boven 750 kg maar kleiner of gelijk aan 3 500 kg;
9. categorie 03 omvat de aanhangwagens en opleggers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 10 000 kg.
10. categorie 04 omvat de aanhangwagens en opleggers met een maximale massa boven 10 000 kg.
----------
(1)<KB 2009-04-14/22, art. 2, 040; Inwerkingtreding : 08-05-2009>
(2)<KB 2009-04-14/25, art. 2, 041; Inwerkingtreding : 29-04-2009 of later, volgens categorieën>
(3)<KB 2013-06-17/03, art. 1, 055; Inwerkingtreding : 01-07-2013>
(4)<KB 2013-07-10/38, art. 1, 056; Inwerkingtreding : 01-09-2013>
(5)<KB 2013-10-18/24, art. 1, 059; Inwerkingtreding : 05-12-2013>
(6)<BVR 2015-07-10/11, art. 1, 067; Inwerkingtreding : 04-09-2015>
(7)<BVR 2018-04-27/14, art. 2, 081; Inwerkingtreding : 20-05-2018>
(8)<BVR 2021-07-16/30, art. 2, 089; Inwerkingtreding : 18-09-2021>
```

### vehicle-technical-royal-decree-1968 p-b0f7b856825fd57740613fc3 (context by lk-1761ec88-5fae-4839-a30b-a4c8fb167fec)

```text
(9)<BVR 2022-07-15/36, art. 1, 097; Inwerkingtreding : 01-11-2022>
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-9117f6a10a717232d14646b3 (context by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
Bijlage 5.17.1.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-d7bb7622496979dfc4c63119 (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
§1. Voor de toepasselijke scheidingsafstand wordt rekening gehouden met alle onderstaande tabellen van scheidingsafstanden. De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in de tabellen.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-691f6a9b1154ac250f77b9fa (context by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
§2. Alle aangeduide scheidingsafstanden zijn uitgedrukt in meter.
A. Scheidingsafstanden voor opslagplaatsen voor aerosolen
Afstand | groep 1 | groep 2 | groep 3 | groep 4
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/2* | 5 | 0
opslag brandbare vloeistoffen bovengronds | 5 | 5/2* | 5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 7,5/2* | 7,5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 2 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS03 bovengronds | 7,5 | 0 | 0 | 0
Opslag van gevaarlijke gassen in verplaatsbare recipiënten | 2 | 2 | 2 | 2
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/2* | 7,5 | 2
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-ed5043d2ae17b4de0d109a53 (context by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
C. Scheidingsafstanden voor opslagplaatsen voor vaste, ongekoelde gasreservoirs, andere dan voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan
Afstand | groep 1 | groep 2 | groep 3 | groep 4
groep 1 | - | 0 | 1) 5 | 0
groep 1 | - | 0 | 2) 5 | 0
groep 1 | - | 0 | 3) 7,5 | 0
groep 2 | 0 | - | 0 | 0
groep 3 | 1) 5 | 0 | - | 0
groep 3 | 2) 5 | 0 | - | 0
groep 3 | 3) 7,5 | 0 | - | 0
groep 4 | 0 | 0 | 0 | -
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 2 | 5 | 2
opslag brandbare vloeistoffen bovengronds | 5 | 2 | 5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 2 | 7,5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02ondergronds | 2 | 0 | 0 | 0
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-5d69ebd45935f092cf6ad895 (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 2 | 7,5 | 2
tank vloeibare waterstof | 2) 7,5 | 2 | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 2 | 7,5 | 2
· de minimumafstand, vermeld in punt 1), geldt voor opslagcapaciteiten tot maximum 3000 l;
· de minimumafstand, vermeld in punt 2), geldt voor opslagcapaciteiten van meer dan 3000 l tot en met 10.000 l;
· de minimumafstand, vermeld in punt 3), geldt voor opslagcapaciteiten van meer dan 10.000 l.
De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipiënten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipiënten.
D. Scheidingsafstanden voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen
1. Werkwijze ter bepaling van de onderlinge scheidingsafstanden voor de opslag van gevaarlijke vloeistoffen en vaste stoffen
De gevarenpictogrammen waardoor gevaarlijke producten gekenmerkt worden, vormen de basis voor de identificatie van de scheidingsafstanden. Voor de bepaling van de scheidingsafstanden wordt onderstaand schema toegepast wat impliciet een voorrangsbepaling volgens de gevaren­picto­grammen van de gevaarlijke vloeistoffen en vaste stoffen inhoudt. Hierbij is in elk geval met het volgende rekening te houden:
De opslag van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 moet gescheiden worden van andere gevaarlijke producten. Deze scheiding betekent een afzonderlijk lokaal tenzij op basis van een code van goede praktijk voor vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 andere situaties kunnen toegelaten worden. Een code van goede praktijk zal ook gevolgd worden voor de scheidingsafstanden tussen verschillende types van ontplofbare producten.
Niet weerhouden was vroeger n=ook niet expliciet opgenomen!De opslag van gassen (zoals typisch flessen ; aerosolen worden hiermee niet bedoeld) wordt gescheiden gehouden van de opslag van gevaarlijke vaste stoffen en vloeistoffen. Voor de scheiding van gassen ten opzichte van ontvlambare vloeistoffen en vaste stoffen wordt verwezen naar de betrokken scheidingsafstanden voor gassen.
De opslag van oxiderende vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS03 wordt gescheiden gehouden van alle brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02 met een minimum scheidingsafstand van 5 m. Indien in de opslagplaats zowel oxiderende vloeistoffen en vaste stoffen als brandgevaarlijke vloeistoffen en vaste stoffen aanwezig zijn, wordt de scheidingsafstand groter naarmate de opslagcapaciteit van de opslagplaats groter is, en wel als volgt:
· 10 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in klasse 2
· 15 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in klasse 1
· 20 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in rubriek 17.2.2.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-89118c2d3f09955af212ff02 (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
Indien de klasse-indeling per opslagplaats verschilt voor beide categorieën van producten, wordt de strengste voorwaarde nageleefd.
Indien er geen scheidingsafstand is voorgeschreven of indien de scheidingsafstand gelijk is aan 0 m, mogen de betrokken gevaarlijke producten samen gestapeld worden.
Algemeen geldt dat bij twijfel de te hanteren scheidingsafstand de grootste is van de afstanden die uit deze bijlage volgen.
Schema ter bepaling van de onderlinge scheidingsafstanden voor de opslag van gevaarlijke vloeistoffen en vaste stoffen
(schema: niet opgenomen)
2. Overige scheidingsafstanden
De opslag van gevaarlijke producten voldoet tevens aan de scheidingsafstanden (uitgedrukt in meter) in onderstaande tabel:
Afstandentabel voor opslag van gevaarlijke vloeistoffen/vaste stoffen*
Gevaarlijk product gekenmerkt door gevarenpictogram** | GHS06 | GHS09 | GHS05 | GHS07 | GHS01 | GHS03 | GHS02 | GHS08
Tank vloeibare inerte gassen (bv. N2, Ar, ...) | 1 | 1 | 1 | 1 | 1 | 1 | 5 / 3 | 1
Tank vloeibare zuurstof | 5 / 3 | 3 | 3 | 3 | 7,5 / 5 | 1 / 0 | 5 | 5 / 3
Opslag van meer dan 3.000 l H2 in een batterij | 5 | 3 | 2 / 1 | 1 | 7,5 / 5 | 7,5 / 5 | 5 | 5
Limieten eigendom | 5 / 3 | 3 / 2 | 2 | 1 | 7,5 / 5 | 7,5 / 2 | 5 | 5 / 3
* Als er geen onderscheid is tussen de scheidingsafstanden voor vloeistoffen en vaste stoffen wordt één afstand gegeven. Als voor vloeistoffen en vaste stoffen verschillende scheidingsafstanden gelden dan worden deze beide afstanden gegeven gescheiden door een schuine streep (scheidingsafstand vloeistoffen/scheidingsafstand vaste stoffen).
** Voor gevaarlijke producten gekenmerkt door meerdere gevarenpictogrammen is de te hanteren scheidingsafstand de grootste van de afstanden die uit deze tabel volgen.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-6f72d359089d3cf56e9ec0cc (context by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
ART. 5.17.4.1.6. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-014c2f795b109e0e7507ffa1 (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
§1. Ten opzichte van bovengrondse compartimenten voor producten gekenmerkt door een of meerdere gevarenpictogrammen worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.17.1.
```

### flemish-vlarem-ii-1995 p-197aefc9cb343bca65084472 (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
§2. De afstanden, vermeld in paragraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand die horizontaal omheen dit scherm wordt gemeten tussen het beschouwde compartiment en de elementen, vermeld in bijlage 5.17.1, minstens gelijk is aan de minimale scheidingsafstanden, vermeld in paragraaf 1.
Het veiligheidsscherm is ofwel van metselwerk met een dikte van ten minste 18 cm, ofwel van beton met een dikte van ten minste 10 cm, ofwel van enig ander materiaal met een zodanige dikte dat een equivalente brandweerstandscoëfficiënt verkregen wordt. Het scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de opgeslagen recipiënten of houders met minimaal 0,5 m overschrijden.
```

### flemish-vlarem-ii-1995 p-12f9ee81d16646acd937415a (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
§3. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden tussen gevaarlijke producten onderling:
1° ofwel door toepassing van een code van goede praktijk aangaande scheidingsafstanden tussen gevaarlijke producten;
2° ofwel steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-vlarem-ii-1995 p-648af40d7f95eb3afd58f2c3 (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de scheidingsafstanden niet van toepassing op :
1° de vloeistoffen en vaste stoffen opgeslagen in laboratoria;
2° de vloeistoffen en vaste stoffen waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in klasse 3 van de overeenkomstige indelingsrubriek bepaald aan de hand van het gevarenpictogram dat voor de scheidingsafstand determinerend is;
3° de opslagplaatsen vermeld in rubriek 17.4.
```

### flemish-vlarem-ii-annex-5-17-1-clp-decree-2014-05-16-gazette p-fe9b4e6ef3fb6e265cdaa891 (cited by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE 75321
75322 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE
BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE 75323
75324 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE
BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE 75325
75326 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE
BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE 75327
75328 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE
BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE 75329
75330 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE
```

### flemish-vlarem-ii-1995 p-f5b7b6cf6e9d373ed70a5f8e (context by lk-b6173ff4-186b-4592-96d9-35ee09030624)

```text
ART. 5.17.4.1.12. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, worden vaste stoffen, die gevaarlijk zijn omwille van de concentratie aan uitloogbare stoffen van bijlage 2B of van de CLP-verordening, opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem voor het mogelijk verontreinigd hemelwater.
Giftige vaste stoffen gekenmerkt door gevarenpictogram GHS06, voor zelfverhitting vatbare stoffen en mengsels van gevarencategorie 1 en 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van gevarencategorie 1, 2 en 3, en ontploffingsgevaarlijke vaste stoffen gekenmerkt door gevarenpictogram GHS01 worden opgeslagen in een lokaal of onder een afdak op een ondoordringbare vloer.
In ieder geval worden de nodige maatregelen getroffen om te beletten dat het product in de openbare riolering, een grondwaterlaag of een oppervlaktewater terecht komt.
```

### foreign-workers-act-1999 p-086ec861b24246a8bd8064a6 (context by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2, lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
2&#1040; de identiteit en het adres van de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in 1&#1040; heeft tewerkgesteld;
3&#1040; de plaats waar de illegaal verblijvende onderdanen van derde landen de prestaties bedoeld in 1&#1040; hebben geleverd;
4&#1040; de identiteit en het adres van de bestemmeling van de kennisgeving.
Een afschrift van deze kennisgeving wordt door de sociaal inspecteurs overgezonden aan de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in het derde lid, 1&#1040;, heeft tewerkgesteld.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 102, 015; Inwerkingtreding : 01-07-2023>
Art. 12/3_VLAAMS_GEWEST. [1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als ze [3 ...]3 :
1� een buitenlandse onderdaan Belgi� hebben laten binnenkomen om er te worden tewerkgesteld, of daaraan hebben bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van een buitenlandse onderdaan voor wie de werkgever na zijn aankomst in Belgi� een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2� een buitenlandse onderdaan hebben beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
3� van een buitenlandse onderdaan een vergoeding in welke vorm ook hebben [3 gevraagd]3 of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
4� [5 zijn opgetreden tussen de volgende personen en autoriteiten en er daden zijn gesteld die die personen of autoriteiten op een dwaalspoor kunnen brengen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of met de controle en het toezicht op deze wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de autoriteiten, vermeld in punt b)]5.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 30, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 10, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (cited by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2, lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2, lk-6bccbf7d-2890-4358-8016-26daeeaeece4; excerpt; retrieve the complete passage with source.passages)

```text
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden de volgende personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen :
1� de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2� de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aanne
[... 2202 characters after]
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (cited by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2, lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden.]4
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999 p-5a3b1dfa4c688a1d5462a504 (context by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2, lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
Art. 12/5_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van ��n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van ��n maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-5f544342d50d21fece20ff34 (context by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Artikel 1. Dit decreet regelt een gemeenschaps- en gewestaangelegenheid.
HOOFDSTUK 2. - Wijzigingen van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-b09067feb4c0bcbacd3f64e0 (cited by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Art. 2. In artikel 12/4, § 1, tweede lid, 2°, van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025, worden de volgende wijzigingen aangebracht:
1° tussen het woord "risicosectoren" en de zinsnede ", passen" worden de woorden "of -activiteiten" ingevoegd;
2° de zin "De Vlaamse Regering bepaalt de risicosectoren na het advies van de SERV." wordt vervangen door de zinnen "De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.".
HOOFDSTUK 3. - Wijziging van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-9fc7e09db768841fb7e6fe44 (context by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Art. 3. In artikel 10quinquies, eerste lid, van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, ingevoegd bij het decreet van 27 oktober 2023, wordt punt 10° vervangen door wat volgt:
"10° de werkgever, zijn lasthebbers of de aangestelden die de gebruiker vertegenwoordigen voor de toepassing van artikel 3, § 2, eerste lid, van het koninklijk besluit van 12 december 2001 betreffende de dienstencheques, of die de gebruiker of werknemer onrechtmatig vertegenwoordigen bij de validatie van geleverde prestaties;".
HOOFDSTUK 4. - Wijzigingen van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004
```

### flemish-foreign-workers-amendment-2025-10-24 p-93b5afb094bb53ead2422728 (cited by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 12/4, §1, tweede lid, 2°, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025, vierde lid, ingevoegd bij het decreet van 23 december 2016 en vervangen bij het decreet van 27 oktober 2023, en zesde lid, ingevoegd bij het decreet van 27 oktober 2023 en gewijzigd bij het decreet van 27 juni 2025;
- het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 5, 15°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 8 juli 2025.
- De SERV heeft advies gegeven op 24 juli 2025 en 28 juli 2025.
- De Raad van State heeft advies nr. 78.161/16 gegeven op 1 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004 en het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren voorziet in een optimalisering van de bepalingen over ketenaansprakelijkheid, om constructies die als doel hebben de verantwoordelijkheid bij illegale tewerkstelling van buitenlandse werknemers te ontlopen, tegen te gaan. Met het voormelde decreet is een zorgvuldigheidsplicht ingevoerd, waarbij een onderneming een aantal documenten moet laten aanbrengen door zijn rechtstreekse (onder)aannemer. Met het decreet van 27 juni 2025 tot wijziging van artikel 12/3 en 12/4 van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers en artikel 13/6 van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004 is bepaald om het toepassingsgebied van die zorgvuldigheidsplicht initieel te beperken tot de risicosectoren, en ook uit te breiden naar de professionele opdrachtgever.
Met dit besluit worden de bepalingen in het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers daarmee in overeenstemming gebracht en worden de risicosectoren bepaald. Daarnaast worden er wijzigingen aangebracht over de bepalingen over de wijze waarop de gegevens moeten worden aangebracht en wordt bepaald hoe de melding aan inspectie moet gebeuren.
- Op verzoek van de sectorfederatie worden er ook een aantal bepalingen toegevoegd aan de gedragscode uitzendactiviteiten, die is opgenomen als bijlage 4 in het besluit van de Vlaamse Regering van 10 december 2010 tot uitvoering van het decreet betreffende de private arbeidsbemiddeling. De sectorfederatie had in het verleden haar eigen gedragscode, maar deze is momenteel niet meer geldig. In de plaats van opnieuw de gelijkwaardigheid aan te vragen voor een eigen gedragscode, wordt de vraag gesteld om enkele bepalingen toe te voegen aan de algemene gedragscode, opgenomen in voormeld besluit. Na de goedkeuring van voorliggend ontwerp van besluit dat deze gedragscode wijzigt, zal de sectorfederatie dan ook met de algemene gedragscode werken.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2025-10-24 p-51bf827e066fae7a8796759e (context by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
In bijlage 4 van het besluit van de Vlaamse Regering van 10 december 2010 tot uitvoering van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij het besluit van de Vlaamse Regering van 25 januari 2019, worden de volgende wijzigingen aangebracht:
1° in punt 14° worden de woorden “moet daarbij gesloten worden” opgeheven;
2° in punt 15° worden de woorden “dient daarvan vooraf op de hoogte gebracht” vervangen door de woorden “wordt de uitzendkracht daarvan vooraf op de hoogte gebracht”;
3° punt 17° wordt vervangen door wat volgt:
“17° Als het uitzendbureau ook andere vormen van arbeidsbemiddelingsactiviteiten uitoefent, is het voor uitzendkrachten, kandidaat-uitzendkrachten en werkgevers duidelijk welke activiteit wordt aangeboden. Dat impliceert dat juiste, tijdige en volledige informatie verstrekt wordt over welke activiteit, namelijk arbeidsbemiddeling of terbeschikkingstelling, aangeboden wordt.”;
4° er worden een punt 22° tot en met 26° toegevoegd, die luiden als volgt:
“22° Het bureau verbindt zich ertoe alle personeelsleden een degelijke vorming over de toepasselijke regelgeving aan te bieden en geregeld te controleren of ze op de hoogte zijn van de verplichtingen die uit de reglementering voortvloeien.
23° Het bureau beoogt een dienstverlening van hoogstaande kwaliteit ten aanzien van de gebruiker en brengt de belangen van de personeelsleden van de gebruiker niet in het gedrang.
24° Het bureau selecteert zijn uitzendkrachten rekening houdend met hun vorming, beroepsbekwaamheid, beroepsverleden, eventuele referenties in overeenstemming met de geldende regelgeving, en attitude, zodat hun profiel aansluit bij de behoefte en bedrijfscultuur van de gebruiker.
25° Het bureau waakt erover dat al zijn personeelsleden op geen enkele manier misbruik maken van vertrouwelijke informatie waarvan ze kennis krijgen als gevolg van de relatie tussen het bureau en de gebruiker.
26° Het bureau gedraagt zich loyaal, open en respectvol ten aanzien van andere bureaus en concurreert op een eerlijke manier. Het bureau onthoudt er zich van om de reputatie van andere bureaus aan te tasten en om foutieve informatie te verstrekken over die andere bureaus ten aanzien van de gebruiker. Het bureau leeft hierbij de regels uit hoofdstuk 2 van Titel 4 van Boek IV van het Wetboek van economisch recht na.".
```

### flemish-foreign-workers-amendment-2025-10-24 p-df35b6ce57769d8b2c0785d8 (context by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Aan hoofdstuk 11/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt een artikel 79/3 toegevoegd, dat luidt als volgt:
“Art. 79/3. Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:
1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° de activiteiten, vermeld in artikel 30ter van de voormelde wet, met uitzondering van de activiteiten, vermeld in artikel 1 van het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot vaststelling van het aantal leden ervan;
3° de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022;
4° de diensten van de pakketbezorgers, vermeld in artikel 2, 34°, van de wet van 26 januari 2018 betreffende de postdiensten.
Het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1, eerste lid, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie, evalueert de lijst van sectoren en activiteiten, vermeld in het eerste lid, uiterlijk om de twee jaar.”.
```

### flemish-foreign-workers-amendment-2025-10-24 p-24e2c76e5a7c6a910761d0bf (cited by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-10-24 p-61192a52ebb98aa7acc054ab (context by lk-26eaf349-5ed5-4df7-9913-a49021a30ab2)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-chain-liability-page p-37f8b49758cc49080abc85b9 (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
Wat is ketenaansprakelijkheid?
Ketenaansprakelijkheid betekent dat elke schakel in de aannemingsketen aansprakelijk kan zijn wanneer illegaal verblijvende derdelanders als werknemer of zelfstandige worden tewerkgesteld. Dat geldt zowel voor de opdrachtgever (open definitie) , de hoofdaannemer (open definitie) als de intermediaire aannemer (open definitie) .
Bekijk een schematisch voorbeeld van een mogelijke keten om na te gaan welke rol u opneemt.
Deze wetgeving is van toepassing op elke binnen- of buitenlandse onderneming die (on)rechtstreeks betrokken is bij activiteiten die worden verricht in het Vlaamse Gewest (open definitie) . Het maakt met andere woorden niet uit of u een beroep doet op een Belgische of buitenlandse (onder)aannemer; zodra deze activiteiten uitvoert in het Vlaamse Gewest, geldt de wetgeving.
Bent u geen professionele opdrachtgever, maar een opdrachtgever-natuurlijke persoon? Dan kan u enkel aansprakelijk worden gesteld als de inspectiediensten kunnen aantonen dat u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders. Verder hoeft u geen rekening te houden met de informatie op deze pagina.
```

### flemish-chain-liability-page p-9bcaf61a978761fee51a94d9 (cited by lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
Voorwaarden
Naargelang u een rechtstreekse of onrechtstreekse relatie hebt met uw (onder)aannemer (open definitie) , gelden er andere voorwaarden om aansprakelijk te kunnen worden gesteld. Weet dat u, ongeacht uw rol in de keten of uw (on)rechtstreekse relatie met uw (onder)aannemer, sowieso aansprakelijk bent als de inspectiediensten kunnen aantonen dat u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders.
U hebt een onrechtstreekse relatie met de (onder)aannemer
U bent als opdrachtgever, hoofdaannemer of intermediaire aannemer enkel aansprakelijk als u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders door uw onrechtstreekse (onder)aannemer. De inspectiediensten moeten dit aantonen.
U hebt een rechtstreekse relatie met uw (onder)aannemer
U bent als opdrachtgever, hoofdaannemer of intermediaire aannemer mogelijk aansprakelijk wanneer uw rechtstreekse (onder)aannemer illegaal verblijvende derdelanders tewerkstelt. Er zijn twee mogelijke situaties:
```

### flemish-chain-liability-page p-2f76486c71fe7b3b3a3dc66e (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
Uw rechtstreekse (onder)aannemer behoort tot een van de risicosectoren
Die risicosectoren zijn:
De bouwsector (werken in onroerende staat, levering van stortklaar beton);
De schoonmaaksector;
De vleessector (slachten, snijden, vleesbereiding);
Pakketbezorgers in opdracht van postdiensten (open definitie) .
Voldoe aan twee voorwaarden om aansprakelijkheid uit te sluiten:
In het bezit zijn van een schriftelijke verklaring waarin uw rechtstreekse (onder)aannemer bevestigt dat deze geen illegaal verblijvende derdelanders als werknemer of zelfstandige tewerkstelt of zal tewerkstellen;
Voldoen aan de zorgvuldigheidsplicht.
```

### foreign-workers-act-1999 p-7ad104335a4eec8aea4ed0c3 (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a, lk-ab43e406-813f-435f-b551-730099501a93)

```text
Art. 15.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47�, 003; Inwerkingtreding : 01-07-2011>
Art. 15_WAALS_GEWEST. [1 In overeenstemming met artikel 17, � 2, van richtlijn 2014/36/EU van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, dient de werkgever, indien de vergunning met het oog op seizoenarbeid is ingetrokken overeenkomstig voor de betaling van een vergoeding te zorgen aan de seizoenarbeider volgens de bepalingen vastgesteld door de Regering. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken.]1
----------
(1)<DWG 2019-02-28/25, art. 116, 013; Inwerkingtreding : 01-07-2019>
Art. 15_VLAAMS_GEWEST.[1 De werkgever is burgerrechtelijk aansprakelijk voor de betaling van de geldboetes waartoe zijn lasthebbers of aangestelden zijn veroordeeld.]1
----------
(1)<DVR 2016-12-23/67, art. 36, 009; Inwerkingtreding : 01-01-2017>
```

### foreign-workers-act-1999 p-5f6cd773b23bae6b9ca9835e (cited by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a, lk-ab43e406-813f-435f-b551-730099501a93)

```text
Art. 16.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47�, 003; Inwerkingtreding : 01-07-2011>
Art. 16_VLAAMS_GEWEST.[1 Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet.]1
----------
(1)<DVR 2023-10-27/21, art. 14, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999 p-599c6db4cbefc28d16480e9c (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a, lk-ab43e406-813f-435f-b551-730099501a93)

```text
Art. 17.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47�, 003; Inwerkingtreding : 01-07-2011>
Art. 17_VLAAMS_GEWEST.[1 De rechtsvorderingen die ontstaan uit de toepassing van deze wet en de uitvoeringsbesluiten ervan, verjaren na verloop van vijf jaar na het feit waaruit de vordering is ontstaan.]1
----------
(1)<DVR 2016-12-23/67, art. 38, 009; Inwerkingtreding : 01-01-2017>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4, lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-6bccbf7d-2890-4358-8016-26daeeaeece4)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### foreign-workers-act-1999 p-b73071527318f5e476287704 (context by lk-7549aa6e-797a-4b00-8a50-637f785a7e1e)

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
Justel databank
Dossiernummer : 1999043045
Naar boven
Naar boven
```

### foreign-workers-act-1999 p-1ebd6ae9f0cab141cfb0f6ce (cited by lk-7549aa6e-797a-4b00-8a50-637f785a7e1e)

```text
Titel
1999012338
30 APRIL 1999. - Wet betreffende de tewerkstelling van buitenlandse werknemers. (NOTA: Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024> ) (NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, � 1 en � 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 09-07-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 21 mei 1999
Nummer: 1999012338
bladzijde: 17800
Dossiernummer: 1999-04-30/45
Inwerkingtreding : 1 juli 1999 (ART. A22)
Deze tekst wijzigt de volgende tekst:
1967072003
24 gearchiveerde versies
89 uitvoeringbesluiten
```

### foreign-workers-act-1999 p-cede6f62eac9388bf56ddfdf (context by lk-7549aa6e-797a-4b00-8a50-637f785a7e1e)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepaling.
```

### foreign-workers-act-1999 p-66ac7d49da23267eabb7c862 (context by lk-7549aa6e-797a-4b00-8a50-637f785a7e1e)

```text
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
� 3. Wordt bestraft hetzij met een strafrechtelijke geldboete van 100 tot 1.000 euro, hetzij met een administratieve geldboete van 50 tot 500 euro, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen:
1� een buitenlandse onderdaan arbeid heeft doen of laten verrichten ofwel :
a) zonder een arbeidsvergunning te hebben verkregen van de bevoegde overheid en/of die niet over een arbeidskaart beschikt;
b) zonder de grenzen van deze arbeidsvergunning en/of arbeidskaart te respecteren;
c) voor een duur welke de duur van de arbeidsvergunning en van de arbeidskaart overschrijdt;
d) na de intrekking van de arbeidsvergunning of de arbeidskaart;
2� de arbeidsvergunning niet heeft teruggegeven aan de buitenlandse werknemer of hem die heeft bezorgd tegen betaling van een bedrag of vergoeding in welke vorm ook.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
� 4. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of ��n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, eenieder die, in strijd met deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen:
1� een buitenlandse onderdaan Belgi� heeft laten binnenkomen om er te worden tewerkgesteld of daartoe heeft bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van de buitenlandse onderdaan voor wie de werkgever na diens aankomst in Belgi� een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2� een buitenlandse onderdaan heeft beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen met het oog op diens tewerkstelling in Belgi�;
3� van een buitenlandse onderdaan een vergoeding in welke vorm ook heeft ge�ist of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen met het oog op diens tewerkstelling in Belgi�;
4� als tussenpersoon is opgetreden tussen een buitenlandse onderdaan en een werkgever of de autoriteiten die zijn belast met de toepassing van de bepalingen van deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen, of nog tussen een werkgever en diezelfde autoriteiten, waarbij daden zijn gesteld die hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de genoemde autoriteiten op een dwaalspoor kunnen brengen.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
� 5. Voor de inbreuken als bedoeld in �� 1, 2 en 4, kan de rechter bovendien de veroordeelde het verbod opleggen om gedurende een periode van ��n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk werd begaan geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid dan ook in dienst te worden genomen.
� 6. Voor de inbreuken als bedoeld in �� 1, 2 en 4, kan de rechter bovendien, mits hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken werden begaan, bevelen voor de duur van ��n maand tot drie jaar.
� 7. De duur van de straf die wordt uitgesproken met toepassing van � 5 of � 6 gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, voor zover deze laatste niet ingetrokken wordt. De gevolgen zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
� 8. De rechter kan de in � 5 of � 6 bedoelde straffen slechts opleggen wanneer dit noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat zij zich herhalen, op voorwaarde dat de veroordeling tot deze straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
Voor de inbreuken van � 3 kunnen de in � 5 of � 6 bedoelde straffen bovendien slechts worden opgelegd voor zover de gezondheid of de veiligheid van personen door deze inbreuken in gevaar wordt gebracht. Deze straffen doen geen afbreuk aan de rechten van derden.
```

### foreign-workers-act-1999 p-572192016d78b82a09153180 (cited by lk-7549aa6e-797a-4b00-8a50-637f785a7e1e)

```text
� 9. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van � 5 of � 6 wordt bestraft met een sanctie van � 3.]1
----------
(1)<DWG 2019-02-28/25, art. 113, 013; Inwerkingtreding : 01-07-2019>
Art. 12_VLAAMS_GEWEST. [1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van [2 300 tot 3000 euro]2, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan :
1� een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder dat hij een arbeidsvergunning heeft verkregen of als de buitenlandse onderdaan niet over een arbeidskaart beschikt;
2� een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder de grenzen of de voorwaarden van de arbeidsvergunning of arbeidskaart te respecteren;
3� de arbeidskaart niet heeft teruggegeven aan de buitenlandse werknemer of als hij hem die arbeidskaart heeft bezorgd tegen betaling van een bedrag of tegen vergoeding in welke vorm ook.
[2 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een werkgever, zijn lasthebber of een aangestelde gestraft met een strafrechtelijke geldboete van 100 euro tot 1000 euro als hij de arbeids- overeenkomst van de buitenlandse onderdaan verbreekt of een betekenisvolle wijziging aan de arbeidsvoorwaarden doorvoert en moedwillig nalaat de bevoegde overheid hiervan schriftelijk te verwittigen.]2
[2 De geldboete die opgelegd wordt met toepassing van het eerste lid, 1� tot en met 3�, en het tweede lid, wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]2
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<DVR 2016-12-23/67, art. 27, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/17, art. 4, 017; Inwerkingtreding : 10-12-2023>
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>
Art. 12/1_DUITSTALIGE_GEMEENSCHAP. [1 &#1031; 1 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 euro tot 3.000 euro: de aannemer, bij ontstentenis van een keten van onderaannemers, of de intermediaire aannemer, in geval van het voorhandenzijn van een dergelijke keten, wanneer hun rechtstreekse onderaannemer een inbreuk bedoeld in artikel 12, &#1031; 2, pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met &#1097;&#1097;n van de straffen vermeld in het eerste lid, als ze in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de schriftelijke verklaring bestraft ofwel met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met enkel &#1097;&#1097;n van die straffen ofwel met een administratieve geldboete van 300 euro tot 3.000 euro, als ze, voorafgaand aan de inbreuk vermeld in het eerste lid, op de hoogte waren van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
&#1031; 2 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 euro tot 3.000 euro: de hoofdaannemer en de intermediaire aannemer, in geval van het voorhandenzijn van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een inbreuk vermeld in artikel 12, &#1031; 2, pleegt en zij op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
```

### foreign-workers-act-1999 p-a1fd2f9dda44f223e287c4cb (context by lk-7549aa6e-797a-4b00-8a50-637f785a7e1e, lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
&#1031; 3 - Wordt bestraft met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 6.000 euro of met &#1097;&#1097;n van deze straffen alleen, of met een administratieve geldboete van 300 tot 3.000 euro:
1&#1040; de opdrachtgever, bij ontstentenis van een onderaanneming, wanneer zijn aannemer een van de inbreuken vermeld in artikel 12, &#1031; 2, pleegt, als de opdrachtgever reeds v&#1107;&#1107;r de inbreuk op de hoogte was van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn;
2&#1040; de opdrachtgever, bij het voorhandenzijn van een onderaanneming, wanneer de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12, &#1031; 2, pleegt, als de opdrachtgever reeds v&#1107;&#1107;r de inbreuk op de hoogte was van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 101, 015; Inwerkingtreding : 01-07-2023>
Art. 12/1_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan arbeid heeft doen of laten verrichten door een buitenlandse onderdaan die niet is toegelaten of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 28, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 8, 016; Inwerkingtreding : 01-01-2024>
Art. 12/1_WAALS_GEWEST. [1 � 1.Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of ��n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de aannemer, bij ontstentenis van een keten van onderaannemers, of de intermediaire aannemer, in geval van het voorhandenzijn van een dergelijke keten, wanneer hun rechtstreekse onderaannemer een inbreuk bedoeld in artikel 12, � 2, pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met de straf bedoeld in het eerste lid als ze in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de schriftelijke verklaring bestraft ofwel met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 6.000 euro of met enkel ��n van die straffen ofwel met een administratieve geldboete van 300 tot 3.000 euro, als ze, voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
� 2. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of ��n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de hoofdaannemer en de intermediaire aannemer, in geval van het voorhandenzijn van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een inbreuk, vermeld in artikel 12, � 2, op de hoogte is van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### foreign-workers-act-1999 p-9e275a8584fc15f557e39f99 (cited by lk-8de24940-1a82-4ebe-a9ae-99d63303431a)

```text
� 3. Met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 1.000 euro of met ��n van deze straffen alleen, of met een administratieve geldboete van 300 tot 3.000 euro worden gestraft:
1� de opdrachtgever, bij ontstentenis van een onderaanneming, wanneer zijn aannemer een van de inbreuken, vermeld in artikel 12, � 2, pleegt, als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn;
2� de opdrachtgever, bij het voorhandenzijn van een onderaanneming, wanneer de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12, � 2, pleegt, als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij DWG 2019-02-28/25, art. 114, 013; Inwerkingtreding : 01-07-2019>
Art. 12/2_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan op het ogenblik van de tewerkstelling van een onderdaan van een derde land :
1� niet vooraf nagegaan heeft of die over een geldige verblijfsvergunning of een andere machtiging tot verblijf beschikt;
2� niet, ten minste voor de duur van de tewerkstelling, een afschrift of de gegevens van zijn verblijfsvergunning of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten.
Als de verblijfsvergunning of de andere machtiging tot verblijf die de buitenlandse onderdaan voorlegt, een vervalsing is, is de sanctie, vermeld in het eerste lid, van toepassing als de werkgever ervan op de hoogte was dat het document vervalst was.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 29, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 9, 016; Inwerkingtreding : 01-01-2024>
Art. 12/2_DUITSTALIGE_GEMEENSCHAP. [1 De sociaal inspecteurs kunnen de aannemers bedoeld in de artikelen 35/9 en 35/10 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, schriftelijk in kennis stellen van de omstandigheid dat hun rechtstreekse of onrechtstreekse onderaannemer, een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt.
De sociaal inspecteurs kunnen de opdrachtgevers bedoeld in artikel 35/11 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, schriftelijk in kennis stellen van de omstandigheid dat hun aannemer of onderaannemer, een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt.
Deze kennisgeving vermeldt:
1&#1040; het aantal en de identiteit van de illegaal verblijvende onderdanen van derde landen waarvan de inspectie heeft vastgesteld dat zij prestaties hebben geleverd in het raam van de activiteiten die de bestemmeling van de kennisgeving laat uitvoeren;
```

