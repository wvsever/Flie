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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 }
]
```

## lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee

- inputSha256: `1be7ed76e5f03c8bea7c38a6af5d88e5f94051932bb2333cd1d3a0c52c760041`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-4b7ccd9047bbfdf1e3801339 (context), flemish-exceptional-transport-road-protection-decree-2013/p-775a4cd0ff6f94c990c713ac (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2afd9d2b6d7b2542e665657a (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2ddb2903bfaa5edeebd58c61 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-1594777903c8c2345d90a2aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee","kind":"definition","title":"Flemish decree of 20 December 2013 on protecting road infrastructure during exceptional transport, arts. 1-2: an exceptional vehicle exceeds the maximum dimensions or masses of the traffic and technical regulations because of its construction or indivisible load; working days exclude Saturdays, Sundays and public holidays; category 1 is up to 19 m single vehicle, 27 m combination, 3.50 m wide with legal height and mass; categories 2, 3 and 4 follow from exceeding length, width (4.25 m, 5.00 m), height (4.50 m, 4.80 m) or mass (90 t, 120 t) limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"20 DECEMBER 2013. - Besluit van de Vlaamse Regering betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"uitzonderlijk voertuig : een voertuig of een sleep waarvan de afmetingen, de eigenmassa, de massa onder de assen of de massa in beladen toestand, vanwege zijn constructie of zijn ondeelbare lading, de maxima, vermeld in het algemeen reglement op de politie van het wegverkeer en het technisch reglement, overschrijden;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"werkdag : elke dag van de week, zaterdagen, zondagen en offici"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeersco"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is kleiner dan of gelijk aan 19,00 meter;"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"c) de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;\nd) de hoogte overschrijdt de grenzen, vermeld in het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 4,50 meter;\ne) de massa overschrijdt de grenzen, bepaald in het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 90,000 ton;"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"c) de breedte is groter dan 5,00 meter;\nd) de hoogte is groter dan 4,80 meter;\ne) de massa is groter dan 120,000 ton."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"b) de lengte van een sleep [1 of een gelede bus]1 is kleiner dan of gelijk aan 27,00 meter;\nc) de breedte is kleiner dan of gelijk aan 3,50 meter;\nd) de hoogte en massa voldoen aan bepalingen van het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968;"},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;\nb) de lengte van een sleep is groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;"},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;\nb) de lengte van een sleep is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;\nc) de breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;\nd) de hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;\ne) de massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 28,00 meter;"},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"b) de lengte van een sleep is groter dan 35,00 meter;"}],"actor":{"text":"Companies moving cranes, machines or prefab elements whose vehicle or load exceeds the legal maxima.","evidenceIds":["e2"]},"action":{"text":"Classify the transport as exceptional and by category to determine permit type and escort.","evidenceIds":["e2","e5","e6","e7"]},"conditions":[{"text":"Working days exclude Saturdays, Sundays and official public holidays.","evidenceIds":["e3"]},{"text":"The traffic coordinator is the escort in charge of the transport.","evidenceIds":["e4"]},{"text":"Category 1: single vehicle up to 19 m, combination (or, since the 2018 amendment, articulated bus) up to 27 m, width up to 3.50 m, height and mass within the traffic and technical regulations.","evidenceIds":["e5","e8"]},{"text":"Category 2 (at least one): single vehicle over 19 m up to 22 m, combination over 27 m up to 30 m, width over 3.50 m up to 4.25 m, height above the legal limit up to 4.50 m, mass above the legal limit up to 90 t.","evidenceIds":["e9","e6"]},{"text":"Category 3 (at least one): single vehicle over 22 m up to 28 m, combination over 30 m up to 35 m, width over 4.25 m up to 5.00 m, height over 4.50 m up to 4.80 m, mass over 90 t up to 120 t.","evidenceIds":["e10"]},{"text":"Category 4 (at least one): single vehicle over 28 m, combination over 35 m, width over 5.00 m, height over 4.80 m or mass over 120 t.","evidenceIds":["e11","e12","e7"]}],"timing":[{"text":"Decree of 20 December 2013, consolidated text as archived.","evidenceIds":["e1"]}],"quantities":[{"text":"Lengths 19/22/28 m and 27/30/35 m; widths 3.50/4.25/5.00 m; heights 4.50/4.80 m; masses 90/120 t.","evidenceIds":["e5","e8","e9","e6","e10","e11","e12","e7"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Evidence e4 marks the defined term 'verkeerscoördinator' (art. 1, 5°: the escort in charge of the transport); the extraction cuts it at a garbled character.","Art. 2, § 1, 1°, b) was amended by the Flemish government decree of 26 October 2018 (in force 7 December 2018 per the archive note) to add articulated buses; art. 2, § 3 (steered axles above 19 m and 27 m) is not part of this proposition.","Flie does not decide whether a load is exceptional; the permit authority does.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d

- inputSha256: `ec180784c319bb69d4e36becd5a3f8cc6ed32343ee5a2f5da7c0a342dd56b3a6`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d","kind":"obligation","title":"Multi-driver analogue record sheet allocation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Indien het voertuig dat met een analoge tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, brengen de bestuurders op de registratiebladen de nodige wijzigingen aan zodat de relevante gegevens worden geregistreerd op het blad van de bestuurder die daadwerkelijk het voertuig bestuurt."}],"actor":{"text":"Drivers in a multi-manned vehicle equipped with an analogue tachograph","evidenceIds":["e1"]},"action":{"text":"Make necessary changes to sheets so relevant data are recorded on the sheet of the driver actually driving.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4

- inputSha256: `b6c10e7be65c50a432a7ca592c2e27400a0c2f1ab6231cbdd2dd469794e1ed80`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4","kind":"obligation","title":"Daily use of driver cards or recording sheets","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Voor iedere dag dat hij rijdt, vanaf het tijdstip waarop hij het voertuig overneemt, gebruikt de bestuurder registratiebladen of bestuurderskaarten."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Het registratieblad of de bestuurderskaart wordt niet vóór het einde van de dagelijkse werktijd uit het apparaat genomen, tenzij dit anderszins is toegestaan of noodzakelijk is om na een grensoverschrijding het landsymbool in te voeren."}],"actor":{"text":"Drivers subject to tachograph rules","evidenceIds":["e1","e2"]},"action":{"text":"Use a recording sheet or driver card on each driving day from taking over the vehicle.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Early removal where otherwise permitted or necessary to enter country symbol after crossing a border.","evidenceIds":["e2"]}],"timing":[{"text":"From taking over the vehicle each driving day until the end of daily working time.","evidenceIds":["e1","e2"]}],"limitations":["Archived consolidation dated 31 December 2024. Verify current scope, Regulation 561/2006, Belgian derogations and amendments before applying to a particular vehicle or journey. Annex I equipment requirements are not driver duties.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4

- inputSha256: `01840a273d5186e41e428af2f7072dfb49da3f8b0aabf47974312b0f0c3e1818`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4","kind":"obligation","title":"Scope of tachograph installation and use","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 1, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen."}],"actor":{"text":"Vehicles registered in a Member State and intended for road carriage of persons or goods","evidenceIds":["e1","e2","e3"]},"action":{"text":"Install and use tachographs where Regulation 561/2006 applies.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Regulation 561/2006 applies.","evidenceIds":["e1"]}],"exceptions":[{"text":"Member States may exempt vehicles covered by Article 13(1),(3) or Article 14(1) of Regulation 561/2006; check national implementation and Article 14(2) separately.","evidenceIds":["e2","e3"]}],"limitations":["Archived consolidation dated 31 December 2024. Verify current scope, Regulation 561/2006, Belgian derogations and amendments before applying to a particular vehicle or journey. Annex I equipment requirements are not driver duties.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b1

- inputSha256: `3e482d3ca83c84f8b4ce1f5db07122bd79d9cd8aefe07489bbcfd784a585d95b`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ca2b0c2de7b28806bce44ce4 (context), eu-tachograph-regulation-165-2014/p-239834d85500a9b5e18005e3 (cited), eu-tachograph-regulation-165-2014/p-1bdee9ecbb511e02af69bfd2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b1","kind":"obligation","title":"Notify drivers of possible remote tachograph screening","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-239834d85500a9b5e18005e3","quote":"Vervoersondernemingen die voertuigen gebruiken, moeten de bestuurders ervan in kennis stellen dat communicatie op afstand voor vroegtijdige detectie van vermoedelijke manipulatie of vermoedelijk misbruik van tachografen mogelijk is."}],"actor":{"text":"Transport undertakings using vehicles","evidenceIds":["e1"]},"action":{"text":"Inform drivers that remote communication for early detection of suspected tachograph manipulation or misuse is possible.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b5

- inputSha256: `b91873e5574bcc626643c6383e3993e63dba608fb771f04c009f34b7b56da5a6`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-81ea1865bb480c5a06a73166 (context), eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (cited), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b5","kind":"prohibition","title":"Tachograph record integrity","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b2a2f8c2de38ff3dea5fe30b","quote":"Het is verboden gegevens op het registratieblad, op de tachograaf of op de bestuurderskaart opgeslagen gegevens, of afdrukken van de tachograaf te vervalsen, te verbergen, uit te wissen of te vernietigen. Manipulatie van de tachograaf, het registratieblad of de bestuurderskaart die kan leiden tot het vervalsen, uitwissen of vernietigen van de gegevens en/of afgedrukte informatie is verboden."}],"actor":{"text":"Persons handling tachograph records or equipment","evidenceIds":["e1"]},"action":{"text":"Do not falsify, conceal, erase or destroy tachograph records or printouts, or manipulate equipment to cause such outcomes.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b6

- inputSha256: `26de028c8dead72092acd8064658a5a4a3f7ac1bdcc1b37b6f593a74cd38c6dc`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-81ea1865bb480c5a06a73166 (context), eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (cited), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b6","kind":"prohibition","title":"One tachograph per vehicle","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b2a2f8c2de38ff3dea5fe30b","quote":"Behoudens voor de in artikel 21 bedoelde praktijktesten wordt een voertuig niet uitgerust met meer dan één tachograaf."}],"actor":{"text":"Vehicles subject to tachograph rules","evidenceIds":["e1"]},"action":{"text":"Do not equip a vehicle with more than one tachograph, subject to the Article 21 field-test exception.","evidenceIds":["e1"]},"exceptions":[{"text":"Article 21 field tests.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b7

- inputSha256: `a378829ad982cd42709bf26b7c5bbce405ccc38f5e8cd389b835bb8f5ad954cb`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b7","kind":"obligation","title":"Driver access to downloaded driver-card data","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"Vervoersondernemingen verstrekken de betrokken bestuurder op diens verzoek tevens een kopie van de gedownloade gegevens van de bestuurderskaart, samen met een papieren afdruk daarvan."}],"actor":{"text":"Transport undertakings","evidenceIds":["e1"]},"action":{"text":"Provide drivers with a copy of their downloaded driver-card data and paper printout on request.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b8

- inputSha256: `8d096679a4d53fc6a3db27eea373482a82531201f46b599a2f59c08f68fadbff`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b8","kind":"obligation","title":"Digital manual entry when away from vehicle","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Ingeval de bestuurder zich niet bij het voertuig bevindt en daardoor de tachograaf waarmee het voertuig is uitgerust, niet kan bedienen, worden de in lid 5, onder b), punten ii), iii) en iv), bedoelde tijden:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"als het voertuig is uitgerust met een digitale tachograaf, op de bestuurderskaart geregistreerd met behulp van de voorziening voor handmatige invoer waarmee de tachograaf is uitgerust."}],"actor":{"text":"Driver unable to operate the vehicle tachograph while away from it","evidenceIds":["e1","e2"]},"action":{"text":"Enter the activity periods specified in Article 34(5)(b)(ii)–(iv) manually on the driver card in a digital tachograph.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Driver away from vehicle and unable to operate tachograph; digital equipment.","evidenceIds":["e1","e2"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b9

- inputSha256: `b2165a4989e165fabbe3ca1c907b3751ab1917f5e060d9d51cff8e7223c51797`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-52d0c77698c0e5ef85f8c653 (context), eu-tachograph-regulation-165-2014/p-df2db74d0b8b34e1e274e169 (cited), eu-tachograph-regulation-165-2014/p-ec7c391134630582e6f1f026 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b9","kind":"obligation","title":"Daily work country symbols","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df2db74d0b8b34e1e274e169","quote":"De bestuurder vermeldt in de digitale tachograaf het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df2db74d0b8b34e1e274e169","quote":"De bestuurder is niet verplicht de gegevens bedoeld in de eerste alinea in te voeren als de tachograaf overeenkomstig artikel 8 de locatiegegevens automatisch registreert."}],"actor":{"text":"Driver using digital tachograph","evidenceIds":["e1","e2"]},"action":{"text":"Enter the country symbols where the daily work period begins and ends, unless the tachograph automatically records location under Article 8.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Automatic location recording in accordance with Article 8.","evidenceIds":["e2"]}],"limitations":["Article 34(7) also requires, from 2 February 2022, the symbol of the country entered after crossing a Member State border, at the first stop in that State; this proposition covers only the start and end of the daily work period.","Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-exceptional-transport-road-protection-decree-2013 p-4b7ccd9047bbfdf1e3801339 (context by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee)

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
Dossiernummer : 2013122040
Naar boven
Naar boven
```

### flemish-exceptional-transport-road-protection-decree-2013 p-775a4cd0ff6f94c990c713ac (cited by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee)

```text
Titel
2014200384
20 DECEMBER 2013. - Besluit van de Vlaamse Regering betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer(NOTA : Raadpleging van vroegere versies vanaf 31-01-2014 en tekstbijwerking tot 08-12-2020)
Bron: Vlaamse Overheid
Publicatie: 31 januari 2014
Nummer: 2014200384
bladzijde: 8791
Dossiernummer: 2013-12-20/40
Inwerkingtreding : onbepaald
2 gearchiveerde versies
1 uitvoeringbesluit
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2afd9d2b6d7b2542e665657a (context by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities en categorieën van uitzonderlijke voertuigen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-1c6865e04b44c6768b848751 (context by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee)

```text
Tekst
HOOFDSTUK 1. - Definities en categorieën van uitzonderlijke voertuigen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5a7eee1e83fc36bc7bc9a389 (cited by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee)

```text
Artikel 1. In dit besluit wordt verstaan onder :
1° minister : de Vlaamse minister, bevoegd voor de openbare werken;
2° uitzonderlijk voertuig : een voertuig of een sleep waarvan de afmetingen, de eigenmassa, de massa onder de assen of de massa in beladen toestand, vanwege zijn constructie of zijn ondeelbare lading, de maxima, vermeld in het algemeen reglement op de politie van het wegverkeer en het technisch reglement, overschrijden;
3° werkdag : elke dag van de week, zaterdagen, zondagen en officiële feestdagen uitgesloten;
4° begeleidingsvoertuig : het voertuig dat een uitzonderlijk voertuig begeleidt, met uitzondering van de voertuigen van politiediensten;
5° verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;
6° begeleider : de bestuurder of passagier van een begeleidingsvoertuig;
7° konvooi : het geheel van het uitzonderlijk voertuig of, in de omstandigheden, vermeld in artikel 12, de uitzonderlijke voertuigen, en de begeleidings-, ondersteunings- of waarschuwingsvoertuigen;
8° landbouwvoertuig : elk voertuig of elke sleep van twee voertuigen als vermeld in artikel 1, § 2, punt 59 tot 61 en 76 van het koninklijk besluit van 15 maart 1968, die uitsluitend gebruikt worden in het kader van een landbouwactiviteit;
9° waarschuwingsvoertuig : elke personenauto, auto voor dubbelgebruik of lichte vrachtauto als vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968, die een landbouwvoertuig als vermeld in artikel 12, signaleren;
10° technisch reglement : het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en de aanpassingen ervan;
11° algemeen reglement op de politie van het wegverkeer : het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg en de daaruit volgende toepassingsbesluiten.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-4c3203adb749151dfa997634 (cited by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee)

```text
Art. 2.§ 1. De uitzonderlijke voertuigen bestaan uit de volgende vier categorieën uitzonderlijke voertuigen :
1° categorie 1, waarvan de voertuigen voldoen aan de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is kleiner dan of gelijk aan 19,00 meter;
b) de lengte van een sleep [1 of een gelede bus]1 is kleiner dan of gelijk aan 27,00 meter;
c) de breedte is kleiner dan of gelijk aan 3,50 meter;
d) de hoogte en massa voldoen aan bepalingen van het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968;
2° categorie 2, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;
b) de lengte van een sleep is groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;
c) de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;
d) de hoogte overschrijdt de grenzen, vermeld in het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 4,50 meter;
e) de massa overschrijdt de grenzen, bepaald in het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 90,000 ton;
3° categorie 3, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;
b) de lengte van een sleep is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
c) de breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;
d) de hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;
e) de massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;
4° categorie 4, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 28,00 meter;
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2ddb2903bfaa5edeebd58c61 (cited by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee)

```text
b) de lengte van een sleep is groter dan 35,00 meter;
c) de breedte is groter dan 5,00 meter;
d) de hoogte is groter dan 4,80 meter;
e) de massa is groter dan 120,000 ton.
§ 2. In paragraaf 1 wordt verstaan onder :
1° enkelvoudig voertuig : een motorvoertuig dat als enig voertuig deel uitmaakt van het transport;
2° sleep : elke groep van voertuigen die aan elkaar gekoppeld zijn om door dezelfde kracht te worden voortbewogen.
§ 3. Enkelvoudige voertuigen die een startklare lengte hebben die groter is dan 19,00 meter, zijn vooraan en achteraan uitgerust met minstens één gestuurde as.
Bij slepen met een startklare lengte groter dan 27,00 meter is het langste getrokken voertuig uitgerust met minimaal één gestuurde as.
----------
(1)<BVR 2018-10-26/06, art. 3, 002; Inwerkingtreding : 07-12-2018>
HOOFDSTUK 2. - De vergunningsprocedure, de retributie en de types van vergunningen
Afdeling 1. - De vergunningsprocedure
```

### flemish-exceptional-transport-road-protection-decree-2013 p-1594777903c8c2345d90a2aa (context by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee)

```text
Art. 3. § 1. Bij de vergunningsaanvraag worden de volgende documenten gevoegd :
1° een attest van borgstelling in de gevallen, bepaald door de minister;
2° een attest van technische afwijking, tenzij dat afgeleverd is door de overheid waarbij de aanvraag wordt ingediend.
De minister bepaalt de modaliteiten en de procedure voor de indiening van de vergunningsaanvraag en de nadere regels voor de borgstelling.
§ 2. De ontvangst van de vergunningsaanvraag wordt aan de aanvrager gemeld.
§ 3. Opdat de vraag ontvankelijk zou zijn, zijn de retributies die betrekking hebben op vroeger ingediende aanvragen, conform artikel 4 betaald.
§ 4. Als de aanvraag niet volledig is en bijkomende informatie vereist, wordt aan de aanvrager een opsomming gestuurd van de ontbrekende elementen binnen vijf werkdagen vanaf de datum van ontvangst van de aanvraag.
De aanvrager wordt op de hoogte gebracht van de datum van ontvangst van de ontbrekende elementen.
Als de ontvangen elementen nogmaals bijkomende informatie vereisen, wordt aan de aanvrager opnieuw een opsomming gestuurd van de ontbrekende elementen binnen drie werkdagen vanaf de datum, bepaald in het tweede lid.
De procedure herbegint conform het tweede en het derde lid totdat de aanvraag volledig is.
§ 5. Onder voorbehoud van paragraaf 4 wordt de aanvrager, binnen vijf werkdagen vanaf de datum van ontvangst van de aanvraag, ervan op de hoogte gebracht of een raadpleging vereist is om de vergunning af te leveren.
Binnen drie werkdagen vanaf de datum van ontvangst van de bijkomende informatie, verkregen conform paragraaf 4, wordt de aanvrager ervan op de hoogte gebracht of een raadpleging vereist is om de vergunning af te leveren.
§ 6. De vergunning of de weigering wordt aan de aanvrager genotificeerd binnen vijf werkdagen vanaf de datum van ontvangst van de aanvraag of binnen vijftien werkdagen vanaf die datum voor een aanvraag waarvoor een raadpleging vereist is.
Als er voor de aanvraag bijkomende informatie nodig was, wordt de vergunning of de weigering aan de aanvrager genotificeerd binnen vijf werkdagen vanaf de datum van ontvangst van de verkregen bijkomende informatie conform paragraaf 4, of binnen vijftien werkdagen vanaf die datum voor een aanvraag waarvoor een raadpleging vereist is.
§ 7. In paragraaf 5 en 6 wordt verstaan onder raadpleging : het verzoek om technische inlichtingen aan de beheerder die nodig zijn om een beslissing te nemen over de aflevering van de vergunning.
§ 8. De minister bepaalt de modaliteiten betreffende de vergunningsprocedure.
Afdeling 2. - De retributie
```

### eu-tachograph-regulation-165-2014 p-5dd9dcbd9d05f24e844b3013 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-f9011f22-d116-4de8-b33a-c13dc73441b5, lk-f9011f22-d116-4de8-b33a-c13dc73441b6, lk-f9011f22-d116-4de8-b33a-c13dc73441b7, lk-f9011f22-d116-4de8-b33a-c13dc73441b8)

```text
Artikel 33
Verantwoordelijkheden van vervoersondernemingen
1.
Vervoersondernemingen zijn verantwoordelijk voor het waarborgen dat hun bestuurders goed zijn opgeleid en geïnstrueerd met betrekking tot de correcte werking van digitale of analoge tachografen, voeren regelmatig controles uit om zich ervan te vergewissen dat hun bestuurders de tachograaf correct gebruiken, en mag haar bestuurders niet direct of indirect aanzetten tot misbruik van tachografen.
Vervoersondernemingen voorzien dat de bestuurder van een voertuig uitgerust met analoge tachografen met voldoende registratiebladen, rekening houdend met het persoonlijke karakter van deze bladen, de duur van de dienst en de mogelijkheid om eventueel beschadigde of door een bevoegde controleambtenaar in beslag genomen registratiebladen te vervangen. Vervoersondernemingen verstrekken de bestuurders slechts de registratiebladen van een goedgekeurd model, die geschikt zijn voor gebruik in het in het voertuig geïnstalleerde apparaat.
Indien een voertuig is uitgerust met een digitale tachograaf zien de vervoersonderneming en de bestuurder erop toe dat, rekening houdend met de duur van de dienst, de afdruk van gegevens van de tachograaf op verzoek van een controlerend ambtenaar in geval van controle correct kan worden gemaakt.
2.
De registratiebladen en in voorkomend geval de in artikel 35 bedoelde afdrukken worden door de vervoersondernemingen ten minste één jaar na het gebruik in chronologische volgorde en leesbare vorm bewaard; de onderneming verstrekt de betrokken bestuurder op diens verzoek een kopie. Vervoersondernemingen verstrekken de betrokken bestuurder op diens verzoek tevens een kopie van de gedownloade gegevens van de bestuurderskaart, samen met een papieren afdruk daarvan. De registratiebladen, afdrukken en overgebrachte gegevens moeten op verzoek van de met de controleambtenaren worden overgelegd of overhandigd.
3.
Vervoersondernemingen zijn aansprakelijk voor inbreuken op deze verordening die door bestuurders van het bedrijf of door ter beschikking gestelde bestuurders worden gepleegd. De lidstaten kunnen dergelijke aansprakelijkheid evenwel afhankelijk stellen van een inbreuk door de vervoersonderneming op lid 1 van dit artikel, eerste alinea, en op artikel 10, leden 1 en 2, van Verordening (EG) nr. 561/2006.
```

### eu-tachograph-regulation-165-2014 p-d381903e3d2e080597308407 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-f9011f22-d116-4de8-b33a-c13dc73441b7, lk-f9011f22-d116-4de8-b33a-c13dc73441b8)

```text
Artikel 34
Gebruik van bestuurderskaarten en registratiebladen
▼M1
1.
Voor iedere dag dat hij rijdt, vanaf het tijdstip waarop hij het voertuig overneemt, gebruikt de bestuurder registratiebladen of bestuurderskaarten. Het registratieblad of de bestuurderskaart wordt niet vóór het einde van de dagelijkse werktijd uit het apparaat genomen, tenzij dit anderszins is toegestaan of noodzakelijk is om na een grensoverschrijding het landsymbool in te voeren. Het registratieblad of de bestuurderskaart mag niet worden gebruikt voor een langere periode dan die waarvoor het blad of de kaart bestemd is.
▼B
2.
De bestuurder zorgt voor een passende bescherming van de registratiebladen en gebruikt geen bevuilde of beschadigde registratiebladen of bestuurderskaarten.
3.
Ingeval de bestuurder zich niet bij het voertuig bevindt en daardoor de tachograaf waarmee het voertuig is uitgerust, niet kan bedienen, worden de in lid 5, onder b), punten ii), iii) en iv), bedoelde tijden:
a)
als het voertuig is uitgerust met een analoge tachograaf, met de hand, door automatische registratie of anderszins, leesbaar op het registratieblad opgetekend zonder dat dit wordt bevuild, of
b)
als het voertuig is uitgerust met een digitale tachograaf, op de bestuurderskaart geregistreerd met behulp van de voorziening voor handmatige invoer waarmee de tachograaf is uitgerust.
De lidstaten mogen de bestuurders niet verplichten tot het overleggen van documenten ter staving van hun bezigheden wanneer zij zich niet bij het voertuig bevinden.
4.
Indien het voertuig dat met een digitale tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, zorgt elke bestuurder ervoor dat zijn bestuurderskaart in de juiste lezer in de tachograaf is ingebracht.
Indien het voertuig dat met een analoge tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, brengen de bestuurders op de registratiebladen de nodige wijzigingen aan zodat de relevante gegevens worden geregistreerd op het blad van de bestuurder die daadwerkelijk het voertuig bestuurt.
5.
De bestuurders moeten:
```

### eu-tachograph-regulation-165-2014 p-df90a8facb09d087c9dd5b32 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-f9011f22-d116-4de8-b33a-c13dc73441b8)

```text
a)
erop toezien dat de tijdsaanduiding op het registratieblad overeenkomt met de wettelijke tijd in het land waar het voertuig is ingeschreven;
b)
de schakelorganen bedienen met behulp waarvan de volgende te registreren tijden kunnen worden onderscheiden:
i)
onder het teken: rijtijd,
ii)
onder het teken: „andere werkzaamheden”, waaronder wordt verstaan de tijd die wordt besteed aan alle andere bezigheden in de zin van artikel 3, punt a), van Richtlijn 2002/15/EG, behalve aan het rijden, alsmede aan alle werkzaamheden voor dezelfde of een andere werkgever in of buiten de vervoerssector,
iii)
onder het teken: „beschikbaarheidstijd” in de zin van artikel 3, punt b), van Richtlijn 2002/15/EG,
▼M1
iv)
onder het teken : onderbrekingen, rust, jaarlijks verlof of ziekteverlof,
▼M1
v)
onder het teken voor “veerboot/trein”: Naast het teken : de op een veerboot of trein doorgebrachte rusttijd als vereist in artikel 9 van Verordening (EG) nr. 561/2006.
▼B
6.
Elke bestuurder van een voertuig uitgerust met een analoge tachograaf, brengt op zijn registratieblad de volgende gegevens aan:
a)
```

### eu-tachograph-regulation-165-2014 p-506532382832644847f0cab1 (context by lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4)

```text
r)
„ongeldige kaart” : een kaart die gebrekkig is gebleken of waarvan de eerste authenticatie is mislukt, of waarvan de geldigheidsduur nog niet begonnen of reeds verstreken is;
s)
„periodieke controle” : een reeks verrichtingen die worden uitgevoerd om te controleren of de tachograaf goed werkt en de instellingen overeenkomen met de voertuigparameters en of er geen manipulatieapparatuur aan de tachograaf is bevestigd;
t)
„reparatie” : reparatie van een bewegingssensor of van een voertuigunit waarvoor de loskoppeling van de stroomvoorziening of, zijn loskoppeling van andere componenten van de tachograaf, of het openen van de bewegingssensor of de voertuigunit, nodig is;
u)
„typegoedkeuring” : een proces ter certificering, door een lidstaat, overeenkomstig artikel 13, dat de tachograaf, de belangrijke componenten ervan of de op de markt in te voeren tachograafkaart voldoen aan de eisen van deze verordening;
v)
„interoperabiliteit” : het vermogen van systemen en van de daaraan ten grondslag liggende bedrijfsprocessen om onderling gegevens uit te wisselen en informatie te delen;
w)
„interface” : een installatie tussen systemen die de communicatiemiddelen verschaft waardoor deze systemen zich met elkaar in verbinding kunnen stellen en met elkaar in wisselwerking kunnen treden;
x)
„tijdmeting” : een permanente digitale vastlegging van de gecoördineerde universele datum en tijd (UTC);
y)
„tijdafstelling” : een automatische afstelling van de lopende tijd met geregelde tussenpozen en binnen een maximale tolerantie van één minuut of een afstelling tijdens een kalibrering;
z)
„open norm” : een norm vastgelegd in een normspecificatiedocument, vrij van of tegen geringe kosten verkrijgbaar en die gratis of voor een gering bedrag gekopieerd, verspreid en gebruikt mag worden.
```

### eu-tachograph-regulation-165-2014 p-b980b2e0a5d6cbeb78ffe389 (cited by lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4)

```text
Artikel 3
Toepassingsgebied
1.
De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is.
2.
De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen.
3.
De lidstaten mogen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 1, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen.
De lidstaten kunnen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 2, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen; zij stellen de Commissie onmiddellijk in kennis van de vrijstelling.
▼M1
4.
Uiterlijk drie jaar na het einde van het jaar van inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden de volgende categorieën voertuigen die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening:
a)
voertuigen uitgerust met een analoge tachograaf;
b)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die tot en met 30 september 2011 van toepassing waren;
c)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die sinds 1 oktober 2011 van toepassing zijn, en
d)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die sinds 1 oktober 2012 van toepassing zijn.
```

### eu-tachograph-regulation-165-2014 p-a926786f8325bec131cafe8b (context by lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4)

```text
4 bis.
Uiterlijk vier jaar na de inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden voertuigen uitgerust met een slimme tachograaf die voldoet aan bijlage I C bij Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 10 ), die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening.
▼B
5.
De lidstaten kunnen met betrekking tot binnenlands vervoer de installatie en het gebruik van tachografen in overeenstemming met deze verordening verplicht stellen in alle voertuigen waarvoor hun installatie en het gebruik daarvan niet op een andere wijze op grond van lid 1 verplicht is.
```

### eu-tachograph-regulation-165-2014 p-ca2b0c2de7b28806bce44ce4 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b1)

```text
—
tegenstrijdige bewegingsgegevens,
—
rijden zonder geldige kaart,
—
invoeren van kaart tijdens het rijden,
—
tijdafstellingsgegevens,
—
ijkgegevens, daaronder begrepen de gegevens van de jongste twee ijkingen,
—
kenteken,
—
de door de tachograaf geregistreerde snelheid,
▼M1
—
overschrijding van de maximale rijtijd.
▼B
5.
De uitgewisselde gegevens worden uitsluitend gebruikt om te verifiëren of deze verordening is nageleefd. Zij worden niet doorgezonden aan andere entiteiten dan de instanties die de rij- en rusttijden controleren en rechterlijke instanties in het kader van een lopende gerechtelijke procedure.
```

### eu-tachograph-regulation-165-2014 p-239834d85500a9b5e18005e3 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b1)

```text
6.
De controleautoriteiten mogen de gegevens enkel bewaren voor de duur van de wegcontrole en dienen deze ten laatste drie uur nadat ze zijn medegedeeld te wissen, tenzij de gegevens wijzen op mogelijke manipulatie of misbruik van de tachograaf. Indien bij de wegcontrole die volgt de manipulatie of het misbruik niet wordt bevestigd, worden de gegevens gewist.
7.
Vervoersondernemingen die voertuigen gebruiken, moeten de bestuurders ervan in kennis stellen dat communicatie op afstand voor vroegtijdige detectie van vermoedelijke manipulatie of vermoedelijk misbruik van tachografen mogelijk is.
8.
In geen geval zal communicatie over vroegtijdige detectie op afstand van het in dit artikel beschreven type leiden tot automatische boeten of sancties voor de bestuurder of de vervoersonderneming. De bevoegde controleautoriteit kan, op basis van de uitgewisselde gegevens, beslissen het voertuig en de tachograaf te controleren. Het resultaat van de communicatie op afstand mag de controleautoriteiten er niet van weerhouden willekeurige controles langs de weg uit te voeren, gebaseerd op het in artikel 9 van Richtlijn 2006/22/EG geïntroduceerde risicoclassificatiesysteem.
```

### eu-tachograph-regulation-165-2014 p-1bdee9ecbb511e02af69bfd2 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b1)

```text
Artikel 10
Interface met intelligente vervoerssystemen
Tachografen van voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, mogen worden uitgerust met een gestandaardiseerde interface die gebruik in operationele modus van de door de tachograaf geregistreerde of verstrekte gegevens door een extern apparaat mogelijk maakt, mits aan de volgende voorwaarden is voldaan:
a)
de interface doet geen afbreuk aan de authenticiteit en de integriteit van de gegevens van de tachograaf;
b)
de interface voldoet aan de gedetailleerde bepalingen in artikel 11;
c)
het externe apparaat dat is aangesloten op de interface krijgt alleen toegang tot de persoonsgegevens, inclusief positioneringsgegevens, na verifieerbare toestemming van de bestuurder op wie de gegevens betrekking hebben.
▼M1
Tachografen van voertuigen die voor het eerst in een lidstaat worden ingeschreven meer dan twee jaar na de inwerkingtreding van de in artikel 11, tweede alinea, bedoelde gedetailleerde bepalingen, worden uitgerust met de in lid 1 bedoelde interface.
▼B
```

### eu-tachograph-regulation-165-2014 p-81ea1865bb480c5a06a73166 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b5, lk-f9011f22-d116-4de8-b33a-c13dc73441b6)

```text
5.
De Commissie stelt door middel van uitvoeringshandelingen de gemeenschappelijke procedures en specificaties voor de in lid 2 bedoelde verbinding vast, waaronder het formaat van de uitgewisselde gegevens, de technische procedures voor elektronische raadpleging van de nationale elektronische registers, de toegangsprocedures en de beveiligingsmechanismen. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK VI
GEBRUIK VAN APPARATUUR
```

### eu-tachograph-regulation-165-2014 p-b2a2f8c2de38ff3dea5fe30b (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b5, lk-f9011f22-d116-4de8-b33a-c13dc73441b6, lk-f9011f22-d116-4de8-b33a-c13dc73441b7)

```text
Artikel 32
Correct gebruik van de tachograaf
1.
Vervoersondernemingen en bestuurders zorgen ervoor dat digitale tachografen en bestuurderskaarten correct werken en correct worden gebruikt. Vervoersondernemingen en bestuurders die gebruikmaken van analoge tachografen, zorgen ervoor dat deze correct werken en dat de registratiebladen correct wordt gebruikt.
2.
Digitale tachografen mag niet zodanig ingesteld zijn dat zij automatisch overschakelen naar een specifieke activiteitencategorie wanneer de motor of de ontsteking wordt uitgeschakeld, tenzij de bestuurder in staat blijft manueel de juiste activiteitencategorie te kiezen.
3.
Het is verboden gegevens op het registratieblad, op de tachograaf of op de bestuurderskaart opgeslagen gegevens, of afdrukken van de tachograaf te vervalsen, te verbergen, uit te wissen of te vernietigen. Manipulatie van de tachograaf, het registratieblad of de bestuurderskaart die kan leiden tot het vervalsen, uitwissen of vernietigen van de gegevens en/of afgedrukte informatie is verboden. In het voertuig mag geen voorziening aanwezig zijn die met dit doel kan worden gebruikt.
4.
Behoudens voor de in artikel 21 bedoelde praktijktesten wordt een voertuig niet uitgerust met meer dan één tachograaf.
5.
De lidstaten verbieden de productie, de verdeling en de verkoop van, alsmede het maken van publiciteit voor apparaten die geconstrueerd en/of bestemd zijn voor het manipuleren van tachografen.
```

### eu-tachograph-regulation-165-2014 p-52d0c77698c0e5ef85f8c653 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
naam en voornaam, bij het begin van het gebruik van het registratieblad;
b)
datum en plaats, bij het begin en aan het einde van het gebruik van het registratieblad;
c)
het kentekennummer van elk voertuig waarmee hij werkt, aan het begin van de eerste rit die op het registratieblad wordt geregistreerd, en vervolgens, indien van voertuig wordt gewisseld, tijdens het gebruik van het registratieblad;
d)
kilometerstand:
i)
vóór de eerste rit die op het registratieblad wordt geregistreerd,
ii)
aan het einde van de laatste rit die op het registratieblad wordt geregistreerd,
iii)
indien tijdens een werkdag van voertuig wordt gewisseld, de stand in het eerste voertuig waarmee de bestuurder heeft gewerkt en de stand in het volgende voertuig;
e)
het tijdstip waarop van voertuig wordt gewisseld;
▼M1
f)
het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd. De bestuurder vermeldt ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst.
▼M1
7.
```

### eu-tachograph-regulation-165-2014 p-df2db74d0b8b34e1e274e169 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
De bestuurder vermeldt in de digitale tachograaf het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd.
Met ingang van 2 februari 2022 vermeldt de bestuurder ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst.
Een lidstaat kan de bestuurder van voertuigen die op zijn grondgebied binnenlands vervoer verrichten echter verplichten bij het landsymbool nadere geografische gegevens te verstrekken, mits deze nadere geografische gegevens door de betrokken lidstaat vóór 1 april 1998 aan de Commissie zijn meegedeeld.
De bestuurder is niet verplicht de gegevens bedoeld in de eerste alinea in te voeren als de tachograaf overeenkomstig artikel 8 de locatiegegevens automatisch registreert.
▼B
```

### eu-tachograph-regulation-165-2014 p-ec7c391134630582e6f1f026 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 35
Beschadigde bestuurderskaarten en registratiebladen
1.
In geval van beschadiging van een registratieblad waarop gegevens zijn geregistreerd of van een bestuurderskaart, wordt het registratieblad of de bestuurderskaart door de bestuurders bewaard, samen met elk reserveblad dat als vervanging wordt gebruikt.
2.
Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:
a)
aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig, waarop hij melding maakt van:
i)
gegevens waarmee hij kan worden geïdentificeerd (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening;
ii)
de in artikel 34, lid 5, onder b), punten ii), iii) en iv), bedoelde tijden;
b)
aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd, tekent hij alle tijden op die aan andere werkzaamheden, beschikbaarheid en rust zijn besteed na de aan het begin van de rit gemaakte afdruk, indien deze niet door de tachograaf zijn geregistreerd, en vermeldt hij in dat document gegevens die zijn identificatie mogelijk maken (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening.
```

