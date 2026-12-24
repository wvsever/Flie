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
  "seconds": 16.9,
  "detail": "run by the remote factory executor at 19f7a360b86d6bf0f663e0fe3f159dd2788df420"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.1,
  "detail": "run by the remote factory executor at 19f7a360b86d6bf0f663e0fe3f159dd2788df420"
 }
]
```

## lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15

- inputSha256: `1545542319287c6ef26788fa39165d13c9de0b93efb94c7a70b5ba1ec93dbd42`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (cited), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15","kind":"deadline","title":"Ghent NINF regulation, art. 26 (Ghent supplementary provision on information of residents): communication is given in time and clearly about the nature and reason of the utility and infrastructure works, the concrete extent and duration (start and end date) of the hindrance, any diversions per mode of transport, any arrangements on waste collection and deliveries, and the contact details of the client or pilot, the site manager and, if different, the person responsible for signalling; where the works affect mobility in or accessibility of one or more streets, the residents' letter is delivered at the latest 7 calendar days before the start of the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en\ninfrastructuurwerken, de concrete omvang en de duur (begin- en einddatum) van de hinder, eventuele\nomleidingen voor verschillende vervoersmodi, eventuele maatregelen en afspraken rond afvalinzameling,\nbelevering, … en de contactgegevens (naam, mail, telefoon) van de opdrachtgever/piloot, de uitvoerder\n(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de\nbewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden.."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,\nbehalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde\ntermijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie\naan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen\nof de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de\nstart van het werk dat de info geleverd moest worden volgens art. 24-26."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The provision uses passive wording and does not name who communicates; it concerns utility and infrastructure works in Ghent other than urgent works and category 3 works not part of a wider project or development. For category 1 and 2 and specific works, art. 26.2 says each client takes the initiative for the information about its own works, unless the City decides otherwise during the prior consultation.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Communicate in time and clearly about the works with the listed content and, where the works affect mobility in or accessibility of one or more streets, deliver the residents' letter at the latest 7 calendar days before the start.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The communication covers the nature and reason of the works, the concrete extent and duration (start and end date) of the hindrance, any diversions for the different modes of transport, any measures and arrangements on waste collection, deliveries and similar, and the contact details (name, e-mail, telephone) of the client or pilot, the executing contractor (site manager) and, if different, the person responsible for signalling.","evidenceIds":["e1"]},{"text":"The 7-calendar-day term applies to works that affect mobility in and/or accessibility of one or more streets.","evidenceIds":["e2"]},{"text":"For category 1 and 2 and specific works, the principles of this supplementary provision, including its terms, apply unless the permit or prior agreements with the City provide otherwise (art. 26.2).","evidenceIds":["e5"]},{"text":"Other or additional conditions on information and communication may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e6"]},{"text":"The City may refuse the start of the works or stop them if the information duty is not fulfilled. Under art. 26.4, if the start notification or the written information to residents was not given or not given in time, the City may postpone the start or stop the works until the necessary information is delivered plus the minimum term before the start in which it had to be given under arts. 24-26.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Urgent works and category 3 works that are not part of a wider project or development follow adapted rules (art. 26.3; see lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-de8ffefa-90f8-4c80-a518-632270a82272 and lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d).","evidenceIds":["e3"]}],"timing":[{"text":"The residents' letter is delivered at the latest 7 calendar days before the start of the works where they affect mobility in or accessibility of one or more streets; the general communication must be given in time (no term stated).","evidenceIds":["e2","e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e9"]}],"quantities":[{"text":"7 calendar days before the start.","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Where category 1 and 2 and specific works affect mobility or accessibility, the 48-hour written information of art. 26.2 (lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75) applies as well; the text does not say whether one letter can meet both.","For Flie: an office reminder tied to a Ghent work order's planned start (7 calendar days) could help the company meet this term; Flie sends no letters itself and keeps no residents' data.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the content of the communication and the 7-calendar-day residents' letter of the Ghent supplementary provision). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f

- inputSha256: `05967432824cbc5373cac5574889e126e533ca37730db28786c6d5895a90967a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): homes and shops stay permanently accessible for pedestrians, with the trench filled or bridged by a pedestrian bridge with side supports, and along the route an intact and protected footpath is always available for pedestrians, with special attention for blind, visually impaired and disabled persons and, where the footpath runs along the works, adequate protection between footpath and site and between footpath and street","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten\npermanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd\nmet een personenbruggetje voorzien van zijdelingse steunen;"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de\nopenbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als\nhet voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het\nvoetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e4"]},"action":{"text":"Keep homes and shops permanently accessible for pedestrians and keep an intact, protected footpath available along the route.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Homes and shops stay permanently accessible for pedestrians; for this the trench is filled or bridged with a pedestrian bridge with side supports.","evidenceIds":["e1"]},{"text":"Along the route an intact and protected footpath is always available for pedestrians, with reference to the ministerial decree of 7 May 1999 on the signalling of works and obstacles on the public road and with special attention for blind, visually impaired and disabled persons.","evidenceIds":["e2","e3"]},{"text":"Where the footpath runs along the works, adequate protection is placed between the footpath and the site on the one hand and between the footpath and the street on the other.","evidenceIds":["e3"]},{"text":"These are among the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e4"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces this point as a measure that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients. The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 34.1 lets the City's contact person and the utility company or client agree an exception to 'these provisions' for technical reasons; in the archived PDF that paragraph is indented under the bullet on weekends and holiday periods (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5), and whether it also covers this measure is not stated.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","LR5 improvement 2026-12-24: split from the compound record lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately listed measures of art. 34.1 with different triggers, quantities and exceptions; this record states one of them (pedestrian access to homes and shops and the protected footpath along the route). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-a881ccb4-35c4-40cc-923a-174bb6babe71

- inputSha256: `90e983cea1e1c50ca021e6022b5772c259266c31f50b06df75d518bf00854a38`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a881ccb4-35c4-40cc-923a-174bb6babe71","kind":"deadline","title":"Ghent NINF regulation, art. 37.3, para. 1 (definitive repair by the client): the utility company or client starts the definitive repair of the public domain immediately and at the latest within five working days after the works in the trench or pit; the term can be extended with thorough reasons (for example weather) and after consultation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of the works.","evidenceIds":["e1","e2"]},"action":{"text":"Start the definitive repair of the public domain within the term.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"The term can be extended with thorough reasons (for example weather) and after consultation.","evidenceIds":["e3","e4"]},{"text":"Where, by way of exception under art. 37.3, para. 1, the client cannot repair definitively at once (within five working days), it repairs provisionally under art. 37.2; in the cases of art. 37.4 the City may itself order the definitive repair at the client's cost.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The definitive repair starts immediately and at the latest within five working days after the works in the trench or pit.","evidenceIds":["e2","e3"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e8"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Where by way of exception the client cannot repair definitively at once, it repairs provisionally under art. 37.2 (lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87); in the cases of art. 37.4 the City may itself order the definitive repair at the client's cost (lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57). The improved repair after a City warning is in lk-3706cf84-71bc-4398-9874-adf8414df3b9.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible start date for the definitive repair.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4 (claude-w25-rev-a f1, ATOMICITY, MAJOR); this record holds the client's definitive-repair start term of art. 37.3, para. 1, and adds the art. 59 meaning of working day (claude-w25-rev-b f1). Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e2"],"note":"Atomic successor: the client's start term for the definitive repair (art. 37.3, para. 1)."}]}
```

## lk-ad28743a-bd60-4ce7-b726-547b8dbb1920

- inputSha256: `44e0fbacf58c532ad37143bd89998024a23b3216b41b8e4694062bb4cc584b0e`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad28743a-bd60-4ce7-b726-547b8dbb1920","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): site transport uses the higher road network as far as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Het werftransport maakt zoveel mogelijk gebruik\nvan het hoger wegennet."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Route site transport over the higher road network as far as possible.","evidenceIds":["e1"]},"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The water-transport principles of the same provision are recorded in lk-eff50574-7e9a-459e-aaac-defb1baf0ce1 and lk-f438df9f-53d0-40df-a12a-7260e61dddcb.","For Flie: a planner could see the company's own note of this Ghent site-transport principle; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-b3dd9174-3526-4a08-8ab5-0e7535da0388

- inputSha256: `f1c2ee3a6412efa88074afc2bc5976c94e80ce72c838537b829640a0a5a02566`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3dd9174-3526-4a08-8ab5-0e7535da0388","kind":"obligation","title":"Ghent NINF regulation, art. 26.2 (category 1 and 2 and specific works, Ghent partly derogating provision): a board at the site states the name of the client, a telephone number of the client, the start date and the expected end date or the execution term","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de\nopdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"26.2. Werken van categorie 1 en 2 en specifieke werken"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of\nom de noodzakelijke informatie/melding van de start alsnog te bezorgen."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The provision uses passive wording and does not name who places the board; it applies to category 1 and 2 and specific works in Ghent, and the board names the client.","evidenceIds":["e1","e2"]},"action":{"text":"Have a board at the site stating the client's name and telephone number, the start date and the expected end date or execution term.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to category 1 and 2 and specific works (art. 26.2).","evidenceIds":["e2"]},{"text":"The City may also urge the client to place the information boards along the site (art. 26.4).","evidenceIds":["e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 26.2 states no period during which the board must stay (unlike the board of art. 26.3 for category 3 and urgent works, 'from the start until (provisional) repair', lk-2d02afc8-895e-446f-8017-448de87876d9).","Art. 66, § 3 (chapter III, whose commencement date is unknown) applies the information duty of art. 26.2 to works under an annual authorisation unless the college sets other conditions (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","For Flie: a work order photo of the site board could document compliance, if the company switches such a step on; nothing is added to the worker's screen by default.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the site board of art. 26.2). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40

- inputSha256: `c034253877c53c8d2736d10d45d2d33c720577612bc7bf9ab20b3efddd0854ba`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40","kind":"obligation","title":"Ghent NINF regulation, art. 28: for category 1 works a works diary (dagboek van de werken) is always available for inspection on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Artikel 28. Algemene bepalingen bij de uitvoering van de werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Not named in the text: The sentence names no actor; it stands in art. 28 (general provisions on the execution of the works) among execution rules, after a sentence addressed to the contractor ('De aannemer handelt volgens de gemaakte afspraken').","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a works diary available for inspection on site.","evidenceIds":["e3"]},"conditions":[{"text":"Only for category 1 works.","evidenceIds":["e3"]}],"timing":[{"text":"Always ('steeds'); the text sets no other time limit.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passages: p-7ef260ef3c287ae5df51e714, p-6d7c6a72b01f5aaf54291b50.","Who keeps the diary and what it must contain are not stated in this sentence. Category 1 works are defined in art. 50.1 (an area of more than 50 m² or a length of more than 100 running metres opened, or a boring of more than 50 running metres), recorded in lk-8b58749c-7629-4e66-9b84-b9833325cadf.","For Flie: a site diary could be compiled from existing time and work-order records and shown on site; Flie does not decide the works category.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined art. 9 with the art. 28 site rules; this record states the art. 28 works-diary rule for category 1 works, with the actor left as unnamed in the text. Quotations re-checked against the archived text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1, claude-w25-rev-b f1), a DEPENDS_ON link to the art. 50 category definitions replaces the 'not analysed' limitation.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 28 works diary on site for category 1 works."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e3"],"note":"The rule applies to 'werken categorie 1', defined in art. 50, recorded in the target."}]}
```

## lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b

- inputSha256: `2eb5af7ddab2689782c56d9aea68631db2d05b387ec7fd25638ce2007d020060`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (context), ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): entrances and passages to garages are interrupted as briefly as possible unless technically unavoidable, and, unless otherwise agreed with the City and communicated to those concerned, access is made possible at the end of each day; specific arrangements may be made on these terms","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch\nonvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan\nde betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen\nspecifieke afspraken gemaakt worden over deze termijnen."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e2"]},"action":{"text":"Interrupt garage entrances and passages as briefly as possible and make access possible at the end of each day.","evidenceIds":["e1"]},"conditions":[{"text":"Entrances or passages to garages are interrupted as briefly as possible, unless technically unavoidable.","evidenceIds":["e1"]},{"text":"Unless otherwise agreed with the City and communicated to those concerned, access is made possible at the end of each day; specific arrangements may be made on these terms.","evidenceIds":["e1"]},{"text":"This is among the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces this point as a measure that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients. The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 34.1 lets the City's contact person and the utility company or client agree an exception to 'these provisions' for technical reasons; in the archived PDF that paragraph is indented under the bullet on weekends and holiday periods (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5), and whether it also covers this measure is not stated.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","LR5 improvement 2026-12-24: split from the compound record lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately listed measures of art. 34.1 with different triggers, quantities and exceptions; this record states one of them (garage entrances interrupted as briefly as possible and access restored at the end of each day). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-d563c5a0-88a6-42a6-a453-7472a0e781f3

- inputSha256: `0f197b91a5165ff68c538cf4a49bf8d811e6e71ba6fcb20a2134c82ae2e6d779`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (cited), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d563c5a0-88a6-42a6-a453-7472a0e781f3","kind":"deadline","title":"Ghent NINF regulation, art. 26 (Ghent supplementary provision on information of residents): where works affect access to shops, catering businesses, businesses or community facilities, or the permitted use of adjoining public domain for terraces, displays and the like, or where works involve an interruption of utility supply, the operators are contacted directly at the latest 5 calendar days before the start of the works to discuss the best possible approach","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-\nvoorzieningen, dan wel het vergund gebruik van aanpalend openbaar domein voor terrassen, uitstallingen e.d.\nof bij werken die gepaard gaan met een onderbreking van de toelevering van nutsvoorzieningen, moet ten\nlaatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters\nom de best mogelijke aanpak te bespreken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde\ntermijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The provision uses passive wording and does not name who contacts the operators; it concerns utility and infrastructure works in Ghent other than urgent works and category 3 works not part of a wider project or development.","evidenceIds":["e1","e2"]},"action":{"text":"Contact the operators directly, at the latest 5 calendar days before the start, to discuss the best possible approach.","evidenceIds":["e1"]},"conditions":[{"text":"Applies where the works affect access to shops and catering businesses, businesses or community facilities, or the permitted use of adjoining public domain for terraces, displays and the like, or where the works involve an interruption of the supply of utilities.","evidenceIds":["e1"]},{"text":"For category 1 and 2 and specific works, the principles of this supplementary provision, including its terms, apply unless the permit or prior agreements with the City provide otherwise (art. 26.2).","evidenceIds":["e3"]},{"text":"Other or additional conditions on information and communication may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e4"]},{"text":"The City may refuse the start of the works or stop them if the information duty is not fulfilled.","evidenceIds":["e5"]}],"exceptions":[{"text":"Urgent works and category 3 works that are not part of a wider project or development follow adapted rules (art. 26.3; see lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-de8ffefa-90f8-4c80-a518-632270a82272 and lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d).","evidenceIds":["e2"]}],"timing":[{"text":"At the latest 5 calendar days before the start of the works.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e6"]}],"quantities":[{"text":"5 calendar days before the start.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 26.4 names the start notification and the written information to residents; whether its postponement until the information is delivered plus the minimum term also covers this operator contact is not stated. Art. 26.1 adds that the client makes sufficient arrangements on accessibility and deliveries with, among others, the traders; not stated as a claim here.","For category 3 works not part of a wider project and not executable under an annual authorisation, art. 26.3 holds its own 5-calendar-day operator contact (lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d).","For Flie: an office reminder 5 calendar days before a Ghent work order's planned start could help the company meet this term; Flie contacts no operators itself.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the 5-calendar-day direct contact with operators). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-df0fb080-caac-4dc9-ad18-efe9bd944609

- inputSha256: `6dfe877574c26c5f85fb957a6761c7ad47255608d0c05b8a74c1996f52b4aa74`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (context), ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df0fb080-caac-4dc9-ad18-efe9bd944609","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): after the paving is broken up and the utility lines are laid, the filling of the trench and the re-laying of the paving follow each other as closely as possible, and the open trench may never exceed 250 m unless the City has expressly allowed it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van\nde sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal\nopenliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk\ntoelating voor heeft gegeven."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e2"]},"action":{"text":"Fill the trench and re-lay the paving as soon as possible after the lines are laid, and keep the open trench at no more than 250 m unless the City has expressly allowed more.","evidenceIds":["e1"]},"conditions":[{"text":"After the paving is broken up and the utility lines are laid, the filling of the trench and the re-laying of the paving always follow each other as closely as possible.","evidenceIds":["e1"]},{"text":"The maximum open trench may never exceed 250 m, unless the City has expressly given permission for it.","evidenceIds":["e1"]},{"text":"These are among the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e2"]}],"exceptions":[{"text":"A longer open trench is allowed where the City has expressly given permission.","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"quantities":[{"text":"250 m maximum open trench.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces this point as a measure that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients; the 250 m limit itself is worded as a firm limit ('mag nooit meer dan 250m bedragen'). The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 34.1 lets the City's contact person and the utility company or client agree an exception to 'these provisions' for technical reasons; in the archived PDF that paragraph is indented under the bullet on weekends and holiday periods (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5), and whether it also covers this measure is not stated.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","LR5 improvement 2026-12-24: split from the compound record lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately listed measures of art. 34.1 with different triggers, quantities and exceptions; this record states one of them (trench filling and re-paving following laying, with the 250 m open-trench limit). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87

- inputSha256: `05264f41eba396cd479898577bf5abe6a532d973695c6303215c22d8e14bc2eb`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87","kind":"obligation","title":"Ghent NINF regulation, art. 37.2 (provisional repair): the client repairs provisionally where, by way of exception, it cannot repair definitively at once (within five working days), where the definitive repair is carried out by the City's contractor, in the art. 34.1 situations on less nuisance and accessibility or where specific circumstances require it; provisional repair is always carried out by the utility company or client and, where it applies at the end of the work in the trench or pit, within 5 working days after that end (unless reasoned and in special circumstances); for category 1 and 2 trench works and specific works the trench is filled and compacted with sandy soil up to the top of the foundation, with small-scale materials, lean concrete or asphalt on top at paving level","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"gemotiveerd en mits bijzondere omstandigheden)."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever."},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works (the utility company or other client, opdrachtgever).","evidenceIds":["e1","e5"]},"action":{"text":"Carry out a provisional repair of the public domain where art. 37.2 requires it, within the set term and by the set method.","evidenceIds":["e1","e6","e7","e12"]},"conditions":[{"text":"Provisional repair applies where the client, by way of exception (art. 37.3, para. 1), cannot repair definitively at once (within five working days), or where the definitive repair is carried out by the City's contractor.","evidenceIds":["e1","e2","e3"]},{"text":"The client also repairs provisionally in the situations of art. 34.1 on less nuisance and accessibility, or where specific circumstances require it.","evidenceIds":["e3","e4"]},{"text":"Provisional repair is always carried out by the utility company or client.","evidenceIds":["e5"]},{"text":"For trench works of category 1 and 2 and specific works, the provisional repair is filled and compacted with sandy soil (reused or supplied) from the bottom to the top of the foundation, with small-scale materials, lean concrete or asphalt on top at the level of the paving; the City may always make specific arrangements with the client on the methods.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Where the City is not the client of the definitive repair, it may set conditions on the term between provisional and definitive repair; the period between provisional repair ordered by the client and definitive repair by the City's contractor is set in art. 37.4.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The 5-working-day term does not apply where a departure is reasoned and there are special circumstances.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Where provisional repair applies at the end of the work in the trench or pit, it is carried out within 5 working days after that end.","evidenceIds":["e6","e7"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e16"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e17"]}],"quantities":[{"text":"5 working days.","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 (less nuisance and accessibility) was not analysed for this record; which situations it covers is not stated here. The categories of works and specific works are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf); working hours on working days are in lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible due date for the provisional repair; Flie does not decide whether provisional repair applies.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4, which two blind Opus reviews (claude-w25-rev-a f1, ATOMICITY, MAJOR) found joined independent repair terms with different triggers; this record holds art. 37.2 and adds the cases in which provisional repair applies (claude-w25-rev-a f3) and the art. 59 meaning of working day (claude-w25-rev-b f1). Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e5"],"note":"Atomic successor: the art. 37.2 provisional repair (when it applies, by whom, its 5-working-day term and method)."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e12"],"note":"The method rule applies to 'sleufwerken categorie 1 en 2 en specifieke werken'; the categories and specific works are defined in art. 50, recorded in the target."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-2d1093284d0b9608052853a5 (context by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3)

```text
E-mail adres :
Aard van de werken (indien gekend):
Startdatum van de werken (indien gekend):
Einde van de werken (indien gekend):
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3)

```text
Artikel 26. Informatieplicht naar de bewoners
Aanvullende bepaling Stad Gent
Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en
infrastructuurwerken, de concrete omvang en de duur (begin- en einddatum) van de hinder, eventuele
omleidingen voor verschillende vervoersmodi, eventuele maatregelen en afspraken rond afvalinzameling,
belevering, … en de contactgegevens (naam, mail, telefoon) van de opdrachtgever/piloot, de uitvoerder
(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie.
Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die
tot dezelfde vergunde aanleg of project behoren maar in een latere fase volgen en daardoor als nieuwe werken
geïnterpreteerd kunnen worden.
Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de
bewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden..
Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-
voorzieningen, dan wel het vergund gebruik van aanpalend openbaar domein voor terrassen, uitstallingen e.d.
of bij werken die gepaard gaan met een onderbreking van de toelevering van nutsvoorzieningen, moet ten
laatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters
om de best mogelijke aanpak te bespreken
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
```

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3)

```text
Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of
project, gelden aangepaste regels.
De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is.
26.1. Algemene principes inzake communicatie met de bewoners
De Stad Gent en de nutsbedrijven / de opdrachtgevers streven ernaar om de burger, de
handelszaken, de bedrijven, … tijdig te informeren over de geplande werken via alle beschikbare
kanalen zodat deze zich maximaal kunnen voorbereiden op de voorziene hinder.
De opdrachtgever maakt voldoende afspraken over toegankelijkheid en beleveringen o.a. met de
handelaren.
26.2. Werken van categorie 1 en 2 en specifieke werken
Deels afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 26 van 56
De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde
termijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent.
Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken
tenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:
• Naam van de opdrachtgever(s)
• Beschrijving van de werken (inclusief indien van toepassing: overkoppelingen, informatie (dit mag
algemeen zijn) over tijdelijk en definitief herstel)
• Plaats
```

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3)

```text
• Vermoedelijke startdatum
• Uitvoeringstermijn
• Vermoedelijke hinder – standaard beschrijving mag
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Contact van de werfverantwoordelijke (minstens een telefoonnummer)
• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een
bord langs de werf
• Fasering van de werken (standaard beschrijving mag)
• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang
of door de aard van de werken)
Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal
een kopie van deze brief .
Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de
opdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn.
Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,
behalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt. Als de Stad
Gent meer uitgebreide communicatie-initiatieven wenst te nemen, dan gebeurt dit in samenwerking
met de nutsbedrijven/ andere opdrachtgevers.
Aanzienlijke verlenging van de duurtijd van de werken of veranderingen in de fasering worden met
de Stad Gent besproken (volgens art. 41) en worden in overleg met de Stad Gent gemeld aan de
```

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (context by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388)

```text
inwoners.
26.3. Werken van categorie 3 en dringende werken
Deels afwijkende bepaling Stad Gent
Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in
Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating.
Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang
tot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van
aanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een
onderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de
werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken.
Reglement over infrastructuur- en nutswerken in Gent - pag 27 van 56
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld
worden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte
(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden
gebracht.
Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de
opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke
```

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388)

```text
einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk.
Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van
de panden in de directe omgeving van het werk met:
• Naam van de opdrachtgever
• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over
tijdelijk en definitief herstel)
• de uitvoeringstermijn
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie
terug te vinden is op een bord langs de werf
26.4. Niet naleving informatieplicht
Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie
aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen
of de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de
start van het werk dat de info geleverd moest worden volgens art. 24-26.
Tijdens de stilstand van de werken kan de Stad Gent minder hinder maatregelen opleggen of deze
ambtshalve treffen en de kosten (inclusief administratieve en personeelskosten) verhalen op de
opdrachtgever.
De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of
om de noodzakelijke informatie/melding van de start alsnog te bezorgen.
```

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3, lk-df0fb080-caac-4dc9-ad18-efe9bd944609, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3, lk-df0fb080-caac-4dc9-ad18-efe9bd944609, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3, lk-df0fb080-caac-4dc9-ad18-efe9bd944609, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (context by lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-df0fb080-caac-4dc9-ad18-efe9bd944609)

```text
Artikel 34. Veiligheid van de werf, minderhinder maatregelen en toegankelijkheid
34.1. Minderhindermaatregelen en toegankelijkheid
Aanvullende bepaling Stad Gent
De Stad Gent kan in het kader van haar minderhinder-beleid steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Terzake wordt o.m. ook verwezen naar de aanvullende en afwijkende bepalingen bij artikel 26 (Informatieplicht
naar de bewoners), artikel 28 (Algemene bepalingen bij de uitvoering van de werken) en artikel 29 (Uren voor
de uitvoering van de werken).
Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven.
De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst
worden en is onmiddellijk erna te verwijderen.
Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de
uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden
geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website
van de Stad Gent.
Reglement over infrastructuur- en nutswerken in Gent - pag 32 van 56
De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat
parkeerplaatsen niet langer dan noodzakelijk onttrokken worden aan het publiek gebruik, desgevallend
overeenkomstig de vergunning
De vergunninghouder neemt alle redelijke maatregelen ter voorkoming van misbruiken, ongevallen of hinder
```

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-df0fb080-caac-4dc9-ad18-efe9bd944609)

```text
(zoals het degelijk vastmaken van verkeersborden, palen en voeten).
De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze
opgesteld, en mag geen belemmering vormen voor het veilig en vlot verkeer op de rijweg, voet- en fietspaden.
De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De
veiligheid voor voetgangers en fietsers moet altijd worden gegarandeerd. Voor de plaatsing van de borden kan
enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot
verkeer van voetgangers en fietsers zo min mogelijk in het gedrag komt.
Borden ‘fietsers afstappen’ zijn in principe niet toegestaan.
Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering
van hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te
voorzien.
Hierbij moet rekening gehouden worden met o.a. volgende maatregelen :
• de openbare veiligheid garanderen (onder meer signalisatie);
• ervoor zorgen dat de verkeersafwikkeling gebeurt door toepassen van het STOP-beginsel (art. 4,
al. 2, 1° Mobiliteitsdecreet) met specifieke aandacht voor de zwakke weggebruiker en onder meer
door uitvoering in verschillende fasen
• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten
permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd
met een personenbruggetje voorzien van zijdelingse steunen;
• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers
```

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (cited by lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-df0fb080-caac-4dc9-ad18-efe9bd944609)

```text
(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de
openbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als
het voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het
voetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds.
• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch
onvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan
de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen
specifieke afspraken gemaakt worden over deze termijnen.
• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van
de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal
openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk
toelating voor heeft gegeven.
• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,
gelden volgende regels:
(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het
niveau van de bestrating en
(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de
sleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de
opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken.
Reglement over infrastructuur- en nutswerken in Gent - pag 33 van 56
```

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (context by lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-df0fb080-caac-4dc9-ad18-efe9bd944609)

```text
In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan
op deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij
overkoppelingen i.k.v. een werk kan op de bepaling over herbestrating een uitzondering worden
toegestaan.
De Stad Gent kan, voor zover gemotiveerd door specifieke omstandigheden, specifieke ‘minder
hinder’ voorwaarden en voorwaarden inzake toegankelijkheid opleggen in haar antwoord*** op de
vraag* voor een werk of in een signalisatievergunning of in haar toelating voor inname openbaar
domein.
34.2. Veiligheid van de werf
Interpretatieve nota Stad Gent
Onder het begrip veiligheid van de werf worden ook in- en uitrijbewegingen en andere manoeuvres op of langs
de werf, die de veiligheid in het gedrang kunnen brengen, verstaan.
De werkzaamheden worden uitgevoerd rekening houdend met de openbare veiligheid en met
respect voor de privé-eigendom. Het nutsbedrijf / de opdrachtgever schikt zich naar de wetgeving
voor de signalisatie van werken en hindernissen op de openbare weg en zorgt ervoor dat alle vereiste
veiligheidsbepalingen in acht worden genomen zoals beschreven in de reglementen en wettelijke
bepalingen.
Deze bepalingen zijn van toepassing op de volledige duurtijd van de werken van bij de aanvang tot
het einde van de werken, ongeacht de opdrachtgever / aannemer / uitvoerder en ongeacht eventueel
tijdelijke onderbrekingen van de effectieve werken.
```

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
opdrachtgever is tevens verantwoordelijk voor het resultaat van het herstel naast de sleuf (30 cm
links van de sleuf en 30 cm rechts van de sleuf). Bij monoliete verhardingen gebeurt de herstelling
zoals bepaald in het SB 250.
Als de Stad Gent een werk toelaat in de sperperiode van 5 jaar, dan kan ze bijkomende voorwaarden
opleggen over het herstel om te vermijden dat het herstel in de bovenbouw zichtbaar is. De Stad
Gent schrijft deze voorwaarde in, in haar antwoord*** op de vraag* voor het werk.
Reglement over infrastructuur- en nutswerken in Gent - pag 35 van 56
Herstel van werken categorie 3, in opdracht van het nutsbedrijf of derde opdrachtgever (andere dan
de Stad Gent), mag alleen nog uitgevoerd worden door personen met een geldig certificaat van de
opleiding ‘herstel standaardbestrating puntwerken’.
37.2. Voorlopige herstelling
De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet
onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt
uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals
bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke
omstandigheden.
De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever.
Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het
voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij
gemotiveerd en mits bijzondere omstandigheden).
```

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (cited by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel.
Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig
herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is
bepaald in art. 37.4.
Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en
verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant
tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op
hetzelfde niveau van de bestrating. In verband met de uitvoeringsmethoden van voorlopig herstel
kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever.
37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel
Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein
onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen
kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden
verlengd.
De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te
verbeteren of te herdoen
Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan
de opdrachtgever. Dit geldt tevens als formele ingebrekestelling.
Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij
anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de
```

### ghent-infrastructure-works-regulation-2021 p-7838b0f4d7fb1ee176e188a5 (cited by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
opdrachtgever afwijking van deze termijn aanvragen.
Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de
opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt
er ter plaatse gegaan.
Als het ‘verbeterd’ herstel door de opdrachtgever opnieuw slecht is uitgevoerd of als het
nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan
kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure
zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen
ten laste van de opdrachtgever zoals beschreven in art. 37.5.
Reglement over infrastructuur- en nutswerken in Gent - pag 36 van 56
37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever
Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan
de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te
rekenen aan die opdrachtgever in onderstaande gevallen:
• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar
• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating
voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand
aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel
• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra
sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven
```

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (context by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 37. Opbraak en herstel
Aanvullende bepaling Stad Gent
Wegmarkeringen moeten steeds hersteld worden in hun oorspronkelijke staat en kleur, tenzij anders bepaald
door de Stad Gent.
37.1. Algemeen
De werken worden uitgevoerd overeenkomstig het SB 250.
Het (nuts)bedrijf / de opdrachtgever herstelt de werkzone volgens de regels van de kunst en met
oorspronkelijke materialen. Alleen onbeschadigde materialen mogen hergebruikt worden.
Verhardingen in herbruikbare materialen ( tegels, straatstenen, ...) alsook aanhorigheden van de
wegen (boordstenen, rioolkolken, deksels, straatgoten, trottoirbanden...) worden zeer omzichtig
opgebroken, gereinigd en gesorteerd.
Als de sleuf zich juist naast de boordsteen bevindt en de boordsteen komt vrij te staan, dan kan de
Stad Gent verplichten dat het (nuts)bedrijf / de opdrachtgever deze opnieuw plaatst waarbij de
straatgoten en trottoirbanden voor het herplaatsen volledig gezuiverd worden.
Verhardingen in beton en bitumineuze verhardingen worden steeds over de volledige dikte ingezaagd
alvorens te worden opgebroken. Bitumineuze verhardingen mogen niet hergebruikt worden, ook niet
voor tijdelijk herstel. Het herplaatsen van uitgesneden asfaltplakken of gebruik van koud asfalt is niet
toegestaan.
Bij plaatsing van een leiding in het fiets- en/of voetpad (met uitzondering van monoliete
verhardingen) gebeurt de herstelling over een breedte gelijk aan de sleufbreedte. Het nutsbedrijf /
```

### ghent-infrastructure-works-regulation-2021 p-71ba7e7ffb082b70e2ef16be (context by lk-a881ccb4-35c4-40cc-923a-174bb6babe71)

```text
worden, zodra de opdrachtgevers klaar zijn om alle geplande werken van categorie 3 en dringende
werken (indien deze dringende werken in de toekomst zouden ingegeven worden in GIPOD) in te
geven en zodra GIPOD beide informatiestromen kan combineren.
• Bij werken van categorie 3 en bij dringende werken in de waarborgperiode (art. 44) van een werk
met een sperperiode van 5 jaar, indien hiervoor werkbare afspraken kunnen gemaakt worden
tussen de Stad Gent en de opdrachtgever en indien de verbeterde opleiding tot herstel voor
nutsaannemers niet blijkt te werken.
De Stad Gent kan hiervoor een algemeen geldende afspraak maken met opdrachtgevers of kan hierin
per werk of per fase van een werk een afspraak maken.
Ten laatste voor de start van de werken, verzendt het (nuts)bedrijf/ de opdrachtgever een digitale
bevestiging van de opdracht aan de Stad Gent of aan de aannemer van de Stad Gent. In dit laatste
geval wordt tegelijkertijd een kopie digitaal overgemaakt aan de Stad Gent.
De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de
sleuf/put gestart. Deze termijn kan mits grondige motivatie (o.a. weersomstandigheden, concreet
geplande heraanleg openbaar domein, …) en mits overleg worden verlengd.
Alleen werkelijk geleverde herstelprestaties worden doorgerekend. Het herstel moet gebeuren tegen
marktconforme prijzen.
37.5. Ambtshalve definitief herstel door de Stad Gent
De Stad Gent kan elk werk dat is uitgevoerd in de sperperiode en dat slecht hersteld is onmiddellijk
ambtshalve laten herstellen op kosten van de opdrachtgever verantwoordelijk voor het slechte
```

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 58. Werk
1. het aanvoeren en stockeren van materialen, niet-ingeschreven voertuigen, toestellen en
dergelijke meer, op of over het openbaar domein;
2. het aanleggen, verwijderen, uitbreiden, verplaatsen, vernieuwen, herstellen en/of onderhouden
van (nuts)voorzieningen (inclusief overkoppelingen, (huis)aansluitingen) en (gemeentelijke)
infrastructuurwerken, in, op, onder of over het openbaar domein
3. het verwijderen van alle vuilnis, aarde, resten van materialen en dergelijke meer, naar aanleiding
van de werken, van de werf en van het openbaar domein.
```

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 60. Bijlage met relevante wetgeving – leidraden
Standaardbestek 250 voor de wegenbouw : http://wegenenverkeer.be/documenten
Vademecum voetgangersvoorzieningen : http://wegenenverkeer.be/documenten/vademecum-
voetgangersvoorzieningen
Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare domein
https://wegenenverkeer.be/sites/awv/files/docs/MOW_MIN_2010_02_bis%5B1%5D.pdf (vermeld
in art. 15 en 28)
B.Vl.Reg. 08.01.2016 houdende goedkeuring van het technisch reglement voor de distributie van gas
in het Vlaamse Gewest (TRDG), B.S., 07.04.2016 Inforum 299682 (http://www.vreg.be/nl/technische-
reglementen):
Reglement over infrastructuur- en nutswerken in Gent - pag 46 van 56
“Art. III.3.3.23. Na goedkeuring van de offerte voor een eenvoudige aansluiting spreken de
aanvrager en de aardgasdistributienetbeheerder een uitvoeringsdatum af, waarbij de aanvrager
kan eisen dat de uitvoering gebeurt binnen vijftien werkdagen na de betaling. Enkel in
uitzonderlijke omstandigheden en na motivatie, kan de aardgasdistributienetbeheerder van die
termijn afwijken. (…)
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
Artikel 28. Algemene bepalingen bij de uitvoering van de werken
Aanvullende bepaling Stad Gent
Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor
de uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):
domeintoelating/reservatievergunning, signalisatievergunning/uitvoeringsvergunning, jaartoelating. In het
kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden.
Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op
schoolfietsroutes.
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen, zoals nader bepaald onder artikel 29. Het werftransport maakt zoveel mogelijk gebruik
van het hoger wegennet. Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid
van transport over water overwogen worden. Als het om een watergebonden werf gaat, toont de opdrachtgever
de feitelijke onmogelijkheid van watertransport (of werfinrichting) aan.
Bij laad- en losbewegingen op de rijweg wordt steeds maximaal aandacht gegeven aan een voldoende en veilige
doorgang voor voetgangers en fietsers;
Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen
geven, conform artikel 45 van het KB van 1/12/1975.
De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert
```

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
alle bepalingen van deze code. Deze bepalingen uit de code worden zoveel als mogelijk afgestemd
met de ‘Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare
domein in Vlaanderen’.
Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders
afgesproken.
De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor
een werk gestipuleerde uitvoeringsmodaliteiten en voorwaarden.
Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt.
Reglement over infrastructuur- en nutswerken in Gent - pag 29 van 56
Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf.
De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de
domeinbeheerder, van derden, …) en houdt deze intact.
Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het
verleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar
en/of beheerder.
Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan
laat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,
vermeld op de aanduidingsplaat, indien het voor de uitvoering van de werken noodzakelijk was ze
tijdelijk te verwijderen. De omkaderingen (ook onderkaders) en straatpotten worden zodanig
geplaatst, dat een normale bediening van de toestellen gewaarborgd is. Ontmoet hij problemen met
```

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

