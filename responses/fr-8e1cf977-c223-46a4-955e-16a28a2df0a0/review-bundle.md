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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at eb5a4a524b5f0e6818b1010846ee19e33c2511f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at eb5a4a524b5f0e6818b1010846ee19e33c2511f8"
 }
]
```

## lk-7fdba60e-deff-407a-821e-34cf77f55aec

- inputSha256: `8e4b2224559bb342e7006683d9438d53c49110fc3b6fc8c644ab7297fedc17b1`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-3936eb755dd8aa9e860e4fca (context), public-road-code-royal-decree-2024/p-c34b042a516085d211394907 (cited), public-road-code-royal-decree-2024/p-983e1c4129ba1de1cc6c6be4 (cited), public-road-code-royal-decree-2024/p-0f70f4dfb9ba793d182161e6 (context), public-road-code-royal-decree-2024/p-625220546926f686841918c0 (cited), public-road-code-royal-decree-2024/p-23cd472cd9044eff0ed6ec38 (context), public-road-code-amendment-royal-decree-2026-06-30/p-eb6649778cfe57b4e70a1275 (context), public-road-code-amendment-royal-decree-2026-06-30/p-179d4bbb17da0e07f23a2add (cited), public-road-code-amendment-royal-decree-2026-06-30/p-b64008ba6ae153429939bb03 (context), public-road-code-royal-decree-2024/p-ada8952f5234015ac3ef38e4 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fdba60e-deff-407a-821e-34cf77f55aec","kind":"obligation","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), art. 5: signallers (signaalgevers) may direct traffic only to protect crossing or accompanied children, persons with a disability or older persons, groups of road users, cultural, sports and tourist events, and cycle races and non-motorised sports competitions; they wear a marked retro-reflective vest, carry a C3 disc or red light and meet a minimum age; works are not a listed case","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers."},{"id":"e2","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"De signaalgevers mogen aanwijzingen geven aan de weggebruikers in de volgende gevallen:"},{"id":"e3","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"om de veiligheid te verzekeren bij het oversteken of begeleiden van kinderen te voet of per fiets, personen met een handicap of oudere personen;"},{"id":"e4","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"om de veiligheid te verzekeren van groepen weggebruikers tijdens hun tocht;"},{"id":"e5","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"om de veiligheid te verzekeren tijdens culturele, sportieve en toeristische evenementen;"},{"id":"e6","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"om de veiligheid te verzekeren tijdens wielerwedstrijden en niet gemotoriseerde sportwedstrijden- of competities."},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"een retro-reflecterende veiligheidsvest dragen met het opschrift \"signaalgever\" op de voorkant en de achterkant"},{"id":"e8","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven."},{"id":"e9","sourceId":"public-road-code-royal-decree-2024","passageId":"p-625220546926f686841918c0","quote":"De verwijzing naar werfleiders en begeleiders van uitzonderlijk vervoer wordt uit de tekst geschrapt, aangezien deze onder de bevoegdheid van de gewesten vallen."},{"id":"e10","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-179d4bbb17da0e07f23a2add","quote":"Er wordt heringevoerd dat de schijf waarop het verkeersbord C3 afgebeeld is en die door signaalgevers wordt gebruikt, moet voldoen aan het model dat is vastgesteld door de minister die bevoegd is voor het wegverkeer"},{"id":"e15","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"2° een minimumleeftijd hebben van:\na) 25 jaar voor groepen motorfietsers;"},{"id":"e16","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"b) 18 jaar voor wielerwedstrijden en niet gemotoriseerde sportwedstrijden of competities of tijdens culturele, sportieve en toeristische evenementen, groepen ruiters;"},{"id":"e17","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"c) 16 jaar voor het oversteken of begeleiden van kinderen, personen met een handicap, oudere personen of voor groepen weggebruikers andere dan motorfietsers of ruiters."},{"id":"e18","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"1° het verkeer stilleggen;\n2° het verkeer omleiden"},{"id":"e19","sourceId":"public-road-code-royal-decree-2024","passageId":"p-983e1c4129ba1de1cc6c6be4","quote":"3° de aanwijzingen van de signaalgevers gegeven overeenkomstig artikel 5 van dit reglement;"},{"id":"e20","sourceId":"public-road-code-royal-decree-2024","passageId":"p-983e1c4129ba1de1cc6c6be4","quote":"1° de bevelen van de bevoegde personen gegeven overeenkomstig artikel 4;\n2° de verkeerslichten wanneer deze regelmatig zijn naar de vorm en voldoende zichtbaar zijn."},{"id":"e21","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is [1 en waarvan het model bepaald wordt door de minister bevoegd voor het wegverkeer]1 of met het in artikel 4, § 2, 3° bedoelde rood licht;"},{"id":"e22","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Signallers (signaalgevers) under the federal Code of the public road, and road users who must follow their directions.","evidenceIds":["e1","e2"]},"action":{"text":"Signallers may direct traffic only in the four listed cases, wearing the marked vest and using the C3 disc (of the model set by the road-traffic minister) or a red light; road users must follow their directions at once.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e10","e21"]},"conditions":[{"text":"No directions where traffic lights regulate traffic, or on motorways, expressways and their slip roads.","evidenceIds":["e8"]},{"text":"The only directions are stopping and diverting traffic.","evidenceIds":["e18"]},{"text":"Orders of competent persons and traffic lights go before the directions of signallers; those directions go before road signs, markings and traffic rules (art. 6).","evidenceIds":["e20","e19"]}],"exceptions":[{"text":"Works sites are not among the listed cases; the 2024 report to the King says references to site managers (werfleiders) and escorts of exceptional transport were removed because these fall under regional competence.","evidenceIds":["e3","e4","e5","e6","e9"]}],"quantities":[{"text":"Minimum age: 25 for groups of motorcyclists; 18 for races, sports competitions, events and groups of riders on horseback; 16 for crossing or accompanying persons and other groups.","evidenceIds":["e15","e16","e17"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026). Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","For Flanders, art. 5 of the Flemish traffic regulation (Codex version from 1 June 2027) was read on 10 December 2026; it states no minimum age, training or appointment rule for site supervisors, and the properties of the C3 disc set by the Flemish minister are not archived. The Brussels and Walloon rules on signallers at works were not read in this follow-up.","Until 31 May 2027 the 1975 regulation applies; its rule on site supervisors is in lk-b89e0523.","Split on 26 December 2026 from lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd; this record states only the signallers of the federal Code (art. 5).","LR5 improvement 2026-12-26: classified as an obligation, because the article sets rules of conduct.","LR5 improvement 2026-12-26: the rule on the disc and the red light quoted from art. 5, § 3 itself.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd","evidenceIds":["e1"],"note":"Atomic successor: the signallers of the federal Code (art. 5)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e22"],"note":"Future rule, not yet in force: art. 86 of the royal decree of 3 June 2024 (Code of the public road), as changed by art. 58 of the royal decree of 30 June 2026, lets art. 5 start on 1 June 2027. The amendments to art. 5 in the decree of 30 June 2026 took effect on 16 July 2026, but only change a text that is not yet applicable. Until then the 1975 Road Code applies. A further postponement after 31 August 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8b1df79f-2337-43ae-a52d-652a998c0ea8

- inputSha256: `ab90c2f4aeb1111daabb18f62002643f92212e8015559117ee9966e0fc53f223`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-e4b261b0e8113d90dd7227ba (context), public-road-code-royal-decree-2024/p-992ed8f5566b44e267ea3e03 (cited), public-road-code-royal-decree-2024/p-197953cf934f7d4421948a97 (cited), public-road-code-royal-decree-2024/p-13bb55442f9fff0c4f0aa2cf (cited), public-road-code-royal-decree-2024/p-c2a8028eaafe88867e988e83 (cited), public-road-code-royal-decree-2024/p-248f04c9bc0b70d928f94dd0 (context), public-road-code-amendment-royal-decree-2026-06-30/p-de5c0251ed7df51dae8288be (context), public-road-code-amendment-royal-decree-2026-06-30/p-ce7265e10d30eba90d0fe639 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-c334778b98f88a44748f7b80 (context), public-road-code-amendment-royal-decree-2026-06-30/p-f959cc500167feb4e1e2a9fd (context), public-road-code-amendment-royal-decree-2026-06-30/p-f1d5b4c4c80010727116520d (cited), public-road-code-amendment-royal-decree-2026-06-30/p-244eab4a8f0bcf8891521bd1 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context), public-road-code-royal-decree-2024/p-f0982f5ac9537d6f11209fc6 (context), public-road-code-royal-decree-2024/p-dd8eb1df7721c5aa1b3c71e3 (cited), public-road-code-royal-decree-2024/p-03dade0873928264add7aaf4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b1df79f-2337-43ae-a52d-652a998c0ea8","kind":"exception","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), arts. 28, 29 and 30: vehicles that serve a work on a reserved road, in a pedestrian zone or in a play street have access there; their drivers give priority to pedestrians and playing persons and, in motor vehicles, also to cyclists and speed pedelecs; school streets (art. 31) list no such access, but vehicles for road supervision, control and maintenance are exempt from the access limits where their task justifies it (art. 55, § 4)","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e3","sourceId":"public-road-code-royal-decree-2024","passageId":"p-992ed8f5566b44e267ea3e03","quote":"hebben toegang tot voorbehouden wegen:"},{"id":"e4","sourceId":"public-road-code-royal-decree-2024","passageId":"p-992ed8f5566b44e267ea3e03","quote":"de voertuigen die dienen voor een werk op deze voorbehouden weg;"},{"id":"e5","sourceId":"public-road-code-royal-decree-2024","passageId":"p-197953cf934f7d4421948a97","quote":"Alleen de volgende bestuurders hebben toegang tot de voetgangerszones:"},{"id":"e6","sourceId":"public-road-code-royal-decree-2024","passageId":"p-197953cf934f7d4421948a97","quote":"de voertuigen die dienen voor een werk in de voetgangerszone;"},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-13bb55442f9fff0c4f0aa2cf","quote":"Alleen de volgende bestuurders hebben toegang tot de speelstraat:"},{"id":"e8","sourceId":"public-road-code-royal-decree-2024","passageId":"p-13bb55442f9fff0c4f0aa2cf","quote":"de voertuigen die dienen voor een werk in de speelstraat;"},{"id":"e9","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c2a8028eaafe88867e988e83","quote":"Alleen de volgende bestuurders hebben toegang tot de schoolstraat:"},{"id":"e10","sourceId":"public-road-code-royal-decree-2024","passageId":"p-197953cf934f7d4421948a97","quote":"De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen."},{"id":"e11","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-ce7265e10d30eba90d0fe639","quote":"Art. 15. In artikel 28 van hetzelfde besluit worden de volgende wijzigingen aangebracht:"},{"id":"e12","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-ce7265e10d30eba90d0fe639","quote":"de voertuigen die dienen voor een werk op deze voorbehouden weg;"},{"id":"e13","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-f1d5b4c4c80010727116520d","quote":"De toegang tot voorbehouden wegen (art. 28) wordt aangepast zodat die beter aansluit bij de realiteit; zo is het logisch dat bewoners, voertuigen die er moeten leveren en voertuigen van en naar de aanliggende percelen er steeds toegang hebben."},{"id":"e14","sourceId":"public-road-code-royal-decree-2024","passageId":"p-992ed8f5566b44e267ea3e03","quote":"De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs."},{"id":"e15","sourceId":"public-road-code-royal-decree-2024","passageId":"p-197953cf934f7d4421948a97","quote":"De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs."},{"id":"e16","sourceId":"public-road-code-royal-decree-2024","passageId":"p-13bb55442f9fff0c4f0aa2cf","quote":"De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs."},{"id":"e17","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c2a8028eaafe88867e988e83","quote":"3° de houders van een vrije doorgangskaart"},{"id":"e18","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e19","sourceId":"public-road-code-royal-decree-2024","passageId":"p-dd8eb1df7721c5aa1b3c71e3","quote":"§ 4. De bepalingen van de artikelen 7, § 1, 9, § 2, eerste, tweede en derde lid, 9, § 4, 9, § 5, 10, § 1 tot 5, 20, 21, 22, [1 ...]1 28, § 1, 29, § 1, 30, § 1, 31, § 1, 40, § 1 en 74, § 5, 2° gelden niet voor de voertuigen voor toezicht, controle en onderhoud van het wegennet, als de aard van hun opdracht het rechtvaardigt."}],"actor":{"text":"Drivers of vehicles that serve a work on the reserved road, in the pedestrian zone or in the play street.","evidenceIds":["e4","e6","e8"]},"action":{"text":"Have access to the reserved road, pedestrian zone or play street where the work is.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Outside the exception of art. 55, § 4, access to pedestrian zones and play streets is limited to the listed drivers; the works vehicle must serve a work in that zone or street.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Art. 28, § 1 was replaced by art. 15 of the royal decree of 30 June 2026; the report to the King explains the access list was adapted to practice.","evidenceIds":["e11","e12","e13"]},{"text":"Drivers give priority to pedestrians and persons playing and stop if necessary. Drivers of motor vehicles also give priority to cyclists and speed pedelecs riding there and stop if necessary (§ 3 of each article).","evidenceIds":["e10","e14","e15","e16"]}],"exceptions":[{"text":"Vehicles for the supervision, control and maintenance of the road network: the access limits of arts. 28, § 1, 29, § 1, 30, § 1 and 31, § 1 do not apply to them where the nature of their task justifies it (art. 55, § 4). This includes school streets.","evidenceIds":["e19"]},{"text":"School streets: art. 31, § 1 lists only cycles and speed pedelecs, medical and home-care vehicles, and holders of a free-passage card. A works vehicle outside the exception of art. 55, § 4 would need such a card; who issues it was not read.","evidenceIds":["e9","e17"]}],"timing":[{"text":"From 1 June 2027.","evidenceIds":["e18"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026). Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","What counts as a vehicle that \"serves a work\" (dienen voor een werk) is not defined in the cited text; access signs (for example C3 with sub-plates or R9 symbols) and municipal regulations may set their own conditions, which were not read. A free-passage card issued by the road authority is a separate route (art. 28, § 1, 10°). Municipal permits for occupying the public road are not covered.","Split on 26 December 2026 from lk-ceaa1306-2b92-421c-80c1-1648740f1332; this record states only access to reserved roads, pedestrian zones and play streets.","LR5 improvement 2026-12-26: the exception of art. 55, § 4 for road-maintenance vehicles added.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ceaa1306-2b92-421c-80c1-1648740f1332","evidenceIds":["e3"],"note":"Atomic successor: access to reserved roads, pedestrian zones and play streets."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e18"],"note":"Future rule, not yet in force: art. 86 of the royal decree of 3 June 2024 (Code of the public road), as changed by art. 58 of the royal decree of 30 June 2026, lets arts. 28 to 31 and 55 start on 1 June 2027. The amendments to these articles in the decree of 30 June 2026 took effect on 16 July 2026, but only change a text that is not yet applicable. Until then the 1975 Road Code applies. A further postponement after 31 August 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f

- inputSha256: `5418be5d150514eb525a630594441425e53f49576b3fb4f7bbc652ba25fbed98`
- dependencyDigests: `{"lk-17685048-6e38-4b93-b391-935ea8d267dc": "d0952976434f49cf73cd036a162c49315d4d818de63de93c4b97b9f31a2dcaf6", "lk-df50f958-d21b-4b53-8ddb-1e20a6504e10": "d04c572d7bf9471afcd7c6a713d578d581cab226ba9a1450e5def8840556bbef"}`
- passages: flemish-soil-decree-2006/p-e798684dbd816210e1a15012 (cited), flemish-soil-decree-2006/p-b51ed21f3af3d19725177c4d (cited), flemish-soil-decree-2006/p-adf8cd445b5793ef34ccfdc2 (context), flemish-soil-decree-2006/p-9c6bb15ae4cf71fe39368198 (context), flemish-soil-decree-2006/p-ae1e9889991d2ea5fa1c5623 (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (cited), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (context), flemish-vlarebo-2007/p-70b06ad5ea768b87c0b27ffc (context), flemish-vlarebo-2007/p-01db6e6f5e3b37041b7d4428 (cited), flemish-vlarebo-2007/p-94111334c6b96bccb6b2b89b (context), flemish-vlarebo-2007/p-b73e47a5baa06e2deda8505b (context), flemish-vlarebo-2007/p-268a926d5ed17ad29ad4e22e (cited), flemish-vlarebo-2007/p-5b626190e0ed247c9d1224a8 (cited), flemish-vlarebo-2007/p-a32f04c7e54d98cff270adaa (context), flemish-vlarebo-2007/p-81d62e577ed243d5f0959153 (context), flemish-vlarebo-2007/p-a65c9fa6445f9a26a5102a5f (cited), flemish-vlarebo-2007/p-4904b2337effea02cafe27ec (context), flemish-vlarebo-2007/p-92b8e6603f8519790c870847 (context), flemish-vlarebo-2007/p-d8387e0db2304f7b2e170da4 (cited), flemish-vlarebo-2007/p-76be2f9b6b5921836e87a65a (context), flemish-soil-decree-2006/p-53e6c903270f6ba36db6b2ec (context), flemish-soil-decree-2006/p-39b0036224c24fe3e46cd17d (cited), flemish-soil-decree-2006/p-430f97f28b94b954065538c2 (context), flemish-soil-decree-2006/p-11c05d700f7ac597955bb054 (context), flemish-soil-decree-2006/p-872cf3769468a34dd4deb6a1 (cited), flemish-soil-decree-2006/p-826913472e6f9978d714cb7c (context), flemish-soil-decree-2006/p-10f70e7be6b9885a127dbaf6 (context), flemish-soil-decree-2006/p-b1af062c4eecd6482b8862f9 (cited), flemish-soil-decree-2006/p-41d3e33e8faad16a3d971093 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f","kind":"obligation","title":"Flemish Soil Decree art. 71, § 3 (version from 1 June 2008): the person who has to carry out aftercare (nazorg) provides financial security, when OVAM asks for it, to guarantee the duty to carry out that aftercare; VLAREBO arts. 8 to 12 set the forms, amount, duration and adjustment","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-b51ed21f3af3d19725177c4d","versionId":"1083050","versionStart":"2008-06-01","versionEnd":"2999-12-31","quote":"§ 3. De persoon die tot nazorg moet overgaan, stelt op verzoek van de OVAM financiële zekerheden tot waarborg van zijn verplichting om de nazorg uit te voeren. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-ae1e9889991d2ea5fa1c5623","versionId":"1083050","versionStart":"2008-06-01","versionEnd":"2999-12-31","quote":"§ 1. De OVAM kan nazorg opleggen in het conformiteitsattest van het bodemsaneringsproject of van het beperkt bodemsaneringsproject, of in de eindverklaring."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e798684dbd816210e1a15012","versionId":"1083050","versionStart":"2008-06-01","versionEnd":"2999-12-31","quote":"§ 2. De nazorg wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden, vermeld in het conformiteitsattest of de eindverklaring, en conform de standaardprocedure vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure, wordt de nazorg uitgevoerd volgens een code van goede praktijk."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e287476522d8097d5552494e","versionId":"1505113","versionStart":"2024-06-22","quote":"25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-01db6e6f5e3b37041b7d4428","versionId":"1520615","versionStart":"2025-01-23","quote":"Een financiële zekerheid in het kader van het Bodemdecreet kan de volgende vormen aannemen, afzonderlijk of in combinatie :\n1° een onherroepelijke garantie van de volgende kredietinstellingen :\na) een kredietinstelling die vergund is krachtens de wet van 25 april 2014 op het statuut van en het toezicht op kredietinstellingen en beursvennootschappen;\nb) een kredietinstelling die ressorteert onder een andere lidstaat van de Europese Unie en die, krachtens voormelde wet van 25 april 2014, haar werkzaamheden op het Belgische grondgebied mag uitoefenen;\n2° een onherroepelijke garantie van een verzekeringsonderneming die toegelaten is krachtens de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen;\n3° een verpande rekening van een kredietinstelling, vermeld in punt 1°.\nDe OVAM kan ook een andere financiële zekerheid aanvaarden als ze van oordeel is dat die financiële zekerheid voldoende garantie geeft dat de verplichtingen bij of krachtens het Bodemdecreet kunnen worden nagekomen."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-268a926d5ed17ad29ad4e22e","versionId":"1106066","versionStart":"2008-06-01","quote":"Het bedrag van de financiële zekerheid wordt door de OVAM vastgesteld op basis van een door haar goedgekeurde raming van de kosten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.\nDe OVAM kan een lager bedrag dan vermeld in het eerste lid aanvaarden op basis van elementen die de zekerheidsteller aanbrengt om te motiveren dat het risico dat de OVAM de financiële zekerheid moet aanspreken beperkt is.\nDe OVAM kan een hoger bedrag dan vermeld in het eerste lid vaststellen op basis van een inschatting van de risico's dat de gekozen techniek om de bodemverontreiniging te behandelen niet of in onvoldoende mate leidt tot het realiseren van de doelstellingen van het Bodemdecreet."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-5b626190e0ed247c9d1224a8","versionId":"1106067","versionStart":"2008-06-01","quote":"De looptijd van de financiële zekerheid moet minstens de duurtijd dekken van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-a65c9fa6445f9a26a5102a5f","versionId":"1356473","versionStart":"2019-04-01","quote":"De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-d8387e0db2304f7b2e170da4","versionId":"1277546","versionStart":"2016-02-01","quote":"Onder meer in de volgende gevallen kan de OVAM de zekerheidsteller de verplichting opleggen om de vorm, het bedrag of de looptijd van de gestelde financiële zekerheid binnen een door haar bepaalde termijn aan te passen :\n1° als de termijn voor de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld, niet of in onvoldoende mate wordt nageleefd;\n2° als de OVAM van oordeel is dat het voorstel tot grote wijziging of aanvulling van het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject een aanpassing van de gestelde financiële zekerheid rechtvaardigt;\n3° als de OVAM van oordeel is dat het nieuwe bodemsaneringsproject of het nieuwe beperkt bodemsaneringsproject, opgelegd krachtens artikel 64, tweede lid, van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;\n4° als de OVAM van oordeel is dat het bodemsaneringsproject of het beperkt bodemsaneringsproject opgesteld in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;\n5° als de OVAM op basis van het eindevaluatieonderzoek van oordeel is dat de resultaten van de bodemsaneringswerken een aanpassing van de gestelde financiële zekerheid rechtvaardigen."},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-39b0036224c24fe3e46cd17d","versionId":"1329965","versionStart":"2018-02-12","quote":"§ 3. Voor de bodemonderzoeken en bodemsaneringen die worden uitgevoerd in het kader van § 2, kan de Vlaamse Regering afwijkingen toestaan op de toepassing van artikel 38 tot en met 68 en van artikel 71."},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-872cf3769468a34dd4deb6a1","versionId":"1248664","versionStart":"2016-02-01","quote":"De bepalingen van hoofdstuk V en hoofdstuk VI zijn van overeenkomstige toepassing op de bodemsanering van waterbodems, met uitzondering van de bepalingen vastgesteld krachtens artikelen 48, 51, 58, § 2, en 66, voor zover de saneringswerken plaatsvinden binnen een strook vanaf de bovenste rand van het talud van het oppervlaktewaterlichaam tot vijf meter landinwaarts."},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-b1af062c4eecd6482b8862f9","versionId":"1548631","versionStart":"2026-08-20","quote":"De saneringsplichtige, vermeld in artikel 11, 22, 132, § 1, en artikel 157, eerste lid, stelt op verzoek van de OVAM, financiële zekerheden tot waarborg van de uitvoering van de verplichting tot beschrijvend bodemonderzoek, bodemsanering en eventuele nazorg opgelegd door of krachtens dit decreet. De OVAM kan de aanpassing van de voormelde financiële zekerheid eisen. De Vlaamse Regering stelt nadere regels vast over het bedrag en de looptijd van de financiële zekerheden, en de wijze waarop die financiële zekerheden worden gesteld en aangepast."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."}],"actor":{"text":"The person who has to carry out the aftercare (de persoon die tot nazorg moet overgaan). § 3 does not say who that is, and does not name the contractor who does the works.","evidenceIds":["e1"]},"action":{"text":"Provides financial security to guarantee the duty to carry out the aftercare.","evidenceIds":["e1"]},"conditions":[{"text":"OVAM asks for the security; § 3 creates no duty to provide it without that request.","evidenceIds":["e1"]},{"text":"There is aftercare to carry out: OVAM can impose it in the certificate of conformity of the (limited) soil remediation project or in the final declaration (§ 1).","evidenceIds":["e2"]},{"text":"Aftercare means measures of monitoring, control and, where needed, repair to keep protecting people or the environment against the risks of soil contamination after soil remediation (art. 2, 25°).","evidenceIds":["e4"]},{"text":"The aftercare itself is carried out under the direction of a soil remediation expert, on the conditions of the certificate or final declaration and the standard procedure, or a code of good practice if there is no such procedure (§ 2).","evidenceIds":["e3"]},{"text":"Forms (VLAREBO art. 8): an irrevocable guarantee of a credit institution or insurer as described there, or a pledged account at such a credit institution, alone or combined; OVAM can accept another security that it considers sufficient.","evidenceIds":["e5"]},{"text":"Amount (VLAREBO art. 9): OVAM sets it on the basis of a cost estimate that it approved; it can accept a lower amount or set a higher one on the grounds stated there.","evidenceIds":["e6"]},{"text":"Art. 71 also applies, by art. 135, to the remediation of waterbeds: chapters V and VI, and art. 71 is in chapter VI, apply correspondingly there. The exclusions in art. 135 concern provisions adopted under arts. 48, 51, 58, § 2, and 66, not art. 71. The sentence ends with the proviso 'voor zover de saneringswerken plaatsvinden binnen een strook vanaf de bovenste rand van het talud van het oppervlaktewaterlichaam tot vijf meter landinwaarts' (in so far as the remediation works take place within a strip from the top edge of the bank of the surface water body to five metres inland). Read as limiting the exclusions, the proviso leaves art. 71 applicable to waterbed remediation wherever it takes place; read as limiting the whole corresponding application of chapters V and VI, art. 71 would apply only to works within that strip. The text does not settle which reading is meant.","evidenceIds":["e11"]},{"text":"Next to this rule, art. 161bis (from 20 August 2026) requires the person liable to remediate under art. 11, 22, 132, § 1, or 157, first paragraph, to provide security on request of OVAM for descriptive soil investigation, remediation and any aftercare; OVAM can demand its adjustment.","evidenceIds":["e12"]}],"exceptions":[{"text":"Art. 97, § 3: for soil investigations and remediations that a recognised soil remediation organisation carries out under art. 97, § 2, the Flemish Government can allow derogations from art. 71. Whether it did was not checked.","evidenceIds":["e10"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e13"]}],"timing":[{"text":"No term for providing the security is stated in § 3.","evidenceIds":["e1"]},{"text":"Duration (VLAREBO art. 10): the security covers at least the time needed to perform the duties for which it is given.","evidenceIds":["e7"]},{"text":"Change afterwards: the provider of the security can ask OVAM to reduce its amount or duration (VLAREBO art. 11), and art. 12 lets OVAM require an adjustment of its form, amount or duration within a term that OVAM sets, among others after the final evaluation investigation.","evidenceIds":["e8","e9"]}],"limitations":["Source: consolidated Flemish Codex text. The version of art. 71 is in force from 1 June 2008; its end date 31 December 2999 is a placeholder of the publisher, not a legal end date. The archive also holds a future version (placeholder start 1 January 3000, so its commencement is unknown) that keeps § 3 unchanged and drops only the appeal paragraph of § 1.","Art. 161bis is a separate and wider rule and had no record of its own when this record was written. How it relates to art. 71, § 3, for the same aftercare is not stated in the text (UNKNOWN).","Other articles have their own security rule that also covers aftercare: art. 104, § 2, and art. 109, § 2 (transfer of risk land), art. 115, § 4 (accelerated transfer) and art. 122, § 4 (closure of a risk installation). They are not part of this claim.","UNKNOWN: whether someone who remediates voluntarily (art. 92) is a person who has to carry out aftercare for § 3; art. 92 does not list art. 71 among the articles that it applies correspondingly.","The appeal in § 1 is against the decision of OVAM in § 1; the text of § 3 mentions no separate appeal against a request for security.","Negative scenario: a contractor who performs aftercare works for a client does not owe this security merely because it does the works.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-24: the waterbed condition now states the five-metre strip proviso of art. 135 and the two readings of it, which the text does not settle."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-17685048-6e38-4b93-b391-935ea8d267dc","evidenceIds":["e6"],"note":"VLAREBO art. 9 sets the amount of the security."},{"type":"DEPENDS_ON","target":"lk-df50f958-d21b-4b53-8ddb-1e20a6504e10","evidenceIds":["e7"],"note":"VLAREBO art. 10 sets the minimum duration."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e12","e1"],"note":"Latest start among the parts stated: art. 161bis of the Soil Decree, which the record sets beside the main rule, is archived in its version from 20 August 2026. Art. 71, § 3, which holds the duty itself, stands in its version from 1 June 2008, so that duty already applied before this date. The definition of aftercare is quoted in the version from 22 June 2024, and VLAREBO arts. 8 to 12 in versions from 1 June 2008 to 23 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date is known: 31 December 2999 in the archive is a placeholder, and the later version of art. 71 has no start date yet and keeps § 3 unchanged. Later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75

- inputSha256: `665b2df046c0714ef9576dfe16a097d39d731073e7a18171e6f1cdcdd8628871`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-28c65a554e44af7eabfbf693 (cited), ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (cited), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75","kind":"obligation","title":"Ghent NINF regulation, art. 38 (storage): materials, unregistered vehicles and equipment are stored on public domain only in the zones shown in the valid signalling plan, stacked in a safe place set in consultation with the City's contact person or the police, and secured and signalled as their permission requires; storage may start at the earliest five working days before the works and ends (including all waste, soil and residues) five working days after the repair; after one month of standstill storage is removed at once; non-reusable materials are removed at least twice a week and the public domain is free of them during weekends and holidays, more often where the City requires; non-compliant storage may be removed ex officio at the client's cost after a set term has passed, and at once in an acute safety problem","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De materialen worden op een veilige plaats gestapeld in afwachting van hergebruik of wegname."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Deze plaats wordt bepaald in overleg met de contactpersoon van de Stad Gent of de politie."},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"de politie of de contactpersoon van de Stad Gent verlengd worden. De stockage wordt beveiligd en"},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"gesignaleerd conform de toelating afgeleverd door de politie of de contactpersoon van de Stad Gent."},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"verwijderd van het openbaar domein, tenzij anders afgesproken en voor zover in overeenstemming"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"met de signalisatievergunning (indien van toepassing)."},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen."},{"id":"e24","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."}],"actor":{"text":"The utility company or client of works in Ghent for the twice-weekly removal of waste and surplus material; the City for the summons, removal ex officio and recovery of costs. The other storage sentences name no addressee; in practice the contractor stores the material.","evidenceIds":["e9","e12"]},"action":{"text":"Store materials, unregistered vehicles and equipment on the public domain only as permitted, and clear storage and waste within the set terms.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Materials, unregistered vehicles and equipment are stored on public domain only in the zones of the valid signalling plan.","evidenceIds":["e2","e3"]},{"text":"The materials are stacked in a safe place pending reuse or removal; that place is set in consultation with the City's contact person or the police.","evidenceIds":["e14","e15"]},{"text":"The storage is secured and signalled in line with the permission given by the police or the City's contact person.","evidenceIds":["e16","e17"]},{"text":"Non-reusable materials are removed at least twice a week unless agreed otherwise, and the public domain is free of them during weekends and holiday periods; the City may require more frequent or daily removal in some places or during events.","evidenceIds":["e9","e10","e11"]},{"text":"If storage does not meet the rules, the City may summon the client to remove it within a set term and, if it is not removed by then, have it removed ex officio and recover the costs (including administrative costs) from the client; in an acute safety problem the City may have the storage removed ex officio at once.","evidenceIds":["e12","e20","e21"]}],"timing":[{"text":"Storage starts at the earliest five working days before the works, unless agreed otherwise.","evidenceIds":["e4"]},{"text":"Storage, including all waste, soil and material residues, ends five working days after the repair; the police or City contact may extend this.","evidenceIds":["e5","e6"]},{"text":"After one month of standstill, storage is removed from the public domain at once, unless agreed otherwise and in so far as this is in line with the signalling permit (if applicable).","evidenceIds":["e7","e18","e19"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e24"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"quantities":[{"text":"Five working days before and after; at least twice a week; one month standstill.","evidenceIds":["e4","e6","e9","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Ghent site could show the office's storage window and a twice-weekly waste pick-up reminder; Flie tracks no vehicles or locations.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a), the safe stacking place set with the City's contact person or the police, the securing and signalling of the storage, the signalling-permit proviso to removal after a standstill and the immediate ex officio removal in an acute safety problem are added from art. 38. Quotations re-checked against the archived text.","LR5 improvement 2026-12-24: after two Opus final reviews, the art. 59 meaning of working day is stated (claude-w25-rev-b f2). Quotations re-read against the archived text.","Split on 26 December 2026 from lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d; this record states only the storage of materials and equipment.","The twice-weekly removal of non-reusable materials is kept in this record because art. 38 sets it as part of the same storage regime for the same works; its own addressee is named. The power of the City to summon, remove and recover costs is kept in this record because it is only the consequence of breaking this storage regime. Parking in the site zone is stated in lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c.","LR5 improvement 2026-12-26: the addressees of each storage rule named, and the reason given for keeping the power of the City in this record.","LR5 improvement 2026-12-26: the reason for keeping the twice-weekly removal in this record given.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d","evidenceIds":["e2"],"note":"Atomic successor: the storage of materials and equipment."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e13"],"note":"Art. 69 of the Ghent regulation on infrastructure and utility works: in force from 1 April 2021, except chapter III (annual authorisation). Art. 38, on which this record rests, is outside that chapter. Permits given before that date stay valid under the transitional rule of art. 69. The archived copy is the text approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90

- inputSha256: `6891782348addd1bfe864e3fe239c185bb47be1e651310313e0534410b6c97e7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5af36b96e82dadebd35605eb (context), flemish-energy-decree-2009/p-33f28e5774e123ef79c2683d (cited), flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (context), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (cited), flemish-energy-decree-2009/p-ae189a9619895107a530e8d3 (context), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (cited), flemish-energy-decree-2009/p-3c97ca3c283912f4ee4719c3 (cited), flemish-energy-decree-2009/p-5d326a5954229dc86cf02802 (context), flemish-energy-decree-2009/p-96a32c9eafa2c468cc641349 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90","kind":"financial","title":"Flemish Energy Decree art. 13.4.10 § 1/1: VEKA fines a suspended energy expert who still acts as one EUR 500 per EPC submitted","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-11dcd52568b9b8585b8b35a9","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-96a32c9eafa2c468cc641349","versionId":"1540878","versionStart":"2026-03-21","quote":"De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar"}],"actor":{"text":"VEKA, against a suspended energy expert.","evidenceIds":["e8"]},"action":{"text":"Imposes a fine; the text leaves no choice (\"legt ... op\").","evidenceIds":["e8"]},"conditions":[{"text":"The suspended expert acts as an energy expert in breach of the conditions of the suspension.","evidenceIds":["e8"]},{"text":"The procedure of art. 13.4.8 applies correspondingly (§ 4): VEKA notifies the fine with reasons by registered letter; the person concerned may send counter-arguments by registered letter within thirty days, after which the decision is final; payment within sixty days after the notification; the claim lapses after five years.","evidenceIds":["e9","e10","e11","e12","e13"]}],"quantities":[{"text":"EUR 500 per EPC submitted.","evidenceIds":["e8"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Distinguish discretionary sanctions from mandatory post-default penalties, hearing requirement and separate suspension breach. Verify exact subsection.","Split on 26 December 2026 from lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a; this record states only the fine for a suspended expert (§ 1/1).","LR5 improvement 2026-12-26: the procedure of art. 13.4.8 read and stated.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a","evidenceIds":["e8"],"note":"Atomic successor: the fine for a suspended expert (§ 1/1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.10 of the Energy Decree of 8 May 2009, which holds the fine for a suspended expert (§ 1/1), and of art. 13.4.8 on the procedure, which has the same start. The act that made this version is not archived, so an earlier wording may have applied before this date and a transitional rule was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c799f7ed-eff0-4334-94d7-7901d8a34121

- inputSha256: `475674eb32127d6997631c26159846c3cfad8bb1483fc2b68e36afa9443f9167`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-58768afad98d2f34d6656904 (context), public-road-code-royal-decree-2024/p-24475874ed3016d83e0b6570 (cited), public-road-code-royal-decree-2024/p-c7a7b8d006cd5d5b17c94d0f (cited), public-road-code-royal-decree-2024/p-dc5f232ad6585f0d1ba3a3b7 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c799f7ed-eff0-4334-94d7-7901d8a34121","kind":"definition","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), art. 2, 52., 4°: vehicles that serve a work on a public road count as local traffic on that road","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"52. Plaatselijk verkeer of plaatselijke bediening:"},{"id":"e2","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c7a7b8d006cd5d5b17c94d0f","quote":"de voertuigen die dienen voor een werk op die openbare weg;"},{"id":"e3","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Vehicles that serve a work on the public road concerned.","evidenceIds":["e2"]},"action":{"text":"Counts as local traffic (plaatselijk verkeer of plaatselijke bediening).","evidenceIds":["e1","e2"]},"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026). Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","What counts as a vehicle that \"serves a work\" (dienen voor een werk) is not defined in the cited text; access signs (for example C3 with sub-plates or R9 symbols) and municipal regulations may set their own conditions, which were not read. A free-passage card issued by the road authority is a separate route (art. 28, § 1, 10°). Municipal permits for occupying the public road are not covered.","Split on 26 December 2026 from lk-ceaa1306-2b92-421c-80c1-1648740f1332; this record states only the definition of local traffic.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ceaa1306-2b92-421c-80c1-1648740f1332","evidenceIds":["e1"],"note":"Atomic successor: the definition of local traffic."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e3"],"note":"Future rule, not yet in force: art. 86 of the royal decree of 3 June 2024 (Code of the public road), as changed by art. 58 of the royal decree of 30 June 2026, lets art. 2 start on 1 June 2027. Until then the 1975 Road Code applies. A further postponement after 31 August 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c9fd8c4d-96a9-4839-bd58-6a246e793643

- inputSha256: `0638c5b9326e2ea3b0893aa5a46b9b1cdd4ec067b9142bd963649724201551db`
- dependencyDigests: `{"lk-3815d626-9f17-492c-8b30-f806dd52f618": "f79c2c23e886af0ab51805fbffbbac62a1a459c6bd81d0d556daaca0dfe4c357"}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-90725dad6a3871a9e893b0e3 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b13646de338eab8b82ed33c6 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-6b757d4846db502ea0116646 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9fd8c4d-96a9-4839-bd58-6a246e793643","kind":"obligation","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 72, second paragraph: before a wholly or partly new interior gas installation is put into use, the distribution network user submits to the network operator a conformity certificate showing that the installation meets the applicable NBN standards","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b13646de338eab8b82ed33c6","quote":"Voor de ingebruikname van een geheel of gedeeltelijk nieuwe binneninstallatie legt de distributienetgebruiker een conformiteitsattest voor aan de distributienetbeheerder waaruit blijkt dat de installatie beantwoordt aan de voorschriften van de overeenstemmende geldende NBN-normen."},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b13646de338eab8b82ed33c6","quote":"Bij de opening van de gasmeter controleert de distributienetbeheerder of de binneninstallaties gasdicht zijn voor de bedrijfsdruk."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b13646de338eab8b82ed33c6","quote":"De bijzondere technische bepalingen vermelden:\n1° de voorwaarden bij het openen van een meter voor een geheel of gedeeltelijke nieuwe binneninstallatie;"},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"13° distributienetgebruiker: de netgebruiker, vermeld in artikel 1.1.3, 91° /1, van het Energiedecreet van 8 mei 2009, die aardgas injecteert op of afneemt van een distributienet;"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"The distribution network user: the network user under the Energy Decree who injects gas into or takes gas from a distribution network (art. 2, 13°).","evidenceIds":["e1","e4"]},"action":{"text":"Submits to the distribution network operator a conformity certificate showing that the installation meets the applicable NBN standards.","evidenceIds":["e1"]},"conditions":[{"text":"The interior installation is wholly or partly new.","evidenceIds":["e1"]},{"text":"Separately, the network operator checks when the meter is opened that the interior installation is tight at operating pressure.","evidenceIds":["e2"]},{"text":"The special technical provisions state the conditions for opening a meter for a wholly or partly new installation.","evidenceIds":["e3"]}],"timing":[{"text":"Before the installation is put into use.","evidenceIds":["e1"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified.","The special technical provisions (art. 75) are not archived. The article does not say who draws up the certificate; whether a certificate of a recognised installer is enough is not stated in it.","For a contractor: the duty rests on the network user. That the installer supplies the certificate in practice is inferred, not stated.","Created on 26 December 2026 because two records on operator guides named this duty only as a condition.","In practice the network user is often the owner or occupant of the building; that is inferred, not stated.","Art. 69 holds a second certificate duty, not covered here: before supply is restored after renewal of the interior installation, a fire, an explosion or a shut-off ordered by the emergency services.","LR5 improvement 2026-12-26: the definition of the network user, art. 69 and the scope record added.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3815d626-9f17-492c-8b30-f806dd52f618","evidenceIds":["e1"],"note":"Art. 3 sets the scope of the decree."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e5"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 72 is original text. For existing installations it applies through Art. 3, third paragraph. Before that day Art. 48 of the Royal Decree of 28 June 1971, repealed by Art. 77, held a similar rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-cbb03225-601b-494d-9d84-41969acb02c5

- inputSha256: `0630bccda386176c76bfbe7f55e940c3d2074419ebb342e6647d17271d8c86bb`
- dependencyDigests: `{"lk-608832f4-cb9a-47e7-88b2-d4505472b646": "861a4183790a8c64b3d34b9c466a23d0261ebe41891923eec97ee899d9f82790"}`
- passages: pipelines-works-royal-decree-1988/p-c218bbbc97c7ee129e09cb22 (context), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (cited), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (cited), pipelines-works-royal-decree-1988/p-47a0b23ea1202b2d0795436a (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbb03225-601b-494d-9d84-41969acb02c5","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 5/1 (chapter II, from 1 July 2019): urgent repair works in a protected zone may start at once only after the contractor or the client has checked which transporters are concerned, informed them by telephone and consulted them on the working method and safety measures; the notice is confirmed within twenty-four hours with proof of receipt; mechanical means are allowed only where manual work is not possible, under the prior instructions of the transporter and for a top layer of at most 25 cm, unless the transporter allows more","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de aannemer (of de bouwheer) zich vergewist heeft van de aanwezigheid van de betrokken vervoerders, deze vervoerders telefonisch ervan in kennis heeft gesteld en met hen heeft overlegd over de te volgen werkmethode en veiligheidsmaatregelen."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Deze kennisgeving wordt binnen vierentwintig uur per brief, e-mail of via een melding via het centraal meldpunt bevestigd met ontvangstbewijs."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Gedurende deze werken treft de bouwheer of zijn aannemer niettemin al de passende maatregelen ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht door de aannemer."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"De werken met gebruik van mechanische middelen in de beschermde zone worden stopgezet totdat de vervoerder(s) ter plaatse is/zijn om zijn/hun toestemming tot verderzetting van de werken te geven en om eventueel bijkomende maatregelen op te leggen."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"In voorkomend geval zal het gebruik van mechanische middelen toegelaten worden zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdend met de ligging van de vervoersinstallaties, de ligging en de omvang van de werken en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen uitgevoerd worden"},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"zal de vervoerder onmiddellijk actie nemen om na de melding van de stopzetting van de werken op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uit te zetten."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"10° de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening. Worden onder andere beschouwd als herstellingswerken die spoed eisen: het lek op een water- of gasleiding, de onderbreking van een netwerk, een elektrisch incident, het dreigend risico van een incident op een kabel of leiding, de verzakking van de wegenis;"},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"11° het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;"},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"(1)<Ingevoegd bij KB 2019-04-22/17, art. 3, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e14","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e15","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The contractor, or the client, for the check, the notice and the consultation; the client or its contractor for the protective measures; the contractor for reporting a thicker top layer.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Checks which transporters are concerned, informs them by telephone and consults them on the working method and the safety measures before starting urgent repair works in a protected zone.","evidenceIds":["e1"]},"conditions":[{"text":"Urgent repair works are any intervention in response to an incident that endangers the safety of persons or goods, or to maintain the public service. Examples in the text, not exhaustive: a leak in a water or gas pipe, the interruption of a network, an electrical incident, the imminent risk of an incident on a cable or pipe, and subsidence of the road (art. 1, 10°).","evidenceIds":["e11"]},{"text":"Chapter II, and so art. 5/1, applies only when the works do not fall under chapter III.","evidenceIds":["e10"]},{"text":"During the works all suitable measures are taken to keep the transport installations safe and in good condition.","evidenceIds":["e3"]},{"text":"Where manual work is not possible, the top layer may be removed by mechanical means over at most 25 cm, following the instructions that the transporter gave beforehand.","evidenceIds":["e4"]},{"text":"If the hard top layer proves thicker than 25 cm, the contractor informs the transporters by telephone at once. Work with mechanical means stops until the transporters are on site to agree to its continuation and set any extra measures.","evidenceIds":["e5","e6"]},{"text":"If continuation with mechanical means is not allowed and a provisional solution is not suitable, the transporter acts at once to stake out the pipe jointly with the contractor. This is recorded jointly on site and the record is available there at all times.","evidenceIds":["e8","e9"]},{"text":"Manual work is work without tools driven by an external source of energy. Work with a suction excavator with a soft head counts as manual work (art. 1, 11°).","evidenceIds":["e12"]}],"exceptions":[{"text":"Mechanical means are allowed as soon as the transporter says by telephone, e-mail or fax that these works may be done with them.","evidenceIds":["e7"]}],"timing":[{"text":"Before the start: check, telephone notice and consultation.","evidenceIds":["e1"]},{"text":"Within twenty-four hours: the notice is confirmed by letter, e-mail or through the central point, with proof of receipt.","evidenceIds":["e2"]}],"quantities":[{"text":"Top layer removed by mechanical means: at most 25 cm.","evidenceIds":["e4"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The Dutch text asks the contractor to make sure of the \"aanwezigheid\" (presence) of the transporters concerned. This is read as finding out which transporters have installations there, not as waiting for them on site; the French text was not compared.","How the exception for an answer by telephone, e-mail or fax relates to the stop until the transporter is on site is not explained in the text.","The normal procedure is stated in lk-608832f4-cb9a-47e7-88b2-d4505472b646. Created on 26 December 2026 because no record covered art. 5/1.","LR5 improvement 2026-12-26: the definitions of urgent repair works and manual work (art. 1, 10° and 11°) added.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-608832f4-cb9a-47e7-88b2-d4505472b646","evidenceIds":["e1"],"note":"Art. 5/1 lets urgent repairs start without the prior information that art. 5 requires, under its own conditions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e13","e14","e15"],"note":"Start of the present wording of Arts. 2 and 5/1 of the Royal Decree of 21 September 1988, as replaced or inserted by the Royal Decree of 22 April 2019 (Justel markers). The definitions in Art. 1 have the same start. Art. 5/1 is new since that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-d9ebbf45-f503-403a-8ea2-b820640212ae

- inputSha256: `2f3f8352cd99eed8ef3b98c7ce69af72d01964eef7495ec87f5cfaf776b27c3d`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-c5727dfd0d1338950d1a8669 (context), public-road-code-royal-decree-2024/p-d2335ea226b680b576cc72fd (cited), public-road-code-royal-decree-2024/p-48848655076bbceb9d20eb16 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9ebbf45-f503-403a-8ea2-b820640212ae","kind":"prohibition","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), art. 46, § 4: search lights and projectors for use during work may only be used when absolutely necessary and may never hinder other road users","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e6","sourceId":"public-road-code-royal-decree-2024","passageId":"p-d2335ea226b680b576cc72fd","quote":"Zoeklichten en tijdens het werk te gebruiken projectoren mogen slechts gebruikt worden wanneer het volstrekt noodzakelijk is."},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-d2335ea226b680b576cc72fd","quote":"Deze lichten mogen in geen geval de andere weggebruikers hinderen."},{"id":"e14","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Whoever uses search lights or work projectors on the public road.","evidenceIds":["e6"]},"action":{"text":"Use them only when absolutely necessary and never so that they hinder other road users.","evidenceIds":["e6","e7"]},"timing":[{"text":"From 1 June 2027.","evidenceIds":["e14"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026). Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","The two cases of § 1 are listed as 1° and 2° without a connecting word; the 1975 wording (\"of\") and the report point to either case sufficing, but the Code itself does not say so and the French text was not read. Art. 28 of the technical regulation of cars (`vehicle-technical-royal-decree-1968`, Justel consolidation without version dates, read on 10 December 2026) appears in the copy in a general version and in Walloon, Brussels and Flemish versions; the quoted sentences are taken from the general version and the list of vehicles reads the same in the regional versions checked. Whether a contractor's vehicle that serves a site but not the road network or installations on, above or under the roads is covered, and any ministerial authorisation, were not established. Specific duties in § 2 for tow trucks, agricultural vehicles and others are not covered.","Split on 26 December 2026 from lk-274f12b5-3836-4dc7-8246-30740dd9974b; this record states only search lights and work projectors under the 2024 Code.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-274f12b5-3836-4dc7-8246-30740dd9974b","evidenceIds":["e6"],"note":"Atomic successor: search lights and work projectors under the 2024 Code."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e14"],"note":"Future rule, not yet in force: art. 86 of the royal decree of 3 June 2024 (Code of the public road), as changed by art. 58 of the royal decree of 30 June 2026, lets art. 46 start on 1 June 2027. Until then the 1975 Road Code applies. A further postponement after 31 August 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-dfe85876-249f-403e-974d-230971cfc041

- inputSha256: `62e8a6977816b52ee2a49abb1c86c8c153a2625c8ac2205d52383cd9d81a4f2f`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (context), pipelines-works-royal-decree-1988/p-7cd03c10ae62bc1d5673e42f (cited), pipelines-works-royal-decree-1988/p-ed7f1e4b79e16e1e720b2187 (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfe85876-249f-403e-974d-230971cfc041","kind":"exception","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/4 (chapter III, urgent repair works, from 1 July 2019): urgent repairs may start immediately in a protected zone after the transporter or utility operator wishing to work, or the contractor, has informed the transporters by telephone and consulted them on method and safety measures; where manual work is impossible the top layer may be removed mechanically to at most 25 cm under the prior rules of the transporter; if the hard top layer is thicker the transporter is told at once and, unless the transporter or utility operator wishing to work judges that the safety of persons or goods is at stake, mechanical work stops until the transporter on site permits it or allows it by telephone, e-mail or fax; the transporter or utility operator wishing to work confirms the telephone notice within eight days by letter or e-mail","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, of de aannemer, de vervoerders ervan per telefoon in kennis heeft gesteld en met hem (hen) overlegt over de te volgen werkmethode en veiligheidsmaatregelen."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm"},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Tenzij de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut van oordeel is dat de veiligheid van personen of goederen in gedrang is, worden in principe de werken met gebruik van mechanische middelen in de beschermde zone stopgezet totdat de vervoerder(s) ter plaatse is/zijn om zijn/hun toestemming tot verderzetting te geven en om eventueel bijkomende maatregelen op te leggen."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"De kennisstelling bedoeld in het eerste lid wordt binnen acht dagen door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut per brief of per e-mail bevestigd."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"In voorkomend geval zal het gebruik van mechanische middelen toegelaten worden zodra de vervoerder via telefoon, e-mail of fax meedeelt dat"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Indien verderzetting met mechanische middelen niet toegelaten wordt en een voorlopige oplossing in het kader van de spoedeisende herstelling niet aangewezen is, zal de vervoerder onmiddellijk actie nemen om na de melding van de stopzetting van de werken op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uit te zetten."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut;"},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e14","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The transporter or utility operator that wants the works done, or the contractor, for the telephone notice; the same persons for reporting a thicker top layer; the text does not name who stops the mechanical work; the transporter or utility operator for the written confirmation.","evidenceIds":["e1","e4","e6","e3"]},"action":{"text":"May start urgent repairs in a protected zone immediately after informing the transporters by telephone and consulting them on working method and safety measures; removes the top layer mechanically only where manual work is impossible, following the prior rules of the transporter, and to at most 25 cm; informs the transporter at once if the hard top layer is thicker; in principle stops mechanical work until the transporter on site permits it.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Urgent repair works: any intervention in response to an incident that endangers the safety of persons or goods, or to maintain public service.","evidenceIds":["e7"]},{"text":"Chapter III applies only where the client is a transporter or a recognised operator of underground public utility works.","evidenceIds":["e8"]},{"text":"Only if mechanical continuation is refused and a temporary solution is not suitable does the transporter act at once to stake out the pipe jointly with the contractor; this is recorded jointly in a document that can be consulted on site at all times.","evidenceIds":["e10","e5"]},{"text":"Under chapter III the protected zone is 15 m on either side of the installation, or a smaller width agreed between the transporter and the operator of the underground public-utility works (art. 1, 6°).","evidenceIds":["e11"]}],"exceptions":[{"text":"Mechanical work need not stop if the transporter or utility operator wishing to work considers that the safety of persons or goods is at stake.","evidenceIds":["e4"]},{"text":"Mechanical means are allowed as soon as the transporter states by telephone, e-mail or fax that, given the location of the installations, the location and extent of the works and any additional measures, the works may be done mechanically.","evidenceIds":["e9"]}],"timing":[{"text":"Start immediately after the telephone notice and consultation; written confirmation of the notice by letter or e-mail within eight days.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"Mechanical removal of the top layer to at most 25 cm; confirmation within eight days.","evidenceIds":["e2","e3","e6"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","For urgent repairs under chapter II (client is neither a transporter nor a recognised utility operator), art. 5/1 applies instead: confirmation within twenty-four hours by letter, e-mail or central point, and no exception from the stop for safety reasons; it was read as context only and is outside this batch.","LR5 improvement 2026-12-26: the prior rules of the transporter, who judges the safety exception, when joint staking-out follows and who confirms in writing stated.","LR5 improvement 2026-12-26: the width of the protected zone under chapter III added.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e12","e13","e14"],"note":"Start of the present wording of Arts. 6 and 6/4 of the Royal Decree of 21 September 1988, as replaced or inserted by the Royal Decree of 22 April 2019 (Justel markers). The definitions in Art. 1 have the same start. Art. 6/4 is new since that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39

- inputSha256: `8e0775f8c5a471cc7fb4fa980136a75ec052b4ec8cf8dc5658157e6c2ac19003`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5af36b96e82dadebd35605eb (context), flemish-energy-decree-2009/p-33f28e5774e123ef79c2683d (cited), flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (context), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (cited), flemish-energy-decree-2009/p-ae189a9619895107a530e8d3 (context), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (cited), flemish-energy-decree-2009/p-3c97ca3c283912f4ee4719c3 (cited), flemish-energy-decree-2009/p-5d326a5954229dc86cf02802 (context), flemish-energy-decree-2009/p-96a32c9eafa2c468cc641349 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39","kind":"financial","title":"Flemish Energy Decree art. 13.4.10 § 1: VEKA may fine the energy expert who issued an EPC EUR 500 to 5,000 if a check shows that it does not match the inspection protocol or that the expert broke the rules that apply to him","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-11dcd52568b9b8585b8b35a9","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-96a32c9eafa2c468cc641349","versionId":"1540878","versionStart":"2026-03-21","quote":"De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar"}],"actor":{"text":"VEKA, against the energy expert who issued the EPC.","evidenceIds":["e1"]},"action":{"text":"May impose an administrative fine.","evidenceIds":["e1"]},"conditions":[{"text":"A check shows that the EPC does not match the inspection protocol, or that the rules applying to the energy expert were broken; the expert was heard or duly summoned.","evidenceIds":["e1"]},{"text":"The procedure of art. 13.4.8 applies correspondingly (§ 4): VEKA notifies the fine with reasons by registered letter; the person concerned may send counter-arguments by registered letter within thirty days, after which the decision is final; payment within sixty days after the notification; the claim lapses after five years.","evidenceIds":["e9","e10","e11","e12","e13"]}],"quantities":[{"text":"At least EUR 500 and at most EUR 5,000.","evidenceIds":["e1"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Distinguish discretionary sanctions from mandatory post-default penalties, hearing requirement and separate suspension breach. Verify exact subsection.","Split on 26 December 2026 from lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a; this record states only the fine of § 1.","LR5 improvement 2026-12-26: the procedure of art. 13.4.8 read and stated.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a","evidenceIds":["e1"],"note":"Atomic successor: the fine of § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.10 of the Energy Decree of 8 May 2009, which holds the fine of § 1, and of art. 13.4.8 on the procedure, which has the same start. The act that made this version is not archived, so an earlier wording may have applied before this date and a transitional rule was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6

- inputSha256: `dc2fca64f4f057767fea8820dd7ec9e590de95949fd49b4977a6a525d52d7f49`
- dependencyDigests: `{"lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87": "4f187de01dd28f4ea30f3890e9be030b0c47c6fb81798bd6c234dbd93e290cdf"}`
- passages: public-road-code-royal-decree-2024/p-30ed2ac73a6fc040b5454d87 (context), public-road-code-royal-decree-2024/p-612f1d4037e65f3294572c66 (cited), public-road-code-royal-decree-2024/p-13ba44b6e190b47dfdc14ff1 (context), public-road-code-royal-decree-2024/p-512cb4faacb685cb3fafc4a2 (context), public-road-code-royal-decree-2024/p-c5727dfd0d1338950d1a8669 (cited), public-road-code-royal-decree-2024/p-d2335ea226b680b576cc72fd (cited), public-road-code-royal-decree-2024/p-48848655076bbceb9d20eb16 (context), road-code-1975/p-76921fa150d6ff9b677e8c76 (context), road-code-1975/p-e203cc77dc0cc85c61220747 (cited), road-code-1975/p-5090a281831716f6e5039a0b (context), public-road-code-royal-decree-2024/p-fed31dc324732b7f374974d5 (context), public-road-code-royal-decree-2024/p-71ec8dbdae590bf47463643b (cited), public-road-code-royal-decree-2024/p-8a359b709e6006646a5f8f43 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6","kind":"prohibition","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), arts. 44, § 1 and 46, §§ 1 and 3: orange-yellow flashing lights may only be used while the vehicle is actually used for the task for which it may carry them, or when its presence on the road hinders or endangers traffic; they must be visible in all directions; lights that are not prescribed or provided for are prohibited","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"public-road-code-royal-decree-2024","passageId":"p-612f1d4037e65f3294572c66","quote":"Het is verboden andere lichten te gebruiken dan die welke in deze code of in de technische reglementen van de auto's of van de bromfietsen en motorfietsen voorgeschreven of voorzien zijn."},{"id":"e2","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c5727dfd0d1338950d1a8669","quote":"De oranje-gele knipperlichten mogen slechts gebruikt worden:"},{"id":"e3","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c5727dfd0d1338950d1a8669","quote":"gedurende de tijd dat de voertuigen uitgerust met deze lichten werkelijk gebruikt worden voor de taken waarvoor zij ermee mogen uitgerust zijn overeenkomstig het technisch reglement van de auto's;"},{"id":"e4","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c5727dfd0d1338950d1a8669","quote":"wanneer de aanwezigheid van die voertuigen op de openbare weg een hinder of gevaar voor het verkeer vormt."},{"id":"e5","sourceId":"public-road-code-royal-decree-2024","passageId":"p-d2335ea226b680b576cc72fd","quote":"De oranje-gele knipperlichten moeten zodanig zijn geplaatst dat zij in alle richtingen zichtbaar zijn."},{"id":"e12","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"De oranjegele knipperlichten mogen slechts gebruikt worden gedurende de tijd dat de voertuigen werkelijk gebruikt worden voor de taken om dewelke zij hiermede mogen uitgerust zijn, overeenkomstig het technisch reglement van de auto's, of wanneer hun aanwezigheid op de openbare weg een hinder of gevaar voor het verkeer vormt."},{"id":"e13","sourceId":"public-road-code-royal-decree-2024","passageId":"p-71ec8dbdae590bf47463643b","quote":"Dit artikel neemt het oude artikel 32 over, dat geherstructureerd is."},{"id":"e14","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c5727dfd0d1338950d1a8669","quote":"§ 2. Gebruik door bepaalde categorieën van weggebruikers:\n1° takelwagens:"},{"id":"e15","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Drivers of vehicles fitted with orange-yellow flashing lights.","evidenceIds":["e2"]},"action":{"text":"Use the lights only in the two listed cases; use no lights other than those provided for.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The orange-yellow flashing lights must be placed so that they are visible in all directions.","evidenceIds":["e5"]},{"text":"Art. 46, § 1 lists the two cases as 1° and 2° without a connecting word. Art. 32.2 of the 1975 regulation (in force until 31 May 2027) joins the same two cases with \"of\" (or), and the report to the King on the 2024 code (explanatory, not normative) says art. 46 takes over the old art. 32, restructured.","evidenceIds":["e12","e13"]},{"text":"Art. 46, § 2 makes use compulsory for some vehicles: tow trucks, agricultural vehicles, vehicles called by the public prosecutor or police, and the opening and closing vehicles of cycle races. Tow trucks may not use them outside the listed cases. Those rules are not restated here.","evidenceIds":["e14"]}],"timing":[{"text":"From 1 June 2027.","evidenceIds":["e15"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026). Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","The two cases of § 1 are listed as 1° and 2° without a connecting word; the 1975 wording (\"of\") and the report point to either case sufficing, but the Code itself does not say so and the French text was not read. Art. 28 of the technical regulation of cars (`vehicle-technical-royal-decree-1968`, Justel consolidation without version dates, read on 10 December 2026) appears in the copy in a general version and in Walloon, Brussels and Flemish versions; the quoted sentences are taken from the general version and the list of vehicles reads the same in the regional versions checked. Whether a contractor's vehicle that serves a site but not the road network or installations on, above or under the roads is covered, and any ministerial authorisation, were not established. Specific duties in § 2 for tow trucks, agricultural vehicles and others are not covered.","Split on 26 December 2026 from lk-274f12b5-3836-4dc7-8246-30740dd9974b; this record states only the use of the flashing lights under the 2024 Code.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-274f12b5-3836-4dc7-8246-30740dd9974b","evidenceIds":["e1"],"note":"Atomic successor: the use of the flashing lights under the 2024 Code."},{"type":"DEPENDS_ON","target":"lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87","evidenceIds":["e3"],"note":"Which vehicles may carry the lights is set there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e15"],"note":"Future rule, not yet in force: art. 86 of the royal decree of 3 June 2024 (Code of the public road), as changed by art. 58 of the royal decree of 30 June 2026, lets arts. 44 and 46 start on 1 June 2027. Until then the 1975 Road Code applies. A further postponement after 31 August 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-ea4407c0-9bd4-4081-a3a5-4888656b5df9

- inputSha256: `fa712d21cc3b5319d91a28386220eec540d76fef50f06c529983fc414e604f0a`
- dependencyDigests: `{"lk-797e836b-ad47-461b-9d57-b8e45455df42": "3aa14e357f6a58b370031a080cb8de7e749ba488a66233a7859b3dc445e858de"}`
- passages: flemish-energy-decree-2009/p-5af36b96e82dadebd35605eb (context), flemish-energy-decree-2009/p-33f28e5774e123ef79c2683d (cited), flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea4407c0-9bd4-4081-a3a5-4888656b5df9","kind":"obligation","title":"Flemish Energy Decree art. 13.4.10 §§ 1 and 1/0: if the building is let, the owner also gives the tenant a copy of the corrected EPC","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder."}],"actor":{"text":"The owner of a building that is let.","evidenceIds":["e9","e10"]},"action":{"text":"Gives the tenant a copy of the new EPC.","evidenceIds":["e9","e10"]},"conditions":[{"text":"A new EPC was drawn up on the order of VEKA.","evidenceIds":["e2","e4"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Distinguish discretionary sanctions from mandatory post-default penalties, hearing requirement and separate suspension breach. Verify exact subsection.","The text sets no term for the copy.","Split on 26 December 2026 from lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a; this record states only the copy for the tenant (§§ 1 and 1/0).","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a","evidenceIds":["e9"],"note":"Atomic successor: the copy for the tenant (§§ 1 and 1/0)."},{"type":"DEPENDS_ON","target":"lk-797e836b-ad47-461b-9d57-b8e45455df42","evidenceIds":["e2"],"note":"The copy concerns the corrected EPC stated there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e9","e10"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.10 of the Energy Decree of 8 May 2009, which holds the duty of the owner towards the tenant (§§ 1 and 1/0). The act that made this version is not archived, so an earlier wording may have applied before this date and a transitional rule was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d

- inputSha256: `4db336ee8d3ec20828d8bdd3a3877529c844564d48c2aeb4cce44641ed777d9d`
- dependencyDigests: `{"lk-3815d626-9f17-492c-8b30-f806dd52f618": "f79c2c23e886af0ab51805fbffbbac62a1a459c6bd81d0d556daaca0dfe4c357"}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d9ea9a782005994d20d4867a (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-214bc29bacd39da90b1cfae4 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c09cc3e996c01b1ccd90210a (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-38fe775b0cd9732b29a3125f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a3bff387588df5961ecfb7b0 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-966b31c11fef46ab03b7c58d (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d","kind":"obligation","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 33: before commissioning, a distribution installation (except buildings, auxiliary and instrumentation systems) undergoes a mechanical strength test and a tightness test by pressurising with air, water or an inert gas while monitoring pressure or leak rate (a combined test is allowed); for pipes of at most 50 m with a maximum operating pressure of at most 5 bar, or at most 100 m and at most 100 mbar, a tightness test with the distributed gas at operating pressure suffices, which may be done by soaping all joints; test pressures and durations depend on installation type and pressure class and are set in the special technical provisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"Voor de ingebruikname wordt de distributie-installatie, met uitzondering van de gebouwen, de hulpsystemen en instrumentatiesystemen, onderworpen aan een mechanische weerstandsproef om de sterkte van de componenten en de verbindingen te testen en aan een dichtheidsproef."},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"De proeven, vermeld in het eerste lid, worden uitgevoerd door de distributie-installatie onder druk te zetten met lucht, water of een inert gas. Tijdens de duur van de proeven wordt het verloop van de druk of het lekdebiet opgevolgd."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"De mechanische weerstands- en dichtheidsproef mogen tegelijk uitgevoerd worden in een gecombineerde proef."},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"Voor de ingebruikname volstaat een dichtheidsproef met het gedistribueerde aardgas op bedrijfsdruk voor de controle van leidingen met een lengte kleiner dan of gelijk aan:"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"50 meter en met een maximale bedrijfsdruk niet hoger dan 5 bar;"},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"100 meter en met een maximale bedrijfsdruk niet hoger dan 100 mbar."},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"De dichtheidsproef, vermeld in het eerste lid, kan gebeuren door het afzepen van alle verbindingen."},{"id":"e8","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"De waarden voor de beproevingsdrukken en de minimale duurtijd van de proeven zijn afhankelijk van het type distributie-installatie en de drukklasse."},{"id":"e9","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a3bff387588df5961ecfb7b0","quote":"zijn de artikelen 14 tot en met 16, 18 en 27 tot en met 36 van toepassing op bestaande distributie-installaties die zijn ontworpen voor de inwerkingtreding van dit besluit maar waarvan de aanlegwerkzaamheden aanvatten of doorlopen na de inwerkingtreding."},{"id":"e10","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-214bc29bacd39da90b1cfae4","quote":"en de bijbehorende controles worden beschreven in de bijzondere technische bepalingen."},{"id":"e11","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties."},{"id":"e12","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"Whoever commissions a distribution installation (the article names no actor; in practice the network operator or its contractor).","evidenceIds":["e1"]},"action":{"text":"Subjects the installation to a mechanical strength test and a tightness test before it is put into use.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Test pressures and minimum durations depend on the type of installation and the pressure class; the tests and checks are described in the special technical provisions.","evidenceIds":["e8","e10"]},{"text":"Under art. 78 the article also applies to installations designed before entry into force whose construction starts or continues afterwards.","evidenceIds":["e9"]},{"text":"The decree covers new installations, and extensions and complete relocations over more than 100 m. Repairs, smaller adaptations and repair-like replacements may follow either this decree or the rules in force when the installation was laid (art. 3).","evidenceIds":["e11"]}],"exceptions":[{"text":"Buildings, auxiliary systems and instrumentation systems are excluded.","evidenceIds":["e1"]},{"text":"For pipes of at most 50 m with maximum operating pressure of at most 5 bar, or at most 100 m and at most 100 mbar, a tightness test with the distributed gas at operating pressure suffices, possibly by soaping all joints.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Before commissioning.","evidenceIds":["e1"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified.","The special technical provisions (art. 75) holding the test values are not saved. This concerns the public distribution network, not the indoor installation after the meter, whose inspection rules are covered by REG-fdaaffbd notes on Synergrid and Fluvius documents.","LR5 improvement 2026-12-26: the scope of art. 3 added.","LR5 improvement 2026-12-26: an outdated remark on replaced characters removed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3815d626-9f17-492c-8b30-f806dd52f618","evidenceIds":["e11"],"note":"Art. 3 sets the scope of the decree."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e12"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Arts. 3, 33 and 78 are original text. Art. 78 applies Art. 33 also to installations designed earlier whose construction starts or continues after that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5

- inputSha256: `5cca1b2374de887802b661ec0d985fd4c4e346d62a452755deb0c9379e09d342`
- dependencyDigests: `{"lk-8a636701-8aee-4a95-962b-656af14e6cf8": "1ff6ab051b6eee200e91f31e5dfb9bd535c40f7993d991211cae54c36b4ee02a"}`
- passages: flemish-heritage-government-decree-2014/p-50ec3d7bdd948fc56bdb34e4 (cited), flemish-heritage-government-decree-2014/p-021d499dd05e11edb897b204 (cited), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3da58d345204887cdccd5510 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (context), flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5","kind":"financial","title":"Heritage Government Decree art. 11.10.3 (version from 1 January 2023): eligibility conditions for the premium for preliminary archaeological research with intervention in the soil","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"Een premie voor archeologisch vooronderzoek met ingreep in de bodem kan worden toegekend voor archeologisch vooronderzoek met ingreep in de bodem bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"Om in aanmerking te komen voor een premie voor archeologisch vooronderzoek met ingreep in de bodem :"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"1° moet het archeologisch vooronderzoek met ingreep in de bodem uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de omschrijving in de toelating of de archeologienota waarvan akte is genomen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-ce46be4facd1c609f4b68412","quote":"Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"},{"id":"e7","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023"}],"actor":{"text":"Premium applicant for intrusive preliminary research within article 5.4.1 projects","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Potential premium depends on compliant research and absence of specified final heritage infringement or offence findings in the last ten years.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The archaeology note or the note was notified for acknowledgement (aktename) on or after 1 January 2023. If it was notified before 1 January 2023, the premium application is handled under the rules that applied before that date (art. 87 of the Flemish Government decree of 2 September 2022); those earlier rules are not archived here and are UNKNOWN.","evidenceIds":["e5"]}],"exceptions":[{"text":"No premium is granted for an art. 5.4.1 project in the four cases of art. 11.10.1: a project commissioned by one of the listed public bodies; a project commissioned by a utility company or an operator of distribution grids, networks or infrastructure for public utilities; a project whose client belongs to the real estate sector; or a project with an agreement to transfer a house or apartment to be built or under construction with payments before completion. The cases are stated in full in lk-8a636701-8aee-4a95-962b-656af14e6cf8.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 11.10.3. (Codex version 1456024; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","This record does not hold every premium condition: the budget rule (art. 11.10.2) was not claimed, the application term of 120 days is in lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b and the limit of one premium per compulsory investigation in lk-37df5a05-969a-4bbd-a102-567a13a80d21.","LR5 improvement 2026-12-26: the title names the article and the related premium records are listed.","LR5 improvement 2026-12-25: the art. 87 transitional rule for notes notified before 1 January 2023 added as a condition, and the art. 11.10.1 exclusions added as an exception with a link to lk-8a636701-8aee-4a95-962b-656af14e6cf8 (reviews claude-w25-rev-a and claude-w25-rev-b, package lp-e5c269652853e73804760f7b)."],"relationships":[{"type":"DEPENDS_ON","target":"lk-8a636701-8aee-4a95-962b-656af14e6cf8","evidenceIds":["e6"],"note":"Art. 11.10.1 excludes the premium for art. 5.4.1 projects in four cases; the target states them and the art. 87 transitional rule."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Art. 94 of the Flemish Government decree of 2 September 2022 brings its change of art. 11.10.3 of the Heritage Government Decree (art. 77) into force on 1 January 2023; the archived Codex versions of arts. 11.10.1 and 11.10.3 start on that day. For notes notified for acknowledgement before that date the earlier rules apply (art. 87)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-fa70c132-f965-450c-bece-cb8492f22bad

- inputSha256: `0fd3b4ac39237d8a9c727b87d56c3b36cd981a6cfc5922c96e8563b65e4833bb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (cited), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (cited), flemish-heritage-government-decree-2014/p-b7723abab06467df0af05d09 (context), flemish-heritage-government-decree-2014/p-365b2b3df60c98bd525e365a (context), flemish-heritage-government-decree-2014/p-25031aee02581756effd238e (context), flemish-heritage-government-decree-2014/p-49750c41df18e486690dea3e (cited), flemish-heritage-government-decree-2014/p-7286bd402b1b79438f205a89 (context), flemish-heritage-government-decree-2014/p-1630428b25bdd5e30024f680 (context), flemish-heritage-government-decree-2014/p-fd3df827c718ed3bbcfbb248 (cited), flemish-heritage-government-decree-2014/p-80c3fbcd1070b220773e85f6 (context), flemish-heritage-government-decree-2014/p-a00944a7b917bb42dc35ae62 (context), flemish-heritage-government-decree-2014/p-108654efafecca40f6170072 (cited), flemish-heritage-government-decree-2014/p-7b4cc0b156fd1fcdc9231c0c (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (cited), flemish-heritage-decree-2013/p-100455ed9a8bc7a3a0d9da3e (cited), flemish-heritage-decree-2013/p-491309badacaa5cd956c6351 (context), vcro-codex/p-85b3e345bf238361ef3939b3 (context), vcro-codex/p-1c01df35d7561232e5f5922f (cited), vcro-codex/p-1d0d9e545ce74e2c715e97e1 (context), flemish-heritage-decree-2013/p-7c8de4ad7035a67cca9dbff9 (context), flemish-heritage-decree-2013/p-649ffaad829a831d3891eec7 (cited), flemish-heritage-decree-2013/p-c38b2194f8ce1e183fd7d163 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa70c132-f965-450c-bece-cb8492f22bad","kind":"obligation","title":"Heritage Government Decree art. 6.2.3 with Heritage Decree art. 6.4.4 § 1: on protected monuments, cultural-historical landscapes and archaeological sites, a significant relief change or an act that substantially changes the landscape characteristics may not start without authorisation of the heritage agency or recognised heritage municipality, where no environmental, forest-decree or nature-decree permit is required","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"de aanmerkelijke reliëfwijziging van de bodem;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-49750c41df18e486690dea3e","versionId":"1303348","versionStart":"2017-01-01","quote":"Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:\n1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;\n2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;\n3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:\n1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;\n2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;\n3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-108654efafecca40f6170072","versionId":"1255254","versionStart":"2015-01-01","quote":"Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;"},{"id":"e12","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:\n1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt"},{"id":"e13","sourceId":"flemish-heritage-decree-2013","passageId":"p-17d70a887ea9bba5ba202708","versionId":"1546587","versionStart":"2026-07-23","quote":"§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap"},{"id":"e14","sourceId":"flemish-heritage-decree-2013","passageId":"p-100455ed9a8bc7a3a0d9da3e","versionId":"1546587","versionStart":"2026-07-23","quote":"wint de overheid die de vergunning, toelating, machtiging, ontheffing of afwijking verleent in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het Bosdecreet van 13 juni 1990"},{"id":"e15","sourceId":"vcro-codex","passageId":"p-1c01df35d7561232e5f5922f","versionId":"1327257","versionStart":"2017-12-30","quote":"4° het reliëf van de bodem aanmerkelijk wijzigen, onder meer door de bodem aan te vullen, op te hogen, uit te graven of uit te diepen waarbij de aard of de functie van het terrein wijzigt;"},{"id":"e16","sourceId":"flemish-heritage-decree-2013","passageId":"p-649ffaad829a831d3891eec7","versionId":"1223572","versionStart":"2015-01-01","quote":"Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit."}],"actor":{"text":"Persons who intend to carry out the listed acts on or in protected monuments, protected cultural-historical landscapes or protected archaeological sites","evidenceIds":["e1","e2","e3"]},"action":{"text":"Where no such permit is required (see the conditions): do not start a significant change of the relief of the soil, or any act that substantially changes the landscape characteristics, without authorisation from the agency or, as provided in art. 6.4.4, § 1, first paragraph, of the Heritage Decree of 12 July 2013, from the recognised heritage municipality.","evidenceIds":["e1","e2","e3","e4","e12"]},"conditions":[{"text":"No environmental permit is required for the act, and no permit, authorisation, exemption or derogation under the forest decree of 13 June 1990 or the nature decree of 21 October 1997 (Heritage Decree art. 6.4.4 § 1). Where one is required, the authority that grants it asks the heritage agency for advice instead (§§ 2 and 3).","evidenceIds":["e12","e13","e14"]},{"text":"A typical overlap: a significant relief change that changes the nature or function of the land needs an environmental permit for urban-development acts (VCRO art. 4.2.1, 4°).","evidenceIds":["e15"]},{"text":"The protection decision (provisional or definitive) of the protected good does not contain its own list of acts that need authorisation. If it does, subsections 2 to 7 of the chapter, among them art. 6.2.3, do not apply to that good (art. 6.2.1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Cultivated crops, among others for agriculture, and garden planting are excluded from the second category (art. 6.2.3, 2°).","evidenceIds":["e3"]},{"text":"No authorisation is required for acts that are expressly exempted from authorisation in a list belonging to a management plan approved under art. 8.1.1 of the Heritage Decree (art. 6.2.2, first sentence).","evidenceIds":["e6"]},{"text":"No authorisation is required to take appropriate consolidation and safety measures immediately in an emergency (art. 6.1.3, first paragraph).","evidenceIds":["e7"]},{"text":"No authorisation is required for acts imposed in a warning (art. 10, § 2 of the Framework Decree on Flemish Enforcement of 14 July 2023) or in a formal notice (aanmaning, art. 49 of that decree), if all conditions of art. 6.1.3 are met: it was given by an authority that art. 6.1.3 names; the acts are carried out under the conditions and within the terms it sets; and it has not been withdrawn and its subject does not conflict with public remedial measures or security measures.","evidenceIds":["e8","e9"]},{"text":"No authorisation is required for regular maintenance of protected goods (art. 6.1.4). Regular maintenance is defined in art. 2, 24° as preventive and periodic maintenance that implies no replacement or change of material or execution technique and has no negative impact on the heritage value and no impact on the soil (see lk-381c19f8-e092-4d90-8f78-8058529949c4). The general maintenance rules of the government apply only as far as they do not depart from special rules on conservation and maintenance in the protection decision (Heritage Decree art. 6.4.2); read that decision first.","evidenceIds":["e10","e11","e16"]}],"limitations":["Unreviewed research from archived Art. 6.2.3; version 1255261 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Protection decisions and approved management plans of individual protected goods are not archived; whether a given decision has its own list of acts that need authorisation (art. 6.2.1) or a plan exempts an act (art. 6.2.2) is UNKNOWN here.","LR5 improvement 2026-12-26: the condition of art. 6.4.4 § 1 that no other permit is required, and the advice procedure of §§ 2 and 3, added.","LR5 improvement 2026-12-25: the art. 6.2.1 scope rule added as a condition, the exemptions of arts. 6.2.2, 6.1.3 and 6.1.4 added as exceptions, and the authorising body (agency or recognised heritage municipality) named (reviews claude-w25-rev-a and claude-w25-rev-b, package lp-e5c269652853e73804760f7b)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e12","e13","e14","e1","e7"],"note":"Latest start among the parts: art. 6.4.4 of the Heritage Decree of 12 July 2013 (no other permit required, advice procedure) is archived in its version from 23 July 2026. Art. 6.2.3 of the Heritage Government Decree, which lists the acts, stands in its version from 1 January 2015, and the exemptions of art. 6.1.3 in that from 6 February 2026, so an authorisation duty applied before this date, possibly with other conditions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### public-road-code-royal-decree-2024 p-3936eb755dd8aa9e860e4fca (context by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Art. 4. Bevelen van bevoegde personen.
§ 1. De weggebruikers moeten onmiddellijk gevolg geven aan de bevelen van de bevoegde personen.
§ 2. Als bevelen worden onder andere beschouwd:
1° de arm recht opgestoken. Dit betekent dat alle weggebruikers moeten stoppen. Wie zich reeds op het kruispunt bevindt, moet het zo snel mogelijk vrijmaken;
2° de arm of de armen horizontaal uitgestrekt. Dit betekent dat de weggebruikers die naderen uit een richting die de arm of armen dwarsen, moeten stoppen;
3° het heen en weer zwaaien met een rood licht. Dit betekent dat de weggebruikers naar wie het licht gericht is, moeten stoppen.
§ 3. De bevelen gericht tot de in beweging zijnde weggebruikers kunnen slechts gegeven worden door personen die de kentekens van hun functie dragen.
Die kentekens moeten zowel `s nachts als bij dag te herkennen zijn.
§ 4. Elke bestuurder van een stilstaand of geparkeerd voertuig moet dit verplaatsen zodra hij daartoe door een bevoegd persoon aangemaand wordt.
Weigert de bestuurder of is hij afwezig, dan mag de bevoegde persoon ambtshalve voor de verplaatsing van het voertuig zorgen. De verplaatsing gebeurt op risico en kosten van de bestuurder en de burgerlijk aansprakelijke personen, behalve wanneer de bestuurder afwezig is en het voertuig reglementair is geparkeerd.
Zonder het optreden van een bevoegd persoon kan dit recht in dezelfde omstandigheden, niet door een weggebruiker uitgeoefend worden.
§ 5. Elke weggebruiker die meer dan 15 jaar oud is moet zijn identiteitskaart of het als zodanig geldend bewijs overhandigen op elk door een bevoegd persoon gedaan verzoek naar aanleiding van een overtreding op de wet betreffende de politie over het Wegverkeer, of haar uitvoeringsbesluiten, of van een verkeersongeval.
De vrijstellingen, toelatingen en doorgangskaarten bepaald in deze code moeten worden overhandigd op elk door een bevoegd persoon gedaan verzoek.
```

### public-road-code-royal-decree-2024 p-c34b042a516085d211394907 (cited by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Art. 5.Aanwijzingen van signaalgevers.
§ 1. De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers.
§ 2. De signaalgevers mogen aanwijzingen geven aan de weggebruikers in de volgende gevallen:
1° om de veiligheid te verzekeren bij het oversteken of begeleiden van kinderen te voet of per fiets, personen met een handicap of oudere personen;
2° om de veiligheid te verzekeren van groepen weggebruikers tijdens hun tocht;
3° om de veiligheid te verzekeren tijdens culturele, sportieve en toeristische evenementen;
4° om de veiligheid te verzekeren tijdens wielerwedstrijden en niet gemotoriseerde sportwedstrijden- of competities.
§ 3. De signaalgevers moeten:
1° een retro-reflecterende veiligheidsvest dragen met het opschrift "signaalgever" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is [1 en waarvan het model bepaald wordt door de minister bevoegd voor het wegverkeer]1 of met het in artikel 4, § 2, 3° bedoelde rood licht;
2° een minimumleeftijd hebben van:
a) 25 jaar voor groepen motorfietsers;
b) 18 jaar voor wielerwedstrijden en niet gemotoriseerde sportwedstrijden of competities of tijdens culturele, sportieve en toeristische evenementen, groepen ruiters;
c) 16 jaar voor het oversteken of begeleiden van kinderen, personen met een handicap, oudere personen of voor groepen weggebruikers andere dan motorfietsers of ruiters.
§ 4. Met het oog op het verzekeren van een vlotte doorstroming en veilig verkeer, mogen de signaalgevers de volgende aanwijzingen geven [1 met de schijf of het rood licht bedoeld in § 3, 1°]1:
1° het verkeer stilleggen;
2° het verkeer omleiden [1 ...]1.
Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven.
----------
(1)<KB 2026-06-30/09, art. 3, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-983e1c4129ba1de1cc6c6be4 (cited by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Art. 6. Hiërarchische rangorde van de bevelen en aanwijzingen, verkeerstekens en verkeersregels.
De weggebruikers moeten gevolg geven, in de volgende volgorde, aan:
1° de bevelen van de bevoegde personen gegeven overeenkomstig artikel 4;
2° de verkeerslichten wanneer deze regelmatig zijn naar de vorm en voldoende zichtbaar zijn.
Evenwel:
a) de voorrangsborden blijven gelden bij het oranje-geel knipperlicht en bij de lichten geplaatst boven de rijstroken of andere delen van de openbare weg, bedoeld in artikel 59;
b) het voorrangsbord B22 blijft gelden bij de verkeerslichten bedoeld in de artikelen 57 en 60;
3° de aanwijzingen van de signaalgevers gegeven overeenkomstig artikel 5 van dit reglement;
4° de verkeersborden en wegmarkeringen wanneer deze regelmatig zijn naar de vorm en voldoende zichtbaar zijn;
5° de verkeersregels zoals opgenomen in deze code.
HOOFDSTUK 3. - Regels voor het gebruik van de openbare weg.
Afdeling 1. - Algemene gedragsregels voor de weggebruikers.
```

### public-road-code-royal-decree-2024 p-0f70f4dfb9ba793d182161e6 (context by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Art. 4 - Bevelen van bevoegde personen.
Bepaalde formuleringen van artikel 4 worden aangepast om redenen van duidelijkheid en ook de bepaling met betrekking tot de verplichting de identiteitskaart of het als zodanig geldend bewijs te overhandigen op elk door een bevoegd persoon gedaan verzoek, naar aanleiding van een overtreding of ongeval, (oud artikel 59.1 en 52) werd hier opgenomen.
In zijn advies heeft de Raad van State aangegeven dat paragraaf 4, 2de lid, een rechtsgrondslag vereiste. Bevraagd hierover heeft Centrex Wegverkeer, in een nota van 27 mei 2024, gesteld dat het noodzakelijk is de regel te behouden die stelt dat de verplaatsing op eigen risico en kosten van de bestuurder gebeurt. Er moet worden opgemerkt dat deze regel slechts in twee gevallen van toepassing is, namelijk wanneer het voertuig reglementair geparkeerd is en de bestuurder ter plaatse aanwezig is, maar weigert zijn voertuig te verplaatsen op bevel van de politie, of wanneer de bestuurder afwezig is maar het voertuig niet reglementair geparkeerd is. In beide gevallen heeft de bestuurder de bepalingen van de Code van de openbare weg niet nageleefd, en deze niet-naleving vormt per definitie een fout, waarvan de bestuurder tot op zekere hoogte de gevolgen moet aanvaarden. Om rechtsonzekerheid over dit punt te voorkomen, moet de opportuniteit van een wettelijke basis verder worden onderzocht. In afwachting daarvan zou de loutere afschaffing van de regel problematisch zijn voor de goede uitvoering van de administratieve politietaken.
De regels met betrekking tot de verplichting tot het overhandigen van alle vrijstellingen, toelatingen en doorgangskaarten op elke door een bevoegd persoon gedaan verzoek, worden eveneens in dit artikel gegroepeerd.
In de Franse tekst wordt het woord "présenter" vervangen door het woord "soumettre" en in de Nederlandse tekst wordt het woord "vertonen" vervangen door het woord "overhandigen" om duidelijk te maken dat deze zaken, op verzoek van de bevoegde personen, daadwerkelijk aan hen moeten worden overhandigd.
```

### public-road-code-royal-decree-2024 p-625220546926f686841918c0 (cited by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Art. 5 - Aanwijzingen van signaalgevers.
Het nieuw artikel 5 groepeert, op een duidelijke en gestructureerde manier, alle regels die betrekking hebben op signaalgevers (bevoegdheden, uitrusting, leeftijd, ...) die vroeger verspreid waren over verschillende artikelen (artikel 40bis: gemachtigd opzichters; artikel 41.3° : signaalgevers, wegkapiteins, groepsleiders en werfopzichters; artikel 43bis en ter: wegkapiteins; artikel 59.19: signaalgevers; artikel 59.21: opzichters). Voortaan bestaat er één statuut voor alle types van signaalgevers. Het huidige stelsel wordt licht gewijzigd, maar de vereenvoudiging gebeurde vooral door het bestaande te groeperen en te herschrijven en overbodige terminologie weg te laten.
De verwijzing naar werfleiders en begeleiders van uitzonderlijk vervoer wordt uit de tekst geschrapt, aangezien deze onder de bevoegdheid van de gewesten vallen.
Voor wat betreft de voorwaarden van de uitoefening voorziet artikel 5, § 3, 1° nu in een standaarduitrusting, bestaande uit een bord C3 en een retro-reflecterende veiligheidsvest met het opschrift "signaalgever" op de voorkant en op de achterkant. Het dragen van de armband wordt geschrapt.
§ 3, 2° voorziet de minimumleeftijden van de signaalgevers, van de hoogste naar de laagste leeftijd, dus 25, 18 en 16 jaar.
§ 4 verduidelijkt wat de signaalgevers wel en niet mogen doen. Deze bepaling is in twee opzichten belangrijk. Enerzijds voor de signaalgever, die zo zijn bevoegdheid en de daaruit voortvloeiende verantwoordelijkheid kent, en anderzijds voor de weggebruiker. Want hoewel hij niet met een bevoegde persoon te maken heeft, moet hij toch begrijpen dat de aanwijzingen wettig zijn.
In vergelijking met de bevelen van bevoegde personen zijn de aanwijzingen van de signaalgevers beperkt tot wat strikt noodzakelijk is voor het goede verloop van de activiteiten waarvoor zij worden ingezet.
Het is in ieder geval uitgesloten dat een signaalgever het verkeer stillegt of bevelen geeft aan de bestuurders en voetgangers op kruispunten met verkeerslichten. Indien nodig zal er een bevoegd persoon aanwezig zijn, ofwel zullen de verkeerslichten buiten werking gesteld worden (oranje knipperlicht).
Het is ook uitgesloten dat een signaalgever aanwijzingen geeft op een autosnelweg, een autoweg of op de op- en uitritten ervan, om te vermijden dat het verkeer op die assen zou worden verstoord.
De opleiding voor de "gemachtigde opzichters (voormalige naam van de signaalgevers die groepen kinderen, ouderen of gehandicapten begeleiden) wordt achterwege gelaten omdat er geen opleiding is voorzien voor de andere soorten signaalgevers die dezelfde verantwoordelijkheden hebben.
Het blijft vanzelfsprekend aan te raden dat gemeenten die beroep doen op signaalgevers, bijvoorbeeld aan een oversteek in de buurt van een school, een opleiding organiseren over de belangrijkste regels die deze personen moeten kennen.
```

### public-road-code-royal-decree-2024 p-23cd472cd9044eff0ed6ec38 (context by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Art. 6 - Hiërarchische rangorde van de bevelen en aanwijzingen, verkeerstekens en verkeerregels.
Het nieuwe artikel 6, dat een fusie is van de oude artikelen 5 en 6, legt duidelijk de rangorde vast tussen de bevelen van bevoegde personen, de verkeerslichten, de aanwijzingen van de signaalgevers, de verkeersborden en de wegmarkeringen, en de algemene verkeersregels. Met algemene verkeersregels wordt bedoeld de verkeersregels die gelden in afwezigheid van verkeerstekens die een afwijking op die verkeersregels tot doel hebben.
In artikel 6, 4°, wordt de oude formulering van artikel 5 opgenomen, met uitzondering van de regel die stelt dat de verkeerstekens "overeenkomstig dit reglement" moeten worden geplaatst.
HOOFDSTUK 3. - Regels voor het gebruik van de openbare weg.
Afdeling 1. - Algemene gedragsregels voor de weggebruikers.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-eb6649778cfe57b4e70a1275 (context by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Artikel 2.
Dit artikel verleent de controleurs die deel uitmaken van het personeel van de veiligheidsdienst en van de infrastructuurbeheerder als bedoeld in de wet op de politie van de spoorwegen, bij de uitoefening van hun dienst, het recht om bevelen te geven en verduidelijkt de betekenis van het verbod om een spoorwegovergang te betreden.
Punt 51 van de definities met betrekking tot de parkeerkaart voor personen met een handicap wordt aangepast om deze definitie, die als wettelijke grondslag dient voor het ministerieel besluit van 7 mei 1999 betreffende de parkeerkaart voor personen met een handicap, op verzoek van de betrokken administratie aan te vullen.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-179d4bbb17da0e07f23a2add (cited by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Artikel 3.
Er wordt heringevoerd dat de schijf waarop het verkeersbord C3 afgebeeld is en die door signaalgevers wordt gebruikt, moet voldoen aan het model dat is vastgesteld door de minister die bevoegd is voor het wegverkeer (zie het ministerieel besluit van 1 december 1975 tot vaststelling van de kenmerken van bepaalde schijven, signalen en borden, voorgeschreven door de algemene verkeersreglementering).
Voor meer duidelijkheid wordt in § 4 van artikel 5 van de Code van de openbare weg uitdrukkelijk vermeld op welke manier signaalgevers aanwijzingen kunnen geven, meer bepaald met behulp van de schijf of het rood licht.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-b64008ba6ae153429939bb03 (context by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Artikel 4.
In het opschrift van artikel 6 van de Code van de openbare weg worden in de Franse tekst de woorden "signaux routiers" vervangen door de woorden "signalisation routière" omdat deze term omvattender verwijst naar verkeersborden, wegmarkeringen en verkeerslichten. De term "signaux" verwijst alleen naar verkeersborden.
```

### public-road-code-royal-decree-2024 p-ada8952f5234015ac3ef38e4 (context by lk-7fdba60e-deff-407a-821e-34cf77f55aec)

```text
Art. 7. Algemene gedragsregels voor de weggebruikers.
§ 1. Elke weggebruiker moet zich ten allen tijde zo gedragen dat hij geen gevaar of hinder veroorzaakt voor de andere weggebruikers.
Elke weggebruiker moet zijn gedrag aanpassen aan de plaatsgesteldheid en de belemmering ervan, de verkeersdichtheid, het zicht, de staat van de weg, de weersomstandigheden, de aard, de staat en de lading van zijn voertuig en de aanwezigheid van andere weggebruikers.
§ 2. De bestuurders moeten extra voorzichtig zijn ten aanzien van de categorieën van meer kwetsbare weggebruikers, zoals de voetgangers en de fietsers, in het bijzonder als het gaat om kinderen, personen met een beperkte mobiliteit en personen met een handicap alsook ten aanzien van het personeel dat aan het werk is voor het onderhoud van de wegen en de uitrusting langs de weg.
§ 3. Het is verboden het verkeer te hinderen of onveilig te maken door voorwerpen, zwerfvuil of stoffen op de openbare weg te werpen, te plaatsen, achter te laten of te laten vallen, hetzij door er rook of stoom te verspreiden, hetzij door er enige belemmering aan te brengen.
§ 4. Het is verboden het portier van een voertuig te openen of open te laten, in of uit een voertuig te stappen, zonder zich ervan vergewist te hebben dat dit de andere weggebruikers niet in gevaar kan brengen of hinderen.
Afdeling 2. - Bestuurders.
```

### public-road-code-royal-decree-2024 p-bfbcceeb26912ed24f025c9f (context by lk-7fdba60e-deff-407a-821e-34cf77f55aec, lk-8b1df79f-2337-43ae-a52d-652a998c0ea8, lk-c799f7ed-eff0-4334-94d7-7901d8a34121, lk-d9ebbf45-f503-403a-8ea2-b820640212ae, lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 85.Overgangsbepalingen.
§ 1. De verkeerstekens bedoeld in het koninklijk besluit van 1 december 1975 betreffende de politie over het wegverkeer en het gebruik van de openbare weg worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
§ 2. [1 In afwijking van § 1, de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt.]1
§ 3. In afwijking van § 1, de verkeersborden F111 en F113 met een zonale geldigheid of met de vermelding "Fietsstraat" die overeenstemmen met het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, worden tot 1 januari 2035 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
----------
(1)<KB 2026-06-30/09, art. 57, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-72333dac1a20a6467933c6d7 (cited by lk-7fdba60e-deff-407a-821e-34cf77f55aec, lk-8b1df79f-2337-43ae-a52d-652a998c0ea8, lk-c799f7ed-eff0-4334-94d7-7901d8a34121, lk-d9ebbf45-f503-403a-8ea2-b820640212ae, lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 86.Inwerkingtreding.
Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<KB 2026-06-30/09, art. 58, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-ddaf971596f2871fb3751c4a (context by lk-7fdba60e-deff-407a-821e-34cf77f55aec, lk-8b1df79f-2337-43ae-a52d-652a998c0ea8, lk-c799f7ed-eff0-4334-94d7-7901d8a34121, lk-d9ebbf45-f503-403a-8ea2-b820640212ae, lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 87. Uitvoeringsbepaling.
De minister bevoegd voor het Wegverkeer is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108931)
Gewijzigd bij :
<KB 2026-06-30/09, art. 60, 002; Inwerkingtreding : 16-07-2026> Art. N2.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108943)
Gewijzigd bij :
<KB 2026-06-30/09, art. 60, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-e4b261b0e8113d90dd7227ba (context by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 27. Rotondes.
§ 1. Wanneer er bij het naderen van en op de rotonde meer dan één rijstrook in de gevolgde richting aanwezig is, mogen de bestuurders op een andere dan de rechterrijstrook rijden als:
1° hij de rotonde niet verlaat via de eerste uitrit;
2° hij zich op de rotonde niet begeeft naar de meest rechts gelegen rijstrook voordat de eerste uitrit werd gepasseerd.
§ 2. Wanneer er bij het naderen van en op de rotonde geen rijstroken zijn, moet de bestuurder niet zo dicht mogelijk bij de rechterrand van de rijbaan rijden.
§ 3. Het oprijden en verlaten van een rotonde wordt beschouwd als een richtingsverandering. Echter, de richtingaanwijzers moeten slechts gebruikt worden bij het verlaten van de rotonde.
```

### public-road-code-royal-decree-2024 p-992ed8f5566b44e267ea3e03 (cited by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 28.Voorbehouden wegen.
§ 1. [1 Behoudens de categorieën van weggebruikers die afgebeeld staan op het verkeersbord R9, hebben toegang tot voorbehouden wegen:
1° de voertuigen van de bewoners en hun bezoekers;
2° de voertuigen die er leveren;
3° de voertuigen van en naar de aanliggende percelen;
4° rijwielen, als het symbool van een landbouwvoertuig of een gespan is aangebracht op het verkeersbord R9;
5° gespannen, als het symbool van een landbouwvoertuig is aangebracht op het verkeersbord R9;
6° ruiters, als het symbool van een landbouwvoertuig of een gespan is aangebracht op het verkeersbord R9;
7° bestuurders van vee;
8° de voertuigen die dienen voor een werk op deze voorbehouden weg;
9° de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
10° houders van een vrije doorgangskaart.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft of wanneer het een digitale kaart betreft.]1
§ 2. Spelen is er toegelaten op de ganse breedte van de openbare weg.
De personen die er spelen en de voetgangers mogen er het verkeer niet nodeloos belemmeren.
§ 3. [1 De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.]1
----------
(1)<KB 2026-06-30/09, art. 15, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-197953cf934f7d4421948a97 (cited by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 29.Voetgangerszones.
§ 1. Alleen de volgende bestuurders hebben toegang tot de voetgangerszones:
1° de rijwielen en de speedpedelecs;
2° [1 ...]1
[1 2]1° de voertuigen voor het geregeld openbaar vervoer;
[1 3]1° in geval van absolute noodzaak, de voertuigen van handelsondernemingen die in die zones gevestigd zijn en slechts via die zones toegankelijk zijn, wanneer deze voertuigen bestemd zijn voor leveringen en indien die leveringen een hoofdactiviteit van deze ondernemingen uitmaken;
[1 4]1° de voertuigen die dienen voor een werk in de voetgangerszone;
[1 5]1° de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
[1 6]1° houders van een vrije doorgangskaart [1 of wanneer het een digitale kaart betreft]1.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft.
§ 2. Spelen is er toegelaten op de ganse breedte van de openbare weg.
De personen die er spelen en de voetgangers mogen er het verkeer niet nodeloos belemmeren.
§ 3. [1 De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.]1
----------
(1)<KB 2026-06-30/09, art. 16, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-13bb55442f9fff0c4f0aa2cf (cited by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 30.Speelstraten.
§ 1. Alleen de volgende bestuurders hebben toegang tot de speelstraat:
1° de bewoners en de personen die er een garage hebben;
2° de rijwielen en de speedpedelecs;
3° [1 ...]1
[1 3]1° de voertuigen die dienen voor een werk in de speelstraat;
[1 4]1° de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
[1 5]1° houders van een vrije doorgangskaart [1 of wanneer het een digitale kaart betreft]1.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft.
§ 2. Spelen is er toegelaten op de ganse breedte van de openbare weg.
De personen die er spelen en de voetgangers mogen er het verkeer niet nodeloos belemmeren.
§ 3. [1 De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.]1
----------
(1)<KB 2026-06-30/09, art. 17, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-c2a8028eaafe88867e988e83 (cited by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 31.Schoolstraten.
§ 1. Alleen de volgende bestuurders hebben toegang tot de schoolstraat:
1° de rijwielen en de speedpedelecs;
2° de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
3° de houders van een vrije doorgangskaart [1 of wanneer het een digitale kaart betreft]1.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft.
§ 2. De voetgangers mogen er het verkeer niet nodeloos belemmeren.
§ 3. [1 De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.]1
----------
(1)<KB 2026-06-30/09, art. 18, 002; Inwerkingtreding : 16-07-2026>
Afdeling 6. - Gedragsregels van specifieke weggebruikersen het gedrag hiertegenover.
```

### public-road-code-royal-decree-2024 p-248f04c9bc0b70d928f94dd0 (context by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 32.Prioritaire voertuigen.
§ 1. De bestuurder van een prioritair voertuig [1 die]1 een prioritaire opdracht uitvoert:
1° moet gebruik maken van de blauwe knipperlichten;
2° mag gebruik maken van het speciaal geluidstoestel; het speciaal geluidstoestel mag slechts gebruikt worden wanneer het prioritaire voertuig een prioritaire opdracht uitvoert;
3° [1 moet deze code niet naleven, met uitzondering van artikelen 4, 8, § 5, 17, § 4, 1°, 21, 1°, a), 23, 32, 42, 43 en de verkeersborden C21, C22, C26, C27 en C29, op voorwaarde dat dit geen gevaar voor de andere weggebruikers oplevert]1
§ 2. Wanneer het verkeer door verkeerslichten wordt geregeld mag het prioritaire voertuig met een prioritaire opdracht, het rood licht voorbijrijden met een gematigde snelheid op voorwaarde dat:
1° de blauwe knipperlichten en het speciaal geluidstoestel worden gebruikt;
2° dit geen gevaar voor de andere weggebruikers oplevert.
§ 3. Wanneer het prioritair voertuig geen prioritaire opdracht uitvoert, mogen de blauwe knipperlichten alleen worden gebruikt wanneer de aard van hun opdracht het rechtvaardigt.
§ 4. Elk prioritair voertuig heeft toegang tot voetgangerszones, voorbehouden wegen en speel- of schoolstraten, indien zijn opdracht het rechtvaardigt.
----------
(1)<KB 2026-06-30/09, art. 19, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-amendment-royal-decree-2026-06-30 p-de5c0251ed7df51dae8288be (context by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 14. Artikel 26, § 2 van hetzelfde besluit wordt vervangen als volgt:
" § 2. De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-ce7265e10d30eba90d0fe639 (cited by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 15. In artikel 28 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen als volgt:
" § 1. Behoudens de categorieën van weggebruikers die afgebeeld staan op het verkeersbord R9, hebben toegang tot voorbehouden wegen:
1° de voertuigen van de bewoners en hun bezoekers;
2° de voertuigen die er leveren;
3° de voertuigen van en naar de aanliggende percelen;
4° rijwielen, als het symbool van een landbouwvoertuig of een gespan is aangebracht op het verkeersbord R9;
5° gespannen, als het symbool van een landbouwvoertuig is aangebracht op het verkeersbord R9;
6° ruiters, als het symbool van een landbouwvoertuig of een gespan is aangebracht op het verkeersbord R9;
7° bestuurders van vee;
8° de voertuigen die dienen voor een werk op deze voorbehouden weg;
9° de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
10° houders van een vrije doorgangskaart.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft of wanneer het een digitale kaart betreft.";
2° paragraaf 3 wordt vervangen als volgt:
" § 3. De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-c334778b98f88a44748f7b80 (context by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 16. In artikel 29 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de volgende wijzigingen aangebracht:
a) de bepaling onder 2° wordt opgeheven en de opsomming wordt als gevolg daarvan vernummerd;
b) in de vroegere bepaling onder 7°, die de bepaling onder 6° wordt, wordt het tweede lid aangevuld met de woorden "of wanneer het een digitale kaart betreft";
2° paragraaf 3 wordt vervangen als volgt:
" § 3. De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-f959cc500167feb4e1e2a9fd (context by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Artikel 14.
In de erven (art. 26) wordt de voorrangsregel ten aanzien van bestuurders van speedpedelecs verduidelijkt zodat de bestuurder van een speedpedelec (dat een gemotoriseerd voertuig is) dezelfde voorrang kan genieten als fietsers.
Bovendien wordt, door te specifiëren dat het gaat om bestuurders die "er" rijden, duidelijk gemaakt dat de voorrangsregels die op kruispunten gelden, van toepassing blijven.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-f1d5b4c4c80010727116520d (cited by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Artikel 15.
De toegang tot voorbehouden wegen (art. 28) wordt aangepast zodat die beter aansluit bij de realiteit; zo is het logisch dat bewoners, voertuigen die er moeten leveren en voertuigen van en naar de aanliggende percelen er steeds toegang hebben. Daartoe een bijkomend symbool voorzien dat op het verkeersbord kan worden afgebeeld, is overbodig. Er is ook voorzien in een gelijkwaardige toegang tussen bepaalde voertuigen. Zo zijn bv. gespannen er toegelaten wanneer het symbool van een landbouwvoertuig op het bord is afgebeeld. Dit vermijdt een overvloed aan symbolen op het toegangsbord wat nefast is voor het begrip van de weggebruikers.
Dit artikel brengt ook enkele verduidelijkingen aan. De eerste betreft de verplichting om een vrije doorgangskaart aan de binnenzijde van de voorruit aan te brengen, die niet van toepassing is wanneer de vrije doorgangskaart in digitale kaartvorm wordt aangeboden.
De voorrangsregel ten aanzien van bestuurders van speedpedelecs op voorbehouden wegen wordt verduidelijkt zodat de bestuurder van een speedpedelec (dat een gemotoriseerd voertuig is) dezelfde voorrang kan genieten als fietsers.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-244eab4a8f0bcf8891521bd1 (context by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Artikel 16, 17 & 18.
De voertuigen voor het wegruimen van vuilnis worden niet langer vermeld in de artikelen met betrekking tot de voorbehouden wegen, de voetgangerszones en de speelstraten maar wel in een algemeen artikel waarin de afwijkende bepalingen worden opgenomen (zie infra, artikel 33).
De voorrangsregel ten aanzien van bestuurders van speedpedelecs wordt ook verduidelijkt in voetgangerszones, in speelstraten en in schoolstraten zodat de bestuurder van een speedpedelec (die een gemotoriseerd voertuig is) dezelfde voorrang kan genieten als fietsers.
Bovendien wordt, door te specifiëren dat het gaat om bestuurders die "er" rijden, duidelijk gemaakt dat de voorrangsregels die op kruispunten gelden, van toepassing blijven.
Er wordt telkens gepreciseerd dat de vrije doorgangskaart niet aan de binnenzijde van de voorruit moet worden aangebracht wanneer het gaat om digitale kaart.
```

### public-road-code-royal-decree-2024 p-f0982f5ac9537d6f11209fc6 (context by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 54. Experimenten.
De minister bevoegd voor het Wegverkeer of diens afgevaardigde kan in het kader van experimenten of pilootprojecten, bij wijze van uitzondering, onder de door hem vastgestelde voorwaarden en beperkt in de tijd, afwijkingen toestaan op de bepalingen van deze code reglement.
HOOFDSTUK 7. - Diverse en afwijkende bepalingen.
```

### public-road-code-royal-decree-2024 p-dd8eb1df7721c5aa1b3c71e3 (cited by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 55.Diverse en afwijkende bepalingen.
§ 1. De bepalingen van artikel 8, § 2, 4°, 5°, 6°, 7°, 8°, 9° en 10°, gelden niet voor de militairen in dienst.
§ 2. De bepalingen van artikel 7, § 3, gelden niet voor de bevoegde personen, bedoeld in artikel 3, wanneer hun opdracht het rechtvaardigt.
§ 3. Voor zover de behoeften van de dienst of van hun opdracht het rechtvaardigen, gelden de regels voor toelating en verkeer op de autosnelwegen en autowegen, vermeld in artikel 24 en 25, niet voor:
1° de personeelsleden belast met een opdracht van politie, van toezicht of van beheer van de autosnelweg of autoweg en voor de bestuurders van het materieel van de administratie;
2° de aannemers, de vergunninghouders en de concessiehouders, voor de leden van hun personeel en voor de bestuurders van het materieel van voormelde personen, gemachtigd door de minister, bevoegd voor de wegeninfrastructuur en het wegenbeleid, of zijn gemachtigde.
§ 4. De bepalingen van de artikelen 7, § 1, 9, § 2, eerste, tweede en derde lid, 9, § 4, 9, § 5, 10, § 1 tot 5, 20, 21, 22, [1 ...]1 28, § 1, 29, § 1, 30, § 1, 31, § 1, 40, § 1 en 74, § 5, 2° gelden niet voor de voertuigen voor toezicht, controle en onderhoud van het wegennet, als de aard van hun opdracht het rechtvaardigt.
[1 § 5. De bepalingen van de artikelen 7, § 1, voor wat betreft het hinderen van de andere weggebruikers, 20, 21, 28, § 1, 29, § 1, 30, § 1 en 31, § 1 gelden niet voor de voertuigen voor het wegruimen van vuilnis als de aard van hun opdracht het rechtvaardigt.]1
----------
(1)<KB 2026-06-30/09, art. 33, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 8. - Verkeerstekens.
Afdeling 1. - Algemeen.
```

### public-road-code-royal-decree-2024 p-03dade0873928264add7aaf4 (context by lk-8b1df79f-2337-43ae-a52d-652a998c0ea8)

```text
Art. 56. Algemeen.
De verkeerstekens worden in drie categorieën ingedeeld:
1° verkeerslichten;
2° verkeersborden;
3° wegmarkeringen.
Afdeling 2. - Verkeerslichten.
```

### flemish-soil-decree-2006 p-e798684dbd816210e1a15012 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 2. De nazorg wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden, vermeld in het conformiteitsattest of de eindverklaring, en conform de standaardprocedure vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure, wordt de nazorg uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-b51ed21f3af3d19725177c4d (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 3. De persoon die tot nazorg moet overgaan, stelt op verzoek van de OVAM financiële zekerheden tot waarborg van zijn verplichting om de nazorg uit te voeren. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
```

### flemish-soil-decree-2006 p-adf8cd445b5793ef34ccfdc2 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 1. Als de OVAM van oordeel is dat bodemverontreiniging het gebruik van verontreinigde gronden beperkt of verhindert, kan ze gebruiksbeperkingen opleggen.
Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9c6bb15ae4cf71fe39368198 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De Vlaamse Regering stelt nadere regelen vast betreffende de kennisgeving van de uitvoering van de bodemsaneringswerken en de uitvoering van een plaatsbeschrijving voor de aanvang van de bodemsaneringswerken.
```

### flemish-soil-decree-2006 p-ae1e9889991d2ea5fa1c5623 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 1. De OVAM kan nazorg opleggen in het conformiteitsattest van het bodemsaneringsproject of van het beperkt bodemsaneringsproject, of in de eindverklaring.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;
35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;
36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;
37° grondbrij: bodemmateriaal dat afkomstig is van het triëren en het wassen van gewassen uit de volle grond;
38° bentonietslib: mengsel van uitgegraven bodem en bentoniet dat afkomstig is van toepassingen bij grond- en putboringen en grondwerken.
39° algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming);
40° beheerder van de waterbodem:
a) de rechtspersoon die door of krachtens een wet of een decreet verantwoordelijk is voor het beheer van het oppervlaktewater, zoals gedefinieerd in artikel 1.1.3, §2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, waarvan de bodem de waterbodem vormt;
b) bij gebrek aan rechtspersoon als vermeld in punt a), of als die rechtspersoon op basis van artikel 133 vrijstelling van de verplichting tot bodemsanering heeft bekomen: de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar.
Als de rechtspersoon, vermeld in punt a), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering heeft bekomen, wordt de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar, voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd;
c) bij gebrek aan rechtspersoon als vermeld in punt a) en gebruiker als vermeld in punt b), of als die personen vrijstelling van de verplichting tot bodemsanering hebben bekomen: de eigenaar van de waterbodem.
Als de rechtspersoon, vermeld in punt a), en de persoon, vermeld in punt b), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering hebben bekomen, wordt de eigenaar van de waterbodem voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd.
```

### flemish-vlarebo-2007 p-70b06ad5ea768b87c0b27ffc (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De volgende opstallen worden voor de toepassing van het Bodemdecreet niet beschouwd als grond in de zin van artikel 2, 9°, van het Bodemdecreet op voorwaarde dat in het opstal zelf geen risico-inrichting gevestigd is of was:
1° scheidingsmuren en omheiningen;
2° reclameborden en -zuilen;
3° straatmeubilair en abri's;
4° antennes en masten;
5° hoogspanningsmasten, tellers, laagspanningskasten;
6° installaties voor het opwekken van water-, wind- en zonne-energie;
7° regenwater- en drinkwaterleidingnetwerk en gasdistributie- en elektriciteitsnetwerk;
8° datacommunicatie-, computer- en televisiekabelnetwerk;
9° rails van trein, tram en metro;
10° elektrische laadpalen, warmtenetwerken en stoomnetwerken en hun aanhorigheden.
De opstallen, vermeld in het eerste lid, worden voor de toepassing van het Bodemdecreet opnieuw als grond gekwalificeerd als door emissie vanuit het opstal bodemverontreiniging tot stand komt.
```

### flemish-vlarebo-2007 p-01db6e6f5e3b37041b7d4428 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Een financiële zekerheid in het kader van het Bodemdecreet kan de volgende vormen aannemen, afzonderlijk of in combinatie :
1° een onherroepelijke garantie van de volgende kredietinstellingen :
a) een kredietinstelling die vergund is krachtens de wet van 25 april 2014 op het statuut van en het toezicht op kredietinstellingen en beursvennootschappen;
b) een kredietinstelling die ressorteert onder een andere lidstaat van de Europese Unie en die, krachtens voormelde wet van 25 april 2014, haar werkzaamheden op het Belgische grondgebied mag uitoefenen;
2° een onherroepelijke garantie van een verzekeringsonderneming die toegelaten is krachtens de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen;
3° een verpande rekening van een kredietinstelling, vermeld in punt 1°.
De OVAM kan ook een andere financiële zekerheid aanvaarden als ze van oordeel is dat die financiële zekerheid voldoende garantie geeft dat de verplichtingen bij of krachtens het Bodemdecreet kunnen worden nagekomen.
```

### flemish-vlarebo-2007 p-94111334c6b96bccb6b2b89b (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De OVAM neemt een grond op in het Grondeninformatieregister wanneer ze over de volgende gegevens beschikt :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het in het Vlaamse Gewest gehanteerde coördinatenstelsel die onweerlegbaar de ligging ten opzichte van de perceelsgrenzen bepaalt;
2° ...;
3° minstens een van de volgende gegevens over de grond :
a) informatie over de grond afkomstig uit de gemeentelijke inventaris;
b) relevante gegevens met betrekking tot de bodemkwaliteit van de grond, die vastgesteld zijn door bodemsaneringsdeskundigen, politiediensten, instrumenterende ambtenaren of overheidsinstanties als vermeld in artikel II.28, § 1, eerste lid, van het bestuursdecreet van 7 december 2018, die bevoegdheid hebben of openbare verantwoordelijkheden of functies uitoefenen inzake het leefmilieu of het waterbeleid.
```

### flemish-vlarebo-2007 p-b73e47a5baa06e2deda8505b (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De standaardprocedures, vermeld in het Bodemdecreet, worden vastgesteld door de minister.
De besluiten houdende vaststelling van de standaardprocedures worden bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### flemish-vlarebo-2007 p-268a926d5ed17ad29ad4e22e (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Het bedrag van de financiële zekerheid wordt door de OVAM vastgesteld op basis van een door haar goedgekeurde raming van de kosten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.
De OVAM kan een lager bedrag dan vermeld in het eerste lid aanvaarden op basis van elementen die de zekerheidsteller aanbrengt om te motiveren dat het risico dat de OVAM de financiële zekerheid moet aanspreken beperkt is.
De OVAM kan een hoger bedrag dan vermeld in het eerste lid vaststellen op basis van een inschatting van de risico's dat de gekozen techniek om de bodemverontreiniging te behandelen niet of in onvoldoende mate leidt tot het realiseren van de doelstellingen van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-5b626190e0ed247c9d1224a8 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De looptijd van de financiële zekerheid moet minstens de duurtijd dekken van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.
```

### flemish-vlarebo-2007 p-a32f04c7e54d98cff270adaa (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Op eerste verzoek bezorgen alle diensten van de Vlaamse overheid, de gemeenten en provincies met het oog op het beheer van het Grondeninformatieregister alle nuttige gegevens aan de OVAM en aan de bodemsaneringsdeskundige die handelt in opdracht van de OVAM. Onderafdeling II. Toegankelijkheid van het Grondeninformatieregister
```

### flemish-vlarebo-2007 p-81d62e577ed243d5f0959153 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid.
Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen.
```

### flemish-vlarebo-2007 p-a65c9fa6445f9a26a5102a5f (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen.
```

### flemish-vlarebo-2007 p-4904b2337effea02cafe27ec (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De minister bepaalt welke kennisgevingen, meldingen, verzendingen en procedures in het kader van het Bodemdecreet en dit besluit digitaal kunnen worden gedaan of verlopen conform de regels die hij vaststelt.
```

### flemish-vlarebo-2007 p-92b8e6603f8519790c870847 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Dit besluit wordt aangehaald als : VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarebo-2007 p-d8387e0db2304f7b2e170da4 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Onder meer in de volgende gevallen kan de OVAM de zekerheidsteller de verplichting opleggen om de vorm, het bedrag of de looptijd van de gestelde financiële zekerheid binnen een door haar bepaalde termijn aan te passen :
1° als de termijn voor de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld, niet of in onvoldoende mate wordt nageleefd;
2° als de OVAM van oordeel is dat het voorstel tot grote wijziging of aanvulling van het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
3° als de OVAM van oordeel is dat het nieuwe bodemsaneringsproject of het nieuwe beperkt bodemsaneringsproject, opgelegd krachtens artikel 64, tweede lid, van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
4° als de OVAM van oordeel is dat het bodemsaneringsproject of het beperkt bodemsaneringsproject opgesteld in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
5° als de OVAM op basis van het eindevaluatieonderzoek van oordeel is dat de resultaten van de bodemsaneringswerken een aanpassing van de gestelde financiële zekerheid rechtvaardigen.
```

### flemish-vlarebo-2007 p-76be2f9b6b5921836e87a65a (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Als de OVAM de aanvraag van een bodemattest onontvankelijk verklaart, stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid.
Binnen een termijn van zestig dagen na ontvangst van die beslissing zorgt de aanvrager ervoor dat de aanvraag voldoet aan alle ontvankelijkheidsvereisten, vermeld in het eerste lid. Als dat niet het geval is, wordt de aanvraag geacht definitief onontvankelijk te zijn.
```

### flemish-soil-decree-2006 p-53e6c903270f6ba36db6b2ec (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 2. De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform § 1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig § 1. De Vlaamse Regering kan de nadere regels vaststellen met betrekking tot de verplichte inhoud en de goedkeuringsprocedure van het saneringsprogramma.
```

### flemish-soil-decree-2006 p-39b0036224c24fe3e46cd17d (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 3. Voor de bodemonderzoeken en bodemsaneringen die worden uitgevoerd in het kader van § 2, kan de Vlaamse Regering afwijkingen toestaan op de toepassing van artikel 38 tot en met 68 en van artikel 71.
```

### flemish-soil-decree-2006 p-430f97f28b94b954065538c2 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De Vlaamse Regering kan subsidies toekennen aan een erkende bodemsaneringsorganisatie voor de gedeeltelijke financiering van de taken en de werkingskosten noodzakelijk om die taken uit te voeren inzake historische bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht. De subsidies kunnen ook worden toegekend voor door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten voor beschrijvende bodemonderzoeken of bodemsaneringen voor dergelijke historische bodemverontreiniging, volgens de voorwaarden die de Vlaamse Regering vaststelt.
Het eerste lid is van overeenkomstige toepassing op de gemengde bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht, en waarop de bepalingen voor historische bodemverontreiniging van toepassing zijn conform artikel 27, § 2.
De Vlaamse Regering stelt de nadere regels voor de subsidies vast.
```

### flemish-soil-decree-2006 p-11c05d700f7ac597955bb054 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 3. De bodemsanering kan worden uitgevoerd door een andere persoon dan de saneringsplichtige personen, vermeld in § 1.
```

### flemish-soil-decree-2006 p-872cf3769468a34dd4deb6a1 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De bepalingen van hoofdstuk V en hoofdstuk VI zijn van overeenkomstige toepassing op de bodemsanering van waterbodems, met uitzondering van de bepalingen vastgesteld krachtens artikelen 48, 51, 58, § 2, en 66, voor zover de saneringswerken plaatsvinden binnen een strook vanaf de bovenste rand van het talud van het oppervlaktewaterlichaam tot vijf meter landinwaarts.
```

### flemish-soil-decree-2006 p-826913472e6f9978d714cb7c (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 1. De OVAM kan een site vaststellen op basis van bodemverontreiniging of potentiële bodemverontreiniging. Die vaststelling wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### flemish-soil-decree-2006 p-10f70e7be6b9885a127dbaf6 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 3. De Vlaamse Regering kan nadere regelen vaststellen voor de behandeling van het beroep.
```

### flemish-soil-decree-2006 p-b1af062c4eecd6482b8862f9 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De saneringsplichtige, vermeld in artikel 11, 22, 132, § 1, en artikel 157, eerste lid, stelt op verzoek van de OVAM, financiële zekerheden tot waarborg van de uitvoering van de verplichting tot beschrijvend bodemonderzoek, bodemsanering en eventuele nazorg opgelegd door of krachtens dit decreet. De OVAM kan de aanpassing van de voormelde financiële zekerheid eisen. De Vlaamse Regering stelt nadere regels vast over het bedrag en de looptijd van de financiële zekerheden, en de wijze waarop die financiële zekerheden worden gesteld en aangepast.
```

### flemish-soil-decree-2006 p-41d3e33e8faad16a3d971093 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§1. Deze bepaling regelt de verwerking van persoonsgegevens door de verwerkingsverantwoordelijken, vermeld in paragraaf 2, in het kader van dit decreet en haar uitvoeringsbesluiten.
De verwerking van persoonsgegevens in het kader van dit decreet en haar uitvoeringsbesluiten is noodzakelijk voor de vervulling van een wettelijke of decretale verplichting overeenkomstig artikel 6, eerste lid, c), van de algemene verordening gegevensbescherming of voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-c384dca2577112959bf4efd0 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 4. Voorzorgsmaatregelen worden uitgevoerd onder leiding van een bodemsaneringsdeskundige.
```

### flemish-soil-decree-2006 p-1525021332a20f911ba28f64 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten.
De verbintenis tot uitvoering van een bodemonderzoek, bodemsanering en eventuele nazorg die in het kader van een overeenkomst met toepassing van het eerste lid wordt aangegaan, moet worden uitgevoerd conform de voorwaarden en de termijn van de voormelde overeenkomst.
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### ghent-infrastructure-works-regulation-2021 p-6a5946ba62e3cd1bf8af7a09 (context by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

```text
herstel. De kosten zijn inclusief administratieve en personeelskosten.
De Stad Gent kan ambtshalve herstel starten op de eerstvolgende werkdag na het verwittigen van de
opdrachtgever die verantwoordelijk is voor het slechte herstel. Als herstel nodig is omwille van acute
veiligheidsredenen, dan kan dit onmiddellijk.
De Stad Gent stuurt bewijsmateriaal (beeldmateriaal) naar de opdrachtgever van het slecht herstelde
werk.
De Stad Gent factureert de kosten (inclusief administratieve en personeelskosten) door aan de
opdrachtgever verantwoordelijk voor het slecht herstelde werk of de aannemer die herstelt richt de
factuur rechtstreeks aan die opdrachtgever.
Buiten de sperperiode van werken geeft de Stad Gent de opdrachtgever die verantwoordelijk is voor
slecht herstel steeds de kans om verbeterd herstel af te dwingen bij haar uitvoerder zoals beschreven
in art. 37.3.
Reglement over infrastructuur- en nutswerken in Gent - pag 37 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28c65a554e44af7eabfbf693 (cited by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

```text
Artikel 38. Stockage
Interpretatieve nota Stad Gent
De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens
(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de
uitvoering van de werken en voor zover dit conform is met de verleende vergunning. Zoniet moet er reglementair
geparkeerd worden op een andere plaats.
Stockage wordt ten laatste vijf werkdagen na het uitvoeren van het herstel van de werken beëindigd.
Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d.
mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het
geldige signalisatieplan.
De materialen worden op een veilige plaats gestapeld in afwachting van hergebruik of wegname.
Deze plaats wordt bepaald in overleg met de contactpersoon van de Stad Gent of de politie.
De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders
afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd
vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van
de politie of de contactpersoon van de Stad Gent verlengd worden. De stockage wordt beveiligd en
gesignaleerd conform de toelating afgeleverd door de politie of de contactpersoon van de Stad Gent.
Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk
verwijderd van het openbaar domein, tenzij anders afgesproken en voor zover in overeenstemming
met de signalisatievergunning (indien van toepassing).
```

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (cited by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

```text
Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare
materialen van het openbaar domein, tenzij andersluidende afspraken werden gemaakt op het
voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes
vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld
in het centrum, of bij bepaalde gebeurtenissen of manifestaties, zoals bijvoorbeeld een markt of een
optreden, kan de Stad Gent verplichten dat de niet-herbruikbare materialen afkomstig van de
opbraak met een hogere frequentie, of zelfs dagelijks van het openbaar domein wordt verwijderd.
Bij vaststelling van stockage die niet voldoet aan de regels kan de Stad Gent de opdrachtgever
aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de
opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen
en de kosten (inclusief administratieve kosten) verhalen op de opdrachtgever. In het geval van een
acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (inclusief datum)
als bewijs.
```

### ghent-infrastructure-works-regulation-2021 p-b8cc7d3dc0d64284db57099c (context by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

```text
Artikel 39. Schade
39.1. Preventie van schade
Interpretatieve nota Stad Gent
De regels van de kunst omvatten een te volgen werkwijze volgens Europese of Belgische wetgeving,
reglementering en normen, technische specificaties, technische voorlichtingen, referentiebestekken en/of
ambachtelijke gewoonten. Aannemers moeten zich regelmatig informeren omtrent de evolutie van de regels
van de kunst en de concrete verwoording ervan in referentiedocumenten.
Reglement over infrastructuur- en nutswerken in Gent - pag 38 van 56
De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht
besteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,
verkeerslussen, …
Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,
tenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de
opdrachtgever toestemming geeft voor uitzondering. Bij huisaansluitingen wordt er gewerkt volgens
de regels van de kunst.
In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van
minimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht.
39.2. Schade aan en in het openbaar domein
Alle schade aan het openbaar domein en aan gemeentelijke installaties, groenvoorzieningen,
meubilair, ondergrondse infrastructuur, … in het openbaar domein die wordt veroorzaakt door de
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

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

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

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

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75)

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

### flemish-energy-decree-2009 p-5af36b96e82dadebd35605eb (context by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39, lk-ea4407c0-9bd4-4081-a3a5-4888656b5df9)

```text
Als het VEKA vaststelt dat niet aan de verplichtingen met betrekking tot gebouwautomatisering en controlesystemen, vastgesteld door of krachtens artikel 11.1/1.2, is voldaan, kan het VEKA aan de natuurlijke persoon of de rechtspersoon die verantwoordelijk is voor het nakomen van die verplichting een administratieve geldboete opleggen van 500 euro tot en met 200.000 euro.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-33f28e5774e123ef79c2683d (cited by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39, lk-ea4407c0-9bd4-4081-a3a5-4888656b5df9)

```text
§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige.
In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige.
In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd.
Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden.
§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39, lk-ea4407c0-9bd4-4081-a3a5-4888656b5df9)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (context by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39)

```text
§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2.
§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro.
In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro.
Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3.
§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een
minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.
§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro.
```

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (cited by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-ae189a9619895107a530e8d3 (context by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39)

```text
§ 1. Het VEKA legt, na de betrokkenen te hebben gehoord of daartoe naar behoren te hebben opgeroepen, aan iedere natuurlijke persoon of rechtspersoon in de volgende gevallen per inbreuk een administratieve geldboete op die niet lager is dan 150 euro, en niet hoger dan 20.000 euro:
1° bij het zonder machtiging van de betrokken netbeheerder handelingen uitvoeren op het distributienet of op het plaatselijk vervoernet voor elektriciteit;
2° bij het zonder machtiging de aansluiting op het distributienet of op het plaatselijk vervoernet voor elektriciteit manipuleren;
3° bij het niet uitvoeren van de meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement;
4° bij het bezorgen van informatie die niet consistent of in overeenstemming met de werkelijkheid is in het kader van meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (context by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-99e5af68e6edc6cf584259e7 (cited by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39)

```text
§ 1. Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn. In voorkomend geval wordt de berekening bijgevoegd.
Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief.
Het VEKA kan zijn beslissing herroepen of het bedrag van de administratieve geldboete aanpassen als die tegenargumenten gegrond blijken te zijn. In dat geval vindt binnen de dertig dagen na het ontvangen van de tegenargumenten van de betrokkene een nieuwe kennisgeving plaats.
```

### flemish-energy-decree-2009 p-3c97ca3c283912f4ee4719c3 (cited by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39)

```text
§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden.
Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt.
```

### flemish-energy-decree-2009 p-5d326a5954229dc86cf02802 (context by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39)

```text
§ 3. Indien de betrokkene in gebreke blijft bij het betalen van de administratieve geldboete, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen.
Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot of per aangetekende zending. Op het dwangbevel zijn de bepalingen van toepassing van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging.
```

### flemish-energy-decree-2009 p-96a32c9eafa2c468cc641349 (cited by lk-bfdc859a-3b1a-4534-81fb-5b9f230adb90, lk-e51cac0f-632b-46bf-a0c6-ca14bcb57f39)

```text
§ 4. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan.
De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald zijn in artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### public-road-code-royal-decree-2024 p-58768afad98d2f34d6656904 (context by lk-c799f7ed-eff0-4334-94d7-7901d8a34121)

```text
De driewielers met motor met twee wielen die op dezelfde as zijn gemonteerd en waarvan de afstand tussen de middens van de contactvlakken van deze wielen met de grond kleiner is dan 0,46 m worden gelijkgesteld met motorfietsen.
Bevestiging van een aanhangwagen aan een driewieler met motor brengt geen wijziging in de classificatie van dit voertuig.
De bestuurders van driewielers met motor, uitgezonderd deze bedoeld in het tweede lid, worden gelijkgesteld met bestuurders van auto's.
28. Vierwieler met motor: elk vierwielig motorvoertuig dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel of van de bromfiets, met een massa in rijklare toestand van ten hoogste 450 kg of 600 kg voor voertuigen gebruikt voor het goederenvervoer. Voor de elektrische voertuigen geldt die massa zonder de batterijen.
Bevestiging van een aanhangwagen aan een vierwieler met motor brengt geen wijziging in de classificatie van dit voertuig.
De bestuurders van vierwielers met motor worden gelijkgesteld met bestuurders van auto's.
29. Auto: elk motorvoertuig, dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel, van de bromfiets, van de motorfiets en van de drie- en van de vierwieler met motor.
30. Personenauto: elke auto ontworpen en gebouwd voor het vervoer van personen met ten hoogste acht plaatsen, zonder die van de bestuurder.
31. Auto voor dubbelgebruik: elke auto ontworpen en gebouwd voor het vervoer van personen en goederen met ten hoogste acht plaatsen, zonder die van de bestuurder.
32. Minibus: elke auto ontworpen en gebouwd voor het vervoer van personen met ten hoogste acht plaatsen, zonder die van de bestuurder, en die voorzien is van een koetswerk van hetzelfde type als dat van bestelwagens of autobussen.
33. Kampeerwagen: elke auto met tenminste vier wielen, ontworpen en gebouwd voor het vervoer van passagiers, waarvan de constructie een woonaccommodatie omvat die ten minste bestaat uit de volgende uitrustingen:
1° zitplaatsen en een tafel;
2° slaapaccommodatie die al of niet met behulp van de zitplaatsen kan worden gecreëerd;
3° kookgelegenheid;
4° en opbergfaciliteiten.
Deze uitrusting moet vast zijn bevestigd; de tafel mag echter zodanig zijn ontworpen dat zij gemakkelijk opklapbaar is.
34. Bestelwagen: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg niet overschrijdt.
[1 Motorvoertuigen die geheel worden aangedreven door elektriciteit of waterstof, zoals bedoeld in de lijst van alternatieve brandstoffen gedefinieerd in artikel 2, a) en b) van Richtlijn 96/53/EG, en die zijn goedgekeurd overeenkomstig Verordening (EU) 2018/858, met een maximale toegelaten massa van meer dan 3 500 kg maar niet meer dan 4 250 kg worden gelijkgesteld met een bestelwagen, behalve voor de toepassing van het bord C21.]1
35. Autobus: elke auto ontworpen en gebouwd voor het vervoer van zittende en staande passagiers met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend.
36. Autocar: elke auto ontworpen en gebouwd voor het vervoer van uitsluitend zittende passagiers met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend.
```

### public-road-code-royal-decree-2024 p-24475874ed3016d83e0b6570 (cited by lk-c799f7ed-eff0-4334-94d7-7901d8a34121)

```text
37. Vrachtauto: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg overschrijdt.
38. Trekkend voertuig: elke auto ontworpen en gebouwd voor het trekken van een [1 aanhangwagen]1.
39. Aanhangwagen: elk voertuig dat bestemd is om door een ander te worden voortbewogen.
40. Oplegger: elke aanhangwagen zonder vooras, waarvan het voorste gedeelte steunt op het trekkend voertuig door middel van een specifiek dragende koppeling.
41. Kampeeraanhangwagen: elke aanhangwagen die gebouwd of omgebouwd is voor het verblijf van personen en waarvan de binneninrichting blijvend aan het koetswerk bevestigd is.
42. Landbouwvoertuig: elk landbouw- of bosbouwvoertuig op wielen of rupsbanden, met motor, ten minste twee assen en een door de constructie bepaalde maximumsnelheid van ten minste 6 km/u, dat voornamelijk voor tractiedoeleinden is bestemd en in het bijzonder is ontworpen voor het trekken, duwen, dragen of in beweging brengen van bepaalde verwisselbare uitrustingsstukken die voor gebruik in de land- of bosbouw zijn bestemd, of voor het trekken van aanhangwagens of uitrustingsstukken voor de land- of bosbouw; het kan zijn aangepast om een lading te vervoeren voor landbouw- of bosbouwdoeleinden en kan zijn uitgerust met één of meer zitplaatsen voor passagiers.
43. Prioritair voertuig: elk voertuig uitgerust met een of meerdere blauwe knipperlichten en een speciaal geluidstoestel.
44. Sleep: elke groep voertuigen die aan elkaar gekoppeld zijn met het doel door één en dezelfde kracht te worden voortbewogen.
45. Folkloristische voertuig: elk voertuig dat uitsluitend bestemd is voor folkloristische manifestaties en slechts bij uitzondering op de openbare weg komt ofwel ter gelegenheid van een toegelaten folkloristische manifestatie, of op de weg er naartoe ofwel voor proefritten met het oog op die manifestatie.
46. Passagiersruimte: het oorspronkelijk of door ombouw voor het vervoer van de bestuurder en de passagiers ingerichte deel van het voertuig en voorzien van zijdelingse bescherming of een dak.
III - Andere definities:
47. Stilstaan: het stilstaan van een voertuig voor een tijdspanne die nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen.
48. Parkeren: het stilstaan van een voertuig voor een langere tijdspanne dan nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen. Tanken of de batterij van een elektrisch of hybride elektrisch voertuig opladen wordt beschouwd als parkeren.
49. Deelvoertuig: voertuigen gebruikt via een vereniging of een vennootschap voor deelvoertuigen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop.
50. Voertuigen voor het geregeld openbaar vervoer: de voertuigen van de exploitanten die overeenkomstig Verordening (EG) nr. 1370/2007 van het Europees Parlement en de Raad van 23 oktober 2007 betreffende het openbaar personenvervoer per spoor en over de weg en tot intrekking van Verordening (EEG) nr. 1191/69 van de Raad en Verordening (EEG) nr. 1107/70 van de Raad zijn belast met een openbare dienstverplichting en die worden ingezet voor het geregeld openbaar vervoer van personen of de voertuigen die belast zijn met het toezicht, controle of onderhoud ervan.
51. [1 Parkeerkaart: een kaart die de houder ervan recht geeft op een bijzondere parkeerregeling, zoals voor onder meer bewoners, deelvoertuigen, personen met een handicap. De minister bevoegd voor personen met een handicap duidt de personen aan die de parkeerkaart voor personen met een handicap kunnen bekomen en de overheden die bevoegd zijn om ze af te geven; hij bepaalt er het model van, alsmede de modaliteiten van afgifte en van intrekking. Het document dat in een ander land door de bevoegde overheid van dat land aan personen met een handicap wordt afgegeven, wordt hiermee gelijkgesteld.]1
52. Plaatselijk verkeer of plaatselijke bediening:
1° de voertuigen van de bewoners en hun bezoekers, de voertuigen die er leveren en de voertuigen van en naar de aanliggende percelen;
2° de voertuigen voor het geregeld openbaar vervoer en de voertuigen gebruikt voor schoolvervoer;
3° de voertuigen voor het wegruimen van vuilnis;
```

### public-road-code-royal-decree-2024 p-c7a7b8d006cd5d5b17c94d0f (cited by lk-c799f7ed-eff0-4334-94d7-7901d8a34121)

```text
4° de voertuigen die dienen voor een werk op die openbare weg;
5° de prioritaire voertuigen;
6° rijwielen, speedpedelecs en [1 trek, -last of rijdieren]1;
7° de begeleidende voertuigen van een groep;
8° de voertuigen voor toezicht, controle en onderhoud van het wegennet, als de aard van hun opdracht het vereist.
53. Technisch reglement van de auto's: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen.
54. Technisch reglement van de bromfietsen en motorfietsen: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.
55. Lading: elk goed of materiaal dat door een voertuig wordt vervoerd.
56. Maximaal toegelaten massa (MTM): de maximale totale massa van het voertuig, bepaald volgens de weerstand van de onderdelen van het chassis overeenkomstig de voorschriften van het technisch reglement van de auto's.
57. Eigen massa: de massa van een rijklaar voertuig met carrosserie, uitrusting en toebehoren, dat brandstof, water en smeerolie heeft ingenomen, echter zonder inbegrip van de vervoerde personen of goederen.
58. Lege massa [1 ...]1: de eigen massa van het voertuig[1 ...]1 met de aanvullende uitrusting voor zijn normaal gebruik, alsook met de reglementaire uitrusting, met uitzondering van bijkomende benodigdheden.
59. Massa in beladen toestand (MBT): het geheel van de eigen massa van het voertuig en van de massa van zijn lading, van de bestuurder en van elke andere vervoerde persoon.
60. [1 Reddingsstrook: de vrije ruimte tussen twee rijstroken in een file.]1
----------
(1)<KB 2026-06-30/09, art. 1, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 2. - Bevoegde personen en signaalgevers.
```

### public-road-code-royal-decree-2024 p-dc5f232ad6585f0d1ba3a3b7 (context by lk-c799f7ed-eff0-4334-94d7-7901d8a34121)

```text
Art. 3.Bevoegde personen.
§ 1. De personen bevoegd om toezicht uit te oefenen op de naleving van de wetten betreffende de politie over het wegverkeer en de ter uitvoering daarvan genomen reglementen uitgevaardigd door de federale overheid en de gewesten, zijn:
1° het personeel van het operationele kader van de federale en de lokale politie;
2° het personeel van het administratieve en logistieke kader van de federale en lokale politie voor wat de vaststellingen die gesteund zijn op materiële bewijsmiddelen die door bemande of onbemande automatisch werkende toestellen worden opgeleverd, betreft.
§ 2. De personen bevoegd om toezicht uit te oefenen op de naleving van de wetten betreffende de politie over het wegverkeer en de ter uitvoering daarvan genomen reglementen uitgevaardigd door de federale overheid, zijn:
1° het personeel van het Directoraat-generaal bevoegd voor het Wegvervoer en de Verkeersveiligheid van de FOD Mobiliteit en Vervoer, die met een mandaat van gerechtelijke politie belast zijn;
2° het douanepersoneel bij de uitoefening van zijn dienst;
3° de veldwachters, bedoeld in artikel 61 van het veldwetboek, aangesteld door de deputaties van de provincieraden, binnen de grenzen van hun territoriale bevoegdheid;
4° de conducteurs, controleurs en opzichters van de Algemene Dienst der Militaire Gebouwen, voor wat het gebruik van de militaire wegen betreft;
5° het personeel van de Belgische militaire politie bij de uitoefening van zijn dienst, uitsluitend inzake de toepassing van artikel 4, §§ 1 tot 3;
6° de interveniërende leden van de openbare brandweerdiensten en van de diensten van de civiele bescherming op de plaats van de interventie, uitsluitend inzake de toepassing van artikel 4 en voor zover het in punt § 1, 1°, bedoelde personeel niet op de plaats van de interventie aanwezig is;
7° [1 de vaststellende beambten die deel uitmaken van het personeel van de veiligheidsdienst en van de infrastructuurbeheerder als bedoeld in de wet op de politie van de spoorwegen bij de uitoefening van hun dienst en uitsluitend inzake de toepassing van de artikelen 4, §§ 1 tot 4, 18, § 1, 1°, 21, 1°, a), 23, 62, § 2 en het verbod zich op een overweg te begeven wanneer het verkeersbord C3 of C19 dat verbiedt.]1
----------
(1)<KB 2026-06-30/09, art. 2, 002; Inwerkingtreding : 16-07-2026>
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-90725dad6a3871a9e893b0e3 (context by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643)

```text
Art. 71. Wanneer de distributienetbeheerder tussenkomt, stemt die af met de hulpdiensten die ter plaatse aanwezig zijn.
De distributienetbeheerder en de hulpdiensten houden enerzijds rekening met de eventuele noodzaak om gasbranden te doven en anderzijds met de vereisten inzake veiligheid van andere distributienetgebruikers en van het behoud van de bevoorradingszekerheid.
HOOFDSTUK 11. - Procedure bij de opening van een meter voor een distributienetgebruiker
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b13646de338eab8b82ed33c6 (cited by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643)

```text
Art. 72. Bij de opening van de gasmeter controleert de distributienetbeheerder of de binneninstallaties gasdicht zijn voor de bedrijfsdruk.
Voor de ingebruikname van een geheel of gedeeltelijk nieuwe binneninstallatie legt de distributienetgebruiker een conformiteitsattest voor aan de distributienetbeheerder waaruit blijkt dat de installatie beantwoordt aan de voorschriften van de overeenstemmende geldende NBN-normen.
De bijzondere technische bepalingen vermelden:
1° de voorwaarden bij het openen van een meter voor een geheel of gedeeltelijke nieuwe binneninstallatie;
2° de voorwaarden bij het heropenen van een meter na afsluiting als gevolg van een gaslek, werken of een andere interventie.
HOOFDSTUK 12. - Beheer van informatie over de herstelde gaslekken en grote incidenten
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-6b757d4846db502ea0116646 (context by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643)

```text
Art. 73. De distributienetbeheerder meldt onmiddellijk elk groot incident aan de toezichthouders, per telefoon en per e-mail. Zo snel mogelijk daarna wordt ook het eindverslag van het incident per e-mail doorgestuurd.
Alle incidenten komen via een geautomatiseerd systeem terecht in een databank bij de toezichthouders.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b8749ff0e5f6ca8552a7fcab (context by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643)

```text
Artikel 1. Dit besluit wordt aangehaald als: de Veiligheidscode Aardgasdistributie van 2026.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-63b97ce200a8237d7528ffbd (cited by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° aansluiting: de dienstleiding en de meter;
2° aansluitingspunt: de fysieke plaats van het punt waar de aansluiting is verbonden met de aardgasdistributieleiding of de verdeelleiding van het gesloten distributienet voor aardgas;
3° bedrijfsdruk: de druk van het aardgasdistributienet onder normale bedrijfsvoorwaarden, die altijd lager dan of gelijk aan de maximale bedrijfsdruk is;
4° bestaande distributie-installatie: het geheel of een deel van een distributie-installatie dat in gebruik genomen of ontworpen is vóór de inwerkingtreding van deze veiligheidscode;
5° bijzondere technische bepalingen: de bijzondere technische bepalingen, vermeld in artikel 75 van dit besluit;
6° binneninstallatie: de leiding met toebehoren na de meter;
7° componenten: constructie-elementen van een distributie-installatie;
8° derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2° tot en met 4°, van het koninklijk besluit van 21 september 1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere produkten door middel van leidingen, een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;
9° dienstleiding: de leiding die de verbinding vormt tussen de distributieleiding, vanaf het aansluitingspunt, en de meter;
10° distributie-installatie: de leidingen, de stations, de opslagmiddelen, de gebouwen, de machines, en in het algemeen, alle toestellen en elementen die nodig zijn voor de aardgasdistributie;
11° distributieleiding: de leiding gelegen tussen de stations en de dienstleiding;
12° distributienetbeheerder: de aardgasdistributienetbeheerder, vermeld in artikel 1.1.3, 7°, van het Energiedecreet van 8 mei 2009;
13° distributienetgebruiker: de netgebruiker, vermeld in artikel 1.1.3, 91° /1, van het Energiedecreet van 8 mei 2009, die aardgas injecteert op of afneemt van een distributienet;
14° druk: de druk die gemeten wordt boven de atmosferische druk, ook overdruk genoemd;
15° groot incident: een incident met een of meer van volgende gevolgen:
a) een brand of explosie;
b) een overlijden of ernstige verwondingen;
c) materiële schade die de integriteit van de distributie-installatie in gevaar kan brengen;
d) ernstige materiële schade bij derden;
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b18340795e56ad625a163684 (context by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643, lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
e) een langdurige onderbreking van de aardgastoevoer naar een groot aantal distributienetgebruikers;
f) beschadiging van een middendrukleiding, categorie C, met lekkage tot gevolg;
g) verontrusting van de publieke opinie;
h) elke andere gebeurtenis waarover de distributienetbeheerder het nuttig acht om de toezichthouders te informeren;
16° incident: een ongewenste gebeurtenis met betrekking tot een distributie-installatie;
17° KLIP: het Kabel en Leiding Informatie Portaal, vermeld in artikel 2, § 1, 1°, van het KLIP-decreet van 14 maart 2008;
18° kunstwerk: een door de mens vervaardigd bouwwerk waarvan bewoning niet de hoofdfunctie is;
19° lagedrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk geen honderd mbar overschrijdt;
20° leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;
21° maximale bedrijfsdruk: de maximumdruk waarbij een systeem onder normale bedrijfsvoorwaarden continu uitgebaat kan worden;
22° middendrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk meer dan honderd mbar bedraagt zonder zestien bar te overschrijden;
23° middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;
24° nieuwe distributie-installatie: het geheel of een deel van een distributie-installatie ontworpen vanaf de inwerkingtreding van dit besluit;
25° normale bedrijfsvoorwaarden: de afwezigheid van storing in enig apparaat of in enig regelsysteem;
26° noodplan: het noodplan, vermeld in artikel 70;
27° station: een installatie waarvan de belangrijkste functie het regelen van het debiet of de druk, het meten, het verwerken of het beheren van de stromen is;
28° toezichthouders: de personen, vermeld in artikel 16.1.3, § 3, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
29° werken: werken die onder, op of boven domeingoederen of private goederen worden uitgevoerd en distributie-installaties kunnen schaden.
Afdeling 2. - Toepassingsgebied
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-aac9b92b494f580bde582114 (context by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643, lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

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
Dossiernummer : 2026052909
Naar boven
Naar boven
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-c518a591c8b56810a9595ca2 (cited by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643, lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Titel
2026005281
29 MEI 2026. - Besluit van de Vlaamse Regering tot regeling van de veiligheidsmaatregelen bij de oprichting en exploitatie van aardgasdistributie-installaties en bij werken in de nabijheid van die installaties
Bron: Vlaamse Overheid
Publicatie: 16 juli 2026
Nummer: 2026005281
bladzijde: 38375
Dossiernummer: 2026-05-29/09
Inwerkingtreding : 26 juli 2026
Deze tekst wijzigt de volgende tekst:
1971062803
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a20f3de007063811cddb9c42 (context by lk-c9fd8c4d-96a9-4839-bd58-6a246e793643, lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities en toepassingsgebied
Afdeling 1. - Definities
```

### pipelines-works-royal-decree-1988 p-c218bbbc97c7ee129e09cb22 (context by lk-cbb03225-601b-494d-9d84-41969acb02c5)

```text
Art. 5.[1 Behoudens bij de in artikel 5/1 bedoelde herstellingswerken die spoed eisen, kan tot de uitvoering van de werken in een beschermde zone niet worden overgegaan dan nadat de aannemer in antwoord op zijn, in de artikelen 3, derde lid, en 4, derde lid, bedoelde, kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in de artikelen 3, derde lid, en 4, derde lid, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het vierde lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het tracé van de vervoerinstallaties op de werf zoals zij werd vastgelegd in het document van vaststelling bedoeld in het vierde lid.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-e2cbbd99ccae0ae2383355a6 (cited by lk-cbb03225-601b-494d-9d84-41969acb02c5, lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 5/1. [1 Herstellingswerken die spoed eisen.
Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de aannemer (of de bouwheer) zich vergewist heeft van de aanwezigheid van de betrokken vervoerders, deze vervoerders telefonisch ervan in kennis heeft gesteld en met hen heeft overlegd over de te volgen werkmethode en veiligheidsmaatregelen. Deze kennisgeving wordt binnen vierentwintig uur per brief, e-mail of via een melding via het centraal meldpunt bevestigd met ontvangstbewijs.
Gedurende deze werken treft de bouwheer of zijn aannemer niettemin al de passende maatregelen ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren.
Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen.
Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht door de aannemer.
De werken met gebruik van mechanische middelen in de beschermde zone worden stopgezet totdat de vervoerder(s) ter plaatse is/zijn om zijn/hun toestemming tot verderzetting van de werken te geven en om eventueel bijkomende maatregelen op te leggen.
In voorkomend geval zal het gebruik van mechanische middelen toegelaten worden zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdend met de ligging van de vervoersinstallaties, de ligging en de omvang van de werken en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen uitgevoerd worden
Indien verderzetting met mechanische middelen niet toegelaten wordt en een voorlopige oplossing in het kader van de spoedeisende herstelling niet aangewezen is, zal de vervoerder onmiddellijk actie nemen om na de melding van de stopzetting van de werken op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uit te zetten. Desgevallend worden bijkomende maatregelen opgelegd om hem, indien mogelijk, de toestemming tot verderzetting van de werken te verstrekken. Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 3, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK III. [1 - Uitvoering van werken door vervoerders of uitbaters van ondergrondse bouwwerken van openbaar nut.]1
----------
(1)<KB 2019-04-22/17, art. 4, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-d005a8d707b3a97f83022a68 (cited by lk-cbb03225-601b-494d-9d84-41969acb02c5, lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 6.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde.]1
----------
(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-cbb03225-601b-494d-9d84-41969acb02c5, lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;
2° de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;
3° de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;
4° de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;
5° de vervoerder: de houder van een vervoersvergunning;
6° de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden, uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut;
7° de uitbater van ondergrondse bouwwerken van openbaar nut: de uitbater van ondergrondse bouwwerken aangewend als openbare nutsvoorzieningen, die regelmatige en veelvuldige ingrepen vergen, te weten de netten van de distributiediensten van water, elektriciteit, gas, stoom, warmte en warmwater, de netten van stadsverwarming, de netten van teledistributie en telecommunicatie, de rioleringsnetten, en de netten voor vervoer van elektriciteit door middel van ondergrondse kabels;
8° het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken; deze toepassing mag enkel worden geëxploiteerd door rechtspersonen die hiervoor zijn aangesteld door de minister bevoegd voor Energie. Met "centraal meldpunt" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;
9° de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;
10° de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening. Worden onder andere beschouwd als herstellingswerken die spoed eisen: het lek op een water- of gasleiding, de onderbreking van een netwerk, een elektrisch incident, het dreigend risico van een incident op een kabel of leiding, de verzakking van de wegenis;
11° het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;
12° de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen: de code zoals goedgekeurd door het ministerieel besluit van 7 juni 2017 tot goedkeuring van de Technische Code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen.]1
----------
(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK II. - Uitvoering van werken in een beschermde zone in het algemeen.
```

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (cited by lk-cbb03225-601b-494d-9d84-41969acb02c5, lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-47a0b23ea1202b2d0795436a (context by lk-cbb03225-601b-494d-9d84-41969acb02c5)

```text
Art. 3.[1 De bepalingen van dit artikel zijn van toepassing op de werken die geen kleine geplande werken zijn, noch herstellingswerken die spoed eisen.
Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden.
De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na de ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties, waaronder de situatieplannen van de bestaande en, in voorkomend geval, de in ontwerp zijnde vervoerinstallaties alsook de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd.
Na ontvangst van die inlichtingen pleegt de bouwheer of, namens deze, de ontwerper met de vervoerders overleg over de omvang van de beschermde zone en over de maatregelen die moeten worden genomen ter beveiliging en instandhouding van de vervoerinstallaties. Bij dit overleg wordt nagegaan welke algemene en gebeurlijk bijzondere richtlijnen eigen aan iedere vervoerinstallatie bij het uitvoeren van werken in hun nabijheid moeten worden nageleefd, alsook de methoden van plaatsbepaling die vereist zijn in het geval van de ontworpen werken.
De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-cbb03225-601b-494d-9d84-41969acb02c5, lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### public-road-code-royal-decree-2024 p-c5727dfd0d1338950d1a8669 (cited by lk-d9ebbf45-f503-403a-8ea2-b820640212ae, lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 46.Gebruik van de oranje-gele knipperlichten en zoeklichten.
§ 1. De oranje-gele knipperlichten mogen slechts gebruikt worden:
1° gedurende de tijd dat de voertuigen uitgerust met deze lichten werkelijk gebruikt worden voor de taken waarvoor zij ermee mogen uitgerust zijn overeenkomstig het technisch reglement van de auto's;
2° wanneer de aanwezigheid van die voertuigen op de openbare weg een hinder of gevaar voor het verkeer vormt.
§ 2. Gebruik door bepaalde categorieën van weggebruikers:
1° takelwagens:
de oranje-gele knipperlichten van deze voertuigen moeten gebruikt worden:
a) op de plaats van het depanneren;
b) tijdens het wegslepen;
c) wanneer ze gebruik maken van de pechstrook of de spitsstrook in het geval bedoeld in artikel 9, § 4, 3° ;
d) wanneer ze op de reddingsstrook rijden.
Buiten die omstandigheden mogen zij niet gebruikt worden;
2° landbouwvoertuigen:
de oranje-gele knipperlichten van deze voertuigen moeten gebruikt worden:
a) tussen het vallen van de avond en het aanbreken van de dag;
b) in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer [1 200]1 m;
c) op openbare wegen met meer dan twee rijstroken;
3° voertuigen van personen of diensten die worden opgeroepen door het openbaar ministerie, de federale of lokale politie:
de oranje-gele knipperlichten van deze voertuigen moeten gebruikt worden wanneer zij gebruik maken van de pechstrook, de spitsstrook in het geval bedoeld in artikel 9, § 4, 2° of de reddingsstrook;
4° het openings- en sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden:
```

### public-road-code-royal-decree-2024 p-d2335ea226b680b576cc72fd (cited by lk-d9ebbf45-f503-403a-8ea2-b820640212ae, lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
de oranje-gele knipperlichten van deze voertuigen moeten tijdens de wielerwedstrijd gebruikt worden.
§ 3. De oranje-gele knipperlichten moeten zodanig zijn geplaatst dat zij in alle richtingen zichtbaar zijn.
§ 4. Zoeklichten en tijdens het werk te gebruiken projectoren mogen slechts gebruikt worden wanneer het volstrekt noodzakelijk is.
Deze lichten mogen in geen geval de andere weggebruikers hinderen.
----------
(1)<KB 2026-06-30/09, art. 30, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-48848655076bbceb9d20eb16 (context by lk-d9ebbf45-f503-403a-8ea2-b820640212ae, lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 47.Gelijktijdig gebruik van de richtingaanwijzers.
De inrichting die toelaat al de richtingaanwijzers van een voertuig gelijktijdig te laten werken, mag slechts gebruikt worden:
1° door de voertuigen voor schoolvervoer wanneer kinderen in- of uitstappen;
2° bij het signaleren van een ongeval of een defect voertuig;
3° om de andere weggebruikers te wijzen op gevaar voor een ongeval of het naderen van een file;
4° door motorfietsers die tussen de rijstroken rijden overeenkomstig artikel 17, § 2, 6°[1 ;]1
[1 5° bij gebruik van een beweegbaar laadplatform of enig ander achteraan aan het voertuig bevestigd middel bestemd om het laden en lossen te vergemakkelijken en van beweegbare bedieningstoestellen.]1
----------
(1)<KB 2026-06-30/09, art. 31, 002; Inwerkingtreding : 16-07-2026>
```

### pipelines-works-royal-decree-1988 p-37fd8d60cfa27614b9b7c4be (context by lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 6/3. [1 Kleine geplande werken
§ 1. De bepalingen van deze paragraaf en paragraaf 2 zijn van toepassing op kleine geplande werken, andere dan manuele werken.
Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen de vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.
Er kan niet tot de uitvoering van de werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in derde lid bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals in hetzelfde lid bepaald, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het zesde lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het zevende lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde worden raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het tracé van de vervoerinstallaties op de werf zoals zij werd vastgesteld in het document van vaststelling bedoeld in het zevende lid.
§ 2. Kleine geplande werken die manueel worden uitgevoerd mogen in een beschermde zone worden aangevat, mits de bouwheer de betrokken vervoerders middels elektronische kennisgeving via het centraal meldpunt hiervan in kennis stelt. Deze kennisgeving gebeurt minstens drie werkdagen voorafgaand aan de aanvang van de werken. De betrokken vervoerders zijn niet verplicht te antwoorden op de kennisgeving.
De aannemer zal minstens drie werkdagen voorafgaand aan de aanvang van de werken telefonisch de start van de werken bevestigen aan de betrokken vervoerders. Tijdens deze telefonische melding kan de vervoerder aangeven aanwezig te willen zijn bij de aanvang van de werken.
Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen.
Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht hetzij door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, hetzij door de aannemer.
De werken met gebruik van mechanische middelen worden in de beschermde zone stopgezet totdat een van de vervoerder(s) zijn/hun toestemming tot verderzetting heeft/hebben gegeven en eventueel bijkomende maatregelen heeft/hebben opgelegd om veilig verder te werken. Deze vervoerder(s) zal/zullen ten laatste twee werkdagen na de melding van stopzetting van de werken na afspraak met de betrokken aannemer op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uitzetten, desgevallend bijkomende maatregelen opleggen, om, indien mogelijk, een toestemming tot verderzetting te verstrekken. Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken.
Tevens is het gebruik van mechanische middelen toegelaten zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdende met de ligging en de aard van de werken, de ligging van de vervoersinstallaties, en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen worden uitgevoerd.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-7cd03c10ae62bc1d5673e42f (cited by lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 6/4. [1 Herstellingswerken die spoed eisen
Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, of de aannemer, de vervoerders ervan per telefoon in kennis heeft gesteld en met hem (hen) overlegt over de te volgen werkmethode en veiligheidsmaatregelen.
Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen.
Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht hetzij door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, hetzij door de aannemer.
Tenzij de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut van oordeel is dat de veiligheid van personen of goederen in gedrang is, worden in principe de werken met gebruik van mechanische middelen in de beschermde zone stopgezet totdat de vervoerder(s) ter plaatse is/zijn om zijn/hun toestemming tot verderzetting te geven en om eventueel bijkomende maatregelen op te leggen.
In voorkomend geval zal het gebruik van mechanische middelen toegelaten worden zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdend met de ligging van de vervoersinstallaties, de ligging en de omvang van de werken en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen uitgevoerd worden.
Indien verderzetting met mechanische middelen niet toegelaten wordt en een voorlopige oplossing in het kader van de spoedeisende herstelling niet aangewezen is, zal de vervoerder onmiddellijk actie nemen om na de melding van de stopzetting van de werken op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uit te zetten. Desgevallend worden bijkomende maatregelen opgelegd om hem, indien mogelijk, de toestemming tot verderzetting van de werken te verstrekken.
Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken.
De kennisstelling bedoeld in het eerste lid wordt binnen acht dagen door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut per brief of per e-mail bevestigd.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK IV. [1 - Slotbepalingen.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 7, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-ed7f1e4b79e16e1e720b2187 (context by lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 7. Dit besluit treedt in werking de eerste dag van de tweede maand volgend op die gedurende welke het in het Belgisch Staatsblad is bekendgemaakt.
```

### pipelines-works-royal-decree-1988 p-c5b3530fa4aa01619f09f5fb (context by lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 6/1. [1 Algemene informatieverstrekking.
De vervoerders stellen jaarlijks voor het einde van de maand januari een digitale versie van de meest recente gegevens betreffende de aanwezigheid van de vervoersinstallaties alsook van hun geplande nieuwe vervoersinstallaties in het exploitatiegebied van elke betrokken uitbater van ondergrondse bouwwerken van openbaar nut gratis ter beschikking van deze laatsten. Deze informatie bestaat minstens uit de geografische coördinaten in Lambert 72, op schaal 1/10.000e, van de beschermde zones en uit de contactgegevens van elke betrokken vervoerder, met inbegrip van het telefoonnummer van een centrale dispatching of gelijkwaardig die 24/24h en 7/7d bereikbaar is.
Elke relevante wijziging aan die informatie wordt aan de uitbaters van ondergrondse bouwwerken van openbaar nut meegedeeld via een nieuwe digitale versie.
De uitbater van ondergrondse bouwwerken van openbaar nut of de vervoerder die werken wenst uit te voeren deelt aan de aannemer de informatie bedoeld in het eerste en tweede lid, die hij van de vervoerders heeft ontvangen en die nuttig is voor de uitvoering van de werken in het kader van de specifieke opdracht mee en wijst hem op de verplichtingen opgelegd door dit besluit. Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### public-road-code-royal-decree-2024 p-30ed2ac73a6fc040b5454d87 (context by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 43.Gebruik van de valhelm en beschermende kleding.
§ 1. De bestuurders en passagiers van de volgende voertuigen zonder passagiersruimte moeten [1 een goedgekeurde valhelm, geschikt voor het gebruikte voertuig,]1 dragen op een wijze die de beschermende werking ervan niet negatief beïnvloedt:
1° de bromfietsen klasse A en B;
2° de motorfietsen;
3° de drie- en vierwielers met motor;
4° [1 de landbouwvoertuigen met een lege massa lager dan 400 kg, of 550 kg voor voertuigen gebruikt voor het goederenvervoer, uitgezonderd landbouwvoertuigen met een door de constructie bepaalde maximumsnelheid van ten hoogste 40 km per uur die niet zijn uitgerust met een stuur zoals op een motorfiets;]1
5° de speedpedelecs. Echter, de bestuurders en passagiers van speedpedelecs hebben de keuze tussen een bromfietshelm of een fietshelm.
[2 6° gemotoriseerde voortbewegingstoestellen met een door constructie bepaalde maximumsnelheid van meer dan 20 km per uur. Echter, de bestuurders en passagiers van deze voortbewegingstoestellen hebben de keuze tussen een bromfietshelm of een fietshelm.]2
De fietshelm, gedragen door bestuurders en passagiers van speedpedelecs [2 of van gemotoriseerde voortbewegingstoestellen met een door constructie bepaalde maximumsnelheid van meer dan 20 km per uur]2, moet bescherming bieden aan de slapen en het achterhoofd.
[2 Het eerste lid, 6° en het tweede lid zijn niet van toepassing op personen met een verminderde mobiliteit die gemotoriseerde voortbewegingstoestellen gebruiken die uitsluitend voor hen zijn bestemd.]2
§ 2. De bestuurders en passagiers van motorfietsen en van drie- en vierwielers met motor met passagiersruimte moeten een valhelm dragen, behalve wanneer zij de veiligheidsgordel dragen of vervoerd worden in een kinderbeveiligingssysteem.
Wanneer iemand vrijgesteld is van het verplicht gebruik van de veiligheidsgordel en het kinderbeveiligingssysteem, moet de valhelm worden gedragen.
§ 3. Bestuurders en passagiers van motorfietsen dragen handschoenen, een jas met lange mouwen en een lange broek of een overall, alsook laarzen of bottines die de enkels beschermen.
----------
(1)<KB 2026-06-30/09, art. 28, 002; Inwerkingtreding : 16-07-2026>
(2)<KB 2026-08-27/01, art. 2, 003; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Gebruik van de lichten, geluidstoestellen en andere systemen.
```

### public-road-code-royal-decree-2024 p-612f1d4037e65f3294572c66 (cited by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 44.Gebruik van de lichten: voertuigen en weggebruikers die de openbare weg volgen.
§ 1. Het is verboden andere lichten te gebruiken dan die welke in deze code of in de technische reglementen van de auto's of van de bromfietsen en motorfietsen voorgeschreven of voorzien zijn.
§ 2. De lichten mogen de andere weggebruikers niet verblinden.
§ 3. Tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden waarin het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m, worden de hierna vermelde lichten gebruikt:
1° een georganiseerde groep voetgangers zoals bedoeld in artikel 38, § 1, die de rijbaan volgt:
a) vooraan links, een wit of geel licht;
b) achteraan links, een rood licht; een licht van dezelfde kleur mag rechts gedragen worden;
c) de flanken van die groepen moeten, indien dat wegens hun lengte vereist is, door één of meer witte of gele lichten worden gesignaleerd, die in alle richtingen moeten zichtbaar zijn.
De lichten bedoeld in de bepalingen onder a), b) en c) mogen worden vervangen door retro-reflecterende veiligheidsvesten die zichtbaar gedragen worden door alle deelnemers van die groep.
De verplichting de lichten bedoeld in de bepalingen onder a), b) en c) te gebruiken geldt niet tijdens maneuvers voor afdelingen van militaire kolonnes bestaande uit een op mars zijnde troep. In dat geval bepaalt de minister van Landsverdediging of zijn gemachtigde welke voorzorgen de militaire overheden moeten nemen om de veiligheid van het verkeer te verzekeren;
2° rijwielen:
Bestuurders van rijwielen moeten vooraan en achteraan ten minste één niet-verblindend vast licht of knipperlicht voeren. Vooraan moet het licht wit of geel zijn, achteraan rood.
Bestuurders van rijwielen mogen bijkomend gebruik maken van witte, gele of oranje zijdelingse signalisatiemiddelen;
3° motorvoertuigen:
a) vooraan, de dimlichten of de grootlichten, die gelijktijdig mogen gebruikt worden. De grootlichten moeten echter gedoofd en door de dimlichten vervangen worden:
i) bij het naderen van een tegemoetkomende weggebruiker, op de nodige afstand opdat deze laatste zijn weg gemakkelijk en zonder gevaar zou kunnen voortzetten;
ii) bij het naderen van een spoorvoertuig of een boot waarvan de bestuurder of de stuurman door de grootlichten zou kunnen verblind worden;
iii) wanneer het voertuig een ander voertuig op korte afstand volgt, behalve wanneer het nodig is voor het inhalen;
iv) wanneer de rijbaan onafgebroken en voldoende verlicht is zodat de bestuurder in staat is tot op een afstand van ongeveer 100 m duidelijk te zien;
b) achteraan, de rode lichten;
```

### public-road-code-royal-decree-2024 p-13ba44b6e190b47dfdc14ff1 (context by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
4° aanhangwagens, voor zover zij met lichten moeten uitgerust zijn:
a) vooraan, twee witte lichten;
b) achteraan, de rode lichten;
De bepaling onder b) is ook van toepassing voor defecte voertuigen die gesleept worden.
De door rijwielen getrokken aanhangwagens moeten een rood licht voeren wanneer hun omvang het rood licht van het rijwiel onzichtbaar maakt;
5° gespannen, handkarren, niet-ingespannen trek-, last- of rijdieren en vee:
a) vooraan, een wit of geel licht;
b) achteraan, een rood licht.
Deze lichten mogen [1 door één enkel toestel worden uitgestraald]1, dat links geplaatst of gedragen wordt, behalve in de volgende gevallen:
a) indien het gespan een ander voertuig trekt;
b) indien een kudde bestaat uit zes of meer dieren.
§ 4. Wanneer het voertuig voorzien is van achtermistlichten, moeten deze lichten gebruikt worden bij mist, sneeuwval of felle neerslag die de zichtbaarheid verminderen tot minder dan ongeveer 100 m. Deze lichten mogen in geen andere omstandigheden gebruikt worden.
De voormistlichten mogen slechts gebruikt worden bij mist, sneeuwval of felle neerslag die de zichtbaarheid verminderen tot minder dan ongeveer 100 m. Zij mogen de dimlichten of de grootlichten vervangen, of gelijktijdig met deze lichten branden.
§ 5. Specifieke bepalingen:
1° het dimlicht en het rode achterlicht van de tweewielige bromfietsen [1 , de motorfietsen, en hun aanhangwagens]1 die op de openbare weg rijden, moeten bestendig gebruikt worden. Indien het voertuig voorzien is van dagrijlichten mogen die het dimlicht vervangen;
2° voertuigen die meer dan 2,55 m breed zijn gebruiken, buiten de lichten voorgeschreven in de bepalingen onder paragraaf 3, 3°, 4°, 5° en paragraaf 4, de omtreklichten. Deze lichten worden vooraan, achteraan, aan weerszijden en, in voorkomend geval, aan de uiterste zijdelingse uitstekken van het voertuig geplaatst. De lichten die vooraan zichtbaar zijn moeten wit zijn, die welke achteraan zichtbaar zijn, rood;
3° konvooien van legervoertuigen gebruiken, zowel tijdens de dag als de nacht, de dimlichten of de grootlichten indien het gebruik van deze laatste is toegestaan[1 ;]1
[1 4° voetgangers mogen gebruik maken van signalisatiemiddelen.]1
----------
(1)<KB 2026-06-30/09, art. 29, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-512cb4faacb685cb3fafc4a2 (context by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 45. Gebruik van de lichten bij het stilstaan of parkeren.
§ 1. Wanneer het voertuig is geparkeerd of stilstaat op de rijbaan tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden waarin het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 100 m, worden de hierna vermelde lichten gebruikt:
1° de stand- of de dimlichten voor de motorvoertuigen, met uitzondering van de tweewielige bromfietsen;
2° de parkeerlichten mogen gebruikt worden in plaats van de in 1° vermelde lichten indien het voertuig evenwijdig met de as van de rijbaan is geplaatst en er geen aanhangwagen aan gekoppeld is.
Alleen het parkeerlicht dat zich aan de kant van de aslijn van de rijbaan bevindt, mag gebruikt worden.
§ 2. de auto of aanhangwagen waarvan de verlichtings- of signalisatiemiddelen defect zijn moet overeenkomstig artikel 52, § 3, gesignaleerd worden.
§ 3. De andere dan de in paragraaf 1 bedoelde voertuigen en de andere weggebruikers die stilstaan of parkeren op de rijbaan moeten dezelfde lichten gebruiken als die voorgeschreven zijn wanneer zij de openbare weg volgen.
Wanneer die lichten, om technische redenen, niet kunnen gebruikt worden, moeten zij vervangen worden, aan de kant van de aslijn van de rijbaan, door een wit of geel licht vooraan en een rood licht achteraan.
§ 4. Bij mistig weer, sneeuwval of felle neerslag, mogen de voor- en achtermistlichten gebruikt worden.
§ 5. Het gebruik van de in dit artikel vermelde lichten tijdens het parkeren is niet verplicht binnen de bebouwde kom.
```

### road-code-1975 p-76921fa150d6ff9b677e8c76 (context by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 31. GEBRUIK VAN DE LICHTEN BIJ HET STILSTAAN OF PARKEREN.
31.1. Tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 meter, moet de aanwezigheid op de openbare weg van de hierna vermelde voertuigen, weggebruikers en dieren, op de volgende wijze gesignaleerd worden :
31.1.1. Motorvoertuigen, met uitzondering van de tweewielige bromfietsen, volgens de voorgeschreven uitrusting :
vooraan, door een of twee witte of gele standlichten;
achteraan, door een of twee rode lichten.
Evenwel : 1° bij mistig weer, sneeuwval of felle regen, mogen de dimlichten of voormistlichten gebruikt worden;
(2° bij mistig weer, sneeuwval of felle regen mogen ook de achtermistlichten gebruikt worden.) <KB 11-05-1982, art. 3>
3° binnen de bebouwde kommen mogen de standlichten en de rode achterlichten vervangen worden door een parkeerlicht, wanneer het voertuig evenwijdig met de aslijn van de rijbaan geplaatst is en er geen aanhangwagen aan gekoppeld is.
Alleen het parkeerlicht dat zich aan de kant van de aslijn van de rijbaan bevindt, mag gebruikt worden.
31.1.2. Voertuigen, weggebruikers en dieren, vermeld in artikel 30.3., met uitzondering van de rijwielen :
door dezelfde lichten als voorgeschreven wanneer zij de openbare weg volgen;
wanneer die lichten, om technische redenen, niet kunnen gebruikt worden :
vooraan, door een wit of geel licht;
achteraan, door een rood licht.
Die lichten worden aan de kant van de aslijn van de rijbaan aangebracht.
Onder de in 31.1.1.3° bepaalde voorwaarden mogen de niet aangekoppelde aanhangwagens eveneens gesignaleerd worden door een parkeerlicht.
31.2. Het gebruik van de in artikel 31.1. voorgeschreven lichten is alleen verplicht wanneer de openbare verlichting niet toelaat het voertuig van op ongeveer 100 meter duidelijk te zien.
```

### road-code-1975 p-e203cc77dc0cc85c61220747 (cited by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 32.GEBRUIK VAN SPECIALE LICHTEN.
32.1. Zoeklichten en tijdens het werk te gebruiken projectoren, mogen slechts branden wanneer het volstrekt noodzakelijk is.
Deze lichten, evenals de achteruitrijlichten, mogen in geen geval de andere bestuurders hinderen.
32.2. De oranjegele knipperlichten mogen slechts gebruikt worden gedurende de tijd dat de voertuigen werkelijk gebruikt worden voor de taken om dewelke zij hiermede mogen uitgerust zijn, overeenkomstig het technisch reglement van de auto's, of wanneer hun aanwezigheid op de openbare weg een hinder of gevaar voor het verkeer vormt.
De oranjegele knipperlichten van de takelwagens moeten op de plaats van het depanneren en gedurende het wegslepen gebruikt worden.
Buiten die omstandigheden mogen zij niet branden.
(De bestuurders van landbouwtractoren moeten één of twee oranjegele knipperlichten gebruiken die zodanig zijn geplaatst dat zij in alle richtingen zichtbaar zijn, tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 meter en, bestendig op openbare wegen met meer dan twee rijstroken.) <KB 1991-09-18/32, art. 14, 006; Inwerkingtreding : 01-01-1992>
[2 De oranje-gele knipperlichten van het openings- en sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alle-terreinwedstrijden, moeten tijdens de wielerwedstrijd gebruikt worden.]2
[1 32.3. In afwijking van artikel 32.2 moeten de takelvoertuigen en de voertuigen van de door het openbaar ministerie of door de federale of lokale politie opgeroepen personen of diensten, wanneer zij op de pechstrook rijden om zich naar de plaats van een incident op of langs de autosnelweg of autoweg te begeven, [3 of die op de reddingsstrook rijden,]3 één of twee oranjegele knipperlichten gebruiken.]1
----------
(1)<KB 2014-01-29/13, art. 11, 062; Inwerkingtreding : 01-03-2014>
(2)<KB 2019-09-16/02, art. 2, 084; Inwerkingtreding : 01-01-2020>
(3)<KB 2023-03-12/01, art. 9, 102; Inwerkingtreding : 01-04-2023>
```

### road-code-1975 p-5090a281831716f6e5039a0b (context by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 32bis. <KB 23-06-1978, art. 6> GELIJKTIJDIG GEBRUIK VAN AL DE RICHTINGSAANWIJZERS.
De inrichting die toelaat al de richtingsaanwijzers van een voertuig gelijktijdig te laten werken, mag slechts gebruikt worden in de gevallen voorzien in (artikelen 39bis.2. en 51) of om de andere weggebruikers te wijzen op een dreigend gevaar voor ongeval. <KB 1991-09-18/32, art. 15, 006; Inwerkingtreding : 01-09-1992>
```

### public-road-code-royal-decree-2024 p-fed31dc324732b7f374974d5 (context by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 45 - Gebruik van de lichten bij het stilstaan en parkeren.
Dit artikel (oude artikel 31) wordt ook helemaal geherstructureerd.
§ 1. Algemene regel voor de motorvoertuigen.
De oude regel voorzag in een afstand van ongeveer 200 meter. Deze afstand wordt teruggebracht naar 100 meter. Dit met het oog op uniformiteit met de regels die vervat waren in de oude artikelen 31.2 en 51.1, vijfde lid (die laatste wordt opgenomen in § 3).
§ 2. Het oude artikel 51.1 met betrekking tot het signaleren van voertuigen waarvan de verlichting defect is, wordt hier opgenomen.
§ 3. Voor de andere voertuigen en weggebruikers blijft de regel dat ze dezelfde lichten moeten gebruiken als deze die voorgeschreven zijn wanneer zij de openbare weg volgen.
§ 4. De voor- en achtermistlichten.
In de Franse tekst worden de woorden "ou de forte pluie" vervangen door de woorden "fortes précipitations".
§ 5. Er wordt expliciet voorzien dat binnen de bebouwde kom het gebruik van de lichten bij het parkeren niet verplicht is. Bij het stilstaan blijft de verplichting gelden omdat dit de zichtbaarheid (en dus de veiligheid) ten goede komt bij activiteiten als het laden en lossen van goederen of het in- en uitstappen van personen.
```

### public-road-code-royal-decree-2024 p-71ec8dbdae590bf47463643b (cited by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 46 - Gebruik van de oranjegele knipperlichten en zoeklichten.
Dit artikel neemt het oude artikel 32 over, dat geherstructureerd is.
Om veiligheidsredenen wordt de afstand van 200 meter teruggebracht tot 100 meter.
Er wordt nu gepreciseerd dat de oranje-gele knipperlichten van de takelwagens ook moeten gebruikt worden:
- wanneer ze gebruik maken van de pechstrook of de spitsstrook, om zich bij sterk vertraagd of stilstaand verkeer, naar de plaats van een incident langs of op de autosnelweg of autoweg te begeven;
- op de reddingstrook.
```

### public-road-code-royal-decree-2024 p-8a359b709e6006646a5f8f43 (context by lk-e8a2fdc7-2024-4c20-998b-eca8b65672f6)

```text
Art. 47 - Gelijktijdig gebruik van de richtingaanwijzers.
Dit artikel neemt het oude artikel 32bis over. In plaats van te verwijzen naar de gevallen waarin alle richtingaanwijzers mogen worden gebruikt (vroeger werd enkel verwezen naar de artikelnummers), wordt nu in dit artikel zelf een opsomming gegeven van die gevallen: schoolvervoer, ongeval, defect, gevaar voor een ongeval en in het bijzonder bij het naderen van een file (dit laatste met het oog op het vermijden van kop-staartaanrijdingen), filteren motorfietsers. Er wordt gesproken van "een gevaar voor een ongeval" en niet langer van een "dreigend gevaar voor ongeval".
De grote nieuwigheid is echter de toelating die wordt gegeven aan motorfietsers om gelijktijdig de richtingaanwijzers te gebruiken wanneer ze tussen de rijen rijden, overeenkomstig artikel 17, § 2, 6°. Immers, dit zorgt er voor dat ze hun zichtbaarheid kunnen verhogen en wordt in de praktijk door de meeste motorrijders reeds toegepast.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-d9ea9a782005994d20d4867a (context by lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Art. 32. Na het bekleden van de lasnaden en andere naakte elementen van de delen van de stalen leiding die bestemd zijn om te worden ingegraven of in een sleuf gelegd, wordt de kwaliteit van de isolatie van de bekleding nagegaan door een niet-destructief onderzoek, conform de bijzondere technische bepalingen.
Afdeling 4. - Controle en beproevingen vóór het in gebruik nemen
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-214bc29bacd39da90b1cfae4 (cited by lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Art. 33. § 1. In dit artikel wordt verstaan onder:
1° instrumentatiesystemen: de systemen of combinaties van uitrustingen voor de meting, de controle en de regeling;
2° dichtheidsproef: een specifieke procedure die toelaat na te gaan of de distributie-installatie voldoet aan de voorschriften inzake dichtheid;
3° mechanische weerstandsproef: een specifieke procedure die toelaat na te gaan of distributie-installatie voldoet aan de voorschriften inzake mechanische weerstand.
§ 2. Voor de ingebruikname wordt de distributie-installatie, met uitzondering van de gebouwen, de hulpsystemen en instrumentatiesystemen, onderworpen aan een mechanische weerstandsproef om de sterkte van de componenten en de verbindingen te testen en aan een dichtheidsproef.
De proeven, vermeld in het eerste lid, worden uitgevoerd door de distributie-installatie onder druk te zetten met lucht, water of een inert gas. Tijdens de duur van de proeven wordt het verloop van de druk of het lekdebiet opgevolgd.
De mechanische weerstands- en dichtheidsproef mogen tegelijk uitgevoerd worden in een gecombineerde proef.
De waarden voor de beproevingsdrukken en de minimale duurtijd van de proeven zijn afhankelijk van het type distributie-installatie en de drukklasse.
§ 3. Voor de ingebruikname volstaat een dichtheidsproef met het gedistribueerde aardgas op bedrijfsdruk voor de controle van leidingen met een lengte kleiner dan of gelijk aan:
1° 50 meter en met een maximale bedrijfsdruk niet hoger dan 5 bar;
2° 100 meter en met een maximale bedrijfsdruk niet hoger dan 100 mbar.
De dichtheidsproef, vermeld in het eerste lid, kan gebeuren door het afzepen van alle verbindingen.
§ 4. De proeven, vermeld in paragraaf 1, 2° en 3°, en de bijbehorende controles worden beschreven in de bijzondere technische bepalingen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-c09cc3e996c01b1ccd90210a (context by lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Art. 34. Op het ogenblik van ingebruikname wordt de dichtheid van de verbindingen tussen enerzijds de delen van de installatie die al mechanische weerstands- en dichtheidsproeven hebben ondergaan en anderzijds het bestaande aardgasdistributienet gecontroleerd door afzepen bij bedrijfsdruk.
Afdeling 5. - Ingebruikname van een distributie-installatie en het opnieuw in gebruik nemen
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-38fe775b0cd9732b29a3125f (context by lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Art. 77. Het koninklijk besluit van 28 juni 1971 betreffende de te nemen veiligheidsmaatregelen bij de oprichting en bij de exploitatie van installaties voor gasdistributie door middel van leidingen wordt opgeheven.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a3bff387588df5961ecfb7b0 (cited by lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Art. 78. Met behoud van de toepassing van artikel 3, derde lid, zijn de artikelen 14 tot en met 16, 18 en 27 tot en met 36 van toepassing op bestaande distributie-installaties die zijn ontworpen voor de inwerkingtreding van dit besluit maar waarvan de aanlegwerkzaamheden aanvatten of doorlopen na de inwerkingtreding.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-966b31c11fef46ab03b7c58d (context by lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Art. 79. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor de omgeving en de natuur, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-42ee725443127d536fc8cda7 (cited by lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Art. 3. Dit besluit is van toepassing op de volgende installaties:
1° nieuwe distributie-installaties;
2° uitbreidingen en volledige verplaatsingen over een lengte van meer dan 100 meter van bestaande distributie-installaties vanaf deze zijn ontworpen na de inwerkingtreding van dit besluit.
De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties. Bij het maken van deze afweging zal de distributienetbeheerder in de mate van het mogelijke de bepalingen van dit besluit toepassen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-d5d4db045e2f51231c3d332d (context by lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d)

```text
Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75, 1° tot en met 3°. Artikel 64 en 65 zijn van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de plannen en technische documenten. Artikel 66 is van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de vermelde gegevens.
```

### flemish-heritage-government-decree-2014 p-50ec3d7bdd948fc56bdb34e4 (cited by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-021d499dd05e11edb897b204 (cited by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Een premie voor archeologisch vooronderzoek met ingreep in de bodem kan worden toegekend voor archeologisch vooronderzoek met ingreep in de bodem bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
Om in aanmerking te komen voor een premie voor archeologisch vooronderzoek met ingreep in de bodem :
1° moet het archeologisch vooronderzoek met ingreep in de bodem uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de omschrijving in de toelating of de archeologienota waarvan akte is genomen;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-government-decree-2014 p-7eceecaddcf1ae61c5292ef5 (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3da58d345204887cdccd5510 (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 86. ( 01/01/2023 - ... )
Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (cited by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-government-decree-2014 p-cb052cbe03d786e48850146d (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Een premie voor buitensporige opgravingskosten kan worden toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet.
Om in aanmerking te komen voor een premie voor buitensporige opgravingskosten:
1° moet de archeologische opgraving uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 95. ( 01/01/2023 - ... )
```

### flemish-heritage-government-decree-2014 p-35603d55157c07652413cd83 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-bbfab584d3e0c34ec645c751 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° de aanmerkelijke reliëfwijziging van de bodem;
2° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b7723abab06467df0af05d09 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De volgende handelingen aan of in beschermde archeologische sites kunnen niet worden aangevat zonder de toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° graafwerken in functie van het bouwen, verbouwen of heropbouwen van constructies;
2° het plaatsen van ondergrondse leidingen;
3° het aanleggen of wijzigen van wegen en paden;
4° het aanplanten, vellen, rooien en ontstronken van bomen;
5° het plaggen en het afvoeren van de plaggen;
6° het scheuren van grasland;
7° het eerste diepploegen van akkerland.
```

### flemish-heritage-government-decree-2014 p-365b2b3df60c98bd525e365a (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermde orgels, beiaarden, klokken, klokkenspelen en uurwerken zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° gerestaureerde, bespeelbare orgels regelmatig te bespelen;
2° gerestaureerde, bespeelbare beiaarden regelmatig te bespelen;
3° gerestaureerde klokken en klokkenspelen regelmatig in werking te stellen volgens de regels van de kunst;
4° gerestaureerde uurwerken regelmatig in werking stellen volgens de regels van de kunst.
```

### flemish-heritage-government-decree-2014 p-25031aee02581756effd238e (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De nota, opgemaakt overeenkomstig artikel 5.4.16 van het Onroerenderfgoeddecreet van 12 juli 2013, bevat, naast de gegevens, vermeld in het voormelde artikel, de volgende bijkomende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° een gegeorefereerd plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de doelstellingen en de te beantwoorden onderzoeksvragen van het archeologisch vooronderzoek;
7° de uitvoeringswijze van het archeologisch vooronderzoek;
8° de naam van de andere personen dan de erkende archeoloog die bij het archeologisch vooronderzoek betrokken zijn;
9° de resultaten van het archeologisch vooronderzoek, overeenkomstig de bepalingen daarover in de code van goede praktijk;
10° de volgende gegevens van de zakelijkrechthouder en de gebruiker van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek:
a) de naam;
b) het adres of de maatschappelijke zetel;
11° de bewaarplaats van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek;
12° plannen, kaarten, tekeningen, foto's, lijsten, formulieren en ander illustratief materiaal, noodzakelijk voor een goed begrip van de archeologienota.
```

### flemish-heritage-government-decree-2014 p-49750c41df18e486690dea3e (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort.
Als een toelating vereist is voor de uitvoering van handelingen aan of in beschermde goederen die niet uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 of artikel 8.1.3 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort, is een motivering die voortbouwt op het goedgekeurde beheersplan verplicht.
```

### flemish-heritage-government-decree-2014 p-7286bd402b1b79438f205a89 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
...
```

### flemish-heritage-government-decree-2014 p-1630428b25bdd5e30024f680 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
...
```

### flemish-heritage-government-decree-2014 p-fd3df827c718ed3bbcfbb248 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;
3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;
3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
```

### flemish-heritage-government-decree-2014 p-80c3fbcd1070b220773e85f6 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Toezichthouders sturen een afschrift van hun processen-verbaal en verslagen van vaststelling naar het agentschap en de gemeente op het grondgebied waarvan de vaststellingen betrekking hebben.
Toezichthouders sturen een afschrift van de waarschuwing, vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, naar het agentschap en de bevoegde herstelinstanties.
```

### flemish-heritage-government-decree-2014 p-a00944a7b917bb42dc35ae62 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De minister kan richtlijnen vaststellen voor de uitvoering van het onderhoud en het gebruik van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-108654efafecca40f6170072 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-7b4cc0b156fd1fcdc9231c0c (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermd werkend industrieel erfgoed zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° de nodige maatregelen te nemen om de werking als werktuig te verzekeren;
2° de windvang voor windmolens en de watertoevoer van watermolens te vrijwaren;
3° het regelmatig in werking te stellen volgens de regels van de kunst. Met de werking wordt bedoeld het functioneren van het totale productieproces waar dat mogelijk is.
In het eerste lid wordt verstaan onder als monument beschermd werkend industrieel erfgoed: een beschermd monument waar een (semi-)industriële activiteit of een productieproces wordt uitgevoerd, of actieve machines of toestellen die mee beschermd zijn met een monument, een stads- of dorpsgezicht of een cultuurhistorisch landschap.
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-100455ed9a8bc7a3a0d9da3e (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
§ 3. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of voor een wijziging van de vegetatie vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als voor handelingen aan of in beschermde goederen een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu vereist is, wint de overheid die de vergunning, toelating, machtiging, ontheffing of afwijking verleent in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
Het advies van het agentschap, vermeld in het eerste en tweede lid, toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit en in voorkomend geval aan de beheersdoelstellingen, opgenomen in het goedgekeurde beheersplan van het betrokken onroerend erfgoed.
Het advies van het agentschap, vermeld in het eerste en tweede lid, heeft de volgende rechtsgevolgen :
1° als uit het advies blijkt dat het aangevraagde strijdig is met direct werkende normen binnen het beleidsveld onroerend erfgoed of als dergelijke strijdigheid manifest reeds uit het aanvraagdossier blijkt, wordt de vergunning, toelating, machtiging, ontheffing of afwijking geweigerd of worden in de aan de vergunning, toelating, machtiging, ontheffing of afwijking verbonden voorwaarden waarborgen opgenomen met betrekking tot de naleving van de regelgeving betreffende het onroerend erfgoed. Onder « direct werkende normen » wordt verstaan : supranationale, wetskrachtige, reglementaire of beschikkende bepalingen die op zichzelf volstaan om toepasbaar te zijn, zonder dat verdere reglementering met het oog op precisering of vervollediging noodzakelijk is;
2° als uit het advies blijkt dat het aangevraagde onwenselijk is in het licht van doelstellingen of zorgplichten die gehanteerd worden binnen het beleidsveld onroerend erfgoed kan de vergunning, toelating, machtiging, ontheffing of afwijking worden geweigerd. Onder « doelstellingen of zorgplichten » wordt verstaan : internationaalrechtelijke, Europeesrechtelijke, wetskrachtige, reglementaire of beschikkende bepalingen die de overheid bij de uitvoering of de interpretatie van de regelgeving of het voeren van een beleid verplichten tot de inachtneming van een bepaalde doelstelling of van bepaalde voorzorgen, zonder dat deze op zichzelf beschouwd voldoende juridisch duidelijk zijn om onmiddellijk te kunnen worden uitgevoerd.
```

### flemish-heritage-decree-2013 p-491309badacaa5cd956c6351 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
§ 4. ...
```

### vcro-codex p-85b3e345bf238361ef3939b3 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Het gemeentelijk ruimtelijk uitvoeringsplan treedt in werking veertien dagen na de bekendmaking van de gemeenteraadsbeslissing houdende definitieve vaststelling van het plan bij uittreksel in het Belgisch Staatsblad.
Het college van burgemeester en schepenen stuurt een afschrift van het gemeentelijk ruimtelijk uitvoeringsplan en van het vaststellingsbesluit naar het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed, voor zover in het gemeentelijk ruimtelijk uitvoeringsplan een erfgoedlandschap afgebakend of gewijzigd wordt.
Het gemeentelijk ruimtelijk uitvoeringsplan, het advies van de gemeentelijke commissie voor ruimtelijke ordening en het vaststellingsbesluit kunnen worden ingezien in de gemeente.
```

### vcro-codex p-1c01df35d7561232e5f5922f (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Niemand mag zonder voorafgaande omgevingsvergunning voor stedenbouwkundige handelingen :
1° de hiernavolgende bouwwerken verrichten, met uitzondering van onderhoudswerken :
a) het optrekken of plaatsen van een constructie,
b) het functioneel samenbrengen van materialen waardoor een constructie ontstaat,
c) het afbreken, herbouwen, verbouwen en uitbreiden van een constructie;
2° met bomen begroeide oppervlakten, vermeld in artikel 3, § 1 en § 2, van het bosdecreet van 13 juni 1990 ontbossen, zoals vermeld in artikel 4, 15°, van dat decreet;
3° bomen die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter hebben, en geen deel uitmaken van de oppervlakten, vermeld in 2°, vellen;
4° het reliëf van de bodem aanmerkelijk wijzigen, onder meer door de bodem aan te vullen, op te hogen, uit te graven of uit te diepen waarbij de aard of de functie van het terrein wijzigt;
5° een grond gewoonlijk gebruiken, aanleggen of inrichten voor :
a) het opslaan van gebruikte of afgedankte voertuigen, of van allerlei materialen, materieel of afval,
b) het parkeren van voertuigen, wagens of aanhangwagens,
c) het plaatsen van één of meer verplaatsbare constructies die voor bewoning kunnen worden gebruikt, in het bijzonder woonwagens, kampeerwagens, afgedankte voertuigen en tenten, met uitzondering van het kamperen op een toeristisch logies dat voldoet aan de voorwaarden, vermeld in artikel 4 van het decreet van 5 februari 2016 betreffende het toeristische logies;
6° de hoofdfunctie van een bebouwd onroerend goed geheel of gedeeltelijk wijzigen, indien de Vlaamse Regering deze functiewijziging als vergunningsplichtig heeft aangemerkt;
7° een woning opsplitsen of in een gebouw het aantal woongelegenheden die hoofdzakelijk bestemd zijn voor de huisvesting van een gezin of een alleenstaande wijzigen, ongeacht of het gaat om een eengezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer;
8° recreatieve terreinen aanleggen of wijzigen, onder meer een golfterrein, een voetbalterrein, een tennisveld of een zwembad;
9° een publiciteitsinrichting plaatsen of aanbrengen.
```

### vcro-codex p-1d0d9e545ce74e2c715e97e1 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De uitvoering van stedenbouwkundige handelingen wordt beschouwd als beantwoordend aan de verleende vergunning als er geen grotere afwijkingen in maatvoering zijn dan deze die inherent verbonden zijn aan het bouwproces. Deze technische tolerantiemarge wordt het metsershaar genoemd. De toepassing van het metsershaar kan geen afbreuk doen aan burgerlijke rechten.
```

### flemish-heritage-decree-2013 p-7c8de4ad7035a67cca9dbff9 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De zakelijkrechthouders en gebruikers van een beschermd goed behouden het in goede staat door de nodige instandhoudings-, beveiligings-, beheers-, herstellings- en onderhoudswerken.
```

### flemish-heritage-decree-2013 p-649ffaad829a831d3891eec7 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De Vlaamse Regering stelt de algemene voorschriften voor instandhouding en onderhoud vast. Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit.
```

### flemish-heritage-decree-2013 p-c38b2194f8ce1e183fd7d163 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten.
```

