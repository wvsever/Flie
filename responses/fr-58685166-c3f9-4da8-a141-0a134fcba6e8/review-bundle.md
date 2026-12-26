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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 }
]
```

## lk-06606e95-c01c-449c-804b-c7978491d6fa

- inputSha256: `6e42fa39708aee6cf9abb0cd9e4d38ab5abd09c6710bf211ec21eee813df9e10`
- dependencyDigests: `{"lk-f18b2aac-101e-4421-a04d-9225c4a36db4": "a8f0f96bf52cac96aa3ef582969afae76c58ce6b2440457e4acc2ecfb308d0d1"}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-bd6762ca3144d028b8f36710 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-620a91b8a870e2da896bd3db (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9ba32058bcccd687d87b4572 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-f0f2cf87c1dd2beaea7b65b8 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a164929194ad5925de1c17d5 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-cc9d0a9dc66e79cdca0c12f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06606e95-c01c-449c-804b-c7978491d6fa","kind":"obligation","title":"Flemish traffic regulation art. 40 (from 1 June 2027): on a breach of arts. 30-34 or art. 39 (mass of a bicycle trailer), or of the provisions on the maximum authorised mass or laden mass of vehicles in the royal decree of 15 March 1968, the driver must unload, unhitch or put away the vehicle at the nearest place; if the driver does not comply, the vehicle is detained","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-620a91b8a870e2da896bd3db","quote":"Art. 40. Bij overtreding van de bepalingen, vermeld in artikel 30 tot en met 34 en artikel 39, moet de bestuurder het voertuig afladen, uitspannen of bergen in de dichtstbijzijnde plaats. Als de bestuurder het voormelde gebod niet naleeft, wordt het voertuig opgehouden."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-620a91b8a870e2da896bd3db","quote":"Het eerste lid geldt ook bij overtreding van de bepalingen over het hoogste toegelaten gewicht of het gewicht in beladen toestand van de voertuigen, vermeld in koninklijk besluit van 15 maart 1968."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bd6762ca3144d028b8f36710","quote":"De massa van een door een fiets getrokken aanhangwagen bedraagt maximaal 80 kg, lading en passagiers inbegrepen."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-65e16fc07833258e45481ac0","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a164929194ad5925de1c17d5","quote":"De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."}],"actor":{"text":"The driver of the vehicle in breach, including drivers of company vans, trucks and trailers.","evidenceIds":["e1"]},"action":{"text":"Unload, unhitch or put away the vehicle ('afladen, uitspannen of bergen') at the nearest place.","evidenceIds":["e1"]},"conditions":[{"text":"Triggered by a breach of arts. 30-34 or art. 39 of the decree, or of the maximum authorised mass or laden mass provisions of the royal decree of 15 March 1968 (the general technical regulation for motor vehicles and trailers, art. 2, 2°).","evidenceIds":["e1","e2","e3","e4"]},{"text":"If the driver does not comply, the vehicle is detained ('opgehouden').","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 48: except for arts. 4 and 5, the decree does not apply to priority vehicles using the blue flashing lights and the special sound device.","evidenceIds":["e5"]},{"text":"Arts. 47 and 49: arts. 30-34 do not apply to road-network supervision, inspection and maintenance vehicles or to federal and local police and armed-forces vehicles where incompatible with the nature or temporary or permanent use of the vehicle; to that extent no breach of those articles triggers art. 40.","evidenceIds":["e6","e7"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The art. 30 load duty is lk-f18b2aac-101e-4421-a04d-9225c4a36db4; arts. 31-34 were not read for this record.","Art. 38 lets the competent person move the vehicle and load ex officio where the driver is absent, refuses or is unable to follow the orders of the competent persons (always on expressways and motorways), at the risk and cost of the driver and the civilly liable persons; read as context, not claimed. Who detains the vehicle and for how long is not stated in art. 40.","The mass provisions of the royal decree of 15 March 1968 are not archived with this source and were not read.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road; that decree is archived (public-road-code-royal-decree-2024, recorded effective from 1 June 2027) but its definitions were not checked for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3e599a14-74a4-4a18-8af9-e2880215f5a4","evidenceIds":["e1","e2"],"note":"Successor holding the art. 40 immobilisation rule of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-f18b2aac-101e-4421-a04d-9225c4a36db4","evidenceIds":["e1"],"note":"Art. 40 is triggered by a breach of arts. 30-34, including the art. 30 load duty."}]}
```

## lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f

- inputSha256: `eb4e3e4a21fd7067b935d38878515bea5f3dd542e41ad252241d0eae6a8001ae`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-d29ffd2058d82c605b74d2fb (context), flemish-exceptional-transport-road-protection-decree-2013/p-fffbe15065f518d591668aab (cited), flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f","kind":"threshold","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 7: one escort vehicle with a traffic coordinator is needed above 30 m length (up to 35 m), 3.50 m width (up to 4.50 m) or 90 t, driving in front (at the rear on motorways and roads with at least two lanes each way); two escort vehicles, one with the traffic coordinator, above 35 m (up to 40 m), 4.50 m width (up to 5.00 m), 4.80 m height or 180 t, for the movements that need police escort under art. 6 § 1, when traffic is stopped on roads with a limit of at most 70 km/h or at restricted speed on motorways and such roads above 70 km/h, one in front and one at the rear (both may drive at the rear on motorways and such roads); three, one with the traffic coordinator, above 40 m, 5.00 m width or for bridge crossings with extra vehicles or temporary bridges, one in front and another at the rear (all three may drive at the rear on motorways and such roads); positions may be departed from in exceptional circumstances for safety","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,50 meter;"},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de massa is groter dan 90,000 ton."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 35,00 meter en kleiner dan of gelijk aan 40,00 meter;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 4,50 meter en kleiner dan of gelijk aan 5,00 meter;"},{"id":"e15","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de hoogte is groter dan 4,80 meter;"},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de massa is groter dan 180,000 ton;"},{"id":"e16","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig voert een van de bewegingen uit, vermeld in artikel 6,"},{"id":"e17","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;"},{"id":"e18","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig rijdt met een beperkte snelheid op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting en waar de toegelaten maximale snelheid meer dan 70 km per uur bedraagt."},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 40,00 meter;"},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 5,00 meter;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig rijdt over een brug met behulp van bijkomende voertuigen of met behulp van voorlopige bruggen."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Het begeleidingsvoertuig rijdt vooraan in het konvooi."},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"In uitzonderlijke omstandigheden mag er van paragraaf 1, tweede lid, paragraaf 2, tweede lid, en paragraaf 3, tweede lid, worden afgeweken"},{"id":"e19","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Eén begeleidingsvoertuig met verkeerscoördinator is noodzakelijk als het uitzonderlijk voertuig voldoet aan minstens een van de volgende voorwaarden"},{"id":"e20","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Twee begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden"},{"id":"e21","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Drie begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden"},{"id":"e22","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, rijdt het begeleidingsvoertuig achteraan."},{"id":"e23","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Een begeleidingsvoertuig rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen beide begeleidingsvoertuigen achteraan rijden."},{"id":"e24","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Een van de begeleidingsvoertuigen rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen de drie begeleidingsvoertuigen achteraan rijden."},{"id":"e25","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen."},{"id":"e26","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"},{"id":"e27","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;"}],"actor":{"text":"The user of the exceptional transport; art. 7 states the escort requirement passively ('is noodzakelijk'). The traffic coordinator is the escort who leads the exceptional transport (art. 1, 5°).","evidenceIds":["e19","e27"]},"action":{"text":"Have the exceptional transport accompanied by one, two or three escort vehicles according to the thresholds, one of them carrying the traffic coordinator.","evidenceIds":["e19","e20","e21","e1","e7","e8","e2","e11","e15","e9","e16","e17","e18","e10","e12","e3"]},"conditions":[{"text":"One escort vehicle (§ 1): it drives in front of the convoy, or at the rear on a motorway or a road with four or more lanes of which at least two in each direction.","evidenceIds":["e4","e22"]},{"text":"Two escort vehicles (§ 2): one drives in front and the other at the rear; on a motorway or such a four-lane road both may drive at the rear.","evidenceIds":["e23"]},{"text":"Three escort vehicles (§ 3): one drives in front and another at the rear; on a motorway or such a four-lane road all three may drive at the rear.","evidenceIds":["e24"]}],"exceptions":[{"text":"§ 4: in exceptional circumstances the position rules may be departed from so that the convoy moves without danger to the convoy or other road users.","evidenceIds":["e6","e25"]},{"text":"Art. 12 § 1: by way of derogation from art. 7 (except § 2, first paragraph, 5° to 7°) and arts. 8-11, an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 (up to 27 m long, wider than 3.50 m up to 4.25 m, load only an agricultural machine or equipment) may be signalled by a single warning vehicle only.","evidenceIds":["e26"]}],"quantities":[{"text":"30/35/40 m length; 3.50/4.50/5.00 m width; 4.80 m height; 90/180 t mass.","evidenceIds":["e1","e2","e10","e7","e11","e15","e12","e8","e9"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Who may carry out the escort (a recognised escort company, art. 6/1) is a separate rule in lk-3cea8cff-72ff-411d-aee3-510ad9193933. Recognition of the traffic coordinator and escorts (art. 11) is not covered.","The art. 12 conditions on height and masses refer to the general road traffic regulation and the technical regulation, which were not read for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-701232c8-d32c-4d21-894b-ed1a1836671c","evidenceIds":["e1","e2","e3","e4"],"note":"Successor holding the art. 7 escort-vehicle thresholds and positions of the compound original, from the same archived text."}]}
```

## lk-3cea8cff-72ff-411d-aee3-510ad9193933

- inputSha256: `9d2fca3a039a75d8dd6f1f46bf7339661e5cdbf67487bcfac20a612d62cfcacd`
- dependencyDigests: `{"lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f": "eb4e3e4a21fd7067b935d38878515bea5f3dd542e41ad252241d0eae6a8001ae"}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-b532059e6d54b9b4ddcafe63 (context), flemish-exceptional-transport-road-protection-decree-2013/p-d29ffd2058d82c605b74d2fb (cited), flemish-exceptional-transport-road-protection-decree-2013/p-fffbe15065f518d591668aab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3cea8cff-72ff-411d-aee3-510ad9193933","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 6/1 (inserted with effect from 1 April 2022): in the cases and under the conditions of art. 7, the escort of exceptional transport may only be carried out by a company recognised as an exceptional-transport escort company under the Flemish government decree of 30 October 2020 (or with an equivalent recognition from another region), working with escorts holding a recognition as exceptional-transport escort (or equivalent) and holding appropriate civil liability insurance as referred to in art. 3 of that decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze is erkend als begeleidingsonderneming uitzonderlijk vervoer"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze werkt met begeleiders die een erkenning begeleider uitzonderlijk vervoer hebben conform het voormelde besluit of een gelijkwaardige erkenning uit een ander gewest;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze beschikt over een passende verzekering burgerrechtelijke aansprakelijkheid als vermeld in artikel 3 van het voormelde besluit."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"In de gevallen en onder de voorwaarden, vermeld in artikel 7 van dit besluit, mag de begeleiding van het uitzonderlijk vervoer alleen worden uitgevoerd door een onderneming die voldoet aan al de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"Ingevoegd bij BVR 2020-10-30/20, art. 37, 003; Inwerkingtreding : 01-04-2022"}],"actor":{"text":"The company carrying out the escort of exceptional transport, and in practice the user who engages it.","evidenceIds":["e4"]},"action":{"text":"Have the escort required by art. 7 carried out only by a company that meets all three conditions: recognition as escort company, recognised escorts, and appropriate civil liability insurance.","evidenceIds":["e4","e1","e2","e3"]},"conditions":[{"text":"Applies in the cases and under the conditions of art. 7 (escort-vehicle thresholds).","evidenceIds":["e4"]}],"timing":[{"text":"Inserted by the Flemish government decree of 30 October 2020, in force 1 April 2022 according to the Justel annotation.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","The Flemish government decree of 30 October 2020 on the recognition of escort companies and escorts (including its art. 3 on insurance) is not archived and was not read; the recognition conditions and the required insurance cover remain unknown.","The escort thresholds of art. 7 are in lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f. Art. 12 lets an agricultural vehicle within stated limits be signalled by a single warning vehicle by way of derogation from art. 7 (except § 2, first paragraph, 5° to 7°); whether art. 6/1 then applies was not determined.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-701232c8-d32c-4d21-894b-ed1a1836671c","evidenceIds":["e1","e2","e3"],"note":"Successor holding the art. 6/1 recognised-escort-company rule of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f","evidenceIds":["e4"],"note":"Art. 6/1 applies in the cases and under the conditions of art. 7."}]}
```

## lk-3e599a14-74a4-4a18-8af9-e2880215f5a4

- inputSha256: `c5c778dcff7881185920b5bc64e93cad39500addf826822e82217a5c1dabb4ed`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-408546f03c1f8cc302c87c54 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-bf9c4c7d1ef43d4e9de7ff64 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ec423a4ba8dc35193e783f2f (context), flemish-traffic-regulation-government-decree-2024-07-19/p-bd6762ca3144d028b8f36710 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-620a91b8a870e2da896bd3db (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9ba32058bcccd687d87b4572 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e599a14-74a4-4a18-8af9-e2880215f5a4","kind":"obligation","title":"Flemish traffic regulation arts. 30 and 40 (from 1 June 2027): a vehicle's load is arranged so that under normal conditions it cannot hinder the driver's view, endanger anyone, damage the road, structures or property, drag or fall on the road, upset the vehicle's stability or hide lights, reflectors and number plate; long pieces are fastened together and to the vehicle, securing means are in good condition and used correctly and tightly, the driver prevents noise from the load, open doors are fixed within the vehicle outline; on breach of arts. 30-34 or 39, or of the maximum mass rules, the driver must unload, unhitch or put away the vehicle at the nearest place, otherwise it is detained","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"De lading van een voertuig is zodanig geschikt dat ze bij normale omstandigheden aan al de volgende voorwaarden voldoet:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan de zichtbaarheid van de bestuurder niet hinderen;"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan geen gevaar vormen voor de bestuurder, de vervoerde personen en de andere weggebruikers;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan niet op de openbare weg slepen of vallen;"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Als de lading uit lange stukken bestaat, worden die stukken onderling en ook aan het voertuig zo stevig vastgemaakt dat ze bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Al wat wordt gebruikt om de lading vast te maken of te beschutten, is in goede staat en wordt correct gebruikt.\nElk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil of een net, omsluit de lading nauw."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-620a91b8a870e2da896bd3db","quote":"Art. 40. Bij overtreding van de bepalingen, vermeld in artikel 30 tot en met 34 en artikel 39, moet de bestuurder het voertuig afladen, uitspannen of bergen in de dichtstbijzijnde plaats. Als de bestuurder het voormelde gebod niet naleeft, wordt het voertuig opgehouden."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-620a91b8a870e2da896bd3db","quote":"Het eerste lid geldt ook bij overtreding van de bepalingen over het hoogste toegelaten gewicht of het gewicht in beladen toestand van de voertuigen, vermeld in koninklijk besluit van 15 maart 1968."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."}],"actor":{"text":"Drivers (and those who load) vans, trucks and trailers carrying materials, tools or waste.","evidenceIds":["e1","e8"]},"action":{"text":"Arrange and secure the load so that it meets the art. 30 conditions, with long pieces fastened and securing means in good condition, used correctly and enclosing the load tightly.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Road-network supervision, inspection and maintenance vehicles are exempt from arts. 30-34 where incompatible with the nature or use of the vehicle.","evidenceIds":["e9"]}],"timing":[{"text":"On a breach of arts. 30-34 or 39, or of the maximum or laden mass rules, the driver must unload, unhitch or put away the vehicle ('afladen, uitspannen of bergen') at the nearest place; otherwise it is detained.","evidenceIds":["e7","e8"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Only some of the six § 1 conditions are quoted; §§ 4-6 (noise, open doors, extendable supports) were read and are summarised in the title. Art. 38 (removal of vehicle and load by a competent person at the driver's cost) was read as context.","A vehicle checklist in Flie could remind drivers of load securing; it cannot verify the load.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: split by article. Art. 30 (load arrangement and securing) and art. 40 (duty to unload, unhitch or put away on a breach of arts. 30-34, 39 or the 1968 mass rules, otherwise detention) have separate triggers and actors and are now lk-f18b2aac-101e-4421-a04d-9225c4a36db4 and lk-06606e95-c01c-449c-804b-c7978491d6fa; this record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the art. 30 load-arrangement duty with the separate art. 40 immobilisation rule, which has its own wider trigger (arts. 30-34, 39 and the 1968 mass rules). Original meaning and history are kept unchanged.","successorIds":["lk-f18b2aac-101e-4421-a04d-9225c4a36db4","lk-06606e95-c01c-449c-804b-c7978491d6fa"]}}
```

## lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43

- inputSha256: `c64628e1d963296db5ed7fef9a06a0c10afff6f8a96c25fe35b7ad1b817b8976`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-003eca83c7e198d963db56df (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b7cb2155b23c965f37f6604c (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9edebcbea145579c61781777 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-b2ce302adbbd2f976e6f4d26 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-e1483b934767d3b19ea2a7a5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-a8a008e66fd5a1d3ccb91c78 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-908e323813b6c59e95cc188f (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5fb2cb7002d4127b641444e0 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43","kind":"obligation","title":"Flemish traffic regulation arts. 14-16 (from 1 June 2027): limited parking time applies only where sign E9 with the parking-disc symbol (M25) is placed, singly or zonally, and unless the signs say otherwise on working days (every day except Sundays and statutory public holidays) from 9:00 to 18:00 for at most two hours; cars and other listed motor vehicles then display a parking disc on the inside of the windscreen (or on the front of the vehicle if there is no windscreen) set to the mark after the arrival time, may not change it or show incorrect indications while parked, and leave when the authorised time expires; art. 16 disapplies these rules where a special parking arrangement exists for holders of a municipal parking card (the card is displayed and replaces the disc), for vehicles used by persons with a disability displaying the disability parking card (only with the holder transported or driving), and for vehicles parked in front of a property entrance whose registration number is legibly displayed at the entrance","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"Art. 14. De beperkte parkeertijd geldt alleen:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van de parkeerschijf (M25);"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"Tenzij afwijkende voorwaarden zijn aangebracht op de signalisatie, geldt de beperkte parkeertijd op werkdagen van 9 uur tot 18 uur en voor een maximum vergunde parkeerduur van twee uur."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"In het tweede lid wordt verstaan onder werkdag: elke dag, uitgezonderd zondag en de wettelijke feestdagen"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"is het parkeren van auto's, vierwielige bromfietsen en drie- en vierwielers met motor alleen toegestaan als op het voertuig een parkeerschijf is aangebracht.\nDe parkeerschijf wordt duidelijk zichtbaar op de binnenkant van de voorruit aangebracht."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"plaatst de bestuurder de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.\nDe aanduidingen van de parkeerschijf mogen niet worden gewijzigd voor het voertuig de parkeerplaats heeft verlaten."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Het voertuig verlaat de parkeerplaats uiterlijk bij het verstrijken van de vergunde parkeerduur."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet als er een bijzondere parkeerregeling is voor personen met een gemeentelijke parkeerkaart."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht."},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"In het geval, vermeld in het eerste lid, vervangt een gemeentelijke parkeerkaart de parkeerschijf als het gebruik van een parkeerschijf verplicht is."},{"id":"e11","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht."},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"kan een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet voor voertuigen die geparkeerd staan voor de inrit van eigendommen, als het kenteken van het voertuig leesbaar op de inrit is aangebracht."},{"id":"e14","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Als er geen voorruit is, wordt de parkeerschijf op het voorste gedeelte van het voertuig aangebracht."},{"id":"e15","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Het is verboden om onjuiste aanduidingen op de parkeerschijf te laten verschijnen."},{"id":"e16","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-908e323813b6c59e95cc188f","quote":"Als de parkeermeter of parkeerautomaat buiten gebruik is, wordt de parkeerschijf gebruikt conform artikel 15."},{"id":"e17","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;"}],"actor":{"text":"Drivers of cars, four-wheeled mopeds and motorised three- and four-wheelers, including company vans parked near a site.","evidenceIds":["e5"]},"action":{"text":"Display a correctly set parking disc on the inside of the windscreen (on the front of the vehicle if there is no windscreen), do not change it or show incorrect indications while parked, and leave by the end of the authorised parking time.","evidenceIds":["e5","e14","e6","e15","e7"]},"conditions":[{"text":"Only at places or in zones marked by sign E9 with the parking-disc symbol M25.","evidenceIds":["e1","e2"]},{"text":"Art. 19 § 1: at places with parking meters or ticket machines that are out of order, the parking disc is used in accordance with art. 15.","evidenceIds":["e16"]}],"exceptions":[{"text":"Different conditions shown on the signs replace the default hours and duration.","evidenceIds":["e3"]},{"text":"Art. 16 § 1: the art. 15 rules do not apply where there is a special parking arrangement for persons with a municipal parking card (a card issued by the municipality giving its holder a special parking arrangement under a municipal regulation, art. 2, 1°); the card is then displayed on the inside of the windscreen and replaces the disc where a disc is compulsory.","evidenceIds":["e8","e17","e9","e10"]},{"text":"Art. 16 § 2: the art. 15 rules do not apply to vehicles used by persons with a disability when the disability parking card or an equivalent document is displayed; it may be used only if its holder is transported in, or drives, the parked vehicle.","evidenceIds":["e11","e12"]},{"text":"Art. 16 § 3: the art. 15 rules do not apply to vehicles parked in front of the entrance of a property when the vehicle's registration number is legibly displayed at the entrance.","evidenceIds":["e13"]}],"timing":[{"text":"Default: working days (every day except Sundays and statutory public holidays) 9:00-18:00, maximum two hours.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Whether a special arrangement for municipal parking-card holders exists, who may hold such a card and whether contractors' vehicles qualify depend on the municipal regulation, which is not covered. Paid parking under arts. 18-20 is not covered beyond the art. 19 § 1 use of the disc when a meter or machine is out of order.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road; that decree is archived (public-road-code-royal-decree-2024, recorded effective from 1 June 2027) but its definitions were not checked for this record.","LR5 improvement 2026-12-26: added the three art. 16 exceptions (municipal parking card, disability parking card, vehicle parked in front of a property entrance with its registration displayed), the art. 15 rules on vehicles without a windscreen and on incorrect indications, and the art. 19 § 1 use of the disc where a parking meter is out of order; source and definition notes updated.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002

- inputSha256: `d9febf805f2de0b83b0663719e2cef3776a2a69328c3d192e36717619962908d`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-a6c4230d14cc18760e6902c7 (context), eu-tachograph-regulation-165-2014/p-da71c7dfde916c5deccfc776 (cited), eu-tachograph-regulation-165-2014/p-405db8705bb88fbe72bb0fce (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002","kind":"amendment","title":"Historical insertion (2014) of the tools-of-trade exemption, Article 3(a bis) of Regulation 561/2006, by Regulation 165/2014","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-da71c7dfde916c5deccfc776","quote":"voertuigen of combinaties van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden gebruikt en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"}],"actor":{"text":"EU legislature","evidenceIds":["e1"]},"action":{"text":"Article 45 historically inserted Article 3(a bis) for vehicles or combinations up to 7.5 tonnes carrying material, equipment or machinery needed for the driver's profession within 100 km of the undertaking's establishment, provided driving is not the driver's main activity.","evidenceIds":["e1"]},"timing":[{"text":"Article 45 of Regulation 165/2014, which inserted point (a bis), applies from 2 March 2015 (Article 48, second paragraph), one year before the rest of Regulation 165/2014 (2 March 2016).","evidenceIds":["e2"]},{"text":"The archived consolidation of Regulation 561/2006 of 31 December 2024 shows point (a bis) as replaced by Regulation (EU) 2020/1054 (marker M3), with an added limb for delivering goods produced in a craft manner and a condition that the transport is not for hire or reward. The date from which the 2014 wording ceased to apply is not established: Regulation 2020/1054 is not archived.","evidenceIds":["e3"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Historical amending text only. The current wording of Article 3(a bis) of Regulation 561/2006 (as replaced by Regulation 2020/1054) is stated in lk-f5c2a876-a39d-4c72-9b56-8e21d4f9a008; verify it and any later amendments before relying on any exemption.","Historical amending text only. Application from 2 March 2015 is set by Article 48 of Regulation 165/2014; the end date of the 2014 wording is UNKNOWN because Regulation (EU) 2020/1054 is not archived. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-26: added the application date of Article 45 (2 March 2015, Article 48 of Regulation 165/2014) and the later replacement of point (a bis) by Regulation 2020/1054 shown in the archived 561/2006 consolidation; retitled to the tools-of-trade wording actually inserted in 2014."]}
```

## lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912

- inputSha256: `aadf4f98d876bd5a165c6557ed011f45fd2dd9f61a74550a9394a8b8d66fe635`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 10: the traffic coordinator or escort watches over the journey and gives road users the directions needed to protect the road infrastructure and ease the passage of the exceptional transport, and is empowered to stop cross traffic at junctions without traffic lights, keep cross traffic stopped by a red light until the convoy has cleared the junction, stop oncoming traffic and traffic in the direction of travel on public roads with a limit of at most 70 km/h, and prevent following traffic from overtaking","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"waakt over het goede verloop van de tocht en geeft aan de weggebruikers de nodige aanwijzingen om de verkeersinfrastructuur te beschermen en om de doortocht van het uitzonderlijk vervoer te vergemakkelijken."},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"is bevoegd om"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"}],"actor":{"text":"The traffic coordinator or an escort of the exceptional transport convoy.","evidenceIds":["e5"]},"action":{"text":"Watch over the journey and give road users the necessary directions to protect the road infrastructure and ease the passage.","evidenceIds":["e5"]},"conditions":[{"text":"Powers (not duties) of the coordinator or escort: stop cross traffic at junctions without traffic lights; keep cross traffic stopped by a red light until the convoy has cleared the junction; stop oncoming traffic and traffic in the direction of travel on public roads with a limit of at most 70 km/h; prevent following traffic from overtaking.","evidenceIds":["e6","e1","e2","e3","e4"]}],"exceptions":[{"text":"Art. 12 § 1: by way of derogation from arts. 8-11, an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 may be signalled by a single warning vehicle only.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","The designation and duties of the traffic coordinator (arts. 8-9) are in lk-5f1be6f7-c108-483e-bd34-07280ebf60ad. Stopping traffic on roads with a limit above 70 km/h needs police escort under art. 6 § 1, which is not covered here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef","evidenceIds":["e1","e2","e3","e4"],"note":"Successor holding the art. 10 duty and powers of the coordinator or escort of the compound original, from the same archived text."}]}
```

## lk-5f1be6f7-c108-483e-bd34-07280ebf60ad

- inputSha256: `dd705bdaa9d9b72265e5f4075cf282b4a053be69d731b6a47b1c3c53163eefce`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-c29bf470229fe4df0787f386 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (context), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f1be6f7-c108-483e-bd34-07280ebf60ad","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, arts. 8-9: the traffic coordinator, designated in writing by name by the user, has the general lead of the convoy, takes all measures needed for the journey to go well and gives directions to the drivers of the other convoy vehicles, with the escorts working under those directions; the coordinator follows the route and the permit conditions, reports in time to the road manager obstacles to be removed for the passage, checks before departure that the vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing, that the vehicles' technical characteristics match the permit, and the departure signal may be given only once those conditions are met","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Met uitzondering van het wegen van de massa's controleert de verkeersco"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld."},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"rdinator heeft de algemene leiding van het konvooi."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"rdinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit."},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"rdinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning."},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij treft alle maatregelen die nodig zijn voor het goede verloop van de tocht. Hij geeft richtlijnen aan de bestuurders van de andere voertuigen van het konvooi."},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"De begeleider werkt volgens de richtlijnen van de verkeerscoördinator."},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"},{"id":"e13","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;"}],"actor":{"text":"The user of the exceptional transport (written designation of the traffic coordinator) and the traffic coordinator, the escort who leads the exceptional transport (art. 1, 5°); the escorts work under the coordinator's directions.","evidenceIds":["e1","e13","e11"]},"action":{"text":"Designate the traffic coordinator in writing by name; the coordinator leads the convoy, takes the measures needed, instructs the other drivers, follows the route and permit conditions, reports obstacles to the road manager in time and carries out the pre-departure checks.","evidenceIds":["e1","e7","e10","e2","e8","e3","e9"]},"conditions":[{"text":"Before departure the coordinator checks that vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing the masses, that the technical characteristics match the permit.","evidenceIds":["e8","e3","e9"]},{"text":"The departure signal may be given only once those pre-departure conditions are met.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 12 § 1: by way of derogation from arts. 8-11 (and art. 7 except § 2, first paragraph, 5° to 7°), an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 may be signalled by a single warning vehicle only.","evidenceIds":["e12"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Several quotes start just after the 'ö' of 'verkeerscoördinator'; each occurs in the archived text.","The coordinator's and escorts' duty to watch over the journey and their powers to regulate traffic (art. 10) are a separate rule in lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912. Recognition of the coordinator (art. 11) is not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef","evidenceIds":["e1","e2","e3","e4","e7","e8","e9"],"note":"Successor holding the arts. 8-9 designation and duties of the traffic coordinator of the compound original, from the same archived text."}]}
```

## lk-701232c8-d32c-4d21-894b-ed1a1836671c

- inputSha256: `d114330528e8ee20f53898d73f483aa3325da8d5936dd3c30605035b5f9d6485`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-d29ffd2058d82c605b74d2fb (cited), flemish-exceptional-transport-road-protection-decree-2013/p-fffbe15065f518d591668aab (cited), flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-b532059e6d54b9b4ddcafe63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-701232c8-d32c-4d21-894b-ed1a1836671c","kind":"threshold","title":"Flemish decree of 20 December 2013 on exceptional transport, arts. 6/1 and 7: one escort vehicle with a traffic coordinator is needed above 30 m length (up to 35 m), 3.50 m width (up to 4.50 m) or 90 t; two escort vehicles above 35 m (up to 40 m), 4.50 m width (up to 5.00 m), 4.80 m height, 180 t, for police-escort movements, stopping traffic on roads up to 70 km/h or restricted speed on motorways; three above 40 m, 5.00 m width or for bridge crossings with extra vehicles or temporary bridges; escort is done by a recognised escort company with recognised escorts and liability insurance","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 35,00 meter en kleiner dan of gelijk aan 40,00 meter;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig rijdt over een brug met behulp van bijkomende voertuigen of met behulp van voorlopige bruggen."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Het begeleidingsvoertuig rijdt vooraan in het konvooi."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze is erkend als begeleidingsonderneming uitzonderlijk vervoer"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"In uitzonderlijke omstandigheden mag er van paragraaf 1, tweede lid, paragraaf 2, tweede lid, en paragraaf 3, tweede lid, worden afgeweken"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,50 meter;"},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de massa is groter dan 90,000 ton."},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de massa is groter dan 180,000 ton;"},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de lengte is groter dan 40,00 meter;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 4,50 meter en kleiner dan of gelijk aan 5,00 meter;"},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de breedte is groter dan 5,00 meter;"},{"id":"e13","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze werkt met begeleiders die een erkenning begeleider uitzonderlijk vervoer hebben conform het voormelde besluit of een gelijkwaardige erkenning uit een ander gewest;"},{"id":"e14","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze beschikt over een passende verzekering burgerrechtelijke aansprakelijkheid als vermeld in artikel 3 van het voormelde besluit."},{"id":"e15","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"de hoogte is groter dan 4,80 meter;"},{"id":"e16","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig voert een van de bewegingen uit, vermeld in artikel 6,"},{"id":"e17","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;"},{"id":"e18","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"het uitzonderlijk voertuig rijdt met een beperkte snelheid op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting en waar de toegelaten maximale snelheid meer dan 70 km per uur bedraagt."}],"actor":{"text":"User of the exceptional transport and the recognised escort company.","evidenceIds":["e5"]},"action":{"text":"Provide one, two or three escort vehicles according to the thresholds.","evidenceIds":["e1","e7","e8","e2","e11","e15","e16","e17","e18","e9","e10","e12","e3"]},"conditions":[{"text":"Escort vehicle position: front, or rear on motorways and four-lane roads.","evidenceIds":["e4"]},{"text":"Escort only by a recognised escort company with recognised escorts and insurance (art. 6/1, since 1 April 2022).","evidenceIds":["e5","e13","e14"]}],"exceptions":[{"text":"Positions may be changed in exceptional circumstances for safety.","evidenceIds":["e6"]}],"quantities":[{"text":"30/35/40 m; 3.50/4.50/5.00 m; 4.80 m; 90/180 t.","evidenceIds":["e1","e2","e10","e7","e11","e15","e12","e8","e9"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Art. 6/1 (recognised escort companies, in force 1 April 2022 per the archive note) is outside the assigned passages and used as context.","Art. 12 lets an agricultural vehicle within stated limits be signalled by a single warning vehicle instead, by way of derogation from art. 7 (except § 2, 5° to 7°); not covered here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: split by article. Art. 7 (number and position of escort vehicles by dimension, mass and manoeuvre) and art. 6/1 (escort only by a recognised escort company, inserted in 2020 with effect from 1 April 2022, with a different actor) are now lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f and lk-3cea8cff-72ff-411d-aee3-510ad9193933; this record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the art. 7 escort-vehicle thresholds with the separately inserted art. 6/1 rule on who may carry out the escort, which has a different actor. Original meaning and history are kept unchanged.","successorIds":["lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f","lk-3cea8cff-72ff-411d-aee3-510ad9193933"]}}
```

## lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef

- inputSha256: `7c891b076bb8d81f0adbdc58cdec3fad462bf2926adaee34457b0289cc0cc1a5`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-c29bf470229fe4df0787f386 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, arts. 8-10: the traffic coordinator, named in writing by the user, leads the convoy, follows the route and permit conditions, reports obstacles to be removed to the road manager in time, checks before departure that vehicles and convoy match the permit (except weighing) and gives the departure signal only then; the coordinator or escort may stop cross traffic at junctions, hold traffic at red lights until the convoy clears, stop traffic on roads up to 70 km/h and prevent overtaking","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Met uitzondering van het wegen van de massa's controleert de verkeersco"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken."},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"rdinator heeft de algemene leiding van het konvooi."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"rdinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit."},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"rdinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning."},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;"}],"actor":{"text":"Traffic coordinator designated in writing by the user, and escorts.","evidenceIds":["e1"]},"action":{"text":"Lead the convoy, check vehicles against the permit before departure, report obstacles and regulate traffic as allowed.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Departure signal only once the pre-departure checks are met.","evidenceIds":["e4"]},{"text":"Before departure the coordinator checks that vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing, that the technical characteristics match the permit.","evidenceIds":["e8","e9"]},{"text":"The coordinator or escort is empowered (not obliged) to stop cross traffic at uncontrolled junctions, hold traffic stopped by a red light until the convoy has cleared the junction, stop traffic on roads with a limit of at most 70 km/h, and prevent overtaking.","evidenceIds":["e10","e11"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Several quotes start after the garbled \"ö\" of \"verkeerscoördinator\" in the extraction.","Recognition of the coordinator (art. 11) is outside the assigned passages.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: split by article. Arts. 8-9 (written designation and duties of the traffic coordinator) and art. 10 (duty of the coordinator or escort to watch over the journey and direct road users, with powers to regulate traffic) have different actors and modalities and are now lk-5f1be6f7-c108-483e-bd34-07280ebf60ad and lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912; this record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the coordinator's designation and duties under arts. 8-9 with the art. 10 duty and traffic-regulating powers of the coordinator or escort, a different actor set and modality. Original meaning and history are kept unchanged.","successorIds":["lk-5f1be6f7-c108-483e-bd34-07280ebf60ad","lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912"]}}
```

## lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748

- inputSha256: `2515a30725faee990dec02786ac4391bf5f311c9a340e3d966e15944c8de7123`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-880abcc80da75f93798b6a94 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-687b9e156e44b1b8bedb8d59 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-003eca83c7e198d963db56df (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (cited), public-road-code-royal-decree-2024/p-73f066c1e4f190a0d71b46f1 (context), public-road-code-royal-decree-2024/p-4dc1c75a2f5f2ae36dd0d734 (cited), public-road-code-royal-decree-2024/p-61227a9f347460675afb0e99 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-a164929194ad5925de1c17d5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-cc9d0a9dc66e79cdca0c12f4 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-f7cce2f204ad4694d0ea1408 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748","kind":"threshold","title":"Flemish traffic regulation art. 12 (from 1 June 2027): by vehicle type the speed is limited to 90 km/h for vehicles and combinations with a maximum authorised mass above 3.5 tonnes, and, for vehicles with cushion, elastic or rigid tyres or without suspension by construction, to the limit in the royal decree of 15 March 1968 or otherwise 40 km/h, even where a sign allows more; 25 km/h applies to vehicles using an emergency or only the auxiliary coupling and to the vehicles listed in art. 40 § 2 of the royal decree of 3 June 2024 (including combinations used by works contractors between their base and the site or between sites) when they tow more than one vehicle; art. 47 exempts road-network supervision, inspection and maintenance vehicles where incompatible with their use, and art. 50 competent persons where their task justifies it","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"90 km/u, voor voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton en voor autobussen;"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"de grens, vermeld in het koninklijk besluit van 15 maart 1968, of, als die grens ontbreekt, tot 40 km/u voor de voertuigen met cushionbanden, met elastische of onbuigzame banden, en voor de voertuigen die naar bouw en oorsprong niet met een ophanging zijn uitgerust."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"Als een verkeersbord een hogere snelheid toelaat, blijven de snelheidsbeperkingen, vermeld in het eerste lid, van toepassing."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"De snelheid is beperkt tot 25 km/u:"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"voor voertuigen die een noodkoppeling of alleen de hulpkoppeling gebruiken;"},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"voor de voertuigen, vermeld in artikel 40, § 2, van het koninklijk besluit van 3 juni 2024, als ze meer dan één voertuig trekken."},{"id":"e8","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"Een rijwiel, een motorvoertuig en een gespan mogen slechts één enkel voertuig trekken."},{"id":"e9","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"Paragraaf 1 geldt niet voor de hierna genoemde voertuigen:"},{"id":"e10","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;"},{"id":"e11","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-cc9d0a9dc66e79cdca0c12f4","quote":"De bepalingen, vermeld in artikel 8 tot en met 13, zijn niet van toepassing op de bevoegde personen als hun opdracht het rechtvaardigt."},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-65e16fc07833258e45481ac0","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken."}],"actor":{"text":"Drivers of heavy vehicles (above 3.5 tonnes maximum authorised mass), of vehicles without suspension or with cushion, elastic or rigid tyres, of vehicles using an emergency or auxiliary coupling, and of the combinations listed in art. 40 § 2 of the royal decree of 3 June 2024 towing more than one vehicle, such as works contractors' combinations.","evidenceIds":["e1","e2","e5","e7","e10"]},"action":{"text":"Keep to the vehicle-type speed limit, even where a sign allows a higher speed.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"The 25 km/h limit of art. 12 § 2, 2° concerns the vehicles in art. 40 § 2 of the royal decree of 3 June 2024, which that provision exempts from the § 1 rule that a cycle, motor vehicle or combination may tow only one vehicle; it applies when they tow more than one vehicle.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Vehicles for supervision, inspection and maintenance of the road network are exempt where the limit is incompatible with the nature or use of the vehicle.","evidenceIds":["e6"]},{"text":"Art. 50: arts. 8-13 do not apply to competent persons where their task justifies it.","evidenceIds":["e11"]},{"text":"Art. 48: except for arts. 4 and 5, the decree does not apply to priority vehicles using the blue flashing lights and the special sound device.","evidenceIds":["e12"]}],"quantities":[{"text":"90 km/h above 3.5 t maximum authorised mass; the 1968 technical-decree limit or 40 km/h for vehicles without suspension or with cushion, elastic or rigid tyres; 25 km/h with an emergency or only the auxiliary coupling, and 25 km/h for the art. 40 § 2 combinations (royal decree of 3 June 2024) when towing more than one vehicle.","evidenceIds":["e1","e2","e4","e5","e7"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Arts. 8-10 (general limits outside and inside built-up areas) and points 1°, 3° and 4° of art. 12 § 1 (coaches, mopeds) were read as context and are not claimed. Whether a given building machine is a 'vehicle without suspension' depends on the 1968 technical decree, not read.","Art. 40 of the federal royal decree of 3 June 2024 (archived as public-road-code-royal-decree-2024, recorded effective from 1 June 2027) lets a cycle, motor vehicle or combination tow only one vehicle (§ 1) and disapplies that limit for the vehicles in § 2, which include combinations of vehicles used by works contractors travelling between their base and the site or from one site to another (§ 2, 2°, e8-e10); the other § 2 cases (fairground, agricultural, tourist, publicity, folklore, police and armed-forces combinations) and the 25 m total-length limit of § 2 were read as context and are not claimed here.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road; that decree is archived (public-road-code-royal-decree-2024, recorded effective from 1 June 2027) but its definitions were not checked for this record.","LR5 improvement 2026-12-26: added the art. 12 § 2, 2° limit of 25 km/h for the art. 40 § 2 combinations of the royal decree of 3 June 2024 when towing more than one vehicle (including works contractors' combinations between base and site), with that decree as context, and the art. 50 and art. 48 exemptions; source and definition notes updated.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f18b2aac-101e-4421-a04d-9225c4a36db4

- inputSha256: `a8f0f96bf52cac96aa3ef582969afae76c58ce6b2440457e4acc2ecfb308d0d1`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-408546f03c1f8cc302c87c54 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-bf9c4c7d1ef43d4e9de7ff64 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ec423a4ba8dc35193e783f2f (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a164929194ad5925de1c17d5 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-cc9d0a9dc66e79cdca0c12f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f18b2aac-101e-4421-a04d-9225c4a36db4","kind":"obligation","title":"Flemish traffic regulation art. 30 (from 1 June 2027): a vehicle's load is arranged so that under normal conditions it cannot hinder the driver's view, endanger the driver, passengers or other road users, damage the public road, its appurtenances, structures in it or public or private property, drag or fall on the road, upset the vehicle's stability or hide the lights, reflectors and registration number; long pieces are fastened to each other and to the vehicle so that they do not swing beyond its greatest lateral outline; securing and covering means are in good condition, used correctly and enclose the load tightly; the driver prevents noise from the load; side or rear doors that exceptionally stay open are fixed within the outline; an extendable load support may be extended only when the vehicle is loaded","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"De lading van een voertuig is zodanig geschikt dat ze bij normale omstandigheden aan al de volgende voorwaarden voldoet:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan de zichtbaarheid van de bestuurder niet hinderen;"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan geen gevaar vormen voor de bestuurder, de vervoerde personen en de andere weggebruikers;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan niet op de openbare weg slepen of vallen;"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Als de lading uit lange stukken bestaat, worden die stukken onderling en ook aan het voertuig zo stevig vastgemaakt dat ze bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Al wat wordt gebruikt om de lading vast te maken of te beschutten, is in goede staat en wordt correct gebruikt.\nElk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil of een net, omsluit de lading nauw."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan geen schade veroorzaken aan de openbare weg, zijn aanhorigheden, aan de erin liggende kunstwerken of aan de openbare of privé-eigendommen;"},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan de stabiliteit van het voertuig niet in het gedrang brengen;"},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan de lichten, de reflectoren en het inschrijvingsnummer niet onzichtbaar maken."},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"De bestuurder van het voertuig neemt de nodige maatregelen om te voorkomen dat de lading, en al wat gebruikt wordt om de lading vast te maken of te beschutten, door lawaai de bestuurder zou hinderen, het publiek ongemak zou aandoen of de dieren zou doen schrikken."},{"id":"e11","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Als zij- of achterdeuren bij uitzondering moeten openblijven, worden ze zodanig vastgezet dat ze niet uitsteken buiten de grootste zijomtrek van het voertuig."},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Als het voertuig is uitgerust met een uitschuifbare inrichting om de lading te ondersteunen, mag die inrichting alleen uitgeschoven worden als het voertuig geladen is."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e14","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-65e16fc07833258e45481ac0","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken."},{"id":"e15","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a164929194ad5925de1c17d5","quote":"De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."}],"actor":{"text":"The load provision (§§ 1-3, 5-6) states the required state of the load and vehicle without naming an actor; § 4 names the driver. In practice it concerns whoever loads or drives vans, trucks and trailers carrying materials, tools or waste.","evidenceIds":["e1","e10"]},"action":{"text":"Arrange and secure the load so that it meets all six § 1 conditions; fasten long pieces to each other and to the vehicle; keep securing and covering means in good condition, use them correctly and enclose the load tightly; prevent noise from the load and its securing means; fix doors that must stay open within the outline; extend a load support only when loaded.","evidenceIds":["e1","e2","e3","e7","e4","e8","e9","e5","e6","e10","e11","e12"]},"exceptions":[{"text":"Art. 47: road-network supervision, inspection and maintenance vehicles are exempt from arts. 30-34 where incompatible with the nature or temporary or permanent use of the vehicle.","evidenceIds":["e13"]},{"text":"Art. 49: federal and local police and armed-forces vehicles are exempt from arts. 30-34 where incompatible with the nature or temporary or permanent use of the vehicle.","evidenceIds":["e15"]},{"text":"Art. 48: except for arts. 4 and 5, the decree does not apply to priority vehicles using the blue flashing lights and the special sound device.","evidenceIds":["e14"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The consequence of a breach (art. 40: unload, unhitch or put away at the nearest place, otherwise detention) is a separate rule in lk-06606e95-c01c-449c-804b-c7978491d6fa.","A vehicle checklist in Flie could remind drivers of load securing; it cannot verify the load.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road; that decree is archived (public-road-code-royal-decree-2024, recorded effective from 1 June 2027) but its definitions were not checked for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3e599a14-74a4-4a18-8af9-e2880215f5a4","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Successor holding the art. 30 load-arrangement duty of the compound original, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-traffic-regulation-government-decree-2024-07-19 p-bd6762ca3144d028b8f36710 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-3e599a14-74a4-4a18-8af9-e2880215f5a4)

```text
Art. 39. De massa van een door een fiets getrokken aanhangwagen bedraagt maximaal 80 kg, lading en passagiers inbegrepen.
In afwijking van het eerste lid kan een aanhangwagen met een massa van meer dan 80 kg worden gebruikt, als die aanhangwagen beschikt over een remsysteem dat automatisch in werking treedt als de fietser remt.
Afdeling 6. - Immobilisatie van het voertuig
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-620a91b8a870e2da896bd3db (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-3e599a14-74a4-4a18-8af9-e2880215f5a4)

```text
Art. 40. Bij overtreding van de bepalingen, vermeld in artikel 30 tot en met 34 en artikel 39, moet de bestuurder het voertuig afladen, uitspannen of bergen in de dichtstbijzijnde plaats. Als de bestuurder het voormelde gebod niet naleeft, wordt het voertuig opgehouden.
Het eerste lid geldt ook bij overtreding van de bepalingen over het hoogste toegelaten gewicht of het gewicht in beladen toestand van de voertuigen, vermeld in koninklijk besluit van 15 maart 1968.
HOOFDSTUK 5. - Voorschriften ter bescherming van de weginfrastructuur
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9ba32058bcccd687d87b4572 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-3e599a14-74a4-4a18-8af9-e2880215f5a4)

```text
Art. 41. Om de staat van de weg niet nadelig te beïnvloeden:
1° nemen weggebruikers alle nodige maatregelen;
2° passen bestuurders hun rijgedrag aan;
3° zijn de voertuigen in overeenstemming met de bepalingen, vermeld in artikel 58 en 59.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-f0f2cf87c1dd2beaea7b65b8 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 38. In de volgende gevallen kan de bevoegde persoon ambtshalve voor de verplaatsing van het voertuig en de lading zorgen:
1° de bestuurder is afwezig;
2° de bestuurder weigert de bevelen van de voormelde bevoegde personen op te volgen;
3° de bestuurder is niet in staat om de bevelen van de voormelde bevoegde personen op te volgen.
Op autowegen en autosnelwegen zorgt de voormelde bevoegde persoon altijd ambtshalve voor de verplaatsing van het voertuig en de lading.
De verplaatsing, vermeld in het eerste en tweede lid, gebeurt op risico en kosten van de bestuurder en de burgerlijk aansprakelijke personen.
Afdeling 5. - Massa's
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-744580074a94b9e2d2a27771 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 2. - Definities
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ef7342bb6ef4a67ffe9c3007 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;
2° koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
3° koninklijk besluit van 10 oktober 1974: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
4° koninklijk besluit van 3 juni 2024: het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024.
HOOFDSTUK 2. - Bevoegde personen en signaalgevers
Afdeling 1. - Bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-12aea6a5af80fb8c9fb45508 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 3. Onverminderd de bevoegdheid van andere personen, zijn de volgende personen bevoegd om toezicht uit te oefenen op de naleving van dit besluit:
1° de personeelsleden die zijn aangewezen voor het toezicht op de openbare weg;
2° de wegeninspecteurs, vermeld in artikel 16 van het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport;
3° de personeelsleden die de Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, aanwijst ;
4° de personeelsleden van het Agentschap voor Natuur en Bos die zijn aangewezen voor het toezicht op de domeinbossen, voor de minder belangrijke openbare wegen die binnen de domeinbossen liggen, vermeld in artikel 12septies, § 2, tweede lid, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, en artikel 4, punt 10, van het Bosdecreet van 13 juni 1990;
5° het personeel van de maatschappijen voor het geregeld openbaar vervoer, die bekleed zijn met een mandaat van gerechtelijke politie, bij de uitoefening van hun dienst;
6° de veldwachters, vermeld in artikel 61 van het Veldwetboek;
7° het personeel dat is aangesteld om de bruggen die in de openbare weg liggen te bedienen en te bewaken, voor het verkeer op die bruggen en in de nabijheid ervan.
In het eerste lid, 4°, wordt verstaan onder Agentschap voor Natuur en Bos: het Agentschap, vermeld in artikel 29, § 1, 4°, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-0b92dc41e6055b2e204862a2 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Afdeling 3. - Prioritaire voertuigen en voertuigen van bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-65e16fc07833258e45481ac0 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 48. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a164929194ad5925de1c17d5 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 49. De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-dea17de37332e2a51b18339c (context by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 46. De aanhangwagens die worden getrokken door een fiets en worden gebruikt in het kader van pilootprojecten voor het goederenvervoer, mogen een breedte hebben van maximaal 1,20 meter.
Afdeling 2. - Voertuigen voor toezicht, controle en onderhoud van het wegennet
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-cc9d0a9dc66e79cdca0c12f4 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa, lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 50. De bepalingen, vermeld in artikel 8 tot en met 13, zijn niet van toepassing op de bevoegde personen als hun opdracht het rechtvaardigt.
Afdeling 4. - Experimenten
```

### flemish-exceptional-transport-road-protection-decree-2013 p-d29ffd2058d82c605b74d2fb (cited by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-3cea8cff-72ff-411d-aee3-510ad9193933, lk-701232c8-d32c-4d21-894b-ed1a1836671c)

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

### flemish-exceptional-transport-road-protection-decree-2013 p-fffbe15065f518d591668aab (cited by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-3cea8cff-72ff-411d-aee3-510ad9193933, lk-701232c8-d32c-4d21-894b-ed1a1836671c)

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

### flemish-exceptional-transport-road-protection-decree-2013 p-622e3560f43484b167742bcf (context by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-701232c8-d32c-4d21-894b-ed1a1836671c, lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Onderafdeling 3. [1 Verkeerscoördinator en begeleider]1
----------
(1)<BVR 2020-10-30/20, art. 39, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8db9db0dceb81639ba56fbd9 (context by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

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

### flemish-exceptional-transport-road-protection-decree-2013 p-5735a62f2d011337dc9263ea (cited by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad)

```text
Art. 12. § 1. In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet :
1° het is een uitzonderlijk voertuig als vermeld in het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport, waarvan de lengte kleiner is dan of gelijk is aan 27,00 meter, de breedte groter is dan 3,50 meter maar kleiner is dan of gelijk is aan 4,25 meter, en de hoogte en de massa's voldoen aan de bepalingen van het algemeen reglement op de politie van het wegverkeer en het technisch reglement;
2° het is een uitzonderlijk voertuig waarvan de lading uitsluitend bestaat uit een landbouwmachine of uit landbouwmaterieel.
§ 2. Het waarschuwingsvoertuig rijdt vooraan in het konvooi. Als het landbouwvoertuig echter op een weg rijdt die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor iedere rijrichting, rijdt het waarschuwingsvoertuig achteraan.
In uitzonderlijke omstandigheden mag er van het eerste lid worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
HOOFDSTUK IV. - Afwijken van de reisweg
```

### flemish-exceptional-transport-road-protection-decree-2013 p-22a16a19c987c1fa0c7b6c80 (context by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad)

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

### flemish-exceptional-transport-road-protection-decree-2013 p-1c6865e04b44c6768b848751 (context by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad)

```text
Tekst
HOOFDSTUK 1. - Definities en categorieën van uitzonderlijke voertuigen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5a7eee1e83fc36bc7bc9a389 (cited by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad)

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

### flemish-exceptional-transport-road-protection-decree-2013 p-4c3203adb749151dfa997634 (context by lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad)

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

### flemish-exceptional-transport-road-protection-decree-2013 p-b532059e6d54b9b4ddcafe63 (context by lk-3cea8cff-72ff-411d-aee3-510ad9193933, lk-701232c8-d32c-4d21-894b-ed1a1836671c)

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

### flemish-traffic-regulation-government-decree-2024-07-19 p-408546f03c1f8cc302c87c54 (context by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 29. Voertuigen die gevaarlijke goederen, met uitsluiting van nucleaire stoffen, explosieven of dierlijke stoffen die een gevaar vormen voor de bevolking, vervoeren als vermeld in het Europees Verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg (A.D.R.) en de bijlagen ervan, ondertekend te Genève op 30 september 1957, en die krachtens dat Verdrag of krachtens verordeningsbepalingen van intern recht voorzien moeten zijn van een oranje bord, volgen, behalve in geval van noodzaak, de autosnelweg.
HOOFDSTUK 4. - Lading en massa's van de voertuigen
Afdeling 1. - Algemene voorschriften
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-bf9c4c7d1ef43d4e9de7ff64 (cited by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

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

### flemish-traffic-regulation-government-decree-2024-07-19 p-ec423a4ba8dc35193e783f2f (context by lk-3e599a14-74a4-4a18-8af9-e2880215f5a4, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 31. De ladingen van graangewassen, vlas, stro, paarden- of veevoeder in bulk of in balen, worden overdekt met een dekzeil of met een net.
Zijn vrijgesteld van het gebod, vermeld in het eerste lid:
1° het vervoer binnen een straal van 25 km van de plaats van de lading, als dat vervoer niet langs een autosnelweg geschiedt;
2° het vervoer van ladingen die niet stuiven of waaien.
Afdeling 2. - Afmetingen van de lading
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

### flemish-traffic-regulation-government-decree-2024-07-19 p-b2ce302adbbd2f976e6f4d26 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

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

### flemish-traffic-regulation-government-decree-2024-07-19 p-e1483b934767d3b19ea2a7a5 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 17. Het is verboden om op de openbare weg:
1° motorvoertuigen die niet meer kunnen rijden en aanhangwagens langer dan vierentwintig uur na elkaar te laten parkeren;
2° binnen de bebouwde kommen auto's, slepen en aanhangwagens met een maximale toegelaten massa van meer dan 7,5 ton langer dan acht uur na elkaar te laten parkeren, behalve op de plaatsen waar het verkeersbord E9 of het verkeersbord E9 met onderbord is aangebracht;
3° reclamevoertuigen langer dan drie uur na elkaar te laten parkeren.
Onderafdeling 2. - Betalend parkeren
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a8a008e66fd5a1d3ccb91c78 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 18. Het betalend parkeren geldt alleen:
1° op de plaatsen waar een parkeermeter of parkeerautomaat is aangebracht;
2° op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van het betalend parkeren (M23);
3° binnen een zone afgebakend door borden E9 met zonale geldigheid, die zijn aangevuld met het symbool van het betalend parkeren (M23).
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-908e323813b6c59e95cc188f (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 19. § 1. Op plaatsen met parkeermeters of parkeerautomaten wordt geparkeerd op de wijze en onder de voorwaarden die op die toestellen zijn vermeld.
Als de parkeermeter of parkeerautomaat buiten gebruik is, wordt de parkeerschijf gebruikt conform artikel 15.
Als meer dan één motorfiets wordt geparkeerd binnen een afgebakend parkeervak dat is bedoeld voor één auto, moet voor dat parkeervak maar één keer worden betaald.
§ 2. In afwijking van paragraaf 1 kan het betalend parkeren ook op andere wijzen en onder andere voorwaarden gebeuren, die ter plaatse worden aangeduid.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5fb2cb7002d4127b641444e0 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 20. § 1. De regels, vermeld in artikel 19, gelden niet als een bijzondere parkeerregeling is voorzien voor personen met een gemeentelijke parkeerkaart.
In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
§ 2. De regels, vermeld in artikel 19, gelden niet als er een bijzondere parkeerregeling is voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht.
In het geval, vermeld in het eerste lid, wordt de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, kan de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt.
Onderafdeling 3. - Parkeren op voorbehouden plaatsen
```

### eu-tachograph-regulation-165-2014 p-a6c4230d14cc18760e6902c7 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 44
Mededeling van nationale maatregelen
De lidstaten delen de Commissie de tekst mede van de wettelijke en bestuursrechtelijke bepalingen die zij op het onder deze verordening vallende gebied vaststellen, binnen dertig dagen na de vaststelling van die bepalingen, en voor het eerst uiterlijk op 2 maart 2015.
```

### eu-tachograph-regulation-165-2014 p-da71c7dfde916c5deccfc776 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 45
Wijziging van Verordening (EG) nr. 561/2006
Verordening (EG) nr. 561/2006 wordt als volgt gewijzigd:
1)
In artikel 3 wordt het volgende punt ingevoegd na punt a):
„a bis)
voertuigen of combinaties van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden gebruikt en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is.”.
2)
```

### eu-tachograph-regulation-165-2014 p-405db8705bb88fbe72bb0fce (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 13, lid 1, wordt als volgt gewijzigd:
a)
in de punten d), f) en p) worden de woorden „50 km” of „50 km” vervangen door de woorden „100 km”;
b)
de eerste alinea van punt d) wordt vervangen door:
„d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( *1 ) voor het bezorgen van goederen in het kader van de universele dienst.
```

### eu-tachograph-regulation-165-2014 p-ead12ac5d76b15863689d31b (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 47
Intrekking
Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 48
Inwerkingtreding
Deze verordening treedt in werking op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CONSTRUCTIE-, BEPROEVINGS-, INSTALLATIE- EN CONTROLEVOORSCHRIFTEN VOOR ANALOGE TACHOGRAFEN
I. DEFINITIES
In deze bijlage wordt verstaan onder:
a)
„controleapparaat” of „analoge tachograaf” : in wegvoertuigen in te bouwen apparaat om gegevens betreffende het rijden van deze voertuigen en bepaalde werktijden van hun bestuurders te tonen en automatisch of semi-automatisch te registreren;
b)
„constante van het controleapparaat” : het getal dat de waarde aangeeft van het ingangssignaal dat nodig is ter aan wijzing en registratie van een afgelegde afstand van één kilometer; deze constante moet hetzij in omwentelingen per kilometer (k = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) worden uitgedrukt;
c)
„kenmerkende coëfficiënten” : getal dat de waarde aangeeft van het uitgangssignaal van het op het voertuig aangebrachte onderdeel voor de aansluiting op het controleapparaat (uitgaande as van de versnellingsbak of wiel van het voertuig), wanneer het voertuig de afstand van één kilometer aflegt, gemeten onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage). De kenmerkende coëfficiënt wordt hetzij in omwentelingen per kilometer (w = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) uitgedrukt;
d)
„effectieve omtrek der wielbanden” : gemiddelde der afstanden, afgelegd door elk der het voertuig aandrijvende wielen (aandrijfwielen) bij een volledige omwenteling. Het meten van deze afstanden moet plaats vinden onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage) en wordt als volgt uitgedrukt: 1 = … mm.
II. ALGEMENE KENMERKERN EN FUNCTIES VAN HET CONTROLEAPPARAAT
Het apparaat moet onderstaande gegevens registreren:
1.
```

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
de afstand, afgelegd door het voertuig,
2.
de snelheid van het voertuig,
3.
de rijtijd,
4.
de overige werktijden en perioden van beschikbaarheid van de bestuurder(s),
5.
de arbeidsonderbrekingen en dagelijkse rusttijden,
6.
het openen van de kast die het registratieblad bevat,
7.
voor elektronische controleapparaten, zijnde apparaten die functioneren via signalen die vanaf de afstands- en snelheidsopnemer elektronisch worden overgebracht, elke onderbreking van meer dan 100 milliseconden in de stroomvoorziening van een controleapparaat (verlichting uitgezonderd) en in de stroomvoorziening van de afstands- en snelheidsopnemer, en elke onderbreking van de signaalverbinding naar de afstands- en snelheidsopnemer.
Bij voertuigen die worden gebruikt door twee bestuurders, moeten de onder 3, 4 en 5 van de eerste alinea genoemde gegevens voor twee bestuurders gelijktijdig en onderscheidbaar op twee aparte registratiebladen door het apparaat kunnen worden geregistreerd.
III. CONSTRUCTIE-EISEN VAN HET CONTROLEAPPARAAT
a) Algemeen
1. De volgende inrichtingen zijn voor het controleapparaat voorgeschreven:
1.1.
Afleesinstrumenten die het volgende aangeven:
—
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2d2b5e550fd4aa1f77c7d719 (cited by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Art. 9. De verkeerscoördinator is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden.
Voor het vertrek gaat de verkeerscoördinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit. Met uitzondering van het wegen van de massa's controleert de verkeerscoördinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning.
Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8eb248211980f1f29b602aba (cited by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912, lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Art. 10. De verkeerscoördinator of begeleider waakt over het goede verloop van de tocht en geeft aan de weggebruikers de nodige aanwijzingen om de verkeersinfrastructuur te beschermen en om de doortocht van het uitzonderlijk vervoer te vergemakkelijken.
De verkeerscoördinator of begeleider is bevoegd om :
1° op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;
2° op kruispunten waar het verkeer geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;
3° tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
4° het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-c29bf470229fe4df0787f386 (cited by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef)

```text
Art. 8. De verkeerscoördinator heeft de algemene leiding van het konvooi. Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker. Hij treft alle maatregelen die nodig zijn voor het goede verloop van de tocht. Hij geeft richtlijnen aan de bestuurders van de andere voertuigen van het konvooi.
De begeleider werkt volgens de richtlijnen van de verkeerscoördinator.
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

### public-road-code-royal-decree-2024 p-73f066c1e4f190a0d71b46f1 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 39.Gedrag tegenover georganiseerde groepen weggebruikers.
§ 1. Het is de bestuurder verboden te breken door een georganiseerde groep van weggebruikers, zoals een rij scholieren, een op mars zijnde militaire kolonne, een stoet of samenkomst naar aanleiding van een [1 cultureel, sportief of toeristisch]1 evenement.
§ 2. [1 Elke weggebruiker moet onmiddellijk uitwijken, de rijbaan zo ver als mogelijk vrijmaken en stoppen:
1° bij het naderen van het openingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden, dat een wedstrijdkaravaan of een publiciteitskaravaan met een rode vlag aankondigt;
2° bij het naderen van de renner of de groep renners die aan een wielerwedstrijd deelnemen;
3° bij het naderen van het voertuig of de voertuigen van een wedstrijdkaravaan of een publiciteitskaravaan, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden.
De bestuurders moeten blijven staan tot dat het sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden, dat het einde van de wedstrijdkaravaan of de publiciteitskaravaan met een groene vlag aankondigt, gepasseerd is. Het normale verkeer is dan terug toegelaten.]1
----------
(1)<KB 2026-06-30/09, art. 24, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-4dc1c75a2f5f2ae36dd0d734 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 40.Slepen.
§ 1. Een rijwiel, een motorvoertuig en een gespan mogen slechts één enkel voertuig trekken.
Evenwel:
1° een motorfiets met zijspanwagen mag alleen een aanhangwagen trekken indien het zijspanwiel uitgerust is met een rem;
2° een takelwagen mag een trekkend voertuig met oplegger trekken, uitsluitend [1 met het oog op een herstelling]1.
§ 2. Paragraaf 1 geldt niet voor de hierna genoemde voertuigen:
1° slepen van [1 foorvoertuigen]1, woonwagens inbegrepen;
2° slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;
3° slepen van landbouwvoertuigen die rijden binnen een straal van 25 km van de hoeve;
4° toeristische [1 miniatuurtreinen]1 mits de exploitatie ervan, door de gemeenteoverheid als "openbare ontspanning" wordt toegelaten en zij voldoen aan de voorschriften van de gemeentelijke machtiging;
5° slepen van publiciteitsmaterieel;
6° slepen van folkloristische voertuigen;
7° slepen van voertuigen van de politie of de krijgsmacht, als de bepaling onder paragraaf 1 onverenigbaar is met de aard of met de tijdelijke of vaste aanwending van het voertuig.
De totale lengte van de slepen mag niet meer dan 25 m bedragen, behalve voor de voertuigen van de krijgsmacht.
§ 3. Het is verboden een motorvoertuig te slepen behalve indien dit voertuig zich niet meer op eigen kracht kan verplaatsen of niet meer alle veiligheidswaarborgen biedt.
§ 4. Mogen slechts door de bestuurders van auto's worden gebruikt in geval van overmacht en uitsluitend om het voertuig tot op de plaats van herstelling te brengen:
1° de hulpkoppeling alleen voor een aanhangwagen waarvan de hoofdkoppeling of de bevestiging ervan niet meer de vereiste veiligheid biedt;
2° de noodkoppeling voor een auto of een vierwieler met motor die zich niet meer op eigen kracht kan verplaatsen of die niet alle veiligheidswaarborgen biedt.
§ 5. Zodra de afstand tussen de voorkant van een getrokken voertuig en de achterkant van het trekkend voertuig groter is dan 3 m, moet de koppeling gesignaleerd worden:
1° als het voertuig niet moet verlicht zijn: door een rode lap;
```

### public-road-code-royal-decree-2024 p-61227a9f347460675afb0e99 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
2° als het voertuig moet verlicht zijn: door een van de zijkant zichtbaar oranje-geel licht, tenzij de koppeling verlicht is.
----------
(1)<KB 2026-06-30/09, art. 25, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 4. - Zitplaatsen en veiligheidsuitrusting.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-f7cce2f204ad4694d0ea1408 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 51. De Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, kunnen ieder wat hem of haar betreft, in het kader van experimenten of pilootprojecten, bij wijze van uitzondering, onder de voorwaarden die ze vaststellen en beperkt in de tijd, afwijkingen toestaan op de bepalingen van dit besluit.
HOOFDSTUK 7. - Verkeerstekens
Afdeling 1. - Algemene bepalingen
```

