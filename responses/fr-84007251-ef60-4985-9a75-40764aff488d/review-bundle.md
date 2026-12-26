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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 }
]
```

## lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9

- inputSha256: `5a94819f7ec9e32f610a889dd88ca3ba01653075c9dbaefc2bf4e96efab10c75`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-b2ce302adbbd2f976e6f4d26 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-e1483b934767d3b19ea2a7a5 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a8a008e66fd5a1d3ccb91c78 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9","kind":"prohibition","title":"Flemish traffic regulation art. 17 (from 1 June 2027): on the public road it is prohibited to leave motor vehicles that can no longer be driven, and trailers, parked for more than 24 consecutive hours; to leave cars, combinations and trailers with a maximum authorised mass above 7.5 tonnes parked within built-up areas for more than eight consecutive hours except where sign E9 (with or without a sub-sign) is placed; and to leave advertising vehicles parked for more than three consecutive hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"Art. 17. Het is verboden om op de openbare weg:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"motorvoertuigen die niet meer kunnen rijden en aanhangwagens langer dan vierentwintig uur na elkaar te laten parkeren;"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"binnen de bebouwde kommen auto's, slepen en aanhangwagens met een maximale toegelaten massa van meer dan 7,5 ton langer dan acht uur na elkaar te laten parkeren, behalve op de plaatsen waar het verkeersbord E9 of het verkeersbord E9 met onderbord is aangebracht;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"reclamevoertuigen langer dan drie uur na elkaar te laten parkeren."}],"actor":{"text":"Whoever parks vehicles or trailers on the public road in Flanders, for example a company's site trailers, heavy trucks or signed vans.","evidenceIds":["e1"]},"action":{"text":"Does not leave the listed vehicles parked on the public road beyond the stated consecutive durations.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"The eight-hour limit for vehicles above 7.5 tonnes in built-up areas does not apply where sign E9 (with or without sub-sign) is placed.","evidenceIds":["e3"]}],"quantities":[{"text":"Trailers and vehicles that can no longer drive: 24 consecutive hours; vehicles and combinations above 7.5 t maximum authorised mass in built-up areas: eight hours; advertising vehicles: three hours.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Whether a van with company lettering is a 'reclamevoertuig' (advertising vehicle) depends on the definition in the royal decree of 3 June 2024, not read. A municipal occupation permit for a trailer or container on the road is governed by other rules, not read.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3e599a14-74a4-4a18-8af9-e2880215f5a4

- inputSha256: `7b874a3d0f230956a57db9e50234c388a79262b2be9c4e7b9ad6fb876c64ffbd`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-408546f03c1f8cc302c87c54 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-bf9c4c7d1ef43d4e9de7ff64 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ec423a4ba8dc35193e783f2f (context), flemish-traffic-regulation-government-decree-2024-07-19/p-bd6762ca3144d028b8f36710 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-620a91b8a870e2da896bd3db (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9ba32058bcccd687d87b4572 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3e599a14-74a4-4a18-8af9-e2880215f5a4","kind":"obligation","title":"Flemish traffic regulation arts. 30 and 40 (from 1 June 2027): a vehicle's load is arranged so that under normal conditions it cannot hinder the driver's view, endanger anyone, damage the road, structures or property, drag or fall on the road, upset the vehicle's stability or hide lights, reflectors and number plate; long pieces are fastened together and to the vehicle, securing means are in good condition and used correctly and tightly, the driver prevents noise from the load, open doors are fixed within the vehicle outline; on breach of arts. 30-34 or 39, or of the maximum mass rules, the driver must unload, unhitch or put away the vehicle at the nearest place, otherwise it is detained","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"De lading van een voertuig is zodanig geschikt dat ze bij normale omstandigheden aan al de volgende voorwaarden voldoet:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan de zichtbaarheid van de bestuurder niet hinderen;"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan geen gevaar vormen voor de bestuurder, de vervoerde personen en de andere weggebruikers;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan niet op de openbare weg slepen of vallen;"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Als de lading uit lange stukken bestaat, worden die stukken onderling en ook aan het voertuig zo stevig vastgemaakt dat ze bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Al wat wordt gebruikt om de lading vast te maken of te beschutten, is in goede staat en wordt correct gebruikt.\nElk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil of een net, omsluit de lading nauw."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-620a91b8a870e2da896bd3db","quote":"Art. 40. Bij overtreding van de bepalingen, vermeld in artikel 30 tot en met 34 en artikel 39, moet de bestuurder het voertuig afladen, uitspannen of bergen in de dichtstbijzijnde plaats. Als de bestuurder het voormelde gebod niet naleeft, wordt het voertuig opgehouden."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-620a91b8a870e2da896bd3db","quote":"Het eerste lid geldt ook bij overtreding van de bepalingen over het hoogste toegelaten gewicht of het gewicht in beladen toestand van de voertuigen, vermeld in koninklijk besluit van 15 maart 1968."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."}],"actor":{"text":"Drivers (and those who load) vans, trucks and trailers carrying materials, tools or waste.","evidenceIds":["e1","e8"]},"action":{"text":"Arrange and secure the load so that it meets the art. 30 conditions, with long pieces fastened and securing means in good condition, used correctly and enclosing the load tightly.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Road-network supervision, inspection and maintenance vehicles are exempt from arts. 30-34 where incompatible with the nature or use of the vehicle.","evidenceIds":["e9"]}],"timing":[{"text":"On a breach of arts. 30-34 or 39, or of the maximum or laden mass rules, the driver must unload, unhitch or put away the vehicle ('afladen, uitspannen of bergen') at the nearest place; otherwise it is detained.","evidenceIds":["e7","e8"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Only some of the six § 1 conditions are quoted; §§ 4-6 (noise, open doors, extendable supports) were read and are summarised in the title. Art. 38 (removal of vehicle and load by a competent person at the driver's cost) was read as context.","A vehicle checklist in Flie could remind drivers of load securing; it cannot verify the load.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43

- inputSha256: `fcdcad8b5bbd0e9c983435119b1ec23c36ec453ccc25514e46e825b03f304776`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-003eca83c7e198d963db56df (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b7cb2155b23c965f37f6604c (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9edebcbea145579c61781777 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-b2ce302adbbd2f976e6f4d26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43","kind":"obligation","title":"Flemish traffic regulation arts. 14-15 (from 1 June 2027): limited parking time applies only where sign E9 with the parking-disc symbol (M25) is placed, singly or zonally, and unless the signs say otherwise on working days (every day except Sundays and statutory public holidays) from 9:00 to 18:00 for at most two hours; cars and other listed motor vehicles then display a parking disc on the inside of the windscreen set to the mark after the arrival time, may not change it while parked, and leave when the authorised time expires","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"Art. 14. De beperkte parkeertijd geldt alleen:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van de parkeerschijf (M25);"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"Tenzij afwijkende voorwaarden zijn aangebracht op de signalisatie, geldt de beperkte parkeertijd op werkdagen van 9 uur tot 18 uur en voor een maximum vergunde parkeerduur van twee uur."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"In het tweede lid wordt verstaan onder werkdag: elke dag, uitgezonderd zondag en de wettelijke feestdagen"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"is het parkeren van auto's, vierwielige bromfietsen en drie- en vierwielers met motor alleen toegestaan als op het voertuig een parkeerschijf is aangebracht.\nDe parkeerschijf wordt duidelijk zichtbaar op de binnenkant van de voorruit aangebracht."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"plaatst de bestuurder de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.\nDe aanduidingen van de parkeerschijf mogen niet worden gewijzigd voor het voertuig de parkeerplaats heeft verlaten."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Het voertuig verlaat de parkeerplaats uiterlijk bij het verstrijken van de vergunde parkeerduur."}],"actor":{"text":"Drivers of cars, four-wheeled mopeds and motorised three- and four-wheelers, including company vans parked near a site.","evidenceIds":["e5"]},"action":{"text":"Display a correctly set parking disc on the inside of the windscreen and leave by the end of the authorised parking time.","evidenceIds":["e5","e6","e7"]},"conditions":[{"text":"Only at places or in zones marked by sign E9 with the parking-disc symbol M25.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Different conditions shown on the signs replace the default hours and duration.","evidenceIds":["e3"]}],"timing":[{"text":"Default: working days (every day except Sundays and statutory public holidays) 9:00-18:00, maximum two hours.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Art. 16 (special arrangements for holders of a municipal parking card) and arts. 18-20 (paid parking) were read as context; municipal parking regulations and contractor parking permits are not covered.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-659d6326-0e96-4d4c-9ad9-f20680af6659

- inputSha256: `220e8703f01653f504bfacf10262134a37791e313c4f62e6969edfbce3fa8d2c`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-f413d856f734ec9454a17a89 (context), flemish-exceptional-transport-road-protection-decree-2013/p-b532059e6d54b9b4ddcafe63 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-d29ffd2058d82c605b74d2fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-659d6326-0e96-4d4c-9ad9-f20680af6659","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 6: a police escort is required for driving against traffic on roads with a limit above 70 km/h, crossing the central reservation of a motorway or four-lane road, stopping oncoming or same-direction traffic on roads above 70 km/h, or crossing a bridge on a motorway or four-lane road with a limit above 70 km/h when the permit prescribes an 'overschrijding' of at most 5 km/h (read here as crossing the bridge at no more than 5 km/h); the escort request is filed with the police at least four working days before departure with a copy of the first page of the permit; a schedule the user cannot keep is reported to the police at once, and if the escort cannot be reorganised the same day a new request is needed and the transport is postponed","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-b532059e6d54b9b4ddcafe63","quote":"voor het rijden in tegengestelde zin van het verkeer op openbare wegen waar de toegelaten maximumsnelheid meer dan 70 km per uur bedraagt;"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-b532059e6d54b9b4ddcafe63","quote":"voor het oversteken van de opening in de middenberm van een autosnelweg of van een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee zijn bestemd voor elke rijrichting;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-b532059e6d54b9b4ddcafe63","quote":"als tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid meer dan 70 km per uur bedraagt;"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-b532059e6d54b9b4ddcafe63","quote":"om een brug over te rijden op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee zijn bestemd voor elke richting en waarop de maximaal toegelaten snelheid hoger is dan 70 km per uur, als de vergunning een overschrijding van maximaal 5 km per uur voorschrijft."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-b532059e6d54b9b4ddcafe63","quote":"De aanvraag tot begeleiding wordt minstens vier werkdagen voor het vertrek van het vervoer ingediend bij de betrokken politiedienst. Bij de aanvraag is altijd een kopie gevoegd van het eerste blad van de vergunning."},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-b532059e6d54b9b4ddcafe63","quote":"Als de voorgestelde uurregeling door de gebruiker niet kan worden gerespecteerd, brengt hij de betrokken politiedienst onmiddellijk daarvan op de hoogte. Als de begeleiding niet dezelfde dag kan worden gereorganiseerd, is een nieuwe aanvraag nodig en wordt het vervoer uitgesteld."}],"actor":{"text":"User (gebruiker) of the exceptional transport.","evidenceIds":["e5","e6"]},"action":{"text":"Arrange a police escort in the listed situations and request it in time.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Copy of the first page of the permit with the request; the user reports a schedule it cannot keep to the police at once; if the escort cannot be reorganised the same day, a new request is needed and the transport is postponed.","evidenceIds":["e5","e6"]}],"timing":[{"text":"At least four working days before departure.","evidenceIds":["e5"]}],"quantities":[{"text":"70 km/h; 5 km/h (the speed the permit prescribes for the bridge crossing).","evidenceIds":["e1","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Art. 6, § 1, 4° says 'als de vergunning een overschrijding van maximaal 5 km per uur voorschrijft'. 'Overschrijding' can mean exceeding or crossing; in a provision on crossing a bridge it is read here as the permit prescribing a crossing at no more than 5 km/h, not a speed excess. No French text of this Flemish decree is archived to confirm the reading; the federal royal decree of 2010 (exceptional-vehicles-royal-decree-2010) uses the same Dutch wording.","The police service sets the escort modalities. Flie could show the four-working-day lead time in a transport plan but cannot book escorts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-701232c8-d32c-4d21-894b-ed1a1836671c

- inputSha256: `3f4c68209b3376ea684eefd85ae31f2eb8ef466d7af6f1aa10d2a5b80a831805`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-d29ffd2058d82c605b74d2fb (cited), flemish-exceptional-transport-road-protection-decree-2013/p-fffbe15065f518d591668aab (cited), flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-b532059e6d54b9b4ddcafe63 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-701232c8-d32c-4d21-894b-ed1a1836671c","kind":"threshold","title":"Flemish decree of 20 December 2013 on exceptional transport, arts. 6/1 and 7: one escort vehicle with a traffic coordinator is needed above 30 m length (up to 35 m), 3.50 m width (up to 4.50 m) or 90 t; two escort vehicles above 35 m (up to 40 m), 4.50 m width (up to 5.00 m), 4.80 m height, 180 t, for police-escort movements, stopping traffic on roads up to 70 km/h or restricted speed on motorways; three above 40 m, 5.00 m width or for bridge crossings with extra vehicles or temporary bridges; escort is done by a recognised escort company with recognised escorts and liability insurance","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 35,00 meter en kleiner dan of gelijk aan 40,00 meter;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig rijdt over een brug met behulp van bijkomende voertuigen of met behulp van voorlopige bruggen."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Het begeleidingsvoertuig rijdt vooraan in het konvooi."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze is erkend als begeleidingsonderneming uitzonderlijk vervoer"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"In uitzonderlijke omstandigheden mag er van paragraaf 1, tweede lid, paragraaf 2, tweede lid, en paragraaf 3, tweede lid, worden afgeweken"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,50 meter;"},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de massa is groter dan 90,000 ton."},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de massa is groter dan 180,000 ton;"},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 40,00 meter;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 4,50 meter en kleiner dan of gelijk aan 5,00 meter;"},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 5,00 meter;"},{"id":"e13","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze werkt met begeleiders die een erkenning begeleider uitzonderlijk vervoer hebben conform het voormelde besluit of een gelijkwaardige erkenning uit een ander gewest;"},{"id":"e14","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze beschikt over een passende verzekering burgerrechtelijke aansprakelijkheid als vermeld in artikel 3 van het voormelde besluit."},{"id":"e15","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de hoogte is groter dan 4,80 meter;"},{"id":"e16","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig voert een van de bewegingen uit, vermeld in artikel 6,"},{"id":"e17","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;"},{"id":"e18","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig rijdt met een beperkte snelheid op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting en waar de toegelaten maximale snelheid meer dan 70 km per uur bedraagt."}],"actor":{"text":"User of the exceptional transport and the recognised escort company.","evidenceIds":["e5"]},"action":{"text":"Provide one, two or three escort vehicles according to the thresholds.","evidenceIds":["e1","e7","e8","e2","e11","e15","e16","e17","e18","e9","e10","e12","e3"]},"conditions":[{"text":"Escort vehicle position: front, or rear on motorways and four-lane roads.","evidenceIds":["e4"]},{"text":"Escort only by a recognised escort company with recognised escorts and insurance (art. 6/1, since 1 April 2022).","evidenceIds":["e5","e13","e14"]}],"exceptions":[{"text":"Positions may be changed in exceptional circumstances for safety.","evidenceIds":["e6"]}],"quantities":[{"text":"30/35/40 m; 3.50/4.50/5.00 m; 4.80 m; 90/180 t.","evidenceIds":["e1","e2","e10","e7","e11","e15","e12","e8","e9"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Art. 6/1 (recognised escort companies, in force 1 April 2022 per the archive note) is outside the assigned passages and used as context.","Art. 12 lets an agricultural vehicle within stated limits be signalled by a single warning vehicle instead, by way of derogation from art. 7 (except § 2, 5° to 7°); not covered here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-7faacbf9-6c11-48bb-bd1b-800657e38c73

- inputSha256: `7005fc323561b1c1cdbe861ad3d169a6a860adf6958d31886fa384ec13d0e458`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-43a4cc8debde5071700aefd4 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-92c9ad906efad00ad0dd33cf (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-d0cdfd9a164ab489ccbd2360 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7faacbf9-6c11-48bb-bd1b-800657e38c73","kind":"threshold","title":"Flemish traffic regulation art. 44 (from 1 June 2027): on bridges, drivers of vehicles and combinations with a maximum authorised mass above 7.5 tonnes keep a distance of at least 15 metres between each other","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-92c9ad906efad00ad0dd33cf","quote":"Art. 44. Op bruggen houdt de bestuurders van voertuigen en slepen met een maximale toegelaten massa van meer dan 7,5 ton, onderling een afstand van ten minste 15 meter."}],"actor":{"text":"Drivers of vehicles and combinations with a maximum authorised mass above 7.5 tonnes (for example trucks travelling in convoy to a site).","evidenceIds":["e1"]},"action":{"text":"Keep at least 15 metres between each other on bridges.","evidenceIds":["e1"]},"quantities":[{"text":"Above 7.5 t maximum authorised mass; at least 15 m apart.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef

- inputSha256: `3f8c3b5a7e00b8b463233eba4a71f070a93f3d6f4b8a6e33abdbabfd236ac736`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-c29bf470229fe4df0787f386 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, arts. 8-10: the traffic coordinator, named in writing by the user, leads the convoy, follows the route and permit conditions, reports obstacles to be removed to the road manager in time, checks before departure that vehicles and convoy match the permit (except weighing) and gives the departure signal only then; the coordinator or escort may stop cross traffic at junctions, hold traffic at red lights until the convoy clears, stop traffic on roads up to 70 km/h and prevent overtaking","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Met uitzondering van het wegen van de massa's controleert de verkeersco"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken."},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"rdinator heeft de algemene leiding van het konvooi."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"rdinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit."},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"rdinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning."},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;"}],"actor":{"text":"Traffic coordinator designated in writing by the user, and escorts.","evidenceIds":["e1"]},"action":{"text":"Lead the convoy, check vehicles against the permit before departure, report obstacles and regulate traffic as allowed.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Departure signal only once the pre-departure checks are met.","evidenceIds":["e4"]},{"text":"Before departure the coordinator checks that vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing, that the technical characteristics match the permit.","evidenceIds":["e8","e9"]},{"text":"The coordinator or escort is empowered (not obliged) to stop cross traffic at uncontrolled junctions, hold traffic stopped by a red light until the convoy has cleared the junction, stop traffic on roads with a limit of at most 70 km/h, and prevent overtaking.","evidenceIds":["e10","e11"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Several quotes start after the garbled \"ö\" of \"verkeerscoördinator\" in the extraction.","Recognition of the coordinator (art. 11) is outside the assigned passages.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-be9bc141-2892-4625-8d3e-d017e040d40e

- inputSha256: `baee2608c96adf8d727f855663e6401ebd4ed6995574d2e59b1a7b8a24f97c0b`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (context), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be9bc141-2892-4625-8d3e-d017e040d40e","kind":"exception","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 13: an exceptional transport may leave the imposed route over at most 5 km as the crow flies between the actual start point or end point and the route, or over at most 5 km in total for force majeure or an unforeseeable obstacle blocking passage for at least six hours, provided axle loads stay within 7.5 t per metre per axle group and 12 t per axle, no structures with an opening over 4.5 m or length over 5 m are crossed, prohibition signs are respected, speed is at most 30 km/h, the route is reconnoitred with a written or graphic description, the vehicle is alone on visible structures and all permit conditions are kept","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"over een afstand van maximaal vijf kilometer in vogelvlucht tussen het werkelijke vertrekpunt en de opgelegde reisweg;"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"over een totale afstand van maximaal vijf kilometer via andere wegen in geval van overmacht of van een hindernis die niet te voorzien is bij de verkenning en die de doorgang van het uitzonderlijk vervoer onmogelijk maakt gedurende een periode van minimaal zes uur."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"de aslasten blijven beperkt tot 7,5 ton per meter per asgroep en de aslasten per as bedragen niet meer dan 12 ton."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"er worden geen kunstwerken overreden met een opening van meer dan 4,5 meter of waarvan de totale lengte meer dan 5 meter bedraagt;"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"de maximale snelheid van het transport bedraagt 30 km per uur over het hele traject als afgeweken wordt van de opgelegde reisweg;\n5"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"het traject wordt vooraf verkend en er wordt een schriftelijke of grafische wegbeschrijving opgemaakt;"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"ook op de afwijkende reisweg worden alle vergunningsvoorwaarden nageleefd. Eisen in de vergunning die strenger zijn dan de eisen, vermeld in dit artikel, blijven onverminderd gelden."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"over een afstand van maximaal vijf kilometer in vogelvlucht tussen de opgelegde reisweg en het werkelijke eindpunt;"},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"verbodstekens betreffende onder meer maximale massa, maximale hoogte en maximale breedte worden gerespecteerd;"},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"het uitzonderlijk voertuig bevindt zich op de zichtbare kunstwerken zonder andere voertuigen;"}],"actor":{"text":"User and driver of an exceptional transport with an imposed route.","evidenceIds":["e1"]},"action":{"text":"Deviate from the imposed route only within the listed limits and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Axle loads, structures, prohibition signs, 30 km/h, reconnaissance with a written or graphic route description, the vehicle alone on visible structures, permit conditions.","evidenceIds":["e3","e4","e5","e6","e7","e9","e10"]}],"quantities":[{"text":"5 km; 6 hours; 7.5 t/m; 12 t; 4.5 m; 5 m; 30 km/h.","evidenceIds":["e1","e2","e3","e4","e5","e8"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Typical construction use: reaching a site that lies off the imposed route. Flie cannot verify axle loads or structures.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e5a094e3-91fe-4a62-93a4-846724783c13

- inputSha256: `eeb34b8f42066b3df49d34abccd7e247382b4dc9d87979c270e5dd8f568c4c08`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-ac17452fcd30e8060910dc69 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-408546f03c1f8cc302c87c54 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-bf9c4c7d1ef43d4e9de7ff64 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e5a094e3-91fe-4a62-93a4-846724783c13","kind":"obligation","title":"Flemish traffic regulation art. 29 (from 1 June 2027): vehicles carrying dangerous goods under the ADR that must display an orange plate, other than nuclear substances, explosives or animal substances dangerous to the population, use the motorway except in case of necessity","jurisdiction":"BE-VLG","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-408546f03c1f8cc302c87c54","quote":"Art. 29. Voertuigen die gevaarlijke goederen, met uitsluiting van nucleaire stoffen, explosieven of dierlijke stoffen die een gevaar vormen voor de bevolking, vervoeren als vermeld in het Europees Verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg (A.D.R.) en de bijlagen ervan"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-408546f03c1f8cc302c87c54","quote":"en die krachtens dat Verdrag of krachtens verordeningsbepalingen van intern recht voorzien moeten zijn van een oranje bord, volgen, behalve in geval van noodzaak, de autosnelweg."}],"actor":{"text":"Drivers of vehicles that must display an orange plate under the ADR or Belgian rules (for example when carrying fuel or gas above the ADR exemption thresholds).","evidenceIds":["e1","e2"]},"action":{"text":"Follow the motorway, except in case of necessity.","evidenceIds":["e2"]},"conditions":[{"text":"The vehicle carries ADR dangerous goods and must display an orange plate.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Nuclear substances, explosives and animal substances dangerous to the population are excluded from this article.","evidenceIds":["e1"]},{"text":"Necessity allows leaving the motorway.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Whether a contractor's load (fuel can, gas bottles) needs an orange plate is decided by the ADR exemptions (for example small quantities), not examined here. 'Necessity' is not defined; reaching a site off the motorway presumably qualifies, but that is an assumption.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748

- inputSha256: `7dd1426ec61d83e935c338a7f6f34e58d493efa009393aaa478c4d16d060cdc4`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-880abcc80da75f93798b6a94 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-687b9e156e44b1b8bedb8d59 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-003eca83c7e198d963db56df (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748","kind":"threshold","title":"Flemish traffic regulation art. 12 (from 1 June 2027): by vehicle type the speed is limited to 90 km/h for vehicles and combinations with a maximum authorised mass above 3.5 tonnes, and, for vehicles with cushion, elastic or rigid tyres or without suspension by construction, to the limit in the royal decree of 15 March 1968 or otherwise 40 km/h, even where a sign allows more; 25 km/h applies to vehicles using an emergency or only the auxiliary coupling; art. 47 exempts road-network supervision, inspection and maintenance vehicles where incompatible with their use","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"90 km/u, voor voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton en voor autobussen;"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"de grens, vermeld in het koninklijk besluit van 15 maart 1968, of, als die grens ontbreekt, tot 40 km/u voor de voertuigen met cushionbanden, met elastische of onbuigzame banden, en voor de voertuigen die naar bouw en oorsprong niet met een ophanging zijn uitgerust."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"Als een verkeersbord een hogere snelheid toelaat, blijven de snelheidsbeperkingen, vermeld in het eerste lid, van toepassing."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"De snelheid is beperkt tot 25 km/u:"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"voor voertuigen die een noodkoppeling of alleen de hulpkoppeling gebruiken;"},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."}],"actor":{"text":"Drivers of heavy vehicles (above 3.5 tonnes maximum authorised mass), of vehicles without suspension or with cushion, elastic or rigid tyres, and of towed combinations.","evidenceIds":["e1","e2"]},"action":{"text":"Keep to the vehicle-type speed limit, even where a sign allows a higher speed.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Vehicles for supervision, inspection and maintenance of the road network are exempt where the limit is incompatible with the nature or use of the vehicle.","evidenceIds":["e6"]}],"quantities":[{"text":"90 km/h above 3.5 t maximum authorised mass; the 1968 technical-decree limit or 40 km/h for vehicles without suspension or with cushion, elastic or rigid tyres; 25 km/h with an emergency or only the auxiliary coupling.","evidenceIds":["e1","e2","e4","e5"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Arts. 8-10 (general limits outside and inside built-up areas) and points 1°, 3° and 4° of art. 12 § 1 (coaches, mopeds) were read as context and are not claimed. Whether a given building machine is a 'vehicle without suspension' depends on the 1968 technical decree, not read.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-traffic-regulation-government-decree-2024-07-19 p-b2ce302adbbd2f976e6f4d26 (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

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

### flemish-traffic-regulation-government-decree-2024-07-19 p-408546f03c1f8cc302c87c54 (cited by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
Art. 29. Voertuigen die gevaarlijke goederen, met uitsluiting van nucleaire stoffen, explosieven of dierlijke stoffen die een gevaar vormen voor de bevolking, vervoeren als vermeld in het Europees Verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg (A.D.R.) en de bijlagen ervan, ondertekend te Genève op 30 september 1957, en die krachtens dat Verdrag of krachtens verordeningsbepalingen van intern recht voorzien moeten zijn van een oranje bord, volgen, behalve in geval van noodzaak, de autosnelweg.
HOOFDSTUK 4. - Lading en massa's van de voertuigen
Afdeling 1. - Algemene voorschriften
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-bf9c4c7d1ef43d4e9de7ff64 (cited by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-e5a094e3-91fe-4a62-93a4-846724783c13)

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

### flemish-traffic-regulation-government-decree-2024-07-19 p-ec423a4ba8dc35193e783f2f (context by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4)

```text
Art. 31. De ladingen van graangewassen, vlas, stro, paarden- of veevoeder in bulk of in balen, worden overdekt met een dekzeil of met een net.
Zijn vrijgesteld van het gebod, vermeld in het eerste lid:
1° het vervoer binnen een straal van 25 km van de plaats van de lading, als dat vervoer niet langs een autosnelweg geschiedt;
2° het vervoer van ladingen die niet stuiven of waaien.
Afdeling 2. - Afmetingen van de lading
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-bd6762ca3144d028b8f36710 (context by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4)

```text
Art. 39. De massa van een door een fiets getrokken aanhangwagen bedraagt maximaal 80 kg, lading en passagiers inbegrepen.
In afwijking van het eerste lid kan een aanhangwagen met een massa van meer dan 80 kg worden gebruikt, als die aanhangwagen beschikt over een remsysteem dat automatisch in werking treedt als de fietser remt.
Afdeling 6. - Immobilisatie van het voertuig
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-620a91b8a870e2da896bd3db (cited by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4)

```text
Art. 40. Bij overtreding van de bepalingen, vermeld in artikel 30 tot en met 34 en artikel 39, moet de bestuurder het voertuig afladen, uitspannen of bergen in de dichtstbijzijnde plaats. Als de bestuurder het voormelde gebod niet naleeft, wordt het voertuig opgehouden.
Het eerste lid geldt ook bij overtreding van de bepalingen over het hoogste toegelaten gewicht of het gewicht in beladen toestand van de voertuigen, vermeld in koninklijk besluit van 15 maart 1968.
HOOFDSTUK 5. - Voorschriften ter bescherming van de weginfrastructuur
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9ba32058bcccd687d87b4572 (context by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4)

```text
Art. 41. Om de staat van de weg niet nadelig te beïnvloeden:
1° nemen weggebruikers alle nodige maatregelen;
2° passen bestuurders hun rijgedrag aan;
3° zijn de voertuigen in overeenstemming met de bepalingen, vermeld in artikel 58 en 59.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-dea17de37332e2a51b18339c (context by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 46. De aanhangwagens die worden getrokken door een fiets en worden gebruikt in het kader van pilootprojecten voor het goederenvervoer, mogen een breedte hebben van maximaal 1,20 meter.
Afdeling 2. - Voertuigen voor toezicht, controle en onderhoud van het wegennet
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-0b92dc41e6055b2e204862a2 (cited by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Afdeling 3. - Prioritaire voertuigen en voertuigen van bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-65e16fc07833258e45481ac0 (context by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 48. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-003eca83c7e198d963db56df (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 13. Als een motorfietser sneller rijdt tussen twee rijstroken of files dan de voertuigen die stoppen of traag rijden in die rijstroken of files, rijdt de motorfietser niet sneller dan 50 km/u en is het snelheidsverschil tussen de motorfietser en de voertuigen die zich in die rijstroken of files bevinden, niet meer dan 20 km/u.
Afdeling 3. - Parkeren met beperkte parkeertijd, betalend parkeren en parkeren op voorbehouden plaatsen
Onderafdeling 1. - Parkeren met beperkte parkeertijd
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b7cb2155b23c965f37f6604c (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 14. De beperkte parkeertijd geldt alleen:
1° op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van de parkeerschijf (M25);
2° binnen een zone afgebakend door verkeersborden E9 met zonale geldigheid, die zijn aangevuld met het symbool van de parkeerschijf (M25).
Tenzij afwijkende voorwaarden zijn aangebracht op de signalisatie, geldt de beperkte parkeertijd op werkdagen van 9 uur tot 18 uur en voor een maximum vergunde parkeerduur van twee uur.
In het tweede lid wordt verstaan onder werkdag: elke dag, uitgezonderd zondag en de wettelijke feestdagen, vermeld in artikel 1, eerste lid, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9edebcbea145579c61781777 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 15. § 1. Als de beperkte parkeertijd geldt, is het parkeren van auto's, vierwielige bromfietsen en drie- en vierwielers met motor alleen toegestaan als op het voertuig een parkeerschijf is aangebracht.
De parkeerschijf wordt duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerschijf op het voorste gedeelte van het voertuig aangebracht.
§ 2. Als de beperkte parkeertijd geldt, plaatst de bestuurder de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.
De aanduidingen van de parkeerschijf mogen niet worden gewijzigd voor het voertuig de parkeerplaats heeft verlaten.
Het is verboden om onjuiste aanduidingen op de parkeerschijf te laten verschijnen.
§ 3. Het voertuig verlaat de parkeerplaats uiterlijk bij het verstrijken van de vergunde parkeerduur.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-f413d856f734ec9454a17a89 (context by lk-659d6326-0e96-4d4c-9ad9-f20680af6659)

```text
Art. 5. Er zijn twee types van vergunningen :
1° de langlopende, permanente vergunning die slaat op :
a) de vergunning zonder opgelegde reiswegen, afgeleverd aan het uitzonderlijk voertuig van categorie 1, met een geldigheidsduur van maximaal vijf jaar;
b) de vergunning met opgelegde reiswegen, afgeleverd aan het uitzonderlijk voertuig van categorie 2, met een geldigheidsduur van maximaal één jaar;
2° de kortlopende tijdelijke vergunning die slaat op :
a) de vergunning met opgelegde reiswegen, afgeleverd aan het uitzonderlijk voertuig van categorie 3, met een geldigheidsduur van maximaal vier maanden;
b) de vergunning met opgelegde reiswegen, afgeleverd aan het uitzonderlijk voertuig van categorie 4, met een geldigheidsduur van maximaal twee maanden.
HOOFDSTUK 3. - Begeleiding van het uitzonderlijk vervoer
Afdeling 1. - Begeleiding door een politiedienst
```

### flemish-exceptional-transport-road-protection-decree-2013 p-b532059e6d54b9b4ddcafe63 (cited by lk-659d6326-0e96-4d4c-9ad9-f20680af6659, lk-701232c8-d32c-4d21-894b-ed1a1836671c)

```text
Art. 6. § 1. Begeleiding door een politiedienst is verplicht :
1° voor het rijden in tegengestelde zin van het verkeer op openbare wegen waar de toegelaten maximumsnelheid meer dan 70 km per uur bedraagt;
2° voor het oversteken van de opening in de middenberm van een autosnelweg of van een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee zijn bestemd voor elke rijrichting;
3° als tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid meer dan 70 km per uur bedraagt;
4° om een brug over te rijden op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee zijn bestemd voor elke richting en waarop de maximaal toegelaten snelheid hoger is dan 70 km per uur, als de vergunning een overschrijding van maximaal 5 km per uur voorschrijft.
§ 2. De modaliteiten van de begeleiding worden bepaald door de betrokken politiedienst.
De aanvraag tot begeleiding wordt minstens vier werkdagen voor het vertrek van het vervoer ingediend bij de betrokken politiedienst. Bij de aanvraag is altijd een kopie gevoegd van het eerste blad van de vergunning.
Als de voorgestelde uurregeling door de gebruiker niet kan worden gerespecteerd, brengt hij de betrokken politiedienst onmiddellijk daarvan op de hoogte. Als de begeleiding niet dezelfde dag kan worden gereorganiseerd, is een nieuwe aanvraag nodig en wordt het vervoer uitgesteld.
Afdeling 2. [1 - Begeleiding door een begeleidingsonderneming]1
----------
(1)<BVR 2020-10-30/20, art. 36, 003; Inwerkingtreding : 01-04-2022>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 37, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-d29ffd2058d82c605b74d2fb (cited by lk-659d6326-0e96-4d4c-9ad9-f20680af6659, lk-701232c8-d32c-4d21-894b-ed1a1836671c)

```text
Art. 6/1. [1 In de gevallen en onder de voorwaarden, vermeld in artikel 7 van dit besluit, mag de begeleiding van het uitzonderlijk vervoer alleen worden uitgevoerd door een onderneming die voldoet aan al de volgende voorwaarden:
1° ze is erkend als begeleidingsonderneming uitzonderlijk vervoer conform het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer of beschikt over een gelijkwaardige erkenning uit een ander gewest;
2° ze werkt met begeleiders die een erkenning begeleider uitzonderlijk vervoer hebben conform het voormelde besluit of een gelijkwaardige erkenning uit een ander gewest;
3° ze beschikt over een passende verzekering burgerrechtelijke aansprakelijkheid als vermeld in artikel 3 van het voormelde besluit.]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 37, 003; Inwerkingtreding : 01-04-2022>
Onderafdeling 2. [1 Begeleidingsvoertuigen]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 38, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-fffbe15065f518d591668aab (cited by lk-701232c8-d32c-4d21-894b-ed1a1836671c)

```text
Art. 7. § 1. Eén begeleidingsvoertuig met verkeerscoördinator is noodzakelijk als het uitzonderlijk voertuig voldoet aan minstens een van de volgende voorwaarden :
1° de lengte is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
2° de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,50 meter;
3° de massa is groter dan 90,000 ton.
Het begeleidingsvoertuig rijdt vooraan in het konvooi. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, rijdt het begeleidingsvoertuig achteraan.
§ 2. Twee begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden :
1° de lengte is groter dan 35,00 meter en kleiner dan of gelijk aan 40,00 meter;
2° de breedte is groter dan 4,50 meter en kleiner dan of gelijk aan 5,00 meter;
3° de hoogte is groter dan 4,80 meter;
4° de massa is groter dan 180,000 ton;
5° het uitzonderlijk voertuig voert een van de bewegingen uit, vermeld in artikel 6, § 1;
6° tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
7° het uitzonderlijk voertuig rijdt met een beperkte snelheid op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting en waar de toegelaten maximale snelheid meer dan 70 km per uur bedraagt.
Een begeleidingsvoertuig rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen beide begeleidingsvoertuigen achteraan rijden.
§ 3. Drie begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden :
1° de lengte is groter dan 40,00 meter;
2° de breedte is groter dan 5,00 meter;
3° het uitzonderlijk voertuig rijdt over een brug met behulp van bijkomende voertuigen of met behulp van voorlopige bruggen.
Een van de begeleidingsvoertuigen rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen de drie begeleidingsvoertuigen achteraan rijden.
§ 4. In uitzonderlijke omstandigheden mag er van paragraaf 1, tweede lid, paragraaf 2, tweede lid, en paragraaf 3, tweede lid, worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-622e3560f43484b167742bcf (context by lk-701232c8-d32c-4d21-894b-ed1a1836671c, lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Onderafdeling 3. [1 Verkeerscoördinator en begeleider]1
----------
(1)<BVR 2020-10-30/20, art. 39, 003; Inwerkingtreding : 01-04-2022>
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

### flemish-exceptional-transport-road-protection-decree-2013 p-c29bf470229fe4df0787f386 (cited by lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Art. 8. De verkeerscoördinator heeft de algemene leiding van het konvooi. Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker. Hij treft alle maatregelen die nodig zijn voor het goede verloop van de tocht. Hij geeft richtlijnen aan de bestuurders van de andere voertuigen van het konvooi.
De begeleider werkt volgens de richtlijnen van de verkeerscoördinator.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2d2b5e550fd4aa1f77c7d719 (cited by lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Art. 9. De verkeerscoördinator is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden.
Voor het vertrek gaat de verkeerscoördinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit. Met uitzondering van het wegen van de massa's controleert de verkeerscoördinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning.
Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8eb248211980f1f29b602aba (cited by lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Art. 10. De verkeerscoördinator of begeleider waakt over het goede verloop van de tocht en geeft aan de weggebruikers de nodige aanwijzingen om de verkeersinfrastructuur te beschermen en om de doortocht van het uitzonderlijk vervoer te vergemakkelijken.
De verkeerscoördinator of begeleider is bevoegd om :
1° op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;
2° op kruispunten waar het verkeer geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;
3° tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
4° het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8db9db0dceb81639ba56fbd9 (context by lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Art. 11.[1 Een verkeerscoördinator van een konvooi als vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 1 of type 2 als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest.
Een verkeerscoördinator of een begeleider van een ander konvooi dan het konvooi, vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 2, als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest.
Een begeleider of verkeerscoördinator als vermeld in het eerste en tweede lid, kan op elk moment een geldige legitimatiekaart voorleggen bij het uitvoeren van zijn activiteiten als begeleider of verkeerscoördinator.]1
----------
(1)<BVR 2020-10-30/20, art. 40, 003; Inwerkingtreding : 01-04-2022>
Afdeling 3. [1 - Specifieke voorschriften voor landbouwvoertuigen]1
----------
(1)<BVR 2020-10-30/20, art. 41, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5735a62f2d011337dc9263ea (context by lk-be9bc141-2892-4625-8d3e-d017e040d40e)

```text
Art. 12. § 1. In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet :
1° het is een uitzonderlijk voertuig als vermeld in het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport, waarvan de lengte kleiner is dan of gelijk is aan 27,00 meter, de breedte groter is dan 3,50 meter maar kleiner is dan of gelijk is aan 4,25 meter, en de hoogte en de massa's voldoen aan de bepalingen van het algemeen reglement op de politie van het wegverkeer en het technisch reglement;
2° het is een uitzonderlijk voertuig waarvan de lading uitsluitend bestaat uit een landbouwmachine of uit landbouwmaterieel.
§ 2. Het waarschuwingsvoertuig rijdt vooraan in het konvooi. Als het landbouwvoertuig echter op een weg rijdt die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor iedere rijrichting, rijdt het waarschuwingsvoertuig achteraan.
In uitzonderlijke omstandigheden mag er van het eerste lid worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
HOOFDSTUK IV. - Afwijken van de reisweg
```

### flemish-exceptional-transport-road-protection-decree-2013 p-22a16a19c987c1fa0c7b6c80 (cited by lk-be9bc141-2892-4625-8d3e-d017e040d40e)

```text
Art. 13. § 1. In de volgende gevallen mag afgeweken worden van de opgelegde reiswegen :
1° over een afstand van maximaal vijf kilometer in vogelvlucht tussen het werkelijke vertrekpunt en de opgelegde reisweg;
2° over een afstand van maximaal vijf kilometer in vogelvlucht tussen de opgelegde reisweg en het werkelijke eindpunt;
3° over een totale afstand van maximaal vijf kilometer via andere wegen in geval van overmacht of van een hindernis die niet te voorzien is bij de verkenning en die de doorgang van het uitzonderlijk vervoer onmogelijk maakt gedurende een periode van minimaal zes uur.
§ 2. De afwijkingen, vermeld in paragraaf 1, zijn alleen toegelaten onder de volgende voorwaarden :
1° de aslasten blijven beperkt tot 7,5 ton per meter per asgroep en de aslasten per as bedragen niet meer dan 12 ton. Een asgroep is een groep assen die minder dan 1,8 meter uit elkaar staan. In een asgroep die bestaat uit precies twee assen die minimaal 1,34 meter uit elkaar staan, mag elk van die assen echter een last hebben van maximaal 12 ton. Een individuele as mag een aslast hebben van maximaal 12 ton. De last van een asgroep wordt als volgt berekend : voor alle assen uit de groep wordt de verhouding gemaakt tussen de grootste aslast in ton per kleinste tussenafstand en de volgende as in meter. Uit al die waarden wordt de grootste waarde genomen. Die waarde moet kleiner zijn dan 7,5 ton per meter;
2° er worden geen kunstwerken overreden met een opening van meer dan 4,5 meter of waarvan de totale lengte meer dan 5 meter bedraagt;
3° verbodstekens betreffende onder meer maximale massa, maximale hoogte en maximale breedte worden gerespecteerd;
4° de maximale snelheid van het transport bedraagt 30 km per uur over het hele traject als afgeweken wordt van de opgelegde reisweg;
5° het traject wordt vooraf verkend en er wordt een schriftelijke of grafische wegbeschrijving opgemaakt;
6° het uitzonderlijk voertuig bevindt zich op de zichtbare kunstwerken zonder andere voertuigen;
7° ook op de afwijkende reisweg worden alle vergunningsvoorwaarden nageleefd. Eisen in de vergunning die strenger zijn dan de eisen, vermeld in dit artikel, blijven onverminderd gelden.
HOOFDSTUK V. - Slotbepalingen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8f82ff2c749227bbb7adc4ae (context by lk-be9bc141-2892-4625-8d3e-d017e040d40e)

```text
Art. 14.Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport[1 ...]1.
[1 Artikel 11, vervangen bij het besluit van de Vlaamse Regering 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, treedt in werking op 1 april 2022.]1
----------
(1)<BVR 2020-10-30/20, art. 42, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ac17452fcd30e8060910dc69 (context by lk-e5a094e3-91fe-4a62-93a4-846724783c13)

```text
Art. 28. De verkoop of het te koop aanbieden van enig voorwerp op de autosnelweg en op de autoweg is verboden, behalve na toelating van de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van die minister.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-880abcc80da75f93798b6a94 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 11. Er wordt stapvoets gereden:
1° in schoolstraten;
2° in voetgangerszones;
3° in speelstraten;
4° in erven;
5° bij het voorbijrijden van een voetganger waarbij de minimumafstand, vermeld in artikel 34, § 2, eerste en tweede lid, van het koninklijk besluit van 3 juni 2024, niet kan worden nageleefd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-687b9e156e44b1b8bedb8d59 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 12. § 1. De snelheid is volgens de aard van het voertuig beperkt tot:
1° 100 km/u, voor autocars die uitgerust zijn met een snelheidsbegrenzer tot 100 km/u en waarvan alle zitplaatsen zijn uitgerust met een veiligheidsgordel;
2° 90 km/u, voor voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton en voor autobussen;
3° 45 km/u voor de bromfietsen klasse B;
4° 25 km/u voor de bromfietsen klasse A en de gemotoriseerde voortbewegingstoestellen;
5° de grens, vermeld in het koninklijk besluit van 15 maart 1968, of, als die grens ontbreekt, tot 40 km/u voor de voertuigen met cushionbanden, met elastische of onbuigzame banden, en voor de voertuigen die naar bouw en oorsprong niet met een ophanging zijn uitgerust.
Als een verkeersbord een hogere snelheid toelaat, blijven de snelheidsbeperkingen, vermeld in het eerste lid, van toepassing.
§ 2. De snelheid is beperkt tot 25 km/u:
1° voor voertuigen die een noodkoppeling of alleen de hulpkoppeling gebruiken;
2° voor de voertuigen, vermeld in artikel 40, § 2, van het koninklijk besluit van 3 juni 2024, als ze meer dan één voertuig trekken.
```

