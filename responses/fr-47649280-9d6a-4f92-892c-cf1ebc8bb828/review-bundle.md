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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 3d160566c4c3407e3b12db3596947ba60d385f72"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 3d160566c4c3407e3b12db3596947ba60d385f72"
 }
]
```

## lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7

- inputSha256: `aa5fe2cb040b947f6ce0e814828001cd4247c3497167c11f6ef51bf0a7885106`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-e0ca02d71bce4ed61f081b84 (context), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (cited), brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7","kind":"obligation","title":"Brussels Code of the public road art. 19 (from 1 June 2027): the exceptional transport authorisation states the measures to prevent damage to the public road, its appurtenances and structures and adjoining property; a deposit may be required before it is issued, and by using it the user undertakes to pay the damage and costs the transport may cause","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-0aee095ebe4a522e8c562983","quote":"De vergunning vermeldt de maatregelen die moeten genomen worden en om alle beschadiging van de openbare weg, van de aanhorigheden en kunstwerken ervan en van de aanpalende eigendommen te voorkomen."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-0aee095ebe4a522e8c562983","quote":"De minister van Openbare Werken of zijn gemachtigde kan, vooraleer een vergunning af te leveren, het storten van een borgsom vereisen. Door van een vergunning gebruik te maken verbindt de gebruiker zich ertoe de schade en de kosten te betalen die uit het vervoer kunnen voortvloeien."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"User of an exceptional transport authorisation in Brussels (for example transport of oversize construction machinery or elements).","evidenceIds":["e2"]},"action":{"text":"Take the measures stated in the authorisation to prevent damage, and pay any damage and costs resulting from the transport.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A deposit may be required by the minister of public works or delegate before issuing the authorisation.","evidenceIds":["e2"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","The conditions under which exceptional transport needs an authorisation, and the procedure, are in other texts not read here. Art. 4 § 5 requires exemptions and authorisations to be handed over on request of a competent person (passage p-45d0567dfd7e6e1b8bf8fed3).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e3"],"note":"Future rule, not yet in force: art. 26 of the Brussels Government decree of 29 August 2024 (Brussels Code of the public road) lets art. 19 start on 1 June 2027. The marker at art. 26 shows that art. 11 of the decree of 18 June 2026 changed the date. A further postponement after 29 June 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9

- inputSha256: `c0b55cc255d6181a053f60e4674c97d62b4f8b9e20402b90dfc0c6086c86655c`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-b2ce302adbbd2f976e6f4d26 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-e1483b934767d3b19ea2a7a5 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a8a008e66fd5a1d3ccb91c78 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9","kind":"prohibition","title":"Flemish traffic regulation art. 17 (from 1 June 2027): on the public road it is prohibited to leave motor vehicles that can no longer be driven, and trailers, parked for more than 24 consecutive hours; to leave cars, combinations and trailers with a maximum authorised mass above 7.5 tonnes parked within built-up areas for more than eight consecutive hours except where sign E9 (with or without a sub-sign) is placed; and to leave advertising vehicles parked for more than three consecutive hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"Art. 17. Het is verboden om op de openbare weg:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"motorvoertuigen die niet meer kunnen rijden en aanhangwagens langer dan vierentwintig uur na elkaar te laten parkeren;"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"binnen de bebouwde kommen auto's, slepen en aanhangwagens met een maximale toegelaten massa van meer dan 7,5 ton langer dan acht uur na elkaar te laten parkeren, behalve op de plaatsen waar het verkeersbord E9 of het verkeersbord E9 met onderbord is aangebracht;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"reclamevoertuigen langer dan drie uur na elkaar te laten parkeren."},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e6","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"Whoever parks vehicles or trailers on the public road in Flanders, for example a company's site trailers, heavy trucks or signed vans.","evidenceIds":["e1"]},"action":{"text":"Does not leave the listed vehicles parked on the public road beyond the stated consecutive durations.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"The eight-hour limit for vehicles above 7.5 tonnes in built-up areas does not apply where sign E9 (with or without sub-sign) is placed.","evidenceIds":["e3"]}],"quantities":[{"text":"Trailers and vehicles that can no longer drive: 24 consecutive hours; vehicles and combinations above 7.5 t maximum authorised mass in built-up areas: eight hours; advertising vehicles: three hours.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Whether a van with company lettering is a 'reclamevoertuig' (advertising vehicle) depends on the definition in the royal decree of 3 June 2024, not read. A municipal occupation permit for a trailer or container on the road is governed by other rules, not read.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e5","e6"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 lets art. 17 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. A further postponement after 10 July 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-7faacbf9-6c11-48bb-bd1b-800657e38c73

- inputSha256: `7752fdac1e4645135f4e35c26cd85b8b996bf2b9140e3cd849cbca8eabd1faf0`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-43a4cc8debde5071700aefd4 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-92c9ad906efad00ad0dd33cf (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-d0cdfd9a164ab489ccbd2360 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7faacbf9-6c11-48bb-bd1b-800657e38c73","kind":"threshold","title":"Flemish traffic regulation art. 44 (from 1 June 2027): on bridges, drivers of vehicles and combinations with a maximum authorised mass above 7.5 tonnes keep a distance of at least 15 metres between each other","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-92c9ad906efad00ad0dd33cf","quote":"Art. 44. Op bruggen houdt de bestuurders van voertuigen en slepen met een maximale toegelaten massa van meer dan 7,5 ton, onderling een afstand van ten minste 15 meter."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e3","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"Drivers of vehicles and combinations with a maximum authorised mass above 7.5 tonnes (for example trucks travelling in convoy to a site).","evidenceIds":["e1"]},"action":{"text":"Keep at least 15 metres between each other on bridges.","evidenceIds":["e1"]},"quantities":[{"text":"Above 7.5 t maximum authorised mass; at least 15 m apart.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e2","e3"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 lets art. 44 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. A further postponement after 10 July 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9bed14c9-598c-49b5-8af1-fb73b030dc49

- inputSha256: `a7f5be9d2c275fd48842777db54a82d414b54a9b2140a7ec9f2ee71a4c130e7b`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-470e57b5780cfbd7ba7b882c (context), arei-amendment-royal-decree-2026-07-20/p-4dca679c7803382e7a285ffb (cited), arei-amendment-royal-decree-2026-07-20/p-bb300560ccaee39c4be39b42 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20/p-bfaeccb55f4277291b4fa4c8 (context), arei-amendment-royal-decree-2026-07-20/p-b0944917b2c6e77705a46f36 (cited), arei-amendment-royal-decree-2026-07-20/p-b7b96ab846f77480066c904d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bed14c9-598c-49b5-8af1-fb73b030dc49","kind":"exception","title":"AREI Book 3 temporary high-voltage overhead line supports exempt from foundation wording","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-4dca679c7803382e7a285ffb","quote":"Steunen van hoogspanningsluchtlijnen worden bevestigd op of in funderingen met uitzondering van steunen van tijdelijke hoogspanningsluchtlijnen."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Publicatie: 10 augustus 2026"}],"actor":{"text":"Supports of high-voltage overhead lines.","evidenceIds":["e1"]},"action":{"text":"The amended subsection 7.1.6.3(b.2) requires fixing supports on or in foundations, except temporary high-voltage overhead line supports.","evidenceIds":["e1"]},"exceptions":[{"text":"Temporary high-voltage overhead line supports are excluded from this specific foundation requirement.","evidenceIds":["e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","The exception does not remove other stability or safety duties; read the consolidated subsection and article 4.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e2","e3"],"note":"Art. 36 of the royal decree of 20 July 2026: in force on the first day of the second month after the month of publication. Published on 10 August 2026, so 1 October 2026; the day is calculated from these two passages. The Justel header gives 10 August 2026 as the start, which does not match art. 36. The decree has no transitional rule for existing supports in this point; the older wording required supports to be placed in foundations, without this exception."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7

- inputSha256: `676e40338370fc16afca01eaefe13bbea06860d8df095a3c1f0b517351b39096`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20/p-bfaeccb55f4277291b4fa4c8 (context), arei-amendment-royal-decree-2026-07-20/p-b0944917b2c6e77705a46f36 (cited), arei-amendment-royal-decree-2026-07-20/p-b7b96ab846f77480066c904d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7","kind":"amendment","title":"AREI Book 3 mechanical stability rules distinguish overhead line categories","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Publicatie: 10 augustus 2026"}],"actor":{"text":"Supports of low-voltage and high-voltage overhead lines.","evidenceIds":["e1"]},"action":{"text":"Article 17 limits points d.1–d.10 to low-voltage lines and first-category high-voltage lines; new and modified second-category supports follow good workmanship rules for mechanical stability.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"For existing second-category supports, the text permits the good-workmanship rules applicable at installation for mechanical stability.","evidenceIds":["e3"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","Determine line category, installation date and whether a support is new, modified or existing before interpreting applicability; do not treat this as engineering design approval.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e4","e5"],"note":"Art. 36 of the royal decree of 20 July 2026: in force on the first day of the second month after the month of publication. Published on 10 August 2026, so 1 October 2026; the day is calculated from these two passages. The Justel header gives 10 August 2026 as the start, which does not match art. 36. Art. 17 itself deals with existing supports of the second category; for the other supports the decree has no transitional rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a

- inputSha256: `dfd847c805f7ce79a02885d17c211bd780efd5a3d99ccc26b3802135f5aa788f`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-08-13/p-b4fc47ef91d8b5e0c570b88d (context), arei-amendment-royal-decree-2026-08-13/p-d2b30ff0e4fbbcd29a229386 (cited), arei-amendment-royal-decree-2026-08-13/p-5a910d2167b313c5fa98e82c (context), arei-amendment-royal-decree-2026-08-13/p-c49fcad3a97b0a874d6ae8d0 (context), arei-amendment-royal-decree-2026-08-13/p-e315ac85b017b0c494d68963 (cited), arei-amendment-royal-decree-2026-08-13/p-28bab5adf41643ae1f7f5ab2 (context), arei-amendment-royal-decree-2026-08-13/p-3501155fd83e314914ec267d (context), arei-amendment-royal-decree-2026-08-13/p-956619f0d723404d1dfd1ed6 (cited), arei-amendment-royal-decree-2026-08-13/p-8dee6a3e4ce57861467d5333 (context), arei-amendment-royal-decree-2026-08-13/p-6ab3e8689f5f84e8589f956d (context), arei-amendment-royal-decree-2026-08-13/p-ec8cfdaad3e8b248e36aab7f (cited), arei-amendment-royal-decree-2026-08-13/p-7447f0caf412680f47e28602 (context), electrical-installations-book-1-v07-2026/p-7d0d620c482a48e4f0abc93d (context), electrical-installations-book-1-v07-2026/p-efd2d1defdc2953e0afb74af (cited), electrical-installations-book-1-v07-2026/p-efa3c9d92769a11b2301c800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a","kind":"amendment","title":"AREI amendment removes specified domestic residual-current device sealing provisions","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-d2b30ff0e4fbbcd29a229386","quote":"wordt de derde alinea opgeheven."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-e315ac85b017b0c494d68963","quote":"De artikelen 1 tot en met 3 heffen de voorschriften op inzake het verplicht verzegelen van differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-956619f0d723404d1dfd1ed6","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-ec8cfdaad3e8b248e36aab7f","quote":"Publicatie: 15 september 2026"},{"id":"e5","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-efd2d1defdc2953e0afb74af","quote":"07 Koninklijk besluit van 13/08/2026\nRef. : C- 2026/006432\n15/09/2026 (Van toepassing vanaf 01/11/2026)"}],"actor":{"text":"Regulatory amendment of Book 1, concerning domestic electrical installations.","evidenceIds":["e1","e2"]},"action":{"text":"Repeals the third paragraph of subsection 4.2.4.3(b); the report explains that articles 1–3 remove specified mandatory sealing requirements for residual-current protective devices at the start of domestic electrical installations.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Domestic installations and the specific sealing provisions amended by this decree.","evidenceIds":["e2"]}],"timing":[{"text":"First day of the second month after publication; archived publication date 15 September 2026 implies 1 November 2026.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-1238360db2061f1fd71666f843056d6e; archived Royal Decree of 13 August 2026, NUMAC 2026006432. Article 4 and archived publication metadata indicate 1 November 2026; verify authentic publication, later changes, transition and current consolidated Book 1 before operational use.","The Report to the King is interpretive context, not independently binding wording. No executable rule. Empty collections do not imply absence.","Read the complete prior and amended subsections 4.2.4.3, 6.4.6.4 and 6.5.7.2. Removal of sealing requirements does not remove other electrical protections or authorize unsafe work."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e3","e4","e5"],"note":"Art. 4 of the royal decree of 13 August 2026: in force on the first day of the second month after the month of publication. Published on 15 September 2026, so 1 November 2026. The version list of Book 1 (version 07) gives the same day. The decree has no transitional rule; it does not say what happens to seals placed before that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e5a094e3-91fe-4a62-93a4-846724783c13

- inputSha256: `720248389f451055a84a71a889fccad40692eeba9a07306cae4cbc6c095384a2`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-ac17452fcd30e8060910dc69 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-408546f03c1f8cc302c87c54 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-bf9c4c7d1ef43d4e9de7ff64 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5a094e3-91fe-4a62-93a4-846724783c13","kind":"obligation","title":"Flemish traffic regulation art. 29 (from 1 June 2027): vehicles carrying dangerous goods under the ADR that must display an orange plate, other than nuclear substances, explosives or animal substances dangerous to the population, use the motorway except in case of necessity","jurisdiction":"BE-VLG","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-408546f03c1f8cc302c87c54","quote":"Art. 29. Voertuigen die gevaarlijke goederen, met uitsluiting van nucleaire stoffen, explosieven of dierlijke stoffen die een gevaar vormen voor de bevolking, vervoeren als vermeld in het Europees Verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg (A.D.R.) en de bijlagen ervan"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-408546f03c1f8cc302c87c54","quote":"en die krachtens dat Verdrag of krachtens verordeningsbepalingen van intern recht voorzien moeten zijn van een oranje bord, volgen, behalve in geval van noodzaak, de autosnelweg."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e4","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"Drivers of vehicles that must display an orange plate under the ADR or Belgian rules (for example when carrying fuel or gas above the ADR exemption thresholds).","evidenceIds":["e1","e2"]},"action":{"text":"Follow the motorway, except in case of necessity.","evidenceIds":["e2"]},"conditions":[{"text":"The vehicle carries ADR dangerous goods and must display an orange plate.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Nuclear substances, explosives and animal substances dangerous to the population are excluded from this article.","evidenceIds":["e1"]},{"text":"Necessity allows leaving the motorway.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Whether a contractor's load (fuel can, gas bottles) needs an orange plate is decided by the ADR exemptions (for example small quantities), not examined here. 'Necessity' is not defined; reaching a site off the motorway presumably qualifies, but that is an assumption.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e3","e4"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 lets art. 29 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. A further postponement after 10 July 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-code-2024 p-e0ca02d71bce4ed61f081b84 (context by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7)

```text
Art. 18. § 1. Als de voertuigen niet verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door een vierkantig bord dat zo aan het grootste uitstekende gedeelte van de lading bevestigd wordt dat het zich bestendig in een verticaal vlak loodrecht op het langsvlak door het midden van het voertuig bevindt. Dit bord heeft een zijde van 0,50 meter en is in afwisselende rode en witte strepen van ongeveer 75 mm breed geschilderd. Een diagonaallijn van het vierkant is rood. De rode strepen moeten voorzien zijn van retro-reflecterende producten.
§ 2. Als de voertuigen verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door het hierboven beschreven bord, aangevuld met een naar achteren gericht rood licht, en een oranje reflector aan elke zijkant.
Het hoogste punt van het lichtdoorlatende of weerkaatsend gedeelte van de voor het signaleren van het achtereinde van een lading gebezigde middelen mag zich op niet meer dan 1,60 meter boven de grond bevinden.
Het laagste punt ervan mag zich op niet minder dan 0,40 meter boven de grond bevinden.
Bovendien :
1° bij een voertuig dat krachtens het technisch reglement van de auto's zijreflectoren moet voeren, moeten één of meerdere supplementaire oranje zijreflectoren op de lading aangebracht worden wanneer de afstand tussen de buitenrand van de reflector die het grootste uitstekende gedeelte van de lading signaleert, en de buitenrand van de achterste reflector van het voertuig, groter is dan 3 meter en in geen geval mag de afstand tussen de buitenranden van twee opeenvolgende reflectoren groter zijn dan 3 meter.
2° bij een voertuig dat krachtens het technisch reglement van de auto's geen zijreflectoren moet voeren, mogen één of meer oranje zijreflectoren op de lading aangebracht worden ;
3° wanneer het voertuig verlicht moet zijn, moeten de ladingen die zodanig buiten de zijkant van het voertuig komen dat hun uiterste zijkant zich op meer dan 0,40 meter van de buitenrand van het lichtdoorlatende gedeelte van het standlicht bevindt, door omtreklichten en reflectoren gesignaleerd worden.
De lichten en reflectoren die aan de voorzijde zichtbaar zijn moeten wit zijn, deze die aan de achterzijde zichtbaar zijn, moeten rood zijn.
Het lichtdoorlatende of het lichtweerkaatsende gedeelte van deze lichten of reflectoren bevindt zich op minder dan 0,40 meter van het uitstekende gedeelte.
Afdeling 2. - Uitzonderlijk vervoer
```

### brussels-public-road-code-2024 p-0aee095ebe4a522e8c562983 (cited by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7)

```text
Art. 19. § 1. De vergunning vermeldt de maatregelen die moeten genomen worden en om alle beschadiging van de openbare weg, van de aanhorigheden en kunstwerken ervan en van de aanpalende eigendommen te voorkomen.
§ 2. De minister van Openbare Werken of zijn gemachtigde kan, vooraleer een vergunning af te leveren, het storten van een borgsom vereisen. Door van een vergunning gebruik te maken verbindt de gebruiker zich ertoe de schade en de kosten te betalen die uit het vervoer kunnen voortvloeien.
Afdeling 3. - Allerhande bepalingen
```

### brussels-public-road-code-2024 p-13e7549d444d60ec1ff7f202 (context by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7)

```text
Art. 20.§ 1 Bij overtreding van de bepalingen van de artikelen 16,17 en 18 van dit besluit, moet de bestuurder zijn voertuig afladen, uitspannen of bergen in de dichtstbijgelegen plaats, zo niet zal het voertuig opgehouden worden.
Dit is ook het geval bij overtreding van de bepalingen van het technisch reglement van de auto's betreffende [1 de maximale toegelaten massa of de massa"]1 in beladen toestand van de voertuigen.
§ 2 De artikelen 7, 11, [1 12 en 17]1van dit besluit gelden niet voor de voertuigen van de administratie die dienen voor het toezicht, de controle en het onderhoud van het wegennet, als zij onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
[1 § 3. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren.
Artikelen 16 tot en met 18 zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Artikelen 7 en 8 zijn niet van toepassing op de de bevoegde personen bedoeld in artikel 3, § 1, 2°, bij de uitoefening van hun opdracht, wanneer de aard van die opdracht dit rechtvaardigt en zij zich verplaatsen met een prioritair voertuig dat gebruikmaakt van blauwe lichten.]1
----------
(1)<BESL 2026-06-18/06, art. 8, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (context by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b2ce302adbbd2f976e6f4d26 (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9)

```text
Art. 16. § 1. De regels, vermeld in artikel 15, gelden niet als er een bijzondere parkeerregeling is voor personen met een gemeentelijke parkeerkaart.
In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, vervangt een gemeentelijke parkeerkaart de parkeerschijf als het gebruik van een parkeerschijf verplicht is.
§ 2. De regels, vermeld in artikel 15, gelden niet voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht.
In het geval, vermeld in het eerste lid, wordt de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, vervangt een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document de parkeerschijf als het gebruik daarvan verplicht is.
In het geval, vermeld in het eerste lid, kan een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt.
§ 3. De regels, vermeld in artikel 15, gelden niet voor voertuigen die geparkeerd staan voor de inrit van eigendommen, als het kenteken van het voertuig leesbaar op de inrit is aangebracht.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-e1483b934767d3b19ea2a7a5 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9)

```text
Art. 17. Het is verboden om op de openbare weg:
1° motorvoertuigen die niet meer kunnen rijden en aanhangwagens langer dan vierentwintig uur na elkaar te laten parkeren;
2° binnen de bebouwde kommen auto's, slepen en aanhangwagens met een maximale toegelaten massa van meer dan 7,5 ton langer dan acht uur na elkaar te laten parkeren, behalve op de plaatsen waar het verkeersbord E9 of het verkeersbord E9 met onderbord is aangebracht;
3° reclamevoertuigen langer dan drie uur na elkaar te laten parkeren.
Onderafdeling 2. - Betalend parkeren
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a8a008e66fd5a1d3ccb91c78 (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9)

```text
Art. 18. Het betalend parkeren geldt alleen:
1° op de plaatsen waar een parkeermeter of parkeerautomaat is aangebracht;
2° op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van het betalend parkeren (M23);
3° binnen een zone afgebakend door borden E9 met zonale geldigheid, die zijn aangevuld met het symbool van het betalend parkeren (M23).
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-7faacbf9-6c11-48bb-bd1b-800657e38c73, lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-7faacbf9-6c11-48bb-bd1b-800657e38c73, lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-7faacbf9-6c11-48bb-bd1b-800657e38c73, lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-7faacbf9-6c11-48bb-bd1b-800657e38c73, lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-7faacbf9-6c11-48bb-bd1b-800657e38c73, lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-7faacbf9-6c11-48bb-bd1b-800657e38c73, lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-43a4cc8debde5071700aefd4 (context by lk-7faacbf9-6c11-48bb-bd1b-800657e38c73)

```text
Art. 43. Een voertuig heeft geen pantsering of enige andere inrichting, versiersel of beschadiging waardoor de openbare weg kan worden beschadigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-92c9ad906efad00ad0dd33cf (cited by lk-7faacbf9-6c11-48bb-bd1b-800657e38c73)

```text
Art. 44. Op bruggen houdt de bestuurders van voertuigen en slepen met een maximale toegelaten massa van meer dan 7,5 ton, onderling een afstand van ten minste 15 meter.
HOOFDSTUK 6. - Bijzondere regels voor specifieke weggebruikers
Afdeling 1. - Uitzonderlijk vervoer
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-d0cdfd9a164ab489ccbd2360 (context by lk-7faacbf9-6c11-48bb-bd1b-800657e38c73)

```text
Art. 45. Buiten de autosnelwegen halen bestuurders van langere en zwaardere slepen voertuigen die meer dan 50 km/u rijden, niet in.
```

### arei-amendment-royal-decree-2026-07-20 p-470e57b5780cfbd7ba7b882c (context by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49)

```text
Art. 13. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt a.1., tweede alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten beschermd zijn" vervangen door de woorden "zijn beschermd" en worden de woorden "moet verzekerd zijn" vervangen door de woorden "is verzekerd".
```

### arei-amendment-royal-decree-2026-07-20 p-4dca679c7803382e7a285ffb (cited by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49)

```text
Art. 14. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt b.2., van hetzelfde besluit, wordt de eerste alinea vervangen als volgt:
"Steunen van hoogspanningsluchtlijnen worden bevestigd op of in funderingen met uitzondering van steunen van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-bb300560ccaee39c4be39b42 (context by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49)

```text
Art. 15. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt c.1., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "De tuikabels moeten geaard zijn" vervangen door de woorden "De tuikabels zijn geaard".
```

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49, lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49, lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49, lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20 p-bfaeccb55f4277291b4fa4c8 (context by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49, lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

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
Dossiernummer : 2026072009
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-07-20 p-b0944917b2c6e77705a46f36 (cited by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49, lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Titel
2026005788
20 JULI 2026. - Koninklijk besluit tot wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 10 augustus 2026
Nummer: 2026005788
bladzijde: 42221
Dossiernummer: 2026-07-20/09
Inwerkingtreding : 10 augustus 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-07-20 p-b7b96ab846f77480066c904d (context by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49, lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Inhoudstafel
```

### arei-amendment-royal-decree-2026-07-20 p-c6150b9715ee7f61d4ea7bac (context by lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 16. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt c.3. aangevuld met een derde streepje, luidende:
"- bij gebruik van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-023941382c71827971e97f83 (cited by lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 17. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, worden vóór het punt d.1. drie alinea's ingevoegd, luidende:
"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie.
De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit.
In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit.".
```

### arei-amendment-royal-decree-2026-07-20 p-43a419b99cb925f7dee013ed (context by lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 18. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten berekend worden" vervangen door de woorden "worden berekend".
```

### arei-amendment-royal-decree-2026-08-13 p-b4fc47ef91d8b5e0c570b88d (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Tekst
```

### arei-amendment-royal-decree-2026-08-13 p-d2b30ff0e4fbbcd29a229386 (cited by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Artikel 1. In bijlage 1, boek 1, deel 4, hoofdstuk 4.2., afdeling 4.2.4., onderafdeling 4.2.4.3., b., van het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie, vervangen bij het koninklijk besluit van 5 maart 2023 en gewijzigd bij de koninklijke besluiten van 3 oktober 2024 en 6 oktober 2025, wordt de derde alinea opgeheven.
```

### arei-amendment-royal-decree-2026-08-13 p-5a910d2167b313c5fa98e82c (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Art. 2. In bijlage 1, boek 1, deel 6, hoofdstuk 6.4., afdeling 6.4.6., onderafdeling 6.4.6.4., van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 10 juli 2022, wordt punt b.6. vervangen als volgt:
"b.6. Besluiten
Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-bezoeker het (de) eendraadsschema('s) en het (de) situatieplan(en) voor gezien heeft getekend. Bovendien vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek uiterlijk moet plaatshebben.".
```

### arei-amendment-royal-decree-2026-08-13 p-c49fcad3a97b0a874d6ae8d0 (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 10 maart 1925 op de elektriciteitsvoorziening, artikel 21, 1° ;
Gelet op het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie;
Gelet op het advies van het Vast Elektrotechnisch Comité, gegeven op 4 december 2025, op basis van artikel 22, vijfde lid, van de wet van 10 maart 1925 op de elektriciteitsvoorziening, gewijzigd bij de wet van 8 mei 2014;
Gelet op de mededeling aan de Europese Commissie, op 17 december 2025, met toepassing van artikel 5, lid 1, van de Richtlijn 2015/1535/EU van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij;
Gelet op de adviesaanvraag aan de Raad van State binnen een termijn van 30 aantal dagen, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat de advies aanvraag is ingeschreven op 29 juli 2026 op de rol van de afdeling Wetgeving van de Raad van State onder het nummer 79.938/1/V;
Gelet op de beslissing van de afdeling Wetgeving van 29 juli 2026 om binnen de gevraagde termijn geen advies te verlenen, met toepassing van artikel 84, § 5, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Energie,
Hebben Wij besloten en besluiten Wij :
```

### arei-amendment-royal-decree-2026-08-13 p-e315ac85b017b0c494d68963 (cited by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat de Minister van Energie aan u voorlegt, laat uwe Majesteit toe om sommige bepalingen van de delen 4 en 6 te wijzigen van boek 1, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie (in dit verslag "koninklijk besluit van 8 september 2019" genoemd).
I. Algemene opmerkingen
De wijzigingen aangebracht aan boek 1 van het koninklijk besluit van 8 september 2019 betreffende de aanpassing van het voorschrift gericht op de verzegeling van differentieelstroombeschermingsinrichtingen geplaatst aan het begin van een huishoudelijke elektrische installatie in geval van conformiteit bij een controle uitgevoerd door een erkend organisme.
Onderafdeling 4.2.4.3., b), van boek 1 van het koninklijk besluit van 8 september 2019 voorziet het volgende voorschrift voor huishoudelijke elektrische installaties:
"Gepaste maatregelen verzekeren de ongenaakbaarheid van de ingangsklemmen van de in de 1ste alinea bedoelde differentieelstroombeschermingsinrichting(en). Het blijvend karakter van deze ongenaakbaarheid wordt verwezenlijkt door verzegeling uitgevoerd door de persoon die volgens afdeling 6.4.1. belast is met de gelijkvormigheidscontrole vóór de ingebruikname.".
Zoals bedoeld in punt b.6. van onderafdeling 6.4.6.4. van boek 1 van het koninklijk besluit van 8 september 2019, is het voorgaande beschreven voorschrift alleen van toepassing op een huishoudelijke elektrische installatie conform verklaard door een erkend organisme belast met de gelijkvormigheidscontrole vóór de ingebruikname.
Bij een controlebezoek vereist punt b.6. van onderafdeling 6.5.7.2. van boek 1 van het koninklijk besluit van 8 september 2019 ook dat het erkend organisme belast met het controlebezoek, de differentieelstroom-beschermingsinrichtingen die aan het begin van een huishoudelijk elektrische installatie zijn geplaatst, verzegelt in geval van conformiteit.
In overleg met de vertegenwoordigers van installateurs, erkende organismen en openbare netbeheerders, is de weloverwogen beslissing gemaakt om de verplichtte verzegeling van differentieelstroom-beschermingsinrichtingen die aan het begin van een huishoudelijk elektrische installatie zijn geplaatst, op te heffen.
De motivatie voor deze opheffing is gebaseerd op de hieronder vermelde situaties, die aanleiding kunnen geven tot discussies over het belang en de toepassing van deze verzegeling in praktijk:
* in geval van verwijdering van de verzegeling op de differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst, kunnen alleen erkende organismen een nieuwe verzegeling aanbrengen door middel van een nieuwe controle van de elektrische installatie;
* boek 1 van het koninklijk besluit van 8 september 2019 vereist niet dat het erkend organisme belast met de controle, de differentieelstroom-beschermingsinrichtingen aan het begin van een huishoudelijke elektrische installatie verzegelt als de elektrische installatie niet conform is verklaard;
* het verzegelen van de differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst, is alleen van toepassing op huishoudelijke elektrische installaties;
* het verzegelen kan gedeeltelijk worden uitgevoerd bij de gelijkvormigheidscontrole vóór de ingebruikname van een belangrijke wijziging of uitbreiding aangebracht aan een huishoudelijke elektrische installatie, indien meerdere differentieelstroombeschermings-inrichtingen aan het begin van een huishoudelijke elektrische installatie zijn geplaatst. Enkel de differentieelstroombeschermingsinrichting waarop de belangrijke wijziging of uitbreiding betrekking heeft, moet worden verzegeld;
* het beperkte afschrikkende karakter van verzegeling als veiligheid.
Het opheffen van de verplichtte verzegeling van differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst, zal in geval van conformiteit bij een controle uitgevoerd door een erkend organisme geen afbreuk doen aan de veiligheid van huishoudelijke elektrische installaties.
II. Artikelsgewijze bespreking
De artikelen 1 tot en met 3 heffen de voorschriften op inzake het verplicht verzegelen van differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst. Dit is opgenomen in de delen 4 en 6 van boek 1 van het koninklijk besluit van 8 september 2019.
```

### arei-amendment-royal-decree-2026-08-13 p-28bab5adf41643ae1f7f5ab2 (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Artikel 4 bepaalt dat dit koninklijk besluit in werking treedt op de eerste dag van de tweede maand na de dag van zijn bekendmaking in het Belgisch Staatsblad.
Huishoudelijke elektrische installaties vallen onder de bevoegdheid van de Minister van Energie, die belast is met de uitvoering van dit koninklijk besluit via artikel 5.
Ik heb de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaar,
De Minister van Energie,
M. BIHET
Raad van State, afdeling Wetgeving
Eerste vakantiekamer
De door de Minister van Energie op 29 juli 2026 ingediende aanvraag om advies over een ontwerp van koninklijk besluit `tot wijziging van sommige bepalingen van de delen 4 en 6 van Boek 1 ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie', ingeschreven op de rol van de afdeling Wetgeving van de Raad van State onder het nummer 79.938/1/V, werd op 29 juli 2026 van de rol afgevoerd, overeenkomstig artikel 84, § 5, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
```

### arei-amendment-royal-decree-2026-08-13 p-3501155fd83e314914ec267d (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Art. 3. In bijlage 1, boek 1, deel 6, hoofdstuk 6.5., afdeling 6.5.7., onderafdeling 6.5.7.2., b.6., van hetzelfde besluit, gewijzigd bij de koninklijke besluiten van 10 juli 2022 en 6 oktober 2025, wordt de tweede alinea vervangen als volgt:
"Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de) eendraadsschema('s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend organisme.".
```

### arei-amendment-royal-decree-2026-08-13 p-956619f0d723404d1dfd1ed6 (cited by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Art. 4. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-08-13 p-8dee6a3e4ce57861467d5333 (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Art. 5. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-08-13 p-6ab3e8689f5f84e8589f956d (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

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
Dossiernummer : 2026081302
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-08-13 p-ec8cfdaad3e8b248e36aab7f (cited by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Titel
2026006432
13 AUGUSTUS 2026. - Koninklijk besluit tot wijziging van sommige bepalingen van de delen 4 en 6 van Boek 1 ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 15 september 2026
Nummer: 2026006432
bladzijde: 50021
Dossiernummer: 2026-08-13/02
Inwerkingtreding : 1 november 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-08-13 p-7447f0caf412680f47e28602 (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Inhoudstafel
```

### electrical-installations-book-1-v07-2026 p-7d0d620c482a48e4f0abc93d (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Voorzitter van het Directiecomité
Vooruitgangstraat 50
1210 Brussel
Internetversie
3
Versie Referentie Belgisch Staatsblad
01 Koninklijk besluit van 08/09/2019
Ref. : C- 2019/14633
28/10/2019 (Van toepassing vanaf 01/06/2020)
02 Erratum en errata van 28/04/2020
Ref. : C-2020/30795 + C-2020/30794
28/04/2020
03 Koninklijk besluit van 10/07/2022
Réf. : C- 2022/15445
16/08/2022 (Van toepassing vanaf 01/11/2022)
04 Koninklijk besluit van 05/03/2023
Ref. : C- 2023/41114
28/03/2023 + Erratum van 05/04/2023
Ref. : 2023/30811
(Van toepassing vanaf 01/06/2023)
```

### electrical-installations-book-1-v07-2026 p-efd2d1defdc2953e0afb74af (cited by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
05 Koninklijk besluit van 03/10/2024
Ref. : C- 2024/009613
28/10/2024 (Van toepassing vanaf 01/03/2025)
06 Koninklijk besluit van 06/10/2025
Ref. : C- 2025/007676
29/10/2025 (Van toepassing vanaf 01/04/2026)
01/2026: verbetering p. 183 (onderafdeling 5.4.3.1. – laatste alinea)
04/2026: verbetering p. 111 (onderafdeling 4.2.5.3. e) klasse -> klasse I)
07 Koninklijk besluit van 13/08/2026
Ref. : C- 2026/006432
15/09/2026 (Van toepassing vanaf 01/11/2026)
BIJLAGE 1. BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP
ZEER LAGE SPANNING
Wisselspanning ≤ 1000 V
Gelijkspanning (met en zonder rimpel) ≤ 1500 V
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
INHOUDSOPGAVE
BIJLAGE 1. BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING ........................ I
Overzicht van de figuren ...................................................................................... iii
Overzicht van de tabellen ..................................................................................... vi
```

### electrical-installations-book-1-v07-2026 p-efa3c9d92769a11b2301c800 (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Deel 1. Algemene voorschriften voor het elektrisch materieel en de elektrische installaties.... 9
Hoofdstuk 1.1. Inleiding .................................................................................10
Hoofdstuk 1.2. Toepassingsgebied .....................................................................10
Hoofdstuk 1.3. Doel ......................................................................................11
Hoofdstuk 1.4. Fundamentele principes ..............................................................11
Hoofdstuk 1.5. Grenzen van de installaties ..........................................................12
Deel 2. Begrippen en definities ............................................................................. 13
Hoofdstuk 2.1. Inleiding .................................................................................15
Hoofdstuk 2.2. Kenmerken van de installaties .......................................................15
Hoofdstuk 2.3. Spanningen .............................................................................27
Hoofdstuk 2.4. Bescherming tegen elektrische schokken ..........................................28
Hoofdstuk 2.5. Aardingen ...............................................................................35
Hoofdstuk 2.6. Elektrische stroombanen .............................................................39
Hoofdstuk 2.7. Leidingen ................................................................................41
Hoofdstuk 2.8. Materieel ................................................................................44
Hoofdstuk 2.9. Scheiding en besturing ................................................................45
Hoofdstuk 2.10. Uitwendige invloeden ................................................................45
Hoofdstuk 2.11. Werkzaamheden en controle .......................................................51
Hoofdstuk 2.12. Schema’s, plannen en documenten van elektrische installaties...............54
Hoofdstuk 2.13. Grafische symbolen ..................................................................55
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ac17452fcd30e8060910dc69 (context by lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
Art. 28. De verkoop of het te koop aanbieden van enig voorwerp op de autosnelweg en op de autoweg is verboden, behalve na toelating van de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van die minister.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-408546f03c1f8cc302c87c54 (cited by lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
Art. 29. Voertuigen die gevaarlijke goederen, met uitsluiting van nucleaire stoffen, explosieven of dierlijke stoffen die een gevaar vormen voor de bevolking, vervoeren als vermeld in het Europees Verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg (A.D.R.) en de bijlagen ervan, ondertekend te Genève op 30 september 1957, en die krachtens dat Verdrag of krachtens verordeningsbepalingen van intern recht voorzien moeten zijn van een oranje bord, volgen, behalve in geval van noodzaak, de autosnelweg.
HOOFDSTUK 4. - Lading en massa's van de voertuigen
Afdeling 1. - Algemene voorschriften
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-bf9c4c7d1ef43d4e9de7ff64 (context by lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
Art. 30. § 1. De lading van een voertuig is zodanig geschikt dat ze bij normale omstandigheden aan al de volgende voorwaarden voldoet:
1° ze kan de zichtbaarheid van de bestuurder niet hinderen;
2° ze kan geen gevaar vormen voor de bestuurder, de vervoerde personen en de andere weggebruikers;
3° ze kan geen schade veroorzaken aan de openbare weg, zijn aanhorigheden, aan de erin liggende kunstwerken of aan de openbare of privé-eigendommen;
4° ze kan niet op de openbare weg slepen of vallen;
5° ze kan de stabiliteit van het voertuig niet in het gedrang brengen;
6° ze kan de lichten, de reflectoren en het inschrijvingsnummer niet onzichtbaar maken.
§ 2. Als de lading uit lange stukken bestaat, worden die stukken onderling en ook aan het voertuig zo stevig vastgemaakt dat ze bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen.
§ 3. Al wat wordt gebruikt om de lading vast te maken of te beschutten, is in goede staat en wordt correct gebruikt.
Elk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil of een net, omsluit de lading nauw.
§ 4. De bestuurder van het voertuig neemt de nodige maatregelen om te voorkomen dat de lading, en al wat gebruikt wordt om de lading vast te maken of te beschutten, door lawaai de bestuurder zou hinderen, het publiek ongemak zou aandoen of de dieren zou doen schrikken.
§ 5. Als zij- of achterdeuren bij uitzondering moeten openblijven, worden ze zodanig vastgezet dat ze niet uitsteken buiten de grootste zijomtrek van het voertuig.
§ 6. Als het voertuig is uitgerust met een uitschuifbare inrichting om de lading te ondersteunen, mag die inrichting alleen uitgeschoven worden als het voertuig geladen is.
```

