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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2

- inputSha256: `dac4985dcb4f8cd3ac11283fd9f276bee7ecab9647828e2ea7d8dd7fbc510f56`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-4e6a34cf6ec23c2011c86144 (context), flemish-accessibility-decree-2009/p-7f7a1f926ff3dc7c40f21ce6 (cited), flemish-accessibility-decree-2009/p-2ef0e44ff55c68c369ffa050 (context), flemish-accessibility-decree-2009/p-6d217b58a290960f84f697ce (cited), flemish-accessibility-decree-2009/p-7ff963a30fc70ab59fab7c1d (cited), flemish-accessibility-decree-2009/p-86f0b0050e99b656bfede429 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2","kind":"threshold","title":"Flemish accessibility regulation, arts. 22 § 2 and 23 (versions from 31 March 2011): accesses and door openings have shell dimensions at least 105 cm wide so that at least 90 cm free and level passage remains after finishing (for the access doors to dwelling units and rooms mentioned in art. 5, first to third subparagraphs, 100 cm shell and 85 cm finished suffice); every revolving door needs an alternative non-revolving access or door unless it has mechanisms guaranteeing use by persons with a disability","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7f7a1f926ff3dc7c40f21ce6","quote":"Artikel 22. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-6d217b58a290960f84f697ce","quote":"§ 2. De ruwbouwmaten van toegangen of deuropeningen moeten minstens 105 cm breed zijn, zodat na afwerking een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt.\nVoor wat de ruwbouwmaten betreft van toegangsdeuren als vermeld in artikel 5 alinea 1, 2 en 3 kan een minimale breedte van 100 cm volstaan, mits na afwerking een vrije en vlakke doorgangsbreedte van minstens 85 cm gegarandeerd wordt."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ff963a30fc70ab59fab7c1d","quote":"Artikel 23. ( 31/03/2011 - ... )"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ff963a30fc70ab59fab7c1d","quote":"Bij elke draaideur, moet er gezorgd worden voor een alternatieve toegang of deur, die niet draait. Deze verplichting geldt niet bij draaideuren die uitgerust zijn met mechanismen die het gebruik door personen met een handicap garanderen."}],"actor":{"text":"Builders and door installers in works within the regulation's scope.","evidenceIds":["e2","e4"]},"action":{"text":"Make door openings at least 105 cm wide in shell (90 cm finished) and provide a non-revolving alternative next to every revolving door.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Access doors as mentioned in art. 5, first to third subparagraphs (the doors to each dwelling unit or room in multi-family dwellings, rooming and student houses and institutions): 100 cm shell and 85 cm finished suffice.","evidenceIds":["e2"]},{"text":"No alternative door is needed for revolving doors equipped with mechanisms guaranteeing use by persons with a disability.","evidenceIds":["e4"]}],"quantities":[{"text":"105 / 90 cm; 100 / 85 cm for the art. 5 unit and room access doors (shell / finished).","evidenceIds":["e2"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-6d217b58…, p-7ff963a3…); context passage p-7f7a1f92… (art. 22 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Draaideur' is read, as in the 2009 explanatory report (p-ab437231…, read, not cited), as a revolving or turnstile door, not an ordinary hinged door.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe

- inputSha256: `55e97a050020b06d8aecd2224ccdb6b109f1cd556b87da4002eb7cca0fbcf52f`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-d7c4c50f28a807d814224a87 (context), flemish-accessibility-decree-2009/p-40e10803913d8acf2bec4341 (cited), flemish-accessibility-decree-2009/p-c654d07146d207e486a0db04 (cited), flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe","kind":"definition","title":"Flemish accessibility regulation, art. 1 (version from 1 January 2024): 'publicly accessible' means a space open to the public or intended for common use, even if access is limited to certain categories, excluding spaces accessible only to employees, technical rooms and storage rooms not used as archives and the accesses, corridors and level differences leading only to them; the 'total publicly accessible area' is measured between the inner faces of the outer walls, including inner walls and annexes, for the whole construction after the works; 'rebuilding' means demolishing a construction or more than 40% of its outer walls and building within the existing volume, 'renovating' means works within the existing volume keeping at least 60% of the outer walls; a free and level turning space has a diameter of at least 150 cm after finishing, outside the swing of doors, gates or wickets","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"15° publiek toegankelijk : een ruimte die openstaat voor het publiek of bedoeld is voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de ruimtes die alleen toegankelijk zijn voor werknemers, alsook van de technische ruimtes en opslagruimtes die niet dienen als archiefruimte, en van de toegangen en deuropeningen, gangen en overlopen en niveauverschillen die uitsluitend naar die ruimtes leiden;"},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;"},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"10° herbouwen : een constructie volledig afbreken, of meer dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;"},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"13° meergezinswoningen : constructies of delen van constructies met meer dan twee wooneenheden;"}],"actor":{"text":"Anyone applying the accessibility regulation (designers, permit authorities, builders).","evidenceIds":["e1"]},"action":{"text":"Uses the art. 1 definitions to decide which spaces and areas count and which dimensions apply.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Excluded from 'publicly accessible': spaces only for employees, technical rooms (at least meter rooms, lift machine rooms and boiler rooms) and storage rooms not used as archives, and the accesses, corridors, landings and level differences leading only to them.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Total publicly accessible area: inner area between the inner faces of outer walls, including inner walls and annexes, of the whole construction after the works.","evidenceIds":["e4"]},{"text":"Rebuilding: more than 40% of outer walls demolished; renovating: at least 60% of outer walls kept.","evidenceIds":["e5","e6"]},{"text":"Free and level turning space: diameter at least 150 cm after finishing and fixed fittings, outside door swings.","evidenceIds":["e7"]},{"text":"Multi-family dwelling: more than two dwelling units.","evidenceIds":["e8"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-c654d071…); context passage p-40e10803… (art. 1 header and 1° to 11°, not assigned to this batch). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Only the definitions needed by the other propositions of this batch are quoted; definitions 1° to 11° partly lie in a passage outside the batch.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-177535e9-511c-4845-8301-6906772d0081

- inputSha256: `c790b43f684b5f48db571a1f4d2b8c2746c88075189bf9fb262f7d38f2055900`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-2444e9624e1a0c87e4110dee (context), flemish-accessibility-decree-2009/p-a3fdeaa6fc535c96101b8f9c (cited), flemish-accessibility-decree-2009/p-90f8705c877880c34acf2e13 (context), flemish-accessibility-decree-2009/p-4c73fd46a998767f32527b15 (cited), flemish-accessibility-decree-2009/p-fd18d83ac8d215753e56ce20 (cited), flemish-accessibility-decree-2009/p-c2044f0c61efd9cf1de57ad8 (context), flemish-accessibility-decree-2009/p-c923d2bd9794f11c6fff6787 (context), flemish-accessibility-decree-2009/p-517bff10f93c16423852002a (cited), flemish-accessibility-decree-2009/p-b699fd74a56cb3538681a80a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-177535e9-511c-4845-8301-6906772d0081","kind":"obligation","title":"Flemish accessibility regulation, arts. 9 and 10 (versions from 31 March 2011): if the existing access to the publicly accessible parts does not meet arts. 12 and 22-25 and no works on it are planned, extension or renovation works must still guarantee an access to the publicly accessible parts that meets those articles (deviation possible under arts. 33 and 34 § 1, among others where the works do not touch the facade or no link to the public domain can be made from the part worked on); when the existing access is worked on or art. 9 applies, at least one access path from the public domain to the compliant access, and from the building's own parking to that path or access, must also comply","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-a3fdeaa6fc535c96101b8f9c","quote":"Artikel 9. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-a3fdeaa6fc535c96101b8f9c","quote":"Als de bestaande toegang tot de publiek toegankelijke delen van een constructie niet voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25 en als er geen handelingen aan die toegang gepland zijn, moet bij uitbreidings- of verbouwingswerken een toegang tot de publiek toegankelijke delen van de constructie die voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25, gegarandeerd worden."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-a3fdeaa6fc535c96101b8f9c","quote":"Onder andere als de geplande handelingen niet raken aan de gevel van de constructie of als het onmogelijk is een ontsluiting naar het openbaar domein te realiseren vanuit het deel waaraan handelingen uitgevoerd worden, kan met toepassing van artikel 33 en artikel 34, § 1, van die verplichting worden afgeweken."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-4c73fd46a998767f32527b15","quote":"§ 1. Bij handelingen aan de bestaande toegang tot een publiek toegankelijke constructie of tot de publiek toegankelijke delen ervan, en in de gevallen, waarin artikel 9 van toepassing is, is dit besluit ook van toepassing op minstens één toegangspad dat leidt tot de toegang die aan de bepalingen van dit besluit voldoet en dat vertrekt vanaf het openbaar domein, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-fd18d83ac8d215753e56ce20","quote":"§ 2. Als de constructie over een eigen parkeervoorziening beschikt, is dit besluit ook van toepassing op minstens één toegangspad dat vertrekt vanaf de parkeervoorziening en leidt naar het toegangspad, vermeld in paragraaf 1 of naar de toegang die aan de bepalingen van dit besluit voldoet, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-517bff10f93c16423852002a","quote":"Er wordt voorzien in de aanbouw van 2 kamers achteraan een hotelgebouw. Indien het bestaande hotelgebouw niet beschikt over een toegang die voldoet aan de artikelen 12, § 2 en 22 t.e.m. 25 van de verordening en er ook geen werken worden uitgevoerd aan deze toegang, moet via de aanbouw minstens voorzien worden in een toegang naar de 2 nieuwe kamers die voldoet aan deze artikelen."}],"actor":{"text":"Builders of extension or renovation works on publicly accessible constructions within scope.","evidenceIds":["e2"]},"action":{"text":"Guarantee a compliant access (arts. 12 and 22-25) to the publicly accessible parts during extension or renovation when the existing access does not comply and is not being worked on, and make at least one access path from the public domain (and from own parking) comply.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The existing access does not meet arts. 12 and 22-25 and no works on it are planned.","evidenceIds":["e2"]},{"text":"Access paths: when the existing access is worked on or art. 9 applies; a path from own parking applies where the construction has its own parking.","evidenceIds":["e4","e5"]},{"text":"Example from the 2009 explanatory report: adding two rooms at the back of a hotel whose entrance does not comply requires a compliant access to the new rooms through the extension.","evidenceIds":["e6"]}],"exceptions":[{"text":"Deviation possible under arts. 33 and 34 § 1, among others where the works do not touch the facade or no link to the public domain can be made from the part worked on.","evidenceIds":["e3"]},{"text":"Paths governed by the Flemish building regulation on pedestrian ways of 29 April 1997 are excluded from art. 10.","evidenceIds":["e4","e5"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-a3fdeaa6…) and rq-76326adb9a58a2e102b57bb7e05e13f8 (p-517bff10…, explanatory report example); context passages p-4c73fd46… and p-fd18d83a… (art. 10 §§ 1-2, not assigned to this batch). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The explanatory report example (an extension at the back of a hotel must give a compliant access to the new rooms) explains the 2009 text, which referred to art. 12 § 2; the amended article refers to art. 12 as a whole.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-2f13166b-45b8-43ee-9d52-a518c56edefe

- inputSha256: `ad73a9f8f8a7c44831d3859fac11316843872cf2d1a4e8a1689004acaf702bb2`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (context), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (cited), flemish-accessibility-decree-2009/p-3184c503b3c59c8b09e0be15 (cited), flemish-accessibility-decree-2009/p-44e2d38f245e10de83fc363a (cited), flemish-accessibility-decree-2009/p-e8e12dbf0bda2ff645617d8f (cited), flemish-accessibility-decree-2009/p-cca9febd024cd0b9146580a3 (context), flemish-accessibility-decree-2009/p-bfb4534860a7539f4c902a30 (context), flemish-accessibility-decree-2009/p-07fe64a6637a6adf5c32b65a (cited), flemish-accessibility-decree-2009/p-ed61e8530f5bd640a702a7b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2f13166b-45b8-43ee-9d52-a518c56edefe","kind":"threshold","title":"Flemish accessibility regulation, art. 4 (version from 31 March 2011) and art. 32: for tourist accommodation with more than ten accommodations after the works, all new or altered common parts including the doors to each accommodation must comply and at least 4% of each accommodation form worked on, minimum one, calculated on the total of that form after the works, must meet arts. 22-26 and 30-32 (limited to the units worked on if they are fewer than 4%); with at most ten accommodations, only new or altered common consumption spaces over 150 m² with their sanitary facilities and route must comply; the toilet, washbasin and shower of an adapted accommodation must comply, and an adapted holiday home needs an adapted parking space next to its entrance","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-551ae266cc159814a4e1040d","quote":"Artikel 4. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3184c503b3c59c8b09e0be15","quote":"§ 1. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, ongeacht het aantal toeristen dat er gelijktijdig kan verblijven, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke accommodatie."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-44e2d38f245e10de83fc363a","quote":"§ 2. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen maximaal tien accommodaties beschikbaar zijn, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke publiek toegankelijke verbruiksruimtes van meer dan 150 m2, de niet-gelijkvloerse delen van deze ruimtes meegerekend. Het bijhorend sanitair evenals de weg ernaar toe dienen in dit geval eveneens te voldoen aan dit besluit."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e8e12dbf0bda2ff645617d8f","quote":"§ 3. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, moet minstens vier procent van elke accommodatievorm waaraan handelingen worden uitgevoerd, met een minimum van één, berekend op het totaal aantal accommodaties van die vorm na de handelingen, eveneens voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e8e12dbf0bda2ff645617d8f","quote":"Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van een bepaalde vorm minder bedraagt dan vier procent van het totale aantal accommodaties van die vorm na de handelingen, beperkt deze verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van die bepaalde vorm"},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-07fe64a6637a6adf5c32b65a","quote":"Het toilet, de wastafel en de doucheruimte die ter beschikking staan van de gebruiker van een aangepaste accommodatie, als vermeld in artikel 4, moeten aan de bepalingen van dit hoofdstuk voldoen.\nAls de aangepaste accommodatie een vakantiewoning betreft, moet vlak bij de ingang van de vakantiewoning in een aangepaste parkeerplaats worden voorzien, overeenkomstig artikel 27."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-44e2d38f245e10de83fc363a","quote":"De niet-gelijkvloerse delen dienen niet te voldoen indien de ruimtes op een andere verdieping of buiteninfrastructuur eenzelfde functie vervullen en voldoen aan de bepalingen van dit besluit."}],"actor":{"text":"Builders of works on buildings intended for tourist accommodation.","evidenceIds":["e2","e3"]},"action":{"text":"Make the common parts or consumption spaces and a share of the accommodations comply, depending on the number of accommodations after the works.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"More than ten accommodations after the works: common parts including the doors to each accommodation; at least 4% (minimum one) of each accommodation form worked on, counted on that form's total after the works, meets arts. 22-26 and 30-32.","evidenceIds":["e2","e4"]},{"text":"At most ten accommodations: common publicly accessible consumption spaces over 150 m² (upper-floor parts counted), with their sanitary facilities and the route to them.","evidenceIds":["e3"]},{"text":"Adapted accommodation: its toilet, washbasin and shower room meet chapter III; an adapted holiday home gets an adapted parking space (art. 27) right next to its entrance.","evidenceIds":["e6"]}],"exceptions":[{"text":"If fewer than 4% of a form's total are built or altered, only those units must comply.","evidenceIds":["e5"]},{"text":"Upper-floor parts of consumption spaces need not comply if spaces on another floor or outdoors fulfil the same function and comply.","evidenceIds":["e7"]}],"quantities":[{"text":"4% per accommodation form, minimum one; ten-accommodation and 150 m² thresholds.","evidenceIds":["e2","e3","e4"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-44e2d38f…, p-e8e12dbf…) and rq-2a37569f944fddc9bee0bd87e459b267 (p-07fe64a6…); context passages p-551ae266… and p-3184c503… (art. 4 header and § 1, not assigned to this batch). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Rounding of 4% is not stated in the article; the 2009 explanatory report (p-9d162b7e…, read, not cited) rounds up (4% of 40 = 1.6, so 2). Art. 32's version is from 31 March 2011.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-42149d7f-d83b-403c-b737-44f91e0ad9c7

- inputSha256: `77cd17d215f4eae984df80a7249ff50fa3e993be8d5c9a98baa1b4661bc96c28`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-993e580853760d429472f999 (context), flemish-accessibility-decree-2009/p-9e3e0fbc118e1d505e72d175 (cited), flemish-accessibility-decree-2009/p-321419fc5d1224222f694006 (cited), flemish-accessibility-decree-2009/p-bfb4534860a7539f4c902a30 (cited), flemish-accessibility-decree-2009/p-07fe64a6637a6adf5c32b65a (context), flemish-accessibility-decree-2009/p-7ced3cdbb51348764a7e4a83 (context), flemish-accessibility-decree-2009/p-eb054a572a94415f41e95eab (cited), flemish-accessibility-amendment-decree-2011-02-18/p-99e80ad55e8e5882f8b41f70 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9508f0af3289a1784984b243 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-932e41df9e6488cd285feb01 (context), flemish-accessibility-amendment-decree-2011-02-18/p-3bd66f4bffcc67de75d633cb (context), flemish-accessibility-amendment-decree-2011-02-18/p-e0c76b3c25d6654fc2586c7e (cited), flemish-accessibility-amendment-decree-2011-02-18/p-e946f55b3ff9fb51d4302c9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42149d7f-d83b-403c-b737-44f91e0ad9c7","kind":"threshold","title":"Flemish accessibility regulation, arts. 31 and 31/1 (versions from 31 March 2011): the application may deviate from the art. 30 shell dimensions if after finishing there is a turning space at the washbasin, toilet and shower zone; in an adapted toilet at least 120 cm free in front of the pan, a transfer zone of at least 90 cm on one side, at least 90 cm free passage between pan and washbasin, at least 70 cm from the front of the pan to the rear wall, and a washbasin with free space underneath of at least 70 cm high, 90 cm wide and 60 cm deep; in an adapted shower room a threshold-free shower zone of at least 120 by 120 cm sloping at most 2% with a non-slip surface, a seat of at least 45 by 40 cm with a 90 cm transfer zone and 120 cm free space in front, and the shower tap 45 to 55 cm from the seat wall","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9e3e0fbc118e1d505e72d175","quote":"Artikel 31. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9e3e0fbc118e1d505e72d175","quote":"In de aanvraag kunnen afwijkingen van de ruwbouwmaten, vermeld in artikel 30, worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de sanitaire ruimte aan de volgende voorwaarden is voldaan :\n1° ter hoogte van de wastafel, de toiletpot en de douchezone is een vrije en vlakke draairuimte. De ruimte onder de aangepaste wastafel mag meegerekend worden voor de bepaling van de vrije en vlakke draairuimte;"},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9e3e0fbc118e1d505e72d175","quote":"a) moet voor de toiletpot en na de afwerking en inrichting van de ruimte een vrije afstand van minstens 120 cm gegarandeerd zijn;\nb) moet minstens aan één zijde van de toiletpot een vrije transferzone van minstens 90 cm zijn;\nc) moet de vrije doorgang tussen de toiletpot en de wastafel minstens 90 cm breed zijn;\nd) moet de afstand van de voorzijde van de toiletpot tot tegen de achterliggende wand minstens 70 cm bedragen;\ne) moet een wastafel aangebracht zijn waaronder een ruimte is van minstens 70 cm hoog, minstens 90 cm breed en minstens 60 cm diep. Als de wastafel in een inwendige hoek is geplaatst, moet de afstand tussen de as van de wastafel en de inwendige hoek minstens 50 cm bedragen;"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9e3e0fbc118e1d505e72d175","quote":"a) moet de vloer van de douchezone drempelloos aansluiten op de vloer van de doucheruimte;\nb) mag de vloer van de douchezone hoogstens twee procent hellen;\nc) moet het vloeroppervlak van de douchezone na de afwerking van de wanden minstens 120 cm op 120 cm bedragen;\nd) moet een douchezitje van minstens 45 cm diep en 40 cm breed aanwezig zijn. Als het douchezitje in een inwendige hoek is geplaatst, moet de afstand tussen de as van het douchezitje en de inwendige hoek minstens 45 cm bedragen;\ne) moet aan minstens één zijde van het douchezitje een vrije transferzone van minstens 90 cm zijn;\nf) moet aan de voorzijde van het douchezitje een vrije ruimte van minstens 120 cm zijn;"},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-321419fc5d1224222f694006","quote":"g) moet de douchekraan aangebracht worden op een afstand tussen 45 cm en 55 cm van de wand waartegen het douchezitje geplaatst is."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-bfb4534860a7539f4c902a30","quote":"Artikel 31/1. ( 31/03/2011 - ... )"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-bfb4534860a7539f4c902a30","quote":"Een doucheruimte is pas aangepast als het een vlakke drempelloze ruimte is en als de ruimte voorzien is van een vrije en vlakke draairuimte.\nDe douchezone moet bovendien een slipvrij oppervlak hebben, dat gelijkloopt met de vloer en dat maximaal twee procent helt."},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-eb054a572a94415f41e95eab","quote":"Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.\nBij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1."},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-9508f0af3289a1784984b243","versionId":"1168341","versionStart":"2011-03-31","quote":"In artikel 31, 3°, van hetzelfde besluit wordt g) vervangen door wat volgt :"},{"id":"e10","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-e0c76b3c25d6654fc2586c7e","versionId":"1168351","quote":"Er wordt thans toegevoegd dat deze douchekraan ook minstens 45 cm ten opzichte van de wand tegen het douchezitje moet aangebracht worden."}],"actor":{"text":"Builders, plumbers and tilers fitting adapted toilets and shower rooms in works within scope.","evidenceIds":["e3","e4"]},"action":{"text":"Lay out adapted toilets and shower rooms with the turning spaces, transfer zones, clearances and fixture positions of art. 31, and make shower rooms level, threshold-free and non-slip (art. 31/1).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The art. 31 layout conditions are the conditions for deviating from the art. 30 shell dimensions; art. 29/2 also makes 31, 1°-3° (as relevant) and 31/1 apply directly to the adapted toilet and shower per sanitary block.","evidenceIds":["e2","e8"]}],"quantities":[{"text":"Toilet: 120 cm free in front; 90 cm transfer zone; 90 cm between pan and washbasin; 70 cm pan front to rear wall; washbasin knee space 70 x 90 x 60 cm; 50 cm from washbasin axis to an inner corner.","evidenceIds":["e3"]},{"text":"Shower: zone at least 120 x 120 cm, slope at most 2%; seat 45 x 40 cm (45 cm from seat axis to an inner corner); 90 cm transfer; 120 cm in front of the seat; tap 45-55 cm from the seat wall.","evidenceIds":["e4","e5","e7","e9","e10"]}],"limitations":["Package rq-2a37569f944fddc9bee0bd87e459b267 (p-9e3e0fbc…, p-321419fc…, p-bfb45348…); context passage p-eb054a57… (art. 29/2, cited for its cross-reference to arts. 31 and 31/1). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Tap position checked: the 2009 explanatory report (p-d76b3cdc…, read, not cited) places the tap at most 55 cm from the seat wall, the original text. Art. 25 of the decree of 18 February 2011 (`flemish-accessibility-amendment-decree-2011-02-18`) replaced art. 31, 3°, g) and its report says it added a minimum of 45 cm; the article in force requires 45 to 55 cm. Grab rails and seat height are not set in these articles.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30

- inputSha256: `8414484639cc3c2f93021526167745d06374ce0dd00dcb74628f287021c06b02`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-bec8aba7c02d88314b89a6c2 (context), flemish-accessibility-decree-2009/p-810cfa1fc32597900b8093c2 (cited), flemish-accessibility-decree-2009/p-f561bdab6903847be5c6061d (cited), flemish-accessibility-decree-2009/p-f06e1162a7e6fdb8df7d8e04 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30","kind":"threshold","title":"Flemish accessibility regulation, arts. 28 and 29 (versions from 31 March 2011): a fixed reception element (counter, desk) needs a free and level turning space in front of it and a lowered part with its top at most 80 cm high and a free space underneath at least 70 cm high, 90 cm wide and 60 cm deep; in rooms with fixed seating for spectators or listeners where a performance is offered, at least two free spaces of at least 90 by 140 cm on a level floor are reserved for persons with a disability in each room with fewer than fifty seats, plus at least one more from fifty seats and for each further group of fifty, with a turning space on and next to the access path (limited to the new seats if these are fewer than the spaces required)","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-810cfa1fc32597900b8093c2","quote":"Artikel 28. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-810cfa1fc32597900b8093c2","quote":"Als een vast inrichtingselement met het oog op het onthaal van het publiek of een daarmee gelijkgestelde constructie wordt aangebracht, moet vóór dat element voor een vrije en vlakke draairuimte worden gezorgd.\nAan alle elementen als vermeld in het eerste lid moet een verlaagd gedeelte aangebracht worden. De hoogte tot de bovenzijde van het verlaagde gedeelte bedraagt hoogstens 80 cm. Onder het verlaagde gedeelte moet een opening zijn van minstens 70 cm hoog, minstens 90 cm breed en minstens 60 cm diep."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-f561bdab6903847be5c6061d","quote":"Artikel 29. ( 31/03/2011 - ... )"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-f561bdab6903847be5c6061d","quote":"Bij handelingen aan binnen- of buitenruimtes met vaste inrichtingselementen die dienst doen als zitplaatsen voor toeschouwers of toehoorders, moeten minstens twee vrije ruimtes gereserveerd worden voor personen met een handicap in elke ruimte met minder dan vijftig zitplaatsen waar een voorstelling wordt aangeboden. Elk van die vrije ruimtes moet minstens 90 cm breed en minstens 140 cm diep zijn en moet zich bevinden op een vloer zonder niveauverschillen of hellingen. Op het toegangspad naar die vrije ruimtes en eraan grenzend moet in een vrije en vlakke draairuimte voorzien worden.\nVanaf vijftig zitplaatsen en voor elke extra groep van vijftig zitplaatsen moet bijkomend voor minstens één extra vrije ruimte als vermeld in het eerste lid, gezorgd worden.\nAls het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen minder bedraagt dan de te reserveren vrije ruimtes voor personen met een handicap als vermeld in het eerste en tweede lid, beperkt die verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen."}],"actor":{"text":"Builders and interior fitters placing reception counters or fixed seating in works within the regulation's scope.","evidenceIds":["e2","e4"]},"action":{"text":"Give every fixed reception element a lowered part with knee space and a turning space in front, and reserve wheelchair spaces in rooms with fixed seating for performances.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Seating: if fewer seats are built or altered than the spaces to be reserved, the duty is limited to the new or altered seats.","evidenceIds":["e4"]}],"quantities":[{"text":"Counter: top of lowered part at most 80 cm; knee space at least 70 cm high, 90 cm wide, 60 cm deep.","evidenceIds":["e2"]},{"text":"Seating: at least two spaces of 90 x 140 cm below 50 seats; one more from 50 seats and per extra group of 50.","evidenceIds":["e4"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-810cfa1f…) and rq-2a37569f944fddc9bee0bd87e459b267 (p-f561bdab…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Een daarmee gelijkgestelde constructie' (an equivalent construction) is not defined; ticket machines or service hatches may or may not count. 'Below fifty' combined with 'from fifty' is read as two spaces for 1-49 seats and three from 50.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-76fc1da8-663a-4987-a20d-08fe75007586

- inputSha256: `f23c278214c2c41386d292efa338e5f34820927632af429a37f65e06283442f0`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-2fc6d698147274b9ffa259d4 (context), flemish-accessibility-decree-2009/p-e901ca6de65d3720504d90cf (cited), flemish-accessibility-decree-2009/p-be0c2ed5a4484493760d1af9 (cited), flemish-accessibility-decree-2009/p-8d12777cea291e64fd03e54b (context), flemish-accessibility-decree-2009/p-be11a7ec360ddb31e76f1558 (cited), flemish-accessibility-decree-2009/p-ff468d1449966fa5a17721d4 (cited), flemish-accessibility-decree-2009/p-6644d00d5e8080bfa1aef829 (cited), flemish-accessibility-decree-2009/p-6432ef009f6f7db2fb976c9a (cited), flemish-accessibility-decree-2009/p-e3fe57da0147dcb09d52659d (context), flemish-accessibility-amendment-decree-2011-02-18/p-bda3afa5dcc2f4aaaf814674 (context), flemish-accessibility-amendment-decree-2011-02-18/p-6664929ddefdac58ac2a747a (cited), flemish-accessibility-amendment-decree-2011-02-18/p-4cfeb4f89b4d15a620c09e6a (context), flemish-accessibility-amendment-decree-2011-02-18/p-dcb101dc13d8ffd1a32f2aa7 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-895be6171eb9902b27b7f7cc (context), flemish-accessibility-amendment-decree-2011-02-18/p-65a320bb2363c1e9799ab548 (context), flemish-accessibility-amendment-decree-2011-02-18/p-42a7b46ac1307b435ce22da5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-3bd66f4bffcc67de75d633cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-76fc1da8-663a-4987-a20d-08fe75007586","kind":"threshold","title":"Flemish accessibility regulation, art. 19 §§ 1-6 (version from 31 March 2011): ramp slopes are at most 10% for level differences up to 10 cm, 8.3% from 10 to 25 cm, 6.25% from 25 to 50 cm and 5% from 50 cm; ramps steeper than 4% need a free and level turning space at top and bottom (cross-fall at most 2% for drainage), a landing of 120 by 150 cm where the ramp bridges more than 50 cm or is longer than 10 m (150 by 150 cm where it changes direction), and a width of at least 145 cm so that 120 cm free passage remains after finishing, deviation possible if 120 cm finished width is shown","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e901ca6de65d3720504d90cf","quote":"Artikel 19. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-be0c2ed5a4484493760d1af9","quote":"§ 1. Het hellingspercentage bedraagt hoogstens :\n1° tien procent bij niveauverschillen tot 10 cm, of in geval van buitenruimtes bij niveauverschillen van 2 tot en met 10 cm;\n2° 8,3 procent bij niveauverschillen van 10 cm tot 25 cm;\n3° 6,25 procent bij niveauverschillen van 25 cm tot 50 cm;\n4° vijf procent bij niveauverschillen van 50 cm of groter."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-be11a7ec360ddb31e76f1558","quote":"§ 3. Bij hellingen met een hellingspercentage van meer dan vier procent moet zowel bovenaan als onderaan voor een vrije en vlakke draairuimte worden gezorgd. Die draairuimte mag maximaal twee procent in één richting hellen met het oog op de afwatering."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-ff468d1449966fa5a17721d4","quote":"§ 4. Bij een overbrugging van een niveauverschil van meer dan 50 cm of een helling van meer dan 10 m met een hellingspercentage van meer dan vier procent, moet voor een tussenbordes van 120 cm op 150 cm gezorgd worden. Als de helling verandert van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-6644d00d5e8080bfa1aef829","quote":"§ 5. De breedte van een helling met een hellingspercentage van meer dan vier procent bedraagt minstens 145 cm, zodat na de afwerking van de eventuele wanden en met inbegrip van de ruimte voor eventuele plinten en leuningen een vrije en vlakke doorgangsbreedte van minstens 120 cm gegarandeerd wordt."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-6432ef009f6f7db2fb976c9a","quote":"§ 6. In de aanvraag kunnen afwijkingen worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de eventuele wanden een vrije en vlakke doorgangsbreedte, gemeten tussen de afgewerkte wanden en met inbegrip van eventuele leuningen en plinten, van minstens 120 cm gegarandeerd wordt."},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-6664929ddefdac58ac2a747a","versionId":"1168330","versionStart":"2011-03-31","quote":"1° paragraaf 2 tot en met 4 worden vervangen door wat volgt :"},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-dcb101dc13d8ffd1a32f2aa7","versionId":"1168330","versionStart":"2011-03-31","quote":"§ 4. Bij een overbrugging van een niveauverschil van meer dan 50 cm of een helling van meer dan 10 m met een hellingspercentage van meer dan vier procent, moet voor een tussenbordes van 120 cm op 150 cm gezorgd worden."},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-42a7b46ac1307b435ce22da5","versionId":"1168351","quote":"In artikel 19, § 2 en § 4 werd telkens een tussenbordes van 150 cm op 150 cm geëist. Uiteindelijk blijkt deze afmeting enkel vereist indien de helling van richting verandert."}],"actor":{"text":"Builders of ramps in works within the regulation's scope.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Build ramps within the maximum slopes and, above 4% slope, with turning spaces at top and bottom, intermediate landings and a minimum width.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"The application may deviate from the 145 cm width if it shows with reasons that 120 cm remains between finished walls including handrails and skirting.","evidenceIds":["e6"]}],"quantities":[{"text":"Maximum slope: 10% (up to 10 cm), 8.3% (10-25 cm), 6.25% (25-50 cm), 5% (50 cm or more); § 1 was not replaced by the decree of 18 February 2011, which replaced only §§ 2 to 4 (and repealed § 8).","evidenceIds":["e2","e7"]},{"text":"Above 4%: turning space top and bottom (max 2% cross-fall); landing 120 x 150 cm where the ramp bridges more than 50 cm or is longer than 10 m; 150 x 150 cm at a change of direction; width 145 cm shell / 120 cm finished.","evidenceIds":["e3","e4","e5","e8","e9"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-be11a7ec…, p-ff468d14…, p-6644d00d…, p-6432ef00…); context passages p-e901ca6d… (art. 19 header) and p-be0c2ed5… (§ 1 slopes, not assigned to this batch). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","§ 2 (combination of ramps with a 120 x 150 cm landing at the transition, p-8d12777c…) is outside the batch and only read. Checked against the decree of 18 February 2011 (`flemish-accessibility-amendment-decree-2011-02-18`): its art. 14 replaced §§ 2 to 4 and repealed § 8 but left § 1 unchanged, so the 2009 explanatory report's slope table with a 7% step for 25-35 cm (p-d9c7813a…, read, not cited) is not explained by that amendment; the report itself announces four maximum percentages and then lists five. The article's four-band table governs. § 4 in force is the 2011 wording: a 120 x 150 cm landing where the ramp bridges more than 50 cm or is longer than 10 m, 150 x 150 cm only at a change of direction (the 2011 report says the 2009 text required 150 x 150 cm in §§ 2 and 4). The 2009 report's 'per 50 cm bridged or per 10 m' describes the replaced § 4; the current wording does not say in so many words that a landing is needed per further 50 cm.","The bands '10 cm tot 25 cm' and '25 cm tot 50 cm' overlap at their bounds in the text; which slope applies at exactly 10, 25 or 50 cm is not settled by the wording.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d

- inputSha256: `3870ad0b01e8c7b199cd586efe6a0edf79a857cde01031866b963a0fc7131d93`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-6dc293202e1f5e21f8f553d0 (context), flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (cited), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (context), flemish-accessibility-decree-2009/p-cca9febd024cd0b9146580a3 (context), flemish-accessibility-decree-2009/p-f67cf335b4361c5e0b9d0bb0 (cited), flemish-accessibility-decree-2009/p-4e64b220cb480b35828cd236 (context), flemish-accessibility-decree-2009/p-4acfc68a42718bb063bed191 (context), flemish-accessibility-decree-2009/p-747301e303259c07cacebb35 (cited), flemish-accessibility-decree-2009/p-50b174eb272cc4f1927d8f22 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d","kind":"threshold","title":"Flemish accessibility regulation, art. 3 (version from 21 September 2011) and art. 6: except for the buildings of arts. 4 and 5, where the total publicly accessible area exceeds 400 m² all new, rebuilt, renovated or extended publicly accessible parts must comply; at 400 m² or less, the ground-floor parts must comply and upper-floor parts too unless a room on another floor or outdoor infrastructure has the same function and complies; below 150 m² the regulation does not apply except the access provisions (arts. 10 § 1, 12 to 14, 16, 18, 19, 22 to 25 and 33), which do not bind renovation where the norms could only be met by structurally disproportionate works; a consumption space spread over several levels need comply on one level offering the same functions, even above 400 m²","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Artikel 3. ( 21/09/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"1° de gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies;\n2° de niet-gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies, tenzij een vertrek op een andere verdieping of buiteninfrastructuur eenzelfde functie vervult en voldoet aan de bepalingen van dit besluit."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-f67cf335b4361c5e0b9d0bb0","quote":"In afwijking van artikelen 3 tot en met 5 en met toepassing van artikelen 33 en 34, § 1, is, bij handelingen aan een publiek toegankelijke verbruiksruimte, namelijk een vertrek of een deel ervan dat bestemd is voor het verbruik van drank of voedsel, die zich over verschillende niveaus uitstrekt, dit besluit alleen van toepassing op de verbruiksruimte op één niveau, op voorwaarde dat op dat niveau dezelfde functies aangeboden worden als op de andere niveaus, zelfs als de totale voor het publiek toegankelijke oppervlakte groter is dan 400 m2."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-747301e303259c07cacebb35","quote":"De publiek toegankelijke oppervlakte van een gebouw bedraagt momenteel 270 m2. Er wordt een publiek toegankelijke uitbreiding van 150 m2 voorzien.\nIn het kader van deze verordening dienen de richtlijnen toegepast die van toepassing zijn op een constructie met een publiek toegankelijke oppervlakte van 420 m2."}],"actor":{"text":"Builders of works within the regulation's scope on publicly accessible buildings other than those of arts. 4 and 5.","evidenceIds":["e2"]},"action":{"text":"Make the new, rebuilt, renovated or extended publicly accessible parts comply according to the building's total publicly accessible area after the works.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"Above 400 m²: all such parts, wherever they are in the building.","evidenceIds":["e2"]},{"text":"400 m² or less: ground-floor parts; upper-floor parts unless a room on another floor or outdoor infrastructure fulfils the same function and complies.","evidenceIds":["e3"]}],"exceptions":[{"text":"Below 150 m²: only the access provisions apply (arts. 10 § 1, 12-14, 16, 18, 19, 22-25, 33), and not to renovation if compliance would need structurally disproportionate works.","evidenceIds":["e4"]},{"text":"Consumption spaces (food or drink) over several levels: compliance on one level offering the same functions suffices, even above 400 m² (art. 6, applied with arts. 33 and 34 § 1).","evidenceIds":["e5"]}],"quantities":[{"text":"Thresholds: 150 m² and 400 m² total publicly accessible area; the explanatory report's example adds an extension to the existing area (270 + 150 = 420 m²).","evidenceIds":["e2","e4","e6"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-3a3f6534…, p-f67cf335…) and rq-76326adb9a58a2e102b57bb7e05e13f8 (p-747301e3…, explanatory report). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 6's reference to 'met toepassing van artikelen 33 en 34, § 1' is read as meaning the relaxation is applied through the deviation and advice procedure; that reading was not confirmed.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea

- inputSha256: `55e3a9b905b5d0ab2ae7b1dcee060c3adc16ca2a82c4f536e8087f93262cb870`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-57e01124d1daf884e9b36514 (context), flemish-accessibility-decree-2009/p-a7f85be27beaafdecef4ff23 (cited), flemish-accessibility-decree-2009/p-61e007ed13630cd6201a5834 (cited), flemish-accessibility-decree-2009/p-9a9c7eaa35062c51bf5597aa (cited), flemish-accessibility-decree-2009/p-54842744d8de91a5d7ad57ee (cited), flemish-accessibility-decree-2009/p-daa8aa418e718cb4f2529b84 (cited), flemish-accessibility-decree-2009/p-13acc4fa0b9a3af231293971 (cited), flemish-accessibility-decree-2009/p-0135774c09fffb40faac79c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea","kind":"threshold","title":"Flemish accessibility regulation, art. 20 (version from 31 March 2011): stairs and landings are at least 125 cm wide between unfinished walls so that at least 100 cm free width remains between handrails after finishing; after at most 17 steps a landing at least 100 cm deep is needed; risers are at most 18 cm, treads at least 23 cm, twice the riser plus the tread between 57 and 63 cm, all steps as uniform as possible; handrails on both sides, continuing at landings and extending at least 40 cm horizontally; multi-family and student buildings of art. 5 with a lift meeting art. 21 need not apply this article","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-a7f85be27beaafdecef4ff23","quote":"Artikel 20. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-61e007ed13630cd6201a5834","quote":"§ 1. Over de volledige lengte van de trappen en ter hoogte van eventuele tussenbordessen moet voor een breedte van minstens 125 cm gezorgd worden, telkens gemeten tussen de onafgewerkte binnenmuren, indien aanwezig, zodat na afwerking van de eventuele wanden en tussen de leuningen een breedte van minstens 100 cm, vrij van obstakels, gegarandeerd wordt"},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9a9c7eaa35062c51bf5597aa","quote":"§ 2. Na ten hoogste 17 treden moet voor een tussenbordes van minstens 100 cm diep gezorgd worden."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-54842744d8de91a5d7ad57ee","quote":"De optrede mag hoogstens 18 cm meten en de aantrede moet minimaal 23 cm meten. De som van tweemaal de optrede en eenmaal de aantrede van elke trede moet tussen 57 cm en 63 cm bedragen of een veelvoud daarvan."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-54842744d8de91a5d7ad57ee","quote":"§ 3. Alle treden moeten over een zo gelijkvormig mogelijke op- en aantrede beschikken."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-daa8aa418e718cb4f2529b84","quote":"§ 4. Aan beide zijden van de trap moet een trapleuning aangebracht worden, die doorloopt ter hoogte van eventuele tussenbordessen. Voor het begin en aan het einde van de trap moet de trapleuning minstens 40 cm horizontaal verderlopen. Als de leuning in het ijle stopt, moet ze worden afgerond naar de grond of naar de wand."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-13acc4fa0b9a3af231293971","quote":"§ 5. Bij gebouwen als vermeld in artikel 5, eerste en tweede lid, moet niet voldaan worden aan de bepalingen van dit artikel, als het gebouw over een lift beschikt die voldoet aan de bepalingen van artikel 21."}],"actor":{"text":"Builders of stairs in works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Build stairs with the minimum widths, landings, step dimensions and double handrails of art. 20.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Buildings of art. 5, first and second subparagraphs (multi-family dwellings; rooming and student houses) need not comply if the building has a lift meeting art. 21.","evidenceIds":["e7"]}],"quantities":[{"text":"Width 125 cm shell / 100 cm between handrails; landing at least 100 cm deep after at most 17 steps; riser at most 18 cm; tread at least 23 cm; 2R + G between 57 and 63 cm (or a multiple); handrail extension at least 40 cm.","evidenceIds":["e2","e3","e4","e6"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-61e007ed…, p-9a9c7eaa…, p-54842744…, p-daa8aa41…, p-13acc4fa…); context passage p-a7f85be2… (art. 20 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Of een veelvoud daarvan' (or a multiple thereof) for the step formula is quoted as written; its practical meaning was not researched. Fire-safety and other stair rules (e.g. basic fire standards) may impose different values and were not read.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-9ef87052-acda-43e7-a6da-e50195bb3a26

- inputSha256: `351b80cb8915fc7512088e9b43e30da7725f8bd53a5c35cb026a8bc4d1e132b1`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-eb054a572a94415f41e95eab (context), flemish-accessibility-decree-2009/p-993e580853760d429472f999 (cited), flemish-accessibility-decree-2009/p-9e3e0fbc118e1d505e72d175 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ef87052-acda-43e7-a6da-e50195bb3a26","kind":"threshold","title":"Flemish accessibility regulation, art. 30 (version from 1 March 2010): shell dimensions of an adapted toilet are at least 1.70 by 2.25 m (finished at least 1.65 by 2.20 m); of an adapted shower room, with or without washbasin, at least 2.20 by 2.40 m (finished 2.15 by 2.35 m); of an adapted sanitary room with shower and toilet at least 2.40 by 2.45 m (finished 2.35 by 2.40 m); at these minimum sizes the door is placed in the short side","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-993e580853760d429472f999","quote":"Artikel 30. ( 01/03/2010 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-993e580853760d429472f999","quote":"De ruwbouwmaten van een aangepast toilet moeten minstens 1,70 meter op 2,25 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 1,65 meter op 2,20 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-993e580853760d429472f999","quote":"De ruwbouwmaten van een aangepaste doucheruimte, al dan niet met wastafel, moeten minstens 2,20 meter op 2,40 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,15 meter op 2,35 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-993e580853760d429472f999","quote":"De ruwbouwmaten van een aangepaste sanitaire voorziening met douche en toilet, al dan niet met wastafel, moeten minstens 2,40 meter op 2,45 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,35 meter op 2,40 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden."}],"actor":{"text":"Builders of adapted toilets and shower rooms in works within scope.","evidenceIds":["e2"]},"action":{"text":"Build adapted sanitary rooms with at least the shell and finished dimensions of art. 30, the door in the short side at the minimum sizes.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"Toilet 1.70 x 2.25 m shell / 1.65 x 2.20 m finished; shower room 2.20 x 2.40 / 2.15 x 2.35 m; shower with toilet 2.40 x 2.45 / 2.35 x 2.40 m.","evidenceIds":["e2","e3","e4"]}],"limitations":["Package rq-2a37569f944fddc9bee0bd87e459b267 (p-993e5808…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 31 allows deviations from these shell dimensions when the finished room meets the conditions listed there (see the next proposition). Fittings (grab rails, mirror, accessories) are not regulated in this article.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-accessibility-decree-2009 p-4e6a34cf6ec23c2011c86144 (context by lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2)

```text
Afdeling IV. Bepalingen met betrekking tot toegangen en deuropeningen (... - ...)
```

### flemish-accessibility-decree-2009 p-7f7a1f926ff3dc7c40f21ce6 (cited by lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2)

```text
Artikel 22. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 17.
Inhoud
```

### flemish-accessibility-decree-2009 p-2ef0e44ff55c68c369ffa050 (context by lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2)

```text
§ 1. Voor toegangen of deuropeningen moet, na afwerking, een vrije doorgangshoogte van minstens 2,09 meter gegarandeerd worden.
```

### flemish-accessibility-decree-2009 p-6d217b58a290960f84f697ce (cited by lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2)

```text
§ 2. De ruwbouwmaten van toegangen of deuropeningen moeten minstens 105 cm breed zijn, zodat na afwerking een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt.
Voor wat de ruwbouwmaten betreft van toegangsdeuren als vermeld in artikel 5 alinea 1, 2 en 3 kan een minimale breedte van 100 cm volstaan, mits na afwerking een vrije en vlakke doorgangsbreedte van minstens 85 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-7ff963a30fc70ab59fab7c1d (cited by lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2)

```text
Artikel 23. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 18.
Inhoud
Bij elke draaideur, moet er gezorgd worden voor een alternatieve toegang of deur, die niet draait. Deze verplichting geldt niet bij draaideuren die uitgerust zijn met mechanismen die het gebruik door personen met een handicap garanderen.
```

### flemish-accessibility-decree-2009 p-86f0b0050e99b656bfede429 (context by lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2)

```text
Artikel 24. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 19.
Inhoud
Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.
Het draaivlak van een deur moet vlak zijn.
Bij manueel te bedienen deuren moet de buitenste rand van de vrije en vlakke draairuimte aan de trekzijde van de deur, het draaivlak van de deur raken en moet de buitenste rand van de vrije en vlakke draairuimte aan de duwzijde van de deur, het gesloten deurvlak raken.
```

### flemish-accessibility-decree-2009 p-d7c4c50f28a807d814224a87 (context by lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe)

```text
HOOFDSTUK I. Definities (... - ...)
```

### flemish-accessibility-decree-2009 p-40e10803913d8acf2bec4341 (cited by lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe)

```text
Artikel 1. ( 01/01/2024 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 1.
Gewijzigd bij 12/05/2023 Besluit van de Vlaamse Regering tot vaststelling van een gewestelijke stedenbouwkundige verordening voor publiciteitsinrichtingen, tot wijziging van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening inzake toegankelijkheid en het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is en tot opheffing van diverse besluiten (citeeropschrift: "de Publiciteitsverordening van 12 mei 2023") 14.
Inhoud
In dit besluit wordt verstaan onder :
1° accommodatie : elk onderdeel van een toeristische verblijfsaccommodatie dat als aparte eenheid in zijn geheel voor tijdelijk verblijf wordt verhuurd, zoals, doch niet uitsluitend, eenpersoonskamers, tweepersoonskamers, slaapzalen, bungalows, chalets, vakantiestudio's en trekkershutten, ongeacht het aantal personen dat er gelijktijdig kan verblijven;
2° buiteninfrastructuur : het totaal van de onroerende voorzieningen in de openlucht;
3° ...;
4° doucheruimte : ruimte, bestemd voor het douchen, uitgerust met een douchezone;
5° douchezone : het gedeelte binnen de doucheruimte dat bestemd is voor het douchen;
6° functie : het feitelijke gebruik van een constructie of een gedeelte daarvan;
7° gesloten trappenhal : door wanden en deuren afgesloten ruimte waarin alleen een trap is ondergebracht;
8° gezondheidsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
9° handelingen : werkzaamheden, wijzigingen of activiteiten met ruimtelijke implicaties;
10° herbouwen : een constructie volledig afbreken, of meer dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
11° kamer : woning waarin één of meer van de volgende voorzieningen ontbreken en waarvan de bewoners voor deze voorzieningen afhankelijk zijn van de gemeenschappelijke ruimten in of aansluitend bij het gebouw waarvan de woning deel uitmaakt :
a) wc;
b) bad of douche;
```

### flemish-accessibility-decree-2009 p-c654d07146d207e486a0db04 (cited by lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe)

```text
c) kookgelegenheid;
12° kamerwoning : elk gebouw dat bestaat uit een of meer te huur gestelde of verhuurde kamers en gemeenschappelijke ruimtes;
13° meergezinswoningen : constructies of delen van constructies met meer dan twee wooneenheden;
14° onderwijsinstelling : een school, internaat, centrum voor volwassenenonderwijs of voor basiseducatie, centrum voor leerlingenbegeleiding, hogeschool, universiteit of onderzoeksinstelling, gefinancierd, gesubsidieerd of erkend door het Vlaams Ministerie van Onderwijs en Vorming, of gefinancierd, gesubsidieerd of erkend door het Vlaams ministerie van Wetenschap en Innovatie;
15° publiek toegankelijk : een ruimte die openstaat voor het publiek of bedoeld is voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de ruimtes die alleen toegankelijk zijn voor werknemers, alsook van de technische ruimtes en opslagruimtes die niet dienen als archiefruimte, en van de toegangen en deuropeningen, gangen en overlopen en niveauverschillen die uitsluitend naar die ruimtes leiden;
16° sanitair blok : geheel van sanitaire voorzieningen dat bestaat uit een of meer toiletten of uit een of meer douches;
17° strafinrichting : een constructie om gedetineerden in bewaring te stellen of in hechtenis te nemen;
18° studentengemeenschapshuis : elk gebouw of deel van een gebouw dat door een of meer personen integraal wordt gehuurd en (onder)verhuurd aan een of meer studenten;
19° studentenhuis : elk gebouw of deel van een gebouw waarin een of meer kamers te huur worden gesteld of worden verhuurd aan een of meer studenten, met inbegrip van de gemeenschappelijke ruimtes;
20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;
21° toeristische verblijfsaccommodatie : alle gebouwen waar personen, al dan niet om toeristische en eventueel professionele redenen, tijdelijk verblijven zonder dat ze in de bevolkingsregisters ingeschreven zijn;
22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;
23° transferzone : de vrije ruimte die nodig is om een zijdelingse of voorwaartse verplaatsing uit te voeren tussen rolstoel enerzijds, en toiletpot, douchezitje of pashokje anderzijds;
24° tussenbordes : een ruimte, vrij van obstakels, niveauverschillen of treden, die gebruikers een rustpunt biedt en rolstoelgebruikers bij hellingen toelaat van richting te veranderen;
25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;
26° vrije en vlakke doorgangsbreedte : een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden, die gebruikers toelaat zich zonder hinder in en langs constructies, delen van constructies of buiteninfrastructuren te verplaatsen;
27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;
28° welzijnsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en die activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van immigranten, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden, met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-accessibility-decree-2009 p-da6db485e37da0a5fae38768 (context by lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe)

```text
HOOFDSTUK II. Toepassingsgebied (... - ...)
```

### flemish-accessibility-decree-2009 p-2444e9624e1a0c87e4110dee (context by lk-177535e9-511c-4845-8301-6906772d0081)

```text
Artikel 8. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Opgeheven bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 7.
Inhoud
...
```

### flemish-accessibility-decree-2009 p-a3fdeaa6fc535c96101b8f9c (cited by lk-177535e9-511c-4845-8301-6906772d0081)

```text
Artikel 9. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 8.
Inhoud
Als de bestaande toegang tot de publiek toegankelijke delen van een constructie niet voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25 en als er geen handelingen aan die toegang gepland zijn, moet bij uitbreidings- of verbouwingswerken een toegang tot de publiek toegankelijke delen van de constructie die voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25, gegarandeerd worden. Onder andere als de geplande handelingen niet raken aan de gevel van de constructie of als het onmogelijk is een ontsluiting naar het openbaar domein te realiseren vanuit het deel waaraan handelingen uitgevoerd worden, kan met toepassing van artikel 33 en artikel 34, § 1, van die verplichting worden afgeweken.
```

### flemish-accessibility-decree-2009 p-90f8705c877880c34acf2e13 (context by lk-177535e9-511c-4845-8301-6906772d0081)

```text
Artikel 10. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 9.
Inhoud
```

### flemish-accessibility-decree-2009 p-4c73fd46a998767f32527b15 (cited by lk-177535e9-511c-4845-8301-6906772d0081)

```text
§ 1. Bij handelingen aan de bestaande toegang tot een publiek toegankelijke constructie of tot de publiek toegankelijke delen ervan, en in de gevallen, waarin artikel 9 van toepassing is, is dit besluit ook van toepassing op minstens één toegangspad dat leidt tot de toegang die aan de bepalingen van dit besluit voldoet en dat vertrekt vanaf het openbaar domein, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer.
```

### flemish-accessibility-decree-2009 p-fd18d83ac8d215753e56ce20 (cited by lk-177535e9-511c-4845-8301-6906772d0081)

```text
§ 2. Als de constructie over een eigen parkeervoorziening beschikt, is dit besluit ook van toepassing op minstens één toegangspad dat vertrekt vanaf de parkeervoorziening en leidt naar het toegangspad, vermeld in paragraaf 1 of naar de toegang die aan de bepalingen van dit besluit voldoet, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer.
```

### flemish-accessibility-decree-2009 p-c2044f0c61efd9cf1de57ad8 (context by lk-177535e9-511c-4845-8301-6906772d0081)

```text
HOOFDSTUK III. Normbepalingen (... - ...)
```

### flemish-accessibility-decree-2009 p-c923d2bd9794f11c6fff6787 (context by lk-177535e9-511c-4845-8301-6906772d0081)

```text
Artikel 8
Publiek toegankelijke toiletten of douches :
Als, en alleen als, er werken zijn aan de toiletten, moet er per sanitair blok 1 toilet voldoen aan de normen m.b.t. aangepaste toiletten (art. 30, § 1 en art. 31, 1° en 2°). Als, en alleen als, er werken zijn aan de douches, moet er per sanitair blok 1 douche voldoen aan de normen m.b.t. aangepaste douches (art. 30, §§ 2 en 3 en art. 31, 1°, 2° en 3°).
Indien er aparte toiletten of douches zijn voor enerzijds mannen en anderzijds vrouwen, moet telkens minstens 1 toilet of douche per soort voldoen aan de aangehaalde normen.
Voorbeeld :
Een groot kantoorgebouw van 1500 m2 wordt grondig verbouwd. Er zal ook nieuw sanitair voorzien worden. In elk sanitair blok dat voorzien wordt, zal tevens een aangepast toilet moeten voorzien worden.
In de oude wetgeving werd bepaald dat bij toiletten, die voor het publiek toegankelijk waren, minstens één toilet voor 'gehandicapten' moest worden voorzien. Er werd geen opsplitsing gemaakt tussen vrouwen- en herentoiletten. Over douches werd niets bepaald.
```

### flemish-accessibility-decree-2009 p-517bff10f93c16423852002a (cited by lk-177535e9-511c-4845-8301-6906772d0081)

```text
Artikel 9
Wanneer de bestaande toegang tot publiek toegankelijke delen van een constructie, niet voldoet aan de bepalingen inzake vrije doorgangshoogte (art. 12, § 2) en inzake toegangen en deuropeningen (art. 22 t.e.m. 25) en er geen vergunningsplichtige werken aan deze toegang gepland zijn, moet bij uitbreidings- of verbouwingswerken toch een toegang, die voldoet aan de bepalingen van art. 12, § 2 en 22 t.e.m. 25, tot de nieuwe publiek toegankelijke delen van de constructie gegarandeerd worden. In vele gevallen is het op deze manier immers mogelijk om (een deel van) het gebouw alsnog toegankelijk te maken. Het zou een gemiste kans zijn om in deze gevallen - via de uitbreidings- of verbouwingswerken - na te laten een toegankelijke toegang te creëren.
Indien evenwel deze bijkomende toegang niet kan zorgen voor een ontsluiting van het gebouw vanaf het openbaar domein, vervalt deze verplichting. Dit is bijvoorbeeld het geval bij volledig ingesloten rijwoningen, waar enkel achteraan iets bijgebouwd wordt of in geval van werken die nergens aan de gevel van het gebouw raken. Voor de volledigheid wordt opgemerkt dat bij nieuwbouw of herbouw de te creëren toegang vanzelfsprekend aan de bepalingen van dit besluit moet voldoen.
Voorbeeld 1 :
Er wordt voorzien in de aanbouw van 2 kamers achteraan een hotelgebouw. Indien het bestaande hotelgebouw niet beschikt over een toegang die voldoet aan de artikelen 12, § 2 en 22 t.e.m. 25 van de verordening en er ook geen werken worden uitgevoerd aan deze toegang, moet via de aanbouw minstens voorzien worden in een toegang naar de 2 nieuwe kamers die voldoet aan deze artikelen.
Voorbeeld 2 :
In een hotel worden verbouwingen aan de verandaruimte gepland. Indien het bestaande hotelgebouw niet beschikt over een toegang die voldoet aan de artikelen 12, § 2 en 22 t.e.m. 25 van de verordening en er ook geen werken worden uitgevoerd aan deze toegang, moet via de verandaruimte die verbouwd wordt een toegang gecreëerd worden die voldoet aan deze artikelen.
Op gegronde motivatie van de bouwheer kan door de vergunningverlenende overheid een afwijking op deze bepaling toegestaan worden. Het gaat hier om gevallen waarin bij de geplande uitbreidings- of verbouwingswerken geen toegang kan gecreëerd worden of waarbij het creëren van een toegang die voldoet aan de bepalingen van art 12, § 2 en 22 t.e.m. 25 geen enkele meerwaarde oplevert.
Voorbeeld 1 :
In een hotelgebouw worden verbouwingswerken gepland aan de ruimtes die zich bevinden op de tweede verdieping. Het hotel beschikt niet over een toegang die voldoet aan de vereisten van deze verordening. Voor deze verbouwingswerken kan de bouwheer gemotiveerd een afwijking aanvragen op de verplichting om een toegang te creëren via de verbouwde ruimtes.
Voorbeeld 2 :
In een hotel worden verbouwingen aan de verandaruimte gepland die zich aan de achterzijde van het hotelgebouw bevindt. Het bestaande hotelgebouw beschikt niet over een toegang die voldoet aan art. 12, § 2 en 22 t.e.m. 25 van de verordening en er zijn geen werken aan deze toegang gepland.
Als het in deze een ingesloten hotelgebouw (gelijkaardig aan een rijwoning) zou betreffen en er ten gevolge van het ingesloten karakter van het perceel geen aansluiting kan gevonden worden met het openbaar domein, kan de bouwheer met deze motivatie een afwijking vragen op de verplichting om via de verbouwing een toegang te creëren die voldoet aan de normen.
tekeningen: niet opgenomen
Ook in de oude wetgeving was het voor alle gebouwen verplicht te voorzien in één toegankelijke toegangsweg van de straat of van de parkeerruimten naar tenminste één ingang van het gebouw. Er was geen algemeen uitzonderingsartikel, zoals in de nieuwe regeling wordt voorzien, maar bij de algemene afwijkingsbepalingen stonden de normen met betrekking tot de toegang' uitdrukkelijk vermeld. Dit impliceerde dus, in tegenstelling tot de situatie onder de nieuwe regeling, dat steeds een afwijking diende aangevraagd te worden indien de bijkomende toegang niet kon zorgen voor een ontsluiting van het gebouw vanaf het openbaar domein.
In de verordening van het Brussels Hoofdstedelijk Gewest is, bijkomend aan het feit dat er steeds een toegankelijke toegangsweg moet zijn, bepaald dat het toegangspad voorzien moet zijn van schriftelijke markeringen, aangevuld met pictogrammen en/of gekleurde geleidelijnen, zodat personen met beperkte mobiliteit zich gemakkelijk kunnen oriënteren. Bijkomend moet de ondergrond voor een goede oriëntatie van slechtzienden en blinden zorgen. Deze bepalingen werden niet overgenomen omdat zij niet op plan afleesbaar zijn.
```

### flemish-accessibility-decree-2009 p-b699fd74a56cb3538681a80a (context by lk-177535e9-511c-4845-8301-6906772d0081)

```text
Artikel 10
Wanneer werken worden gepland aan een bestaande toegang, die vallen onder artikel 2, § 1, of men, overeenkomstig artikel 9 verplicht is een toegang te creëren, moet tevens voorzien worden in een toegangspad vanaf het openbaar domein tot aan de toegang in kwestie, dat voldoet aan de bepalingen van dit besluit. Indien de constructie over een eigen parkeergelegenheid beschikt, geldt in de gevallen waarin men verplicht wordt te voorzien in een toegangspad vanaf het openbaar domein, bijkomend de verplichting om één toegangspad vanaf de parkeergelegenheid naar het toegangspad vanaf het openbaar domein te voorzien. Elke bezoeker moet immers, via welk vervoermiddel zij of hij ook komt, het gebouw kunnen bereiken. Iemand die te voet of met het openbaar vervoer komt, moet het gebouw vanaf de straat of het openbaar domein kunnen bereiken. Een persoon die met de wagen komt, moet het gebouw kunnen bereiken vanaf de aangepaste parkeerplaats waar haar of zijn auto geparkeerd staat of vanaf het parkeerterrein indien zij of hij daar wordt afgezet. De paden die deel uitmaken van het openbaar domein worden uitgesloten van de toepassing van dit artikel omdat ze apart geregeld worden in het Besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer.
Ook in de oude wetgeving was het voor alle gebouwen verplicht te voorzien in één toegankelijke toegangsweg van de straat of van de parkeerruimten naar tenminste één ingang van het gebouw. De openbare wegen, die nu onder de bouwverordening inzake wegen voor voetgangersverkeer vallen, werden toen niet uitdrukkelijk uitgesloten.
```

### flemish-accessibility-decree-2009 p-3a3f6534a82398851bd1e4ce (cited by lk-2f13166b-45b8-43ee-9d52-a518c56edefe, lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 3. ( 21/09/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Inhoud
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies.
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale voor het publiek toegankelijke oppervlakte kleiner is dan of gelijk is aan 400m2, op :
1° de gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies;
2° de niet-gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies, tenzij een vertrek op een andere verdieping of buiteninfrastructuur eenzelfde functie vervult en voldoet aan de bepalingen van dit besluit.
Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-decree-2009 p-551ae266cc159814a4e1040d (cited by lk-2f13166b-45b8-43ee-9d52-a518c56edefe, lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 4. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 4.
Inhoud
```

### flemish-accessibility-decree-2009 p-3184c503b3c59c8b09e0be15 (cited by lk-2f13166b-45b8-43ee-9d52-a518c56edefe)

```text
§ 1. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, ongeacht het aantal toeristen dat er gelijktijdig kan verblijven, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke accommodatie.
```

### flemish-accessibility-decree-2009 p-44e2d38f245e10de83fc363a (cited by lk-2f13166b-45b8-43ee-9d52-a518c56edefe)

```text
§ 2. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen maximaal tien accommodaties beschikbaar zijn, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke publiek toegankelijke verbruiksruimtes van meer dan 150 m2, de niet-gelijkvloerse delen van deze ruimtes meegerekend. Het bijhorend sanitair evenals de weg ernaar toe dienen in dit geval eveneens te voldoen aan dit besluit. De niet-gelijkvloerse delen dienen niet te voldoen indien de ruimtes op een andere verdieping of buiteninfrastructuur eenzelfde functie vervullen en voldoen aan de bepalingen van dit besluit.
```

### flemish-accessibility-decree-2009 p-e8e12dbf0bda2ff645617d8f (cited by lk-2f13166b-45b8-43ee-9d52-a518c56edefe)

```text
§ 3. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, moet minstens vier procent van elke accommodatievorm waaraan handelingen worden uitgevoerd, met een minimum van één, berekend op het totaal aantal accommodaties van die vorm na de handelingen, eveneens voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van een bepaalde vorm minder bedraagt dan vier procent van het totale aantal accommodaties van die vorm na de handelingen, beperkt deze verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van die bepaalde vorm, in die zin dat de genoemde accommodaties alle moeten voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32.
```

### flemish-accessibility-decree-2009 p-cca9febd024cd0b9146580a3 (context by lk-2f13166b-45b8-43ee-9d52-a518c56edefe, lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 5. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 5.
Inhoud
Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid. »
Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden.
```

### flemish-accessibility-decree-2009 p-bfb4534860a7539f4c902a30 (cited by lk-2f13166b-45b8-43ee-9d52-a518c56edefe, lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
Artikel 31/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 26.
Inhoud
Een doucheruimte is pas aangepast als het een vlakke drempelloze ruimte is en als de ruimte voorzien is van een vrije en vlakke draairuimte.
De douchezone moet bovendien een slipvrij oppervlak hebben, dat gelijkloopt met de vloer en dat maximaal twee procent helt.
```

### flemish-accessibility-decree-2009 p-07fe64a6637a6adf5c32b65a (cited by lk-2f13166b-45b8-43ee-9d52-a518c56edefe, lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
Artikel 32. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 27.
Inhoud
Het toilet, de wastafel en de doucheruimte die ter beschikking staan van de gebruiker van een aangepaste accommodatie, als vermeld in artikel 4, moeten aan de bepalingen van dit hoofdstuk voldoen.
Als de aangepaste accommodatie een vakantiewoning betreft, moet vlak bij de ingang van de vakantiewoning in een aangepaste parkeerplaats worden voorzien, overeenkomstig artikel 27.
```

### flemish-accessibility-decree-2009 p-ed61e8530f5bd640a702a7b3 (context by lk-2f13166b-45b8-43ee-9d52-a518c56edefe)

```text
Afdeling VIII. Bepalingen met betrekking tot afwijkingen en advisering (... - ...)
```

### flemish-accessibility-decree-2009 p-993e580853760d429472f999 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 30. ( 01/03/2010 - ... )
De ruwbouwmaten van een aangepast toilet moeten minstens 1,70 meter op 2,25 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 1,65 meter op 2,20 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
De ruwbouwmaten van een aangepaste doucheruimte, al dan niet met wastafel, moeten minstens 2,20 meter op 2,40 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,15 meter op 2,35 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
De ruwbouwmaten van een aangepaste sanitaire voorziening met douche en toilet, al dan niet met wastafel, moeten minstens 2,40 meter op 2,45 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,35 meter op 2,40 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
```

### flemish-accessibility-decree-2009 p-9e3e0fbc118e1d505e72d175 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 31. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 25.
Inhoud
In de aanvraag kunnen afwijkingen van de ruwbouwmaten, vermeld in artikel 30, worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de sanitaire ruimte aan de volgende voorwaarden is voldaan :
1° ter hoogte van de wastafel, de toiletpot en de douchezone is een vrije en vlakke draairuimte. De ruimte onder de aangepaste wastafel mag meegerekend worden voor de bepaling van de vrije en vlakke draairuimte;
2° in een aangepast toilet :
a) moet voor de toiletpot en na de afwerking en inrichting van de ruimte een vrije afstand van minstens 120 cm gegarandeerd zijn;
b) moet minstens aan één zijde van de toiletpot een vrije transferzone van minstens 90 cm zijn;
c) moet de vrije doorgang tussen de toiletpot en de wastafel minstens 90 cm breed zijn;
d) moet de afstand van de voorzijde van de toiletpot tot tegen de achterliggende wand minstens 70 cm bedragen;
e) moet een wastafel aangebracht zijn waaronder een ruimte is van minstens 70 cm hoog, minstens 90 cm breed en minstens 60 cm diep. Als de wastafel in een inwendige hoek is geplaatst, moet de afstand tussen de as van de wastafel en de inwendige hoek minstens 50 cm bedragen;
3° in een aangepaste doucheruimte :
a) moet de vloer van de douchezone drempelloos aansluiten op de vloer van de doucheruimte;
b) mag de vloer van de douchezone hoogstens twee procent hellen;
c) moet het vloeroppervlak van de douchezone na de afwerking van de wanden minstens 120 cm op 120 cm bedragen;
d) moet een douchezitje van minstens 45 cm diep en 40 cm breed aanwezig zijn. Als het douchezitje in een inwendige hoek is geplaatst, moet de afstand tussen de as van het douchezitje en de inwendige hoek minstens 45 cm bedragen;
e) moet aan minstens één zijde van het douchezitje een vrije transferzone van minstens 90 cm zijn;
f) moet aan de voorzijde van het douchezitje een vrije ruimte van minstens 120 cm zijn;
```

### flemish-accessibility-decree-2009 p-321419fc5d1224222f694006 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
g) moet de douchekraan aangebracht worden op een afstand tussen 45 cm en 55 cm van de wand waartegen het douchezitje geplaatst is.
```

### flemish-accessibility-decree-2009 p-7ced3cdbb51348764a7e4a83 (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
Artikel 29/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 24.
Inhoud
Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
```

### flemish-accessibility-decree-2009 p-eb054a572a94415f41e95eab (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 29/2. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 24.
Inhoud
Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-99e80ad55e8e5882f8b41f70 (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
In hoofdstuk III, afdeling VII van hetzelfde besluit worden een artikelen 29/1 en 29/2 ingevoegd, die luiden als volgt :
« Art. 29/1. Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
Art. 29/2. Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9508f0af3289a1784984b243 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
In artikel 31, 3°, van hetzelfde besluit wordt g) vervangen door wat volgt :
« g) moet de douchekraan aangebracht worden op een afstand tussen 45 cm en 55 cm van de wand waartegen het douchezitje geplaatst is ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-932e41df9e6488cd285feb01 (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
In hetzelfde besluit wordt een artikel 31/1 ingevoegd, dat luidt als volgt :
« Art. 31/1. Een doucheruimte is pas aangepast als het een vlakke drempelloze ruimte is en als de ruimte voorzien is van een vrije en vlakke draairuimte.
De douchezone moet bovendien een slipvrij oppervlak hebben, dat gelijkloopt met de vloer en dat maximaal twee procent helt. »
```

### flemish-accessibility-amendment-decree-2011-02-18 p-3bd66f4bffcc67de75d633cb (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 8 van artikel 19 wordt opgeheven, omdat het niets toevoegt aan wat reeds staat in § 3 en de nieuwe § 2 (dat nu ook van toepassing is op combinaties van hellingen met gelijk hellingspercentage).
Er is hier dan ook absoluut geen sprake van een verstrenging, zoals de VLACORO stelt, gezien § 2 voortaan ook regelt wat in § 8 stond.
Artikel 15
De toevoeging « gemeten tussen de onafgewerkte binnenmuren » in artikel 20 deed verkeerdelijk de indruk ontstaan dat de verplichting van een doorgang zonder obstakels enkel zou gelden voor binnentrappen en niet voor buitentrappen. Deze indruk leefde blijkbaar ook bij de VLACORO, die deze wijziging bijgevolg als een verstrenging beschouwt. Het is evenwel louter een verduidelijking van de bedoeling, die van bij het begin achter deze bepaling zat.
De term « vrije en vlakke doorgangsbreedte » bleek daarenboven niet bruikbaar in het geval van trappen. In de definities staat immers dat het hierbij gaat over « een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden,... », terwijl een trap per definitie 'treden' heeft. De formulering werd dan ook enigszins aangepast.
In § 3 van artikel 20 wordt daarenboven verduidelijkt dat de som van tweemaal de optrede en eenmaal de aantrede van een trede ook een veelvoud mag zijn van het opgegeven getal 'tussen 57 cm en 63 cm'. Deze mogelijkheid was overigens al opgenomen in het verslag aan de Vlaamse Regering.
Er wordt tenslotte een laatste paragraaf aan dit artikel toegevoegd, die een vrijstelling inbouwt van de verplichtingen m.b.t. trappen in geval van meergezinswoningen en kamerwoningen/ studentenhuizen/studentengemeenschapshuizen, wanneer er minstens een toegankelijke lift, conform artikel 21 aanwezig is, omdat de nodige oppervlakte voor beiden samen te zeer de beschikbare oppervlakte voor bewoning kan hypothekeren, vooral in smalle woningen en bij aanwezigheid van een lift, trappen sowieso minder frequent gebruikt worden.
Artikel 16
In artikel 21, § 2 wordt « liftdeur » vervangen door « lifttoegang » zodat ook bijplateauliften, die vaak geen deur hebben, bij de instap- en uitstapzone een vrije en vlakke draairuimte verzekerd wordt. De VLACORO ziet dit als een verstrenging. Het zou echter weinig logisch zijn een dergelijke vrije draairuimte te eisen voor klassieke liften, doch niet voor 'plateauliften', die doorgaans net geïnstalleerd worden voor personen met een beperkte mobiliteit (de groep die belang heeft bij de aanwezigheid van een vrije draairuimte) om kleine niveauverschillen te kunnen opvangen.
Artikel 17
In artikel 22, § 1 wordt verduidelijkt dat de aangegeven maat een afwerkingsmaat is. Het onderscheid tussen ruwbouwmaten enerzijds en afwerkingsmaten anderzijds is van groot belang. De ruwbouwmaten zijn noodzakelijk omdat enkel deze maten aangeduid worden op de plannen, die bij een bouwaanvraag gevoegd worden. De afwerkingsmaten zijn noodzakelijk omdat deze doorslaggevend zijn voor de effectieve graad van toegankelijkheid van een constructie. Deze wijziging kan niet beschouwd worden als een verstrenging, zoals de VLACORO onterecht stelt, maar als een verduidelijking. De visie dat het oorspronkelijk een ruwbouwmaat betrof, vond net zomin steun in de tekst van de verordening, als de visie dat het een afwerkingsmaat betrof.
Daarenboven wordt de minimumhoogte van de deur met 1 centimeter verlaagd, gezien 2,09 meter de standaardhoogte zou zijn.
Artikel 18
In het belang van consistent woordgebruik wordt in artikel 23 'personen met een beperking' vervangen door personen met een handicap'.
Artikel 19
De mogelijkheid in artikel 24 van overlappende vrije en vlakke draairuimtes werd onterecht beperkt tot gebouwen, als vermeld in artikel 5, alinea's 1 en 2. Deze onterechte beperking wordt bij deze opgeheven. Daarenboven heeft het weinig zin dezelfde eisen te stellen voor deuren of toegangen, die leiden tot trappenhallen, gezien mensen met een rolstoel hier normaal gezien geen gebruik van maken. Daarom werd voor deze deuren uitdrukkelijk in een uitzondering voorzien.
Net zoals in artikel 19, § 3 van het besluit, dient ook toegevoegd dat de vrije en vlakke draairuimte wel mag hellen in functie van de afwatering, doch dit is de enige toegestane helling. Strikt gezien worden niveauverschillen van minder dan 4 % volgens deze verordening niet beschouwd als een helling. Een dergelijk stijgingspercentage in de vrije en vlakke draairuimte kan uiteraard niet. Een rolstoelgebruiker zou immers, eens aangekomen aan de deur die moet bediend worden, terug achteruit kunnen rollen. De VLACORO beschouwt deze wijziging als een verstrenging (waarschijnlijk om de boven aangehaalde reden dat niveauverschillen van minder dan 4 % niet als hellingen beschouwd worden), doch anderzijds deed de formulering 'vrije en vlakke' (= vrij van niveauverschillen volgens de definitie) draairuimte aanvankelijk vermoeden dat deze draairuimte helemaal niet kon hellen. Men zou bijgevolg evengoed kunnen stellen dat het een versoepeling betreft gezien de draairuimte voortaan wel kan hellen, voor zover dit nodig is voor de afwatering.
Artikel 20
Ruwbouwmaat- en afwerkingsmaat werden in artikel 25 verkeerdelijk omgewisseld. De tekening in het verslag aan de Vlaamse Regering geeft wel de juiste bedoeling aan.
Daarenboven heeft het, net als in artikel 24, weinig zin dezelfde eisen te stellen voor deuren of toegangen, die leiden tot trappenhallen, gezien mensen met een rolstoel hier normaal gezien geen gebruik van maken. Daarom werd ook hier voor deze deuren uitdrukkelijk in een uitzondering voorzien.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-e0c76b3c25d6654fc2586c7e (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7; excerpt; retrieve the complete passage with source.passages)

```text
[... 6282 characters before]
tting recht te zetten. Bij doucheruimtes dient daarenboven niet verwezen te worden naar 2° van artikel 31, gezien dit enkel bepalingen m.b.t. toiletten bevat. Tot slot dient bij doucheruimtes nog verwezen te worden naar het nieuwe artikel 31/1, dat de normbepalingen m.b.t. doucheruimtes uit de definities heeft gehaald.
In het derde lid vervolgens wordt een gelijkaardige versoepeling ingebouwd als in artikel 29/1 voor pashokjes of kleedruimtes. Bij aparte toiletten of doucheruimtes voor mannen en vrouwen werd immers een aangepast toilet of doucheruimte geëist zowel bij de mannen als bij de vrouwen. De wijziging maakt het mogelijk slechts 1 toegankelijk toilet of doucheruimte te voorzien, zowel voor mannen als voor vrouwen bestemd, op voorwaarde dat dit aangepast toilet of doucheruimte zich dan in een neutrale zone bevindt. Wat absoluut uit de boze is is dat een man naar een toilet of doucheruimte moet, gelegen in een zone, die voor de rest volledig bestemd is voor vrouwen of omgekeerd. Er wordt ook een verwijzing toegevoegd naar artikel 12. Dit volgt logisch al uit de leden 1 en 2 van dit artikel, doch dient toegevoegd voor de volledigheid.
Artikel 25
De verplichting in artikel 31, 3°, g) om een douchekraan op maximum 55 cm van de wand tegen het douchezitje te plaatsen, was weinig zinvol, zonder opgave van een minimale afstand van deze kraan tot het douchezitje. Immers ook een kraan die te dicht bij de wand van het douchezitje geplaatst is, leidt tot oncomfortabele situaties. Er wordt thans toegevoegd dat deze douchekraan ook minstens 45 cm ten opzichte van de wand tegen het douchezitje moet aangebracht worden. Deze logische aanvulling is volgens de VLACORO een verstrenging. Het lijkt evenwel weinig zinvol een douchezitje te voorzien, dat speciaal voor personen met een beperkte mobiliteit bedoeld is, dat dan niet bruikbaar is omdat de kraan verkeerd geplaatst is. Deze verduidelijking in de verordening brengt geen enkele meerkost voor de bouwheer met zich mee.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-e946f55b3ff9fb51d4302c9e (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7; excerpt; retrieve the complete passage with source.passages)

```text
Afbeelding: niet opgenomen
Artikel 26
Het was nodig een extra bepaling, met name artikel 31/1, toe te voegen om de normbepalingen die nog in de definities stonden van « doucheruimte » en « douchezone » en daar bijgevolg niet thuishoorden, op hun juiste plaats te zetten.
Artikel 27
Artikel 32 spreekt van « kamers of verblijfsaccommodatie », terwijl het in artikel 4, het enige geval waarin sprake is van « aangepast » in de zin van artikel 32, enkel kan gaan om « accommodaties », als onderdeel van « een gebouw, bestemd voor toeristische verblijfsaccommodatie ». In dit artikel 4 werd bewust niet gekozen voor « kamer » omdat dit te beperkend is, wil men ook bungalows, slaapzalen, e.d. vatten. De terminologie dient dan ook aangepast aan deze van artikel 4.
Daarenboven wordt voor de duidelijkheid in het tweede lid toegevoegd dat het gaat over aangepaste parkeerplaatsen, in de zin van artikel 27.
Artikel 28
Analoog aan artikel 34, § 1 wordt ook aan artikel 33 toegevoegd dat aan de adviesvereiste kan worden voorbijgegaan, indien dit advies langer dan 30 dagen op zich laat wachten.
Artikel 29
Het tekstgedeelte van artikel 34, § 1 en § 2 dat stelt dat aan de adviesvereiste kan worden voorbijgegaan, als het advies langer dan 30 dagen op zich laat wachten, wordt aangepast aan de bewoording van de Vlaamse Codex Ruimtelijke Ordening, zoals gevraagd door de VVSG.
In de vorige versie voorzag dit voorontwerp van wijzigingsbesluit tevens een § 3, dat de vergunningsaanvrager een extra kans gaf om alsnog een advies aan te vragen, indien hij dit bij aanvang over het hoofd had gezien, zolang de termijnen uit de Vlaamse Codex Ruimtelijke Ordening m.b.t. de behandelingen van stedenbouwkundige aanvragen maar gerespecteerd bleven. De VVSG merkte evenwel terecht op dat dit in de praktijk waarschijnlijk weinig soelaas zal brengen, gezien de krappe termijn die vaak rest tussen het moment dat de gemeente vaststelt dat het advies ontbreekt en de uiterste behandelingstermijn van het dossier, met de nodige druk tot gevolg naar de adviesverlenende instanties en de gemeenten toe. Daarenboven is het niet opportuun om die kans om het dossier later in de procedure te vervolledigen enkel te voorzien voor het toegankelijkheidsadvies, en niet voor andere stukken die bij het dossier moeten zitten.
Artikel 30
Er wordt een extra artikel 35/1 onder hoofdstuk IV. Wijziging, overgangs- en slotbepalingen ingevoegd, dat een tijdelijke versoepeling inhoudt op artikel 5, voor meergezinswoningen enerzijds en anderzijds kamerwoningen, studentenhuizen en studentengemeenschapshuizen (deels tegemoet komend aan een opmerking van de VLACORO), waar een vergunning voor aangevraagd wordt voor 1 januari 2013. Tot zo lang dienen :
- enkel meergezinswoningen met toegangsdeuren tot wooneenheden op meer dan 3 niveaus (in plaats van 2 niveaus) en met minstens 6 wooneenheden
- en kamerwoningen, studentenhuizen en studentengemeenschapshuizen met toegangsdeuren tot wooneenheden op meer dan 3 niveaus en minstens 20 kamers
te voldoen aan de artikelen 15, 16 en 18 tot en met 26 van de verordening, dit zijn de bepalingen m.b.t. gangen, niveauverschillen (en meer in het bijzonder liften), trappen en deuren. Het blijkt immers voor bepaalde sectoren, en dan vooral voor wat betreft de sociale huisvestingssector, bijzonder moeilijk om eerder aan deze bepalingen te voldoen. Het ontwerptraject neemt vaak meerdere jaren in beslag. Voor veel dossiers die nog in de ontwerpfase zitten (en die vaak aanving lang voor de verordening van kracht werd), werd pas een lift voorzien vanaf de derde verdieping. De verordening onverkort toepassen zou betekenen dat veel van deze ontwerpen volledig hertekend moeten worden. De overgangsmaatregel geldt evenwel niet voor de gelijkvloerse verdieping. Hierop blijven alle bepalingen van de verordening kracht, zodra er voor meergezinswoningen enerzijds toegangsdeuren zijn tot wooneenheden op meer dan 2 niveaus en met minstens 6 wooneenheden, en er voor kamerwoningen, studentenhuizen en studentengemeenschapshuizen anderzijds toegangsdeuren zijn tot wooneenheden op meer dan 2 niveaus en met minstens 20 kamers conform artikel 5.
Een zelfde bepaling wordt ingevoerd in § 2 voor gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap en strafinrichtingen, met toegangsdeuren tot wooneenheden op meer dan 3 niveaus en minstens 20 kamers, als er nog geen lift aanwezig is. Is er wel een lift aanwezig in deze gebouwen van minder dan 3 niveaus, blijven alle bepalingen (ook deze van artikel 15, 16 en 19 tot en met 26) van de verordening onverkort van kracht.
Artikel 31
Zoals artikel 37 thans luidt, worden enkel gemeentelijke en provinciale stedenbouwkundige verordeningen uit het verleden m.b.t. toegankelijkheid als onbestaande beschouwd, terwijl uit de oorspronkelijke memorie van toelichting ook reeds bleek dat men het in het geheel niet wenselijk vond dat verschillende regelgeving m.b.t. dezelfde materie naast elkaar zou blijven bestaan. Daarom wordt verduidelijkt, toepassing makend van de mogelijkheid, geboden door artikel 2.3.2, § 1 en § 2 van de Vlaamse Codex Ruimtelijke Ordening, dat ook toekomstige gemeentelijke en provinciale stedenbouwkundige verordeningen m.b.t. toegankelijkheid geen bestaansrecht hebben.
De VLACORO, de VVP en de VVSG vragen een afschaffing van het artikel 37 omdat dit het subsidiariteitsprincipe in gedrang brengt, volgens het welk gemeenten en provincies de Vlaamse regelgeving kunnen uitbreiden of inhoudelijk aanvullen. Een volledige afschaffing van artikel 37 is echter niet wenselijk onder andere omwille van de onzekerheid in dit geval m.b.t. het lot van vroegere lokale verordeningen in deze materie. Het artikel diende wel aangepast omwille van conformiteit met de Vlaamse Codex Ruimtelijke Ordening. Artikel 2.3.2., § 1 van deze Co
[... 693 more characters]
```

### flemish-accessibility-decree-2009 p-bec8aba7c02d88314b89a6c2 (context by lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30)

```text
Afdeling VI. Bepalingen met betrekking tot vaste inrichtingselementen (... - ...)
```

### flemish-accessibility-decree-2009 p-810cfa1fc32597900b8093c2 (cited by lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30)

```text
Artikel 28. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 22.
Inhoud
Als een vast inrichtingselement met het oog op het onthaal van het publiek of een daarmee gelijkgestelde constructie wordt aangebracht, moet vóór dat element voor een vrije en vlakke draairuimte worden gezorgd.
Aan alle elementen als vermeld in het eerste lid moet een verlaagd gedeelte aangebracht worden. De hoogte tot de bovenzijde van het verlaagde gedeelte bedraagt hoogstens 80 cm. Onder het verlaagde gedeelte moet een opening zijn van minstens 70 cm hoog, minstens 90 cm breed en minstens 60 cm diep.
```

### flemish-accessibility-decree-2009 p-f561bdab6903847be5c6061d (cited by lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30)

```text
Artikel 29. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 23.
Inhoud
Bij handelingen aan binnen- of buitenruimtes met vaste inrichtingselementen die dienst doen als zitplaatsen voor toeschouwers of toehoorders, moeten minstens twee vrije ruimtes gereserveerd worden voor personen met een handicap in elke ruimte met minder dan vijftig zitplaatsen waar een voorstelling wordt aangeboden. Elk van die vrije ruimtes moet minstens 90 cm breed en minstens 140 cm diep zijn en moet zich bevinden op een vloer zonder niveauverschillen of hellingen. Op het toegangspad naar die vrije ruimtes en eraan grenzend moet in een vrije en vlakke draairuimte voorzien worden.
Vanaf vijftig zitplaatsen en voor elke extra groep van vijftig zitplaatsen moet bijkomend voor minstens één extra vrije ruimte als vermeld in het eerste lid, gezorgd worden.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen minder bedraagt dan de te reserveren vrije ruimtes voor personen met een handicap als vermeld in het eerste en tweede lid, beperkt die verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen.
```

### flemish-accessibility-decree-2009 p-f06e1162a7e6fdb8df7d8e04 (context by lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30)

```text
Afdeling VII. Bepalingen met betrekking tot het aangepast karakter van constructies of delen van constructies (... - ...)
```

### flemish-accessibility-decree-2009 p-2fc6d698147274b9ffa259d4 (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
Artikel 18. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 13.
Inhoud
Niveauverschillen tot en met 18 cm moeten, zowel binnen als buiten, minstens met een helling overbrugd worden, met uitzondering van niveauverschillen tot twee cm in buitenruimtes of niveauverschillen tot twee cm bij een overgang tussen binnen- en buitenruimtes.
Niveauverschillen van meer dan 18 cm moeten overbrugd worden, ofwel met een trap in combinatie met een helling, ofwel met een trap in combinatie met een lift, ofwel met een helling in combinatie met een lift.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag een afwijking van de verplichting tot het plaatsen van een lift worden opgenomen onder andere als in het aanvraagdossier gemotiveerd aangetoond wordt dat de aanvraag over een gebouw, bestemd voor industrie en ambacht, gaat, dat een of meer ruimtes op de gelijkvloerse verdieping eenzelfde functie hebben als de ruimtes op een andere verdieping die door het ontbreken van de lift ontoegankelijk zijn, en dat de totale oppervlakte die door de afwijking ontoegankelijk blijft, beperkt is tot ten hoogste vijfentwintig procent van de totale publiek toegankelijke oppervlakte.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag ook een afwijking op de verplichting tot het plaatsen van een lift worden opgenomen als in het aanvraagdossier aangetoond wordt dat de aanvraag over een gebouw bestemd voor toeristische verblijfsaccommodatie gaat en dat het gebouw na de handelingen twee of minder dan twee bouwlagen bevat en na de handelingen maximaal tien accommodaties beschikbaar zijn.
```

### flemish-accessibility-decree-2009 p-e901ca6de65d3720504d90cf (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
Artikel 19. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 14.
Inhoud
```

### flemish-accessibility-decree-2009 p-be0c2ed5a4484493760d1af9 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 1. Het hellingspercentage bedraagt hoogstens :
1° tien procent bij niveauverschillen tot 10 cm, of in geval van buitenruimtes bij niveauverschillen van 2 tot en met 10 cm;
2° 8,3 procent bij niveauverschillen van 10 cm tot 25 cm;
3° 6,25 procent bij niveauverschillen van 25 cm tot 50 cm;
4° vijf procent bij niveauverschillen van 50 cm of groter.
```

### flemish-accessibility-decree-2009 p-8d12777cea291e64fd03e54b (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 2. Een combinatie van hellingen is toegestaan op voorwaarde dat gezorgd wordt voor een tussenbordes van 120 cm op 150 cm ter hoogte van de overgang. Als een combinatie van hellingen gepaard gaat met een verandering van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist.
```

### flemish-accessibility-decree-2009 p-be11a7ec360ddb31e76f1558 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 3. Bij hellingen met een hellingspercentage van meer dan vier procent moet zowel bovenaan als onderaan voor een vrije en vlakke draairuimte worden gezorgd. Die draairuimte mag maximaal twee procent in één richting hellen met het oog op de afwatering.
```

### flemish-accessibility-decree-2009 p-ff468d1449966fa5a17721d4 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 4. Bij een overbrugging van een niveauverschil van meer dan 50 cm of een helling van meer dan 10 m met een hellingspercentage van meer dan vier procent, moet voor een tussenbordes van 120 cm op 150 cm gezorgd worden. Als de helling verandert van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist.
```

### flemish-accessibility-decree-2009 p-6644d00d5e8080bfa1aef829 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 5. De breedte van een helling met een hellingspercentage van meer dan vier procent bedraagt minstens 145 cm, zodat na de afwerking van de eventuele wanden en met inbegrip van de ruimte voor eventuele plinten en leuningen een vrije en vlakke doorgangsbreedte van minstens 120 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-6432ef009f6f7db2fb976c9a (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 6. In de aanvraag kunnen afwijkingen worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de eventuele wanden een vrije en vlakke doorgangsbreedte, gemeten tussen de afgewerkte wanden en met inbegrip van eventuele leuningen en plinten, van minstens 120 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-e3fe57da0147dcb09d52659d (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 7. Als een helling een niveauverschil van meer dan 10 cm overbrugt, moet aan de open zijkanten van de helling en aan de eventuele tussenbordessen over de volledige lengte van de helling voor een afrijdbeveiliging van minstens 5 cm hoogte gezorgd worden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-bda3afa5dcc2f4aaaf814674 (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
In artikel 18 van hetzelfde besluit worden het derde en het vierde lid vervangen door wat volgt :
« Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag een afwijking van de verplichting tot het plaatsen van een lift worden opgenomen onder andere als in het aanvraagdossier gemotiveerd aangetoond wordt dat de aanvraag over een gebouw, bestemd voor industrie en ambacht, gaat, dat een of meer ruimtes op de gelijkvloerse verdieping eenzelfde functie hebben als de ruimtes op een andere verdieping die door het ontbreken van de lift ontoegankelijk zijn, en dat de totale oppervlakte die door de afwijking ontoegankelijk blijft, beperkt is tot ten hoogste vijfentwintig procent van de totale publiek toegankelijke oppervlakte.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag ook een afwijking op de verplichting tot het plaatsen van een lift worden opgenomen als in het aanvraagdossier aangetoond wordt dat de aanvraag over een gebouw bestemd voor toeristische verblijfsaccommodatie gaat en dat het gebouw na de handelingen twee of minder dan twee bouwlagen bevat en na de handelingen maximaal tien accommodaties beschikbaar zijn.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-6664929ddefdac58ac2a747a (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
In artikel 19 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° paragraaf 2 tot en met 4 worden vervangen door wat volgt :
« § 2. Een combinatie van hellingen is toegestaan op voorwaarde dat gezorgd wordt voor een tussenbordes van 120 cm op 150 cm ter hoogte van de overgang. Als een combinatie van hellingen gepaard gaat met een verandering van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4cfeb4f89b4d15a620c09e6a (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 3. Bij hellingen met een hellingspercentage van meer dan vier procent moet zowel bovenaan als onderaan voor een vrije en vlakke draairuimte worden gezorgd. Die draairuimte mag maximaal twee procent in één richting hellen met het oog op de afwatering.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-dcb101dc13d8ffd1a32f2aa7 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 4. Bij een overbrugging van een niveauverschil van meer dan 50 cm of een helling van meer dan 10 m met een hellingspercentage van meer dan vier procent, moet voor een tussenbordes van 120 cm op 150 cm gezorgd worden. Als de helling verandert van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist. »;
2° paragraaf 8 wordt opgeheven.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-895be6171eb9902b27b7f7cc (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
In artikel 20 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° paragraaf 1 wordt vervangen door wat volgt :
« § 1. Over de volledige lengte van de trappen en ter hoogte van eventuele tussenbordessen moet voor een breedte van minstens 125 cm gezorgd worden, telkens gemeten tussen de onafgewerkte binnenmuren, indien aanwezig, zodat na afwerking van de eventuele wanden en tussen de leuningen een breedte van minstens 100 cm, vrij van obstakels, gegarandeerd wordt, wat gebruikers toelaat zich zonder hinder via de trap te verplaatsen. »;
2° aan paragraaf 3 worden de woorden « of een veelvoud daarvan » toegevoegd.
3° er wordt een paragraaf 5 toegevoegd, die luidt als volgt :
« § 5. Bij gebouwen als vermeld in artikel 5, eerste en tweede lid, moet niet voldaan worden aan de bepalingen van dit artikel, als het gebouw over een lift beschikt die voldoet aan de bepalingen van artikel 21.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-65a320bb2363c1e9799ab548 (context by lk-76fc1da8-663a-4987-a20d-08fe75007586; excerpt; retrieve the complete passage with source.passages)

```text
Omdat het niet consistent gebruik van de termen « kamers » en « wooneenheden » voor onduidelijkheid zorgde, wordt met dit artikel voor wat betreft kamerwoningen, studentenhuizen of studentengemeenschapshuizen elke verwijzing naar « wooneenheden » verwijderd en vervangen door een verwijzing naar « kamers », gezien deze gebouwen, per definitie, enkel samengesteld kunnen zijn uit « kamers » en wordt voor wat betreft gezondheidsinstellingen en welzijnsinstellingen elke verwijzing naar « kamers » opengetrokken naar « kamers of wooneenheden », gezien voor dergelijke instellingen beide woonvormen mogelijk zijn.
Daarenboven wordt verduidelijkt dat dit artikel enkel van toepassing is op gezondheidsinstellingen en welzijnsinstellingen met kamers of wooneenheden. Bij gezondheidsinstellingen en welzijnsinstellingen zonder kamers of wooneenheden, zoals b.v. O.C.M.W.'s, is de algemene regeling van artikel 3 van toepassing. Indien immers enkel artikel 5 van toepassing zou zijn, zouden deze gebouwen, helemaal niet toegankelijk moeten zijn gezien artikel 5 helemaal opgebouwd is rond het aantal kamers/wooneenheden dat een dergelijke instelling heeft. In deze context dient nog opgemerkt dat de VLACORO niet akkoord is met het feit dat de verordening ingrijpt op de privatieve delen van kamers en wooneenheden van gezondheids- en welzijnsinstellingen. Op dit punt wijzigt de verordening thans niet ten opzichte van vroeger. Daarenboven dient er op gewezen dat het privatieve karakter van kamers of wooneenheden binnen deze inrichtingen zeer relatief is, gezien het grote verloop dat deze kenmerkt. Vaak betreft het korte verblijven, waarbij de bezoekbaarheid van de kamer of wooneenheid even belangrijk is.
Artikel 6
Met de toevoeging van artikelen 4 en 5 in de verwijzing in artikel 6, wordt nu ook de soepelere regeling voor verbruiksruimtes van toepassing op de verbruiksruimtes in de gebouwen, die onder toepassing vallen van artikelen 4 en 5 en wordt dus een zekere anomalie rechtgezet.
Er wordt tevens verduidelijkt dat het gaat om een concrete toepassing van de afwijkingsmogelijkheden van artikel 33 of 34, § 1. Dit is geen verstrenging, zoals de VLACORO onterecht opmerkt, doch een verduidelijking van de bedoeling die achter het gebruik van de term 'afwijking' van bij het begin zat en dit in tegenstelling tot de term in afwijking van' elders in de tekst, in louter juridische zin.
Artikel 7
De artikelen 7 en 8 worden opgeheven, om verder opnieuw opgenomen te worden onder de nieuwe artikelen 29/1 en 29/2. Zij hoorden immers niet thuis onder Hoofdstuk II. Toepassingsgebied, gezien ze reeds normbepalingen bevatten. Door ze onder Hoofdstuk II te behouden, gaf men de indruk dat alle publiek toegankelijke kleedruimtes of pashokjes en alle publiek toegankelijke toiletten en douches aan de bepalingen van de verordening dienden te voldoen en niet enkel deze, die behoren tot de gebouwen, die overeenkomstig artikelen 3, 4 of 5 onder het toepassingsgebied van de verordening vallen. Dit is nooit de bedoeling geweest. Bijgevolg worden deze 2 artikelen best verplaatst naar Hoofdstuk III. Normbepalingen, en meer bepaald Afdeling VII onder het hoofdstuk m.b.t. aangepaste ruimtes, waar ze echt thuis horen.
Artikel 8
Voor alle duidelijkheid wordt aan artikel 9 toegevoegd dat de hierin opgenomen mogelijkheden tot afwijking, voorbeelden zijn die onder artikelen 33 en 34, § 1 vallen. Dit is geen verstrenging, zoals de VLACORO onterecht opmerkt, doch een verduidelijking van de bedoeling die achter het gebruik van de term 'afwijking' van bij het begin zat en dit in tegenstelling tot de term 'in afwijking van' elders in de tekst, in louter juridische zin.
Artikel 9
Om consistent te zijn met de terminologie, gebruikt in artikel 27, 3e lid, 1° wordt 'parkeergelegenheid' hier vervangen door 'parkeervoorziening'. Dit heeft verder geen inhoudelijke implicaties.
Artikel 10
In artikel 12, § 2 wordt verduidelijkt dat de maat van 2,30 meter een afwerkingsmaat betreft. Het onderscheid tussen ruwbouwmaten enerzijds en afwerkingsmaten anderzijds is van groot belang. De ruwbouwmaten zijn noodzakelijk omdat enkel deze maten aangeduid worden op de plannen, die bij een bouwaanvraag gevoegd worden. De afwerkingsmaten zijn noodzakelijk omdat deze doorslaggevend zijn voor de effectieve graad van toegankelijkheid van een constructie. Deze wijziging kan niet beschouwd worden als een verstrenging, zoals de VLACORO onterecht stelt, maar als een verduidelijking. De visie dat het oorspronkelijk een ruwbouwmaat betrof, vond net zomin steun in de tekst van de verordening, als de visie dat het een afwerkingsmaat betrof.
Artikel 11
Omdat « looprichting » in artikel 13 zou kunnen impliceren dat zou kunnen volstaan worden met b.v. het leggen van een 3-tal noppentegels, als indicatie van de te volgen « richting », maar daarom nog niet verplicht het hele pad naar de delen, die bereikbaar moeten zijn, met noppentegels te markeren, wordt dit woord best vervangen door « het traject ». De vroegere mogelijke niet bedoelde minder strikte interpretatie wordt hierdoor onmogelijk. Het klopt dan ook niet, zoals de VLACORO stelt, dat hiermee een verstrenging van de regelgeving wordt doorgevoerd.
Artikel 12
Artikel 16 liet enkel hellingen, in functie van afwatering, in de richting dwars op de looprichting toe voor buitenpaden en niet voor binnenpaden. Dit was een onnodige beperking. Ook voor binnenpaden kan een helling in functie van de afwatering verreist zijn, bv. in ondergrondse parkings. Dit wordt met deze wijziging rechtgezet.
Artikel 13
In artikel 18 wordt verduidelijkt dat de afwijkingsmogelijkheden, vervat in het derde en vierde lid, mogelijke afwijkingen zijn in uitvoering van artikelen 33 en 34, § 1. Zo is voortaan duidelijk dat b.v. in geval van grote gebouwen, ook hier de voorwaarde van het voorafgaand advies van artikel 34, § 1 geldt. Dit is geen verstrenging, zoals de VLACORO onterecht opmerkt, doch een verduidelijking van de bedoeling die achter het gebruik van de term 'af
[... 363 more characters]
```

### flemish-accessibility-amendment-decree-2011-02-18 p-42a7b46ac1307b435ce22da5 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
Artikel 14
In artikel 19, § 2 en § 4 werd telkens een tussenbordes van 150 cm op 150 cm geëist. Uiteindelijk blijkt deze afmeting enkel vereist indien de helling van richting verandert. Dit wordt nu met de wijziging in deze zin aangepast. In § 2 wordt de beperking tot combinaties van hellingen met verschillend hellingspercentage opgeheven, zodat het ook van toepassing wordt op combinaties van hellingen met gelijk hellingspercentage.
Daarenboven wordt in § 3 toegevoegd dat ook de vrije en vlakke draairuimte in één richting mag hellen in functie van de afwatering. De VLACORO beschouwt deze wijziging als een verstrenging (waarschijnlijk om de boven aangehaalde reden dat niveauverschillen van minder dan 4 % niet als hellingen beschouwd worden), doch anderzijds deed de formulering 'vrije en vlakke' (= vrij van niveauverschillen volgens de definitie) draairuimte aanvankelijk vermoeden dat deze draairuimte helemaal niet kon hellen. Men zou bijgevolg evengoed kunnen stellen dat het een versoepeling betreft gezien de draairuimte voortaan wel kan hellen, voor zover dit nodig is voor de afwatering.
```

### flemish-accessibility-decree-2009 p-6dc293202e1f5e21f8f553d0 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
§ 2. Dit besluit is niet van toepassing op :
1. technische handelingen zoals opgesomd in artikel 3, 2° tot 14° van het Besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de werking en handelingen die vrijgesteld zijn van de medewerking van de architect;
2. vergunningsplichtige handelingen die beperkt blijven tot onderdelen van een constructie waarvoor in dit besluit geen normen worden opgelegd;
3. onverminderd de toepassing van artikel 35, vergunningsplichtige handelingen die worden geadviseerd door de gewestelijke erfgoedambtenaar van het agentschap van het beleidsdomein Omgeving dat belast is met het uitvoeren van het beleid inzake onroerend erfgoed op grond van een decretale of reglementaire adviesverplichting voor aanvragen met betrekking tot voorlopig of definitief beschermde monumenten of archeologische sites of voor aanvragen met betrekking tot percelen die gelegen zijn in voorlopig of definitief beschermde stads- en dorpsgezichten,cultuurhistorisch landschappen of voor aanvragen met betrekking tot het varend erfgoed.
```

### flemish-accessibility-decree-2009 p-f67cf335b4361c5e0b9d0bb0 (cited by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 6. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 6.
Inhoud
In afwijking van artikelen 3 tot en met 5 en met toepassing van artikelen 33 en 34, § 1, is, bij handelingen aan een publiek toegankelijke verbruiksruimte, namelijk een vertrek of een deel ervan dat bestemd is voor het verbruik van drank of voedsel, die zich over verschillende niveaus uitstrekt, dit besluit alleen van toepassing op de verbruiksruimte op één niveau, op voorwaarde dat op dat niveau dezelfde functies aangeboden worden als op de andere niveaus, zelfs als de totale voor het publiek toegankelijke oppervlakte groter is dan 400 m2.
```

### flemish-accessibility-decree-2009 p-4e64b220cb480b35828cd236 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 7. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Opgeheven bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 7.
Inhoud
...
```

### flemish-accessibility-decree-2009 p-4acfc68a42718bb063bed191 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 3 tot en met artikel 8
Deze artikelen bakenen het toepassingsgebied van het besluit verder af naargelang het soort constructie dat aan de orde is.
```

### flemish-accessibility-decree-2009 p-747301e303259c07cacebb35 (cited by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 3, § 1
Bij gebouwen met een totale voor het publiek toegankelijke oppervlakte groter dan 400 m2, moeten alle delen die nieuw zijn of waaraan werken gebeuren, die vallen onder artikel 2, § 1, aan de normen voldoen, ongeacht waar deze delen zich in het gebouw bevinden.
voorbeeld :
De publiek toegankelijke oppervlakte van een gebouw bedraagt momenteel 270 m2. Er wordt een publiek toegankelijke uitbreiding van 150 m2 voorzien.
In het kader van deze verordening dienen de richtlijnen toegepast die van toepassing zijn op een constructie met een publiek toegankelijke oppervlakte van 420 m2.
```

### flemish-accessibility-decree-2009 p-50b174eb272cc4f1927d8f22 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 3, § 2
Bij gebouwen met een totale voor het publiek toegankelijke oppervlakte kleiner of gelijk aan 400m2, moeten
1° de gelijkvloerse delen (d.w.z. alle vertrekken, gangen, doorgangen en deuren) die nieuw zijn of waaraan werken gebeuren, die vallen onder artikel 2, § 1, aan de normen voldoen;
en
2° de delen op de verdiepingen die nieuw zijn of waaraan werken gebeuren, die vallen onder artikel 2, § 1, aan de normen voldoen, tenzij een vertrek op een andere verdieping dezelfde functie heeft en aan de normen voldoet.
Uit artikel 3 volgt dat bestaande delen van een constructie waaraan geen werken gebeuren, in principe (tenzij specifiek anders bepaald) niet in het toepassingsgebied van dit besluit vallen.
Voorbeeld 1 :
Er wordt een nieuwe horecazaak gebouwd met een publiek toegankelijke oppervlakte van 650 m2. De zaak telt 2 bouwlagen : op het gelijkvloers de bar en een verbruiksruimte, op de eerste verdieping de keuken en een verbruiksruimte. Op het gelijkvloers worden enkel dranken geserveerd. De maaltijd wordt genuttigd op de eerste verdieping.
Afbakening van het toepassingsgebied :
-> gezien de publiek toegankelijke oppervlakte 400 m2 overschrijdt, dienen in principe alle betreffende ruimtes toegankelijk gebouwd worden
-> gezien de twee verbruiksruimtes niet dezelfde functie hebben, kan de uitzonderingsregel waarbij één toegankelijke verbruiksruimte volstaat niet aangegrepen worden
-> gezien ruimtes die enkel openstaan voor werknemers niet onder het toepassingsgebied van deze verordening vallen, moet ook de keuken op de eerste verdieping niet voldoen aan de bepalingen van dit besluit
Voorbeeld 2 :
In een kantoorgebouw, met een publiek toegankelijke oppervlakte van 1200 m2, worden renovaties gepland aan een vergaderzaal op de derde verdieping.
In dit geval zal de vergaderzaal moeten voldoen aan de normen van deze verordening.
Wanneer een gebouw in een van de volgende categorieën valt, worden in de artikelen 4 en 5 bijzondere regels voor de afbakening van het toepassingsgebied voorzien omdat deze alternatieve regels meer gepast zijn dan het totale publiek toegankelijke oppervlak. Het gaat dan om :
- gebouwen bestemd voor toerisme of verblijfsaccommodatie (art. 4);
- meergezinswoningen/groepswoningen (art. 5);
- kamerwoningen, studentenhuizen, studentengemeenschapshuizen (art. 5);
- gezondheidsinstellingen, welzijnsinstellingen of internaten verbonden aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen (art. 5).
```

### flemish-accessibility-decree-2009 p-57e01124d1daf884e9b36514 (context by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 9. Aan de zijkanten van een helling die een niveauverschil van meer dan 25 cm overbrugt, moet aan beide zijden een leuning aangebracht worden, die doorloopt over eventuele tussenbordessen. Voor het begin en aan het einde van de helling moet de leuning minstens 40 cm horizontaal verderlopen. Als de leuning in het ijle stopt, moet ze worden afgerond naar de grond of naar de wand.
```

### flemish-accessibility-decree-2009 p-a7f85be27beaafdecef4ff23 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
Artikel 20. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 15.
Inhoud
```

### flemish-accessibility-decree-2009 p-61e007ed13630cd6201a5834 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 1. Over de volledige lengte van de trappen en ter hoogte van eventuele tussenbordessen moet voor een breedte van minstens 125 cm gezorgd worden, telkens gemeten tussen de onafgewerkte binnenmuren, indien aanwezig, zodat na afwerking van de eventuele wanden en tussen de leuningen een breedte van minstens 100 cm, vrij van obstakels, gegarandeerd wordt, wat gebruikers toelaat zich zonder hinder via de trap te verplaatsen.
```

### flemish-accessibility-decree-2009 p-9a9c7eaa35062c51bf5597aa (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 2. Na ten hoogste 17 treden moet voor een tussenbordes van minstens 100 cm diep gezorgd worden.
```

### flemish-accessibility-decree-2009 p-54842744d8de91a5d7ad57ee (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 3. Alle treden moeten over een zo gelijkvormig mogelijke op- en aantrede beschikken. De aantrede is de horizontale afstand tussen twee opeenvolgende trapneuzen, gelegen op de looplijn van twee opeenvolgende traptreden. De optrede is de verticale afstand tussen de bovenzijde van twee opeenvolgende treden. De optrede mag hoogstens 18 cm meten en de aantrede moet minimaal 23 cm meten. De som van tweemaal de optrede en eenmaal de aantrede van elke trede moet tussen 57 cm en 63 cm bedragen of een veelvoud daarvan.
```

### flemish-accessibility-decree-2009 p-daa8aa418e718cb4f2529b84 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 4. Aan beide zijden van de trap moet een trapleuning aangebracht worden, die doorloopt ter hoogte van eventuele tussenbordessen. Voor het begin en aan het einde van de trap moet de trapleuning minstens 40 cm horizontaal verderlopen. Als de leuning in het ijle stopt, moet ze worden afgerond naar de grond of naar de wand.
```

### flemish-accessibility-decree-2009 p-13acc4fa0b9a3af231293971 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 5. Bij gebouwen als vermeld in artikel 5, eerste en tweede lid, moet niet voldaan worden aan de bepalingen van dit artikel, als het gebouw over een lift beschikt die voldoet aan de bepalingen van artikel 21.
```

### flemish-accessibility-decree-2009 p-0135774c09fffb40faac79c2 (context by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
Artikel 21. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 16.
Inhoud
```

