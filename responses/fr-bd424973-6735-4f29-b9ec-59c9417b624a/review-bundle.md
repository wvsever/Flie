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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-86ff7ca2-10ab-4379-9358-02b8660c302f

- inputSha256: `ff7c716c2c3e739e20ad5ea5db71905f831cb9f40d8579079cc26b36f1c2f3d5`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (cited), royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (cited), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (cited), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), workinginbelgium-check-in-and-out-at-work/p-3259d9da7471d04c34726735 (context), workinginbelgium-check-in-and-out-at-work/p-19ea28f96f39d33b06db5f21 (cited), workinginbelgium-check-in-and-out-at-work/p-b3e24de8eb5b6e2dfc374232 (context), rsz-checkinatwork-webservice-page/p-9a8ae36cbd7843f7ebfd437e (context), rsz-checkinatwork-webservice-page/p-1e9cba2ca1270dc53463effc (cited), rsz-checkinatwork-webservice-page/p-476d8af9648181a65eddddf6 (cited), rsz-checkinatwork-webservice-page/p-b98d0f43702bce13aae722c8 (cited), rsz-checkinatwork-webservice-page/p-b9be1eb694a99ac4497683a7 (context), rsz-checkinatwork-webservice-page/p-2ce8f03f46273a548ff430e0 (cited), rsz-checkinatwork-webservice-page/p-e1fd0ac09dc92f6b98f96248 (context), rsz-checkinatwork-rest-user-guide-1-4/p-e443d6b05121348681387164 (context), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-c1ece5c8a28d3fb7504db1c8 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), cleaning-attendance-royal-decree-2024/p-5208533ad9be31af313c2377 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (cited), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86ff7ca2-10ab-4379-9358-02b8660c302f","kind":"obligation","title":"Royal decree 11 February 2014 art. 9, from 1 January 2027: presence registration by another method uses an RSZ electronic interface for immediate registration only (RSZ guidance: new service from 1 April 2027; not for cleaning activities)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface"},{"id":"e3","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit worden de woorden \"hetzij onmiddellijk hetzij anticipatief\" vervangen door het woord \"onmiddellijk\"."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"3° ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt. Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven."},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e11","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e12","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je kunt je aanwezigheid op twee manieren registreren."},{"id":"e13","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je gaat naar de eigen app van je werkgever, waar je je"},{"id":"e14","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je krijgt van je werkgever een QR-code of een weblink."},{"id":"e15","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je gaat zelf naar de onlinedienst Check in and out"},{"id":"e16","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"Je werkgever kan er ook voor kiezen om de registratie"},{"id":"e17","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"automatisch uit te voeren als je je registreert met je"},{"id":"e18","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-19ea28f96f39d33b06db5f21","quote":"alles over de aanwezigheidsregistratie met een smartphone of via een webservice"},{"id":"e19","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-1e9cba2ca1270dc53463effc","quote":"registreren uw medewerkers zich met een badge, track and trace, of een andere toepassing."},{"id":"e20","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan."},{"id":"e21","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Configureer het REST-kanaal in Chaman."},{"id":"e22","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Vraag een toegangstoken aan."},{"id":"e23","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"Productie https://services.socialsecurity.be/REST/presenceRegistration/v1"},{"id":"e24","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"De aanwezigheden moeten onmiddellijk en ter plaatse"},{"id":"e25","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"De RSZ kent geen certificering toe aan de oplossingen van uw softwareleverancier"},{"id":"e26","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"u niet vrijstelt van de aansprakelijkheid die voortvloeit uit de toepassing van de wet."},{"id":"e27","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-f2d5dd83c742baa894a3013d","quote":"via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand"},{"id":"e28","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-f2d5dd83c742baa894a3013d","quote":"het aanmaken van een webserviceaccount in Channel Management."},{"id":"e29","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-4717a5e587848c87d19fb144","quote":"Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier."},{"id":"e30","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-4717a5e587848c87d19fb144","quote":"opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt."},{"id":"e31","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem."},{"id":"e32","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c1ece5c8a28d3fb7504db1c8","quote":"de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en"},{"id":"e33","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e34","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e35","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e36","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e37","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e38","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e39","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes"},{"id":"e40","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e41","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel"},{"id":"e42","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;"},{"id":"e43","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e44","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-e13d5c7e2ad47ec29a7c9659","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e45","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e46","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."}],"actor":{"text":"User registering presence by a method other than the on-site device.","evidenceIds":["e1"]},"action":{"text":"Use the electronic interface provided by RSZ, which allows immediate registration only (no longer in advance), under the user's responsibility.","evidenceIds":["e2","e1","e3"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act: the persons of art. 31bis, § 1, on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount).","evidenceIds":["e4","e5"]},{"text":"Devices outside the workplace must meet the same functional, technical and security requirements as the on-site device and means of arts. 2 and 3.","evidenceIds":["e6"]},{"text":"A registration by another method is made at the latest on the day of presence itself and no later than the moment the person enters the workplace, with a positive acknowledgement of receipt (art. 11, 3°). The royal decree of 16 September 2026 repeals only art. 11, 5°, not 3°.","evidenceIds":["e7","e8"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law) names Check in and out at work as its online service for the IN and OUT registrations, says that from 1 April 2027 works in immovable property can no longer be registered in Check in at work, and announces more information on the Check in and out at work portal page.","evidenceIds":["e9","e10","e11"]},{"text":"RSZ guidance for Check in and out at work from 1 April 2027 (leaflet, INSTRUCTION, not law): a person registers in one of two ways: with a smartphone, through the employer's own app, through a QR code or web link from the employer that opens Check in and out at work, or by going to Check in and out at work directly; or with a badge or another means of the employer, where the employer may choose to perform the registration automatically. The Working in Belgium page refers to registration with a smartphone or through a webservice.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"RSZ guidance (webservice page and REST user guide 1.4; technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): where an employer uses RSZ's webservice as transmission channel, its staff register with a badge, track and trace or another application; the employer registers on the social security portal and appoints a main access manager, configures the REST channel in Chaman, requests an access token and uses it for the calls to REST/presenceRegistration/v1 (simulation and production endpoints); presences must be registered immediately and on site; a software supplier's certificate suffices to send registrations, but reading them back requires the client's own certificate; RSZ does not certify suppliers' software, and using a supplier does not relieve the employer of its liability under the law.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e10"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own rule for another automatic registration method (arts. 1 and 2): an electronic interface provided by RSZ that registers immediately, under the user's responsibility, the start and end of the activities and the rest breaks (persons of art. 23, 1°) or the arrival at and departure from the workplace (persons of art. 23, 2° and 3°); devices outside the workplace must meet the same functional, technical and security requirements as the device and means of its arts. 4 and 5. It provides for immediate registration only. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41","e42","e43"]}],"timing":[{"text":"From 1 January 2027 the words \"hetzij onmiddellijk hetzij anticipatief\" are replaced by \"onmiddellijk\" and art. 10 on advance registration is repealed (royal decree of 16 September 2026, arts. 5, 6 and 8); the interface requirement and the device condition are not amended.","evidenceIds":["e3","e44","e45","e46"]},{"text":"RSZ guidance (INSTRUCTION, not law): Check in and out at work applies to works in immovable property from 1 April 2027. The date in the law is 1 January 2027.","evidenceIds":["e33","e45","e46"]}],"limitations":["There is no archived consolidation of the 2014 decree from 2027; the wording is put together from the Justel text (updated to 19 December 2022) and the amending decree of 16 September 2026, and must be checked against a consolidation. Amendments between those dates, if any, were not checked.","RSZ guidance (not law) gives another date: IN and OUT registration for works in immovable property from 1 April 2027, with Checkinatwork until then. The date in the law is 1 January 2027 (royal decree of 16 September 2026, art. 8); guidance does not amend it. Both readings and their sources are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1. No archived legal text sets 1 April 2027 or a transitional period.","Which routes 'another method' has is described only by guidance. RSZ's webservice page and REST user guide 1.4 describe the interface of Check in and out at work, not of the current Checkinatwork service; they do not refer to art. 9 and do not say whether that service replaces the Checkinatwork gateway, so whether the gateway is closed or kept until 31 March 2027 stays open.","Title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 (programme-act-2026) amends the Welfare Act from the same date, not this royal decree. Its art. 126 requires immediate sending to the database; its art. 127, 3°, adds that where the registration means used on the site is the online application of social security, each person presenting at the site must have their own registration means. It does not describe the electronic interface or the gateway.","Preparatory note, recorded and not resolved: the bill's explanatory memorandum (doc 56-1378/001, on Welfare Act art. 31quater) says registration can no longer be made from another place, while art. 9, as amended, keeps the condition on devices outside the workplace.","The rule until 31 December 2026 is in lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234.","Relevant to an integration via RSZ's interface; Flie submits nothing official without the authorised route.","Research proposition, not validated; empty arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-4b84b0ee-711f-4b89-ab06-e85701bca69e","evidenceIds":["e2","e3"],"note":"Successor for the period from 1 January 2027 (immediate registration only)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e45","e46"],"note":"Art. 8 of the royal decree of 16 September 2026: art. 5, which changes art. 9, is in force from 1 January 2027. RSZ gives 1 April 2027 for its new service; that is guidance and does not amend art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce

- inputSha256: `0614ca356c9febd88229c067ec1643cf8e157a885c113a410bcf48d7fa1413d9`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (context), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (cited), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (context), royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (cited), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce","kind":"obligation","title":"Until 31 December 2026: a presence registration made one or more days in advance must state the day or days of actual presence (royal decree of 11 February 2014, art. 7, 4°, last sentence; repealed from 1 January 2027)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld."},{"id":"e2","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e3","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e4","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e6","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e9","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014."},{"id":"e10","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"Wanneer een registratie wordt uitgevoerd een of meer dagen vóór de dag(en) van aanwezigheid waarop die betrekking heeft, dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld."},{"id":"e11","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers"}],"actor":{"text":"Whoever registers in advance: a self-employed person for own work, or an employer for its employees (art. 10).","evidenceIds":["e11"]},"action":{"text":"State the day or days of actual presence to which the registration relates.","evidenceIds":["e1","e10"]},"conditions":[{"text":"The registration is made one or more days before the day or days of presence.","evidenceIds":["e10"]}],"timing":[{"text":"The sentence is repealed from 1 January 2027 (royal decree of 16 September 2026, arts. 3 and 8).","evidenceIds":["e2","e3","e4","e5"]},{"text":"RSZ guidance (INSTRUCTION, not law) puts the start of the new registration duty on 1 April 2027 and says that from then works in immovable property can no longer be registered in Check in at work. It says nothing about this sentence and does not amend the decree.","evidenceIds":["e6","e7","e8"]}],"limitations":["Registration in advance itself is recorded in lk-3a60caae-c47c-45de-9958-a4f762dd081d and ends on the same day. No replacing rule exists; from 1 January 2027 registration is at each arrival and departure (lk-47f4364c-db3f-4846-b262-8988321a843c).","No archived text with legal force says what happens to registrations made in December 2026 for days from 1 January 2027.","Cleaning activities have their own registration rules since 2024 (exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531; data lk-a5c735e6-512e-4d89-8d46-95ee073a3342); this decree does not apply to them.","Text read in the archived Justel consolidation, updated to 19 December 2022.","Split on 25 December 2026 from lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc; this record states only the duty to state the days of actual presence for a registration made in advance (art. 7, 4°, last sentence).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e9"],"note":"Art. 18 of the royal decree. The archived consolidation shows no amendment of art. 7."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3","e4","e5"],"note":"Exclusive: repealed by art. 3 of the royal decree of 16 September 2026, in force on 1 January 2027 (art. 8)."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc","evidenceIds":["e1"],"note":"Successor for the duty to state the days of actual presence for a registration made in advance (art. 7, 4°, last sentence)."}]}
```

## lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925

- inputSha256: `6b79a5f0e7c46e8ca7ea19c623fba0f171a3343c7a7ec7911fe019aa65440e59`
- dependencyDigests: `{}`
- passages: withholding-exemption-amendment-royal-decree-2024-12-20/p-937f57b53049c12c6c380756 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-2a18768ecc7480fcd23b5f2e (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-b3345a16e9a0b9bd58730c9c (context), various-fiscal-provisions-act-2024-05-12/p-18ce0a54a1e4769fa28bdb6b (context), various-fiscal-provisions-act-2024-05-12/p-1a43f4d596ed6eebfcecb89d (cited), various-fiscal-provisions-act-2024-05-12/p-02ad4c95f890cf73374f1ce0 (context), circular-2026-c-40-overtime-road-rail-works/p-54a4292a98469e7f1caf0de4 (context), circular-2026-c-40-overtime-road-rail-works/p-622059d831de21185a08567e (cited), circular-2026-c-40-overtime-road-rail-works/p-c35789d6576604266c7d7b47 (context), circular-2026-c-40-overtime-road-rail-works/p-6020d3f6273baf0bde43375b (context), circular-2026-c-40-overtime-road-rail-works/p-71d51ec4984d0c1bd8aae3db (cited), circular-2026-c-40-overtime-road-rail-works/p-d96ed5a6fd1e310303291a05 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-5529f87312fe5b4010a1f939 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-74445ac48c0b5b98a4a41c69 (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-e60bb25d62fcf02b0759836c (context), itc-royal-decree-annex-iiibis-historical/p-63318b3a00eec1fbd1b23616 (context), itc-royal-decree-annex-iiibis-historical/p-fdf04d67218e38d0a9377643 (cited), itc-royal-decree-annex-iiibis-historical/p-c6f0ff5b4d0f53e88c0f72a8 (context), overtime-withholding-royal-decree-2026-07-22/p-4db185bab5149d44f46b82c4 (context), overtime-withholding-royal-decree-2026-07-22/p-f8057eeefdf33518ea44b49c (cited), overtime-withholding-royal-decree-2026-07-22/p-d4e1fb73e1584bd41554b6e5 (context), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (cited), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925","kind":"obligation","title":"Until 31 December 2025: withholding-tax codes 82 and 83 for overtime on road or rail works under the 280-hour ceiling (annex IIIbis KB/WIB 92, version for overtime performed from 1 June 2024)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"82 overwerk - wegen- of spoorwerkwerken - 20 pct. overwerktoeslag"},{"id":"e2","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"83 overwerk - wegen- of spoorwerkwerken - 50 of 100 pct. overwerktoeslag"},{"id":"e3","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken"},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e7","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"bedoelde aangifte met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'."},{"id":"e8","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing"},{"id":"e9","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend"},{"id":"e10","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"Er zijn dan automatisch nalatigheidsintresten verschuldigd"},{"id":"e11","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"elk jaar en per werknemer een keuze moet maken tussen de toepassing van:"},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:"},{"id":"e13","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-74445ac48c0b5b98a4a41c69","quote":"Artikel 2, a) tot g), i) en j) is van toepassing op het overwerk dat vanaf 1 juni 2024 wordt gepresteerd."},{"id":"e14","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-fdf04d67218e38d0a9377643","quote":"Bijlage IIIbis, 44, 45, 51, 52, 55, 58, 59, 82, 83 en aanvulling, treedt in werking op 10.01.2025 en is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd"},{"id":"e15","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-f8057eeefdf33518ea44b49c","quote":"is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend"},{"id":"e16","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend"}],"actor":{"text":"Employer claiming the overtime withholding-tax exemption of art. 275/1 WIB 92 for road or rail works.","evidenceIds":["e3","e4"]},"action":{"text":"Used code 82 (overtime premium of 20 pct.) or code 83 (premium of 50 or 100 pct.) in the second withholding-tax return.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for employers that mainly carry out road works (excluding the laying of underground pipes and cables) or rail works for which the authorities impose work at weekends, on public holidays or at night, that use the electronic presence registration system of chapter V, section 4 of the Welfare Act, and only for workers who actually carried out such works during all the overtime hours for which the exemption is claimed (art. 275/1, eighth paragraph, second dash).","evidenceIds":["e4","e5","e6"]},{"text":"Only if no overtime exemption under codes 44, 45, 51, 52, 55, 58 or 59 was yet claimed for that worker in that year.","evidenceIds":["e3","e7"]},{"text":"Guidance (circular 2026/C/40): the employer chooses each year and per worker between the 180-hour route (codes 44/45, then 51/52) and the 280-hour route (codes 82/83). It may not postpone the second return until the hours of the year are known: that return is in principle filed with the first, within 15 days after the month of payment. A later change of choice is possible by corrective returns, with automatic late-payment interest where more withholding tax becomes due.","evidenceIds":["e8","e9","e10","e11"]}],"quantities":[{"text":"Ceiling of 280 overtime hours per worker and per year, instead of 130.","evidenceIds":["e4","e12"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-7801bf03-6473-42f5-a903-064dd8a2c1dd, which joined rules with different periods. This record holds codes 82 and 83 (road and rail works) in the version of the royal decree of 20 December 2024. The original keeps its text and history.","The version for remuneration paid or granted from 1 January 2026 is in lk-686c4323-4652-483d-8367-9b17a6aac0be. The 280-hour ceiling of this period is in lk-c6fc3274-ffe6-4173-bf07-f28faa5a9f3e.","Which version governs overtime performed in 2025 and paid in 2026 is open; see lk-10b367f4-7483-4d30-ab19-98c0d31f5004.","Flie could at most supply overtime totals per worker, work type and month; the declaration and the choice of code remain with payroll or the social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-7801bf03-6473-42f5-a903-064dd8a2c1dd","evidenceIds":["e1","e2"],"note":"This record holds codes 82 and 83 (road and rail works) in the version of the royal decree of 20 December 2024."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e13","e14"],"note":"Art. 2, i) and j) of the royal decree of 20 December 2024, which inserts the two codes, applies to overtime performed from 1 June 2024."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e15","e16"],"note":"Exclusive, for remuneration paid or granted from this day: the codes stay, but with the reference and the rule of precedence of the royal decree of 22 July 2026 (see the successor version). Which version governs overtime performed in 2025 and paid in 2026 is not settled by an archived text."},"verifiedOn":"2026-12-25"}}
```

## lk-967f1df8-7ac8-4563-b2f0-690eba381d53

- inputSha256: `2da4533b3687e3a6be704d14a947a527b01c309c7d5aaea296df2a44269ac31c`
- dependencyDigests: `{}`
- passages: rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (cited), rsz-ciao-employer-page/p-73690db743d47a0ba420829d (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (cited), workinginbelgium-check-in-and-out-at-work/p-907c9b5d1e34a8a465c4765a (context), workinginbelgium-check-in-and-out-at-work/p-2eb271f344e826ff4c94173c (cited), workinginbelgium-check-in-and-out-at-work/p-fcc6baffc68bf812b21c946c (context), workinginbelgium-check-in-and-out-at-work/p-97a1cba0740e7e32089681ac (cited), workinginbelgium-check-in-and-out-at-work/p-e07971dba20d4822bfd7ac02 (context), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), rsz-ciao-who/p-c9c319f46a54253e2f99066f (context), rsz-checkinatwork-rest-user-guide-1-4/p-5c94717b14946d7c5d8bf3b7 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-04504bc7505f89f235039925 (context), rsz-checkinatwork-rest-user-guide-1-4/p-e443d6b05121348681387164 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-c1ece5c8a28d3fb7504db1c8 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8682cab9d0bf2bdcb82cb559 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-72772a730fffdeb02506a31c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-382351b3d3131cc0fede9024 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (context), chamber-doc-56-1378-001-programme-act-bill/p-17a42a1dbe7ff4068b314c8f (context), chamber-doc-56-1378-001-programme-act-bill/p-159ec6f84c25fb86a640d588 (cited), chamber-doc-56-1378-001-programme-act-bill/p-14de450289fcedef93825c7e (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-967f1df8-7ac8-4563-b2f0-690eba381d53","kind":"obligation","title":"RSZ guidance (not law): Check in and out at work (from 1 January 2027 under the royal decree of 16 September 2026; RSZ guidance: from 1 April 2027): each person doing works in immovable property at places where the works total EUR 500,000 or more excluding VAT (cleaning excluded) registers their own arrival (IN) and departure (OUT) immediately and on site; no advance registration, rest breaks not registered","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren."},{"id":"e2","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert."},{"id":"e3","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro."},{"id":"e4","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden."},{"id":"e5","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e6","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je kunt je aanwezigheid op twee manieren registreren."},{"id":"e7","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je krijgt van je werkgever een QR-code of een weblink."},{"id":"e8","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"automatisch uit te voeren als je je registreert met je"},{"id":"e9","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"hun eigen registraties te raadplegen."},{"id":"e10","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-2eb271f344e826ff4c94173c","quote":"De aanwezigheidsregistratie is verplicht zodra dit bedrag bereikt is, aan het begin van de werken of tijdens de werken."},{"id":"e11","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-97a1cba0740e7e32089681ac","quote":"Als werkgever kunt u de registratie niet op voorhand doen."},{"id":"e12","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats."},{"id":"e13","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is."},{"id":"e14","sourceId":"rsz-ciao-who","passageId":"p-bfa84f645166527572e18812","quote":"Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden."},{"id":"e15","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-5c94717b14946d7c5d8bf3b7","quote":"1.4 03/09/2026 Integratie van de aanpassingen van release 2.0.0"},{"id":"e16","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"Een aanwezigheidsregistratie komt overeen met het registreren van een IN- of OUT-beweging van een werker"},{"id":"e17","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"IN: begin van een prestatie of einde van een pauze, of aankomst op de werkplaats"},{"id":"e18","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"OUT: einde van een prestatie of begin van een pauze, of vertrek van de werkplaats"},{"id":"e19","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De werker, geïdentificeerd aan de hand van zijn INSZ;"},{"id":"e20","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;"},{"id":"e21","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De datum en het tijdstip van registratie;"},{"id":"e22","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De referte naar de aangifte in Catena waaraan de registratie gekoppeld is."},{"id":"e23","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"via de mobiele toepassing CIaO;"},{"id":"e24","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-f2d5dd83c742baa894a3013d","quote":"via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand"},{"id":"e25","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e26","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e27","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-8682cab9d0bf2bdcb82cb559","quote":"20 maart 2026 20 mars 2026"},{"id":"e28","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"een check-out in real time voorziet en dat op 1 januari"},{"id":"e29","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"2027 in werking zou treden, moet daarom zorgen voor"},{"id":"e30","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-159ec6f84c25fb86a640d588","quote":"uitgebreide registratie moet in real time gebeuren, met"},{"id":"e31","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-159ec6f84c25fb86a640d588","quote":"name door de betrokkene zelf op de bouwplaatsen op"},{"id":"e32","sourceId":"rsz-ciao-who","passageId":"p-bfa84f645166527572e18812","quote":"Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties."},{"id":"e33","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c1ece5c8a28d3fb7504db1c8","quote":"de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en"},{"id":"e34","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e35","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e36","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e37","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"}],"actor":{"text":"Each person doing the works: employees, self-employed persons, temporary agency workers, student workers and trainees (RSZ guidance, INSTRUCTION, not law); responsibility lies both with the enterprise that puts the person to work and with the person.","evidenceIds":["e1","e2"]},"action":{"text":"Registers their own presence in Check in and out at work: an 'in' on arriving at the workplace and an 'out' on leaving it, immediately and on site ('in real time'), with a smartphone (employer's app, QR code or web link from the employer, or the service directly) or with a badge or other means of the employer, which the employer may register automatically; the person can consult their own registrations; an employee reports an error in a registration to the employer within 30 days of the registration date, and a self-employed person contacts RSZ about changes (RSZ guidance). FOD WASO's Beswic article (guidance) reads the Programme Act as requiring real-time registration by the person and makes the (sub)contractor responsible for making the check-out possible in practice.","evidenceIds":["e1","e4","e5","e6","e7","e8","e9","e12","e13","e14","e32"]},"conditions":[{"text":"Works in immovable property (except cleaning) and delivery of ready-mixed concrete, at places where the total amount of the works excluding VAT is 500,000 euro or more; registration is compulsory as soon as that amount is reached, at the start or during the works (RSZ guidance, Working in Belgium page).","evidenceIds":["e3","e10"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): an IN or OUT registration records a worker's IN or OUT movement at a workplace and contains the worker's INSZ, the workplace by geographic coordinates or address, the date and time, and the reference of the Catena declaration it is linked to; it is made through the CIaO mobile application or through the REST webservice PresenceRegistration, possibly built into an existing registration system; the webservice only accepts registrations made in real time and does not accept registrations sent more than 10 minutes late. The guide's IN and OUT definitions also cover the end and start of a break, which the construction guidance above says are not registered.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e33","e34"]}],"exceptions":[{"text":"Rest breaks are not registered; registration cannot be made in advance, and an employer cannot register in advance.","evidenceIds":["e4","e1","e11"]}],"timing":[{"text":"Legislation: from 1 January 2027, the date on which the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act of 30 May 2026 (mandatory registration on temporary or mobile construction sites) in force. Until 31 December 2026 the current Checkinatwork rules apply (lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426; RSZ guidance on the current service: lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83 and lk-af846e3c-81c1-4ff1-96ce-6b2820d44329).","evidenceIds":["e35","e36","e37"]},{"text":"RSZ guidance (INSTRUCTION, not law): the registration for works in immovable property applies from 1 April 2027. Guidance does not amend art. 8 of the royal decree; this record chooses no reading beyond using the legal date for its period.","evidenceIds":["e3","e34"]},{"text":"Preparatory texts (not law): in the Social Affairs committee report of 20 March 2026 the minister says the system with check-in and check-out in real time would enter into force on 1 January 2027; the explanatory memorandum to the Programme Act bill (doc 56-1378/001) says the new registration must be made in real time by the person concerned on the site. Neither mentions 1 April 2027.","evidenceIds":["e27","e28","e29","e30","e31"]}],"quantities":[{"text":"500,000 euro excluding VAT, total amount of the works at the place (as stated by RSZ guidance).","evidenceIds":["e3"]}],"limitations":["Sources are RSZ's Check in and out at work employer page (rsz-ciao-employer-page), 'who' page (rsz-ciao-who) and leaflet (rsz-ciao-leaflet-construction), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09), all INSTRUCTION: guidance, not law. The legislation they rest on is the Welfare Act, art. 31quinquies and 31sexies as amended by the Programme Act of 30 May 2026, arts. 126 and 127 (recorded in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe and lk-47f4364c-db3f-4846-b262-8988321a843c): registration possible before entering and before leaving, registration at each arrival and departure, and own registration means when the social security online application is used. In the Act, art. 31sexies, § 1 already obliges each person presenting himself on the site to register his presence immediately (as described in nar-advice-2465-attendance-registration), now at each arrival and departure, and art. 31quinquies, third paragraph, has each contractor enable each person to register himself before entering or leaving; the words 'in real time' and the statement that an employer can no longer register for the worker are the guidance's and Beswic's reading and were not found as such in the archived Act or decree texts.","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","The leaflet's two-column PDF text is interleaved in extraction; quotes stop at line ends. The leaflet's sign-in and geolocation requirements apply to the Check in and out at work service itself, not necessarily to an employer's app or badge; The data and format of an IN or OUT message are now documented by RSZ's REST user guide 1.4 for Check in and out at work (technical guidance, not law; see the follow-up below).","Flie relevance: a worker's own check-in and check-out in Flie is an internal record; it is not an official registration unless sent through an authorised RSZ route and positively confirmed. Flie must not register a worker in advance or on the worker's behalf as an official registration, and must not present an offline or queued time as the official time. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 (rsz-checkinatwork-rest-user-guide-1-4) and webservice page (rsz-checkinatwork-webservice-page), both technical guidance for Check in and out at work, not for the current Checkinatwork service, and not law, are archived and settle how an IN or OUT reaches RSZ in that service through an employer's system and with which data (INSZ, workplace coordinates or address, date and time, type, employer, Catena reference); a condition was added. Both are undated as to the construction regime: the guide names neither construction nor 1 April 2027, and its IN/OUT definitions include breaks. The archived OpenAPI 1.4.1 (rsz-checkinatwork-rest-openapi-1-4-1) has no indexed passages; read for context only, it marks the Catena reference as not required on creation (\"highly recommended\"), while the guide marks it required. Committee report 024 and the bill's explanatory memorandum were read (timing claim added): they give only 1 January 2027. Still open: the legal basis for 1 April 2027 and what applies from 1 January to 31 March 2027.","The record holds the guidance on who registers and when together with the technical statements of the REST user guide 1.4 (message content, channels and the 10-minute limit for late registrations)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e35","e36","e37","e3","e34"],"note":"Future rule until 31 December 2026. The date is that of the royal decree of 16 September 2026, art. 8. RSZ guidance gives 1 April 2027 for the same registration (e3, e34); the conflict is recorded in the limitations and in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the texts read; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8

- inputSha256: `6dc55a7ddf6e486b4ca62e629b4d67d6680fd49b323cd2e7f0178122dcaf3c51`
- dependencyDigests: `{}`
- passages: rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (context), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context), rsz-withholding-overview/p-50b3ddc74eb1764916032b11 (context), rsz-withholding-overview/p-0ee4bffe381d021be804e4ae (cited), rsz-withholding-overview/p-1110af1bbcfa3b670675303f (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-withholding/p-3affbc604c201fc2c9a6870d (context), rsvz-withholding/p-fc4f6ce8d1e9452c02bf26cd (cited), rsvz-withholding/p-afb09957dc88331aaa99ce81 (context), dlpa-withholding-self-employed-2026-10-01/p-33c8a5fd6c24fb30cebeb275 (context), dlpa-withholding-self-employed-2026-10-01/p-a1c29d4f3fec3af9eb3cc400 (cited), dlpa-withholding-self-employed-2026-10-01/p-234261845802ecc2b5a7d0f5 (cited), dlpa-withholding-self-employed-2026-10-01/p-7c1d5dff22339172a4742dfb (context), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8","kind":"threshold","title":"Self-employed social debt for RSVZ withholding in 2026: content, exclusions and the threshold of EUR 2,647 that applies until 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Een sociale schuld omvat voornamelijk onbetaalde sociale bijdragen als zelfstandige, bepaalde\nadministratieve geldboetes of de jaarlijkse vennootschapsbijdrage."},{"id":"e2","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Schulden die onder een nageleefd\nafbetalingsplan vallen of waarover een geschil loopt voor de rechtbanken, tellen niet mee voor de\ntoepassing van de inhoudingsplicht."},{"id":"e3","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De nog verschuldigde sociale bijdragen en bijkomende kosten, alsook administratieve boetes opgelegd door het RSVZ"},{"id":"e5","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De nog verschuldigde bedragen gevorderd in het kader van hoofdelijke aansprakelijkheid"},{"id":"e6","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De nog verschuldigde jaarlijkse forfaitaire bijdrage en bijkomende kosten."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld\nin dit besluit of in zijn uitvoeringsbesluit;"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,\nderde lid;"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast;"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat"},{"id":"e14","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e15","sourceId":"rsvz-withholding","passageId":"p-fc4f6ce8d1e9452c02bf26cd","quote":"De administratieve geldboeten voor laattijdige en fictieve aansluiting en de eventueel gemaakte kosten zullen worden opgenomen in een latere fase."},{"id":"e16","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-a1c29d4f3fec3af9eb3cc400","quote":"administratieve geldboeten voor laattijdige en fictieve aansluiting;"},{"id":"e17","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-234261845802ecc2b5a7d0f5","quote":"de betrokken bedragen worden betwist voor de rechtbank;"},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot\nmaximaal 5.000 euro."},{"id":"e19","sourceId":"rsvz-withholding","passageId":"p-fc4f6ce8d1e9452c02bf26cd","quote":"De invoering van de inhoudingsplicht zal gefaseerd verlopen in functie van het bedrag van de samengevoegde sociale schuld, te beginnen met de grootste samengevoegde sociale schulden."},{"id":"e20","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:"},{"id":"e21","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"Undertakings in the 'works in immovable property' sector under the self-employed social status (debtor side).","evidenceIds":["e1","e4"]},"action":{"text":"A self-employed social debt mainly comprises unpaid self-employed social contributions and costs, certain RSVZ administrative fines, amounts claimed under joint liability (company for its partners/directors, self-employed person for helpers) and the unpaid annual company contribution. Art. 15/1 § 1, 5° of royal decree no. 38 defines it as due contributions with accessories and administrative fines under the decree or its implementing decree, amounts owed as jointly liable under art. 15 § 1 third paragraph, and the annual flat-rate company contribution (art. 91 of the Act of 30 December 1992) with its increases and accessories.","evidenceIds":["e1","e4","e5","e6","e7","e8","e9"]},"exceptions":[{"text":"Guidance: debts under a respected instalment plan or subject to a pending court dispute do not count.","evidenceIds":["e2"]},{"text":"Guidance: debts below the statutory threshold do not trigger the regime.","evidenceIds":["e3"]},{"text":"Law: amounts whose sum does not exceed the indexed base amount of EUR 558.55 are not social debts.","evidenceIds":["e10"]},{"text":"Law: amounts whose payment term has not expired when RSVZ checks, amounts under a correctly respected instalment plan with the social insurance fund or the bailiff, and amounts of a debtor that already has an RSZ (art. 30bis/30ter) and tax (art. 55 Recovery Code) debt are not social debts.","evidenceIds":["e11","e12","e13"]},{"text":"SECONDARY (DLPA article, not law): repeats that amounts contested before the court are excluded.","evidenceIds":["e17"]}],"timing":[{"text":"RSVZ guidance (not law): administrative fines for late and fictitious affiliation, and any costs incurred, will be included only in a later phase.","evidenceIds":["e15"]},{"text":"RSVZ guidance (not law): the withholding will be introduced in phases by the amount of the aggregated social debt, starting with the largest; no archived legal text provides this phasing.","evidenceIds":["e19"]},{"text":"SECONDARY (DLPA article, not law): lists fines for late and fictitious affiliation among the social debts without mentioning a later phase.","evidenceIds":["e16"]}],"quantities":[{"text":"Threshold stated as EUR 2,647 for 2026 only (RSVZ guidance), so until 31 December 2026. The law adjusts the amount on 1 January of each year; the amount for 2027 is not archived and must not be guessed.","evidenceIds":["e3","e10"]},{"text":"Statutory base amount EUR 558.55 linked to the art. 14 § 1 index; the 2026 art. 14 § 1 fraction is 676,50/142,75. The King may, by a decree deliberated in the Council of Ministers, raise 'het bedrag bedoeld in 5°' to at most EUR 5,000; no decree using this power is cited here, and the 2026 figure is consistent with indexation alone (see limitations).","evidenceIds":["e10","e14","e18","e20"]}],"limitations":["This record is about calendar year 2026. The definition of social debts and the exclusions have no end date and go on in lk-7de305a5-c478-4dbd-bc93-071a8e083578, lk-06568953-81fa-433e-a50f-d0e96f0af424 and lk-581d76b9-3466-41bc-acbe-1a7546151bda; lk-7de305a5-c478-4dbd-bc93-071a8e083578 also holds the phased introduction and the conflict on debts disputed in court. The base amount and its indexation are in lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9. No record holds the 2027 amount.","e1 to e3 are an RSVZ press release of 28 September 2026 and e4 to e6 an archived RSZ guidance page, not legislation. e15 is RSVZ web guidance (instruction). e16 and e17 are a DLPA law-firm article (SECONDARY commentary, not law and not official guidance). The legal content is now checked against art. 15/1 § 1, 5° of royal decree no. 38 (royal-decree-38-1967, Justel consolidation to 1 June 2026; art. 15/1 in force 1 July 2024). The Programme Act of 30 May 2026, art. 142, amends only §§ 4 to 6 and does not change this definition.","Conflict (guidance vs legislation): the press release excludes debts 'waarover een geschil loopt voor de rechtbanken'; the statutory exclusions in art. 15/1 § 1 are only the threshold, a payment term not yet expired, a correctly respected instalment plan and an existing RSZ and tax debt. No archived legal basis for a court-dispute exclusion was found (whether a contested amount is not 'opeisbaar' is not settled by these texts). The law excludes a sum that 'niet meer bedraagt dan' the threshold, so a sum exactly equal to it does not count; the press release says 'onder de wettelijke drempel'.","Phasing by debt type (guidance vs secondary vs legislation): art. 15/1 § 1, 5° (e7) counts administrative fines under the decree without distinction; RSVZ's page (e15) says fines for late and fictitious affiliation and costs come only 'in een latere fase'; DLPA (e16, SECONDARY) lists those fines as social debts without that caveat. No archived legal text provides this phasing or a date for the later phase (registry rsvz-withholding-start-2026-10-30 stays EXISTENCE_UNCONFIRMED). DLPA (e17) repeats the court-dispute exclusion but names no legal basis, so the conflict above is unchanged. Securex and DLPA also give EUR 2,647 for 2026; that is not added as evidence because neither cites a legal text and the figure is already explained by the indexation check below.","Indexation checked 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026) links the amount to 'het indexcijfer bedoeld in artikel 14, § 1' and adjusts it on 1 January each year. Art. 14 § 1 ties the amounts it names to consumer price index 142.75 and multiplies them, for each contribution year, by a fraction the King sets with denominator 142.75; rsvz-index-royal-decree-2025-11-25 art. 1, 2° (in force 1 January 2026, art. 2) sets that fraction for 2026 at 676,50/142,75. Neither art. 15/1 nor art. 17bis spells out a formula or a rounding rule for their own amounts, so the method is not confirmed by the text. As a consistency check only: applying the 2026 art. 14 § 1 fraction gives 558.55 x 676.50/142.75 = 2,646.9988 (EUR 2,647.00 rounded to the cent) and 2,232.14 x 676.50/142.75 = 10,578.2326 (EUR 10,578.23), exactly the RSVZ guidance figures. The differences are therefore explained by yearly indexation, not by a royal decree raising the threshold. The art. 11 § 3 fraction 676,50/630,85 in art. 1, 1° of the same decree concerns provisional contributions on income and is not the index these articles name.","Whether the threshold applies to the sum across several social insurance funds is not spelled out beyond 'de som van deze bedragen'. The text setting the 30 October 2026 start and any phasing (registry rsvz-withholding-start-2026-10-30) is still EXISTENCE_UNCONFIRMED; the Justel notes date art. 15/1 from 1 July 2024 and the replaced § 4 from 11 June 2026. Product dates must stay configurable.","LR5 improvement 2026-12-11: added the King's power to raise the threshold amount to at most EUR 5,000 (e18, art. 15/1 § 1) and RSVZ's guidance that the withholding is introduced in phases by the amount of the aggregated social debt, largest first (e19), shown as guidance only; the start date and its conflict (Q-e694eb3e) are unchanged.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e20","e21","e3","e10"],"note":"Start of the amount: art. 15/1, § 1, 5°, adjusts it on 1 January of each year, the index decree for 2026 is in force from 1 January 2026, and RSVZ gives EUR 2,647 for 2026. The definition itself is in force from 1 July 2024; RSVZ guidance (not law) has withholdings applied from 30 October 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10","e3","e20"],"note":"Exclusive. The amount is adjusted on 1 January of each year, so EUR 2,647 holds until 31 December 2026. The amount for 2027 is not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1

- inputSha256: `6820420e2df17213c447c2bd7c0415d3a86bde1f090b562ae42bcd60c72fc046`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), liantis-checkinatwork-postponement-2026-09-11/p-d7f9be2af68f26dd193d4337 (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (cited), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (cited), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), workinginbelgium-check-in-and-out-at-work/p-19d83d25a1d56f776db76a16 (cited), workinginbelgium-check-in-and-out-at-work/p-f0740542d1ab811017d02bc7 (context), rsz-checkinatwork-citizen-page/p-c3e437935c95ce8e933895bc (context), rsz-checkinatwork-citizen-page/p-52ae50679d4e47da7d307aef (cited), rsz-checkinatwork-citizen-page/p-3d6d348d25f25dec12645d00 (context), rsz-ciao-who/p-97deb400c086a012f6f129ab (context), rsz-ciao-who/p-ca7a5fa56c2b3d01fc9fceec (cited), rsz-ciao-who/p-14bea87936127c0c5b783a42 (context), beswic-check-out-at-work-2026-10-09/p-4e0469e6a7a23e68b9093a41 (context), beswic-check-out-at-work-2026-10-09/p-2930d3634d838e7ad836b8fe (cited), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), nar-advice-2465-attendance-registration/p-8945046442ec80d69e8d90cc (context), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (cited), nar-advice-2465-attendance-registration/p-b9aa19ddf939783e8d85abfa (context), nar-advice-2465-attendance-registration/p-9a3725d80fd54c835bfa2c88 (cited), nar-advice-2465-attendance-registration/p-9f023fc84b0818ad77c1bd57 (context), nar-advice-2465-attendance-registration/p-58e4d2110def396fa7989b29 (context), nar-advice-2465-attendance-registration/p-63a3770dc547214198422e5d (cited), nar-advice-2465-attendance-registration/p-79e9124f888cb4daa6157adf (context), hrpbw-advice-281-check-out-construction/p-d84646e9001b33a9e79f8fb3 (context), hrpbw-advice-281-check-out-construction/p-23fbd5817c4c90410a355e2d (cited), chamber-dossier-56k1378-programme-act-2026/p-14d7ef59d61e463a7ac28092 (context), chamber-dossier-56k1378-programme-act-2026/p-906b1be9578167fef9fab092 (cited), chamber-dossier-56k1378-programme-act-2026/p-85f98caa57279dcd536f683d (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8682cab9d0bf2bdcb82cb559 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-72772a730fffdeb02506a31c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-382351b3d3131cc0fede9024 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-4507aefd9b2661495eef0229 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-91c7af8b7b9eb5b1af06f69c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1","kind":"deadline","title":"From 1 January 2027 in law, from 1 April 2027 according to RSZ (guidance, not law): IN and OUT registration for works in immovable property through the RSZ service Check in and out at work (RSZ portal notice of 30 July 2026); it does not apply before 1 January 2027","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e2","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton."},{"id":"e3","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro."},{"id":"e4","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e5","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e6","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e11","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-11c7b10b1ca25d1f0689c960","quote":"intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027"},{"id":"e12","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-11c7b10b1ca25d1f0689c960","quote":"Eerder was voorzien dat de nieuwe regels vanaf 1 januari 2027 zouden gelden"},{"id":"e13","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e14","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden."},{"id":"e15","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-f6c14bf57f398e5839c4c493","quote":"Volgens de RSZ is het uitstel bedoeld om voldoende tijd te bieden voor de verdere ontwikkeling en uitrol van de nodige toepassingen"},{"id":"e16","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren."},{"id":"e17","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat."},{"id":"e18","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e19","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e20","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-19d83d25a1d56f776db76a16","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e21","sourceId":"rsz-checkinatwork-citizen-page","passageId":"p-52ae50679d4e47da7d307aef","quote":"Jij en/of je werkgever kunnen vanaf dan ‘Checkinatwork’ niet meer gebruiken."},{"id":"e22","sourceId":"rsz-ciao-who","passageId":"p-ca7a5fa56c2b3d01fc9fceec","quote":"Voorlopig gebruikt u de onlinedienst voor bepaalde schoonmaakactiviteiten."},{"id":"e23","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-2930d3634d838e7ad836b8fe","quote":"De regelgeving wordt nu verder uitgebreid met een verplichte registratie bij het verlaten van de werf vanaf 1 april 2027: Check Out at Work."},{"id":"e24","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026."},{"id":"e25","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-1f4a58d40d77313b6530b667","quote":"Hij merkt bovendien op dat de hervorming uiterlijk op 1 januari 2027 in werking treedt."},{"id":"e26","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-9a3725d80fd54c835bfa2c88","quote":"uiterlijk op 1 januari 2027 is vastgesteld."},{"id":"e27","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-63a3770dc547214198422e5d","quote":"Hij stelt voor om het nieuwe registratiesysteem geleidelijk en in fasen in te voeren."},{"id":"e28","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-23fbd5817c4c90410a355e2d","quote":"overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke"},{"id":"e29","sourceId":"chamber-dossier-56k1378-programme-act-2026","passageId":"p-906b1be9578167fef9fab092","quote":"Staatsblad datum 01/06/2026"},{"id":"e30","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-8682cab9d0bf2bdcb82cb559","quote":"20 maart 2026 20 mars 2026"},{"id":"e31","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"een check-out in real time voorziet en dat op 1 januari"},{"id":"e32","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"2027 in werking zou treden, moet daarom zorgen voor"},{"id":"e33","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"de Koning te bepalen datum en uiterlijk op 1 januari 2027"},{"id":"e34","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,"}],"actor":{"text":"RSZ, in a notice on its Checkinatwork portal page (INSTRUCTION, guidance, not law), as provider of the Check in at work and Check in and out at work online services.","evidenceIds":["e1","e4"]},"action":{"text":"Announces a future duty: the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131, requires presence registration IN and OUT for works in immovable property and the delivery of ready-mixed concrete, and Check in and out at work is the RSZ online service for these registrations. The duty does not apply before 1 January 2027, the date in the law; RSZ says 1 April 2027 (see timing).","evidenceIds":["e2","e4","e8","e9","e5"]},"conditions":[{"text":"Sites where works are carried out with a total amount excluding VAT of 500,000 euro or more (as stated by the notice).","evidenceIds":["e3"]}],"exceptions":[{"text":"Cleaning activities are excluded (as stated by the notice).","evidenceIds":["e2"]}],"timing":[{"text":"Legislation: the royal decree of 16 September 2026, art. 8, puts title 6, chapter 1 of the Programme Act of 30 May 2026 and that decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027. It is not in force before 1 January 2027.","evidenceIds":["e8","e9","e10"]},{"text":"RSZ guidance: to ensure a fully working application and give time to prepare, the registration obligation only takes effect on 1 April 2027; from that date works in immovable property can no longer be registered in Check in at work. More information is to follow on the Check in and out at work portal page.","evidenceIds":["e1","e5","e6","e7"]},{"text":"SECONDARY commentary (Liantis, 11 September 2026, not law): the earlier plan was for the new rules to apply from 1 January 2027, but RSZ has confirmed that the entry into force moves to 1 April 2027, to allow further development and roll-out of the applications; until 31 March 2027 the current presence-registration system stays in place, and from 1 April 2027 the new rules take effect. Under the new rules, it adds, persons can no longer be registered in advance but are registered on entering and again on leaving the site. The commentary attributes the date to RSZ and cites no legal instrument for it.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]},{"text":"RSZ guidance repeated on the Check in and out at work employer page, the Checkinatwork citizen page and the Check in and out at work 'who' page (INSTRUCTION, not law), and on the federal Working in Belgium page (INSTRUCTION): the notice of 30 July 2026 on the employer and Working in Belgium pages gives the same 1 April 2027 start 'to guarantee a fully functional application and give you time to prepare'; the 'who' page says that for now the online service is used for certain cleaning activities and from 1 April 2027 also for other works in immovable property and ready-mixed concrete; from 1 April 2027 workers and employers can no longer use Checkinatwork for works in immovable property.","evidenceIds":["e18","e19","e20","e21","e22"]},{"text":"FOD WASO guidance (Beswic knowledge centre, 9 October 2026, INSTRUCTION, not law): registration on leaving the site is compulsory from 1 April 2027 ('Check Out at Work'); the new statutory provisions were worked out in the royal decree of 16 September 2026. The article names no legal text for the April date.","evidenceIds":["e23","e24"]},{"text":"Preparatory texts (not law): the National Labour Council (advice 2.465 of 21 October 2025) notes that the reform enters into force at the latest on 1 January 2027 and that the draft royal decree's entry into force is set at the latest on 1 January 2027, and proposes a gradual, phased introduction; the High Council for Prevention and Protection at Work (advice 281 of 2 June 2026) asks for a sufficiently broad transitional period. The Chamber dossier records publication of the Programme Act in the Gazette on 1 June 2026. None of them sets or mentions 1 April 2027.","evidenceIds":["e25","e26","e27","e28","e29"]},{"text":"Preparatory texts (not law): the minister told the Social Affairs committee (report of 20 March 2026) that the real-time check-in and check-out system would enter into force on 1 January 2027; the Council of State (advice 79.084/16 of 15 April 2026) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Programme Act. Neither mentions 1 April 2027.","evidenceIds":["e30","e31","e32","e33","e34"]}],"quantities":[{"text":"500,000 euro excluding VAT, total amount of the works on the site (as stated by the notice).","evidenceIds":["e3"]}],"limitations":["Source rsz-checkinatwork-portal is an RSZ web page (INSTRUCTION), archived without a recorded effective date; it is guidance, not law, and does not amend the royal decree of 16 September 2026. The same notice is now also archived on the Check in and out at work employer page (rsz-ciao-employer-page), the Checkinatwork citizen page (rsz-checkinatwork-citizen-page, in its own wording) and the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work); the 'who' page (rsz-ciao-who) gives the 1 April 2027 date in its introduction without the dated notice. All are INSTRUCTION. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Still open after the new texts: which legal rules an inspector would apply between 1 January and 31 March 2027. The RSZ pages say only that the obligation 'takes effect' on 1 April 2027 and that the online service is used for cleaning until then; RSZ's Checkinatwork citizen page (guidance, archived 8 December 2026) still describes the current registration 'either the same day or in advance', although art. 10 of the 2014 decree (anticipatory registration) is repealed from 1 January 2027. Liantis (SECONDARY) says the current system applies until 31 March 2027. How a departure (OUT) is sent is now described by RSZ guidance (rsz-ciao-leaflet-construction, rsz-ciao-employer-page: the person registers their own arrival and departure immediately and on site, through the employer's app, a QR code or web link to Check in and out at work, the service itself, or a badge or other means; see the separate proposition on self-registration), and RSZ's REST user guide 1.4 and webservice page (technical guidance, not law, archived 10 December 2026) now specify the IN and OUT message and the webservice; neither says what applies before 1 April 2027. Whether sanctions apply between 1 January and 1 April 2027 is not stated in any archived text.","The 500,000 euro threshold and the cleaning exclusion are read from the notice; the legal threshold is in the Welfare Act, art. 31bis, recorded in other propositions. The National Labour Council (preparatory) records the minister's explanation that the reform changes neither the scope nor the 500,000 euro threshold; the delivery of ready-mixed concrete scope was not checked against the Act here.","Flie relevance: show the date in the law (1 January 2027) with the RSZ date (1 April 2027) beside it, and record no official registration without RSZ's positive confirmation. Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-10: committee report 024 and Council of State advice 79.084/16 were read; a timing claim was added; both give only 1 January 2027 and nothing in them explains 1 April 2027. The technical route for OUT is now documented by RSZ guidance. Still open: the legal basis for 1 April 2027, which rules apply from 1 January to 31 March 2027 (no new text addresses that period) and whether sanctions apply in it.","LR5 improvement 2026-12-10: this date conflict is conflict 1 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and is covered by decision D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the default is the date of the instrument in force, 1 January 2027 (royal decree of 16 September 2026, art. 8); the company's administrator sets the date it applies, recorded as the company's own unvalidated value.","The duty itself is in lk-47f4364c-db3f-4846-b262-8988321a843c (from 1 January 2027), RSZ's guidance for the person who registers in lk-967f1df8-7ac8-4563-b2f0-690eba381d53, and the rule until 31 December 2026 in lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e10"],"note":"Date in the law: the royal decree of 16 September 2026, art. 8, puts title 6, chapter 1 of the Programme Act of 30 May 2026 in force on 1 January 2027, the latest date the Act allows. The RSZ notice says 1 April 2027; that is guidance and is recorded under timing."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the notice or in the royal decree; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-af846e3c-81c1-4ff1-96ce-6b2820d44329

- inputSha256: `275e4b279846ab4e4b8a5efb05a3e8cffc18fa8f530ba0cf7b420c3f8582062e`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-1cdf2b07963c5b506ef38db4 (context), rsz-checkinatwork-who-registers/p-5ae4797c472da929137286c8 (cited), rsz-checkinatwork-who-registers/p-38872d2e908bcb3b8ed23e19 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af846e3c-81c1-4ff1-96ce-6b2820d44329","kind":"obligation","title":"RSZ guidance (not law): Checkinatwork, current service (until 31 December 2026 under the royal decree of 16 September 2026; RSZ guidance: until 31 March 2027): on construction sites of EUR 500,000 or more employees must make sure their presence is registered","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-5ae4797c472da929137286c8","quote":"Werknemers moeten zich ervan verzekeren dat hun aanwezigheid op de werkplaats geregistreerd is."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-5ae4797c472da929137286c8","quote":"zichzelf registreren, als dat zo afgesproken is met de werkgever, of\nde registratie door hun werkgever consulteren en nakijken."},{"id":"e6","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?"},{"id":"e16","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e17","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"500.000"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk"},{"id":"e24","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e28","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e29","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e30","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e31","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e32","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Employees working at the workplace.","evidenceIds":["e1"]},"action":{"text":"Make sure their presence at the workplace is registered, by self-registering where agreed with the employer or by consulting and checking the employer's registration.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope (legislation): the Welfare Act duty to register presence at the site (art. 31sexies, § 1) applies to persons present on a temporary or mobile construction site, and the section containing it applies only to sites where works with a total amount of at least EUR 500,000 excluding VAT are carried out (art. 31bis, § 2). That section does not apply to the cleaning and maintenance activities named in the exceptions. The RSZ guidance restating the duty for employees describes the same registration regime; this record does not establish a duty at sites below that threshold.","evidenceIds":["e18","e19","e20"]},{"text":"Self-registration only where agreed with the employer; otherwise the employee checks the employer's registration.","evidenceIds":["e2"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e28","e29","e30","e31","e32"]}],"timing":[{"text":"Legislation: this rule describes the current Checkinatwork service and applies until 31 December 2026. The royal decree of 16 September 2026, art. 8, puts title 6, chapter 1 of the Programme Act of 30 May 2026 in force on 1 January 2027; from then on each person registers personally at each arrival and departure (law: lk-47f4364c-db3f-4846-b262-8988321a843c; RSZ guidance: lk-967f1df8-7ac8-4563-b2f0-690eba381d53).","evidenceIds":["e16","e17"]},{"text":"RSZ guidance (INSTRUCTION, not law): the new registration for works in immovable property starts on 1 April 2027; read that way, the current service stays in use until 31 March 2027. Guidance does not amend art. 8 of the royal decree. Conflict 1 of open question Q-e694eb3e; the company's administrator sets the date it applies, and until then the legal date counts.","evidenceIds":["e6","e24"]}],"limitations":["Source is an archived RSZ Checkinatwork web page (INSTRUCTION), not law. The Welfare at Work Act is archived as welfare-act-1996: art. 31sexies, § 1 (passage p-8e9bd7ac6be1801242e271d9) itself obliges every person of art. 31bis, § 1, first paragraph, who presents at a temporary or mobile construction site to register presence immediately, so the guidance restates a legal duty. Until 31 December 2026 the duty is to register immediately and daily, and it does not apply where the registration is made elsewhere than on the site (§§ 1 and 3 as inserted in 2013, lk-6c92090c-6c28-48df-b379-c858c73b7630); from 1 January 2027 it applies at each arrival and departure and § 3 is repealed (lk-47f4364c-db3f-4846-b262-8988321a843c). Later amendments still have to be checked before applying it.","The page does not say what sanction, if any, attaches to an employee who does not check. The National Labour Council advice 2.465 (nar-advice-2465-attendance-registration, preparatory) describes Social Penal Code art. 132/1 (level 1 sanction for any person who does not register) and the intended shift of responsibility to the worker under the IN and OUT regime; the enacted art. 132/1 wording is recorded in lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8. Conflicting start dates for that regime (1 January 2027 in the royal decree of 16 September 2026, art. 8, legislation; 1 April 2027 in RSZ guidance) are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","The title states RSZ guidance, not law.","Rules for the service Check in and out at work (from 1 January 2027 in law) are not repeated here: own registration on site in real time, consulting one's own registrations and reporting an error within 30 days are in lk-967f1df8-7ac8-4563-b2f0-690eba381d53; the explanatory memorandum on the worker's own responsibility and the end of advance registration by the employer is in lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad and lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3; RSZ procedures v5.0 on outages, forgotten registrations and a forgotten or empty smartphone are in lk-179d1210-1833-41c0-93fc-18dbdd395a41 and lk-a0e51658-3309-4c6d-b596-b84d52da1b3d.","RSZ's FAQ of 15 October 2025 (rsz-checkinatwork-faq-2025-10-15, p-9e9fda5b5d508c7a3bbcfb43) was written for cleaning activities: a worker who forgot an IN must still register it as soon as this is noticed while the activities are going on, and no longer once they are over; a forgotten OUT is not registered later. No archived text extends this to construction."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e32","e28"],"note":"Latest start among the parts stated: the cleaning exclusion of art. 47 of the Programme Act of 26 December 2022 applies from 1 January 2024 at the latest (art. 48). The duty to register behind this guidance is older: art. 31sexies of the Welfare Act applies from 1 April 2014 (lk-6c92090c-6c28-48df-b379-c858c73b7630). The RSZ page is undated."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e16","e17","e6","e24"],"note":"Exclusive. Date in the royal decree of 16 September 2026, art. 8; 31 December 2026 is the last day in law. RSZ guidance gives 1 April 2027 for the new service instead."},"verifiedOn":"2026-12-25"}}
```

## lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234

- inputSha256: `39384b2463e87bd9563912d2ea86af7b49d7ca0907fc09d65e62c978051695cd`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (cited), royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (cited), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (cited), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (context), rsz-checkinatwork-portal/p-753b96d5b3f9cbd9643a5bc0 (context), rsz-checkinatwork-portal/p-19b0e84c73ac8d4022de7e96 (cited), rsz-checkinatwork-portal/p-b76fdde6bb1541011120d141 (context), rsz-checkinatwork-citizen-page/p-ad97fcbfa2f55608dff50c1c (context), rsz-checkinatwork-citizen-page/p-22cb915a9a953b7386582051 (cited), rsz-checkinatwork-citizen-page/p-e1f0fa84afac9dfbc80deeb9 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), cleaning-attendance-royal-decree-2024/p-5208533ad9be31af313c2377 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (cited), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234","kind":"obligation","title":"Royal decree 11 February 2014 art. 9, until 31 December 2026: presence registration by another method uses an RSZ electronic interface that allows immediate or advance registration (not for cleaning activities)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen."},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"3° ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt. Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-19b0e84c73ac8d4022de7e96","quote":"Checkinatwork - registreren via gateway"},{"id":"e10","sourceId":"rsz-checkinatwork-citizen-page","passageId":"p-22cb915a9a953b7386582051","quote":"Als je werkgever je aanwezigheidsregistratie via de webservice uitvoert, hoef je voor je registratie op Checkinatwork niets te doen."},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e16","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes"},{"id":"e17","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e18","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel"},{"id":"e19","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;"},{"id":"e20","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e21","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit worden de woorden \"hetzij onmiddellijk hetzij anticipatief\" vervangen door het woord \"onmiddellijk\"."},{"id":"e22","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-e13d5c7e2ad47ec29a7c9659","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e23","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e24","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e25","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e26","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e27","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"dit besluit treden in werking op 1 april 2014."}],"actor":{"text":"User registering presence by a method other than the on-site device.","evidenceIds":["e1"]},"action":{"text":"Use the electronic interface provided by RSZ, which allows immediate or anticipatory registration, under the user's responsibility.","evidenceIds":["e2","e3","e1"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act: the persons of art. 31bis, § 1, on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount).","evidenceIds":["e4","e5"]},{"text":"Devices outside the workplace must meet the same functional, technical and security requirements as the on-site device and means of arts. 2 and 3.","evidenceIds":["e6"]},{"text":"An anticipatory registration by a self-employed person for their own work, or by an employer for its employees, may cover at most 31 calendar days (art. 10; see lk-3a60caae-c47c-45de-9958-a4f762dd081d).","evidenceIds":["e7"]},{"text":"A registration by another method is made at the latest on the day of presence itself and no later than the moment the person enters the workplace, with a positive acknowledgement of receipt (art. 11, 3°).","evidenceIds":["e8"]},{"text":"RSZ guidance (INSTRUCTION, not law): the Checkinatwork portal offers registration directly and through a gateway; RSZ's Checkinatwork citizen page describes a webservice route, where the employer's system sends the data and the worker need not do anything.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own rule for another automatic registration method (arts. 1 and 2): an electronic interface provided by RSZ that registers immediately, under the user's responsibility, the start and end of the activities and the rest breaks (persons of art. 23, 1°) or the arrival at and departure from the workplace (persons of art. 23, 2° and 3°); devices outside the workplace must meet the same functional, technical and security requirements as the device and means of its arts. 4 and 5. It provides for immediate registration only, also before 1 January 2027. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"timing":[{"text":"From 1 January 2027 only immediate registration remains: art. 9 loses the words \"hetzij onmiddellijk hetzij anticipatief\" and art. 10 is repealed (royal decree of 16 September 2026, arts. 5, 6 and 8).","evidenceIds":["e21","e22","e23","e24"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law) says that from 1 April 2027 works in immovable property can no longer be registered in Check in at work. The date in the law is 1 January 2027.","evidenceIds":["e25","e26","e23","e24"]}],"limitations":["Source: the archived Justel consolidation of royal-decree-2014-02-11, updated to 19 December 2022. Amendments between that date and 16 September 2026, if any, were not checked.","RSZ guidance (not law) gives another date: IN and OUT registration for works in immovable property from 1 April 2027, with Checkinatwork until then. The date in the law is 1 January 2027 (royal decree of 16 September 2026, art. 8); guidance does not amend it. Both readings and their sources are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","Which routes \"another method\" has is described only by guidance. Whether the Checkinatwork gateway stays open between 1 January and 31 March 2027, and whether advance registrations made before 1 January 2027 for later days stay valid, is not stated in any archived text with legal force.","The rule from 1 January 2027 is in lk-86ff7ca2-10ab-4379-9358-02b8660c302f.","Relevant to an integration such as Checkinatwork via RSZ's interface; Flie submits nothing official without the authorised route.","Research proposition, not validated; empty arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-4b84b0ee-711f-4b89-ab06-e85701bca69e","evidenceIds":["e2","e1"],"note":"Successor for the period until 31 December 2026 (immediate or advance registration)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e20","e27"],"note":"Latest start among the parts this record states: the separate rules for cleaning activities in the exception come from the royal decree of 15 May 2024, in force since 1 September 2024. Art. 9 itself has applied since 1 April 2014 (art. 18 of the royal decree), so the rule for construction sites applied earlier."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e21","e22","e23","e24"],"note":"Exclusive. Arts. 5, 6 and 8 of the royal decree of 16 September 2026 end advance registration on 1 January 2027. RSZ guidance names 1 April 2027 for the new service; that is not law."},"verifiedOn":"2026-12-25"}}
```

## lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a

- inputSha256: `64400b2795fd71b9820e0d642ffd705ee12148d02e4770ad744223964c4aa3e8`
- dependencyDigests: `{"lk-35dba91e-200a-4627-ae4d-00bff61477f4": "e00b5f9866e2ec60f97cccb676bff42ab3aaffaee9f76384849c645751ee7302"}`
- passages: royal-decree-2014-02-11/p-7bc664e431a39245ef83bc88 (context), royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (cited), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a","kind":"obligation","title":"Royal decree 11 February 2014 art. 15: on registration-scope sites (works of at least EUR 500,000 excl. VAT), the notifying contractor ensures principal, architects, control management and coordinator can register; from 1 January 2027 open whether this still applies where the social security online application is used","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-f912da2f754f71af75f9143b","quote":"De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-f912da2f754f71af75f9143b","quote":"in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-f912da2f754f71af75f9143b","quote":"Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e13","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:\n1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e14","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."}],"actor":{"text":"Contractor obliged to give the notification (declaration of works). The royal decree does not define the term; read here as the contractor who must make the declaration under art. 30bis of the Act of 27 June 1969, whom Welfare Act art. 31bis, § 1, last paragraph, assimilates with execution site management for the presence-registration section.","evidenceIds":["e1","e5"]},"action":{"text":"Make sure the principal, the public authority's representative in a public contract, design site management, site management for control of execution and the safety and health coordinator hold a registration means compatible with the on-site device; otherwise provide one or contractually provide that the contractor will register them by another automatic method.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only on temporary or mobile construction sites where works with a total amount excluding VAT of at least EUR 500,000 are executed (Welfare Act art. 31bis, § 2; the King can change the amount). Art. 15 executes art. 31sexies, § 2, which belongs to that section.","evidenceIds":["e4"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the registration section of the Welfare Act, and so this duty that executes its art. 31sexies, § 2, does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"From 1 January 2027, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs (Welfare Act art. 31sexies, § 2, last paragraph, inserted by the Programme Act of 30 May 2026, art. 127; in force under the royal decree of 16 September 2026, art. 8; see lk-47f4364c-db3f-4846-b262-8988321a843c). Whether this displaces the duty of art. 15 in that case is not settled by the texts read. Where another registration means is used, the duty of art. 15 continues.","evidenceIds":["e6","e7","e13"]},{"text":"RSZ guidance (not law; portal notice of 30 July 2026) says that the arrival and departure registration only takes effect on 1 April 2027. The law sets 1 January 2027; which date RSZ and the inspectorate will apply between 1 January and 31 March 2027 is not settled here.","evidenceIds":["e14"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated to 19 December 2022. The royal decree of 16 September 2026, in force on 1 January 2027, does not amend art. 15.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: added the EUR 500,000 scope condition (Welfare Act art. 31bis, § 2, e4) with a DEPENDS_ON edge to lk-35dba91e-200a-4627-ae4d-00bff61477f4, stated in the actor that the notifying contractor is read as the contractor declaring under art. 30bis (art. 31bis, § 1, last paragraph, e5; the decree does not define the term), and added a timing claim for the 2027 derogation of art. 31sexies, § 2, last paragraph (e6, e7).","LR5 improvement 2026-12-10: corrected the action's list of persons: art. 15 names design site management and site management for control of execution ('de bouwdirectie belast met de controle op de uitvoering'), not execution site management, which art. 31bis, § 1, last paragraph assimilates with the notifying contractor itself.","LR5 improvement 2026-12-25: the title and timing now say what is open from 1 January 2027 and give the date in RSZ guidance beside the date in the law; a limitation that repeated the timing was removed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-35dba91e-200a-4627-ae4d-00bff61477f4","evidenceIds":["e4"],"note":"Art. 15 executes art. 31sexies, § 2 of the Welfare Act, whose presence-registration section applies only to sites within the EUR 500,000 threshold of art. 31bis, § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e12"],"note":"Start of this version, with the exclusion of cleaning (at the latest 1 January 2024). Art. 15 itself is older: the registration section applies since 1 April 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"Art. 15 is not amended by the royal decree of 16 September 2026. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bbdad786-9d3f-4e4e-b679-fee9ea750620

- inputSha256: `1f6817adfe4fa8125ffbf38889d70e502cddd512e6e25099ebe99948a54dca3f`
- dependencyDigests: `{}`
- passages: rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (context), workinginbelgium-check-in-and-out-at-work/p-d3a1b710f41ddb664565ce87 (context), workinginbelgium-check-in-and-out-at-work/p-bf05d542fc380a6c0278a3ad (cited), workinginbelgium-check-in-and-out-at-work/p-1150bcaaffdd114b7255fb08 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-47634b600e5998c07f35c260 (cited), welfare-act-1996/p-759e811ed8ffedaf490a8bdf (context), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (cited), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (cited), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), rsz-checkinatwork-rest-user-guide-1-4/p-c8d11dd9ba88f9340595c091 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eddac79f3e0d35030fcc88b6 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-dbd65c389457370263d6b869 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8570e9f1a7a71062027cf3ef (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bbdad786-9d3f-4e4e-b679-fee9ea750620","kind":"obligation","title":"From 1 January 2027 (RSZ guidance: 1 April 2027): RSZ guidance (not law) for Check in and out at work: temporary agency workers register their own arrival and departure; the user undertaking makes the registration means available or lays down the method by contract","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse."},{"id":"e2","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen."},{"id":"e3","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-bf05d542fc380a6c0278a3ad","quote":"Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, of de registratiemethode contractueel vastleggen."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"ten laste van de gebruiker."},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e10","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eddac79f3e0d35030fcc88b6","quote":"Het kan een probleem zijn met de Dimona-aangifte."},{"id":"e11","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-dbd65c389457370263d6b869","quote":"CAW_1 Er bestaat geen relatie tussen de werknemer en de"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"zijn aanwezigheid op de bouwplaats te registreren"},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\""},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e17","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Treden in werking op 1 januari 2027"},{"id":"e18","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e19","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e20","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:\n1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"}],"actor":{"text":"Temporary agency workers and the undertakings that use them.","evidenceIds":["e1","e2"]},"action":{"text":"Temporary agency workers register their own presence, immediately and on site. According to RSZ, the undertaking that uses them must make the registration means available to them and/or lay down the registration method by contract (Working in Belgium says 'or').","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The law behind it applies only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (Welfare Act, art. 31bis, § 2; the King may change the amount). On a smaller site the user has no presence-registration duty for the agency worker under these provisions.","evidenceIds":["e4"]},{"text":"Binding basis (law): under art. 31octies of the Welfare Act the presence-registration obligations of the employer rest on the user, in accordance with art. 19 of the Act of 24 July 1987 on temporary work. These include delivering a registration means compatible with the device used on the site.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Each contractor and subcontractor takes the necessary measures so that every person who enters the site on its order can register before entering or leaving it (art. 31quinquies, third paragraph). A user that is a contractor or subcontractor on the site has this duty itself. RSZ's wording can be read as a way of taking such measures.","evidenceIds":["e9"]},{"text":"RSZ REST user guide 1.4 (guidance): after a registration, RSZ's checks can report a problem with the Dimona declaration (remark CAW_1: no relation between the worker and the enterprise), to be solved in Dimona.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"By law, where the social security online application is the registration means used on the site, every person presenting there must have a means of their own, by derogation from the preceding paragraphs of art. 31sexies, § 2. The employer's duty to deliver the means, and with it the user's, then lapses. The worker's own duty to register and the measures of art. 31quinquies remain.","evidenceIds":["e12","e9"]}],"timing":[{"text":"From 1 January 2027 each person registers at each arrival and departure instead of daily (Programme Act of 30 May 2026, art. 127; art. 129: in force at the latest on 1 January 2027).","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"RSZ guidance (not law; portal notice of 30 July 2026) says that the arrival and departure registration only takes effect on 1 April 2027. The law sets 1 January 2027; which date RSZ and the inspectorate will apply between 1 January and 31 March 2027 is not settled here.","evidenceIds":["e18","e19"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, which joined rules with different periods. This record holds RSZ's guidance for Check in and out at work. The original keeps its text and history.","The current service is in lk-cefdacd6-6e37-44fb-8454-a836e427b6ef; the special rule for cleaning is in lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8. General guidance: lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad. The rules of the Act from 1 January 2027: lk-47f4364c-db3f-4846-b262-8988321a843c and lk-8d0d007c-fcb1-432b-9199-299fdf755dfe. RSZ's notice on the date: lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","RSZ and Working in Belgium pages are guidance (INSTRUCTION), not law. A royal decree dividing the obligations between user and agency (art. 19, third paragraph, of the Act of 24 July 1987) is not archived.","Which enterprise number an agency worker enters in construction is not stated. Whether an agency worker enters the site on the order of the user, of the agency or of both is not settled by the texts read.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd","evidenceIds":["e1","e2"],"note":"This record holds RSZ's guidance for Check in and out at work."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e17","e20"],"note":"Date in the law (royal decree of 16 September 2026, art. 8). RSZ guidance says 1 April 2027 (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cefdacd6-6e37-44fb-8454-a836e427b6ef

- inputSha256: `61eda3b269d6c3c2b93edd70dca7a736e689ffbf1db6df823a74a183cd667f55`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-38872d2e908bcb3b8ed23e19 (context), rsz-checkinatwork-who-registers/p-ece70ab99569aedae306df63 (cited), rsz-checkinatwork-who-registers/p-04c412ac08a22063bc698f3a (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-47634b600e5998c07f35c260 (cited), welfare-act-1996/p-759e811ed8ffedaf490a8bdf (context), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (cited), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (cited), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cefdacd6-6e37-44fb-8454-a836e427b6ef","kind":"obligation","title":"Until 31 December 2026: RSZ guidance (not law) for the current Checkinatwork service: the user undertaking declares the presence of temporary agency workers","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-ece70ab99569aedae306df63","quote":"De onderneming die van de interimwerknemer gebruik maakt, moet zijn aanwezigheid aangeven."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-ece70ab99569aedae306df63","quote":"Voor de melding van werken 30bis is het uitzendbureau onderaannemer van de onderneming die van de interimwerknemers gebruik maakt."},{"id":"e3","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-ece70ab99569aedae306df63","quote":"De band tussen de werknemer zelf, het uitzendbureau en de onderneming die van de interimwerknemer gebruikt maakt, wordt vastgesteld op basis van de Dimonagegevens van de werknemer."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"ten laste van de gebruiker."},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"zijn aanwezigheid op de bouwplaats te registreren"},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven"},{"id":"e11","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden."},{"id":"e12","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e13","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e14","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Treden in werking op 1 januari 2027"},{"id":"e15","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:\n1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"}],"actor":{"text":"The undertaking that uses temporary agency workers (user undertaking).","evidenceIds":["e1"]},"action":{"text":"Must, according to RSZ's guidance for the current Checkinatwork service, declare the temporary agency worker's presence.","evidenceIds":["e1"]},"conditions":[{"text":"For the 30bis declaration of works, the temporary work agency is treated as a subcontractor of the user undertaking.","evidenceIds":["e2"]},{"text":"The link between worker, agency and user undertaking is established from the worker's Dimona data.","evidenceIds":["e3"]},{"text":"The law behind it applies only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (Welfare Act, art. 31bis, § 2; the King may change the amount). On a smaller site the user has no presence-registration duty for the agency worker under these provisions.","evidenceIds":["e4"]},{"text":"Binding basis (law): under art. 31octies of the Welfare Act the presence-registration obligations of the employer rest on the user, in accordance with art. 19 of the Act of 24 July 1987 on temporary work. The employer delivers to its workers a registration means compatible with the device on the site; each person registers their own presence, until 31 December 2026 immediately and daily. The law does not itself say that the user declares the worker's presence; that is RSZ's wording.","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"Each contractor and subcontractor ensures that every person who enters the site on its order is registered before entering (art. 31quinquies, text until 31 December 2026).","evidenceIds":["e11"]}],"timing":[{"text":"RSZ guidance (not law; portal notice of 30 July 2026) says that the arrival and departure registration only takes effect on 1 April 2027. The law sets 1 January 2027; which date RSZ and the inspectorate will apply between 1 January and 31 March 2027 is not settled here. From that date the current service can no longer be used for works in immovable property.","evidenceIds":["e12","e13"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, which joined rules with different periods. This record holds RSZ's guidance for the current Checkinatwork service. The original keeps its text and history.","The rules for Check in and out at work are in lk-bbdad786-9d3f-4e4e-b679-fee9ea750620; the special rule for cleaning is in lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8. General guidance on the current service: lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83. The registration rules of the Act until 31 December 2026: lk-6c92090c-6c28-48df-b379-c858c73b7630 and lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c.","RSZ and Working in Belgium pages are guidance (INSTRUCTION), not law. A royal decree dividing the obligations between user and agency (art. 19, third paragraph, of the Act of 24 July 1987) is not archived.","The page does not say what happens if Dimona data are missing or inconsistent.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd","evidenceIds":["e1"],"note":"This record holds RSZ's guidance for the current Checkinatwork service."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The RSZ page gives no start date. The law behind it applies since 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e14","e15"],"note":"Exclusive, from the law: the new registration rules enter into force on 1 January 2027. RSZ guidance keeps the current service until 31 March 2027 (see timing)."},"verifiedOn":"2026-12-25"}}
```

## lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5

- inputSha256: `ac3db8a38d5ecc5a16f41c2a59e3e54e860e3ed1bec6ba4136975e7486f5e2a3`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), royal-decree-2014-02-11/p-83d021b5b8f853768ab857b0 (cited), royal-decree-2014-02-11/p-b17d1eb01de7807d48c45c01 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (context), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (cited), rsz-ciao-employer-page/p-73690db743d47a0ba420829d (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (context), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), hrpbw-advice-281-check-out-construction/p-b3433341fcc687975bc0415e (context), hrpbw-advice-281-check-out-construction/p-3b680f377d402f932ce39af3 (cited), hrpbw-advice-281-check-out-construction/p-14d60db53a48869ba5d70323 (context), nar-advice-2465-attendance-registration/p-0cd5d89b427aa9ac3351b9ae (context), nar-advice-2465-attendance-registration/p-8945046442ec80d69e8d90cc (cited), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (context), news-construction-check-out-2026-02-14/p-86fb15875223b8fe6e2ff18a (cited), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-382351b3d3131cc0fede9024 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5","kind":"obligation","title":"From 1 January 2027 in law (RSZ guidance: 1 April 2027): royal decree 11 February 2014 art. 4, first paragraph, as amended by the royal decree of 16 September 2026: the presence-registration database makes possible only immediate registration, no longer advance registration","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie"},{"id":"e2","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"worden de woorden \"tegelijk\" en de woorden \"wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter"},{"id":"e3","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"van voornoemde wet van 4 augustus 1996\", opgeheven."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e12","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e13","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e14","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e15","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat."},{"id":"e16","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren."},{"id":"e17","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e18","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden."},{"id":"e19","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren."},{"id":"e20","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e21","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"• de werkplaats verlaat (OUT)"},{"id":"e22","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-3b680f377d402f932ce39af3","quote":"time worden uitgevoerd door de betrokken persoon zelf, op de arbeidsplaats, bij het begin en het einde van de"},{"id":"e23","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-8945046442ec80d69e8d90cc","quote":"realtime moet gebeuren, zowel bij de check-IN als bij de check-OUT."},{"id":"e24","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"De registratie moet onmiddellijk en ter plaatse gebeuren."},{"id":"e25","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"bouwplaats bij elke aankomst en bij elk vertrek in real"},{"id":"e26","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"een check-out in real time voorziet en dat op 1 januari"}],"actor":{"text":"The presence-registration database.","evidenceIds":["e1"]},"action":{"text":"From 1 January 2027: makes possible an immediate registration only; the words on advance (anticipatory) registration are repealed.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act, which this decree implements: temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount; see lk-35dba91e-200a-4627-ae4d-00bff61477f4). On a site below that amount this requirement does not apply.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this section.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"Legislation: in force on 1 January 2027 (royal decree of 16 September 2026, arts. 2 and 8). It does not apply before that date.","evidenceIds":["e2","e3","e11","e12"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): the notice of 30 July 2026 says the IN and OUT obligation only takes effect on 1 April 2027 and that from then works in immovable property can no longer be registered in Check in at work.","evidenceIds":["e13","e14"]},{"text":"SECONDARY commentary (Liantis, 11 September 2026, not law): under the new rules registration must happen when the person enters the site and again when leaving, advance registration will no longer be possible, and the current system applies until 31 March 2027.","evidenceIds":["e15","e16","e17"]},{"text":"RSZ guidance for works in immovable property from 1 April 2027 (Check in and out at work employer page and leaflet, INSTRUCTION, not law): an 'in' is registered when the person doing the work arrives at the workplace and an 'out' when that person leaves it; rest breaks are not registered; employees, self-employed persons, temporary agency workers, student workers and trainees register their own presence immediately and on site ('in real time'), and registration cannot be made in advance.","evidenceIds":["e18","e19","e20","e21"]},{"text":"Preparatory texts (not law): the Council of Ministers' press release of 14 February 2026 says registration on leaving must be immediate and on site; the National Labour Council (advice 2.465) records the minister's explanation that registration must be in real time at both check-IN and check-OUT; the High Council (advice 281) describes the draft as requiring registration in real time by the person concerned, at the workplace, at the start and end of the activity.","evidenceIds":["e22","e23","e24"]},{"text":"Preparatory texts (not law): the bill's explanatory memorandum says the persons concerned must register their presence at each arrival and each departure in real time; the committee report of 20 March 2026 speaks of check-in and check-out in real time from 1 January 2027.","evidenceIds":["e25","e26"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-cea528cd-24b3-4235-8518-a8dad3138083, which joined rules with different periods. This record holds the first paragraph as it applies from 1 January 2027. The original keeps its text and history.","The amended text is not archived as a consolidation: the archived Justel text of royal-decree-2014-02-11 is updated to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation.","Reading of the amended first paragraph (\"De gegevensbank maakt een onmiddellijke registratie mogelijk.\") is reconstructed by deleting the repealed words; it is not quoted from a consolidation.","The wording until 31 December 2026 is in lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc; the rule on sending and acknowledgement, which does not change, is in lk-5654916b-47ca-41cb-8f46-96cd08ec55fa. The duty of each person to register at each arrival and departure is in lk-47f4364c-db3f-4846-b262-8988321a843c.","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. The portal's and the DmfA instructions' (2026/4, rsz-dmfa-check-in-at-work, guidance) description of daily registration before work describes the current Check in at work service; neither says whether that service still accepts registrations other than immediate ones between 1 January and 1 April 2027. Liantis (SECONDARY) says the current system applies until 31 March 2027, which is commentary, not a transitional rule against art. 8 of the royal decree of 16 September 2026.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 inserts 'onmiddellijk' in art. 31quinquies, first paragraph (data registered and sent immediately to the database), and replaces the third paragraph: each contractor and subcontractor makes sure every person entering the site on its behalf can register before entering or leaving it; art. 127 requires registration at each arrival and departure. This is consistent with the immediate registration of art. 4 from 1 January 2027; the Act does not say whether the current service still accepts other registrations between 1 January and 1 April 2027.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3","e11","e12"],"note":"Date in the law: royal decree of 16 September 2026, art. 8. RSZ and other guidance give 1 April 2027; that is recorded under timing as guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived royal decree; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cea528cd-24b3-4235-8518-a8dad3138083","evidenceIds":["e1"],"note":"This record holds the first paragraph as it applies from 1 January 2027."}]}
```

## lk-eef77083-67f5-4bd6-a30c-02420b87074c

- inputSha256: `3640e64bd7b04b40643f06a1fba7845c0f5297a39f58358c89b24b2ffa20e5e0`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-66c5e3de4728d1292c11773a (context), social-penal-code-2010/p-621a99075fc591780ef6e9cc (cited), social-penal-code-2010/p-b1d77c0e52bdc7abce03cc72 (cited), social-penal-code-2010/p-1c642a0746a68a49f06dbb14 (cited), social-penal-code-2010/p-003709fc1eb89b6a2cc393ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eef77083-67f5-4bd6-a30c-02420b87074c","kind":"prohibition","title":"Social Penal Code, article 132, items 1° to 8° and 12°: infringements of the safety coordination rules on temporary or mobile construction sites (level 3, level 4 with harm)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"Met een sanctie van niveau 3 wordt bestraft :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"3° de aannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de artikelen 15, 20,"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"4° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31 van voormelde"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"6° de aannemer, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 26, 28,"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"7° de onderaannemer, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 27,"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"Art. 132.[1 Tijdelijke of mobiele bouwplaatsen - de verwezenlijking van het bouwwerk"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"1° de opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"8° de zelfstandige die inbreuk heeft gepleegd op artikel 28, tweede lid, van voormelde wet van 4 augustus"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"12° de persoon die belast is met het uitvoeren van de opdrachten van coördinator inzake veiligheid en"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een\narbeidsongeval tot gevolg hebben gehad voor een werknemer."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"(1)<W 2016-02-29/09, art. 23, 017; Inwerkingtreding : 01-05-2016>"}],"actor":{"text":"Principals, the project supervisor charged with execution or with control of execution, contractors, subcontractors, employers, self-employed persons and safety and health coordinators on temporary or mobile construction sites, with their appointees or agents where the item names them.","evidenceIds":["e6","e7","e2","e3","e4","e5","e8","e9"]},"action":{"text":"Are punished with a level 3 sanction for infringing the listed provisions of the welfare legislation on temporary or mobile construction sites, by role (for example contractors under articles 15, 20 and others, employers under article 31, subcontractors under article 27 and others).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Level 4 applies when the infringement caused damage to health or an accident at work for a worker. The court may also impose the penalties of articles 106 and 107.","evidenceIds":["e10","e11"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2551526e-3b3f-4686-8dfe-486144fecdae, which joined rules with different periods. This record holds items 1° to 8° and 12°, which do not depend on the presence-registration rules. The original keeps its text and history.","Items 9° to 11° (presence registration) are in lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb until 31 December 2026 and in lk-569650ff-bf6c-4d1a-8064-827785c5f1f5 from 1 January 2027. The EUR 500,000 threshold of those rules does not apply here.","The items are summarised by role; not every cited article is listed here.","Source: Justel consolidated Dutch text of the Social Penal Code (amendments published up to 1 June 2026) and of the Welfare Act. Dates come from the Justel footnotes and were not checked against the Gazette.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2551526e-3b3f-4686-8dfe-486144fecdae","evidenceIds":["e1","e2"],"note":"This record holds items 1° to 8° and 12°, which do not depend on the presence-registration rules."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-05-01","evidenceIds":["e12"],"note":"Article 132 in this wording was introduced by the Act of 29 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived code includes amendments up to 1 June 2026. The Programme Act of 30 May 2026 amends article 132/1, not article 132."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:
1° voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats : naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of de mobiele bouwplaats.
Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever, bouwdirectie belast met de controle op de uitvoering indien het een natuurlijke persoon betreft of diens vertegenwoordiger, bouwdirectie belast met het ontwerp indien het een natuurlijke persoon betreft of diens vertegenwoordiger, projectcoördinator, coördinator van de uitvoering;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip van de registratie :
Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens. Hetzelfde geldt wanneer de betrokken gegevens worden gewijzigd of geannuleerd overeenkomstig artikel 10.
HOOFDSTUK 2. - Uitvoering van artikel 31ter, § 1, tweede lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk : gelijkwaardige minimumwaarborgen waaraan de in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### royal-decree-2014-02-11 p-0b0c73c734c4188d398d4119 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 10. Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd met behulp van een andere automatische registratiewijze in de zin van artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996. De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen.
De gegevens die in het kader van een anticipatieve registratie worden meegedeeld dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs. Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### royal-decree-2014-02-11 p-85048cb9293701581ed907fe (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 11. De aanwezigheidsregistraties die worden uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats :
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de FOD Informatie- en Communicatietechnologie;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 7 en 8;
3° ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt. Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 7, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender.
HOOFDSTUK 3. - Uitvoering van artikel 31quinquies, vierde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-824bdc24b496b64eb80dec5e (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 12.De verschillende aannemers of onderaannemers die een beroep doen op een onderaannemer die betrokken zijn bij een arbeidsplaats die naar haar omvang onder het toepassingsgebied van de aanwezigheidsregistratie valt, dienen hun onderaannemers contractueel te wijzen op hun verplichting om alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren alsook op hun verplichting om deze gegevens naar de gegevensbank door te sturen, en dit door hen te wijzen op [1 de bepalingen van de artikelen 28 en 32 van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG]1 en door zich er zelf toe te verbinden alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren en deze door te sturen naar de gegevensbank van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
----------
(1)<KB 2022-11-22/05, art. 2, 002; Inwerkingtreding : 29-12-2022>
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Checkinatwork
```

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?
van aanwezigheden voor wie werken in
Je kunt je aanwezigheid op twee manieren registreren.
onroerende staat uitvoert of stortklaar beton
levert. Vanaf die datum moet je zelf, in ‘real 1. Met een smartphone
time’, je aanwezigheid op de werkplaats
Als je werkgever vraagt dat je je registreert met een
registreren. smartphone, heb je drie mogelijkheden:
• Je gaat naar de eigen app van je werkgever, waar je je
Dat doe je gemakkelijk en snel via een
aanwezigheid registreert.
smartphone of een toepassing van je
• Je krijgt van je werkgever een QR-code of een weblink.
werkgever. Die brengt je naar Check in and out at work, waar je je
aanwezigheid registreert.
• Je gaat zelf naar de onlinedienst Check in and out
at work, waar je de nodige gegevens invult en de
Waarom moet je dit doen? registratie uitvoert.
Met deze verplichting wil de overheid weten wie er op de Hou wel rekening met het volgende:
werkplek aanwezig is in het kader van de veiligheid van • Bij de laatste twee mogelijkheden moet je je
```

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
de werkplek en om sociale fraudebestrijding efficiënter aanmelden met Itsme of de MyGov app. Installeer dus
te maken. zeker één van deze apps. Niet-Belgen melden zich aan
via eIDAS of e-mail TOTP.
• Activeer de geolocatie op de smartphone.
Wanneer moet je je registreren? 2. Met je badge of een ander middel
Je werkgever kan er ook voor kiezen om de registratie
Je moet registreren wanneer je: automatisch uit te voeren als je je registreert met je
• aankomt op de werkplaats (IN) badge of met een ander middel van je werkgever.
Voer je werken in onroerende • de werkplaats verlaat (OUT)
staat uit of lever je stortklaar Je moet je aanwezigheid onmiddellijk en ter plaatse
(in ‘real time’) registreren.
beton?
Meer informatie
Dan moet je vanaf 1 april 2027 Twijfel je ergens over?
Wie doet wat? Neem dan zeker contact op met je werkgever.
zelf je aanwezigheid op de
Je registreert je aanwezigheid in Als je deze informatie graag met wat meer
werkplek registreren, in real een onlinedienst van de overheid: details naleest, scan dan de code of bezoek
checkinandout.fgov.be.
time. Check in and out at work.
```

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Vraag aan je werkgever hoe je
de registratie uitvoert.
Jij kunt je registratie nakijken
en je werkgever kan dat ook.
FEDERALE OVERHEIDSDIENST
Werkgelegenheid, Arbeid
en Sociaal Overleg
Check in and out at work
```

### workinginbelgium-check-in-and-out-at-work p-3259d9da7471d04c34726735 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Wettelijke basis
De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69).
De wettelijke basis van de aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten, en de levering van stortklaar beton vindt u in afdeling 4 van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van het werk.
```

### workinginbelgium-check-in-and-out-at-work p-19ea28f96f39d33b06db5f21 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Meer informatie
Lees ook:
het volledige overzicht van het toepassingsgebied op de pagina Check in and out at work op het portaal Onderneming van de sociale zekerheid
alles over de aanwezigheidsregistratie met een smartphone of via een webservice, op de pagina ‘Hoe registreren uw medewerkers aanwezigheden in Check in and out at work?’ op het portaal Onderneming
```

### workinginbelgium-check-in-and-out-at-work p-b3e24de8eb5b6e2dfc374232 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Onlinedienst
Raadpleeg de aanwezigheidsregistraties
```

### rsz-checkinatwork-webservice-page p-9a8ae36cbd7843f7ebfd437e (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-webservice-page p-1e9cba2ca1270dc53463effc (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Aanwezigheidsregistratie via webservice
Als u de webservice van de RSZ als transmissiekanaal gebruikt, registreren uw medewerkers zich met een badge, track and trace, of een andere toepassing. U kunt met de webservice de aanwezigheidsregistraties van uw personeel en van uw onderaannemers raadplegen.
Uw bestaande systeem communiceert met de webservice om aanwezigheden op werkplaatsen te registreren. U kunt de webservice integreren in uw plannings-, track-and-trace- of registratiesysteem. Neem contact op met uw softwareleverancier om de REST-webservice te installeren.
```

### rsz-checkinatwork-webservice-page p-476d8af9648181a65eddddf6 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Stappen voorafgaand aan de integratie van de REST-webservice
Zoals bij elke REST-API (Representational State Transfer API), moet u vóór de integratie van de REST-webservice in uw IT-systeem een aantal stappen doorlopen:
Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan.
Configureer het REST-kanaal in Chaman.
Vraag een toegangstoken aan.
Gebruik het toegangstoken voor de oproepen.
Raadpleeg de REST Documentation-website (in het Engels) Nieuw venster voor technische informatie over deze stappen.
```

### rsz-checkinatwork-webservice-page p-b98d0f43702bce13aae722c8 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
REST-webservice van Check in and out at work
Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem. Met de REST-webservice kunt u:
de aanwezigheid van werknemers registreren
de aanwezigheden van werknemers en eventuele opmerkingen raadplegen
De aanwezigheden moeten onmiddellijk en ter plaatse (in ‘real time’) geregistreerd worden. Daarna voert het systeem een asynchrone verwerking uit om eventuele opmerkingen bij deze registraties op te zoeken. Na enkele ogenblikken zijn de resultaten van de verwerking beschikbaar voor raadpleging.
```

### rsz-checkinatwork-webservice-page p-b9be1eb694a99ac4497683a7 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Versies van de REST-webservice voor Check in and out at work
Versie 1.4.1
Documentatie OpenAPI 1.4.1 .zip - Nieuw venster
Handleiding
Gebruikershandleiding REST-webservice .pdf - Nieuw venster
```

### rsz-checkinatwork-webservice-page p-2ce8f03f46273a548ff430e0 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Omgevingen
De RSZ biedt 2 omgevingen met de volgende endpoints:
Omgeving Adres
Simulatie https://services-sim.socialsecurity.be/REST/presenceRegistration/v1
Productie https://services.socialsecurity.be/REST/presenceRegistration/v1
Uw tests moet u uitvoeren in de simulatieomgeving.
De productieomgeving mag alleen echte gegevens bevatten, van personen die daadwerkelijk hun aanwezigheid registreren.
Opgelet
De RSZ kent geen certificering toe aan de oplossingen van uw softwareleverancier, ook al functioneren ze met de webservices die de RSZ ter beschikking stelt. Dit is namelijk niet de taak van de RSZ.
Onthoud ook dat het feit dat u een beroep doet op een oplossing/software die door een leverancier beheerd wordt, u niet vrijstelt van de aansprakelijkheid die voortvloeit uit de toepassing van de wet.
REST-webservice
Release note versie 1.7 (11/12/2025) Release note versie 1.4 (22/08/2024)
Go!
```

### rsz-checkinatwork-webservice-page p-e1fd0ac09dc92f6b98f96248 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
Check in and out at work
Voor wie is Check in and out at work?
Hoe registreert u aanwezigheden?
Veelgestelde vragen voor schoonmaakactiviteiten .pdf - Nieuw venster
Pragmatische oplossingen voor schoonmaakactiviteiten .pdf - Nieuw venster
Procedures bij technisch defect, nalatigheid of vergissing .pdf - Nieuw venster
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e443d6b05121348681387164 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Antwoord ........................................................................................................................................................ 27
Voorbeeld ........................................................................................................................................................ 28
Versie 1.4 2
Versie 1.4 3
Aanwezigheidsregistratie in de toepassing Check in and out
at work
Een aanwezigheidsregistratie komt overeen met het registreren van een IN- of OUT-beweging van een werker
op een arbeidsplaats.
Er zijn twee soorten registraties mogelijk afhankelijk van het werk dat wordt uitgevoerd:
• IN: begin van een prestatie of einde van een pauze, of aankomst op de werkplaats;
• OUT: einde van een prestatie of begin van een pauze, of vertrek van de werkplaats.
Elke aanwezigheidsregistratie bevat de volgende gegevens:
• De werker, geïdentificeerd aan de hand van zijn INSZ;
• De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;
• De datum en het tijdstip van registratie;
• De referte naar de aangifte in Catena waaraan de registratie gekoppeld is.
Check in and out at work (CIaO) is de toepassing waarmee aanwezigheidsregistraties van werkers in de
betrokken sectoren kunnen worden geregistreerd en geraadpleegd.
Er zijn twee manieren om registraties uit te voeren:
• via de mobiele toepassing CIaO;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-f2d5dd83c742baa894a3013d (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
• via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand
registratiesysteem.
Dit document beschrijft de functionele aspecten van de REST-webservice PresenceRegistration.
Versie 1.4 4
Voorbereiding
Voor het gebruik van de REST-webservice PresenceRegistration moeten enkele voorbereidende stappen
worden uitgevoerd. Deze stappen worden beschreven in de REST-documentatie van de Sociale Zekerheid.
(https:/www.rest-documentation.socialsecurity.be)
Ondernemingen die al gebruikmaken van andere diensten van de Sociale Zekerheid, hebben mogelijk
bepaalde hieronder beschreven stappen al doorlopen.
De belangrijkste vereisten zijn:
• identificatie van de werkgever;
• het aanmaken of verkrijgen van een certificaat;
• het aanmaken van een webserviceaccount in Channel Management. (Activating and managing
your REST channel in Chaman | REST Documentation.)
Voor Check in and out at work moet het webserviceaccount:
• van het type REST zijn;
• beschikken over de beveiligde autorisatie "Check In And Out @ Work".
Versie 1.4 5
Swagger
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c1ece5c8a28d3fb7504db1c8 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Swagger is een bestand in YAML-formaat, een standaard voor gegevensrepresentatie. De Swagger van
PresenceRegistration beschrijft de methoden en velden. U kunt dit terugvinden op het portaal van de Sociale
Zekerheid, onderaan de volgende pagina:
https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/how-to-
register.htm
Versie 1.4 6
Functioneringssysteem
De RSZ stelt aan de werkgevers een webservice ter beschikking waarmee ze:
• de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en
• de aanwezigheden van hun werkers en eventuele opmerkingen kunnen raadplegen.
Omgevingen
De RSZ stelt twee omgevingen ter beschikking met de volgende eindpunten:
Omgevingen Adres
Simulatie https://services-sim.socialsecurity.be/REST/presenceRegistration/v1
Productie https://services.socialsecurity.be/REST/presenceRegistration/v1
De testen moeten worden uitgevoerd in de Simulatieomgeving. Wat betreft Chaman en OAuth wordt de
Productie-omgeving gebruikt voor zowel Simulatie als Productie van de webservice REST
PresenceRegistration.
De Productieomgeving mag alleen gegevens bevatten van daadwerkelijk uitgevoerde prestaties.
Softwareleveranciers
```

### rsz-checkinatwork-rest-user-guide-1-4 p-4717a5e587848c87d19fb144 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Dit onderdeel richt zich tot softwareleveranciers die hun diensten wensen aan te bieden aan ondernemingen die
onder Check in and out at work vallen.
Gebruiksscenario: registraties verzenden
Wanneer een softwareoplossing uitsluitend wordt gebruikt om aanwezigheidsregistraties naar de Sociale
Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier.
Gebruiksscenario: registraties raadplegen
Wanneer een softwareoplossing eveneens de raadpleging van aanwezigheidsregistraties of bijhorende
opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt.
In dat geval moet de klant:
• een self-signed certificaat genereren;
Versie 1.4 7
• dit certificaat registreren in Channel Management;
• de omgeving waarop de toepassing wordt gehost ter beschikking stellen.
Versie 1.4 8
Asynchroniteit
De berekening van de opmerkingen die gekoppeld zijn aan een aanwezigheidsregistratie gebeurt niet synchroon.
Voor deze berekening zijn controles nodig waarbij verschillende systemen en diensten van de Sociale Zekerheid
betrokken zijn.
Daarom maakt de REST-webservice PresenceRegistration een onderscheid tussen:
• het registreren van aanwezigheden;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eefa8d21888b7ebcdd0a1e58 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f)

```text
• het raadplegen van aanwezigheden en hun opmerkingen.
Standaardverloop
Creatie
• De gebruiker moet het creatie-endpoint gebruiken om de aanwezigheden in te dienen.
(/presenceRegistrations/registerInBulk)
• Vervolgens ontvangt u één van de volgende codes:
o 200: in dit geval bevat het antwoord evenveel objecten als aanwezigheidsregistraties die
door de gebruiker zijn aangemaakt. Voor elke registratie bevat het bijbehorende object twee
elkaar uitsluitende eigenschappen :
▪ createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde
aanwezigheidsregistratie. Er moet worden opgemerkt dat de eigenschap 'remarks'
leeg is. Zoals eerder vermeld, is de verwerking van opmerkingen asynchroon.
Daarom worden opmerkingen nog niet berekend bij het aanmaken van de
aanwezigheidsregistratie in Check in and out at work. Als deze eigenschap leeg is,
geeft dit aan dat er een fout is opgetreden bij het creëren van de aanwezigheid.
Deze fout wordt beschreven in de eigenschap ‘notCreatedPresenceRegistration’.
▪ notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat
er een fout is opgetreden bij het creëren van de aanwezigheid. Het probleem wordt
beschreven in de eigenschappen van dit object:
▪ ‘presenceRegistrationSubmitted’: zoals de naam al aangeeft, bevat deze
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### cleaning-attendance-royal-decree-2024 p-5208533ad9be31af313c2377 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Tekst
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-c33a7a892909be8feb206fc3 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Artikel 1. De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022 evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### cleaning-attendance-royal-decree-2024 p-5970ab0a19f991b3d6ce4724 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 2. De registraties uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats:
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 9 en 10;
3° ze worden uitgevoerd op het ogenblik dat:
- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;
- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.
Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 9, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender, dit wil zeggen een verzender die de procedure van authenticatie gevolgd heeft, bepaald in het kader van het gebruik van applicaties die ter beschikking worden gesteld op de portaalsite van de sociale zekerheid, opdat hij zich daarna kan authentifieren wanneer hij meldingen doet via de ter beschikking gestelde beveiligde kanalen.
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-86ff7ca2-10ab-4379-9358-02b8660c302f, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-2014-02-11 p-63490c14082e0a2dd21008eb (context by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-05589211e3b61fe065fc616f (cited by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :
1° het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
Voor buitenlandse werknemers die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers.
Voor buitenlandse zelfstandigen die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken zelfstandige, actieve vennoot, zaakvoerder, meewerkende echtgenoot of helper het voorwerp moet zijn van de in artikel 153 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde zelfstandigen;
2° het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht of, in het geval van een zelfstandige, een actieve vennoot, een zaakvoerder, een meewerkende echtgenoot of een helper, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;
3° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
4° het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie. Wanneer een registratie wordt uitgevoerd een of meer dagen vóór de dag(en) van aanwezigheid waarop die betrekking heeft, dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld.
De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden.
Voornoemde Rijksdienst behoudt zich het recht voor andere beschikbare gegevens te raadplegen of te combineren mits dit het mogelijk maakt er rechtstreeks of onrechtstreeks krachtens dit besluit vereiste gegevens uit af te leiden.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (cited by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### royal-decree-2014-02-11 p-9fb7cf3eb66de4358913f285 (cited by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 18. Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014.
De artikelen 11 en 12 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaats treden in werking op 1 oktober 2014.
```

### royal-decree-2014-02-11 p-9342c090af67c0d91705f7d1 (context by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Art. 19. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-937f57b53049c12c6c380756 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Artikel 1. In artikel 952, van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024 worden de volgende wijzigingen aangebracht:
a) in paragraaf 1, derde lid, 5°, wordt de bepaling onder a) vervangen als volgt:
"a) de in artikel 2755, § 1 of § 1/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;";
b) in paragraaf 1, derde lid, 5°, wordt de bepaling onder c) vervangen als volgt:
"c) de in artikel 2755, § 3 of § 3/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;";
c) in paragraaf 1, derde lid, wordt een bepaling onder 9° /1 ingevoegd, luidende:
"9° /1 de in artikel 2759/1 van hetzelfde Wetboek beoogde werkgevers die getroffen werden door de in artikel 957 bedoelde natuurramp;";
d) in paragraaf 3, enig lid, b), wordt een bepaling onder 4° /2 ingevoegd, luidende:
"4° /2 voor de in paragraaf 1, derde lid, 9° /1, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2759/1, § 2, van hetzelfde Wetboek;";
e) in paragraaf 3, enig lid, c), 7°, wordt de inleidende zin vervangen als volgt:
"7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:";
f) in paragraaf 3, enig lid, c), 7° /2, wordt de inleidende zin vervangen als volgt:
"7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:";
g) in paragraaf 3, enig lid, c), wordt een bepaling onder 10° /1 ingevoegd, luidende:
"10° /1 voor de in paragraaf 1, derde lid, 9° /1 bedoelde schuldenaars: een negatief bedrag gelijk aan 30 pct. van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, in de mate dat het totale bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing, die krachtens artikel 2759/1, § 3, van hetzelfde Wetboek per werkgever en per natuurramp wordt toegestaan, niet overschreden wordt;".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-2a18768ecc7480fcd23b5f2e (cited by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 2. In bijlage IIIbis, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024 worden de volgende wijzigingen aangebracht:
a) de code "44 overuren (Art. 2751, 4de lid, 2de streepje, en 6de lid, WIB 92)" wordt vervangen door de code "44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)";
b) de code "45 overuren (Art. 2751, 4de lid, 1ste streepje, en 6de lid, WIB 92)" wordt vervangen door de code "45 overwerk - eerste 130 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)";
c) de code "51 overuren (Art. 2751, 4de lid, 2de streepje, en 8e lid, WIB 92)" wordt vervangen door de code "51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)";
d) de code "52 overuren (Art. 2751, 4de lid, 1ste streepje, en 8e lid, WIB 92)" wordt vervangen door de code "52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, eerste streepje, WIB 92)";
e) de code "55 horeca (Art. 2751, 4de lid, 2de streepje, en 9e lid, WIB 92)" wordt vervangen door de code "55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92)";
f) de code "58 overuren (Art. 2751, 4de lid, 2de streepje, en 7de lid, WIB 92)" wordt vervangen door de code "58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)";
g) de code "59 overuren (Art. 2751, 4de lid, 1e streepje, en 7de lid, WIB 92)" wordt vervangen door de code "59 overwerk - optrekking tot 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zevende lid, WIB 92)";
h) de code "77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)" wordt ingevoegd tussen de code "76 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)" en de code "80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (Art. 2758, § 1, zesde lid, WIB 92)";
i) de code "82 overwerk - wegen- of spoorwerkwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92)" en de code "83 overwerk - wegen- of spoorwerkwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92)" worden ingevoegd tussen de code "81 steunzone (Art. 2758, § 1, eerste lid, WIB 92)" en de code "90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (Art. 2759, § 1, zesde lid, WIB 92)";
j) de bijlage wordt aangevuld als volgt:
"Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '51', '52', '55', '58' of '59', wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44' of '45';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-b3345a16e9a0b9bd58730c9c (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 3. In bijlage IIIter, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, wordt een bepaling onder VIII/1 ingevoegd, luidende:
"VIII/1. De in artikel 952, § 1, derde lid, 9° /1, bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin voor elke werknemer aan wie een bezoldiging wordt betaald of toegekend waarvan de ingehouden bedrijfsvoorheffing op grond van artikel 2759/1 van het Wetboek van de inkomstenbelastingen 1992 gedeeltelijk niet aan de Schatkist wordt doorgestort:
- de volledige identiteit;
- het nationaal nummer;
- de in de arbeidsovereenkomst voorziene plaats van tewerkstelling;
- de plaats waar de prestaties daadwerkelijk werden geleverd, indien deze afwijkt van de in de arbeidsovereenkomst voorziene plaats van tewerkstelling;
- het bedrag van de in aanmerking komende betaalde of toegekende bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.".
```

### various-fiscal-provisions-act-2024-05-12 p-18ce0a54a1e4769fa28bdb6b (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 65. Artikel 154bis, vierde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
```

### various-fiscal-provisions-act-2024-05-12 p-1a43f4d596ed6eebfcecb89d (cited by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 66. Artikel 2751, achtste lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje."
```

### various-fiscal-provisions-act-2024-05-12 p-02ad4c95f890cf73374f1ce0 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 67. Deze titel treedt in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.
TITEL 5. - WIJZIGINGEN AAN DE VRIJSTELLING VAN DOORSTORTING VAN BEDRIJFSVOORHEFFING VOOR PLOEGENARBEID
```

### circular-2026-c-40-overtime-road-rail-works p-54a4292a98469e7f1caf0de4 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
6. Uitzendarbeid
49. De verduidelijkingen die voor uitzendarbeid opgenomen zijn in de randnrs 27 en 28 van deze circulaire gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken.
```

### circular-2026-c-40-overtime-road-rail-works p-622059d831de21185a08567e (cited by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
7. Aangifte in de bedrijfsvoorheffing
50. Om aanspraak te maken op de verhoging van het plafond tot 280 uren moet de werkgever voor de maanden of kwartalen waarin deze overuren zijn betaald (en gepresteerd vanaf 01.06.2024) een tweede aangifte in de bedrijfsvoorheffing indienen met vermelding van de code 82 (voor overuren met een wettelijke overwerktoeslag van 20 %) en/of de code 83 (voor overuren met een wettelijke overwerktoeslag van 50 of 100 %) (15). Dit wordt geïllustreerd in de voorbeelden in de randnrs 43 en 47.
(15) Art. 2, i) van het koninklijk besluit van 20.12.2024 tot wijziging van de bepalingen inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in het KB/WIB 92 (BS 31.12.2024 – Numac: 2024011886)(hierna KB 20.12.2024).
51. Teneinde de naleving van de bij wet vastgelegde voorwaarden voor de toepassing van het verhoogde plafond van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk goed te kunnen opvolgen, zijn de opschriften van de andere codes voor overwerk (nl. codes 44, 45, 51, 52, 55, 58, 59), die opgenomen zijn in de bijlage IIIbis, KB/WIB 92, gewijzigd (16).
(16) Art. 2, a) tot en met g), KB 20.12.2024.
52. Aangezien de wijze waarop de toepassing van het verhoogde plafond van 280 overuren in de tweede aangifte van de bedrijfsvoorheffing moet worden verwerkt, afwijkt van de reeds bestaande regelingen voor overwerk, zijn er bijzondere regels toegevoegd in de bijlage IIIbis, KB/WIB 92 (17). Deze regels verduidelijken:
- enerzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '51', '52', '55', '58' of '59' enkel mogelijk is wanneer de werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44' of '45'
- anderzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '82' of '83' enkel mogelijk is indien de werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.'
(17) Art. 2, j), KB 20.12.2024.
53. Uit de formulering van deze bijzondere regels blijkt ook dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen steeds een keuzemogelijkheid heeft zoals omschreven in de randnrs 42 en 46 van deze circulaire.
54. Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing met een code voor overwerk tot op het moment dat de werkgever kennis heeft van het aantal overuren die door de werknemer zijn gepresteerd gedurende het volledige jaar en de aard van deze overuren.
Zoals bevestigd in het antwoord op de schriftelijke parlementaire vraag nr. 1201 van Wouter Vermeersch van 25.10.2022 (18) moet in principe de tweede aangifte in de bedrijfsvoorheffing waarbij de toepassing wordt gevraagd van een vrijstelling van doorstorting van de bedrijfsvoorheffing, worden gedaan op hetzelfde moment en voor dezelfde periode als de eerste aangifte in de bedrijfsvoorheffing waarop de bezoldigingen betrekking hebben (dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend).
(18) QRVA, Kamer, 2019-2024, nr. 099, p 131- 133.
55. Indien op een later tijdstip blijkt dat de aanvankelijk door de werkgever gemaakte keuze niet de beste keuze is, blijven uiteraard wel correcties op de reeds ingediende tweede aangiften in de bedrijfsvoorheffing met een code voor overwerk mogelijk.
56. Deze correcties kunnen gebeuren via het indienen van corrigerende tweede aangiften in de bedrijfsvoorheffing in de toepassing FinprofLegacy en dit per aangifteperiode en zolang deze toepassing voor het betreffende inkomstenjaar nog niet gesloten is. Er zijn dan automatisch nalatigheidsintresten verschuldigd wanneer deze keuzewijziging voor een bepaalde aangifteperiode resulteert in een extra bedrag aan te betalen bedrijfsvoorheffing.
```

### circular-2026-c-40-overtime-road-rail-works p-c35789d6576604266c7d7b47 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
III. Inwerkingtreding
57. Deze wijzigingen treden in werking op 01.06.2024 en zijn van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (19).
(19) Art. 67, W 12.05.2024 en art. 4, derde lid, KB 20.12.2024.
```

### circular-2026-c-40-overtime-road-rail-works p-6020d3f6273baf0bde43375b (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
37. De werkgever moet hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren.
38. Noch de regelgeving noch de voorbereidende werken verduidelijken hoe het begrip 'hoofdzakelijk' in deze voorwaarde moet worden beoordeeld. Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is, bijvoorbeeld aan de hand van het aandeel van de wegen- en spoorwegwerken in de omzet of in het totaal aantal door de werknemers gepresteerde uren.
```

### circular-2026-c-40-overtime-road-rail-works p-71d51ec4984d0c1bd8aae3db (cited by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
3. Op voorwaarde dat
39. Dit betekent dat de verhoging van het plafond van 180 (12) naar 280 uren enkel wordt toegestaan op voorwaarde dat alle door een werknemer in een bepaald jaar gepresteerde overuren waarvoor de vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(12) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
40. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
41. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
42. Concreet houdt dit in dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, elk jaar en per werknemer een keuze moet maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (13) of
- het specifieke plafond van 280 overuren in het kader van de wegenwerken of spoorwegwerken.
(13) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
43. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren enkel mogelijk is indien de werknemer ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeelden
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 200 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 200 overuren gepresteerd vóór 01.10.2025 worden beperkt tot het plafond van 180 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 70 overuren in het kader van wegenwerken (de 70 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 70 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 120 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 120 overuren gepresteerd vóór 01.10.2025 hoeven niet te worden beperkt en de 200 overuren gepresteerd vanaf 01.10.2025 moeten worden beperkt tot 60 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 200 overuren in het kader van wegenwerken (de 200 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 200 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### circular-2026-c-40-overtime-road-rail-works p-d96ed5a6fd1e310303291a05 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
4. Bezoldigingen betaald of toegekend in 2024
44. Voor de bezoldigingen die in 2024 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.06.2024.
45. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
46. In 2024 moet een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, bijgevolg per werknemer een keuze maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (14) of
- het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken maar dan alleen voor de overuren die vanaf 01.06.2024 zijn gepresteerd.
(14) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
47. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren in 2024 enkel mogelijk is indien de werknemer vanaf 01.06.2024 ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeeld
Een werknemer is tewerkgesteld bij een werkgever die in 2024 maandelijks hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
De werkgever heeft in 2024 de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 75 en 80 overuren gepresteerd vóór 01.06.2024 hoeven niet te worden beperkt en de 90 daaropvolgende overuren moeten worden beperkt tot 25 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 105 overuren in het kader van wegenwerken (enkel de 103 en de 2 overuren komen in aanmerking voor de verhoging naar 280 overuren en hoeven niet te worden beperkt) door in de maanden waarin deze 105 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-5529f87312fe5b4010a1f939 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Artikel 1, a), b), e) en f), is van toepassing op de vanaf 1 januari 2021 betaalde of toegekende bezoldigingen.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-74445ac48c0b5b98a4a41c69 (cited by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Artikel 2, a) tot g), i) en j) is van toepassing op het overwerk dat vanaf 1 juni 2024 wordt gepresteerd.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-e60bb25d62fcf02b0759836c (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 5. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### itc-royal-decree-annex-iiibis-historical p-63318b3a00eec1fbd1b23616 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
(...)
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)
83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
```

### itc-royal-decree-annex-iiibis-historical p-fdf04d67218e38d0a9377643 (cited by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.
Bijlage IIIbis, 44, 45, 51, 52, 55, 58, 59, 82, 83 en aanvulling, treedt in werking op 10.01.2025 en is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (art. 2 en 4, KB 20.12.2024 - B.S. 31.12.2024; Numac: 2024011886)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
31 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 2°, WIB 92)
32 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 1°, WIB 92
33 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 2°, WIB 92
34 wetenschappelijk onderzoek (art. 2753, § 1, 6de lid, WIB 92) diploma's art. 2753, § 2, 3° en 4°, WIB 92
41 sportbeoefenaars (Art. 2756, 1ste lid, WIB 92)
42 sportbeoefenaars (Art. 2756, 2de lid, WIB 92)
44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)
45 overwerk - eerste 130 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-historical p-c6f0ff5b4d0f53e88c0f72a8 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
46 algemene maatregel (Art. 2757, derde lid, b, 1° en c, WIB 92)
48 sportbeoefenaars - niet inwoner (Art. 2756, 1ste en 7de lid, WIB 92)
49 sportbeoefenaars - niet inwoner (Art. 2756, 2de en 7de lid, WIB 92)
51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)
52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, eerste streepje, WIB 92)
53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)
54 algemene maatregel (Art. 2757, derde lid, b, 2°, WIB 92)
55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92)
56 Algemene regel (Art. 2757, derde lid, a, WIB 92)
57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)
58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)
59 overwerk - optrekking tot 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zevende lid, WIB 92)
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
76 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
```

### overtime-withholding-royal-decree-2026-07-22 p-4db185bab5149d44f46b82c4 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 4. In de bijlage IIIter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 20 december 2024, worden de volgende wijzigingen aangebracht:
a) het punt XII wordt ingetrokken;
b) het punt XII wordt hersteld als volgt:
"XII. De in artikel 952, § 1, derde lid, 13°, bedoelde schuldenaars:
Deze schuldenaars moeten de volgende documenten ter beschikking houden van de administratie:
1° documenten die aantonen dat ofwel:
- de werkgever ressorteert onder het paritair comité voor het tuinbouwbedrijf en zich in hoofdzaak bezighoudt met fruitteelt of groenteteelt;
- de werkgever erkend is voor uitzendarbeid en overeenkomstig artikel 954/2, § 2, een akkoord heeft gesloten met elke in het eerste streepje bedoelde werkgever waarbij de uitzendkrachten als gelegenheidsarbeider in de fruit- of groenteteelt zijn tewerkgesteld;
2° een nominatieve lijst met daarin per maand voor elke gelegenheidsarbeider:
- de volledige identiteit van de gelegenheidsarbeider alsmede, naar gelang het geval, zijn nationaal nummer of bis-identificatienummer toegekend door de Kruispuntbank van de sociale zekerheid;
- het bedrag van de aan de gelegenheidsarbeider betaalde of toegekende bruto belastbare bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het totaal aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken maand voor het eerst bezoldigingen worden betaald of toegekend;
- indien de gelegenheidsarbeider een uitzendkracht is, de naam van elke werkgever waarbij de prestaties als gelegenheidsarbeider in de fruit- of groenteteelt werd geleverd.".
```

### overtime-withholding-royal-decree-2026-07-22 p-f8057eeefdf33518ea44b49c (cited by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 5. Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend.
```

### overtime-withholding-royal-decree-2026-07-22 p-d4e1fb73e1584bd41554b6e5 (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Art. 6. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### itc-royal-decree-annex-iiibis-income-2026 p-04f192827b5759a767bad39a (cited by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
Bijlage IIIbis, 44, 45, 51 (opgeheven), 52 (opgeheven), 55, 58 (opgeheven), 59 (opgeheven), 76 (ingetrokken), 78 (toevoeging), 82, 83 en de bijzondere regels, treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad (05.08.2026) en is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend (art. 3 en 5, KB 22.07.2026 - B.S. 05.08.2026; Numac: 2026005926)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
31 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 2°, WIB 92)
32 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 1°, WIB 92
33 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 2°, WIB 92
34 wetenschappelijk onderzoek (art. 2753, § 1, 6de lid, WIB 92) diploma's art. 2753, § 2, 3° en 4°, WIB 92
41 sportbeoefenaars (Art. 2756, 1ste lid, WIB 92)
42 sportbeoefenaars (Art. 2756, 2de lid, WIB 92)
44 overwerk - eerste 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)
45 overwerk - eerste 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)
46 algemene maatregel (Art. 2757, derde lid, b, 1° en c, WIB 92)
48 sportbeoefenaars - niet inwoner (Art. 2756, 1ste en 7de lid, WIB 92)
49 sportbeoefenaars - niet inwoner (Art. 2756, 2de en 7de lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-8663481c0926d7a1f5c35eba (context by lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925)

```text
(...)
(...)
53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)
54 algemene maatregel (Art. 2757, derde lid, b, 2°, WIB 92)
55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en achtste lid, WIB 92)
56 Algemene regel (Art. 2757, derde lid, a, WIB 92)
57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)
(...)
(...)
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
(...)
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### rsz-ciao-employer-page p-73690db743d47a0ba420829d (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor medewerkers .pdf - Nieuw venster
Poster 1 voor de werkplaats .pdf - Nieuw venster
Poster 2 voor de werkplaats .pdf - Nieuw venster
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### rsz-ciao-who p-bfa84f645166527572e18812 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Fouten in de registratie melden
Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden.
Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties.
```

### workinginbelgium-check-in-and-out-at-work p-907c9b5d1e34a8a465c4765a (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Wat betekent Check in and out at work voor andere werken in onroerende staat?
```

### workinginbelgium-check-in-and-out-at-work p-2eb271f344e826ff4c94173c (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Welke werken in onroerende staat moeten geregistreerd worden?
De aanwezigheidsregistratie zal vanaf 1 april 2027 verplicht zijn voor iedereen die bepaalde werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert op een werkplaats waarvan de totale kost, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
De aanwezigheidsregistratie is verplicht zodra dit bedrag bereikt is, aan het begin van de werken of tijdens de werken.
```

### workinginbelgium-check-in-and-out-at-work p-fcc6baffc68bf812b21c946c (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Wat moet er precies geregistreerd worden?
Iedereen die bepaalde werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert, zal de eigen aankomst op en het vertrek van de werkplaats moeten registreren.
Er zijn twee soorten registraties: in en out. De registratie ‘in’ gebeurt wanneer de persoon die het werk uitvoert op de werkplaats aankomt. De registratie ‘out’ gebeurt wanneer de persoon die het werk uitvoert de werkplaats verlaat.
```

### workinginbelgium-check-in-and-out-at-work p-97a1cba0740e7e32089681ac (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Wie is verantwoordelijk voor de registratie in Check in and out at work?
De verantwoordelijkheid voor de registratie ligt zowel bij de onderneming die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. Als werkgever kunt u de registratie niet op voorhand doen.
```

### workinginbelgium-check-in-and-out-at-work p-e07971dba20d4822bfd7ac02 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Werkgevers
Als werkgever, aannemer of onderneming dat een contract heeft met een opdrachtgever gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
U moet ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers geregistreerd zijn. Daarvoor moet u:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen,
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank,
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats, en
uw personeel informeren over de registratieprocedure.
```

### beswic-check-out-at-work-2026-10-09 p-2dba88609328825894a05e79 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Van Check In at Work naar Check Out at Work
De wettelijke basis van de verplichte aanwezigheidsregistratie werd gelegd door de wet van 8 december 2013, die de bepalingen inzake elektronische aanwezigheidsregistratie invoegde in de welzijnswet van 4 augustus 1996. De praktische modaliteiten werden vervolgens vastgelegd in het Koninklijk besluit van 11 februari 2014 tot uitvoering van de betrokken artikelen van de welzijnswet. Hierdoor werd de elektronische registratie verplicht voor personen die werkzaamheden uitvoeren op bepaalde tijdelijke of mobiele bouwplaatsen.
Van 1 april 2014 tot en met 29 februari 2016 was dit verplicht vanaf een totale werfwaarde van 800.000 euro. Vanaf 1 maart 2016 werd dit verlaagd naar 500.000 euro.
```

### beswic-check-out-at-work-2026-10-09 p-b278fda4a3de262f73aafe01 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Programmawet van 30 mei 2026 en uitvoeringsbesluit
Met de Programmawet van 30 mei 2026 heeft de federale wetgever het systeem grondig hervormd. Titel 6, hoofdstuk 1, artikelen 124 tot 131 van deze wet voeren een verplichte IN- én OUT-registratie in voor werken in onroerende staat. Hierdoor wordt niet alleen geregistreerd wanneer iemand een werf betreedt, maar ook wanneer die persoon de werf verlaat. Met deze artikelen worden de welzijnswet en het Sociaal Strafwetboek aangepast.
Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats. De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft. Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is.
De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026. Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie. Het besluit zorgt er onder meer voor dat de terminologie van de regelgeving wordt afgestemd op de wijzigingen uit de Programmawet en operationaliseert de nieuwe verplichting tot registratie bij het verlaten van de bouwplaats.
De maatregel past binnen het bredere federale beleid inzake de bestrijding van sociale fraude en moet tegelijk bijdragen tot een betere kennis van wie zich op elk moment op een bouwplaats bevindt, wat ook vanuit het oogpunt van veiligheid en noodsituaties een belangrijke meerwaarde biedt.
```

### beswic-check-out-at-work-2026-10-09 p-04779ecbd71dc9f6868c6033 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Meer informatie
Meer uitleg over de applicatie is beschikbaar op de portaalsite van de Federale Overheidsdienst Sociale Zekerheid:
voor de burger:
Checkinatwork (werken in onroerende staat),
Check In and Out at Work (schoonmaak);
voor de werkgever:
checkinatwork,
Check In and Out at Work.
Het advies van de Nationale Arbeidsraad (NAR) hierover kwam aan bod in volgend artikel: Bouwsector: adviezen rond asbest (HRPBW) en de aanwezigheidsregistratie voor werken in onroerende staat (NAR).
Op 2 juni 2026 gaf de Hoge Raad voor Preventie en Bescherming op het Werk (HRPBW) volgend advies: Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen (PDF, 223 KB).
```

### rsz-ciao-who p-c9c319f46a54253e2f99066f (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Buitenlandse ondernemingen, zelfstandigen en werknemers
Informatie voor buitenlandse ondernemingen, zelfstandigen en werknemers is te vinden onder Check in and out at work op Working in Belgium Nieuw venster.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-5c94717b14946d7c5d8bf3b7 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Gebruikershandleiding
REST Webservice presenceRegistration
Check in and out at work
Versie Datum Aard van de wijzingen
1.0 01/03/2024 Eerste versie
1.1 03/06/2024 Herschrijving van de uitleg over OAuth
1.2 09/08/2024 Integratie van de aanpassingen van release 1.4
1.3 19/09/2025 Toevoeging uitleg “error 400”, referentie naar https://www.rest-
documentation.socialsecurity.be/ voor de toegang tot WS presence
registration
1.4 03/09/2026 Integratie van de aanpassingen van release 2.0.0
Versie 1.4 1
Inhoud
Aanwezigheidsregistratie in de toepassing Check in and out at work ...................................................................... 4
Voorbereiding ............................................................................................................................................................ 5
Swagger ................................................................................................................................................................. 6
Functioneringssysteem .............................................................................................................................................. 7
Omgevingen........................................................................................................................................................... 7
Softwareleveranciers ............................................................................................................................................. 7
Asynchroniteit ....................................................................................................................................................... 9
```

### rsz-checkinatwork-rest-user-guide-1-4 p-04504bc7505f89f235039925 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Standaardverloop .................................................................................................................................................. 9
Creatie ............................................................................................................................................................... 9
Raadpleging ..................................................................................................................................................... 11
Verwerkingstermijnen ..................................................................................................................................... 11
De opmerkingen .................................................................................................................................................. 12
Technische documentatie ........................................................................................................................................ 15
RegisterInBulk ...................................................................................................................................................... 15
Beschrijving ..................................................................................................................................................... 15
Aanvraag.......................................................................................................................................................... 15
Antwoord ........................................................................................................................................................ 17
Voorbeeld ........................................................................................................................................................ 18
Read by id ............................................................................................................................................................ 21
Beschrijving ..................................................................................................................................................... 21
Aanvraag.......................................................................................................................................................... 21
Antwoord ........................................................................................................................................................ 21
Voorbeeld ........................................................................................................................................................ 24
Search .................................................................................................................................................................. 25
Beschrijving ..................................................................................................................................................... 25
Aanvraag.......................................................................................................................................................... 25
Andere parameters ......................................................................................................................................... 27
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Dagelijks wordt een batchverwerking uitgevoerd waarbij de opmerkingen van registraties met status FAILED
opnieuw worden geëvalueerd volgens onderstaande termijnen.
Tijd na het aanmaken van
Frequentie van oproepen om opmerkingen op te halen
de aanwezigheid
Eén enkele oproep om de 5 seconden zolang de status van de opmerking
PENDING is. Als de geldigheid (validity) staat op:
van 0 tot 1 minuut • FAILED: de opmerkingen zullen niet meer veranderen tot de
volgende dag, omdat ze zijn verwerkt
• VALIDATED: de opmerkingen zullen niet meer veranderen omdat de
aanwezigheid als geldig beschouwd wordt
Eén enkele oproep. De opmerkingen zullen niet meer worden verwerkt tot
Op dag D + 1 de volgende batch (op dag D + 7), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden pas weer verwerkt bij de
Op dag D + 7 volgende batch (op dag D + 30), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden niet opnieuw verwerkt tot de
Op dag D + 30 volgende batch (op dag D + 90), en alleen als de geldigheid van de
aanwezigheid FAILED is.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Eén enkele oproep. De opmerkingen worden niet meer verwerkt, en alleen
Op dag D + 90
als de geldigheid van de aanwezigheid FAILED is.
Versie 1.4 14
Technische documentatie
RegisterInBulk
Beschrijving
De methode registerInBulk maakt het mogelijk om een of meerdere aanwezigheden te creëren (tot 200 per
aanvraag) met de volgende voorwaarde: de registraties moeten in real time plaatsvinden; registraties met
een vertraging van meer dan 10 minuten worden niet aanvaard. Deze aanwezigheden worden vervolgens
asynchroon verwerkt door Check in and out at work.
Aanvraag
HTTP POST /presenceRegistrations/registerInBulk
Body
De body van het verzoek moet een lijst van ‘presence’-objecten bevatten, vergelijkbaar met deze :
{
"items": [
{...},
{...}
]
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
}
Elk object moet overeenkomen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
De datum waarop de IN of OUT heeft
plaatsgevonden, in ISO 8601-
standaardformaat:
string <date- YYYY-MM-DDTHH:MM:SSZ
registrationDate Ja
time>
• YYYY-MM-DD voor de datum
• HH:MM:SS voor het uur
• Z om de zone of tijdzone weer te geven
waarin de datum wordt gegeven
string Het Rijksregisternummer (INSZ) van de werker die
ssin Ja
<^\d{11}$> de IN of OUT heeft gedaan
Versie 1.4 15
Het type aanwezigheid :
• IN: begin van een prestatie of einde van
string ["IN",
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8682cab9d0bf2bdcb82cb559 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
DOC 56 1378/024 DOC 56 1378/024
Belgische Kamer van Chambre des représentants
volksvertegenwoordigers de Belgique
20 maart 2026 20 mars 2026
ONTWERP VAN PROGRAMMAWET PROJET DE LOI-PROGRAMME
(art. 116 tot 129) (art. 116 à 129)
Verslag Rapport
namens de commissie fait au nom de la commission
voor Sociale Zaken, Werk en des Affaires sociales, de l’Emploi et
Pensioenen des Pensions
uitgebracht door par
mevrouw Ellen Samyn Mme Ellen Samyn
Inhoud Blz. Sommaire Pages
I. Inleidende uiteenzetting..................................................3 I. Exposé introductif............................................................3
II. Algemene bespreking......................................................4 II. Discussion générale........................................................4
A. Vragen van de leden...................................................4 A. Questions des membres.............................................4
B. Antwoorden van de minister.......................................5 B. Réponses du ministre.................................................5
C. Replieken van de leden..............................................6 C. Répliques des membres.............................................6
III. Stemmingen....................................................................6 III. Votes................................................................................6
Zie: Voir:
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-72772a730fffdeb02506a31c (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Doc 56 1378/ (2025/2026): Doc 56 1378/ (2025/2026):
001: Ontwerp van programmawet. 001: Projet de loi-programme.
002: Amendementen (Financiën). 002: Amendements (Finances).
003: Amendement (Sociale Zaken). 003: Amendement (Affaires sociales).
004: Amendementen (Financiën). 004: Amendements (Finances).
005 en 006: Bijlagen. 005 et 006: Annexes.
007 en 008: Amendementen. 007 et 008: Amendements.
009: Verslag van de eerste lezing (Pensioenen). 009: Rapport de la première lecture (Pensions).
010: Artikelen aangenomen in eerste lezing (Pensioenen). 010: Articles adoptés en première lecture (Pensions).
011: Verslag van de eerste lezing (Financiën). 011: Rapport de la première lecture (Finances).
012: Artikelen aangenomen in eerste lezing (Financiën). 012: Articles adoptés en première lecture (Finances).
013: Verslag (Economie). 013: Rapport (Économie).
014: Verslag van de eerste lezing (Werk). 014: Rapport de la première lecture (Emploi).
015: Artikelen aangenomen in eerste lezing (Sociale Zaken). 015: Articles adoptés en première lecture (Affaires sociales).
016: Verslag (Energie). 016: Rapport (Énergie).
017 tot 019: Amendementen. 017 à 019: Amendements.
020: Verslag (Mobiliteit). 020: Rapport (Mobilité).
021: Verslag (Gezondheid). 021: Rapport (Santé publique).
022: Verslag (Sociale Zaken). 022: Rapport (Affaires sociales).
023: Verslag (Zelfstandigen). 023: Rapport (Indépendants).
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-382351b3d3131cc0fede9024 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
COM Commissievergadering COM Réunion de commission
Motions déposées en conclusion d’interpellations
MOT Moties tot besluit van interpellaties (beigekleurig papier) MOT
(papier beige)
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/024 3
Dames en Heren, Mesdames, Messieurs,
Uw commissie heeft de artikelen 116 tot 129 van het Votre commission a examiné les articles 116 à 129
ontwerp van programmawet besproken tijdens haar du projet de la loi-programme au cours de sa réunion
vergadering van 3 maart 2026. du 3 mars 2026.
I. — INLEIDENDE UITEENZETTING I. — EXPOSÉ INTRODUCTIF
De heer Rob Beenders, minister van Consumenten- M. Rob Beenders, ministre de la Protection des
bescherming, Sociale Fraudebestrijding, Personen consommateurs, de la Lutte contre la fraude sociale, des
met een handicap en Gelijke Kansen, stelt het ontwerp Personnes handicapées et de l’Égalité des chances,
van programmawet titel 6 voor en geeft aan dat dit drie présente le projet de loi-programme titre 6 et indique qu’il
maatregelen bevat die tot doel hebben de strijd tegen contient trois mesures visant à renforcer la lutte contre
sociale fraude te versterken en de efficiëntie van de la fraude sociale et à améliorer l’efficacité des contrôles.
controles te verbeteren.
Het eerste luik betreft de invoering van een check- Le premier volet concerne l’introduction d’un système
outsysteem dat het reeds bestaande verplichte check- d’enregistrement au départ du chantier (check-OUT)
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
insysteem aanvult, dat sinds 2014 van toepassing is qui viendra compléter le système d’enregistrement des
boven een bepaalde financiële drempel. Deze drempel présences (check-IN) obligatoire déjà en vigueur depuis
werd in de loop der jaren geleidelijk verlaagd. Het huidige 2014 au-delà d’un certain seuil financier. Ce seuil a été
systeem laat toe de aankomst van werknemers op een progressivement abaissé au fil des ans. Le système
werf of werkplaats te registreren, maar maakt het niet actuel permet d’enregistrer l’arrivée des travailleurs sur
mogelijk om nauwkeurig vast te stellen wanneer een un chantier ou un lieu de travail, mais il ne permet pas
werknemer de werkplaats daadwerkelijk verlaat. De de déterminer avec précision le moment où un travailleur
invoering van een systeem dat zowel een check-in als quitte effectivement le lieu de travail. La mise en place
een check-out in real time voorziet en dat op 1 januari d’un système prévoyant à la fois un enregistrement à
2027 in werking zou treden, moet daarom zorgen voor l’arrivée et au départ, en temps réel, qui entrerait en
een betere traceerbaarheid van de aanwezigheid van vigueur le 1er janvier 2027, devrait donc permettre une
werknemers op de werkplaats. meilleure traçabilité de la présence des travailleurs sur
le lieu de travail.
De minister verduidelijkt dat deze maatregel een Le ministre précise que cette mesure vise un objectif
dubbel doel heeft. Enerzijds zal hij bijdragen tot een double. D’une part, elle contribuera à renforcer la lutte
versterking van de strijd tegen sociale fraude doordat contre la fraude sociale en donnant aux services d’ins-
de inspectiediensten een nauwkeuriger beeld krijgen pection une image plus précise des prestations réellement
van de werkelijk geleverde prestaties. Anderzijds moet effectuées. D’autre part, elle devrait également améliorer
de maatregel ook de veiligheid op de werkplaatsen la sécurité sur les lieux de travail. En cas d’incident ou
verbeteren. In geval van een incident of ongeval is het d’accident, il est en effet essentiel de pouvoir déterminer
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
immers essentieel om snel te kunnen vaststellen welke rapidement quelles personnes se trouvaient à un endroit
personen zich op een bepaalde locatie bevinden. Het donné. Le nouveau système permettra aux services
nieuwe systeem zal de controlediensten in staat stel- d’inspection de disposer d’informations plus complètes
len om over meer volledige informatie te beschikken en et d’effectuer des contrôles plus ciblés.
gerichtere controles uit te voeren.
De minister voegt eraan toe dat de hervorming even- Le ministre ajoute que la réforme devrait éga-
eens tot een administratieve vereenvoudiging moet lement conduire à une simplification administrative.
leiden. De voorafgaande registratie zal worden afge- L’enregistrement préalable sera supprimé et la responsa-
schaft en de verantwoordelijkheid van de werkgever bilité de l’employeur consistera essentiellement à veiller
zal er in hoofdzaak in bestaan erop toe te zien dat de à ce que le travailleur soit correctement informé de la
werknemer correct geïnformeerd is over de procedure procédure et à ce qu’il respecte l’obligation d’enregistre-
en dat hij de registratieverplichting naleeft. Het uitvoe- ment. L’arrêté d’exécution a déjà été adopté en première
ringsbesluit werd reeds in eerste lezing goedgekeurd lecture par le Conseil des ministres et sera encore soumis
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
4 DOC 56 1378/024
door de Ministerraad en zal nog worden voorgelegd aux instances compétentes, notamment eu égard à la
aan de bevoegde instanties, met name wat betreft de protection des données à caractère personnel.
bescherming van persoonsgegevens.
Het tweede luik van het ontwerp heeft betrekking op Le deuxième volet du projet concerne les règles
de regels inzake verminderingen van sociale bijdra- relatives à la perte de l’avantage des réductions de
```

### chamber-doc-56-1378-001-programme-act-bill p-17a42a1dbe7ff4068b314c8f (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Art. 115 Art. 115
Dit artikel bepaalt de inwerkingtreding van de bepa- Cert article détermine l’entrée en vigueur des dispo-
lingen van dit hoofdstuk. sitions de ce chapitre.
TITEL 6 TITRE 6
Bestrijding van sociale fraude Lutte contre la fraude sociale
HOOFDSTUK 1 CHAPITRE 1ER
Wijzigingen betreffende Modifications concernant
de verplichte registratie l’obligation d’enregistrement
op tijdelijke of mobiele bouwplaatsen sur les chantiers temporaires ou mobiles
Het federaal regeerakkoord 2025-2029 voorziet in de L’accord de coalition du gouvernement fédéral 2025-
invoering van een verplichte registratie bij het verlaten 2029 prévoit l’introduction d’un enregistrement obligatoire
van de werf, zoals beslist is voor de schoonmaak en à la sortie du chantier, comme décidé pour le secteur
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 91
verhuissector, dit om sociale dumping tegen te gaan en du nettoyage et du déménagement, afin de lutter contre
de veiligheid op bouwwerven te verhogen. le dumping social et d’augmenter la sécurité sur les
chantiers.
In 2024 werd de aanwezigheidsregistratie IN, voor En 2024, l’enregistrement des présences IN, pour les
schoonmaak -en onderhoudsactiviteiten voor rekening activités de nettoyage et d’entretien pour le compte de
van derden aan onroerende goederen, uitgebreid met tiers sur des biens immobiliers, a été étendu à l’enre-
```

### chamber-doc-56-1378-001-programme-act-bill p-159ec6f84c25fb86a640d588 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
een OUT-registratie. gistrement OUT.
Voor de verhuissector werd een gelijkaardige maatregel Une mesure similaire a été prise pour le secteur
genomen die ten laatste zal ingaan op 1 januari 2027. du déménagement, qui prendra effet au plus tard le
1er janvier 2027.
Naast de toevoeging van de OUT-registratie veran- Outre l’ajout de l’enregistrement OUT, le principe de
derde eveneens het basisprincipe. Voortaan kunnen base a également changé. Désormais, les employeurs
werkgevers niet langer op voorhand vanop afstand de ne peuvent plus enregistrer à distance la présence de
aanwezigheid van hun werknemers registreren. De nieuwe leurs travailleurs à l’avance. Le nouvel enregistrement
uitgebreide registratie moet in real time gebeuren, met étendu doit être effectué en temps réel par la personne
name door de betrokkene zelf op de bouwplaatsen op concernée elle-même sur les chantiers, à chaque moment
ieder moment van aanvang en einde van de activiteit. du début et de la fin de l’activité.
Deze maatregel wordt nu uitgebreid naar werken in Cette mesure sera désormais étendue aux travaux
onroerende staat. immobiliers.
De invoering van de UIT-registratie in de bouw ge- L’introduction de l’enregistrement OUT dans le sec-
combineerd met de afschaffing van de voorafgaande teur de la construction, combinée à la suppression de
registratiemogelijkheid kadert in het optimaliseren van la possibilité d’enregistrement préalable, s’inscrit dans
de strijd tegen de sociale fraude en oneerlijke concur- le cadre de l’optimisation de la lutte contre la fraude
rentie en beoogt eveneens een verbeterde veiligheid sociale et la concurrence déloyale et vise également à
op de werkplek. améliorer la sécurité sur le lieu de travail.
De bepalingen betreffende het aanwezigheidsregis- Les dispositions concernant le système d’enregis-
```

### chamber-doc-56-1378-001-programme-act-bill p-14de450289fcedef93825c7e (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
tratiesysteem worden uitgevoerd bij en dienen dan ook trement de présences sont exécutés par, et doivent
te worden samenlezen met het koninklijk besluit van être lus ensemble avec l’arrêté royal du 11 février 2014
11 februari 2014 tot uitvoering van de artikelen 31ter, portant exécution des articles 31ter, § 1er, alinéa 2 et § 3,
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### rsvz-withholding-press-release-2026-09-28 p-d4fe553620b0324611b8bafb (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
1/3
28 sep 2026 -10:00
Inhoudingsplicht op facturen: het RSVZ begeleidt de ondernemingen voor de regeling
ingaat
Vanaf 1 oktober 2026 zal het RSVZ ondernemingen in de bouw- en schoonmaaksector informeren die
mogelijk aan de inhoudingsplicht op facturen in het kader van het sociaal statuut van de
zelfstandigen onderworpen zullen zijn. Deze voorbereidende fase moet hen de mogelijkheid bieden
hun situatie te beoordelen en deze, indien nodig, in orde te brengen voordat de regeling van kracht
wordt.
Wat is de inhoudingsplicht?
De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal
statuut van de zelfstandigen voor de ondernemingen die in bouw- en schoonmaaksector (onroerende
werkzaamheden) actief zijn. Deze verplichting schrijft voor dat opdrachtgevers, aannemers en
onderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in
onroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen. Is dat het
geval, dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden
gestort.
Deze maatregel sluit aan bij het al bestaand systeem van inhoudingen voor sociale schulden bij de RSZ en
voor ﬁscale schulden bij de FOD Financiën.
Wat is een sociale schuld?
```

### rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Een sociale schuld omvat voornamelijk onbetaalde sociale bijdragen als zelfstandige, bepaalde
administratieve geldboetes of de jaarlijkse vennootschapsbijdrage. Schulden die onder een nageleefd
afbetalingsplan vallen of waarover een geschil loopt voor de rechtbanken, tellen niet mee voor de
toepassing van de inhoudingsplicht. Ook leiden schulden waarvan het bedrag onder de wettelijke drempel
blijft (2.647 euro voor 2026) niet tot de toepassing van de regeling.
Waarschuwingsbrieven vanaf 1 oktober 2026
Om de regeling geleidelijk in te voeren, verstuurt het RSVZ vanaf 1 oktober 2026 waarschuwingsbrieven
naar ondernemingen die mogelijk onder de inhoudingsplicht zullen vallen. Deze brieven worden
maandelijks verstuurd, bij voorkeur via de e-Box, en informeren de ondernemingen over hun situatie
voordat de status van schuldenaar eventueel in werking treedt.
Het doel is duidelijk: de betrokken ondernemingen in staat stellen om tijdig de nodige maatregelen te
2/3
nemen en, waar mogelijk, de toepassing van de inhoudingsplicht te vermijden.
Controleer uw situatie in enkele muisklikken
De inhoudingsplicht treedt eind oktober in werking. Ondernemingen, opdrachtgevers, aannemers en
onderaannemers kunnen op elk moment de status van een onderneming raadplegen
via www.checkinhoudingsplicht.be. Er zijn drie mogelijke statussen:
Groen: er is geen inhouding verplicht;
Grijs: de onderneming valt niet onder het toepassingsgebied van de regelgeving;
Rood: er is een inhouding op facturen verplicht.
```

### rsvz-withholding-press-release-2026-09-28 p-0a19892e5d747a06f79f40d9 (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Via het platform kan onmiddellijk worden nagegaan of een inhouding moet worden toegepast. Is dat het
geval is, dan wordt ook de nodige informatie gegeven om de betaling uit te voeren.
De rode status geldt alleen op het moment van raadpleging. De groene en grijze status blijven
daarentegen geldig tot de volgende maandelijkse update, tenzij de inhoudingplicht eindigt en de status
onmiddellijk wordt aangepast.
Het RSVZ ondersteunt de ondernemingen
Met deze voorafgaande communicatie wil het RSVZ de betrokken ondernemingen begeleiden bij het
begrijpen van deze nieuwe regelgeving en hen de mogelijkheid bieden hun situatie te regulariseren vóór
de daadwerkelijke inwerkingtreding van de maatregel.
Voor vragen over sociale schulden in het sociaal statuut van de zelfstandigen kunnen ondernemingen
terecht bij hun socialeverzekeringsfonds.
Voor alle vragen over de inhoudingsplicht in het sociaal statuut van de zelfstandigen kunnen
ondernemingen contact opnemen met de bevoegde dienst van het RSVZ via mailbox-ecl-ori@rsvz-
inasti.fgov.be of op 0800 12 018 (NL: code 4545).
Meer informatie over de inhoudingsplicht: www.rsvz.be
3/3
"Met deze voorafgaande informatiefase kiest het RSVZ
voor transparantie en begeleiding. Ons doel is om de
betrokken ondernemingen in staat te stellen te
anticiperen op deze nieuwe verplichting, hun situatie te
```

### rsz-withholding-overview p-50b3ddc74eb1764916032b11 (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Luiken voor inhouding op factuur
Sociaal luik: Inhouding op factuur voor sociale schulden
Het sociale luik behelst de beslissingen inzake inhouding op factuur voor de sociale schulden ten aanzien van de RSZ en de Fondsen (PDOK/FBZB) voor ondernemingen die onder het toepassingsgebied van art. 30bis/ter van de Wet van 27/06/1969 vallen, en de beslissingen inzake sociale schulden die door het RSVZ worden meegedeeld in het kader van het statuut der zelfstandigen (Koninklijk Besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen) Nieuw venster
Fiscaal luik: Inhouding op factuur voor fiscale schulden
Het fiscale luik behelst de beslissingen inzake inhouding op factuur voor de fiscale schulden geregistreerd bij de FOD Financiën voor ondernemingen die onder het toepassingsgebied vallen. Voor meer informatie, zie de website van de FOD Financiën Nieuw venster.
```

### rsz-withholding-overview p-0ee4bffe381d021be804e4ae (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Factoren die kunnen leiden tot sociale schuld
In de volgende gevallen is er sprake van sociale schulden en is een onderneming onderworpen aan de verplichting tot inhouding op factuur.
Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het voorlaatste afgelopen kwartaal; en/of
De onderneming is de RSZ een bedrag van meer dan 2.500 euro verschuldigd in de vorm van bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten; en/of
De werkgever valt onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124) en heeft de voorschotten voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit van 28 november 1969 niet correct betaald; en/of
De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk gesteld, in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter, en heeft de gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende ingebrekestelling.
Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels (PDOK)
De onderneming valt onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC 124), maar niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot en met het voorlaatste vervallen kwartaal zijn in het bezit van het PDOK; en/of
De onderneming is meer dan € 70,00 aan bijdragen verschuldigd in het stelsel van weerverlet- en getrouwheidszegels; en/of
De buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt wat betreft de betaling van een bijdrage voor weerverlet– en de getrouwheidszegels.
Ten aanzien van het Fonds voor bestaanszekerheid van de bewaking (FBZB)
De onderneming valt onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten (PC 317), maar niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot en met het voorlaatste vervallen kwartaal zijn in het bezit van het FBZB; en/of
De onderneming is meer dan 900 euro aan bijdragen verschuldigd aan het FBZB.
Ten aanzien van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen (RSVZ)
Schulden van ondernemingen binnen de sector ‘werken in onroerende staat’ in het kader van het sociaal statuut der zelfstandigen:
De nog verschuldigde sociale bijdragen en bijkomende kosten, alsook administratieve boetes opgelegd door het RSVZ zoals bedoeld in het Koninklijk Besluit nr.38 van 27 juli 1967 die het sociaal statuut van de zelfstandige vastlegt; en/of
De nog verschuldigde bedragen gevorderd in het kader van hoofdelijke aansprakelijkheid (een rechtspersoon is samen met hun vennoten of mandatarissen hoofdelijk aansprakelijk voor het betalen van de bijdragen en de administratieve boetes die deze laatsten verschuldigd zijn; hetzelfde geldt voor zelfstandigen voor het betalen van de bijdragen en administratieve boetes die hun helpers verschuldigd zijn); en/of
De nog verschuldigde jaarlijkse forfaitaire bijdrage en bijkomende kosten.
De bovengenoemde criteria zijn van toepassing op ondernemingen
```

### rsz-withholding-overview p-1110af1bbcfa3b670675303f (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
die als actief werkgever geïdentificeerd zijn bij de Rijksdienst voor Sociale Zekerheid, of
van wie de identificatie niet meer dan 2 jaar geleden geschrapt werd, of
die niet als actief werkgever zijn geïdentificeerd bij de RSZ, maar over een ondernemingsnummer beschikken en onderworpen zijn aan de inhoudingsplicht omdat ze schulden hebben in verband met hoofdelijke aansprakelijkheid, of
die buitenlandse ondernemingen uit de bouwsector en bekend bij de Patronale Dienst voor organisatie en Controle van de Bestaanszekerheid (PDOK) zijn, of
die onder het sociale statuut der zelfstandigen vallen.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-withholding p-3affbc604c201fc2c9a6870d (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Om welke activiteiten gaat het?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt in de bouw- en schoonmaaksector ("werken in onroerende staat"). Wegens praktische redenen werd een niet-exhaustieve lijst met 28 activiteiten opgesteld die onder het toepassingsgebied van het artikel 30bis, §1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) vallen.
Het gaat om dezelfde activiteiten als deze die onder het toepassingsgebied van de inschrijvingsverplichting voor werkende vennoten en helpers bij de Kruispuntbank van Ondernemingen vallen.
Bekijk de lijst met de activiteiten die onder het toepassingsgebied vallen
```

### rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Wat verstaat men onder sociale schulden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen?
De volgende bedragen worden beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De opeisbare sociale bijdragen als zelfstandige (in hoofdsom en de aanhorigheden) alsook de administratieve geldboeten wegens niet-naleving van de inschrijvingsverplichting van de werkende vennoten en helpers in de KBO en de niet-naleving van de inhoudingsplicht. De administratieve geldboeten voor laattijdige en fictieve aansluiting en de eventueel gemaakte kosten zullen worden opgenomen in een latere fase.
De bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke (rechtspersonen zijn samen met hun vennoten of mandatarissen hoofdelijk gehouden tot de betaling van de bijdragen en administratieve geldboeten die laatstgenoemden verschuldigd zijn; dit geldt ook voor de zelfstandige, met betrekking tot de door zijn helper verschuldigde bijdragen en administratieve geldboeten).
De jaarlijkse forfaitaire bijdrage evenals de aanhorigheden die de vennootschap verschuldigd is.
Volgende bedragen worden niet beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De bedragen bedoeld hierboven voor zover de som van deze bedragen niet meer bedraagt dan een jaarlijks geïndexeerde drempelwaarde (vastgelegd op 2.647,00 euro voor het referentiejaar 2026). De invoering van de inhoudingsplicht zal gefaseerd verlopen in functie van het bedrag van de samengevoegde sociale schuld, te beginnen met de grootste samengevoegde sociale schulden.
De bedragen bedoeld hierboven waarvan de betalingstermijn nog niet vervallen is.
De bedragen bedoeld hierboven die het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het socialeverzekeringsfonds of bij de gerechtsdeurwaarder.
Opgelet! De sociale schulden blijven in principe verschuldigd en opeisbaar door je socialeverzekeringsfonds als hun vervaldag overschreden is, zelfs al zouden deze schulden niet in rekening gebracht worden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen.
```

### rsvz-withholding p-afb09957dc88331aaa99ce81 (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Ik ben opdrachtgever
```

### dlpa-withholding-self-employed-2026-10-01 p-33c8a5fd6c24fb30cebeb275 (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Sociaal overleg, collectief ontslag en herstructurering
Sociale inspectie
Socialezekerheidsrecht
Uitzendarbeid
Welzijn op het werk en arbeidsongevallen
Werken met zelfstandigen / outsourcing
Overheidsopdrachten en PPS
Consumentenbescherming
Intellectuele eigendom en bedrijfsgeheimen
IT en software
Mededingingsrecht
Oneerlijke concurrentie en marktpraktijken
Privacy en GDPR
Arbitrage
Bemiddeling
Collectief procederen
Ga naar overzicht Ga naar overzicht Ga naar overzicht Ga naar overzicht Ga naar overzicht Ga naar overzicht Ga naar overzicht
16/09/2026
```

### dlpa-withholding-self-employed-2026-10-01 p-a1c29d4f3fec3af9eb3cc400 (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Uit­brei­ding inhou­dings­plicht naar soci­aal sta­tuut van zelf­stan­di­gen van­af 1 okto­ber 2026
Terug
Expertise:
HR
Vanaf 1 oktober 2026 wordt de inhoudingsplicht in de bouw- en schoonmaaksector uitgebreid met een nieuwe categorie van schulden: de onbetaalde sociale bijdragen van zelfstandige (onder)aannemers. Deze uitbreiding naar het sociaal statuut van zelfstandigen komt bovenop de bestaande inhoudingsplicht voor fiscale en sociale schulden bij de RSZ, en heeft gevolgen voor elke onderneming die facturen betaalt aan (onder)aannemers in deze sectoren. Dit artikel geeft een overzicht van de belangrijkste aandachtspunten.
Kernpunten
Vanaf 1 oktober 2026 moet ook worden nagegaan of een (onder)aannemer sociale bijdragen als zelfstandige verschuldigd is.
Is dat het geval, dan wordt 15% van het factuurbedrag ingehouden en doorgestort aan het RSVZ.
De controle gebeurt via de webapplicatie www.checkinhoudingsplicht.be.
Het RSVZ staat in voor het toezicht op de naleving van de inhoudingsplicht: bij niet-naleving kan een geldboete worden opgelegd, en kan de opdrachtgever mee verantwoordelijk worden gesteld voor de schulden van de (onder)aannemer.
Wat houdt de inhoudingsplicht in?
De inhoudingsplicht bestaat al langer voor fiscale en sociale schulden bij de RSZ. Vanaf 1 oktober 2026 komt hier een derde categorie bij: onbetaalde sociale bijdragen van zelfstandige (onder)aannemers. Het principe is eenvoudig: wie een factuur betaalt aan een aannemer of onderaannemer uit de bouw- of schoonmaaksector, moet vooraf nagaan of die laatste schulden heeft. Is dat het geval, dan wordt het factuurbedrag niet volledig uitbetaald. Een deel ervan wordt ingehouden en rechtstreeks doorgestort aan de bevoegde overheidsinstantie; het overige deel wordt aan de (onder)aannemer betaald.
Toepassingsgebied
Deze verplichting geldt zowel voor de opdrachtgever die een aannemer betaalt, als voor de aannemer die op zijn beurt een (onder)aannemer betaalt. Onder 'opdrachtgever' wordt begrepen: iedereen die de opdracht geeft om, tegen betaling van een prijs, werken te laten uitvoeren.
De inhoudingsplicht geldt voor elke professionele opdrachtgever die werken laat uitvoeren door een aannemer of (onder)aannemer uit de bouw- of schoonmaaksector, ongeacht of de opdrachtgever zelf tot een van deze sectoren behoort. Opgelet: de inhoudingsplicht geldt niet voor particuliere opdrachtgevers die onroerende werken laten uitvoeren uitsluitend voor privédoeleinden.
‘Sociale schulden’ binnen het sociaal statuut van zelfstandigen
De volgende bedragen worden beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van zelfstandigen:
de opeisbare sociale bijdragen als zelfstandige (in hoofdsom en de aanhorigheden);
administratieve geldboeten wegens niet-naleving van de inschrijvingsverplichting van de werkende vennoten en helpers in de KBO;
administratieve geldboeten voor laattijdige en fictieve aansluiting;
```

### dlpa-withholding-self-employed-2026-10-01 p-234261845802ecc2b5a7d0f5 (cited by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
bedragen verschuldigd in de hoedanigheid van ‘hoofdelijke aansprakelijke’;
de jaarlijkse forfaitaire bijdrage (evenals de aanhorigheden die de vennootschap verschuldigd is).
Uitzonderingen op de inhoudingsplicht
De inhoudingsplicht voor sociale bijdrageschulden in het sociaal statuut van zelfstandigen is niet van toepassing in een aantal gevallen:
de opdrachtgever is een particulier;
de betalingstermijn voor de sociale bijdragen is nog niet verstreken;
er werd een afbetalingsplan afgesloten dat correct wordt nageleefd;
de betrokken bedragen worden betwist voor de rechtbank;
er zijn eveneens RSZ-schulden of fiscale schulden vastgesteld, in welk geval de hierboven vermelde percentages van toepassing zijn.
Bedrag van de inhouding
Als er wordt vastgesteld dat een (onder)aannemer een sociale bijdrageschuld heeft boven een bepaalde drempel (voor 2026 vastgesteld op 2.647,00 EUR), dan wordt 15% van het factuurbedrag, excl. btw, ingehouden en doorgestort aan het RSVZ.
Heeft de (onder)aannemer daarnaast ook schulden bij de RSZ of de fiscus, dan gelden afwijkende percentages. Onderstaand overzicht geeft de toepasselijke regels weer:
Opgelet: een onderneming zal niet als schuldenaar van sociale bijdrageschulden (RSVZ) in het sociaal statuut van zelfstandigen worden aangeduid als de onderneming al gelijktijdig werd aangeduid als schuldenaar van sociale schulden bij de RSZ én als schuldenaar van fiscale schulden bij de FOD Financiën.
De totale inhouding op de factuur (alle stelsels samen) kan aldus nooit meer bedragen dan 50% van het factuurbedrag (excl. BTW).
Controle van de inhoudingsplicht
Voorafgaand aan de betaling van een factuur, dient te worden nagegaan of er een inhouding op de factuur van de (onder)aannemer moet worden uitgevoerd.
Dat kan via de webapplicatie www.checkinhoudingsplicht.be door het ondernemingsnummer of de identificatiegegevens van de (buitenlandse) (onder)aannemer in te voeren.
De (onder)aannemer wordt vervolgens aangeduid met een groene dan wel een rode status.
Een groene status betekent dat er geen inhouding vereist is. Bij een rode status berekent de webapplicatie automatisch het toepasselijke percentage en worden het rekeningnummer en de mededeling voor de doorstorting meegedeeld.
Opgelet: het is steeds belangrijk eerst de inhouding door te storten en pas nadien het saldo van de factuur te betalen aan de (onder)aannemer. Wanneer geen inhouding vereist is, kan een controleattest worden gedownload en als bewijs worden bewaard, op voorwaarde dat de factuur wordt betaald vóór het verstrijken van de geldigheidsduur ervan.
```

### dlpa-withholding-self-employed-2026-10-01 p-7c1d5dff22339172a4742dfb (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Sancties bij niet-naleving van de inhoudingsplicht
Wie de inhoudingsplicht niet naleeft, riskeert een administratieve geldboete gelijk aan 15% van het factuurbedrag, met een wettelijk plafond (voor 2026 vastgesteld op 10.578,23 EUR). Bij herhaalde niet-naleving wordt deze geldboete verdubbeld, ditmaal zonder wettelijk plafond. Behoort de opdrachtgever zelf tot de bouw- of schoonmaaksector en blijft de opgelegde boete onbetaald, dan kan hij op zijn beurt met een rode status op de webapplicatie worden geconfronteerd.
Daarnaast kan een opdrachtgever die de inhoudingsplicht niet toepast, mee verantwoordelijk worden gesteld voor de schulden van de betrokken (onder)aannemer.
Inwerkingtreding
De invoering van de nieuwe inhoudingsplicht voor sociale bijdrageschulden bij het RSVZ was oorspronkelijk gepland op 1 januari 2026, maar werd uitgesteld en zal uiteindelijk vanaf 1 oktober 2026 in werking treden: vanaf die datum wordt het systeem operationeel en verstuurt het RSVZ de eerste aanmaningsbrieven. De eerste effectieve inhoudingen op facturen kunnen worden toegepast vanaf 30 oktober 2026.
Professionele opdrachtgevers en aannemers doen er goed aan zich tijdig voor te bereiden op de nieuwe bepalingen, aangezien deze een aangepaste werkwijze en bijkomende controlemaatregelen zullen vereisen ten aanzien van hun (onder)aannemers.
Wil je weten welke concrete gevolgen dit heeft voor jouw onderneming? Neem contact op met ons team.
DELEN:
Contactpersonen
Matthias Dhaene
Marjoline Muylle
Schrijf u hier in op onze nieuwsbrief
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### liantis-checkinatwork-postponement-2026-09-11 p-d7f9be2af68f26dd193d4337 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Nieuws /
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
```

### liantis-checkinatwork-postponement-2026-09-11 p-11c7b10b1ca25d1f0689c960 (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
De uitbreiding van de verplichte aanwezigheidsregistratie (IN én OUT) bij werken in onroerende staat wordt uitgesteld. Eerder was voorzien dat de nieuwe regels vanaf 1 januari 2027 zouden gelden, maar intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027.
2 minuten leestijd 11 september 2026
```

### liantis-checkinatwork-postponement-2026-09-11 p-21f732a0a8e2cc773b8ef4da (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Wat verandert er ook alweer?
De Programmawet van 30 mei 2026 voert voor bouwwerkzaamheden in onroerende staat (met uitzondering van schoonmaakactiviteiten, want daar geldt dit al) een systeem van verplichte aanwezigheidsregistratie in bij aankomst én vertrek. De verplichting geldt op tijdelijke of mobiele bouwplaatsen waar de totale waarde van de werken minstens 500.000 euro exclusief btw bedraagt.
Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren. De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat. Het gaat dus om een verstrenging. De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers.
```

### liantis-checkinatwork-postponement-2026-09-11 p-f6c14bf57f398e5839c4c493 (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Waarom dit uitstel?
Volgens de RSZ is het uitstel bedoeld om voldoende tijd te bieden voor de verdere ontwikkeling en uitrol van de nodige toepassingen en om ondernemingen de kans te geven zich praktisch voor te bereiden op de nieuwe verplichtingen.
```

### liantis-checkinatwork-postponement-2026-09-11 p-7f9e5914699349f4138ce20a (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Wat betekent dit voor werkgevers?
Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing. Werkgevers, aannemers en onderaannemers krijgen zo drie maanden extra om hun registratieprocessen, interne afspraken en eventuele technische oplossingen af te stemmen op de nieuwe IN- en OUT-registratieverplichting. Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden.
```

### liantis-checkinatwork-postponement-2026-09-11 p-b9e15aa6f19403b036ecdf39 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Check in and out at work
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden .
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Check in and out at work is de onlinedienst voor het registreren van aanwezigheden op het werk in geselecteerde sectoren.
```

### workinginbelgium-check-in-and-out-at-work p-19d83d25a1d56f776db76a16 (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Wij gebruiken cookies op deze site om uw gebruikerservaring te verbeteren.
Meer weten Ik begrijp het!
Ga naar de hoofdinhoud
NL
Français
Deutsch
English
NL
FR
DE
EN
Officiële informatie en diensten: www.belgium.be
Toggle navigation
International.socialsecurity.be / Working in Belgium
Contact
Help
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
```

### workinginbelgium-check-in-and-out-at-work p-f0740542d1ab811017d02bc7 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Check in and out at work
Check in and out at work is de onlinedienst voor de registratie van aanwezigheden op het werk in geselecteerde sectoren.
Bij het uitvoeren van bepaalde schoonmaakactiviteiten is het sinds 1 september 2024 verplicht om begin en einde van de activiteiten en rustpauzes te registreren.
Bij het uitvoeren van andere bepaalde werken in onroerende staat (bouw, elektriciteit, schrijnwerken, grondwerken, …) en de levering van stortklaar beton zal het vanaf 1 april 2027 verplicht zijn om de aankomst op en het vertrek van de werkplaats te registreren.
```

### rsz-checkinatwork-citizen-page p-c3e437935c95ce8e933895bc (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Ondersteuning
Contact
Zoeken
Over de Sociale Zekerheid
Burger
Onderneming Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
Burger
Onlinediensten
Checkinatwork
```

### rsz-checkinatwork-citizen-page p-52ae50679d4e47da7d307aef (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Checkinatwork
Info
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie breidt uit voor iedereen die werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert.
Vanaf 1 april 2027 zal je ‘Check in and out at work’ moeten gebruiken om jouw aanwezigheid op de werkplaats te registreren. Jij en/of je werkgever kunnen vanaf dan ‘Checkinatwork’ niet meer gebruiken.
Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Wat dit precies betekent voor jou, zal je binnenkort kunnen terugvinden op de pagina van ‘Check in and out at work’.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat en activiteiten die behoren tot de vleessector. Het systeem registreert wie op welk moment en op welke werkplaats aanwezig is.
Ontdek ons animatiefilmpje over Checkinatwork
```

### rsz-checkinatwork-citizen-page p-3d6d348d25f25dec12645d00 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Voor wie is Checkinatwork bedoeld?
Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Je werkgever moet je laten weten of de registratieplicht voor jouw werkplaats geldt. Dat kan bijvoorbeeld met een poster op de werkplaats zelf.
Zowel de persoon die iemand uitstuurt om te werken als de persoon die het werk uitvoert, zijn verantwoordelijk voor de registratie. Jullie moeten onderling afspreken wie de registratie uitvoert en je kunt controleren of de registratie gebeurd is.
Als werknemer moet je je ervan verzekeren dat je aanwezigheid op de werkplaats geregistreerd is. Je kunt:
zelf je aanwezigheid registreren op Checkinatwork, als je dat zo overeengekomen bent met je werkgever, of
de registratie van aanwezigheden door je werkgever consulteren en nakijken.
```

### rsz-ciao-who p-97deb400c086a012f6f129ab (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-ciao-who p-ca7a5fa56c2b3d01fc9fceec (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Voor wie is Check in and out at work bedoeld?
De onlinedienst Check in and out at work is er zowel voor ondernemingen als voor het personeel dat de werken uitvoert. Voorlopig gebruikt u de onlinedienst voor bepaalde schoonmaakactiviteiten. Vanaf 1 april 2027 zal u de onlinedienst ook voor andere werken in onroerende staat en de levering van stortklaar beton gebruiken.
```

### rsz-ciao-who p-14bea87936127c0c5b783a42 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Inhoud
Werkgevers
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Buitenlandse ondernemingen, zelfstandigen en werknemers
```

### beswic-check-out-at-work-2026-10-09 p-4e0469e6a7a23e68b9093a41 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Regelgeving
Parlementaire vragen
Home
Nieuws en evenementen
Current Page:Check Out at Work: uitvoeringsbesluit verschenen
Print
RSS
```

### beswic-check-out-at-work-2026-10-09 p-2930d3634d838e7ad836b8fe (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Check Out at Work: uitvoeringsbesluit verschenen
09.10.2026
Sinds 2014 geldt in België een systeem van elektronische aanwezigheidsregistratie op tijdelijke of mobiele bouwplaatsen, beter bekend als “Checkinatwork”. Dit systeem werd ingevoerd om sociale fraude en illegale tewerkstelling te bestrijden en om meer transparantie te creëren over wie zich op een bouwplaats bevindt.
De regelgeving wordt nu verder uitgebreid met een verplichte registratie bij het verlaten van de werf vanaf 1 april 2027: Check Out at Work.
```

### nar-advice-2465-attendance-registration p-8945046442ec80d69e8d90cc (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
wordt vervangen door "het tijdstip van de registratie van elke aankomst op de tijdelijke
of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats".
Hij merkt ook op dat artikel x+3 van het voorontwerp van wet artikel 31sexies, § 1,
van diezelfde wet aanpast, dat voorziet in de verplichting voor elke persoon die zich
aanbiedt op een tijdelijke of mobiele bouwplaats, om onmiddellijk zijn aanwezigheid
op de bouwplaats te registreren. Met de hervorming zou de registratieplicht moeten
worden nageleefd bij elke aankomst op en bij elk vertrek van de bouwplaats.
De Raad maakt bovendien uit de toelichtingen van de vertegenwoordiger van de mi-
nister belast met Sociale Fraudebestrijding op dat de aanwezigheidsregistratie in
realtime moet gebeuren, zowel bij de check-IN als bij de check-OUT.
Uit die toelichtingen blijkt ook dat de nieuwe maatregel een aanwezigheidsregistra-
tiesysteem is, en in geen geval een arbeidstijdregistratiesysteem.
Verder werd gepreciseerd dat de maatregel geen wijzigingen aanbrengt aan het toe-
passingsgebied van de aanwezigheidsregistratie. Hij wijzigt evenmin de voor het re-
gistratiesysteem vereiste drempel van 500.000 euro exclusief btw voor werken in on-
roerende staat.
Volgens de hierboven vermelde toelichtingen zou de nieuwe maatregel bovendien
technologisch neutraal moeten zijn en tot een administratieve vereenvoudiging moe-
ten leiden.
De Raad werd er ook op gewezen dat de nieuwe regel het mogelijk zou moeten ma-
```

### nar-advice-2465-attendance-registration p-1f4a58d40d77313b6530b667 (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
ken een verband te leggen met de 183-dagenregel, volgens welke beroepsinkomsten
worden belast in het land van verblijf van de betrokken werknemer, op voorwaarde
dat hij minder dan 183 dagen in het land van tewerkstelling verblijft.
Advies nr. 2.465 3
Hij merkt bovendien op dat de hervorming uiterlijk op 1 januari 2027 in werking treedt.
2.1.2 Afschaffing van de voorafgaande registratie
De Raad stelt vast dat de aanwezigheidsregistratie ook kan gebeuren door middel
van een voorafgaande registratie.
```

### nar-advice-2465-attendance-registration p-b9aa19ddf939783e8d85abfa (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Artikel 4 van het koninklijk besluit van 11 februari 20141 bepaalt immers het volgende:
"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die
op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaats-
vindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4
augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitge-
maakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in
die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats be-
treedt."
De Raad stelt in dit verband vast dat artikel 1 van het ter advies voorgelegde ontwerp
van koninklijk besluit artikel 4 van het koninklijk besluit van 11 februari 2014 aanpast
door de mogelijkheid van een anticipatieve registratie van de aanwezigheid uit de
regelgeving te schrappen.
```

### nar-advice-2465-attendance-registration p-9a3725d80fd54c835bfa2c88 (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Artikel 4 van het ontwerp van koninklijk besluit schrapt die mogelijkheid ook uit arti-
kel 9 van het koninklijk besluit van 11 februari 2014. Artikel 10 van het koninklijk be-
sluit van 11 februari 2014, dat betrekking heeft op het begrip "anticipatieve registra-
tie", wordt opgeheven door artikel 5 van het ontwerp van koninklijk besluit.
De Raad merkt ook op dat de inwerkingtreding van het ontwerp van koninklijk besluit
uiterlijk op 1 januari 2027 is vastgesteld.
2.1.3 Wijziging van het Sociaal Strafwetboek
De Raad stelt vast dat niet-naleving van de registratieplicht op tijdelijke of mobiele
bouwplaatsen kan worden bestraft met een sanctie zoals bedoeld in artikel 132/1 van
het Sociaal Strafwetboek.
1 Koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3,
eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de
wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie
van aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Advies nr. 2.465 4
```

### nar-advice-2465-attendance-registration p-9f023fc84b0818ad77c1bd57 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Artikel 132/1 van het Sociaal Strafwetboek bepaalt het volgende: "Met een sanctie
van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1,
van voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouw-
plaats en zijn aanwezigheid niet onmiddellijk en dagelijks registreert op de bouw-
plaats."
In het kader van zijn werkzaamheden werd de Raad er door de vertegenwoordiger
van de beleidscel van de minister belast met Sociale Fraudebestrijding van in kennis
gesteld dat een sanctie van niveau 1 overeenkomt met een administratieve boete. In
de praktijk blijkt dat de administratieve boetes die voortvloeien uit de toepassing van
```

### nar-advice-2465-attendance-registration p-58e4d2110def396fa7989b29 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
maar er eveneens naar streeft de veiligheid op de werkplek, en meer bepaald de
identificatie bij een arbeidsongeval, te verbeteren.
Hij kan zich aansluiten bij de doelstellingen van de nieuwe maatregel en wenst een
aantal opmerkingen te formuleren bij het voorontwerp van wet en het ontwerp van
koninklijk besluit die hem ter advies werden voorgelegd.
Advies nr. 2.465 5
2.2.1 Evaluatie van het aanwezigheidsregistratiesysteem
De Raad stelt vast dat het aanwezigheidsregistratiesysteem op bouwplaatsen
(check-IN), dat sinds 2014 van kracht is, slechts één keer is geëvalueerd, tijdens de
testfase van het systeem. Hij vraagt om een nieuwe evaluatie van het Checkinatwork-
systeem.
Hij pleit dan ook voor een evaluatie van de eerste fase van de implementatie van het
nieuwe registratiesysteem bij het verlaten van de bouwplaats (check-OUT), binnen
een redelijke termijn.
Hij stelt eveneens voor om een evaluatie van het volledige registratiesysteem te ver-
richten om na te gaan hoe het is geëvolueerd sinds de implementatie ervan.
2.2.2 Uitbreiding van de registratieplicht tot het verlaten van de bouwplaats
De Raad stelt vast dat er geen unanieme vraag van de bouwsector is om een over-
zicht met betrekking tot die nieuwe verplichte registratie bij het verlaten van de bouw-
plaats. Het nieuwe systeem zou moeten bijdragen tot een verbeterde veiligheid van
```

### nar-advice-2465-attendance-registration p-63a3770dc547214198422e5d (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
de werknemers op het terrein, met name een betere identificatie bij een arbeidson-
geval, en de bestrijding van sociale fraude moeten versterken.
Hij is van mening dat de invoering van de registratieplicht bij aankomst op en vertrek
van de bouwplaats in de praktijk de toepassing van de in punt 2.1.1 van dit advies
aangehaalde 183-dagenregel zou moeten vergemakkelijken en de overheid bijgevolg
in staat zou moeten stellen om de naleving van de sociale en fiscale verplichtingen
van de betrokken partijen te controleren en tegelijkertijd oneerlijke concurrentie bin-
nen de bouwsector helpen terugdringen.
Hij stelt voor om het nieuwe registratiesysteem geleidelijk en in fasen in te voeren.
Hij benadrukt namelijk dat het van belang is om parallel aan die geleidelijke invoering
een reflectie te houden om te analyseren welke praktische moeilijkheden zich zouden
kunnen voordoen bij de uitvoering van de nieuwe verplichting tot registratie van aan-
wezigheid (check-OUT). In dit verband stelt hij voor om in overleg met de sociale
partners in de bouwsector mogelijke oplossingen uit te werken.
Met het oog op een adequate implementatie van het nieuwe verplichte registratiesys-
teem (check-OUT) vraagt hij ook dat zowel de bouwsector als andere sectoren die
betrokken zijn bij werken in onroerende staat (bijvoorbeeld de sector van de socio-
professionele inschakeling) daadwerkelijk bij het proces worden betrokken.
Advies nr. 2.465 6
2.2.3 Gevolgen van de schrapping van de voorafgaande registratie
```

### nar-advice-2465-attendance-registration p-79e9124f888cb4daa6157adf (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
De Raad stelt vast dat een reeks administratieve verplichtingen, zoals het bewijs van
een Limosa-aangifte, elektronische tijdelijke werkloosheid (eC3.2), momenteel kan
worden gecontroleerd in het kader van een voorafgaande registratie van de aanwe-
zigheid.
Gelet op het feit dat de hervorming de voorafgaande registratie wil schrappen, pleit
hij ervoor dat wordt gezocht naar een passende oplossing voor de controle van deze
verplichtingen, die tegelijkertijd een administratieve vereenvoudiging voor de betrok-
ken partijen mogelijk maakt.
2.2.4 Overdracht van de verantwoordelijkheid
De Raad was niet in staat een eenparig standpunt in te nemen over deze kwestie.
2.2.4.1 Standpunt van de leden die de werknemersorganisaties vertegenwoordigen
De leden die de werknemersorganisaties vertegenwoordigen, stellen vast dat de
sanctie van niveau 1 in artikel 132/1 van het Sociaal Strafwetboek ongewijzigd blijft
en dat de aanpassing enkel tot doel heeft de registratieplicht aan te vullen met de
vermelding "bij elke aankomst op en elk vertrek van de bouwplaats".
Het is voor de leden die de werknemersorganisaties vertegenwoordigen van essen-
tieel belang dat de strafrechtelijke aansprakelijkheid van de werknemers niet wordt
verzwaard. De werknemer staat immers onder het gezag en toezicht van de werkge-
ver. Daarnaast moet de werkgever op basis van artikel 20 van de Arbeidsovereen-
komstenwet, de werknemer de voor de uitvoering van het werk nodige hulp, hulpmid-
```

### hrpbw-advice-281-check-out-construction p-d84646e9001b33a9e79f8fb3 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
- herinnert eraan dat de werknemers moeten worden geïnformeerd betreffende het registratiesysteem zoals
bedoeld in artikel II.1-4, 9° van de codex over het welzijn op het werk;
- merkt op dat, ten gevolge van het afschaffen van de mogelijkheid voor werkgevers om op voorhand vanop
afstand de aanwezigheid van hun werknemers te registreren, het moeilijk is voor buitenlandse werkkrachten
om zich op de bouwplaats te registeren wanneer er geen registratieapparaat ter plaatse is. Het zou immers op
dit ogenblik technisch niet mogelijk zijn om de mobiele applicatie te gebruiken.
Hij wenst bijgevolg dat er specifieke aandacht wordt besteed aan personen voor wie de Checkin@Work- app
niet toegankelijk is en die, door het wegvallen van de mogelijkheid tot voorafgaande registratie, moeilijkheden
kunnen ondervinden om hun aanwezigheid (IN-OUT) op de bouwplaats in real time te registreren wanneer er
geen registratieapparaat ter plaatse beschikbaar is.
Hij stelt daarom voor om, in navolging van het door de NAR in zijn advies nr. 2465 geformuleerde punt 2.2.6
met betrekking tot de digitale inclusie, in overleg met de betrokken sectoren:
o oplossingen uit te werken om ervoor te zorgen dat die personen kunnen voldoen aan de verplichting om
hun aanwezigheid (IN-OUT) op bouwplaatsen te registreren;
o deze oplossingen op een precieze en formele wijze uit te werken en vast te leggen zodat elk risico op
juridische onduidelijkheid zoveel mogelijk uitgesloten wordt;
- wijst erop dat er ook voldoende aandacht moet worden geschonken aan de zeer kleine ondernemingen die
wellicht nog niet over alle elektronische mogelijkheden beschikken om aan de nieuwe registratie-eisen te
voldoen;
- uit zijn bekommernis over het feit dat niet elke betrokken werkgever op de hoogte zal zijn van de nieuwe
```

### hrpbw-advice-281-check-out-construction p-23fbd5817c4c90410a355e2d (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
regelgeving bij de inwerkingtreding ervan. De Hoge Raad verzoekt dan ook te voorzien in een voldoende ruime
overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke
aanpassingen kunnen doorvoeren met het oog op de naleving van de nieuwe regelgeving door alle betrokken
personen;
- onderstreept dat de AVG moet worden gerespecteerd door alle betrokkenen.
III. BESLISSING
Overmaken van het advies aan de Minister van Consumentenbescherming, Sociale Fraude-bestrijding, Personen
met een handicap en Gelijke Kansen en de Minister van Werk.
```

### chamber-dossier-56k1378-programme-act-2026 p-14d7ef59d61e463a7ac28092 (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Parlementair Document 56K1378
```

### chamber-dossier-56k1378-programme-act-2026 p-906b1be9578167fef9fab092 (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Ontwerp van programmawet.
Volledige Fiche
AANGENOMEN KAMER
Indieningsdatum 23/02/2026
Artikel Grondwet 74 monocamerale procedure
Stemming Kamer 28/05/2026
Datum wet 30/05/2026
Staatsblad datum 01/06/2026
Staatsblad nr. 119
Hoofddocumenten 00/000-K1378/001-2025/2026-0
Document Kamer 56K1378001 9643 Kb
WETSONTWERP - KAMER
Zittingsperiode : 56 - Zitting : 2025/2026-0
Indieningsdatum 23/02/2026
Document type 02 WETSONTWERP
Datum ronddeling 23/02/2026
Verzendingsdatum 23/02/2026
Auteur(s) Gouvernement/Regering (AUTEUR)
Einddatum 28/05/2026
Status 16 AANGENOMEN
```

### chamber-dossier-56k1378-programme-act-2026 p-85f98caa57279dcd536f683d (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Subdocumenten
002 [207 Kb] 25/02/2026 AMENDEMENT
Datum ronddeling 02/03/2026
Auteur(s) Charlotte, Verkeyn N-VA (AUTEUR)
Beno�t, Piedboeuf MR (AUTEUR)
St�phane, Lasseaux Les Engag�s (AUTEUR)
Niels, Tas Vooruit (AUTEUR)
Steven, Mathe� cd&v (AUTEUR)
003 [91 Kb] 02/03/2026 AMENDEMENT
Datum ronddeling 03/03/2026
Auteur(s) Vincent, Van Quickenborne Anders. (AUTEUR)
004 [213 Kb] 02/03/2026 AMENDEMENT
Datum ronddeling 05/03/2026
Auteur(s) Dieter, Vanbesien Ecolo-Groen (AUTEUR)
Sarah, Schlitz Ecolo-Groen (AUTEUR)
Hugues, Bayet PS (AUTEUR)
Fr�d�ric, Daerden PS (AUTEUR)
Vincent, Van Quickenborne Anders. (AUTEUR)
Charlotte, Verkeyn N-VA (AUTEUR)
Beno�t, Piedboeuf MR (AUTEUR)
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-47238a5ef17df6a6de24514b (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende
het welzijn van de werknemers bij de uitvoering van hun werk’ en in het Sociaal Strafwetboek bij de artikelen 120
tot 127 van het door de commissies van de Kamer van volksvertegenwoordigers aangenomen ontwerp van
programmawet (Parl.St. Kamer 2025-26, nr. 56-1378/28).
2
Vermits die paragraaf slechts één lid telt, is het niet zinvol om in de aanhef te verwijzen naar het eerste lid ervan.
3
Namelijk andere wijzigingen dan deze waarvan in dit advies melding wordt gemaakt of dan deze die ertoe strekken
tegemoet te komen aan hetgeen in dit advies wordt opgemerkt.
4/6 advies Raad van State/avis du Conseil d’État 79.084/16
ONDERZOEK VAN DE TEKST
Aanhef
5. De aanhef van het ontwerp dient in overeenstemming te worden gebracht met wat
hiervoor werd opgemerkt over de rechtsgrond ervan.
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-4507aefd9b2661495eef0229 (cited by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
Artikel 7
6. Luidens artikel 7 van het ontwerp treedt het te nemen besluit in werking “op de door
de Koning te bepalen datum en uiterlijk op 1 januari 2027”. Het is echter niet zinvol voor de Koning
om zichzelf een machtiging te verlenen.
De gemachtigde bevestigde dat wordt beoogd om het te nemen besluit op dezelfde
datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,
nog aan te nemen programmawet. Indien het de bedoeling is om die wettelijke bepalingen in
werking te laten treden bij het thans te nemen besluit,4 moet dat zo worden bepaald in de tekst en
moet de datum van inwerkingtreding ervan daarop worden afgestemd. Indien dat niet de bedoeling
is, kan bepaald worden dat het te nemen besluit in werking treedt op de datum van inwerkingtreding
van de betrokken artikelen van de programmawet.
*
‡LW-CBE[OEEAE-HJAIEUQ‡
4
Daarvoor kan als rechtsgrond een beroep worden gedaan op de artikelen 125 en 127 van het ontwerp van
programmawet, volgens dewelke de afdelingen 1 en 2 van hoofdstuk 1 van titel 6 ervan in werking treden “op de door
de Koning te bepalen datum en uiterlijk op 1 januari 2027”.
79.084/16 advies Raad van State/avis du Conseil d’État 5/6
1. En application de l’article 84, § 3, alinéa 1er, des lois sur le Conseil d’État,
coordonnées le 12 janvier 1973, la section de législation a fait porter son examen essentiellement
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-91c7af8b7b9eb5b1af06f69c (context by lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1)

```text
sur la compétence de l’auteur de l’acte, le fondement juridique et l’accomplissement des formalités
prescrites.
*
PORTÉE ET FONDEMENT JURIDIQUE DU PROJET
2. Le projet d’arrêté royal soumis pour avis modifie l’arrêté royal du 11 février 2014
‘portant exécution des articles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies,
```

### rsz-checkinatwork-who-registers p-1cdf2b07963c5b506ef38db4 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Werkgevers
Als werkgever of aannemer moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van uw onderaannemers geregistreerd zijn. U kunt:
de registratie zelf doen, of
duidelijk afspreken met de werknemer of onderaannemer dat die zichzelf registreert.
Als u de werknemer of onderaannemer vraagt om de registratie zelf te doen, moet u een registratiemiddel ter beschikking stellen. Dat registratiemiddel kan ook de onlinedienst zijn.
```

### rsz-checkinatwork-who-registers p-5ae4797c472da929137286c8 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Werknemers
Werknemers moeten zich ervan verzekeren dat hun aanwezigheid op de werkplaats geregistreerd is. Zij kunnen:
zichzelf registreren, als dat zo afgesproken is met de werkgever, of
de registratie door hun werkgever consulteren en nakijken.
```

### rsz-checkinatwork-who-registers p-38872d2e908bcb3b8ed23e19 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Zelfstandigen
Zelfstandigen die als onderaannemer bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of activiteiten in de vleessector uitvoeren, moeten worden geregistreerd. De regels die gelden voor werknemers gelden ook voor hen. Zij spreken met hun medecontractanten af wie de registratie doet. Zij kunnen:
zichzelf registreren, als dat zo afgesproken is met de opdrachtgever, of
de registratie door hun opdrachtgever nakijken in de onlinedienst Checkinatwork.
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 31quinquies.[1 Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
[3 Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 10, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 8, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### rsz-checkinatwork-portal p-753b96d5b3f9cbd9643a5bc0 (context by lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Algemene info
Voor wie is Checkinatwork?
Hoe registreert u?
Werken in onroerende staat
Activiteiten die behoren tot de vleessector
```

### rsz-checkinatwork-portal p-19b0e84c73ac8d4022de7e96 (cited by lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Aanwezigheidsregistratie
Gebruiksaanwijzing
Noodprocedure .pdf - Nieuw venster
Checkinatwork - registreren
Checkinatwork - registreren via gateway
```

### rsz-checkinatwork-portal p-b76fdde6bb1541011120d141 (context by lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Aanmelding voor de nieuwsbrief
Inschrijven
Bekijk alle nieuwsbrieven Nieuw venster
```

### rsz-checkinatwork-citizen-page p-ad97fcbfa2f55608dff50c1c (context by lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
De gateway
Hier gebeurt de registratie op de werkplaats. De aangevende aannemer stelt een computer ('gateway') beschikbaar waarmee je je aanwezigheid kunt registreren.
Je kunt dat doen met:
je eID,
je rijksregisternummer,of
je Limosa-aangiftenummer.
Ontdek hoe de gateway precies werkt
```

### rsz-checkinatwork-citizen-page p-22cb915a9a953b7386582051 (cited by lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
De webservice
Als je werkgever je aanwezigheidsregistratie via de webservice uitvoert, hoef je voor je registratie op Checkinatwork niets te doen. In dat geval registreer je je op je werkplaats zoals je dat gewend bent en ben je in orde met je aanwezigheidsregistratie. De relevante gegevens worden dan automatisch doorgestuurd naar de databank van de sociale zekerheid. Je kunt de registratie van je aanwezigheden altijd op je desktop of smartphone nakijken.
Tonen/Verbergen
Zie de informatie over Checkinatwork
```

### rsz-checkinatwork-citizen-page p-e1f0fa84afac9dfbc80deeb9 (context by lk-b40a42f1-0a39-4a2e-8efd-57c5bdcbd234)

```text
Onlinedienst
Registreer je aanwezigheid
Noodprocedure .pdf - Nieuw venster
```

### royal-decree-2014-02-11 p-7bc664e431a39245ef83bc88 (context by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a)

```text
Art. 14. Elke aannemer of onderaannemer die een beroep doet op een onderaannemer die onderworpen is aan de aanwezigheidsregistratie op de arbeidsplaats moeten te allen tijde de gegevens van de op de betrokken arbeidsplaats geregistreerde personen kunnen raadplegen. Voornoemde Rijksdienst zal hiertoe een raadplegingsapplicatie ter beschikking stellen waarvan het gebruik onderworpen is aan de naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikersreglement voor de toegang en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 4. - Uitvoering van artikel 31sexies, § 2, derde en vierde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (cited by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (context by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### workinginbelgium-check-in-and-out-at-work p-d3a1b710f41ddb664565ce87 (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### workinginbelgium-check-in-and-out-at-work p-bf05d542fc380a6c0278a3ad (cited by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs die bepaalde schoonmaakactiviteiten uitvoeren, moeten het begin en het einde van hun activiteiten op de werkplaats registreren. Ook hun rustpauzes moeten ze aangeven.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs die bepaalde andere werken in onroerende staat uitvoeren, zullen hun aankomst op en hun vertrek van de werkplaats moeten registreren. Hun rustpauzes zullen niet geregistreerd moeten worden.
Zij gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, of de registratiemethode contractueel vastleggen.
```

### workinginbelgium-check-in-and-out-at-work p-1150bcaaffdd114b7255fb08 (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Fouten in de registratie melden
Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden.
Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties.
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (cited by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### welfare-act-1996 p-759e811ed8ffedaf490a8bdf (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 32. De Koning bepaalt vanaf welke omvang van de bouwplaats, een coördinatiestructuur op de bouwplaats wordt opgericht.
Hij bepaalt eveneens, rekening houdend met de omvang van de bouwplaats en de risicograad, de voorwaarden en de nadere regelen betreffende de instelling van deze coördinatiestructuur op de bouwplaats.
HOOFDSTUK Vbis.[1 - Bijzondere bepalingen betreffende de preventie van psychosociale risico's op het werk, waaronder stress, geweld, pesterijen en ongewenst seksueel gedrag op het werk.]1
----------
(1)<W 2014-02-28/21, art. 4, 029; Inwerkingtreding : 01-09-2014>
Afdeling 1. [1 - Algemeenheden.]1
----------
(1)<W 2014-02-28/21, art. 5, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 1. [1 - Definitie van psychosociale risico's op het werk.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 6, 029; Inwerkingtreding : 01-09-2014>
```

### temporary-work-act-1987 p-ec9736e0e062a0560d9ca04b (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 18.[1 Wanneer de uitzendkracht vanuit een ander land ter beschikking wordt gesteld aan een gebruiker gevestigd in Belgi�, informeert de gebruiker het uitzendkantoor, via geschrift op papier of op elektronische wijze, van de arbeids-, en tewerkstellingsvoorwaarden die van toepassing zijn in zijn onderneming en die betrekking hebben op de arbeidstijd, overwerk, pauze, rusttijden, nachtarbeid, vakantie, feestdagen, loon, bescherming van zwangere vrouwen en moeders tijdens de lactatie, bescherming van kinderen en jongeren, gelijke behandeling van mannen en vrouwen en alle maatregelen ter bestrijding van discriminatie op grond van geslacht, ras of etnische afstamming, godsdienst of overtuiging, handicap, leeftijd of seksuele geaardheid.]1
----------
(1)<W 2020-06-12/05, art. 13, 030; Inwerkingtreding : 30-07-2020>
Afdeling 3. - Verplichtingen van de gebruiker.
```

### temporary-work-act-1987 p-fc06f506f0299ed63b7d6473 (cited by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 19.Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk.
[1 Voor de toepassing van het eerste lid, worden de bepalingen die betrekking hebben op de bestrijding van discriminatie, de gelijke behandeling van mannen en vrouwen, de arbeidsduur, de feestdagen, de zondagsrust, de vrouwenarbeid, de moederschapsbescherming, de bescherming van zogende moeders, de arbeid van jeugdige personen, de nachtarbeid, de arbeidsreglementen, de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989, [2 de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het Paritair Comit� voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor een tewerkstelling van student die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze student te allen tijde ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden]2 de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen, beschouwd als bepalingen die gelden op de plaats van het werk.]1
De Koning kan, na advies van het Paritair Comit� voor de uitzendarbeid en voor wat de bepalingen betreft inzake de gezondheid en de veiligheid van de werknemers, evenals inzake de salubriteit van het werk en van de werkplaatsen na advies van de Hoge Raad voor veiligheid, gezondheid en verfraaiing van de werkplaatsen :
1� de in het tweede lid vermelde opsomming wijzigen of aanvullen;
2� bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten.
----------
(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>
(2)<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>
```

### temporary-work-act-1987 p-e58adcbb4e3ad1f76b2dec2d (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 20.De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :
1� de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;
2� de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23.
[1 3� de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten dat met toepassing van artikel 1, � 1bis te zijner beschikking werd gesteld voor de invulling van eenzelfde vacante betrekking, waardoor het maximaal aantal verschillende uitzendkrachten wordt overschreden dat krachtens artikel 1, � 5bis mag worden ter beschikking gesteld voor deze vacante betrekking.]1
----------
(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Art. 31quater.[1 § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. [3 De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.]3
[3 ...]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, de maatregelen bedoeld in deze paragraaf nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 9, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 7, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c8d11dd9ba88f9340595c091 (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
▪ “403 forbidden”
▪ Meer info is beschikbaar op : Additional guidelines for calling REST APIs |
REST Documentation
o 500: er heeft zich een onbeheerde fout voorgedaan, de aanwezigheidsregistraties zijn niet
aangemaakt.
Versie 1.4 10
Raadpleging
Er zijn twee methoden om de aanwezigheidsregistraties te raadplegen:
• Op basis van een ID, om de informatie van een specifieke aanwezigheid te krijgen
(/presenceRegistrations/{id}), en
• Op basis van zoekcriteria, om de aanwezigheden op te lijsten die overeenkomen met de genoemde
criteria (/presenceRegistration/search).
Een gebruiker van de webservices zal altijd worden geassocieerd met de werkgever die het certificaat bezit.
Daarom zal de raadpleging van de aanwezigheidsregistraties beperkt zijn tot de registraties voor deze
werkgever, of zijn keten van onderaannemers.
Zoals eerder vermeld, zal het veld remarks leeg zijn bij het aanmaken van de registraties. Het is dus
noodzakelijk om te wachten tot Check in and out at work de opmerkingen heeft verwerkt vooraleer ze te
proberen raadplegen.
Verwerkingstermijnen
Om onnodige belasting van de PresenceRegistration-webservice te voorkomen, is het essentieel om rekening
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eddac79f3e0d35030fcc88b6 (cited by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
te houden met de volgende informatie :
• Na registratie krijgt elke aanwezigheidsregistratie onmiddellijk een geldigheidsstatus toegekend.
Deze status kan één van de volgende waarden aannemen:
• PENDING: de aanwezigheidsregistratie werd aangemaakt, maar nog niet verwerkt. De lijst
met opmerkingen is momenteel leeg, maar kan nog wijzigen na verdere controles.
• VALIDATED: de aanwezigheidsregistratie werd verwerkt zonder dat opmerkingen werden
gegenereerd. De lijst met opmerkingen blijft leeg en er zullen geen bijkomende
opmerkingen meer worden berekend.
• FAILED: betekent dat de registratie werd verwerkt maar dat één of meerdere opmerkingen
werden vastgesteld tijdens de controles. Een status FAILED betekent niet dat de
aanwezigheidsregistratie werd geweigerd. De registratie blijft geldig en kan geraadpleegd
worden.
Wat betekent de geldigheid ("validity") "failed" precies?
De status "failed" geeft aan dat de aanwezigheidsregistratie met succes werd opgeslagen door de RSZ.
Tijdens de daaropvolgende controles werden echter één of meerdere opmerkingen gegenereerd. Deze
opmerkingen zijn beschikbaar in de eigenschap "remarks". De aanwezigheidsregistratie blijft opgeslagen
en raadpleegbaar, ook wanneer de status "failed" is.
• Het kan een probleem zijn met de Dimona-aangifte. In dit geval moet het probleem worden
opgelost in de 'Dimona'-applicatie. Wanneer dit probleem is opgelost in Dimona, zal dit worden
weergegeven in Check in and out at work (zie het volgende punt "Batch").
```

### rsz-checkinatwork-rest-user-guide-1-4 p-dbd65c389457370263d6b869 (cited by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
Versie 1.4 11
• Het kan een probleem zijn met de aangifte in Catena. Dit moet in Catena opgelost worden.
Bijvoorbeeld, de opmerking "12. De onderneming heeft geen contract in Catena". Als u een
aangevende ondernemer bent, betekent dit dat een werker van een onderneming die niet is
aangegeven in Catena, voor uw aangifte heeft gewerkt. In dit geval moet de aangifte in Catena zo
snel mogelijk aangepast worden.
• Het kan ook een probleem zijn met het gebruik van Check in and out at work door uw werkers.
Bijvoorbeeld, de opmerking "21. Ontbrekende registratie OUT" betekent dat twee opeenvolgende
‘IN’-registraties voor deze werker werden ontvangen.
De opmerkingen
Dit zijn de verschillende mogelijke opmerkingen. Raadpleeg titel 3 van het document met procedures bij
technisch defect, nalatigheid of vergissing om te weten te komen welke actie u moet ondernemen.
Code van de opmerking Benaming
CAW_1 Er bestaat geen relatie tussen de werknemer en de
onderneming
CAW_2 De relatie tussen de werker en de onderneming is niet
meer actief
CAW_3 De onderneming is geen werkgever of zelfstandige
CAW_4 De onderneming bestaat niet
CAW_5 De geregistreerde persoon is geen houder van een
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8570e9f1a7a71062027cf3ef (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620)

```text
wettelijke functie voor deze onderneming
CAW_6 Er bestaat geen Limosa voor deze identificatie
CAW_7 Limosa bestaat maar is niet actief
CAW_8 Geen Limosa voor dit INSZ-BIS
CAW_9 Geen actieve Limosa voor dit INSZ-BIS
CAW_10 De aangifte in Catena bestaat niet voor deze
identificatie
CAW_11 De aangifte in Catena bestaat maar is niet actief
CAW_12 De onderneming heeft geen contract in Catena
CAW_14 Een gelijkaardige registratie bestaat al
CAW_15 INSZ is onbekend
Versie 1.4 12
Code van de opmerking Benaming
CAW_16 De werkgever is inactief in het repertorium
CAW_17 Contract is inactief in Catena
CIAO_21 Twee of meer IN's na elkaar
CIAO_22 Twee of meer OUT's na elkaar
CIAO_24 OUT zonder dat er in de 24 uur voordien een IN was
CIAO_25 Geen GPS-coördinaten
CIAO_32 Termijn voor ontvangst van de registratie
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (context by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-bbdad786-9d3f-4e4e-b679-fee9ea750620, lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### rsz-checkinatwork-who-registers p-ece70ab99569aedae306df63 (cited by lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Interimwerknemers
Voor de melding van werken 30bis is het uitzendbureau onderaannemer van de onderneming die van de interimwerknemers gebruik maakt.
De onderneming die van de interimwerknemer gebruik maakt, moet zijn aanwezigheid aangeven. De band tussen de werknemer zelf, het uitzendbureau en de onderneming die van de interimwerknemer gebruikt maakt, wordt vastgesteld op basis van de Dimonagegevens van de werknemer.
```

### rsz-checkinatwork-who-registers p-04c412ac08a22063bc698f3a (context by lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Buitenlandse werknemers en zelfstandigen
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (context by lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 9. In dezelfde afdeling 4, wordt een artikel 31quater ingevoegd, luidende :
"Art. 31quater. § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.
Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de maatregelen bedoeld in deze paragraaf nader bepalen."
```

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (cited by lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (context by lk-cefdacd6-6e37-44fb-8454-a836e427b6ef)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### royal-decree-2014-02-11 p-71cb68001458447a03c3279a (context by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 3. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het kan ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens. Het betreft :
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de Kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door voornoemde Rijksdienst om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem
```

### royal-decree-2014-02-11 p-83d021b5b8f853768ab857b0 (cited by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 4. De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### royal-decree-2014-02-11 p-b17d1eb01de7807d48c45c01 (context by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 5. Bij ontvangst van de in de artikelen 7 en 8 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt voornoemde Rijksdienst een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, of naar de andere registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-3f238f838f8bc4529a23abea (context by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen, gewijzigd bij het koninklijk besluit van 22 november 2022, worden de woorden "de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden" vervangen door de woorden "passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG".
```

### hrpbw-advice-281-check-out-construction p-b3433341fcc687975bc0415e (context by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
FEDERALE OVERHEIDSDIENST
WERKGELEGENHEID, ARBEID EN
SOCIAAL OVERLEG
------
Hoge Raad voor Preventie en Bescherming
op het werk
------
Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk
besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4
augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel
13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op
tijdelijke of mobiele bouwplaatsen (D299).
I. VOORSTEL EN MOTIVERING
Bij brief van 1 april 2026 hebben de Minister van Consumentenbescherming, Sociale Fraude-bestrijding,
Personen met een handicap en Gelijke Kansen en de Minister van Werk, het ontwerp van koninklijk besluit
(OKB) tot wijziging van het koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste
lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus
1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van
27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele
```

### hrpbw-advice-281-check-out-construction p-3b680f377d402f932ce39af3 (cited by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
bouwplaatsen overgemaakt met de vraag hierover een advies te geven.
Toelichting betreffende het ontwerp van koninklijk besluit (hieronder OKB)
Dit OKB houdt rechtstreeks verband met Titel 6 “Strijd tegen sociale fraude”, Hoofdstuk 1 “Wijzigingen
betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen”, van de programmawet van 30 mei
2026 (B.S. van 1 juni 2026), meer bepaald de wijziging van de wet van 4 augustus 1996 betreffende het welzijn
van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot
invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Het OKB brengt terminologische wijzigingen aan in het KB van 11 februari 20141, teneinde het aan te passen
aan de wijzigingen die werden ingevoerd door de programmawet.
Verder geeft het OKB uitvoering aan het federaal regeerakkoord 2025–2029 (p. 27), dat voorziet in de invoering
van een verplichte registratie bij het verlaten van de werf, naar het voorbeeld van hetgeen reeds werd beslist voor
de schoonmaak- en verhuissector, met als doel sociale dumping te bestrijden en de veiligheid op de werven te
verhogen.
Naast de invoering van de “OUT”-registratie werd ook het basisprincipe gewijzigd. Voortaan is het niet langer
mogelijk dat de registratie vooraf door de werkgever gebeurt. De uitgebreide registratie moet voortaan in real
time worden uitgevoerd door de betrokken persoon zelf, op de arbeidsplaats, bij het begin en het einde van de
activiteit.
1 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en
31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### hrpbw-advice-281-check-out-construction p-14d60db53a48869ba5d70323 (context by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele
bouwplaatsen
-2-
De nieuwe maatregel past in het kader van de optimalisering van de strijd tegen sociale fraude en oneerlijke
concurrentie, en beoogt tevens de veiligheid op de arbeidsplaats te verbeteren.
De Nationale Arbeidsraad (NAR) heeft over het voorontwerp van wet en dit OKB reeds zijn advies verstrekt op
21 oktober 2025 (zie advies nr. 2.465).
Gelet op de hoogdringendheid, gemotiveerd door:
- het feit dat de maatregel intrinsiek verbonden is met de programmawet;
- het feit dat de juridische modaliteiten van de maatregel zo spoedig mogelijk duidelijk moeten worden
vastgesteld, zodat, met het oog op de rechtszekerheid, de betrokken werknemers kennis kunnen nemen van
de maatregel en deze zo snel mogelijk kunnen toepassen,
wordt het advies gevraagd binnen een termijn van 2 maanden.
Behandeling van het ontwerp van koninklijk besluit binnen de Hoge Raad en zijn organen
Het ontwerp van koninklijk besluit (OKB) werd op 19 mei 2026 aan het uitvoerend bureau voorgelegd (PPT/PBW
– D299 – BE1951).
De leden van het uitvoerend bureau hebben tijdens de vergadering van het uitvoerend bureau van 19 mei 2026
besloten om, gelet op de hoogdringendheid, hun eventuele bemerkingen en aanvullingen op het voorontwerp van
advies op elektronische wijze te bezorgen aan het secretariaat van de Hoge Raad tegen uiterlijk 27 mei 2026 en
vervolgens het ontwerp van koninklijk besluit ter advies voor te leggen aan de plenaire vergadering van de Hoge
```

### nar-advice-2465-attendance-registration p-0cd5d89b427aa9ac3351b9ae (context by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
fende tijdelijke of mobiele bouwplaatsen van de wet van 4 augustus 1996 betreffende
het welzijn van de werknemers bij de uitvoering van hun werk (hierna: "wet van 4
augustus 1996") gewijd is aan het aanwezigheidsregistratiesysteem.
In concreto bepaalt artikel 31ter van de wet van 4 augustus 1996 dat de aanwezig-
heidsregistratie moet gebeuren hetzij op de bouwplaats door middel van een elektro-
nisch aanwezigheidsregistratiesysteem, hetzij door middel van een andere automa-
tische registratiewijze die met name een voorafgaande registratie mogelijk maakt.
Advies nr. 2.465 2
De Raad stelt vast dat het systeem voor aanwezigheidsregistratie op tijdelijke of mo-
biele bouwplaatsen (check-IN), dat sinds 2014 van toepassing is, verloopt via een
onlinedienst met de naam "Checkinatwork".
Hij wijst er hierbij op dat de geplande hervorming tot doel heeft dat systeem uit te
breiden tot de verplichte registratie bij het verlaten van de bouwplaats (check-OUT)
en stelt vast dat het voorontwerp van wet de artikelen 31ter tot 31septies van de wet
van 4 augustus 1996 aanpast om een verplichte registratie bij het verlaten van een
tijdelijke of mobiele bouwplaats in het aanwezigheidsregistratiesysteem op te nemen.
De Raad stelt in dit verband vast dat artikel x van het voorontwerp van wet artikel
31ter, § 2, van de wet van 4 augustus 1996, dat betrekking heeft op de gegevens die
in het registratiesysteem moeten worden opgenomen, aanpast. Hij merkt op dat arti-
kel 31ter, § 2, eerste lid, 6°, dat betrekking heeft op het tijdstip van de registratie,
```

### news-construction-check-out-2026-02-14 p-86fb15875223b8fe6e2ff18a (cited by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Verplichting inzake elektronische registratie bij het verlaten van een bouwplaats
14 februari 2026. Hoort bij Ministerraad van 13 februari 2026
De ministerraad keurt een ontwerp van koninklijk besluit goed dat de elektronische registratie van werknemers bij het verlaten van een tijdelijke of mobiele bouwplaats verplicht.
Naar analogie met de aanwezigheidsregistratie voor onderhouds- en reinigingsactiviteiten en voor verhuisactiviteiten voert het voorontwerp van programmawet een verplichte OUT-registratie voor bouwwerkzaamheden in onroerende staat in.
Naast de reeds bestaande registratie bij aankomst op de bouwplaats wordt nu ook een registratie bij vertrek verplicht. De registratie moet onmiddellijk en ter plaatse gebeuren. Op die manier kan op elk ogenblik de reële aanwezigheid van de betrokken personen geverifieerd worden.
Het ontwerp van koninklijk besluit wordt ter advies voorgelegd aan de Gegevensbeschermingsautoriteit, de Hoge Raad voor Preventie en Bescherming op het werk, en de Raad van State.
Ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen
Gepubliceerd door FOD Kanselarij van de Eerste Minister - algemene directie Externe Communicatie
```

### chamber-doc-56-1378-001-programme-act-bill p-0eec6baacefd0a3f7f8bf0aa (context by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 118 Art. 118
Dit artikel verduidelijkt het principe dat de gegevens Cet article clarifie le principe selon lequel les données
van de aanwezigheidsregistratie onmiddellijk moeten de présence doivent être immédiatement transmises à
worden doorgestuurd naar de gegevensbank. De (on- la base de données. Le (sous) entrepreneur prend les
der)aannemer dient de nodige maatregelen te nemen mesures nécessaires à ce que chaque personne puisse
opdat elke persoon die in zijn opdracht de arbeidsplaats s’enregistrer avant de pénétrer ou de quitter, pour son
betreedt en verlaat zich kan registreren. compte, sur le chantier temporaire ou mobile.
```

### chamber-doc-56-1378-001-programme-act-bill p-cc1ac5656cb7c8a297212a25 (cited by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
Art. 119 Art. 119
Overeenkomstig artikel 31sexies Welzijnswet moet elke Conformément à l’article 31sexies de la loi sur le
natuurlijke persoon die zich aanbiedt op een tijdelijke of bien-être des travailleurs, toute personne physique qui
mobiele bouwplaats onmiddellijk zijn aanwezigheid op se présente sur un chantier temporaire ou mobile doit
de bouwplaats registreren. Deze bepaling wordt aange- immédiatement enregistrer sa présence sur le chantier.
past vanwege de uitbreiding tot de verplichte registratie Cette disposition est modifiée en raison de l’extension
bij het verlaten van de bouwplaats (check-OUT) en het de l’enregistrement obligatoire au départ du chantier
afschaffen van de anticipatieve registratiemogelijkheid. (check-OUT) et de la suppression de la possibilité
Voortaan moeten betrokkenen hun aanwezigheid op de d’enregistrement anticipé. Désormais, les personnes
bouwplaats bij elke aankomst en bij elk vertrek in real concernées doivent enregistrer leur présence sur le
time registreren. Om die manier kan op elk ogenblik de chantier en temps réel à chaque arrivée et à chaque
reële aanwezigheid van de betrokken personen geverifi- départ. De cette manière, la présence réelle des per-
eerd worden. Hiertoe wordt in paragraaf 1 gepreciseerd sonnes concernées peut être vérifiée à tout moment. À
dat de registratie bij elke aankomst en vertrek dient te cette fin, le paragraphe 1er précise que l’enregistrement
gebeuren. Verder wordt de mogelijkheid tot registratie doit se faire à chaque arrivée et à chaque départ. En
vanop een andere plaats dan de werf, voorzien bij outre, la possibilité d’enregistrement à un autre endroit
paragraaf 3, opgeheven. De werkgever moet ervoor que le chantier, prévu au paragraphe 3, est supprimée.
zorgen dat zijn werknemer zich kan registreren. De L’employeur doit veiller à ce que son travailleur puisse
werknemer zelf is verantwoordelijk voor de registratie s’enregistrer. Le travailleur est lui-même responsable
van zijn aanwezigheid op de arbeidsplaats met behulp de l’enregistrement de sa présence sur le lieu de travail
```

### chamber-doc-56-1378-001-programme-act-bill p-976cc57040869f2d6e6edf55 (context by lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5)

```text
van de door de werkgever verstrekte middelen zoals een à l’aide des moyens fournis par l’employeur, tels qu’un
QR-code of een andere methode. Als de werkgever aan code QR ou une autre méthode. Si l’employeur a rempli
zijn verplichtingen heeft voldaan, is hij niet verantwoor- ses obligations, il n’est pas responsable des oublis, des
delijk voor vergetelheden, fouten, of weigering van de erreurs ou du refus de l’employé de s’enregistrer. Il n’est
werknemer om zich te registreren. Het is niet voorzien pas prévu que l’employeur doive fournir un smartphone
dat de werkgever zijn werknemers een smartphone moet à ses travailleurs afin de garantir les enregistrements
verstrekken om te zorgen voor de nodige registraties. nécessaires.
```

### social-penal-code-2010 p-66c5e3de4728d1292c11773a (context by lk-eef77083-67f5-4bd6-a30c-02420b87074c)

```text
Art. 131/1.
<Opgeheven bij W 2016-02-29/09, art. 25, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-621a99075fc591780ef6e9cc (cited by lk-eef77083-67f5-4bd6-a30c-02420b87074c)

```text
Art. 132.[1 Tijdelijke of mobiele bouwplaatsen - de verwezenlijking van het bouwwerk
Met een sanctie van niveau 3 wordt bestraft :
1° de opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de
uitvoering, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 15, 20, 21 en 23
van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en
de uitvoeringsbesluiten ervan;
2° de opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de
uitvoering, zijn aangestelde of zijn lasthebber, die geen of onvoldoende toezicht heeft uitgeoefend betreffende de
verplichtingen die de coördinatoren inzake veiligheid en gezondheid tijdens de verwezenlijking van een bouwwerk
Pagina 73 van 130 Copyright Belgisch S taatsblad 10-09-2026
dienen te respecteren;
3° de aannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de artikelen 15, 20,
tweede lid, 23 en 24 van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
4° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31 van voormelde
wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
5° de bouwdirectie belast met de uitvoering, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd
op de artikelen 25, 28, eerste lid, en 29 van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten
ervan;
6° de aannemer, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 26, 28,
eerste lid, en 29 van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
```

### social-penal-code-2010 p-b1d77c0e52bdc7abce03cc72 (cited by lk-eef77083-67f5-4bd6-a30c-02420b87074c)

```text
7° de onderaannemer, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 27,
28, eerste lid, en 29 van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
8° de zelfstandige die inbreuk heeft gepleegd op artikel 28, tweede lid, van voormelde wet van 4 augustus
1996 en de uitvoeringsbesluiten ervan;
9° de bouwdirectie belast met de uitvoering, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd
op de artikelen 31ter, 31quater, § 1, eerste lid en § 2, en 31sexies, § 2, tweede en derde lid en § 3, van
voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
10° de aannemer en onderaannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de
artikelen 31ter, 31quater, § 1, tweede tot vierde lid en § 2, 31quinquies en 31sexies, § 2, tweede en derde lid en §
3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
11° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31sexies, § 2,
eerste en derde lid, en § 3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
12° de persoon die belast is met het uitvoeren van de opdrachten van coördinator inzake veiligheid en
gezondheid tijdens de verwezenlijking van het bouwwerk, voorzien door de voormelde wet van 4 augustus 1996
en de uitvoeringsbesluiten ervan, en die de opdrachten van coördinator niet overeenkomstig de voorwaarden en
de nadere regels bepaald door de voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan uitvoert
of ze niet uitvoert, ongeacht of hij een natuurlijke persoon of een rechtspersoon, een werkgever, een
zelfstandige, een aangestelde of een lasthebber is.
Voor de inbreuken bedoeld in het eerste lid, 9°, 10° en 11°, wordt de geldboete vermenigvuldigd met het aantal
bij de inbreuk betrokken personen.
```

### social-penal-code-2010 p-1c642a0746a68a49f06dbb14 (cited by lk-eef77083-67f5-4bd6-a30c-02420b87074c)

```text
De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een
arbeidsongeval tot gevolg hebben gehad voor een werknemer.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1
----------
(1)<W 2016-02-29/09, art. 23, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-003709fc1eb89b6a2cc393ee (context by lk-eef77083-67f5-4bd6-a30c-02420b87074c)

```text
Art. 132/1. [1 Registratieplicht op tijdelijke of mobiele bouwplaatsen
Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van
voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats en zijn aanwezigheid niet
onmiddellijk en dagelijks registreert op de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 24, 017; Inwerkingtreding : 01-05-2016>
```

