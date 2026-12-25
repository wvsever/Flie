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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.1,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-11bf393c-b725-4c53-b050-41230876b7d1

- inputSha256: `e4dbf20f48b68c7c5753690c7b016180ecc480c34d775e5eb563e92debf9cb60`
- dependencyDigests: `{"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a": "374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7"}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-a6c922ed41020a8c584fa75d (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (cited), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11bf393c-b725-4c53-b050-41230876b7d1","kind":"threshold","title":"Antwerp LEZ regulation art. 4.1 § 4, from 1 January 2026 up to and including 31 December 2027: special Euro 4 diesel vehicles (public-interest infrastructure, emergency or rescue, sales vehicles) can get a paid LEZ permission; the text also names Euro 5 vehicles, but the Flemish order already admits those","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8bac1e2c7da0d0152cb8be41","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2027 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 5 of V;\n2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV, én:\ndie blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;\ndie, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;\ndie bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Can get a paid LEZ permission for the Antwerp zone from 1 January 2026 up to and including 31 December 2027.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category M or N with a diesel engine Euro 4 or IV: only if specially equipped, by construction, equipment or other permanent features, for supervising, inspecting and maintaining infrastructure and installations of public interest; or used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations; or meant for itinerant trade and fairs, with sales part and engine part inseparable.","evidenceIds":["e2"]},{"text":"Category M1, M2 or M3 of class III or B, or N, with a diesel engine Euro 5 or V: named in the text, but without practical effect while the Flemish order admits these vehicles.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]},{"text":"A permission is only for vehicles that are not already admitted. The Flemish LEZ order admits every category M or N diesel vehicle from Euro 5 or V, from 1 January 2020 and without an end date.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 January 2026 up to and including 31 December 2027.","evidenceIds":["e2"]},{"text":"A permission can never end after the last day of this window (art. 4.3 § 2).","evidenceIds":["e5"]}],"limitations":["This is the only window of § 4 with practical effect in 2026 and 2027. The fee regulation 2026-2027 lists the same special Euro 4 vehicles, and limits sales vehicles to activities under three municipal regulations (lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810; fees in lk-910c345d-ab13-491f-a033-b7c545c75b20).","An ordinary Euro 4 van of a contractor does not qualify because of the work the company does: the permanent features of the vehicle and the documents of annex 3 decide. From 1 January 2028 the special vehicles need Euro 5 (lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187).","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","An action for annulment of the Flemish decree of 28 November 2025 was still pending in the archived Codex text (see lk-47e281fc-b2e5-4348-9642-409303d20271). What an annulment would mean for this window was not examined.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","evidenceIds":["e4"],"note":"That record holds the Flemish admission rules in the version from 15 December 2025."},{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"The text gives 1 January 2026 as the first day."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"Exclusive end: the text gives 31 December 2027 as the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-441c3765-7ee3-4612-8430-c707b0b82b43

- inputSha256: `fd6d375ed31a7687d520ffa913bcc301450b713ef19429f3aa0ad8641b73dbdd`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-b5f702dbe38a0f589df5ad3c (context), antwerp-lez-price-regulation-2026-2027/p-8133de885031ad9e15c7c310 (cited), antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (cited), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-441c3765-7ee3-4612-8430-c707b0b82b43","kind":"financial","title":"Antwerp LEZ fee regulation 2026-2027, art. 8 § 1: a day pass is refunded in full if it was bought twice or was not needed because the vehicle was already admitted (request within three months of its start date), or if access is no longer needed (request within one week)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"De terugbetaling wordt gevraagd door de initiële aanvrager van de LEZ-dagpas of door de\ntitularis van de nummerplaat, of door hun rechtsopvolger(s)."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"Wanneer er voor dezelfde dag en voor dezelfde nummerplaat meer dan één LEZ-\ndagpas werd aangekocht en de aanvraag tot terugbetaling uiterlijk drie maanden\nna de startdatum van de geldigheidsduur van de LEZ-dagpas wordt ingediend;"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat het voertuig\ngedurende de geldigheidsduur van de LEZ-dagpas een toegelaten voertuig was"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"reglement, en de aanvraag tot terugbetaling uiterlijk drie maanden na de\nstartdatum van de geldigheidsduur van de LEZ-dagpas wordt ingediend;"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6a022cc548459e00d17749a7","quote":"Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor\nde aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de\naanvraag tot terugbetaling uiterlijk één week na de startdatum van de\ngeldigheidsduur van de LEZ-dagpas wordt ingediend."},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6a022cc548459e00d17749a7","quote":"Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot\nterugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden\ntoegevoegd."},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6a022cc548459e00d17749a7","quote":"De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-\nbeheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt."},{"id":"e8","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6a022cc548459e00d17749a7","quote":"betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn\nverleend)."},{"id":"e9","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e10","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"zoals bepaald in artikel 2.1 van het LEZ-reglement, of een toegelaten voertuig\nwas mits registratie of toelating zoals bepaald in artikel 2.2, 1° en 2° van het LEZ-\nreglement, en de"},{"id":"e11","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"§1. Een LEZ-dagpas komt in aanmerking voor een volledige terugbetaling wanneer aan volgende\nvoorwaarden cumulatief is voldaan"}],"actor":{"text":"Original day-pass applicant, plate holder or legal successor.","evidenceIds":["e1"]},"action":{"text":"Article 8 § 1 gives a full refund of the day-pass fee when an entitled person asks for it on one of the three listed grounds and within the time limit of that ground. The refunded pass is withdrawn and counts as never granted.","evidenceIds":["e11","e1","e2","e3","e4","e5","e8"]},"conditions":[{"text":"The request comes from the original applicant, the plate holder or their legal successor.","evidenceIds":["e1"]},{"text":"One of three grounds: (1) more than one day pass was bought for the same day and the same number plate; (2) the pass was not needed because, during its validity, the vehicle was already admitted without formalities (art. 2.1 of the LEZ regulation) or was admitted through a registration or an LEZ permission (art. 2.2, 1° and 2°); (3) the reason for buying lapsed, so access is no longer needed.","evidenceIds":["e2","e3","e10","e5"]},{"text":"Proof of double payment must always be added to the request. Proof of a double application or the registration certificate is optional, but must be handed over if the LEZ manager asks for it.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Grounds 1 and 2: request at the latest three months after the start date of the pass. Ground 3: at the latest one week after that start date.","evidenceIds":["e2","e4","e5"]},{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e9"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Ask for a refund only if the pass was not needed for an actual entry: the refunded pass counts as never granted, so an entry on that day would no longer be covered. The sanction rules are in lk-02d62557-3187-425e-95fe-bfb49004fbc9. The fee itself (45 euro) is in lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e9"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e9"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. How a later refund request for a pass bought before that date is handled is not stated."},"verifiedOn":"2026-12-25"}}
```

## lk-5db1e461-55a2-4c75-9a20-827d81df9be9

- inputSha256: `93d454188b357c8d30d650f9f2c1a0022bcb469fa9f3956ed9f675a7edee856b`
- dependencyDigests: `{"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a": "374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7"}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-a6c922ed41020a8c584fa75d (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (cited), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5db1e461-55a2-4c75-9a20-827d81df9be9","kind":"threshold","title":"Antwerp LEZ regulation art. 4.1 § 4, only from 1 January 2026 up to and including 31 December 2026: diesel vehicles M2 and M3 of class I, II or A with Euro 5 or V can get a paid LEZ permission; no practical effect while the Flemish order admits every diesel from Euro 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8bac1e2c7da0d0152cb8be41","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2026 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M2 klasse I, II of A of de categorie M3 klasse I, II of A waarvan de motor voldoet aan Euronorm 5 of V;"},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Can get a paid LEZ permission for the Antwerp zone from 1 January 2026 up to and including 31 December 2026.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only category M2 class I, II or A, or category M3 class I, II or A, with a diesel engine Euro 5 or V.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]},{"text":"A permission is only for vehicles that are not already admitted. The Flemish LEZ order admits every category M or N diesel vehicle from Euro 5 or V, from 1 January 2020 and without an end date.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 January 2026 up to and including 31 December 2026.","evidenceIds":["e2"]},{"text":"A permission can never end after the last day of this window (art. 4.3 § 2).","evidenceIds":["e5"]}],"limitations":["From 1 January 2027 this regulation gives no permission to M2 and M3 vehicles of class I, II or A with Euro 5. That matters only if the Flemish admission of Euro 5 diesels no longer applies.","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","An action for annulment of the Flemish decree of 28 November 2025 was still pending in the archived Codex text (see lk-47e281fc-b2e5-4348-9642-409303d20271). What an annulment would mean for this window was not examined.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","evidenceIds":["e4"],"note":"That record holds the Flemish admission rules in the version from 15 December 2025."},{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"The text gives 1 January 2026 as the first day."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Exclusive end: the text gives 31 December 2026 as the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187

- inputSha256: `07f0f6259281cd3015a62dad7ce6751ecea4776e77605be45901761cc116553f`
- dependencyDigests: `{"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a": "374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7"}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-a6c922ed41020a8c584fa75d (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (cited), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187","kind":"threshold","title":"Future rule, from 1 January 2028 up to and including 31 December 2030: Antwerp LEZ regulation art. 4.1 § 4: diesel vehicles with Euro 6 or VI (special vehicles Euro 5 or V) can get a paid LEZ permission; no practical effect while the Flemish order admits every diesel from Euro 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8bac1e2c7da0d0152cb8be41","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2028 tot en met 31 december 2030 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6 of VI;\n2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 5 of V, én:\ndie blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;\ndie, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;\ndie bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Can get a paid LEZ permission for the Antwerp zone from 1 January 2028 up to and including 31 December 2030.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category M1, M2 or M3 of class III or B, or N, with a diesel engine Euro 6 or VI.","evidenceIds":["e2"]},{"text":"Category M or N with a diesel engine Euro 5 or V: only if specially equipped, by construction, equipment or other permanent features, for supervising, inspecting and maintaining infrastructure and installations of public interest; or used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations; or meant for itinerant trade and fairs, with sales part and engine part inseparable.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]},{"text":"A permission is only for vehicles that are not already admitted. The Flemish LEZ order admits every category M or N diesel vehicle from Euro 5 or V, from 1 January 2020 and without an end date.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 January 2028 up to and including 31 December 2030.","evidenceIds":["e2"]},{"text":"A permission can never end after the last day of this window (art. 4.3 § 2).","evidenceIds":["e5"]}],"limitations":["Special vehicles with Euro 4, which can get a permission until 31 December 2027 (lk-11bf393c-b725-4c53-b050-41230876b7d1), are not in this window.","No fee regulation for 2028 or later is archived.","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","An action for annulment of the Flemish decree of 28 November 2025 was still pending in the archived Codex text (see lk-47e281fc-b2e5-4348-9642-409303d20271). What an annulment would mean for this window was not examined.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","evidenceIds":["e4"],"note":"That record holds the Flemish admission rules in the version from 15 December 2025."},{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"The text gives 1 January 2028 as the first day."},"applicationUntil":{"status":"KNOWN","value":"2031-01-01","evidenceIds":["e2"],"note":"Exclusive end: the text gives 31 December 2030 as the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-910c345d-ab13-491f-a033-b7c545c75b20

- inputSha256: `ab421d20941242e0005face5bbf272c222c92d193cd70cf7c5170f017f4ec949`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-0cce1677d77bfe637d8cc2b1 (context), antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (cited), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-910c345d-ab13-491f-a033-b7c545c75b20","kind":"financial","title":"Antwerp LEZ fee regulation 2026-2027, art. 4: fees excluding VAT for an LEZ permission of 1 week, 1 month, 4 months or 1 year: EUR 35, 60, 170 or 455 (class A), EUR 50, 135, 455 or 1,275 (class B), EUR 60, 175, 630 or 1,815 (class C)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"Gewoon tarief 1 week 1 maand 4 maanden 1 jaar\n(in euro)\nTariefklasse A € 35 € 60 € 170 € 455\n(M1)\nTariefklasse B € 50 € 135 € 455 € 1.275\n(M2/N1)\nTariefklasse C € 60 € 175 € 630 € 1.815\n(M3/N2/N3)"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Eligible paid-admission applicant.","evidenceIds":["e1"]},"action":{"text":"Article 4 sets the fee for an LEZ permission by tariff class and by length of the permission. The amounts exclude VAT (article 1).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only for vehicles that can get an LEZ permission under article 4 (see lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810). A permission can never end after the period in which the vehicle qualifies, so a longer permission can be cut short.","evidenceIds":["e4"]}],"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e3"]}],"quantities":[{"text":"Class A (M1): 1 week EUR 35, 1 month EUR 60, 4 months EUR 170, 1 year EUR 455, excluding VAT.","evidenceIds":["e1","e2"]},{"text":"Class B (M2 and N1, such as vans up to 3.5 tonnes): 1 week EUR 50, 1 month EUR 135, 4 months EUR 455, 1 year EUR 1,275, excluding VAT.","evidenceIds":["e1","e2"]},{"text":"Class C (M3, N2 and N3): 1 week EUR 60, 1 month EUR 175, 4 months EUR 630, 1 year EUR 1,815, excluding VAT.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Not every vehicle that is refused can buy this permission; article 4 lists which ones can. The table columns were checked visually against page 2 of the official PDF.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e3"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. Fees for 2028 are not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621

- inputSha256: `42936be5346049fdcab18456e0ae27bb32a2410eb6636a66c5cfd77bbb1b2711`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-d1f313d8137a2155ef34b6eb (context), antwerp-lez-price-regulation-2026-2027/p-b48969c10da09deadf9e68e5 (cited), antwerp-lez-price-regulation-2026-2027/p-9c7b7e0d84b6e567eb498bd1 (cited), antwerp-lez-price-regulation-2026-2027/p-67c12f165b9ca6bba5b3f8d4 (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621","kind":"financial","title":"Antwerp LEZ fee regulation 2026-2027, art. 7 § 1: the fee for an LEZ permission is refunded in full on a written request within one week of its start date, or within three months if the plate was cancelled, the vehicle was a total loss or the plate moved to a compliant vehicle before that date","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-\ntoelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s)."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Ofwel uiterlijk 1 week na de startdatum van de geldigheidsduur van de LEZ-\ntoelating;"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Ofwel uiterlijk drie maanden na de startdatum van de geldigheidsduur van de\nLEZ-toelating als vóór de startdatum van de geldigheidsduur van de LEZ-\ntoelating:"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"LEZ-toelating werd aangevraagd, geschrapt is;"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Ofwel het motorvoertuig door de verzekering totaal verlies verklaard is;"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Ofwel de nummerplaat verbonden is aan een motorvoertuig dat voldoet\naan de gewestelijke toegangsvoorwaarden"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Het bewijs van schrapping of het bewijs van totaal verlies of een kopie van het\ninschrijvingsbewijs van het motorvoertuig waaraan de nummerplaat verbonden is, wordt in dat"},{"id":"e8","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-9c7b7e0d84b6e567eb498bd1","quote":"geval bij de aanvraag tot terugbetaling toegevoegd."},{"id":"e9","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-9c7b7e0d84b6e567eb498bd1","quote":"wordt de betreffende LEZ-toelating ingetrokken (en wordt de ingetrokken LEZ-toelating geacht\nnooit te zijn verleend)."},{"id":"e10","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e11","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"§1. LEZ-toelatingen komen in aanmerking voor een volledige terugbetaling wanneer cumulatief\naan de volgende voorwaarden is voldaan"},{"id":"e12","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"De\npersoon die de terugbetaling aanvraagt wordt geacht hiervoor de toestemming te\nhebben bekomen van de titularis van de nummerplaat dan wel de initiële aanvrager"}],"actor":{"text":"Original applicant, plate holder or their legal successor seeking refund.","evidenceIds":["e1"]},"action":{"text":"Article 7 § 1 gives a full refund of the fee for an LEZ permission if the request comes from an entitled person, in writing and in time. The permission is then withdrawn and counts as never granted.","evidenceIds":["e11","e1","e2","e3","e9"]},"conditions":[{"text":"Written request by the original applicant, the plate holder or their legal successor. The person who asks is presumed to have the consent of the plate holder or the original applicant.","evidenceIds":["e1","e12"]},{"text":"The three-month limit applies only if, before the start date of the permission, the number plate was cancelled, the insurer declared the vehicle a total loss, or the plate was attached to a vehicle that meets the regional access conditions. Proof of this must be added to the request.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"timing":[{"text":"Request at the latest one week after the start date of the permission; or at the latest three months after it if one of the three events happened before the start date.","evidenceIds":["e2","e3"]},{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e10"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","A full refund withdraws the permission with effect from its start, so an entry that already took place would no longer be covered. A partial refund for a permission of four months or a year is in lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e10"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e10"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. How a later refund request for a permission bought before that date is handled is not stated."},"verifiedOn":"2026-12-25"}}
```

## lk-a21925a2-16fa-4f75-b2ac-449fba1c1880

- inputSha256: `913c07f1422f17a765c4bed755309984e4796bfab8bcbde6a9b304ebd254fdd3`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (cited), antwerp-lez-price-regulation-2026-2027/p-368b586e36a1599b62874a00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a21925a2-16fa-4f75-b2ac-449fba1c1880","kind":"definition","title":"Antwerp LEZ fee regulation 2026-2027, arts. 1 and 2: from 1 January 2026 up to and including 31 December 2027 the city charges a fee, excluding VAT, for access of vehicles that the Flemish LEZ order does not admit; terms follow the municipal LEZ regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de\nVlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone\nAntwerpen"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-c22d4a76358daa1a6d0cbf04","quote":"De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens\nde definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan."},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-\nregelgeving"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,\ninclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en\nveilige ontsluiting van de lage-emissiezone"}],"actor":{"text":"Vehicles that have no access to the Antwerp low-emission zone under the Flemish LEZ order and use a paid service of the city.","evidenceIds":["e1"]},"action":{"text":"For 2026 and 2027 the city charges a fee for giving such vehicles access to the zone. The rates exclude VAT and follow the VAT rules in force. Terms have the meaning of the municipal LEZ regulation, including later changes to it.","evidenceIds":["e1","e5","e2","e4","e3"]},"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e1"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","This regulation does not decide which vehicles are admitted (Flemish LEZ order, lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a) and does not state the VAT rate.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e1"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. No regulation for 2028 is archived."},"verifiedOn":"2026-12-25"}}
```

## lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810

- inputSha256: `4ba587274f5b8a3144a703f9c9b55694d6d7c6ffd9afd1bd8e32bf6a87ed0b60`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-aea498f7f7111420d5ba8503 (context), antwerp-lez-price-regulation-2026-2027/p-0cce1677d77bfe637d8cc2b1 (cited), antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (cited), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810","kind":"exception","title":"Antwerp LEZ fee regulation 2026-2027, art. 4: an LEZ permission can be requested only for Euro 4 diesel vehicles specially equipped for public-interest infrastructure, used for emergencies or rescue, or built as a sales vehicle for listed activities, and for ceremonial vehicles over forty years old","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV en die blijkens bouw, uitrusting of andere permanente kenmerken\nspeciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en\ninstallaties van algemeen belang;"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV en die, door of in opdracht van het leger, de politiediensten, de\nwegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor\nnoodsituaties of voor reddingsoperaties;"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV, waarvan het verkoop- en motorgedeelte onafscheidbaar zijn en die\ngebruikt worden voor activiteiten die vallen onder één van volgende stedelijke\nreglementen:"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"uitsluitend ingezet worden voor ceremonieel vervoer die\nal meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend\nvergund zijn als ceremonievoertuig"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"Het retributiereglement standplaatsen openbare markten en standplaatsen\nambulante handel op het openbaar domein;\no Het retributiereglement op inname van het openbaar en privaat domein van de\nstad Antwerpen voor evenementen en manifestaties;\no Het retributiereglement op de standplaatsen op de bovenlokale en lokale\nkermissen"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel\nvervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die\nal meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend\nvergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende\nhet individueel bezoldigd personenvervoer)"}],"actor":{"text":"Applicant for an LEZ permission for the Antwerp zone.","evidenceIds":["e1"]},"action":{"text":"An LEZ permission can be requested only for the four groups of vehicles that article 4 lists.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Group 1: category M or N, diesel engine Euro 4 or IV, and by construction, equipment or other permanent features specially equipped for supervising, inspecting and maintaining infrastructure and installations of public interest.","evidenceIds":["e1"]},{"text":"Group 2: category M or N, diesel engine Euro 4 or IV, used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations.","evidenceIds":["e2"]},{"text":"Group 3: category M or N, diesel engine Euro 4 or IV, sales part and engine part inseparable, and used for activities under one of three municipal fee regulations: public markets and itinerant trade, occupation of public or private domain for events, or fairs.","evidenceIds":["e3","e6"]},{"text":"Group 4: category M or N for ceremonial transport: used only for that purpose, in use for more than forty years counted from the year of construction, and licensed only as a ceremonial vehicle under the decree of 29 March 2019.","evidenceIds":["e4","e7"]}],"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e5"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","An ordinary Euro 4 construction van does not qualify because it is used for work; for such a vehicle there is the day pass (lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d). Diesel vehicles from Euro 5 or V need no permission (lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a). The three municipal fee regulations named for group 3 are not archived.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e5"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. The LEZ regulation has the same end date for the Euro 4 groups (art. 4.1 § 4)."},"verifiedOn":"2026-12-25"}}
```

## lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6

- inputSha256: `552ffda6e752dce4f15c6834d6f65c9ced1cd78e5595a06c4a58a96ce5bae08a`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (context), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (cited), antwerp-lez-price-regulation-2026-2027/p-6154b78493be8af4fc34c5d9 (cited), antwerp-lez-price-regulation-2026-2027/p-822b256fea8db51c10bad058 (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-regulation-2023-12-18/p-594b2b399f479d615f20a0ab (context), antwerp-lez-regulation-2023-12-18/p-72bb52474262069199763a8c (cited), antwerp-lez-regulation-2023-12-18/p-ece6d3a7948c3e6bc2ba072c (context), antwerp-lez-regulation-2023-12-18/p-9a0ed24eab28eb131d0e4d5a (context), antwerp-lez-regulation-2023-12-18/p-ac3123306a4e33e25b073f9e (cited), antwerp-lez-regulation-2023-12-18/p-e0182cda47a80d26e0be7e77 (context), antwerp-lez-regulation-2023-12-18/p-31884373f85a421b191677e4 (context), antwerp-lez-regulation-2023-12-18/p-0fa8b0a513bf78ba52e6b3cf (cited), antwerp-lez-regulation-2023-12-18/p-66c04797018020469c1cdc2e (context), antwerp-lez-regulation-2023-12-18/p-e4b31eb2d1e5d0fe6ea85523 (context), antwerp-lez-regulation-2023-12-18/p-b582b21e4753162338ff70e6 (cited), antwerp-lez-regulation-2023-12-18/p-7ae85ce09688ab66be4e744f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6","kind":"obligation","title":"Antwerp LEZ fee regulation 2026-2027, arts. 9 and 10: plate holder, driver and, where applicable, applicant are jointly and severally liable for the LEZ fees, which must be paid within the time limits of the LEZ regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-352af652db8dc45425ac221d","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,\nde bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang\ntot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6154b78493be8af4fc34c5d9","quote":"De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in\nhet LEZ-reglement."},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-72bb52474262069199763a8c","quote":"de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen betaald zijn binnen de 3 kalenderdagen vanaf de dag van de aanvraag en uiterlijk op de kalenderdag na het betreden van de lage-emissiezone."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-ac3123306a4e33e25b073f9e","quote":"De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen en geeft het motorvoertuig waarvoor de LEZ-dagpas aangeschaft werd toegang tot de lage-emissiezone"},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-0fa8b0a513bf78ba52e6b3cf","quote":"uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangekocht worden"},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn"},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar"}],"actor":{"text":"The holder of the number plate, the driver of the vehicle and, where applicable, the person who applied for access.","evidenceIds":["e1"]},"action":{"text":"They are jointly and severally liable for the fees of this regulation: the city can claim the whole fee from each of them. The fee must be paid within the time limits of the LEZ regulation.","evidenceIds":["e1","e2"]},"timing":[{"text":"LEZ permission: paid within 3 calendar days from the day of the request and at the latest on the calendar day after entering the zone (LEZ regulation, art. 4.2 § 2).","evidenceIds":["e2","e4"]},{"text":"Day pass: valid only after payment; it can be bought at the latest on the calendar day after entering the zone (arts. 5.2 § 1 and 5.3 § 1).","evidenceIds":["e5","e6"]},{"text":"Late registration: registration and proof of payment within 30 calendar days after notice of the administrative fine (art. 3.2 § 2).","evidenceIds":["e7","e8"]},{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","This is liability towards the city. Whether an employer, worker or subcontractor can recover the fee from another is not regulated here.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). The time limits come from the LEZ regulation, in force in this wording from 1 January 2024. What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e3"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. A fee that became due before that date is not cancelled by it."},"verifiedOn":"2026-12-25"}}
```

## lk-db8e482f-172c-4c85-912d-74f7118d2ea9

- inputSha256: `93158c829d983fbeff9bcbb7eefa0f785f2c109922d71203facf91c001de39bc`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-price-regulation-2026-2027/p-368b586e36a1599b62874a00 (cited), antwerp-lez-price-regulation-2026-2027/p-aea498f7f7111420d5ba8503 (cited), antwerp-lez-price-regulation-2026-2027/p-0cce1677d77bfe637d8cc2b1 (context), antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (cited), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-db8e482f-172c-4c85-912d-74f7118d2ea9","kind":"definition","title":"Antwerp LEZ fee regulation 2026-2027, art. 3: tariff class A is category M1, class B is M2 and N1 (goods vehicles up to 3.5 tonnes), class C is M3, N2 and N3","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Tariefklasse A Voertuigcategorie M1"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Tariefklasse B Voertuigcategorie M2"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Voertuigcategorie N1"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Tariefklasse C Voertuigcategorie M3"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-aea498f7f7111420d5ba8503","quote":"Voertuigcategorie N2"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-aea498f7f7111420d5ba8503","quote":"Voertuigcategorie N3"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"Tariefklasse C € 60 € 175 € 630 € 1.815\n(M3/N2/N3)"},{"id":"e8","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e9","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"ten hoogste acht zitplaatsen, die van de\nbestuurder niet meegerekend."},{"id":"e10","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"meer dan acht zitplaatsen, die van de\nbestuurder niet meegerekend, en met een\nmaximale massa van ten hoogste 5 ton"},{"id":"e11","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Voertuigcategorie N1 Voor het vervoer van goederen ontworpen\nen gebouwde voertuigen met een\nmaximummassa van ten hoogste 3,5 ton"},{"id":"e12","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Tariefklasse C Voertuigcategorie M3 Voertuig voor het vervoer van passagiers\nontworpen en gebouwde voertuigen met\nmeer dan acht zitplaatsen, die van de\nbestuurder niet meegerekend, en met een\nmaximale massa van meer dan 5 ton"},{"id":"e13","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-aea498f7f7111420d5ba8503","quote":"Voertuigcategorie N2 Voertuig voor het vervoer van goederen\nontworpen en gebouwde voertuigen met\neen maximummassa van meer dan 3,5\nton, doch niet meer dan 12 ton"},{"id":"e14","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-aea498f7f7111420d5ba8503","quote":"Voertuigcategorie N3 Voertuig voor het vervoer van goederen\nontworpen en gebouwde voertuigen met\neen maximummassa van meer dan 12 ton"}],"actor":{"text":"Vehicles for which an LEZ permission for the Antwerp zone is requested.","evidenceIds":["e1"]},"action":{"text":"Article 3 groups M1 into class A, M2 and N1 into class B, and M3, N2 and N3 into class C.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Passenger vehicles: M1 has at most eight seats besides the driver; M2 has more than eight and a maximum mass of at most 5 tonnes; M3 has more than eight and a maximum mass above 5 tonnes.","evidenceIds":["e1","e9","e2","e10","e12"]},{"text":"Goods vehicles: N1 has a maximum mass of at most 3.5 tonnes; N2 more than 3.5 and at most 12 tonnes; N3 more than 12 tonnes.","evidenceIds":["e11","e13","e14"]}],"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e8"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","The table runs over pages 1 and 2; it was checked visually against the official PDF, and the grouping in article 4 confirms it. Use the category on the registration documents, not an everyday name. Day pass and late registration have one fee for all vehicles.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e8"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e8"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. Classes for 2028 are not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f

- inputSha256: `a4dd628b66d203ac75e12485ffd30519129ea9cd42d1a7a040865547478cd644`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-9c7b7e0d84b6e567eb498bd1 (context), antwerp-lez-price-regulation-2026-2027/p-67c12f165b9ca6bba5b3f8d4 (cited), antwerp-lez-price-regulation-2026-2027/p-fe9d8f384b4f4ee8a5a9dcf1 (cited), antwerp-lez-price-regulation-2026-2027/p-b5f702dbe38a0f589df5ad3c (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f","kind":"financial","title":"Antwerp LEZ fee regulation 2026-2027, art. 7 § 2: for an LEZ permission of four months or one year with at least one month left, the remaining full months are refunded in proportion on a written request","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"De LEZ-toelatingen met een geldigheidsduur van vier maanden of een jaar komen in\naanmerking voor een gedeeltelijke terugbetaling wanneer cumulatief aan de volgende\nvoorwaarden is voldaan:"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-\ntoelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s)."},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"De LEZ-toelating is nog minstens 1 maand geldig:"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"Ofwel op het moment van de aanvraag tot terugbetaling, te rekenen vanaf de dag\nna de aanvraag;"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"Ofwel op de datum dat de nummerplaat verbonden aan het motorvoertuig\nwaarvoor de LEZ-toelating werd aangevraagd, geschrapt is, op voorwaarde dat de\naanvraag tot terugbetaling uiterlijk drie maanden na deze gebeurtenis wordt\ningediend;"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"Ofwel op de datum dat het motorvoertuig door de verzekering totaal verlies\nverklaard is, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie\nmaanden na deze gebeurtenis wordt ingediend;"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-fe9d8f384b4f4ee8a5a9dcf1","quote":"Ofwel op de datum dat de nummerplaat verbonden is aan een motorvoertuig dat\nvoldoet aan de gewestelijke toegangsvoorwaarden zoals bepaald in artikel 2 van\nhet LEZ-besluit, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie\nmaanden na deze gebeurtenis wordt ingediend."},{"id":"e8","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-fe9d8f384b4f4ee8a5a9dcf1","quote":"Het bewijs van schrapping of het bewijs van totaal verlies of een kopie van het\ninschrijvingsbewijs van het motorvoertuig waaraan de nummerplaat verbonden is, wordt in dat\ngeval bij de aanvraag tot terugbetaling toegevoegd."},{"id":"e9","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-fe9d8f384b4f4ee8a5a9dcf1","quote":"De terug te betalen som wordt berekend door het totaal betaalde tarief voor\nde LEZ-toelating te delen door het totaal aantal maanden van de LEZ-toelating en dit vervolgens\nte vermenigvuldigen met het resterende aantal volledige maanden van de LEZ-toelating."},{"id":"e10","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-fe9d8f384b4f4ee8a5a9dcf1","quote":"wordt de LEZ-toelating opgeheven (voor de periode waarop de terugbetaling betrekking\nheeft)."},{"id":"e11","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"}],"actor":{"text":"Original applicant, plate holder or legal successor of a four-month or one-year admission.","evidenceIds":["e1","e2"]},"action":{"text":"Article 7 § 2 gives a partial refund for an LEZ permission of four months or one year if the request is in writing, comes from an entitled person and at least one month of validity is left. The refund covers the remaining full months; the permission ends for that period.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Four-month or annual admission; eligible written requester and at least one month remaining at the applicable reference date.","evidenceIds":["e1","e2","e3"]},{"text":"The month that must be left is counted from the day after the request, or from the date on which the plate was cancelled, the insurer declared the vehicle a total loss, or the plate was attached to a vehicle that meets the regional access conditions. Proof of such an event must be added to the request.","evidenceIds":["e4","e5","e6","e7","e8"]}],"timing":[{"text":"A request based on one of the three events is made at the latest three months after that event.","evidenceIds":["e5","e6","e7"]},{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e11"]}],"quantities":[{"text":"Refund = total fee paid ÷ number of months of the permission × number of remaining full months.","evidenceIds":["e9"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","The text has no rounding rule. Loose days are not refunded, only full months. The full refund is in lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e11"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. How a later refund request for a permission bought before that date is handled is not stated."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### antwerp-lez-regulation-2023-12-18 p-2b0321358c230a427b9b32be (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
Artikel 4.1. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
```

### antwerp-lez-regulation-2023-12-18 p-f12e59bedd40a21eed29d56d (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating. De motorvoertuigen die in aanmerking komen worden opgesomd in de volgende paragrafen van dit artikel.
```

### antwerp-lez-regulation-2023-12-18 p-f451aa8fc7099384b55078d1 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§2. Volgende motorvoertuigen komen tot en met 26 april 2024 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder categorie M, N of T en die op de ingangsdatum van de LEZ-toelating ouder zijn dan 40 jaar blijkens de datum van eerste inschrijving komen.
```

### antwerp-lez-regulation-2023-12-18 p-a6c922ed41020a8c584fa75d (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§3. Volgende motorvoertuigen komen vanaf 27 april 2024 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen van de categorie M en N die bedoeld zijn voor ceremonieel vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer).
```

### antwerp-lez-regulation-2023-12-18 p-8bac1e2c7da0d0152cb8be41 (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§4. Volgende motorvoertuigen met dieselmotor komen tot en met 31 december 2025 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 3 of III, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2026 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M2 klasse I, II of A of de categorie M3 klasse I, II of A waarvan de motor voldoet aan Euronorm 5 of V;
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2027 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 5 of V;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2028 tot en met 31 december 2030 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6 of VI;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 5 of V, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
```

### antwerp-lez-regulation-2023-12-18 p-1ad9a08bd98f2cbf3bf19d37 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2031 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6d of VI;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 6 of VI, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
```

### antwerp-lez-regulation-2023-12-18 p-dd6cb7880f3e8e8ebd182b59 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
Artikel 1.2Afbakening lage-emissiezone
De lage-emissiezone omvat de gemeente- en gewestwegen in het gebied zoals ingekleurd op de kaart in bijlage 1.
Op rechteroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen
binnen de R1, zoals ingekleurd op de kaart in bijlage 1, uitgebreid met (tot buiten de R1):
deel Schijnpoortweg;
deel Posthofbrug;
Zurenborgbrug;
Borsbeeksebrug,
zoals ingekleurd op de kaart in bijlage 1.
in het noorden begrensd door Kattendijkbrug, Mexicobruggen, Noorderlaan ten zuiden Groenendaallaan en de oever van Albertkanaal tot Lobroekdok, telkens zoals ingekleurd op de kaart in bijlage 1;
in het zuiden begrensd door D’Herbouvillekaai ten noorden van Generaal Armstrongweg, zoals ingekleurd op de kaart in bijlage 1;
en met uitzondering van volgende wegvakkken van de Singel (R10):
tussen afrit Zuid en Kolonel Silvertopstraat voor verkeer rijdend richting Kiel;
tussen Jan Van Rijswijcklaan en Generaal Lemanstraat in beide richtingen;
tussen Turnhoutsebaan en Stenenbrug/Herentalsebaan in beide richtingen.
Op linkeroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen gelegen tussen R1, Beatrijslaan vanaf ter hoogte van het Kaypad, Blancefloerlaan vanaf ter hoogte van Mariette Druartstraat, tot de Schelde, telkens zoals ingekleurd op de kaart in bijlage 1.
De plaatsing van de verkeersborden die het begin en het einde van de lage-emissiezone aanduiden wordt vastgesteld in een aanvullend verkeersreglement.
```

### antwerp-lez-regulation-2023-12-18 p-4ca4c649b13ea736c84b7dfb (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
Artikel 1.3.Definities
Voor de toepassing van dit reglement (LEZ-reglement) wordt verstaan onder:
1° LEZ-decreet: het Vlaamse decreet betreffende de lage-emissiezones van 27 november 2015 en latere wijzigingen van dit decreet.
2° LEZ-besluit: het besluit van de Vlaamse regering betreffende lage-emissiezones van 26 februari 2016 en latere wijzigingen van dit besluit.
3° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, vermeld in artikel 37, §19, van de wet betreffende de verplichte verzekering voor geneeskundige zorgen en uitkeringen, gecoördineerd op 14 juli 1994.
4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar. De retributietarieven worden door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
5° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien. Het retributietarief wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
6° LEZ-toezichthouder: de persoon zoals gedefinieerd in artikel 2 van het LEZ-decreet.
7° LEZ-beheerder: de entiteit waaraan de stad Antwerpen bepaalde taken zoals voorzien in artikel 11 van het LEZ-decreet toevertrouwd heeft.
8° LEZ-databank: de databank zoals bedoeld in artikel 5 van het LEZ-decreet die beheerd wordt door een door de Vlaamse regering aangeduide gemachtigde dienst.
9° Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M zoals bedoeld en gedefinieerd in het LEZ-besluit.
10° Motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N zoals bedoeld en gedefinieerd in het LEZ-besluit.
11° Motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T zoals bedoeld en gedefinieerd in het LEZ-besluit.
12° Beveiligde zending: een zending zoals bedoeld in artikel 2 van het LEZ-decreet.
13° Ceremonieel vervoer: vervoer vermeld in artikel 2, 1° van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar) én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer.
```

### antwerp-lez-regulation-2023-12-18 p-8af25e6e1ed296fa68da9646 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
Artikel 1.4.Termijnen
```

### flemish-lez-government-decree-2016 p-b2f13618310c782b7103aa1e (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§ 2. De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie
```

### flemish-lez-government-decree-2016 p-875dde69904fed4a8a2a2d9b (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
```

### flemish-lez-government-decree-2016 p-15e4740546e5c1f9ca6237d2 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, §2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.
```

### antwerp-lez-regulation-2023-12-18 p-0939a7c89af2812a376ea3dd (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
§1. Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een geldigheidsduur van een week, een maand, vier maanden of een jaar.
```

### antwerp-lez-regulation-2023-12-18 p-8db8190a6341970ad632f4d4 (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
§2. De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring ervan door de LEZ-beheerder. De ingangs- en einddatum van de LEZ-toelating worden vermeld in de definitieve goedkeuring. De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement.
Bijvoorbeeld: op 5 september 2025 wordt voor een dieselvoertuig Euro 4 een LEZ-toelating met een looptijd van 4 maanden aangevraagd. Deze LEZ-toelating zal als einddatum 31 december 2025 hebben aangezien vanaf 1 januari 2026 voor een LEZ-toelating minimum Euro 5 vereist is.
```

### antwerp-lez-regulation-2023-12-18 p-481d1d85147663c1ad2c4a30 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
§3. De verleende LEZ-toelating is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### antwerp-lez-price-regulation-2026-2027 p-b5f702dbe38a0f589df5ad3c (context by lk-441c3765-7ee3-4612-8430-c707b0b82b43, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
Artikel 8 – Terugbetaling LEZ-dagpas
```

### antwerp-lez-price-regulation-2026-2027 p-8133de885031ad9e15c7c310 (cited by lk-441c3765-7ee3-4612-8430-c707b0b82b43)

```text
§1. Een LEZ-dagpas komt in aanmerking voor een volledige terugbetaling wanneer aan volgende
voorwaarden cumulatief is voldaan:
o De terugbetaling wordt gevraagd door de initiële aanvrager van de LEZ-dagpas of door de
titularis van de nummerplaat, of door hun rechtsopvolger(s). De persoon die de
terugbetaling aanvraagt wordt geacht hiervoor de toestemming te hebben bekomen van
de titularis van de nummerplaat dan wel de initiële aanvrager;
o De terugbetaling wordt gevraagd omwille van één van volgende redenen en binnen de
bepaalde uiterlijke termijn:
o Wanneer er voor dezelfde dag en voor dezelfde nummerplaat meer dan één LEZ-
dagpas werd aangekocht en de aanvraag tot terugbetaling uiterlijk drie maanden
na de startdatum van de geldigheidsduur van de LEZ-dagpas wordt ingediend;
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat het voertuig
gedurende de geldigheidsduur van de LEZ-dagpas een toegelaten voertuig was
zoals bepaald in artikel 2.1 van het LEZ-reglement, of een toegelaten voertuig
was mits registratie of toelating zoals bepaald in artikel 2.2, 1° en 2° van het LEZ-
reglement, en de aanvraag tot terugbetaling uiterlijk drie maanden na de
startdatum van de geldigheidsduur van de LEZ-dagpas wordt ingediend;
4
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-6a022cc548459e00d17749a7 (cited by lk-441c3765-7ee3-4612-8430-c707b0b82b43, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor
de aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de
aanvraag tot terugbetaling uiterlijk één week na de startdatum van de
geldigheidsduur van de LEZ-dagpas wordt ingediend.
Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot
terugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden
toegevoegd. De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-
beheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-dagpas terugbetaald op het opgegeven rekeningnummer. In dat geval wordt de
betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn
verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-352af652db8dc45425ac221d (cited by lk-441c3765-7ee3-4612-8430-c707b0b82b43, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 9 – Retributieplichtige
De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,
de bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang
tot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-441c3765-7ee3-4612-8430-c707b0b82b43, lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621, lk-a21925a2-16fa-4f75-b2ac-449fba1c1880, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6, lk-db8e482f-172c-4c85-912d-74f7118d2ea9, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-441c3765-7ee3-4612-8430-c707b0b82b43, lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621, lk-a21925a2-16fa-4f75-b2ac-449fba1c1880, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6, lk-db8e482f-172c-4c85-912d-74f7118d2ea9, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (cited by lk-441c3765-7ee3-4612-8430-c707b0b82b43, lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621, lk-a21925a2-16fa-4f75-b2ac-449fba1c1880, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6, lk-db8e482f-172c-4c85-912d-74f7118d2ea9, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### antwerp-lez-price-regulation-2026-2027 p-0cce1677d77bfe637d8cc2b1 (cited by lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
Artikel 4 – Tarieven LEZ-toelating
Een LEZ-toelating kan aangevraagd worden voor volgende voertuigen:
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en
installaties van algemeen belang;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die, door of in opdracht van het leger, de politiediensten, de
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor
noodsituaties of voor reddingsoperaties;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV, waarvan het verkoop- en motorgedeelte onafscheidbaar zijn en die
gebruikt worden voor activiteiten die vallen onder één van volgende stedelijke
reglementen:
o Het retributiereglement standplaatsen openbare markten en standplaatsen
ambulante handel op het openbaar domein;
o Het retributiereglement op inname van het openbaar en privaat domein van de
stad Antwerpen voor evenementen en manifestaties;
o Het retributiereglement op de standplaatsen op de bovenlokale en lokale
kermissen;
```

### antwerp-lez-price-regulation-2026-2027 p-86854c5b78ba029076c088af (cited by lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
• De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel
vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die
al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend
vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende
het individueel bezoldigd personenvervoer).
Het tarief bedraagt per periode en per tariefklasse:
Gewoon tarief 1 week 1 maand 4 maanden 1 jaar
(in euro)
Tariefklasse A € 35 € 60 € 170 € 455
(M1)
Tariefklasse B € 50 € 135 € 455 € 1.275
(M2/N1)
Tariefklasse C € 60 € 175 € 630 € 1.815
(M3/N2/N3)
2
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (context by lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-d1f313d8137a2155ef34b6eb (context by lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621)

```text
Artikel 7 – Terugbetaling LEZ-toelating
```

### antwerp-lez-price-regulation-2026-2027 p-b48969c10da09deadf9e68e5 (cited by lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621)

```text
§1. LEZ-toelatingen komen in aanmerking voor een volledige terugbetaling wanneer cumulatief
aan de volgende voorwaarden is voldaan:
o De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-
toelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s). De
persoon die de terugbetaling aanvraagt wordt geacht hiervoor de toestemming te
hebben bekomen van de titularis van de nummerplaat dan wel de initiële aanvrager;
o De aanvraag tot terugbetaling gebeurt binnen één van onderstaande periodes:
o Ofwel uiterlijk 1 week na de startdatum van de geldigheidsduur van de LEZ-
toelating;
o Ofwel uiterlijk drie maanden na de startdatum van de geldigheidsduur van de
LEZ-toelating als vóór de startdatum van de geldigheidsduur van de LEZ-
toelating:
▪ Ofwel de nummerplaat verbonden aan het motorvoertuig waarvoor de
LEZ-toelating werd aangevraagd, geschrapt is;
▪ Ofwel het motorvoertuig door de verzekering totaal verlies verklaard is;
▪ Ofwel de nummerplaat verbonden is aan een motorvoertuig dat voldoet
aan de gewestelijke toegangsvoorwaarden zoals bepaald in artikel 2 van
het LEZ-besluit.
Het bewijs van schrapping of het bewijs van totaal verlies of een kopie van het
inschrijvingsbewijs van het motorvoertuig waaraan de nummerplaat verbonden is, wordt in dat
```

### antwerp-lez-price-regulation-2026-2027 p-9c7b7e0d84b6e567eb498bd1 (cited by lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
geval bij de aanvraag tot terugbetaling toegevoegd.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-toelating terugbetaald op het bij de aanvraag opgegeven rekeningnummer. In dat geval
wordt de betreffende LEZ-toelating ingetrokken (en wordt de ingetrokken LEZ-toelating geacht
nooit te zijn verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-67c12f165b9ca6bba5b3f8d4 (cited by lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
§2. De LEZ-toelatingen met een geldigheidsduur van vier maanden of een jaar komen in
aanmerking voor een gedeeltelijke terugbetaling wanneer cumulatief aan de volgende
voorwaarden is voldaan:
o De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-
toelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s). De
persoon die de terugbetaling aanvraagt, wordt geacht hiervoor de toestemming te
hebben bekomen van de titularis van de nummerplaat dan wel de initiële aanvrager;
3
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
o De LEZ-toelating is nog minstens 1 maand geldig:
o Ofwel op het moment van de aanvraag tot terugbetaling, te rekenen vanaf de dag
na de aanvraag;
o Ofwel op de datum dat de nummerplaat verbonden aan het motorvoertuig
waarvoor de LEZ-toelating werd aangevraagd, geschrapt is, op voorwaarde dat de
aanvraag tot terugbetaling uiterlijk drie maanden na deze gebeurtenis wordt
ingediend;
o Ofwel op de datum dat het motorvoertuig door de verzekering totaal verlies
verklaard is, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie
maanden na deze gebeurtenis wordt ingediend;
```

### antwerp-lez-price-regulation-2026-2027 p-368b586e36a1599b62874a00 (cited by lk-a21925a2-16fa-4f75-b2ac-449fba1c1880, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
Artikel 3 – Tariefklassen
Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:
Tariefklasse Geldt voor Omschrijving
Tariefklasse A Voertuigcategorie M1 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
ten hoogste acht zitplaatsen, die van de
bestuurder niet meegerekend.
Tariefklasse B Voertuigcategorie M2 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
meer dan acht zitplaatsen, die van de
bestuurder niet meegerekend, en met een
maximale massa van ten hoogste 5 ton.
Voertuigcategorie N1 Voor het vervoer van goederen ontworpen
en gebouwde voertuigen met een
maximummassa van ten hoogste 3,5 ton.
Tariefklasse C Voertuigcategorie M3 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
meer dan acht zitplaatsen, die van de
bestuurder niet meegerekend, en met een
maximale massa van meer dan 5 ton.
```

### antwerp-lez-price-regulation-2026-2027 p-aea498f7f7111420d5ba8503 (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
Voertuigcategorie N2 Voertuig voor het vervoer van goederen
ontworpen en gebouwde voertuigen met
een maximummassa van meer dan 3,5
ton, doch niet meer dan 12 ton.
1
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Voertuigcategorie N3 Voertuig voor het vervoer van goederen
ontworpen en gebouwde voertuigen met
een maximummassa van meer dan 12 ton.
```

### antwerp-lez-price-regulation-2026-2027 p-6154b78493be8af4fc34c5d9 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 10 – Betaling en betalingsmodaliteiten
De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in
het LEZ-reglement.
```

### antwerp-lez-price-regulation-2026-2027 p-822b256fea8db51c10bad058 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 11 – Invordering
Bij betwisting over de invordering van de retributie kunnen partijen zich tot de rechtbank
wenden. De rechtbanken van Antwerpen, afdeling Antwerpen zijn bevoegd.
5
```

### antwerp-lez-regulation-2023-12-18 p-594b2b399f479d615f20a0ab (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
```

### antwerp-lez-regulation-2023-12-18 p-72bb52474262069199763a8c (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De aanvraag kan gebeuren via het e-loket. Om op geldige wijze een LEZ-toelating aan te vragen, moet:
de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één van de categorieën van artikel 4.1. van dit reglement valt. De aanvrager voegt bij zijn aanvraag alle relevante bewijsstukken toe.
de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen betaald zijn binnen de 3 kalenderdagen vanaf de dag van de aanvraag en uiterlijk op de kalenderdag na het betreden van de lage-emissiezone.
De lijst met relevante bewijsstukken is opgenomen in bijlage 2 (tot en met 26 april 2024) en bijlage 3 (vanaf 27 april 2024) van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-regulation-2023-12-18 p-ece6d3a7948c3e6bc2ba072c (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het moment dat de vergoeding bedoeld in artikel 4.4. van dit reglement ontvangen werd. Na ontvangst van de betaling zal de LEZ-beheerder binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de LEZ-toelating goedgekeurd dan wel afgekeurd werd.
```

### antwerp-lez-regulation-2023-12-18 p-9a0ed24eab28eb131d0e4d5a (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 5.3. Geldigheidsduur van de LEZ-dagpas
```

### antwerp-lez-regulation-2023-12-18 p-ac3123306a4e33e25b073f9e (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen en geeft het motorvoertuig waarvoor de LEZ-dagpas aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
```

### antwerp-lez-regulation-2023-12-18 p-e0182cda47a80d26e0be7e77 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De verleende LEZ-dagpas is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### antwerp-lez-regulation-2023-12-18 p-31884373f85a421b191677e4 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 5.2. Procedure en voorwaarden
```

### antwerp-lez-regulation-2023-12-18 p-0fa8b0a513bf78ba52e6b3cf (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-dagpas kan maximum 12 keer per kalenderjaar aangekocht worden voor de betrokken nummerplaat.
De LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangekocht worden.
```

### antwerp-lez-regulation-2023-12-18 p-66c04797018020469c1cdc2e (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. Bij het aankopen van een LEZ-dagpas worden de nummerplaat en het land van inschrijving aan de LEZ-beheerder bezorgd.
```

### antwerp-lez-regulation-2023-12-18 p-e4b31eb2d1e5d0fe6ea85523 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De registratie bedoeld in artikel 2.2, 1° van dit reglement moet ten laatste binnen de termijn voorgeschreven in het LEZ-besluit uitgevoerd zijn. De registratieprocedure kan ten vroegste 4 maanden voor het betreden van de lage-emissiezone opgestart worden. De registratie kan gebeuren via een e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-b582b21e4753162338ff70e6 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De registratie bedoeld in artikel 2.2, 4° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn. De aanvrager dient het bewijs van de goedgekeurde registratie en het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar bedoeld in artikel 7.2. van dit reglement. Wanneer aan deze voorwaarden cumulatief is voldaan, wordt het voertuig alsnog als een toegelaten voertuig beschouwd en vervalt de administratieve geldboete, wat zal worden vastgesteld door de beboetingsambtenaar. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-7ae85ce09688ab66be4e744f (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. Om een motorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante (bewijs)stukken over.
De lijst met relevante bewijsstukken voor de periode tot en met 26 april 2024 is opgenomen in bijlage 2 van dit reglement. De lijst met relevante bewijsstukken voor registraties die geldig zijn vanaf 27 april 2024 is opgenomen in bijlage 3 van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-price-regulation-2026-2027 p-fe9d8f384b4f4ee8a5a9dcf1 (cited by lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
o Ofwel op de datum dat de nummerplaat verbonden is aan een motorvoertuig dat
voldoet aan de gewestelijke toegangsvoorwaarden zoals bepaald in artikel 2 van
het LEZ-besluit, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie
maanden na deze gebeurtenis wordt ingediend.
Het bewijs van schrapping of het bewijs van totaal verlies of een kopie van het
inschrijvingsbewijs van het motorvoertuig waaraan de nummerplaat verbonden is, wordt in dat
geval bij de aanvraag tot terugbetaling toegevoegd.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het resterende aantal
volledige maanden van de LEZ-toelating terugbetaald op het bij de aanvraag opgegeven
rekeningnummer. De terug te betalen som wordt berekend door het totaal betaalde tarief voor
de LEZ-toelating te delen door het totaal aantal maanden van de LEZ-toelating en dit vervolgens
te vermenigvuldigen met het resterende aantal volledige maanden van de LEZ-toelating. In dat
geval wordt de LEZ-toelating opgeheven (voor de periode waarop de terugbetaling betrekking
heeft).
```

