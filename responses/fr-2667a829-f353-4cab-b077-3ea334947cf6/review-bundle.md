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
  "detail": "run by the remote factory executor at a793636114844332493f03b56c61d7b623d9febc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at a793636114844332493f03b56c61d7b623d9febc"
 }
]
```

## lk-006692ec-32f2-4485-8574-e64532307ea4

- inputSha256: `a3c059df8e0432e96c034855ae074dc145bde874155b48bebe08893918ba988f`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (context), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (cited), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (context), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (context), rsz-ciao-who/p-487602b358727ca124d4c4dc (cited), rsz-ciao-who/p-1a5c618601d342f94901b74c (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-27f47c25ea1f28fe65969d35 (context), rsz-checkinatwork-rest-user-guide-1-4/p-fe5cfbc7a705de0acfefcb73 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8a6aff4bdc33da07b55825d1 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-149c2db62b2dcc9bdbad8088 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-82ecc5194e6d4e8682a57b67 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-49fb52ccdb1b96151cf17087 (context), rsz-checkinatwork-rest-user-guide-1-4/p-963066add3c6fc45e4516cf0 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-a6fa78d031cc1e93c81e98a8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-72d2900149a602f020d34ae8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-employer-management-guide/p-57d2e169f9a9f57df615304c (context), rsz-checkinatwork-employer-management-guide/p-06c0791c2bea35da128390bb (cited), rsz-checkinatwork-employer-management-guide/p-2b458b21a664c2ec736d8024 (context), rsz-checkinatwork-employer-management-guide/p-61d8dc52a7a42d62326094d6 (context), rsz-checkinatwork-employer-management-guide/p-7a6651e43bf44eb723ac8a33 (cited), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-006692ec-32f2-4485-8574-e64532307ea4","kind":"definition","title":"Royal decree of 11 February 2014, art. 7, 4°, second sentence: the time of a presence registration is the timestamp RSZ places on receipt (since 1 April 2014, unchanged from 1 January 2027)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie."},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden."},{"id":"e3","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e4","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e9","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse."},{"id":"e10","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e11","sourceId":"rsz-ciao-who","passageId":"p-487602b358727ca124d4c4dc","quote":"Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren."},{"id":"e12","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"De datum waarop de IN of OUT heeft"},{"id":"e13","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8a6aff4bdc33da07b55825d1","quote":"\"registrationDate\": \"2019-08-28T14:15:22Z\","},{"id":"e14","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-149c2db62b2dcc9bdbad8088","quote":"\"registrationDate\": \"2019-08-28T15:15:22+02:00\","},{"id":"e15","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-963066add3c6fc45e4516cf0","quote":"De status van de aanwezigheid. Dit object heeft 2 eigenschappen:"},{"id":"e16","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-82ecc5194e6d4e8682a57b67","quote":"\"date\": \"2024-02-27T07:00:33.460412229+01:00\""},{"id":"e17","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e18","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-06c0791c2bea35da128390bb","quote":"Registratie-uur: tijdstip waarop de registratie werd gedaan in CIaO"},{"id":"e19","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e20","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e21","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de\nschoonmaaksector."},{"id":"e22","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:"},{"id":"e23","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"\"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.\"."},{"id":"e24","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014."}],"actor":{"text":"RSZ, timestamping registrations.","evidenceIds":["e1"]},"action":{"text":"The registration time equals the timestamp RSZ places on receipt of a formally valid presence registration; other required data are derived by comparison with authentic sources.","evidenceIds":["e1","e2"]},"timing":[{"text":"The royal decree of 16 September 2026 does not amend this sentence, so it continues after 31 December 2026; from 1 January 2027 it only repeals the last sentence of art. 7, 4° (arts. 3 and 8; see lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce). Art. 8, 6°, as replaced from the same date (art. 4), likewise makes the time of registration the time at which the sent data are recorded in the database, for which RSZ places a timestamp on receipt.","evidenceIds":["e1","e3","e4","e5","e6","e22","e23"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law) names Check in and out at work as RSZ's online service for the IN and OUT registrations and announces their start on 1 April 2027; it does not say how arrival or departure times are timestamped.","evidenceIds":["e7","e8"]},{"text":"RSZ guidance for Check in and out at work (employer page, leaflet and 'who' page, INSTRUCTION, not law): the person registers immediately and on site ('in real time'); an employer asks RSZ for changes to its own staff's registrations within 30 days of the registration date, with supporting evidence. The guidance does not say which time RSZ records for an arrival or a departure.","evidenceIds":["e9","e10","e11"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4) and CIaO Management guide (technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; the CIaO Management guide itself still describes it as the service for the cleaning sector; INSTRUCTION, not law): the sender supplies registrationDate, the date and time the IN or OUT took place (ISO 8601 with time zone); in the guide's example the request has registrationDate 2019-08-28T14:15:22Z and the answer 2019-08-28T15:15:22+02:00, which is one hour later on the clock but, read with its offset, one hour earlier (13:15:22Z), so the example is not consistent and does not show whether RSZ returns the sender's time unchanged; the answer also has a separate status object carrying its own date; registrations more than 10 minutes late are not accepted; the management application shows the 'registration hour' as the time the registration was made in CIaO.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]}],"limitations":["The archived Justel consolidation of royal-decree-2014-02-11 is updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. In the decree RSZ's receipt timestamp is the time of the registration (arts. 7, 4° and 8, 6°), without a separate rule for arrivals and departures; no guidance read says which time RSZ treats as official for them in Check in and out at work, so that stays open.","Flie must not present a device-side or queued time as the official registration time. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 124, b), replaces art. 31ter, § 2, first paragraph, 6°: the data now include 'het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek'. The Act names the time of registration of each arrival and departure but not who sets it; it does not contradict the decree's RSZ receipt timestamp.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 describes registrationDate as the date on which the IN or OUT took place, supplied by the sender, and its example answer returns a registrationDate (not the same instant as in the example request, see the fourth timing entry) plus a status date. Possible conflict between law and guidance, not resolved: arts. 7, 4° and 8, 6° (legislation) make the time recorded in the database with RSZ's receipt timestamp the registration time, while the webservice (guidance) records the time of the IN or OUT as sent, up to 10 minutes earlier. Which time an inspector treats as official is not stated. Committee report 024 says nothing on the timestamp.","In the REST user guide the example request has 2019-08-28T14:15:22Z and the example answer 2019-08-28T15:15:22+02:00, which are different instants, not the same moment in another time-zone notation. The conflict between art. 7, 4° (RSZ's receipt timestamp) and the guide (time supplied by the sender, at most 10 minutes earlier) is row 53 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and is not resolved.","Cleaning activities have their own registration rules since 2024 (exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531; data lk-a5c735e6-512e-4d89-8d46-95ee073a3342); this decree does not apply to them.","Split on 25 December 2026 from lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc; this record states only the time of registration (art. 7, 4°, second sentence, and the derivation of other data).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e24"],"note":"Art. 18 of the royal decree. The archived consolidation shows no amendment of art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"The amending decree of 16 September 2026 leaves this sentence in place."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc","evidenceIds":["e1"],"note":"Successor for the time of registration (art. 7, 4°, second sentence, and the derivation of other data)."}]}
```

## lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c

- inputSha256: `3290a3f4ef0c8c72b58db5da70cf227e7048b73e4579e9713900be9d3fe47f1e`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (context), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (cited), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-7d46518d74d570e5539cca33 (context), rsz-checkinatwork-rest-user-guide-1-4/p-c8d11dd9ba88f9340595c091 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eddac79f3e0d35030fcc88b6 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-dbd65c389457370263d6b869 (context), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), rsz-checkinatwork-rest-user-guide-1-4/p-8570e9f1a7a71062027cf3ef (cited), rsz-checkinatwork-rest-user-guide-1-4/p-10ac2734eda6b523211c7270 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-checkinatwork-procedures-v5/p-9261597446c6e84e22dc01ae (cited), rsz-checkinatwork-procedures-v5/p-b76043a35b1691c05c290d6d (cited), rsz-checkinatwork-procedures-v5/p-247a43fafc1c1c262ba9acf9 (cited), rsz-checkinatwork-procedures-v5/p-7844157eba2b4cd8fa7607ba (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (context), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c","kind":"deadline","title":"Royal decree 11 February 2014 art. 11, 1° to 4°, 6° and 7°: guarantees for registering presence by another automatic method, with registration at the latest when the person enters the workplace (not for cleaning activities)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze behelzen identieke gegevens als die beschreven in de artikelen 7 en 8;"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden gelinkt aan de identiteit van een geauthentificeerde verzender."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e9","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"(/presenceRegistrations/registerInBulk)"},{"id":"e10","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde"},{"id":"e11","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat"},{"id":"e12","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eddac79f3e0d35030fcc88b6","quote":"Na registratie krijgt elke aanwezigheidsregistratie onmiddellijk een geldigheidsstatus toegekend."},{"id":"e13","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eddac79f3e0d35030fcc88b6","quote":"aanwezigheidsregistratie werd geweigerd. De registratie blijft geldig en kan geraadpleegd"},{"id":"e14","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e15","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e16","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8570e9f1a7a71062027cf3ef","quote":"CIAO_32 Termijn voor ontvangst van de registratie"},{"id":"e17","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e18","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e19","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"Onderstaande procedures geven weer wat ondernemingen moeten doen bij de volgende situaties:"},{"id":"e20","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen"},{"id":"e21","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren."},{"id":"e22","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd"},{"id":"e23","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)"},{"id":"e24","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet"},{"id":"e25","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft"},{"id":"e26","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"beschikbaar. geen aanwezigheidsregistratie meer uit te\nvoeren voor de duur van de niet-\nbeschikbaarheid. Die moet wel verifieerbaar\nzijn."},{"id":"e27","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"Als het probleem niet veroorzaakt wordt door u of\ndoor middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur"},{"id":"e28","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"De medewerker is de smartphone vergeten of In dat geval kan er geen\nde batterij is leeg. aanwezigheidsregistratie gebeuren. De\nbetrokken persoon riskeert een sanctie bij een\nmogelijke controle."},{"id":"e29","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e30","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e31","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e32","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e33","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e34","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e35","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"3° ze worden uitgevoerd op het ogenblik dat:\n- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;\n- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.\nZe dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e36","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e37","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt."},{"id":"e38","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5"},{"id":"e39","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"opgeheven."},{"id":"e40","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e41","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e42","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De registratie moet dagelijks gebeuren"},{"id":"e43","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"de persoon die de werken uitvoert aan het werk gaat."},{"id":"e44","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e45","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De registratie kan niet op voorhand gebeuren."},{"id":"e46","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats."},{"id":"e47","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"Registrations made through another automatic registration method.","evidenceIds":["e1"]},"action":{"text":"Must use secured applications requiring prior identification, contain the same data as arts. 7 and 8, be positively acknowledged, be recorded immediately in the database, undergo the same form and consistency checks and be linked to an authenticated sender. Cleaning activities have their own rules (see the exceptions).","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act: on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2).","evidenceIds":["e8"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): a registration sent to registerInBulk is answered per item with either the created registration (with its unique id) or an error list explaining why it was not created; consistency remarks are computed asynchronously and a FAILED validity does not mean the registration was refused, it stays valid and can be consulted; only real-time registrations are accepted, not those more than 10 minutes late, while remark CIAO_32 flags a registration received after the time limit.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17","e18"]}],"exceptions":[{"text":"RSZ procedures v5.0 for technical failure, negligence or mistake (for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law, undated): if a supplier's system fails, try another channel; if no channel works and the problem is not caused by the employer or by means the employer provides but by the infrastructure (power or internet failure), workers are exempt from registering at that moment, the reason may be verified, and they register at the next registration moment once the failure is fixed; if the Check in and out at work service itself is unavailable, no registration is needed for as long as that lasts, provided the unavailability is verifiable; a forgotten registration cannot be put right, and a forgotten smartphone or an empty battery is no exemption: the person risks a sanction on inspection.","evidenceIds":["e19","e20","e21","e22","e23","e24","e17","e18","e25","e26","e27","e28"]},{"text":"Cleaning: since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, whatever the joint committee of the undertaking that carries them out, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own guarantees for another automatic registration method (art. 2). One registration on entry, or an earlier one, is not enough: a worker or a person treated as one, including a self-employed person (art. 23, 1°) registers at the moment the activities and the rest breaks begin and end; an employer, contractor or subcontractor (art. 23, 2° and 3°) at the moment of arrival at and departure from the workplace. A positive acknowledgement of receipt is required each time. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e29","e30","e31","e32","e33","e34","e35","e36"]}],"timing":[{"text":"At the latest on the day of presence and at the latest when the person enters the workplace; other moments apply to cleaning activities (see the exceptions).","evidenceIds":["e37"]},{"text":"Not changed on 1 January 2027: the royal decree of 16 September 2026 (arts. 7 and 8) repeals only point 5° of art. 11. The latest moment in point 3° stays.","evidenceIds":["e38","e39","e40","e41"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): registration in Checkinatwork must be made daily, before the person who carries out the works starts work; the notice of 30 July 2026 puts the start of the IN and OUT obligation on 1 April 2027.","evidenceIds":["e42","e43","e44"]},{"text":"Guidance (INSTRUCTION, not law): RSZ's Check in and out at work employer page says that, for the IN and OUT regime, registration cannot be made in advance; FOD WASO's Beswic article reads the Programme Act as requiring registration in real time by the person concerned at the workplace.","evidenceIds":["e45","e46"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-179d1210-1833-41c0-93fc-18dbdd395a41, which joined rules with different periods. This record holds points 1° to 4°, 6° and 7°, which do not change on 1 January 2027. The original keeps its text and history.","Text: the archived Justel consolidation of royal-decree-2014-02-11, updated to 19 December 2022. The royal decree of 16 September 2026 repeals only point 5° of art. 11, from 1 January 2027; point 5° is in lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8.","The scope amount of EUR 500,000 applies since 1 March 2016; before that it was EUR 800,000 (see lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426).","Point 3° still says registration happens \"at the latest\" on the day and at entry, while arts. 4 and 9 from 1 January 2027 provide only immediate registration and art. 10 is repealed; how far ahead a registration may still be made is not settled by the text and stays open. RSZ's Checkinatwork portal (guidance) says only that registration must be made daily, before work starts; RSZ's Check in and out at work employer page and FOD WASO's Beswic article (guidance, rsz-ciao-employer-page, beswic-check-out-at-work-2026-10-09) say registration cannot be made in advance and must be made in real time, but they are not law and do not amend 3°. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Supports Flie's stance of no silent backdating or offline statutory replay after entry. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 requires the data to be registered and sent 'onmiddellijk' to the database and each contractor to let every person register before entering or leaving the site; art. 127 requires registration at each arrival and departure. This is consistent with the claims; the Act does not say how far ahead a registration may be made, so the open point on point 3° stays open.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 and procedures v5.0 (guidance, not law) were added: acknowledgement per registration, asynchronous checks, real-time acceptance (no more than 10 minutes late) and what to do on failure. They do not amend 3° ('at the latest'). The guide's '10 minutes not accepted' and remark CIAO_32 (received after the limit) do not fully agree. Committee report 024 says nothing on art. 11.","Open points: the conflict between the royal decree of 16 September 2026 (1 January 2027) and the guidance (1 April 2027) and the open point on 3° stay unresolved.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e47"],"note":"Entry into force that Justel shows for the royal decree of 11 February 2014. The scope amount of EUR 500,000 applies since 1 March 2016; before that it was EUR 800,000 (see lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date. The royal decree of 16 September 2026 repeals only point 5° from 1 January 2027; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-179d1210-1833-41c0-93fc-18dbdd395a41","evidenceIds":["e2"],"note":"This record holds points 1° to 4°, 6° and 7°, which do not change on 1 January 2027."}]}
```

## lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc

- inputSha256: `d4dca1ac4a96c4a3f39b9257b5bb334a9b557a357efb6fefb13f7e429e8127bd`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), royal-decree-2014-02-11/p-83d021b5b8f853768ab857b0 (cited), royal-decree-2014-02-11/p-b17d1eb01de7807d48c45c01 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc","kind":"obligation","title":"Until 31 December 2026: royal decree 11 February 2014 art. 4, first paragraph: the presence-registration database makes possible both immediate registration at the workplace and advance (anticipatory) registration","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"worden de woorden \"tegelijk\" en de woorden \"wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"van voornoemde wet van 4 augustus 1996\", opgeheven."},{"id":"e12","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e13","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e14","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e15","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e16","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e17","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"The presence-registration database.","evidenceIds":["e1"]},"action":{"text":"Until 31 December 2026: makes possible both an immediate registration, when it takes place at the workplace, and an anticipatory registration, when it is made under art. 31ter, § 1, first paragraph, 2°, of the Welfare Act of 4 August 1996.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act, which this decree implements: temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount; see lk-35dba91e-200a-4627-ae4d-00bff61477f4). On a site below that amount this requirement does not apply.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this section.","evidenceIds":["e5","e6","e7","e8","e9"]}],"timing":[{"text":"Ends in law on 31 December 2026: from 1 January 2027 the words on advance registration are repealed (royal decree of 16 September 2026, arts. 2 and 8).","evidenceIds":["e10","e11","e12","e13"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): the notice of 30 July 2026 says the IN and OUT obligation only takes effect on 1 April 2027 and that from then works in immovable property can no longer be registered in Check in at work. SECONDARY commentary (Liantis, 11 September 2026, not law): the current system applies until 31 March 2027.","evidenceIds":["e14","e15","e16"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-cea528cd-24b3-4235-8518-a8dad3138083, which joined rules with different periods. This record holds the first paragraph as worded until 31 December 2026. The original keeps its text and history.","Text: the archived Justel consolidation of royal-decree-2014-02-11, updated to 19 December 2022. The wording from 1 January 2027 is in lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5; the rule on sending and acknowledgement is in lk-5654916b-47ca-41cb-8f46-96cd08ec55fa; the conditions for advance registration (art. 10, also until 31 December 2026) are in lk-3a60caae-c47c-45de-9958-a4f762dd081d.","The scope amount of EUR 500,000 applies since 1 March 2016; before that it was EUR 800,000 (see lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426).","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. The portal's and the DmfA instructions' (2026/4, rsz-dmfa-check-in-at-work, guidance) description of daily registration before work describes the current Check in at work service; neither says whether that service still accepts registrations other than immediate ones between 1 January and 1 April 2027. Liantis (SECONDARY) says the current system applies until 31 March 2027, which is commentary, not a transitional rule against art. 8 of the royal decree of 16 September 2026.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e17"],"note":"Entry into force that Justel shows for the royal decree of 11 February 2014. The scope amount of EUR 500,000 applies since 1 March 2016; before that it was EUR 800,000 (see lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10","e11","e12","e13"],"note":"Exclusive: the last day in law is 31 December 2026. The royal decree of 16 September 2026, art. 2, repeals the words on advance registration and art. 8 puts it in force on 1 January 2027. RSZ guidance names 1 April 2027; that is not law."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cea528cd-24b3-4235-8518-a8dad3138083","evidenceIds":["e1"],"note":"This record holds the first paragraph as worded until 31 December 2026."}]}
```

## lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592

- inputSha256: `97435dfff03b81bf551e39bbf75f2576189b2682b1f2ef2ba0ccfa16b5f95b9f`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-5ae4797c472da929137286c8 (context), rsz-checkinatwork-who-registers/p-38872d2e908bcb3b8ed23e19 (cited), rsz-checkinatwork-who-registers/p-ece70ab99569aedae306df63 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592","kind":"obligation","title":"RSZ guidance (not law), for Checkinatwork as it works until 31 December 2026 (legal date, royal decree of 16 September 2026; RSZ guidance: until 31 March 2027): self-employed subcontractors on construction sites of EUR 500,000 or more must be registered under the employee rules and agree with their co-contractors who registers","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-38872d2e908bcb3b8ed23e19","quote":"Zelfstandigen die als onderaannemer bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of activiteiten in de vleessector uitvoeren, moeten worden geregistreerd. De regels die gelden voor werknemers gelden ook voor hen."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-38872d2e908bcb3b8ed23e19","quote":"Zij spreken met hun medecontractanten af wie de registratie doet."},{"id":"e3","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-38872d2e908bcb3b8ed23e19","quote":"zichzelf registreren, als dat zo afgesproken is met de opdrachtgever, of\nde registratie door hun opdrachtgever nakijken in de onlinedienst Checkinatwork."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e6","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e7","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."}],"actor":{"text":"Self-employed persons working as subcontractors in construction, excluding cleaning (RSZ guidance). For construction sites the Welfare Act, art. 31bis, § 1, 3°, covers self-employed persons acting as contractor or as subcontractor. The RSZ page also names self-employed persons in meat-sector activities; that registration is outside this record.","evidenceIds":["e1","e5","e8","e10"]},"action":{"text":"Until 31 December 2026 (legal date): must be registered; the rules for employees apply to them; they agree with their co-contractors who registers and either register themselves (if agreed with the principal) or check the principal's registration in the Checkinatwork online service.","evidenceIds":["e1","e2","e3","e6","e7","e8"]},"conditions":[{"text":"For construction work, only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (Welfare Act, art. 31bis, § 2). The RSZ page does not state the threshold.","evidenceIds":["e4"]}],"exceptions":[{"text":"Cleaning work is excluded.","evidenceIds":["e1"]}],"timing":[{"text":"Legislation (default): this rule describes the Checkinatwork service as it works under the registration rules that apply until 31 December 2026, and ends on that day. The royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act of 30 May 2026 (mandatory registration on temporary or mobile construction sites) in force on 1 January 2027; from that date each person registers at each arrival and departure (lk-47f4364c-db3f-4846-b262-8988321a843c), a self-employed person registers personally, immediately and on site (lk-967f1df8-7ac8-4563-b2f0-690eba381d53), and a self-employed person who uses subcontractors is bound by the employer rules (lk-4329f37d-1c9d-493b-8e5b-54a35a662124).","evidenceIds":["e6","e7","e8"]},{"text":"RSZ guidance (INSTRUCTION, not law): the IN and OUT registration obligation only takes effect on 1 April 2027, and from that date works in immovable property can no longer be registered in Check in at work; read that way the current service stays in use until 31 March 2027. Guidance does not amend art. 8 of the royal decree.","evidenceIds":["e9","e10"]}],"limitations":["Source of the claim is an archived RSZ Checkinatwork web page (INSTRUCTION), not law; verify against the Welfare at Work Act (art. 31bis ff.), its implementing royal decrees and their current versions and effective dates before applying. The binding texts of the current rules are stated in lk-6c92090c-6c28-48df-b379-c858c73b7630 (art. 31sexies) and lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c (arts. 31quater and 31quinquies).","Date conflict: this is conflict 1 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, covered by decision D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the default is the date of the instrument in force: the Check in and out at work rules apply from 1 January 2027 (royal decree of 16 September 2026, art. 8, putting chapter 1 of title 6 of the Programme Act of 30 May 2026 in force), so the current Checkinatwork rule ends on 31 December 2026. RSZ's 1 April 2027 is guidance only and does not amend art. 8; the company's administrator sets the date it applies, recorded as the company's own unvalidated value. The sources for both readings are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","The RSZ page names self-employed subcontractors only; the Welfare Act, art. 31bis, § 1, 3°, also covers a self-employed person acting as contractor. Whether RSZ applies this page to such a contractor was not checked. The page also covers self-employed persons in meat-sector activities, but this record is limited to construction work: chapter 1 of title 6 of the Programme Act of 30 May 2026 concerns temporary or mobile construction sites, and RSZ's portal says only that presence registration for works in immovable property can no longer be made in Check in at work; whether and when the meat-sector registration ends, and its rules and any threshold, were not checked.","No record should be read as letting a principal or employer register for a self-employed person after the current rule ends: under the Check in and out at work guidance each self-employed person registers personally, immediately and on site, and registration cannot be made in advance (lk-967f1df8-7ac8-4563-b2f0-690eba381d53).","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b34262d6-dd5d-434e-b92f-52bb2a26f8e6","evidenceIds":["e1","e2","e3"],"note":"Successor for the current Checkinatwork period, taken from the same RSZ passage as evidence e1 to e3 of the original."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The RSZ page is archived without a date, so the start of this guidance is not known. The registration rules it explains apply since 1 April 2014 (lk-6c92090c-6c28-48df-b379-c858c73b7630)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6","e7","e8"],"note":"Exclusive. Date in the law: art. 8 of the royal decree of 16 September 2026 brings the new registration rules into force on 1 January 2027. RSZ guidance says that the present service is used until 31 March 2027 (see timing); it does not amend the decree."},"verifiedOn":"2026-12-25"}}
```

## lk-10b367f4-7483-4d30-ab19-98c0d31f5004

- inputSha256: `0c5a44bade5611a5720472e3a64bc9fef2d7b2ac1addf6e0c473fcd5c1589f73`
- dependencyDigests: `{}`
- passages: withholding-exemption-amendment-royal-decree-2024-12-20/p-937f57b53049c12c6c380756 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-2a18768ecc7480fcd23b5f2e (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-b3345a16e9a0b9bd58730c9c (context), various-fiscal-provisions-act-2024-05-12/p-18ce0a54a1e4769fa28bdb6b (context), various-fiscal-provisions-act-2024-05-12/p-1a43f4d596ed6eebfcecb89d (cited), various-fiscal-provisions-act-2024-05-12/p-02ad4c95f890cf73374f1ce0 (context), itc-royal-decree-annex-iiibis-historical/p-fdf04d67218e38d0a9377643 (cited), itc-royal-decree-annex-iiibis-historical/p-c6f0ff5b4d0f53e88c0f72a8 (cited), itc-royal-decree-annex-iiibis-historical/p-5c34e9d08aa3fbd1f28ee646 (context), circular-2024-c-6-overtime/p-96ff18537ce9e0515a2e20a0 (context), circular-2024-c-6-overtime/p-82caa5076a80b53bea13fa02 (cited), circular-2024-c-6-overtime/p-6ed6786922d758fdb28c3844 (context), circular-2025-c-53-overtime/p-5e0b9585eccf76116d2ac8ce (context), circular-2025-c-53-overtime/p-64022ffa2d68e2168d9361b5 (cited), circular-2025-c-53-overtime/p-35205d19c03b11b3655a8713 (context), fin-overtime-immovable-works-page/p-2d62a36f754d2aabe5ce5161 (context), fin-overtime-immovable-works-page/p-4f9183293d5896f9a4b57c65 (cited), fin-overtime-immovable-works-page/p-b992be0994d592688fa8c107 (context), fin-overtime-immovable-works-page/p-dceaefc2d5de6a0ee74fc554 (context), fin-overtime-immovable-works-page/p-6c6316fc57e1164af723150e (cited), fin-overtime-immovable-works-page/p-fa9de019f89d3f1fb77d21ee (context), fin-overtime-immovable-works-page/p-8fc56c2d4632a9cabd5da48f (context), fin-overtime-immovable-works-page/p-05f37d00ace24f299db3e7ed (cited), fin-overtime-immovable-works-page/p-655e2ee3d4fe417a3224b0ed (context), circular-2025-c-53-overtime/p-5ca3ab2c55771c7ce4a503a5 (context), circular-2025-c-53-overtime/p-8c40651a50904483d3e73b2c (cited), circular-2025-c-53-overtime/p-a780695f01af65c62d75ac6e (context), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (context), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (context), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), overtime-withholding-royal-decree-2026-07-22/p-056780904c0878de4286d6ae (context), overtime-withholding-royal-decree-2026-07-22/p-04d36f9705bd1ab1fca0244d (cited), overtime-withholding-royal-decree-2026-07-22/p-44c09e65fd94fa4aac29182f (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-5529f87312fe5b4010a1f939 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-74445ac48c0b5b98a4a41c69 (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-e60bb25d62fcf02b0759836c (context), itc-royal-decree-annex-iiibis-historical/p-63318b3a00eec1fbd1b23616 (context), overtime-withholding-royal-decree-2026-07-22/p-4db185bab5149d44f46b82c4 (context), overtime-withholding-royal-decree-2026-07-22/p-f8057eeefdf33518ea44b49c (cited), overtime-withholding-royal-decree-2026-07-22/p-d4e1fb73e1584bd41554b6e5 (context), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (cited), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10b367f4-7483-4d30-ab19-98c0d31f5004","kind":"obligation","title":"Historical, until 31 December 2025: withholding-tax codes 51 and 52 for overtime above the first 130 hours on works in immovable property (annex IIIbis KB/WIB 92, version for overtime performed from 1 June 2024); repealed for remuneration paid or granted from 1 January 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag"},{"id":"e2","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag"},{"id":"e3","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door middel van de overlegging van een in artikel 952"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996"},{"id":"e5","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag"},{"id":"e6","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-c6f0ff5b4d0f53e88c0f72a8","quote":"51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)"},{"id":"e7","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-c6f0ff5b4d0f53e88c0f72a8","quote":"58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)"},{"id":"e8","sourceId":"circular-2024-c-6-overtime","passageId":"p-82caa5076a80b53bea13fa02","quote":"de codes 51 en/of 52 (voor de bouwsector) vermelden"},{"id":"e9","sourceId":"circular-2024-c-6-overtime","passageId":"p-82caa5076a80b53bea13fa02","quote":"met vermelding van de code 58"},{"id":"e10","sourceId":"circular-2025-c-53-overtime","passageId":"p-64022ffa2d68e2168d9361b5","quote":"de codes 58 en/of 59 gebruiken voor de maanden of trimesters waarin de bijkomende 50 overuren betaald zijn"},{"id":"e11","sourceId":"fin-overtime-immovable-works-page","passageId":"p-4f9183293d5896f9a4b57c65","quote":"Voor de eerste 130 overuren moet steeds worden gebruik gemaakt van de codes 44 of 45"},{"id":"e12","sourceId":"fin-overtime-immovable-works-page","passageId":"p-4f9183293d5896f9a4b57c65","quote":"er geen sprake is van twee contingenten van overuren"},{"id":"e13","sourceId":"fin-overtime-immovable-works-page","passageId":"p-6c6316fc57e1164af723150e","quote":"komt in deze rubriek, de code 52 (overwerktoeslag 20%) of de code 51 (overwerktoeslag 50% of 100%)"},{"id":"e14","sourceId":"fin-overtime-immovable-works-page","passageId":"p-05f37d00ace24f299db3e7ed","quote":"Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging."},{"id":"e15","sourceId":"circular-2025-c-53-overtime","passageId":"p-8c40651a50904483d3e73b2c","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend"},{"id":"e16","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"de woorden \"31 december 2024\" worden vervangen door de woorden \"31 december 2025\""},{"id":"e17","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd"},{"id":"e18","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e19","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"vermelde code '51' van rechtswege omgezet in code"},{"id":"e20","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"vermelde code '52' van rechtswege omgezet in code"},{"id":"e21","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd"},{"id":"e22","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-74445ac48c0b5b98a4a41c69","quote":"Artikel 2, a) tot g), i) en j) is van toepassing op het overwerk dat vanaf 1 juni 2024 wordt gepresteerd."},{"id":"e23","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-fdf04d67218e38d0a9377643","quote":"Bijlage IIIbis, 44, 45, 51, 52, 55, 58, 59, 82, 83 en aanvulling, treedt in werking op 10.01.2025 en is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd"},{"id":"e24","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"c) de code 51 wordt opgeheven;"},{"id":"e25","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"d) de code 52 wordt opgeheven;"},{"id":"e26","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-f8057eeefdf33518ea44b49c","quote":"is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend"},{"id":"e27","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"51 (opgeheven), 52 (opgeheven)"},{"id":"e28","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend"}],"actor":{"text":"Employer claiming the overtime withholding-tax exemption of art. 275/1 WIB 92 for work on immovable property.","evidenceIds":["e3","e4"]},"action":{"text":"Used code 51 (overtime premium of 50 or 100 pct.) or code 52 (premium of 20 pct.) in the second withholding-tax return for the overtime hours above the first 130.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The codes served the 180-hour ceiling for employers doing work on immovable property, available only if they used the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996.","evidenceIds":["e1","e2","e4"]},{"text":"Codes 51, 52, 55, 58 and 59 could be used only once the first 130 overtime hours for that worker in that year had been claimed under code 44 or 45. Codes 58 and 59 served the temporary increase to 180 hours for all sectors, code 55 the hotel sector.","evidenceIds":["e3","e5","e6","e7"]},{"text":"Guidance (circulars 2024/C/6 and 2025/C/53): codes 51/52 carried the extra construction hours above the first 130 and codes 58/59 the extra hours of the temporary increase, for the months or quarters in which those hours were paid.","evidenceIds":["e8","e9","e10"]},{"text":"Guidance (undated page of FOD Financien, written for the 2014 rule): the first 130 hours always went under code 44 or 45, wherever they were worked; only then could up to 50 more hours go under code 51 or 52, and only for hours worked on sites with a presence registration system and a registered presence. The two are not separate pools.","evidenceIds":["e11","e12","e13","e14"]}],"timing":[{"text":"The temporary all-sector ceiling behind codes 58 and 59 covered remuneration paid or granted up to 31 December 2025 (Programme Act of 18 July 2025, art. 66, effect 1 July 2025).","evidenceIds":["e15","e16","e17","e18"]},{"text":"A return already filed with code 51 or 52 for overtime performed in calendar year 2026 is converted by law into code 44 or 45.","evidenceIds":["e19","e20","e21"]}],"quantities":[{"text":"First 130 overtime hours under codes 44/45; hours 131 to 180 under codes 51/52.","evidenceIds":["e3","e5","e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-7801bf03-6473-42f5-a903-064dd8a2c1dd, which joined rules with different periods. This record holds codes 51 and 52 (works in immovable property), in the version for overtime performed from 1 June 2024. The original keeps its text and history.","Open: overtime performed in 2025 and paid in 2026. The 2024 version is keyed to overtime performed from 1 June 2024, the 2026 version to remuneration paid or granted from 1 January 2026; no archived text says which applies, and the 2026 version has no code for hours 131 to 180 performed in 2025. Ask the administration or a social secretariat before using a code for such hours.","The 180-hour ceiling behind these codes is in lk-22fcf66f-7d6f-4b7c-9b3a-be728e04d9db; its conditions in guidance are in lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3; the rule that the construction and the temporary increase do not add up is in lk-121ae916-3334-48d7-bfa4-7f65469b22a7. The codes from 1 January 2026 are in lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401. The employee's tax reduction is a separate rule (lk-cab7f308-6082-41a7-a14e-1002084106b5).","Flie could at most supply overtime totals per worker, work type and month; the declaration and the choice of code remain with payroll or the social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-7801bf03-6473-42f5-a903-064dd8a2c1dd","evidenceIds":["e1","e2"],"note":"This record holds codes 51 and 52 (works in immovable property), in the version for overtime performed from 1 June 2024."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e22","e23"],"note":"Art. 2, a) to g), i) and j) of the royal decree of 20 December 2024 applies to overtime performed from 1 June 2024. The codes existed before under other headings (circular 2024/C/6, guidance)."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e24","e25","e26","e27","e28"],"note":"Exclusive, for remuneration paid or granted from this day: the royal decree of 22 July 2026 repeals both codes. Which version governs overtime performed in 2025 and paid in 2026 is open (see limitations)."},"verifiedOn":"2026-12-25"}}
```

## lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83

- inputSha256: `f6c191659e0b6258cba4b4d047b5f56119270b5cb84db08642307c5de40a879e`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-68bd240c1f461ae91e1475dc (context), rsz-checkinatwork-who-registers/p-1cdf2b07963c5b506ef38db4 (cited), rsz-checkinatwork-who-registers/p-5ae4797c472da929137286c8 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83","kind":"obligation","title":"RSZ guidance (not law), for Checkinatwork as it works until 31 December 2026 (legal date, royal decree of 16 September 2026; RSZ guidance: until 31 March 2027): on construction sites of EUR 500,000 or more the employer or contractor ensures that its employees, subcontractors and subcontractors' employees are registered, by registering them itself or by clearly agreeing that they register themselves","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-1cdf2b07963c5b506ef38db4","quote":"Als werkgever of aannemer moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van uw onderaannemers geregistreerd zijn."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-1cdf2b07963c5b506ef38db4","quote":"de registratie zelf doen, of\nduidelijk afspreken met de werknemer of onderaannemer dat die zichzelf registreert."},{"id":"e3","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-1cdf2b07963c5b506ef38db4","quote":"Als u de werknemer of onderaannemer vraagt om de registratie zelf te doen, moet u een registratiemiddel ter beschikking stellen. Dat registratiemiddel kan ook de onlinedienst zijn."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e8","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e9","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e11","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e12","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."}],"actor":{"text":"Employer or contractor.","evidenceIds":["e1"]},"action":{"text":"Until 31 December 2026 (legal date): ensure that its employees, subcontractors and subcontractors' employees are registered, either by registering itself or by clearly agreeing that the employee or subcontractor registers.","evidenceIds":["e1","e2","e8","e9","e10"]},"conditions":[{"text":"If the employee or subcontractor is asked to self-register, the employer/contractor must provide a registration means, which may be the online service.","evidenceIds":["e3"]},{"text":"For construction work, only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (Welfare Act, art. 31bis, § 2). The RSZ page does not state the threshold.","evidenceIds":["e7"]}],"timing":[{"text":"Legislation (default): this rule describes the Checkinatwork service as it works under the registration rules that apply until 31 December 2026, and ends on that day. The royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act of 30 May 2026 (mandatory registration on temporary or mobile construction sites) in force on 1 January 2027; from that date the employer can no longer register for its workers in advance and each person registers personally (lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad, lk-967f1df8-7ac8-4563-b2f0-690eba381d53).","evidenceIds":["e8","e9","e10"]},{"text":"RSZ guidance (INSTRUCTION, not law): the IN and OUT registration obligation only takes effect on 1 April 2027, and from that date works in immovable property can no longer be registered in Check in at work; read that way the current service stays in use until 31 March 2027. Guidance does not amend art. 8 of the royal decree.","evidenceIds":["e11","e12"]}],"limitations":["Source of the claim is an archived RSZ Checkinatwork web page (INSTRUCTION), not law; verify against the Welfare at Work Act (art. 31bis ff.), its implementing royal decrees and their current versions and effective dates before applying. The binding texts of the current rules are stated in lk-6c92090c-6c28-48df-b379-c858c73b7630 (art. 31sexies) and lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c (arts. 31quater and 31quinquies).","Flie relevance: supports an explicit 'who registers' agreement per site and a provided registration means during the current period only; the page does not prescribe the form of the agreement or its evidence. The choice to register for the worker ends with this rule: no record allows the employer to register for its workers after it ends.","Date conflict: this is conflict 1 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, covered by decision D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the default is the date of the instrument in force: the Check in and out at work rules apply from 1 January 2027 (royal decree of 16 September 2026, art. 8, putting chapter 1 of title 6 of the Programme Act of 30 May 2026 in force), so the current Checkinatwork rule ends on 31 December 2026. RSZ's 1 April 2027 is guidance only and does not amend art. 8; the company's administrator sets the date it applies, recorded as the company's own unvalidated value. The sources for both readings are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","RSZ's webservice page (rsz-checkinatwork-webservice-page) is not a source for this record: it is titled 'Check in and out at work webservice', its sections are headed 'REST-webservice van Check in and out at work' and 'Versies van de REST-webservice voor Check in and out at work', and it says presences must be registered immediately and on site, so it describes the Check in and out at work service, not the current Checkinatwork service. Its note that RSZ does not certify suppliers' software and that using a supplier's solution does not relieve the employer of its liability is recorded in lk-4b84b0ee-711f-4b89-ab06-e85701bca69e; RSZ's technical guidance for the IN and OUT service (REST user guide 1.4) is cited in lk-967f1df8-7ac8-4563-b2f0-690eba381d53.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d8cfcc55-d7ac-4a95-b2c1-8bc789a606d7","evidenceIds":["e1","e2","e3"],"note":"Successor for the current Checkinatwork period, taken from evidence e1 to e3 and e10 to e12 of the original (same passages). The original's webservice note is not carried over: its page concerns the Check in and out at work service."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The RSZ page is archived without a date, so the start of this guidance is not known. The registration rules it explains apply since 1 April 2014 (lk-6c92090c-6c28-48df-b379-c858c73b7630)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e10"],"note":"Exclusive. Date in the law: art. 8 of the royal decree of 16 September 2026 brings the new registration rules into force on 1 January 2027. RSZ guidance says that the present service is used until 31 March 2027 (see timing); it does not amend the decree."},"verifiedOn":"2026-12-25"}}
```

## lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8

- inputSha256: `71415ce5b8ab98b4ed7bfe9bce1fbb6568e29aa6ec155a97479b57c40463ae5d`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-faq-2025-10-15/p-b110ea43f6575c2a46fbc045 (context), rsz-checkinatwork-faq-2025-10-15/p-9373eed659b2de95b7ed0bdf (cited), rsz-checkinatwork-faq-2025-10-15/p-7ea66b0ef22f0889aa2ba239 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8","kind":"obligation","title":"RSZ FAQ of 15 October 2025 (guidance, not law), only for cleaning activities for third parties: the enterprise that uses temporary, agency or seconded workers provides the registration means; those workers use the enterprise number of their agency","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9373eed659b2de95b7ed0bdf","quote":"De onderneming die gebruik maakt van de tijdelijke werknemers, uitzendkrachten of ter beschikking"},{"id":"e2","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9373eed659b2de95b7ed0bdf","quote":"ondernemingsnummer van het uitzendkantoor waarvoor ze werken."},{"id":"e3","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e4","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"*Laatst bijgewerkt op 15/10/2025"}],"actor":{"text":"The enterprise that uses temporary, agency or seconded workers for cleaning activities on behalf of third parties, and those workers.","evidenceIds":["e3","e1"]},"action":{"text":"The enterprise provides the registration means. The workers use the enterprise number of the agency they work for.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only for cleaning activities carried out on behalf of third parties (FAQ last updated on 15 October 2025).","evidenceIds":["e4","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, which joined rules with different periods. This record holds the FAQ on cleaning. The original keeps its text and history.","Not for construction works in general: for those see lk-cefdacd6-6e37-44fb-8454-a836e427b6ef and lk-bbdad786-9d3f-4e4e-b679-fee9ea750620. The registration regime for cleaning is in lk-32d255b2-eb78-4493-9f1a-b141ecd3166d (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8). The change of 1 January 2027 for construction sites does not concern cleaning.","RSZ's FAQ is guidance (INSTRUCTION), not law.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"INSTRUCTION","relationships":[{"type":"SPLIT_FROM","target":"lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd","evidenceIds":["e1","e2"],"note":"This record holds the FAQ on cleaning."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The FAQ gives only its last update (15 October 2025), not a start date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated and later versions of the FAQ were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3a60caae-c47c-45de-9958-a4f762dd081d

- inputSha256: `1070d3db58326d8f192fa640f9d12bb4069fa9c87c46b6aa54e4dbc7af79ce59`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (context), royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (cited), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (context), royal-decree-2014-02-11/p-f84033dc17409f529d700391 (context), royal-decree-2014-02-11/p-883da65f073eb4ee91a62985 (cited), royal-decree-2014-02-11/p-d51f21524e118d4530a0ac5b (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), royal-decree-2026-09-16/p-8632a5194e337feac5cf1771 (context), royal-decree-2026-09-16/p-c60d4822b09911c814937dc7 (cited), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (cited), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), liantis-checkinatwork-postponement-2026-09-11/p-d7f9be2af68f26dd193d4337 (context), nar-advice-2465-attendance-registration/p-b9aa19ddf939783e8d85abfa (cited), nar-advice-2465-attendance-registration/p-9a3725d80fd54c835bfa2c88 (cited), nar-advice-2465-attendance-registration/p-9f023fc84b0818ad77c1bd57 (context), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (context), nar-advice-2465-attendance-registration/p-63a3770dc547214198422e5d (context), nar-advice-2465-attendance-registration/p-79e9124f888cb4daa6157adf (cited), nar-advice-2465-attendance-registration/p-ee8fc2c1e72eb88af9e1a09f (context), hrpbw-advice-281-check-out-construction/p-a88c1f49963a53d3602439b5 (context), hrpbw-advice-281-check-out-construction/p-d84646e9001b33a9e79f8fb3 (cited), hrpbw-advice-281-check-out-construction/p-23fbd5817c4c90410a355e2d (context), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), workinginbelgium-check-in-and-out-at-work/p-fcc6baffc68bf812b21c946c (context), workinginbelgium-check-in-and-out-at-work/p-97a1cba0740e7e32089681ac (cited), workinginbelgium-check-in-and-out-at-work/p-e07971dba20d4822bfd7ac02 (context), rsz-checkinatwork-citizen-page/p-3d6d348d25f25dec12645d00 (context), rsz-checkinatwork-citizen-page/p-29d41f2b2f3dd64539e86322 (cited), rsz-checkinatwork-citizen-page/p-2e0d463fdd41cb37934e8228 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-7afb3b54ec56f29da1ac85f2 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-fce0ffc083ee50d5236494c6 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8022941ba2ffba6aede46692 (context), chamber-doc-56-1378-001-programme-act-bill/p-17a42a1dbe7ff4068b314c8f (context), chamber-doc-56-1378-001-programme-act-bill/p-159ec6f84c25fb86a640d588 (cited), chamber-doc-56-1378-001-programme-act-bill/p-14de450289fcedef93825c7e (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (context), chamber-doc-56-1378-001-programme-act-bill/p-57fe24a02968b59a674e9171 (context), chamber-doc-56-1378-001-programme-act-bill/p-b44acee27e44d941da2e6c1a (cited), chamber-doc-56-1378-001-programme-act-bill/p-5a2801dc268be09cbf4422a3 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), cleaning-attendance-royal-decree-2024/p-5208533ad9be31af313c2377 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (cited), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (context), cleaning-attendance-royal-decree-2024/p-a4a229587f45bd0443c55ec9 (cited), cleaning-attendance-royal-decree-2024/p-946893e47b54672a0914c1b9 (context), presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context), presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (cited), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a60caae-c47c-45de-9958-a4f762dd081d","kind":"threshold","title":"Until 31 December 2026: a self-employed person or an employer may register presence on a construction site in advance, for at most 31 calendar days, and cancel it until the end of the day concerned (royal decree of 11 February 2014, art. 10; repealed from 1 January 2027; not for cleaning activities)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"kan gebeuren voor een periode van maximum eenendertig kalenderdagen."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs."},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-883da65f073eb4ee91a62985","quote":"kunnen worden geannuleerd tot op de dag waarop ze betrekking hebben, uiterlijk om 10 uur."},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-e13d5c7e2ad47ec29a7c9659","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e8","sourceId":"royal-decree-2026-09-16","passageId":"p-c60d4822b09911c814937dc7","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e11","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e12","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e13","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e14","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren."},{"id":"e15","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat."},{"id":"e16","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e17","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-11c7b10b1ca25d1f0689c960","quote":"intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027"},{"id":"e18","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-9a3725d80fd54c835bfa2c88","quote":"tie\", wordt opgeheven door artikel 5 van het ontwerp van koninklijk besluit."},{"id":"e19","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-b9aa19ddf939783e8d85abfa","quote":"door de mogelijkheid van een anticipatieve registratie van de aanwezigheid uit de"},{"id":"e20","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-79e9124f888cb4daa6157adf","quote":"een Limosa-aangifte, elektronische tijdelijke werkloosheid (eC3.2), momenteel kan"},{"id":"e21","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-d84646e9001b33a9e79f8fb3","quote":"- merkt op dat, ten gevolge van het afschaffen van de mogelijkheid voor werkgevers om op voorhand vanop"},{"id":"e22","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft."},{"id":"e23","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De registratie kan niet op voorhand gebeuren."},{"id":"e24","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-97a1cba0740e7e32089681ac","quote":"Als werkgever kunt u de registratie niet op voorhand doen."},{"id":"e25","sourceId":"rsz-checkinatwork-citizen-page","passageId":"p-29d41f2b2f3dd64539e86322","quote":"Elke werkdag moet je je aanwezigheid registreren, ofwel de dag zelf, ofwel op voorhand."},{"id":"e26","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden \"tegelijk\" en de woorden"},{"id":"e27","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e28","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6"},{"id":"e29","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit worden de woorden \"hetzij onmiddellijk hetzij anticipatief\" vervangen door het woord \"onmiddellijk\"."},{"id":"e30","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"anticipatieve registratie uit te sluiten."},{"id":"e31","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"De voorafgaande registratie zal worden afge-"},{"id":"e32","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-159ec6f84c25fb86a640d588","quote":"werkgevers niet langer op voorhand vanop afstand de"},{"id":"e33","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"afschaffen van de anticipatieve registratiemogelijkheid."},{"id":"e34","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"door de werkgever worden gedaan in de plaats van de"},{"id":"e35","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e36","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"500.000"},{"id":"e37","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e38","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e39","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e40","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e41","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e42","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e43","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes"},{"id":"e44","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e45","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"3° ze worden uitgevoerd op het ogenblik dat:\n- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;\n- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.\nZe dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e46","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e47","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-a4a229587f45bd0443c55ec9","quote":"De gegevensbank maakt een onmiddellijke registratie mogelijk."},{"id":"e48","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e49","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro."},{"id":"e50","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014."}],"actor":{"text":"Self-employed person for own work, or employer for its employees.","evidenceIds":["e3"]},"action":{"text":"Until 31 December 2026, may register presence in advance through another automatic method; data must be correct and positively acknowledged, and may be cancelled for a given person. This does not hold for cleaning activities (see the exceptions).","evidenceIds":["e1","e3","e4","e5","e7","e9","e10"]},"conditions":[{"text":"Art. 10 operates only within the presence-registration duty of the Welfare Act art. 31bis § 2, that is for construction sites where the works are worth at least EUR 500,000 excluding VAT; it does not apply to sites outside that scope. The amount of EUR 500,000 applies since 1 March 2016; before that date it was EUR 800,000.","evidenceIds":["e1","e35","e36","e48","e49"]}],"exceptions":[{"text":"Cleaning: since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, whatever the joint committee of the undertaking that carries them out, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them art. 10 gives no right to register in advance, also before 1 January 2027: the royal decree of 15 May 2024, in force since 1 September 2024, provides only for immediate registration (arts. 1, 2 and 6). A worker or a person treated as one, including a self-employed person (art. 23, 1°) registers at the moment the activities and the rest breaks begin and end; an employer, contractor or subcontractor (art. 23, 2° and 3°) at the moment of arrival at and departure from the workplace. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e47"]}],"timing":[{"text":"Cancellation possible until the end of the day the data relate to; the draft's 10 o'clock limit criticised by the Council of State was not retained.","evidenceIds":["e5","e6"]},{"text":"Art. 10 applies until 31 December 2026 and is repealed from 1 January 2027 (royal decree of 16 September 2026, arts. 6 and 8), together with the anticipatory-registration wording in arts. 4, 7, 4°, 8, 6° and 9.","evidenceIds":["e7","e8","e9","e10","e26","e27","e28","e29"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law) puts the start of the IN and OUT obligation on 1 April 2027 and says that from then works in immovable property can no longer be registered in Check in at work; it says nothing about anticipatory registration.","evidenceIds":["e11","e12","e13"]},{"text":"SECONDARY commentary (Liantis, 11 September 2026, not law): under the new rules it will no longer be possible to register persons in advance; registration must happen when the person enters the site and again when leaving. Liantis says RSZ confirmed the new rules take effect on 1 April 2027 and that the current system applies until 31 March 2027; it does not say whether advance registrations are still accepted between 1 January and 31 March 2027 or what happens to advance registrations already made.","evidenceIds":["e14","e15","e16","e17"]},{"text":"Preparatory texts (not law): the National Labour Council (advice 2.465 of 21 October 2025) records that the draft decree removes anticipatory registration from arts. 4 and 9 and repeals art. 10, and that controls such as proof of a Limosa declaration and electronic temporary unemployment (eC3.2) can currently be checked through advance registration, asking for another solution; the High Council (advice 281 of 2 June 2026) notes that abolishing employers' advance remote registration makes registration hard for foreign workers when no device is on site.","evidenceIds":["e18","e19","e20","e21"]},{"text":"Guidance (INSTRUCTION, not law): FOD WASO's Beswic article of 9 October 2026 says employers' possibility to register workers in advance or remotely (anticipatory registration) is abolished; RSZ's Check in and out at work employer page and the Working in Belgium page say that, for works in immovable property from 1 April 2027, registration cannot be made in advance and an employer cannot register in advance. RSZ's Checkinatwork citizen page, describing the current Checkinatwork service, still says presence must be registered each working day, either the same day or in advance, without an end date for that statement.","evidenceIds":["e22","e23","e24","e25"]},{"text":"Preparatory texts (not law): the Council of State (advice 79.084/16) describes the draft decree as excluding anticipatory registration; the minister told the Social Affairs committee (report of 20 March 2026) that prior registration will be abolished; the explanatory memorandum to the Programme Act bill says employers can no longer register their workers' presence in advance from a distance, that the anticipatory registration possibility is abolished and that registration can no longer be made in advance by the employer in place of the worker. None of them gives a transitional rule.","evidenceIds":["e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Maximum period of thirty-one calendar days.","evidenceIds":["e2"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Still open: no text with legal force says whether anticipatory registrations made in December 2026 for presence days from 1 January 2027 remain valid or until when they can be cancelled, or whether Check in at work still accepts anticipatory registrations between 1 January 2027 (art. 10 repealed by the royal decree of 16 September 2026, legislation) and 1 April 2027 (the start RSZ announces). Guidance points both ways: RSZ's Check in and out at work pages (rsz-ciao-employer-page, workinginbelgium-check-in-and-out-at-work) and FOD WASO's Beswic article (beswic-check-out-at-work-2026-10-09) say advance registration is abolished under the new regime, while RSZ's Checkinatwork citizen page (rsz-checkinatwork-citizen-page, archived 8 December 2026) still offers registration 'in advance' for the current service; Liantis (SECONDARY) says the current system applies until 31 March 2027. The National Labour Council and High Council advices (preparatory) describe the abolition but propose no transitional rule. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","The Council of State remark is non-normative context. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 requires the data to be sent 'onmiddellijk' to the database and every person to be able to register before entering or leaving the site; art. 127 requires registration at each arrival and departure. The Act does not mention anticipatory registration; it is consistent with the repeal of art. 10 from 1 January 2027 and has no transitional rule, so the open point stays open. Claims unchanged.","The removal of the anticipatory wording in arts. 4, 7, 4°, 8, 6° and 9 from 1 January 2027 is quoted from arts. 2 to 5 of the amending royal decree of 16 September 2026. Art. 10 has no successor. From 1 January 2027 registration is at each arrival and departure (lk-47f4364c-db3f-4846-b262-8988321a843c, Programme Act 2026, art. 127; lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, art. 126); the amending decree is recorded in lk-3c073326-274c-41a4-b7e3-217331ef2a2a. The scope threshold is set in the Welfare Act, not in the royal decree.","Follow-up 2026-12-10: committee report 024, the bill's explanatory memorandum (doc 56-1378/001) and Council of State advice 79.084/16 were read and added; they confirm the abolition and give no transitional rule. The 2025 RSZ FAQ (rsz-checkinatwork-faq-2025-10-15) covers the cleaning regime and says nothing on advance registration in construction. Still open: whether registrations made in advance before 1 January 2027 for later days stay valid, and whether Check in at work accepts them between 1 January and 31 March 2027 (conflict 13)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e50"],"note":"Art. 18 of the royal decree. The archived consolidation shows no amendment of art. 10 before its repeal."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7","e8","e9","e10"],"note":"Exclusive: art. 10 is repealed by art. 6 of the royal decree of 16 September 2026, in force on 1 January 2027 (art. 8). RSZ guidance puts the start of the new registration on 1 April 2027 but does not amend the decree."},"verifiedOn":"2026-12-25"}}
```

## lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb

- inputSha256: `ae8ec80152ed007f8fb1865eb42a888f6c1e7e22852d748cfcf667a8e8edee3e`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-66c5e3de4728d1292c11773a (context), social-penal-code-2010/p-621a99075fc591780ef6e9cc (cited), social-penal-code-2010/p-b1d77c0e52bdc7abce03cc72 (cited), social-penal-code-2010/p-1c642a0746a68a49f06dbb14 (cited), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), social-penal-code-2010/p-003709fc1eb89b6a2cc393ee (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb","kind":"prohibition","title":"Until 31 December 2026: Social Penal Code, article 132, items 9° to 11°: sanctions for infringing the presence-registration rules on construction sites of EUR 500,000 or more (level 3, level 4 with harm, fine multiplied by the number of persons)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"Met een sanctie van niveau 3 wordt bestraft :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"9° de bouwdirectie belast met de uitvoering, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"op de artikelen 31ter, 31quater, § 1, eerste lid en § 2, en 31sexies, § 2, tweede en derde lid en § 3, van"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"10° de aannemer en onderaannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"artikelen 31ter, 31quater, § 1, tweede tot vierde lid en § 2, 31quinquies en 31sexies, § 2, tweede en derde lid en §"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"11° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31sexies, § 2,"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"eerste en derde lid, en § 3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"Voor de inbreuken bedoeld in het eerste lid, 9°, 10° en 11°, wordt de geldboete vermenigvuldigd met het aantal"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op :"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"elke plaats waar de werken bedoeld in artikel 30bis"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een\narbeidsongeval tot gevolg hebben gehad voor een werknemer."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1"},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e18","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e19","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e20","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e21","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e22","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e23","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e24","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e25","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"}],"actor":{"text":"The project supervisor charged with execution (item 9°), contractors and subcontractors (item 10°) and employers (item 11°), with their appointees or agents.","evidenceIds":["e2","e4","e6"]},"action":{"text":"Are punished with a level 3 sanction for infringing the presence-registration provisions of the Welfare Act that the items cite: item 9° articles 31ter, 31quater § 1 first paragraph and § 2, and 31sexies § 2 second and third paragraphs and § 3; item 10° articles 31ter, 31quater § 1 second to fourth paragraphs and § 2, 31quinquies, and 31sexies § 2 second and third paragraphs and § 3; item 11° article 31sexies § 2 first and third paragraphs and § 3. The fine is multiplied by the number of persons involved.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The registration provisions apply only to the persons listed in article 31bis, § 1, first paragraph of the Welfare Act (employers and persons treated as employers acting as contractor or subcontractor, their workers, self-employed contractors and subcontractors, the project supervisors for design, execution and control of execution, and the two safety and health coordinators), and only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (article 31bis, § 2; the King may change the amount). A site is any place where the works of article 30bis, § 1, 1°, a) of the Act of 27 June 1969 are carried out. The contractor who must make the declaration under article 30bis is treated as the project supervisor charged with execution.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"Level 4 applies when the infringement caused damage to health or an accident at work for a worker. The court may also impose the penalties of articles 106 and 107.","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest) the registration provisions do not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022, that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. They have their own registration regime (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay covered here.","evidenceIds":["e17","e18","e19","e20","e21"]}],"timing":[{"text":"RSZ guidance (not law; portal notice of 30 July 2026) says that the arrival and departure registration only takes effect on 1 April 2027. The law sets 1 January 2027; which date RSZ and the inspectorate will apply between 1 January and 31 March 2027 is not settled here.","evidenceIds":["e22"]}],"quantities":[{"text":"EUR 500,000 excluding VAT: total amount of the works on the site, since 1 March 2016. The King may change it.","evidenceIds":["e12","e14","e23"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2551526e-3b3f-4686-8dfe-486144fecdae, which joined rules with different periods. This record holds items 9° to 11° with the registration rules that apply until 31 December 2026. The original keeps its text and history.","The rules behind the items until 31 December 2026: the registration itself and its data in lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8 and lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, the system, the device and the duty of contractors in lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, the registration means and registration elsewhere than on the site (article 31sexies, § 3) in lk-6c92090c-6c28-48df-b379-c858c73b7630. From 1 January 2027: lk-569650ff-bf6c-4d1a-8064-827785c5f1f5.","Each person's own duty to register is article 31sexies, § 1. Items 9° to 11° do not cite it; article 132/1 sanctions it (lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8).","Source: Justel consolidated Dutch text of the Social Penal Code (amendments published up to 1 June 2026) and of the Welfare Act. Dates come from the Justel footnotes and were not checked against the Gazette.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-2551526e-3b3f-4686-8dfe-486144fecdae","evidenceIds":["e1","e2"],"note":"This record holds items 9° to 11° with the registration rules that apply until 31 December 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e21"],"note":"Start of this version, with the exclusion of cleaning (at the latest 1 January 2024). The items themselves are in force since 1 May 2016."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e24","e25"],"note":"Exclusive: the registration rules that the items cite change on 1 January 2027 (royal decree of 16 September 2026, art. 8)."},"verifiedOn":"2026-12-25"}}
```

## lk-5654916b-47ca-41cb-8f46-96cd08ec55fa

- inputSha256: `57a2a5d287c80ef9f6bc37bd15feb873726c99e5d95fe728b25cc560784d050e`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), royal-decree-2014-02-11/p-83d021b5b8f853768ab857b0 (cited), royal-decree-2014-02-11/p-b17d1eb01de7807d48c45c01 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-dmfa-check-in-at-work/p-8230046f85589b2e80adcbae (context), rsz-dmfa-check-in-at-work/p-1525ce967fc7662bf0065994 (cited), rsz-dmfa-check-in-at-work/p-04e791e223909a40d165830a (cited), rsz-dmfa-check-in-at-work/p-6ef7f2c3988df4afdd6dae3d (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (context), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-7d46518d74d570e5539cca33 (context), rsz-checkinatwork-webservice-page/p-476d8af9648181a65eddddf6 (context), rsz-checkinatwork-webservice-page/p-b98d0f43702bce13aae722c8 (cited), rsz-checkinatwork-webservice-page/p-b9be1eb694a99ac4497683a7 (context), rsz-checkinatwork-procedures-v5/p-b76043a35b1691c05c290d6d (context), rsz-checkinatwork-procedures-v5/p-247a43fafc1c1c262ba9acf9 (cited), rsz-checkinatwork-procedures-v5/p-7844157eba2b4cd8fa7607ba (context), rsz-checkinatwork-procedures-v5/p-9261597446c6e84e22dc01ae (cited), rsz-checkinatwork-faq-2025-10-15/p-cd559f01fa9d5c7e196f115a (context), rsz-checkinatwork-faq-2025-10-15/p-9e9fda5b5d508c7a3bbcfb43 (cited), rsz-checkinatwork-faq-2025-10-15/p-9428cb19d07149c099fce6e5 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5654916b-47ca-41cb-8f46-96cd08ec55fa","kind":"deadline","title":"Royal decree 11 February 2014 art. 4, second paragraph: presence-registration data must have been sent, and acknowledged to the registration device, at the moment the person enters the workplace","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"op het ogenblik dat de betrokkene de arbeidsplaats betreedt."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"indien dit apparaat in die mogelijkheid voorziet"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"worden de woorden \"tegelijk\" en de woorden \"wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter"},{"id":"e12","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"van voornoemde wet van 4 augustus 1996\", opgeheven."},{"id":"e13","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e14","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e15","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De registratie moet dagelijks gebeuren"},{"id":"e16","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"de persoon die de werken uitvoert aan het werk gaat."},{"id":"e17","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e18","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e19","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-1525ce967fc7662bf0065994","quote":"Administratieve instructies RSZ - 2026/4"},{"id":"e20","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-04e791e223909a40d165830a","quote":"Via Checkinatwork moeten werkgevers en aannemers dagelijks en voorafgaand aan deze activiteiten de aanwezigheid registreren van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers."},{"id":"e21","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat."},{"id":"e22","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren."},{"id":"e23","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e24","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e25","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e26","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde"},{"id":"e27","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat"},{"id":"e28","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"De aanwezigheden moeten onmiddellijk en ter plaatse"},{"id":"e29","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"REST-webservice van Check in and out at work"},{"id":"e30","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren."},{"id":"e31","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)"},{"id":"e32","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet"},{"id":"e33","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"Check In and Out at Work: Procedures bij technisch defect, nalatigheid"},{"id":"e34","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of\ndoor middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur"},{"id":"e35","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9e9fda5b5d508c7a3bbcfb43","quote":"Als een werker vergeten is om een IN te registreren bij de start van de activiteiten, moet hij dat doen\nzodra hij zich dat realiseert, als de activiteiten nog bezig zijn. Als de activiteiten echter al zijn voltooid,\nmoet hij de IN niet meer registreren."},{"id":"e36","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e37","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"Person registering presence and the registration device.","evidenceIds":["e1"]},"action":{"text":"Registration data must have been transmitted, and acknowledged to the registration device, at the moment the person concerned enters the workplace.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act, which this decree implements: temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount; see lk-35dba91e-200a-4627-ae4d-00bff61477f4). On a site below that amount this requirement does not apply.","evidenceIds":["e3","e4"]},{"text":"The acknowledgement to the device applies if the device provides for it.","evidenceIds":["e5"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this section.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"At the moment the person enters the workplace.","evidenceIds":["e2"]},{"text":"Not changed on 1 January 2027: the royal decree of 16 September 2026 (arts. 2 and 8) repeals words in the first paragraph only.","evidenceIds":["e11","e12","e13","e14"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): registration in Checkinatwork must be made daily, before the person who carries out the works starts work; the notice of 30 July 2026 says the IN and OUT obligation only takes effect on 1 April 2027 and that from then works in immovable property can no longer be registered in Check in at work.","evidenceIds":["e15","e16","e17","e18"]},{"text":"RSZ guidance (DmfA administrative instructions 2026/4, INSTRUCTION, not law): through Checkinatwork employers and contractors must register presence daily and before the activities. SECONDARY commentary (Liantis, 11 September 2026, not law): under the new rules registration must happen when the person enters the site and again when leaving, advance registration will no longer be possible, and the current system applies until 31 March 2027.","evidenceIds":["e19","e20","e21","e22","e23"]},{"text":"RSZ technical guidance (REST user guide 1.4 and webservice page, for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; not law): presences are registered immediately and on site; the webservice answers each IN or OUT with the created registration or an error list, so a departure is acknowledged in the same way as an arrival; registrations more than 10 minutes late are not accepted.","evidenceIds":["e24","e25","e26","e27","e28","e17","e29"]},{"text":"RSZ guidance (procedures v5.0, for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law, and not a legal derogation from art. 4 of the decree or art. 31sexies of the Welfare Act): when no channel works because of an infrastructure failure (for example a power cut or internet outage) that is not caused by the employer or by means it provides, the workers are exempt at that moment from registering and register at the next registration moment (start or end of work); the reason invoked may be verified by the competent services; a forgotten registration cannot be put right; RSZ's FAQ of 15 October 2025 (written for cleaning activities) says that a worker who forgot an IN must still register it as soon as this is noticed while the activities are going on, and no longer once they are over.","evidenceIds":["e30","e31","e32","e17","e33","e34","e35","e36"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-cea528cd-24b3-4235-8518-a8dad3138083, which joined rules with different periods. This record holds the second paragraph (when the data must be sent and acknowledged), which does not change on 1 January 2027. The original keeps its text and history.","Text: the archived Justel consolidation of royal-decree-2014-02-11, updated to 19 December 2022. The royal decree of 16 September 2026 changes only the first paragraph of art. 4 (see lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc until 31 December 2026 and lk-ede764ac-d0fe-41a4-9cb3-7e96b62d40a5 from 1 January 2027).","The scope amount of EUR 500,000 applies since 1 March 2016; before that it was EUR 800,000 (see lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426).","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. The portal's and the DmfA instructions' (2026/4, rsz-dmfa-check-in-at-work, guidance) description of daily registration before work describes the current Check in at work service; neither says whether that service still accepts registrations other than immediate ones between 1 January and 1 April 2027. Liantis (SECONDARY) says the current system applies until 31 March 2027, which is commentary, not a transitional rule against art. 8 of the royal decree of 16 September 2026.","Partly answered by guidance and preparatory texts only: the person registers immediately and on site at arrival and at departure (RSZ guidance; legislation on arrival and departure is the Welfare Act, art. 31sexies, § 1 as amended by Programme Act art. 127, recorded in lk-47f4364c-db3f-4846-b262-8988321a843c). The 2014 decree's art. 4, second paragraph (acknowledgement when the person enters the workplace) is not amended and says nothing about departure; whether and when a departure must be acknowledged to the device is not stated in any archived legal text. The High Council's wording 'start and end of the activity' differs from the Act's 'arrival and departure' and from RSZ's guidance that rest breaks are not registered; the Act's wording governs.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 inserts 'onmiddellijk' in art. 31quinquies, first paragraph (data registered and sent immediately to the database), and replaces the third paragraph: each contractor and subcontractor makes sure every person entering the site on its behalf can register before entering or leaving it; art. 127 requires registration at each arrival and departure. This is consistent with the immediate registration of art. 4 from 1 January 2027; the Act does not say whether the current service still accepts other registrations between 1 January and 1 April 2027.","Follow-up 2026-12-10: RSZ's REST user guide 1.4, webservice page and procedures v5.0 (guidance) and the bill's memorandum and committee report 024 (preparatory) were added. The webservice acknowledges a departure like an arrival (guidance); still no legal text requires acknowledgement of a departure, and art. 4, second paragraph, is unchanged. Procedures v5.0 covers registrations that cannot be made on entry.","LR5 improvement 2026-12-10: the RSZ procedures v5.0 statement on infrastructure failure stands under timing as guidance, not under exceptions, because no archived legal text provides an exemption for infrastructure failure. The guidance's own limits are added: failures not caused by the employer or by means it provides, and the reason may be verified.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e37"],"note":"Entry into force that Justel shows for the royal decree of 11 February 2014. The scope amount of EUR 500,000 applies since 1 March 2016; before that it was EUR 800,000 (see lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date. The royal decree of 16 September 2026 (art. 2) changes only the first paragraph of art. 4 from 1 January 2027; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cea528cd-24b3-4235-8518-a8dad3138083","evidenceIds":["e1"],"note":"This record holds the second paragraph (when the data must be sent and acknowledged), which does not change on 1 January 2027."}]}
```

## lk-569650ff-bf6c-4d1a-8064-827785c5f1f5

- inputSha256: `1e1f08d7bc5953fefd3fa245700a6563c693aef7904219e39bf20de9b637c55a`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-66c5e3de4728d1292c11773a (context), social-penal-code-2010/p-621a99075fc591780ef6e9cc (cited), social-penal-code-2010/p-b1d77c0e52bdc7abce03cc72 (cited), social-penal-code-2010/p-1c642a0746a68a49f06dbb14 (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (cited), programme-act-2026/p-217a232c81a3b94c5be967dc (context), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (cited), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), social-penal-code-2010/p-003709fc1eb89b6a2cc393ee (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (cited), programme-act-2026/p-06a50aa47a73d628a4081a40 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-7afb3b54ec56f29da1ac85f2 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-fce0ffc083ee50d5236494c6 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-4507aefd9b2661495eef0229 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-91c7af8b7b9eb5b1af06f69c (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-569650ff-bf6c-4d1a-8064-827785c5f1f5","kind":"prohibition","title":"From 1 January 2027: Social Penal Code, article 132, items 9° to 11°: sanctions for infringing the arrival and departure registration rules on construction sites of EUR 500,000 or more (level 3, level 4 with harm, fine multiplied by the number of persons)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"Met een sanctie van niveau 3 wordt bestraft :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"9° de bouwdirectie belast met de uitvoering, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"op de artikelen 31ter, 31quater, § 1, eerste lid en § 2, en 31sexies, § 2, tweede en derde lid en § 3, van"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"10° de aannemer en onderaannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"artikelen 31ter, 31quater, § 1, tweede tot vierde lid en § 2, 31quinquies en 31sexies, § 2, tweede en derde lid en §"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"11° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31sexies, § 2,"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"eerste en derde lid, en § 3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"Voor de inbreuken bedoeld in het eerste lid, 9°, 10° en 11°, wordt de geldboete vermenigvuldigd met het aantal"},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op :"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"elke plaats waar de werken bedoeld in artikel 30bis"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, "},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e21","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"Art. 124. In artikel 31ter, "},{"id":"e22","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"c) het lid wordt aangevuld met de bepaling onder 7"},{"id":"e23","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet"},{"id":"e24","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e25","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e26","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"\"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.\";"},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"het tweede lid wordt opgeheven."},{"id":"e28","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"het eerste lid wordt vervangen als volgt:"},{"id":"e29","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank."},{"id":"e30","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e31","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"in het eerste lid worden de woorden \"onmiddellijk worden\" ingevoegd tussen de woorden \"geregistreerd en\" en de woorden \"doorgestuurd naar\";"},{"id":"e32","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e33","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"het derde lid wordt vervangen als volgt:"},{"id":"e34","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e35","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e36","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e37","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 2 wordt aangevuld met een lid, luidende als volgt:"},{"id":"e38","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een\narbeidsongeval tot gevolg hebben gehad voor een werknemer."},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1"},{"id":"e40","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e41","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e42","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e43","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e44","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e45","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren."},{"id":"e46","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;"},{"id":"e47","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e48","sourceId":"programme-act-2026","passageId":"p-b279b0d240c651b857093dd1","quote":"Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden \"en dagelijks registreert op de bouwplaats\" vervangen door de woorden \"op de bouwplaats registreert bij elke aankomst en elk vertrek\"."},{"id":"e49","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e50","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"anticipatieve registratie uit te sluiten.1"},{"id":"e51","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-47238a5ef17df6a6de24514b","quote":"Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende"},{"id":"e52","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,"},{"id":"e53","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e54","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e55","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e56","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."}],"actor":{"text":"The project supervisor charged with execution (item 9°), contractors and subcontractors (item 10°) and employers (item 11°), with their appointees or agents.","evidenceIds":["e2","e4","e6"]},"action":{"text":"Are punished with a level 3 sanction for infringing the presence-registration provisions of the Welfare Act that the items cite: item 9° articles 31ter, 31quater § 1 first paragraph and § 2, and 31sexies § 2 second and third paragraphs and § 3; item 10° articles 31ter, 31quater § 1 second to fourth paragraphs and § 2, 31quinquies, and 31sexies § 2 second and third paragraphs and § 3; item 11° article 31sexies § 2 first and third paragraphs and § 3. The fine is multiplied by the number of persons involved. Article 31sexies, § 3 is repealed from 1 January 2027, so that reference no longer has content.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The registration provisions apply only to the persons listed in article 31bis, § 1, first paragraph of the Welfare Act (employers and persons treated as employers acting as contractor or subcontractor, their workers, self-employed contractors and subcontractors, the project supervisors for design, execution and control of execution, and the two safety and health coordinators), and only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (article 31bis, § 2; the King may change the amount). A site is any place where the works of article 30bis, § 1, 1°, a) of the Act of 27 June 1969 are carried out. The contractor who must make the declaration under article 30bis is treated as the project supervisor charged with execution.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"What the cited articles require from 1 January 2027: the presence of every listed person is registered by the electronic system or an equivalent automatic method, with the time of each arrival and each departure and the number of the notification of works (art. 31ter); the project supervisor charged with execution provides the system, contractors and subcontractors use it and pass it on, and all of them are responsible for the delivery, placement and proper working of the registration device (art. 31quater).","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]},{"text":"Each contractor and subcontractor ensures that its data are actually and correctly registered and sent at once to the database, and takes the necessary measures so that every person entering the site on its behalf can register before entering or leaving it (art. 31quinquies).","evidenceIds":["e29","e30","e31","e32","e33"]},{"text":"The employer delivers to its workers a registration means compatible with the device on the site; whoever engages a self-employed person delivers one to that person. Where the social security online application is the means used on the site, every person presenting there must instead have a means of their own (art. 31sexies, § 2).","evidenceIds":["e34","e35","e36","e37"]},{"text":"Level 4 applies when the infringement caused damage to health or an accident at work for a worker. The court may also impose the penalties of articles 106 and 107.","evidenceIds":["e38","e39"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest) the registration provisions do not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022, that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. They have their own registration regime (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay covered here.","evidenceIds":["e40","e41","e42","e43","e44"]}],"timing":[{"text":"The Programme Act also changes article 31sexies, § 1: 'en dagelijks' is deleted and 'bij elke aankomst en vertrek' is added. Its article 130 changes article 132/1 of the Social Penal Code in the same way.","evidenceIds":["e45","e46","e47","e48"]},{"text":"RSZ guidance (not law; portal notice of 30 July 2026) says that the arrival and departure registration only takes effect on 1 April 2027. The law sets 1 January 2027; which date RSZ and the inspectorate will apply between 1 January and 31 March 2027 is not settled here.","evidenceIds":["e49"]},{"text":"The Council of State's opinion 79.084/16 of 15 April 2026 on the draft decree (advice, not law) describes it as excluding registration in advance and as entering into force on the same date as chapter 1 of title 6 of the Programme Act.","evidenceIds":["e50","e51","e52"]}],"quantities":[{"text":"EUR 500,000 excluding VAT: total amount of the works on the site, since 1 March 2016. The King may change it.","evidenceIds":["e13","e15","e53"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2551526e-3b3f-4686-8dfe-486144fecdae, which joined rules with different periods. This record holds items 9° to 11° with the registration rules that apply from 1 January 2027. The original keeps its text and history.","The full rules behind the items from 1 January 2027: data in lk-57eb9e5f-8aba-4471-a767-051a1448963e, device in lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, duty of contractors and subcontractors in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, registration and own means in lk-47f4364c-db3f-4846-b262-8988321a843c; readings on who is responsible in lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3. Until 31 December 2026: lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb.","Each person's own duty to register is article 31sexies, § 1. Items 9° to 11° do not cite it; article 132/1 sanctions it (lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8).","Article 132 itself was not amended by the Programme Act of 30 May 2026 and still names article 31sexies, § 3. Whether a later text adapted it was not established (the archived code includes amendments up to 1 June 2026).","Justel's consolidated article 31sexies, § 1 shows only the deletion of 'en dagelijks' and not the added words 'bij elke aankomst en vertrek'; the Programme Act is the legal instrument.","Source: Justel consolidated Dutch text of the Social Penal Code (amendments published up to 1 June 2026) and of the Welfare Act. Dates come from the Justel footnotes and were not checked against the Gazette.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-2551526e-3b3f-4686-8dfe-486144fecdae","evidenceIds":["e1","e2"],"note":"This record holds items 9° to 11° with the registration rules that apply from 1 January 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e54","e55","e56"],"note":"Chapter 1 of title 6 of the Programme Act of 30 May 2026 enters into force on 1 January 2027 (royal decree of 16 September 2026, art. 8)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8

- inputSha256: `a38eae925f908753fd659c5c64e83075d3e1bcd5ace65f6becc62ddaf8c85fe0`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (context), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (cited), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (context), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8","kind":"obligation","title":"Until 31 December 2026: royal decree 11 February 2014 art. 11, 5°: registrations by another automatic method add the day(s) of actual presence to the timestamp (repealed from 1 January 2027)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"5° ze vullen de in artikel 7, eerste lid, 4°,"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e11","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"3° ze worden uitgevoerd op het ogenblik dat:\n- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;\n- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.\nZe dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e12","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e13","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5"},{"id":"e14","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"opgeheven."},{"id":"e15","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e16","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e17","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e18","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"Registrations made through another automatic registration method.","evidenceIds":["e1"]},"action":{"text":"Until 31 December 2026: complete the timestamp of art. 7, 4° with the day or days of actual presence.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act: on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2).","evidenceIds":["e4"]}],"exceptions":[{"text":"Cleaning: since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, whatever the joint committee of the undertaking that carries them out, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own guarantees for another automatic registration method (art. 2). One registration on entry, or an earlier one, is not enough: a worker or a person treated as one, including a self-employed person (art. 23, 1°) registers at the moment the activities and the rest breaks begin and end; an employer, contractor or subcontractor (art. 23, 2° and 3°) at the moment of arrival at and departure from the workplace. A positive acknowledgement of receipt is required each time. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"Repealed from 1 January 2027 (royal decree of 16 September 2026, arts. 7 and 8).","evidenceIds":["e13","e14","e15","e16"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): the notice of 30 July 2026 puts the start of the IN and OUT obligation on 1 April 2027.","evidenceIds":["e17"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-179d1210-1833-41c0-93fc-18dbdd395a41, which joined rules with different periods. This record holds point 5°, which ends on 31 December 2026. The original keeps its text and history.","Text: the archived Justel consolidation of royal-decree-2014-02-11, updated to 19 December 2022. The other guarantees of art. 11, which do not change, are in lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c. Related rules that also end on 31 December 2026: advance registration (lk-3a60caae-c47c-45de-9958-a4f762dd081d) and the last sentence of art. 7, 4° (lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc). Nothing replaces point 5° from 1 January 2027.","The scope amount of EUR 500,000 applies since 1 March 2016; before that it was EUR 800,000 (see lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e18"],"note":"Entry into force that Justel shows for the royal decree of 11 February 2014. The scope amount of EUR 500,000 applies since 1 March 2016; before that it was EUR 800,000 (see lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e13","e14","e15","e16"],"note":"Exclusive: the last day is 31 December 2026. The royal decree of 16 September 2026, art. 7, repeals point 5° and art. 8 puts it in force on 1 January 2027. RSZ guidance names 1 April 2027 for the new registration duty; that is not law."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-179d1210-1833-41c0-93fc-18dbdd395a41","evidenceIds":["e2"],"note":"This record holds point 5°, which ends on 31 December 2026."}]}
```

## lk-79d6267b-5dee-412a-9b15-7b8944f007d2

- inputSha256: `fb9c618a03d30367b7b242cfdd90a455afba968033af86d99e2d8a631eb19d42`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (cited), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (cited), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (cited), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-6393a50b6bff817441c78085 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79d6267b-5dee-412a-9b15-7b8944f007d2","kind":"obligation","title":"Royal decree 11 February 2014 art. 16, second and third sentences: the registration device used on the site must allow registration through one of the means of art. 3, 1°, 2°, 4° and 5°, and may also allow the means of art. 3, 3°","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e11","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-971fc297d1ed247a2000ce8d","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen."},{"id":"e12","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e13","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e14","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e15","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e20","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."}],"actor":{"text":"Art. 16 itself names no duty-bearer for the device. Under Welfare Act art. 31quater § 2, the persons of § 1 (the construction management in charge of execution, the contractors it engages and every subsequent subcontractor) are responsible for the delivery, placement and proper functioning of the registration device used on the site. The wording until 31 December 2026 is in lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, the wording from 1 January 2027 in lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc.","evidenceIds":["e4","e5","e13","e16","e17","e14","e15"]},"action":{"text":"The registration device used on the site must make it possible to register through one of the means referred to in art. 3, 1°, 2°, 4° and 5° of the royal decree; it may also allow registration through the means of art. 3, 3°.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act, which this decree implements: temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount; see lk-35dba91e-200a-4627-ae4d-00bff61477f4). On a site below that amount this requirement does not apply.","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that art. 16 implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own, similarly worded requirement for the device (art. 12, referring to the means of its art. 5). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"This requirement does not change on 1 January 2027. The rule on who is responsible does: until 31 December 2026 the persons of art. 31quater, § 1 are responsible where registration takes place through a device on the site; from 1 January 2027 the text no longer states that condition (Programme Act of 30 May 2026, art. 125; royal decree of 16 September 2026, art. 8).","evidenceIds":["e13","e17","e14","e15"]},{"text":"RSZ guidance (not law; portal notice of 30 July 2026) says that the arrival and departure registration only takes effect on 1 April 2027. The law sets 1 January 2027; which date RSZ and the inspectorate will apply between 1 January and 31 March 2027 is not settled here.","evidenceIds":["e20"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 (in force 1 January 2027) does not amend art. 16; the change that the Programme Act of 30 May 2026, art. 125, makes to the duty-bearer rule of Welfare Act art. 31quater, § 2, is stated in the timing.","Research proposition only, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Reading of 'een van': the Dutch text requires that the device make registration possible 'via een van de ... bedoelde middelen' (through one of the means of art. 3, 1°, 2°, 4° and 5°). The original record read this as accepting all four means; the Dutch wording alone does not settle whether the device must accept each of the four means or whether any one of them is enough, and the French text is not archived, so that reading is left open. The means of art. 3, 3° are optional ('mag ook').","The duty-bearer is taken from Welfare Act art. 31quater § 2: the wording from 1 January 2027 from the archived consolidation (footnote 3, Programme Act of 30 May 2026 art. 125), the wording before that date from the archived Act of 8 December 2013, art. 9 (presence-registration-act-2013-12-08, passage p-bd136e3cdc14d2d1361e6f8d); according to the notes in the consolidation, the only amendment in between (in force 25 February 2023) concerns the King's power in the last paragraph of § 2. How this duty relates to the contractor's check of compatible means in art. 15 of the royal decree (a neighbouring passage) was not analysed here.","Carried over from the original record (2026-12-10): from 1 January 2027 the Welfare Act, art. 31sexies, § 2, last paragraph (inserted by art. 127 of the Programme Act of 30 May 2026, read in the consolidated welfare-act-1996), provides that, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs of § 2; art. 16 implements § 2, so how its duty to inform co-contractors applies where the online application is the means is not settled by the texts read. Art. 16 itself is not amended by the royal decree of 16 September 2026.","Split from lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4: this record keeps the requirement on the registration device (art. 16, second and third sentences); the duty to inform co-contractors is lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from royal-decree-2014-02-11 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: one quotation was completed.","LR5 improvement 2026-12-25: the change of the responsibility rule on 1 January 2027 moved from the actor to the timing, with the date in RSZ guidance beside the date in the law."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4","evidenceIds":["e1","e3"],"note":"Atomic successor holding the second and third sentences of art. 16 (requirement on the registration device); the duty to inform co-contractors is split off as lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e12"],"note":"Start of this version, with the separate device rule for cleaning. Art. 16 itself is older: the registration section applies since 1 April 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"Art. 16 is not amended by the royal decree of 16 September 2026. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-82254ddd-d871-43b6-9091-b0ea3756481f

- inputSha256: `7a3e4045f6957a7407c0667128666ccce4e63ccd507deb0331e5bd3ba8953b00`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-0a88afbe7a51d152f47a0e33 (context), various-fiscal-provisions-act-2024-05-12/p-586c458d4878a2334fd74dd4 (cited), various-fiscal-provisions-act-2024-05-12/p-e30bd877c4550155cdeee4b9 (cited), various-fiscal-provisions-act-2024-05-12/p-98820bdd8b2f43f17f993f05 (cited), various-fiscal-provisions-act-2024-05-12/p-c7e40971f899372709f2ae74 (context), various-fiscal-provisions-act-2024-05-12/p-2492181937206913f2ab9310 (cited), various-fiscal-provisions-act-2024-05-12/p-19c777947922027fe031bf38 (cited), various-fiscal-provisions-act-2024-05-12/p-5c7638e7d7931eecfa89dc02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82254ddd-d871-43b6-9091-b0ea3756481f","kind":"financial","title":"Tax credit for employers that raise their contribution to employees' train season tickets to at least 79.3% of the price, for contributions paid from 1 January 2024 to 31 December 2027 (Act of 12 May 2024, arts. 56 to 61)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"referentie-abonnement: een treinabonnement voor de duur van een jaar in tweede klasse;"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever; dit percentage wordt desgevallend beperkt tot 7,5 p.c.t.;"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"de werkgevers die onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"Het belastingkrediet wordt enkel verleend wanneer de verhoogde tussenkomst van de werkgever minstens 79,3 pct. bedraagt."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever die wordt betaald of toegekend aan een werknemer die van dezelfde werkgever een mobiliteitsbudget ontvangt"},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"enkel verleend wanneer de tussenkomst van de werkgever is vastgelegd in een collectieve arbeidsovereenkomst, arbeidsreglement of individuele arbeidsovereenkomst en geldt zonder beperking in de tijd."},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"het bedrag van de tussenkomst van de werkgever die in het betrokken belastbare tijdperk is betaald of toegekend, gedeeld door de verhoogde tussenkomst van de werkgever, en"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"is de tussenkomst van de werkgever in een treinabonnement ten belope van het bedrag van het belastingkrediet dat voor die tussenkomst wordt verleend, niet als beroepskost aftrekbaar."},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-98820bdd8b2f43f17f993f05","quote":"Het gedeelte van het belastingkrediet dat niet kan worden verrekend, wordt terugbetaald indien het tenminste 2,50 euro bedraagt."},{"id":"e10","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2492181937206913f2ab9310","quote":"de nadere regels vastleggen voor het leveren van het bewijs dat aan de voorwaarden voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet is voldaan;"},{"id":"e11","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-19c777947922027fe031bf38","quote":"Dit hoofdstuk is van toepassing op de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027."},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever die ten laste is van een buitenlandse inrichting van de belastingplichtige;"},{"id":"e13","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"verleend voor zover de tussenkomst van de werkgever niet door derden wordt vergoed;"},{"id":"e14","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever in een treinabonnement waarvoor de derde betalersregeling"},{"id":"e15","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"referentietussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een referentie-abonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst of een arbeidsreglement op 31 december 2023, en anderzijds, de prijs van een referentie-abonnement op diezelfde datum"},{"id":"e16","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"het percentage gelijk aan het verschil tussen de referentietussenkomst van de werkgever, met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever"},{"id":"e17","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"tussenkomst van de werkgever: de tussenkomst in een treinabonnement die bij toepassing van artikel 38, § 1, eerste lid, 9°, a, van het Wetboek is vrijgesteld van inkomstenbelastingen, desgevallend beperkt tot de tussenkomst die zou verschuldigd zijn voor een treinabonnement voor dezelfde periode/duur en dezelfde afstand in tweede klasse;"},{"id":"e18","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"verhoogde tussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een treinabonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst op de datum van de betaling of toekenning van de tussenkomst van de werkgever en, anderzijds, de prijs van het referentie-abonnement voor dezelfde afstand op diezelfde datum"},{"id":"e19","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"wat de aan de belasting van niet-inwoners onderworpen belastingplichtigen betreft, enkel verleend voor de tussenkomst van de werkgever die, de toepassing van paragraaf 4 buiten beschouwing gelaten, drukt op de in België behaalde of verkregen inkomsten"}],"actor":{"text":"Private-sector employer subject to the Act of 5 December 1968 on collective labour agreements (and certain listed public companies).","evidenceIds":["e3"]},"action":{"text":"Receives a tax credit, set off against its income tax, with any part that cannot be set off refunded if it is at least EUR 2.50, for the increase of its contribution to employees' train season tickets.","evidenceIds":["e4","e9"]},"conditions":[{"text":"The increased employer contribution reaches at least 79.3% of the price of the reference season ticket (one year, second class) for the same distance, both taken on the date the contribution is paid or granted, and is laid down without time limit in a collective agreement, work rules or individual employment contract.","evidenceIds":["e4","e6","e18"]},{"text":"The King may set how the employer proves that the conditions are met.","evidenceIds":["e10"]}],"exceptions":[{"text":"For a taxpayer subject to the non-resident income tax, the credit is given only for contributions borne by its income obtained in Belgium that is subject to one of the Belgian income taxes named in art. 57. No credit for contributions to employees who receive a mobility budget from the same employer, for contributions borne by a foreign establishment, for season tickets under the third-party payer scheme of the public service contract with the railway operator, or to the extent the contribution is reimbursed by third parties.","evidenceIds":["e5","e12","e13","e14","e19"]}],"timing":[{"text":"Contributions paid or granted from 1 January 2024 to 31 December 2027. The archived chapter gives no credit for contributions paid or granted from 1 January 2028.","evidenceIds":["e11"]}],"quantities":[{"text":"Credit = contribution paid in the period divided by the increased contribution percentage, times the increase percentage (the increased contribution percentage minus the reference contribution percentage, capped at 7.5 points). The contribution counts only in so far as it is exempt from income tax under art. 38, § 1, first paragraph, 9°, a, of the Income Tax Code 1992 and, where applicable, only up to the contribution that would be due for a second-class season ticket for the same period and distance (art. 56, 3°); the part of a contribution to a first-class ticket above that limit gives no credit. The reference contribution is the share of the price of the reference season ticket (one year, second class) that a collective or individual agreement or the work rules imposed on the employer on 31 December 2023, at the price of that date, counted as at least 59.57%. The credited part of the contribution is not deductible as a business expense.","evidenceIds":["e1","e2","e7","e8","e15","e16","e17"]}],"limitations":["Research package rq-7638436b2831e1bbc6578a3ee9f7c8e8 (art. 60 in rq-645dcf00dcd4ad09db88966566de31fb; art. 61 context passage p-19c777947922027fe031bf38).","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments of the Income Tax Code were not verified against the Belgian Official Gazette. The Income Tax Code 1992 itself is not archived in consolidated form, so the amended articles were read only as quoted by this act.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","Proof rules set by the King (art. 60) are not archived.","For Flie: commuting allowances are payroll data; Flie's payroll export does not calculate tax credits.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e11"],"note":"Art. 61: contributions paid or granted from 1 January 2024."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e11"],"note":"Exclusive: art. 61 covers contributions paid or granted up to and including 31 December 2027."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2014-02-11 p-63490c14082e0a2dd21008eb (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-05589211e3b61fe065fc616f (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Checkinatwork
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### rsz-ciao-who p-f4204a25ab33f47b40264dd8 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Werkgevers
Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn. U moet:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats
uw personeel informeren over de registratieprocedure. Uw medewerkers vinden meer informatie over de registratie onder Check in and out at work op het portaal Burger van de sociale zekerheid.
Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-27f47c25ea1f28fe65969d35 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
type Ja een pauze, of aankomst op de werkplaats
"OUT"]
• OUT: einde van een prestatie of begin
van een pauze, of vertrek van de
werkplaats
De werkgever voor wie de aanwezigheid is
geregistreerd. Dit object mag slechts één van deze 2
eigenschappen bevatten:
• enterpriseNumber: string
employer Object Ja <^[0|1]\d{9}$>: het ondernemingsnummer
van de werkgever (Belgische werkgever)
• foreignVatNumber: string <maximale
lengte van 255>: het btw-nummer van de
werkgever (buitenlandse werkgever)
De werkplek waar de aanwezigheid is geregistreerd.
Dit object mag slechts een van deze 2
eigenschappen bevatten:
• coordinates: object: de coördinaten van
de werkplek waar de werker zijn
aanwezigheid registreert (in WGS84-
```

### rsz-checkinatwork-rest-user-guide-1-4 p-fe5cfbc7a705de0acfefcb73 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
de aanwezigheidsregistratie zoals deze is
ingediend door de gebruiker (die dus
gecorrigeerd moet worden)
o errorList: een lijst met fouten die uitlegt
notCreatedPresenceRegistration Object Nee
waarom de aanwezigheidsregistratie niet
is opgeslagen. Elke fout heeft 2
eigenschappen:
▪ errorCode: een technische code,
uniek voor elke fout
▪ errorDescription: een beschrijving
van de fout
Een op deze manier gecreëerde aanwezigheid heeft alle eigenschappen zoals beschreven in het endpoint
‘Read by id’.
Versie 1.4 17
Voorbeeld
Hieronder een voorbeeld van een aanvraag met twee aanwezigheidsregistraties. De eerste is geldig, de
tweede niet.
HTTP POST /presenceRegistrations/registerInBulk
{
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8a6aff4bdc33da07b55825d1 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
"items": [
{
"registrationDate": "2019-08-28T14:15:22Z",
"ssin": "22343312345",
"type": "in",
"employer": {
"enterpriseNumber": "450905686"
},
"placeOfWork": {
"coordinates": {
"longitude": 25.485606,
"latitude": 20.673302
}
},
"contractualRelationshipReference": "1Y1003SQ5VSSZ "
},
{
"registrationDate": "2019-08-28T14:15:22Z",
"ssin": "2299z7777000",
"type": "in",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-149c2db62b2dcc9bdbad8088 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
"employer": {
"enterpriseNumber": "4509056866666"
},
"placeOfWork": {
"coordinates": {
"longitude": 25.485606,
"latitude": 20.673302
}
},
"contractualRelationshipReference": "1Y1ZZZZZZZZZZ"
}
]
}
Versie 1.4 18
Antwoord
[
{
"createdPresenceRegistration": {
"id": 17611,
"registrationDate": "2019-08-28T15:15:22+02:00",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-82ecc5194e6d4e8682a57b67 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
"ssin": "22663312345",
"type": "in",
"employer": {
"enterpriseNumber": "450905686",
"foreignVatNumber": null
},
"placeOfWork": {
"coordinates": {
"longitude": 25.485606,
"latitude": 20.673302
},
"description": null
},
"contractualRelationshipReference": "1Y1003SQ5VSSZ ",
"activity": "cleaning",
"channel": "ws",
"customReference": null,
"status": {
"code": "registered",
"date": "2024-02-27T07:00:33.460412229+01:00"
```

### rsz-checkinatwork-rest-user-guide-1-4 p-49fb52ccdb1b96151cf17087 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
De locatie waar de aanwezigheid is vastgelegd. Dit object mag
slechts één van deze 2 eigenschappen bevatten:
• coordinates: object: de coördinaten van de locatie waar de
werker zijn aanwezigheid registreert (in het WGS84-
formaat)
o longitude: number: de lengtegraad van de coördinaten (X)
placeOfWork Object o latitude: number: de breedtegraad van de coördinaten (Y)
• address : objet :het adres van de werkplaats. Gebruik geen
afkorting.
o postcode : string : postcode
o municipaltyName : string : gemeente
o streetName : string : straatnaam
o houseNumber : string : huisnummer
o boxNumber : string : busnummer
contractualRelatio string <^[A-HJ- De referte aangifte (Catena) van het contract tussen de
nshipReference NP-Z0-9]{13}$> klant/opdrachtgever en de aangever
activitySector string Activiteitssector in de Catena aangifte
Versie 1.4 22
activity string Beschrijft het type activiteit dat door de werker is uitgevoerd
(deprecated)
```

### rsz-checkinatwork-rest-user-guide-1-4 p-963066add3c6fc45e4516cf0 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Het kanaal waarmee de aanwezigheid is geregistreerd:
• MOBILE_URL
channel string • MOBILE_MANUAL
• WS
• WEB_APP
Aanpasbare referentie om de integratie eventueel te
customReference string vergemakkelijken (dit maakt het bijvoorbeeld mogelijk om een link
te behouden met de technische ID van de bronapplicatie)
De status van de aanwezigheid. Dit object heeft 2 eigenschappen:
• code: de code van de huidige status van de aanwezigheid:
o REGISTERED
status Objet o EDITED
o CANCELLED
• date: de datum waarop de status voor het laatst is
gewijzigd
De geldigheid van de aanwezigheid:
• pending
validity Object • failed
• validated
Bevat een lijst van alle opmerkingen die zijn berekend voor deze
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a6fa78d031cc1e93c81e98a8 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
aanwezigheid. Een object ‘opmerking’ heeft de volgende
eigenschappen:
Lijst van
• code: de unieke code van de opmerking
remarks objecten
• labels:
‘opmerking’ o nl: de naam van de opmerking in het Nederlands
o fr: de naam van de opmerking in het Frans
o de: de naam van de opmerking in het Duits
o en: de naam van de opmerking in het Engels
Versie 1.4 23
Voorbeeld
Aanvraag
HTTP GET /presenceRegistrations/17053
Antwoord
{
"id": 17053,
"registrationDate": "2024-01-30T13:58:53.774+01:00",
"ssin": "22663312345",
"type": "in",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-72d2900149a602f020d34ae8 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
},
"validity": "pending",
"remarks": []
},
"notCreatedPresenceRegistration": null
},
{
"createdPresenceRegistration": null,
"notCreatedPresenceRegistration": {
"presenceRegistrationSubmitted": {
"id": null,
"registrationDate": "2019-08-28T14:15:22Z",
"ssin": "22663312345",
"type": "in",
"employer": {
"enterpriseNumber": "4509056866666",
"foreignVatNumber": null
},
"placeOfWork": {
"coordinates": {
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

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

### rsz-checkinatwork-employer-management-guide p-57d2e169f9a9f57df615304c (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
formulier en zijn niet aanpasbaar.
8
Het volstaat om de reden van de aanvraag in te vullen en het formulier in te dienen. Het is
ook mogelijk om een bijlage bij te voegen.
N.B.: 30 dagen na de registratiedatum verdwijnt de enveloppe en is het niet meer mogelijk
om nog een aanpassing te vragen. Voorlopig kan er enkel een aanpassing gevraagd worden
van het KBO- en/of AVW-nummer.
• Status van de registratie (rechts bovenaan de kaart):
o ‘Gecreëerd/geregistreerd’ (vóór de asynchrone verwerking)
o ‘Gevalideerd: de asynchrone controles werden uitgevoerd en er werden geen
opmerkingen vastgesteld
o ‘Geannuleerd’: de registratie werd geannuleerd door de RSZ
o ‘Te verifiëren’: de asynchrone controles werden uitgevoerd en er werd minstens één
opmerking geïdentificeerd. De details van de opmerkingen zijn beschikbaar in de
open geplooide kaart
• ID CIaO: de technische identificatiecode van de registratie in CIaO
9
• ID CAW: de technische identificatiecode van de registratie in CAW (ofwel het ID van de
registratie in kwestie als het de eerste IN is, ofwel de identificatie van de eerste IN als het
een andere IN of OUT betreft)
```

### rsz-checkinatwork-employer-management-guide p-06c0791c2bea35da128390bb (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
• Kanaal:
o ‘Mobiel/ URL’ als de registratie werd gedaan via het scannen van de QR-code
o ‘Mobiel/ Manueel’ als de registratie werd gedaan via de applicatie zonder het
scannen van de QR-code
o ‘Webservice (WS)’ als de registratie werd gedaan via een web service (badgelezer)
o ‘Web App Management’ als de registratie werd gedaan via CIaO Management
• ID van de aangever:
o INSZ-nr. van de persoon die de registratie gedaan heeft (ingeval dit werd gedaan
door een werknemer)
o ID van de webservice voor de registraties gedaan via een webservice
o Melding ’RSZ’ als het over een actie van een RSZ-medewerker gaat
• Registratie-uur: tijdstip waarop de registratie werd gedaan in CIaO
• Werkplaats: als dit manueel werd ingevoerd of Werkplaats : als het adres werd
berekend op basis van gps-coördinaten
• Naam van de klant: naam van de opdrachtgever in de aangifte van werken. Als de naam van
de klant niet kan worden opgehaald (ingeval de aangifte van werken niet bestaat voor deze
entiteit), verschijnt de melding ‘niet gekend’.
• Opmerkingen: alle aandachtspunten van de registratie
• Geannuleerd door: wanneer een registratie werd geannuleerd, kan men zien wie dit gedaan
heeft
```

### rsz-checkinatwork-employer-management-guide p-2b458b21a664c2ec736d8024 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Volgende acties zijn mogelijk in de tabel:
• Het icoon : laat de gebruiker toe om een export van de registraties te maken,
• Sorteren: via het betreffende icoon.
• Filteren: om de getoonde gegevens te verfijnen. De filter wordt op alle resultaten
uitgevoerd.
10
• Detail weergeven (1) / verbergen (2): om het detail van een lijn met prestaties weer te
geven/te verbergen.
Onderaan de tabel ziet de gebruiker het aantal resultaten dat overeenkomt met de zoekcriteria (1).
Door op de paginanummers of pijlen (2) te klikken, gaat men van de ene pagina naar de andere.
Weergave van de historiek van een registratie
In het menu ’Prestaties’, in ’Overzicht van de prestaties’, kan de gebruiker de lijn ( ) van de
geselecteerde registratie openen om de details ervan te raadplegen. Wanneer de geselecteerde lijn
is geopend, wordt een ’kaart’ met de details weergegeven voor elke geregistreerde prestatie (IN en
OUT).
11
Onderaan de kaart heeft men de mogelijkheid om de historiek ( ’Informatie over de oorspronkelijke
registratie’) van de registratie te raadplegen.
Zodra de historiek is open is geplooid, verschijnt de oorspronkelijke kaart van de registratie op een
grijze achtergrond. Als deze registratie zelf een kopie is van een oorspronkelijke registratie, verschijnt
```

### rsz-checkinatwork-employer-management-guide p-61d8dc52a7a42d62326094d6 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Check In and Out at Work
(CIaO Management)
Gebruikershandleiding voor werkgevers
1
Inhoudsopgave
Onlinedienst Check In and Out at Work .................................................................................................. 3
Authenticatie ........................................................................................................................................3
Prestaties ............................................................................................................................................. 4
Consultatie .......................................................................................................................................... 6
Tabel met de prestaties ................................................................................................................... 7
Weergave van de historiek van een registratie............................................................................. 11
Opzoeking ...................................................................................................................................... 13
Export ............................................................................................................................................ 14
Onderaanneming............................................................................................................................... 15
Visualisatie van de keten van onderaanneming ........................................................................... 17
Onderaannemer zonder KBO/BTW-nr .......................................................................................... 18
Onderaannemer die meerdere keren voorkomt in de keten van onderaanneming .................... 18
Registratiefout (Overflow)............................................................................................................. 19
Export van de keten van onderaanneming ................................................................................... 19
2
```

### rsz-checkinatwork-employer-management-guide p-7a6651e43bf44eb723ac8a33 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Onlinedienst Check In and Out at Work
CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de
schoonmaaksector.
Via die onlinedienst kunnen werknemers, zelfstandigen, uitzendkrachten en stagiaires zelf hun
aanwezigheid op de werkplek in realtime registreren.
De applicatie CIaO Management laat zowel werkgevers als de RSZ toe om de registraties van
werknemers te raadplegen en te beheren.
Authenticatie
Wanneer een werkgever naar de onlinedienst CIaO Management gaat, wordt hij naar de
authenticatiepagina geleid.
Om zich te authenticeren, klikt hij op ‘Onderneming’ en vervolgens volgt hij de stappen om zich aan
te melden.
3
Eenmaal geauthenticeerd, wordt hij doorgestuurd naar het scherm waar de registraties kunnen
worden geraadpleegd.
Prestaties
Wanneer een gebruiker zich aanmeldt, wordt hij standaard naar het menu ’Prestaties’ geleid. De
werkgever ziet de registraties van de huidige dag die gelinkt zijn aan zijn onderneming of zijn
onderaannemers.
4
```

### rsz-checkinatwork-employer-management-guide p-22a7fc9a1fe8fc55b1ac4e79 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Rechtsboven bevindt zich de volgende informatie:
• Versie: versienummer en -datum van de applicatie
• Hulp nodig? URL naar de officiële site van de RSZ
• Notificaties: als werkgever kan u uw lijst met notificaties raadplegen door op de knop te
klikken. De meldingen bevatten informatie over wijzigingen die de RSZ heeft aangebracht in
een of meer van uw registraties. De wijzigingen kunnen betrekking hebben op het
ondernemingsnummer, het aangifte van werken-nummer of beide. Via de knop
kan u de gewijzigde registratie bekijken. U kan het bericht ook als gelezen markeren
of deze actie uitvoeren voor al uw meldingen .
Als het KBO-nummer aangepast wordt dan is de registratie enkel zichtbaar in de lijst met
prestaties van de nieuwe onderneming en niet meer in die van de onderneming waarvoor de
registratie oorspronkelijk gedaan werd.
• Taal: de door de gebruiker gekozen taal (de gebruiker heeft de mogelijkheid om de taal te
wijzigen: FR - NL - DE - EN).
N.B.: Als de taal wordt gewijzigd nadat een zoekopdracht werd uitgevoerd, blijven de
zoekfilters behouden.
• Icoon met de initialen van de onderneming: wanneer men op het icoon klikt, ziet men
‘Onderneming’ (profiel waarmee men aangemeld is) en de naam van de onderneming
waarvoor men zich heeft aangemeld. De gebruiker heeft ook de mogelijkheid om zich af te
melden.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### royal-decree-2014-02-11 p-9fb7cf3eb66de4358913f285 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 18. Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014.
De artikelen 11 en 12 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaats treden in werking op 1 oktober 2014.
```

### royal-decree-2014-02-11 p-9342c090af67c0d91705f7d1 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 19. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-2014-02-11 p-0b0c73c734c4188d398d4119 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 10. Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd met behulp van een andere automatische registratiewijze in de zin van artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996. De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen.
De gegevens die in het kader van een anticipatieve registratie worden meegedeeld dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs. Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben.
```

### royal-decree-2014-02-11 p-85048cb9293701581ed907fe (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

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

### royal-decree-2014-02-11 p-824bdc24b496b64eb80dec5e (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 12.De verschillende aannemers of onderaannemers die een beroep doen op een onderaannemer die betrokken zijn bij een arbeidsplaats die naar haar omvang onder het toepassingsgebied van de aanwezigheidsregistratie valt, dienen hun onderaannemers contractueel te wijzen op hun verplichting om alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren alsook op hun verplichting om deze gegevens naar de gegevensbank door te sturen, en dit door hen te wijzen op [1 de bepalingen van de artikelen 28 en 32 van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG]1 en door zich er zelf toe te verbinden alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren en deze door te sturen naar de gegevensbank van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
----------
(1)<KB 2022-11-22/05, art. 2, 002; Inwerkingtreding : 29-12-2022>
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-4717a5e587848c87d19fb144 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-eefa8d21888b7ebcdd0a1e58 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-7d46518d74d570e5539cca33 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
eigenschap de aanwezigheidsregistratie zoals deze door de gebruiker is
ingediend. Deze aanwezigheid bevat dus één (of meerdere) fout(en),
beschreven in de eigenschap ‘errorList’.
▪ ‘errorList’: bevat een lijst met fouten die de redenen beschrijven waarom de
registratie niet kon worden aangemaakt. Het is dus nodig om de vermelde
fouten te corrigeren en alleen de foutieve aanwezigheden opnieuw in te
dienen.
Versie 1.4 9
o 400, 401, 403 …: De server kan het verzoek niet verwerken. De oorzaak ligt bij de Client. Er
kunnen twee oorzaken zijn:
▪ Non-conformiteit met openAPI. Enkele voorbeelden zijn:
▪ Het NISS-nummer heeft niet het juiste formaat.
▪ Voorbeeld van foutcode wanneer een extra cijfer aan het einde
van een NISS toegevoegd wordt : "[Path '/items/0/ssin']
ECMA 262 regex \"^\\d{11}$\" does not match input string \"904101
963209\"" .
▪ Betekenis : een NISS-nummer moet altijd exact 11 tekens hebben
(nvdr : in dit voorbeeld zijn er 12 tekens).
▪ De referte aangifte (Catena) heeft niet het juiste formaat.
▪ Voorbeeld van foutcode wanneer er 2 streepjes zijn toegevoegd aan
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c8d11dd9ba88f9340595c091 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-eddac79f3e0d35030fcc88b6 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-dbd65c389457370263d6b869 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-8570e9f1a7a71062027cf3ef (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-10ac2734eda6b523211c7270 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c)

```text
overschreden
CIAO_33 Geen Limosa voor INSZ-BIS
CIAO_35 Dienst geocoding niet beschikbaar
CIAO_36 GPS-coördinaten niet correct
CIAO_37 Adres niet verifieerbaar wegens ontbrekende
informatie
CIAO_38 Adres kan niet bepaald worden op basis van het
ingegeven adres
Batchverwerking
Een batchverwerkingssysteem wordt dagelijks uitgevoerd en herberekent de opmerkingen voor
aanwezigheidsregistraties met de validiteit FAILED. Elke dag zal de batch alle opmerkingen opnieuw
berekenen op de volgende datums:
Als D de datum is waarop de batch wordt uitgevoerd:
• D - 1 (opmerkingen van de vorige dag)
• D - 7 (opmerkingen aangemaakt 1 week geleden)
• D - 30 (opmerkingen aangemaakt 1 maand geleden)
• D - 90 (opmerkingen aangemaakt 3 maanden geleden)
Versie 1.4 13
Om onnodige belasting van de dienst te vermijden wordt aanbevolen de registraties enkel te raadplegen op
momenten waarop een herberekening van de opmerkingen kan plaatsvinden.
```

### rsz-checkinatwork-procedures-v5 p-9261597446c6e84e22dc01ae (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Check In and Out at Work: Procedures bij technisch defect, nalatigheid
en vergissing
Onderstaande procedures geven weer wat ondernemingen moeten doen bij de volgende situaties:
1. De werknemer is in de onmogelijkheid om aanwezigheidsregistraties uit te voeren wegens
een technisch defect.
2. De werknemer is vergeten om de aanwezigheidsregistratie uit te voeren.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of de werkgever ziet
opmerkingen in de onlinedienst.
1. De werknemer is niet in de mogelijkheid om aanwezigheidsregistraties uit te
voeren wegens een technisch defect
Oorzaak van het technische probleem Oplossing
Softwareleverancier (Track & Trace, Contacteer eerst de leverancier of de
badgelezer, ERP-planningstool …) of het IT- onderneming/werkgever om samen met hen
systeem van de onderneming/werkgever een oplossing te zoeken.
Externe derde partij (leverancier van U hoeft niets te doen en de medewerker hoeft
internetverbinding, telefoonoperator, geen aanwezigheidsregistratie meer uit te
energieleverancier ...) voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft
```

### rsz-checkinatwork-procedures-v5 p-b76043a35b1691c05c290d6d (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
beschikbaar. geen aanwezigheidsregistratie meer uit te
voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De medewerker is de smartphone vergeten of In dat geval kan er geen
de batterij is leeg. aanwezigheidsregistratie gebeuren. De
betrokken persoon riskeert een sanctie bij een
mogelijke controle.
1
CIaO – Procedure v5.0
Gedetailleerde procedure
1. Als medewerkers zich registreren via een systeem dat afkomstig is van een
softwareleverancier (Track & Trace, badgelezer, ERP-planningstool ...), neem dan eerst
contact op met uw leverancier. Ga na of het probleem niet veroorzaakt wordt door de
software en of de leverancier het kan oplossen. Als het probleem veroorzaakt wordt door de
software en uw leverancier kan het niet verhelpen, gaat u over naar stap 2.
2. Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen
(onlinedienst via desktop of mobiel). Bent u een onderaannemer? Bespreek dan op
voorhand, wanneer u met uw medecontractant afspraken maakt over het registratiemiddel,
dat het kanaal kan wijzigen wanneer het afgesproken middel niet bruikbaar blijkt te zijn.
```

### rsz-checkinatwork-procedures-v5 p-247a43fafc1c1c262ba9acf9 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of
door middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur
(bijvoorbeeld: elektriciteitspanne, internet buiten dienst ...), dan zijn de medewerkers
vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren. De reden
die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd
worden door de bevoegde diensten. Eens het technisch defect verholpen is, moeten de
medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)
registreren.
2. De werknemer is vergeten de aanwezigheidsregistratie uit te voeren
In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet
worden.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of u ziet
opmerkingen in de onlinedienst
Onderstaande tabel geeft alle opmerkingen weer die de onlinedienst Check In and Out at
Work kan genereren. U kunt die in de onlinedienst consulteren.
Raadpleeg de tabel om te weten welke actie u bij welke opmerking moet ondernemen. Slechts
in enkele gevallen kan u aan de RSZ een aanpassing van registraties aanvragen, door het
invullen van het webformulier waar in de tabel naar wordt verwezen.
2
CIaO – Procedure v5.0
```

### rsz-checkinatwork-procedures-v5 p-7844157eba2b4cd8fa7607ba (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Tabel met opmerkingen, oorzaken en acties
Opmerking in de onlinedienst Oorzaak van de opmerking Te ondernemen actie
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
1. Er bestaat geen relatie tussen
aangifte ingediend, of de aangifte of pas ze aan. Is dat
de werknemer en de
werknemer registreerde zich niet het geval, dan registreerde
onderneming
voor de verkeerde de werknemer zich voor de
onderneming. verkeerde onderneming. Meld
deze situatie binnen de 30
dagen via het webformulier.
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
2. De relatie tussen de
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### cleaning-attendance-royal-decree-2024 p-c33a7a892909be8feb206fc3 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Artikel 1. De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022 evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### cleaning-attendance-royal-decree-2024 p-5970ab0a19f991b3d6ce4724 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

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

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### beswic-check-out-at-work-2026-10-09 p-2dba88609328825894a05e79 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Van Check In at Work naar Check Out at Work
De wettelijke basis van de verplichte aanwezigheidsregistratie werd gelegd door de wet van 8 december 2013, die de bepalingen inzake elektronische aanwezigheidsregistratie invoegde in de welzijnswet van 4 augustus 1996. De praktische modaliteiten werden vervolgens vastgelegd in het Koninklijk besluit van 11 februari 2014 tot uitvoering van de betrokken artikelen van de welzijnswet. Hierdoor werd de elektronische registratie verplicht voor personen die werkzaamheden uitvoeren op bepaalde tijdelijke of mobiele bouwplaatsen.
Van 1 april 2014 tot en met 29 februari 2016 was dit verplicht vanaf een totale werfwaarde van 800.000 euro. Vanaf 1 maart 2016 werd dit verlaagd naar 500.000 euro.
```

### beswic-check-out-at-work-2026-10-09 p-b278fda4a3de262f73aafe01 (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Programmawet van 30 mei 2026 en uitvoeringsbesluit
Met de Programmawet van 30 mei 2026 heeft de federale wetgever het systeem grondig hervormd. Titel 6, hoofdstuk 1, artikelen 124 tot 131 van deze wet voeren een verplichte IN- én OUT-registratie in voor werken in onroerende staat. Hierdoor wordt niet alleen geregistreerd wanneer iemand een werf betreedt, maar ook wanneer die persoon de werf verlaat. Met deze artikelen worden de welzijnswet en het Sociaal Strafwetboek aangepast.
Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats. De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft. Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is.
De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026. Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie. Het besluit zorgt er onder meer voor dat de terminologie van de regelgeving wordt afgestemd op de wijzigingen uit de Programmawet en operationaliseert de nieuwe verplichting tot registratie bij het verlaten van de bouwplaats.
De maatregel past binnen het bredere federale beleid inzake de bestrijding van sociale fraude en moet tegelijk bijdragen tot een betere kennis van wie zich op elk moment op een bouwplaats bevindt, wat ook vanuit het oogpunt van veiligheid en noodsituaties een belangrijke meerwaarde biedt.
```

### beswic-check-out-at-work-2026-10-09 p-04779ecbd71dc9f6868c6033 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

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
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-044d3d5d-9b3b-40a7-aaef-0f956da3c60c, lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa, lk-7442d84b-41b5-41b2-8ae8-7354cb707ee8)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### royal-decree-2014-02-11 p-71cb68001458447a03c3279a (context by lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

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

### royal-decree-2014-02-11 p-83d021b5b8f853768ab857b0 (cited by lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Art. 4. De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### royal-decree-2014-02-11 p-b17d1eb01de7807d48c45c01 (context by lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Art. 5. Bij ontvangst van de in de artikelen 7 en 8 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt voornoemde Rijksdienst een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, of naar de andere registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-3f238f838f8bc4529a23abea (context by lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen, gewijzigd bij het koninklijk besluit van 22 november 2022, worden de woorden "de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden" vervangen door de woorden "passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG".
```

### liantis-checkinatwork-postponement-2026-09-11 p-f6c14bf57f398e5839c4c493 (context by lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Waarom dit uitstel?
Volgens de RSZ is het uitstel bedoeld om voldoende tijd te bieden voor de verdere ontwikkeling en uitrol van de nodige toepassingen en om ondernemingen de kans te geven zich praktisch voor te bereiden op de nieuwe verplichtingen.
```

### liantis-checkinatwork-postponement-2026-09-11 p-7f9e5914699349f4138ce20a (cited by lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Wat betekent dit voor werkgevers?
Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing. Werkgevers, aannemers en onderaannemers krijgen zo drie maanden extra om hun registratieprocessen, interne afspraken en eventuele technische oplossingen af te stemmen op de nieuwe IN- en OUT-registratieverplichting. Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden.
```

### liantis-checkinatwork-postponement-2026-09-11 p-b9e15aa6f19403b036ecdf39 (context by lk-09e1b6cd-088d-48ca-b01e-dbe5e0d9f4dc, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### rsz-checkinatwork-who-registers p-5ae4797c472da929137286c8 (context by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Werknemers
Werknemers moeten zich ervan verzekeren dat hun aanwezigheid op de werkplaats geregistreerd is. Zij kunnen:
zichzelf registreren, als dat zo afgesproken is met de werkgever, of
de registratie door hun werkgever consulteren en nakijken.
```

### rsz-checkinatwork-who-registers p-38872d2e908bcb3b8ed23e19 (cited by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592)

```text
Zelfstandigen
Zelfstandigen die als onderaannemer bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of activiteiten in de vleessector uitvoeren, moeten worden geregistreerd. De regels die gelden voor werknemers gelden ook voor hen. Zij spreken met hun medecontractanten af wie de registratie doet. Zij kunnen:
zichzelf registreren, als dat zo afgesproken is met de opdrachtgever, of
de registratie door hun opdrachtgever nakijken in de onlinedienst Checkinatwork.
```

### rsz-checkinatwork-who-registers p-ece70ab99569aedae306df63 (context by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592)

```text
Interimwerknemers
Voor de melding van werken 30bis is het uitzendbureau onderaannemer van de onderneming die van de interimwerknemers gebruik maakt.
De onderneming die van de interimwerknemer gebruik maakt, moet zijn aanwezigheid aangeven. De band tussen de werknemer zelf, het uitzendbureau en de onderneming die van de interimwerknemer gebruikt maakt, wordt vastgesteld op basis van de Dimonagegevens van de werknemer.
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-937f57b53049c12c6c380756 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### withholding-exemption-amendment-royal-decree-2024-12-20 p-2a18768ecc7480fcd23b5f2e (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### withholding-exemption-amendment-royal-decree-2024-12-20 p-b3345a16e9a0b9bd58730c9c (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### various-fiscal-provisions-act-2024-05-12 p-18ce0a54a1e4769fa28bdb6b (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 65. Artikel 154bis, vierde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
```

### various-fiscal-provisions-act-2024-05-12 p-1a43f4d596ed6eebfcecb89d (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 66. Artikel 2751, achtste lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje."
```

### various-fiscal-provisions-act-2024-05-12 p-02ad4c95f890cf73374f1ce0 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 67. Deze titel treedt in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.
TITEL 5. - WIJZIGINGEN AAN DE VRIJSTELLING VAN DOORSTORTING VAN BEDRIJFSVOORHEFFING VOOR PLOEGENARBEID
```

### itc-royal-decree-annex-iiibis-historical p-fdf04d67218e38d0a9377643 (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### itc-royal-decree-annex-iiibis-historical p-c6f0ff5b4d0f53e88c0f72a8 (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### itc-royal-decree-annex-iiibis-historical p-5c34e9d08aa3fbd1f28ee646 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwerkwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92)
83 overwerk - wegen- of spoorwerkwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '51', '52', '55', '58' of '59', wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44' of '45';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.
Bijlage IIIbis, 77, treedt in werking op 10.01.2025 en is van toepassing op de vanaf 01.08.2021 betaalde of toegekende bezoldigingen (art. 2 en 4, eerste lid, KB 20.12.2024 - B.S. 31.12.2024; Numac: 2024011886)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
```

### circular-2024-c-6-overtime p-96ff18537ce9e0515a2e20a0 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
III. Vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk
```

### circular-2024-c-6-overtime p-82caa5076a80b53bea13fa02 (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
A. Algemeen
20. Wat de vrijstelling van doorstorting van bedrijfsvoorheffing betreft, voorzien de W 12.12.2021 en de W 31.07.2023 voor de werkgevers eveneens een tijdelijke verhoging van het maximum aantal overuren met overwerktoeslag van 130 naar 180 uren.
21. Deze maatregel is van toepassing op de bezoldigingen die in 2021, 2022, 2023, 2024 en 2025 worden betaald of toegekend en geldt voor de werkgevers uit alle sectoren behalve de sectoren waarvoor reeds een permanente verhoging bestaat (zie nr. 25).
22. Voor de bezoldigingen die in 2021 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.07.2021 (zie ook nummers 26 e.v.).
Voor de bezoldigingen die in 2025 worden betaald of toegekend, geldt die verhoging slechts tot en met 30.06.2025 (zie ook nummers 31 e.v.).
23. Om aanspraak te maken op deze tijdelijke verhoging moet de werkgever voor de maanden of kwartalen waarin deze 50 bijkomende overuren werden betaald een tweede aangifte in de bedrijfsvoorheffing indienen met vermelding van de code 58 (voor overuren met een wettelijke overwerktoeslag van 50 of 100 %) en/of de code 59 (voor overuren met een wettelijke overwerktoeslag van 20 %) (7).
(7) Art. 1 en 2 van het koninklijk besluit van 17.12.2021 tot wijziging van de bijlage IIIbis van het KB/WIB 92 op het stuk van de vrijstelling van doorstorten van bedrijfsvoorheffing als bedoeld in artikel 2751 van het WIB 92 (BS 24.12.2021 – Numac: 2021034399).
Voor de eerste 130 overuren moet de werkgever de codes 44 en/of 45 gebruiken. Bijgevolg mag de werkgever de codes 58 en/of 59 enkel gebruiken om een vrijstelling van doorstorting van bedrijfsvoorheffing voor de 50 bijkomende overuren te bekomen.
24. Aangezien deze tijdelijke verhoging pas ingaat vanaf 01.07.2021 en geldt tot en met 30.06.2025 is het belangrijk om in de nominatieve lijst bedoeld in punt I van de bijlage IIIter van het KB/WIB 92 goed bij te houden gedurende welke periode van het jaar de werknemer overwerk heeft gepresteerd.
25. De bestaande permanente verhoging naar 360 uren voor de horecasector blijft bovendien behouden, evenals de permanente verhoging naar 180 uren voor de bouwsector indien bij de uitvoering van het werk wordt gebruik gemaakt van een elektronisch aanwezigheidsregistratiesysteem.
Om aanspraak te maken op deze permanente verhoging moet de werkgever in zijn tweede aangifte in de bedrijfsvoorheffing, net zoals vroeger, naargelang het geval de code 55 (voor de horecasector) of de codes 51 en/of 52 (voor de bouwsector) vermelden.
Ook hier mag de werkgever deze codes enkel gebruiken om een vrijstelling van doorstorting van bedrijfsvoorheffing voor naargelang het geval de 230 bijkomende overuren (voor de horecasector) of de 50 bijkomende overuren (voor de bouwsector) te bekomen.
Voor de eerste 130 overuren blijven de codes 44 en/of 45 in gebruik.
De bijkomende overuren in het kader van de permanente verhoging voor de bouwsector en de bijkomende overuren in het kader van de tijdelijke verhoging voorzien in de W 12.12.2021 en de W 31.07.2023 mogen samen niet meer bedragen dan 50 uren.
```

### circular-2024-c-6-overtime p-6ed6786922d758fdb28c3844 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
B. Bezoldigingen betaald of toegekend in 2021
26. Voor de bezoldigingen die in 2021 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.07.2021.
Concreet betekent dit dat het bijkomend contingent van 50 overuren waarvoor een vrijstelling van doorstorting van bedrijfsvoorheffing aan de werkgever kan worden verleend, gepresteerd moet worden in de periode van 01.07.2021 tot en met 31.12.2021. Het is de bedoeling dat werknemers in de tweede helft van 2021 bijkomend nog 50 fiscaal gunstige overuren kunnen presteren, ook wanneer ze reeds meer dan 130 overuren zouden gepresteerd hebben in de eerste helft van 2021.
27. De vrijstelling van doorstorting van bedrijfsvoorheffing geldt in 2021 enkel voor de eerste 130 uren (indien enkel overwerk gepresteerd vóór 01.07.2021) of de eerste 180 uren (indien overwerk gepresteerd na 01.07.2021) die de werknemer als overwerk heeft gepresteerd. Om te bepalen of het om de eerste 180 overuren in 2021 gaat, tellen de uren overwerk gepresteerd in de eerste helft van 2021 voor maximum 130 uren mee. De werkgevers moeten dus geen rekening houden met de overuren die boven het contingent van 130 uren werden gepresteerd in de eerste helft van 2021 om de eerste 180 overuren in 2021 te bepalen.
Voorbeelden
28. Wanneer een werknemer (die niet werkt in de horeca of bij een werkgever die werken in onroerende staat verricht en gebruik maakt van een elektronisch aanwezigheidsregistratiesysteem) tijdens de periode van 01.01.2021 tot en met 30.06.2021 150 overuren heeft gepresteerd, zullen er voor die periode slechts 130 van de 150 overuren in aanmerking komen voor de vrijstelling van doorstorting van bedrijfsvoorheffing bij de werkgever.
De werkgever gebruikt voor de maanden of kwartalen waarin deze eerste 130 overuren werden betaald de codes 44/45 in de tweede aangiften in de bedrijfsvoorheffing.
In de periode van 01.07.2021 tot en met 31.12.2021 mag de werknemer dan nog bijkomend 50 overuren presteren die recht geven op de vrijstelling van doorstorting van bedrijfsvoorheffing. De werkgever gebruikt voor de maanden of kwartalen waarin deze 50 bijkomende overuren werden betaald de codes 58/59 in de tweede aangiften in de bedrijfsvoorheffing.
29. Wanneer diezelfde werknemer tijdens de periode van 01.01.2021 tot en met 30.06.2021 daarentegen 100 overuren heeft gepresteerd, dan mag hij in periode van 01.07.2021 tot en met 31.12.2021 nog 80 overuren presteren die recht geven op de vrijstelling van doorstorting van bedrijfsvoorheffing bij de werkgever, namelijk nog 30 overuren van het basiscontingent van 130 overuren en 50 overuren van het bijkomend contingent.
De werkgever gebruikt voor de maanden of kwartalen waarin deze eerste 130 overuren, nl. de 100 overuren gepresteerd vóór 01.07.2021 en de 30 overuren gepresteerd na 01.07.2021, werden betaald de codes 44/45 in de tweede aangiften in de bedrijfsvoorheffing.
Voor de maanden of kwartalen waarin deze 50 bijkomende overuren werden betaald, gebruikt hij de codes 58/59 in de tweede aangiften in de bedrijfsvoorheffing.
30. Een werknemer presteert in 2021 de volgende overuren met overwerktoeslag:
- in de maanden januari, februari en september 2021: telkens 20 overuren in de bouwsector op een werf met elektronisch aanwezigheidsregistratiesysteem
- in de maanden maart en mei 2021: telkens 30 overuren in de bouwsector op een werf zonder elektronisch aanwezigheidsregistratiesysteem
- in de maand april 2021: 30 overuren in de bouwsector waarvan de helft op een werf met elektronisch aanwezigheidsregistratiesysteem
- in de maanden juni, juli en augustus 2021: telkens 20 overuren in de bouwsector waarvan de helft op een werf met elektronisch aanwezigheidsregistratiesysteem
- in oktober 2021: 20 overuren in de bouwsector op een werf zonder elektronisch aanwezigheidsregistratiesysteem
- in november 2021: 10 overuren in de bouwsector op een werf met elektronisch aanwezigheidsregistratiesysteem.
In totaal maakt dit 240 overuren waarvan 115 overuren op een werf met elektronisch aanwezigheidsregistratiesysteem. Alle overuren worden betaald in de maand van prestatie.
De werkgever is een maandaangever en kan in 2021 slechts voor de eerste 180 overuren de vrijstelling van doorstorting van bedrijfsvoorheffing bekomen. Hiervoor moet hij voor de onderstaande maanden tweede aangiften in de bedrijfsvoorheffing indienen met vermelding van:
```

### circular-2025-c-53-overtime p-5e0b9585eccf76116d2ac8ce (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
II. Belastingvermindering met betrekking tot overwerk dat recht geeft op een overwerktoeslag – inkomstenjaar 2025, aanslagjaar 2026
4. Wat deze belastingvermindering bij de werknemer betreft, was aanvankelijk een tijdelijke verhoging van het aantal fiscaal voordelige overuren van 130 naar 180 uren voorzien tot en met 30.06.2025.
5. Concreet betekende dit voor het inkomstenjaar 2025 dat de werknemer in de periode van 01.01.2025 tot en met 30.06.2025 eerst het basiscontingent van 130 overuren moest presteren alvorens hij voor diezelfde periode aanspraak kon maken op het bijkomend contingent van 50 overuren. Een werknemer die op 30.06.2025 nog geen 130 uren overwerk had gepresteerd (en die niet werkte in sectoren waarvoor een permanente verhoging bestaat), viel terug op het maximum van 130 overuren voor het volledige inkomstenjaar 2025.
6. Nu die tijdelijke verhoging van het aantal fiscaal voordelige overuren door de PW 18.07.2025 is verlengd tot 31.12.2025, is het bovenstaande niet langer correct (7). Voor het volledige inkomstenjaar 2025 geldt dus een maximum van 180 fiscaal voordelige overuren, ongeacht op welk moment in 2025 deze overuren zijn gepresteerd.
(7) Daarom zijn de randnummers 11 tot en met 13 en 17 van de vermelde circulaire 2024/C/6 van 18.01.2024 niet langer van toepassing.
7. Deze verlenging van de tijdelijke verhoging geldt voor alle sectoren, behalve voor de sectoren waarvoor reeds een permanente verhoging bestaat van 180, 280 of 360 uren (8).
(8) Zie art. 154bis, vierde en vijfde lid, WIB 92.
8. De belastingvermindering voor overwerk wordt ook in de bedrijfsvoorheffing verrekend. Voor de toepassing van de bedrijfsvoorheffing wordt dan ook rekening gehouden met deze verlenging van de tijdelijke verhoging van het aantal fiscaal voordelige overuren (9).
(9) Zie toepassingsregels 45.2 en 111.2 van de bijlage III van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 (KB/WIB 92), zoals vervangen bij KB 12.12.2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (BS 18.12.2024, Ed. 2 - Numac: 2024011273), van toepassing op de bezoldigingen die vanaf 01.01.2025 worden betaald of toegekend, en laatst gewijzigd door het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 - Numac: 2025005810).
9. De belastingvermindering voor overwerk wordt automatisch berekend op grond van de gegevens vermeld in de aangifte in de inkomstenbelasting, overgenomen van de inkomstenfiches 281.10. In tegenstelling tot hetgeen werd vermeld in het randnummer 17 van de vermelde circulaire 2024/C/6 van 18.01.2024 zal er voor het inkomstenjaar 2025 op de fiche 281.10 dus geen onderscheid meer moeten worden gemaakt naargelang de overuren werden gepresteerd tot en met 30.06.2025 of vanaf 01.07.2025 (10).
(10) Zie randnummer 6.
```

### circular-2025-c-53-overtime p-64022ffa2d68e2168d9361b5 (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
III. Vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk dat recht geeft op een overwerktoeslag – bezoldigingen betaald of toegekend in 2025
10. Wat de vrijstelling van doorstorting van bedrijfsvoorheffing betreft, was aanvankelijk een tijdelijke verhoging van het aantal fiscaal voordelige overuren van 130 naar 180 uren voorzien tot en met 30.06.2025.
11. Concreet betekende dit voor het inkomstenjaar 2025 dat een werkgever slechts aanspraak kon maken op de vrijstelling van doorstorting van bedrijfsvoorheffing voor het bijkomend contingent van 50 overuren voor zover dat zowel het basiscontingent van 130 overuren als het bijkomend contingent van 50 overuren gepresteerd waren in de periode van 01.01.2025 tot en met 30.06.2025. De overuren werden eerst aangerekend op het basiscontingent van 130 overuren en daarna op het bijkomend contingent van 50 overuren. Voor een werknemer die op 30.06.2025 nog geen 130 uren overwerk had gepresteerd (en die niet werkte in sectoren waarvoor een permanente verhoging bestaat), kon de werkgever voor 2025 slechts een vrijstelling van doorstorting van bedrijfsvoorheffing voor maximum 130 overuren bekomen.
12. Nu die tijdelijke verhoging van het aantal fiscaal voordelige overuren door de PW 18.07.2025 verlengd is tot 31.12.2025, is het bovenstaande niet langer correct (11). Voor het volledige inkomstenjaar 2025 geldt dus een maximum van 180 fiscaal voordelige overuren, ongeacht op welk moment in 2025 deze overuren zijn gepresteerd.
(11) Daarom zijn de randnummers 31 tot en met 35 van de vermelde circulaire 2024/C/6 van 18.01.2024 niet langer van toepassing.
13. Deze verlenging van de tijdelijke verhoging geldt voor alle sectoren, behalve voor de sectoren waarvoor reeds een permanente verhoging bestaat van 180, 280 of 360 uren (12).
(12) Zie art. 2751, achtste en negende lid, WIB 92.
14. De werkgever moet in de tweede aangiften in de bedrijfsvoorheffing net zoals in het verleden de codes 44 en/of 45 gebruiken voor de maanden of trimesters waarin de eerste 130 overuren betaald zijn en de codes 58 en/of 59 gebruiken voor de maanden of trimesters waarin de bijkomende 50 overuren betaald zijn.
```

### circular-2025-c-53-overtime p-35205d19c03b11b3655a8713 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
IV. Inwerkingtreding
15. Voormelde bepalingen hebben uitwerking met ingang van 01.07.2025 (13).
(13) Art. 69, PW 18.07.2025.
```

### fin-overtime-immovable-works-page p-2d62a36f754d2aabe5ce5161 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Kan de schuldenaar van de bedrijfsvoorheffing nog gebruik maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing nadat hij reeds de totaliteit van de bedrijfsvoorheffing heeft doorgestort?
Wanneer de schuldenaar van de bedrijfsvoorheffing de volledige bedrijfsvoorheffing reeds heeft gestort terwijl hij in de voorwaarde verkeerde om aanspraak te maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing, kan hij tot 31 augustus van het jaar volgend op het inkomstenjaar deze situatie nog steeds rechtzetten via het indienen van een tweede (negatieve) aangifte bedrijfsvoorheffing.
Vanaf 1 september van het jaar volgend op het inkomstenjaar is een regularisatie enkel mogelijk via een bezwaarschrift in te dienen bij de bevoegde directeur der belastingen en wel binnen de 3 jaar te rekenen vanaf 1 januari van het jaar vanaf wanneer de bedrijfsvoorheffing verschuldigd is.
```

### fin-overtime-immovable-works-page p-4f9183293d5896f9a4b57c65 (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Op welke manier moeten de overuren toegerekend worden ingeval een werknemer gedurende het jaar op verschillende bouwplaatsen werkt waarvan voor sommige wel en voor andere geen gebruik wordt gemaakt van een EARS?
Voor de eerste 130 overuren moet steeds worden gebruik gemaakt van de codes 44 of 45, ongeacht of een werknemer deze overuren presteert op bouwplaatsen waarvoor al dan niet gebruik wordt gemaakt van een EARS.
Het is pas nadat deze eerste 130 uren zijn ‘opgebruikt’, dat bijkomend 50 overuren in aanmerking mogen worden genomen vooropgesteld dat die gepresteerd worden op bouwplaatsen waarvoor een EARS gebruikt wordt en in het kader van een geregistreerde aanwezigheid.
Het is dus belangrijk om te noteren dat er geen sprake is van twee contingenten van overuren, die door elkaar kunnen worden gebruikt naargelang de voorwaarden inzake het gebruik van een EARS al dan niet vervuld zijn.
Voorbeeld 1 Een werknemer presteert in de maanden januari en februari telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt en waar zijn aanwezigheid is geregistreerd (verder "met EARS"). In de maand maart presteert hij 30 overuren en in april 20 overuren telkens op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. In juni presteert hij 30 uur op een bouwplaats zonder EARS en 10 uur op een bouwplaats met EARS. In september presteert hij 30 overuren op een bouwplaats met EARS.
De overuren van de maanden januari (40), februari (40), maart (30) en april (20) zullen in een code 44 of 45 moeten worden vermeld aangezien deze binnen de eerste 130 overuren vallen. De 20 overuren van de maand mei komen in aanmerking voor de bijkomende 50 uren en mogen dus in de code 51 of 52 worden vermeld. De 30 uren in juni, gepresteerd op een bouwplaats zonder EARS komen niet meer in aanmerking, want voldoen niet aan de voorwaarden voor de bijkomende 50 uren en vallen buiten de eerste 130 uren. De 10 uren op de bouwplaats met EARS komen wel in aanmerking, evenals 20 van de 30 uur van september (het saldo van 10 uren komt niet meer in aanmerking aangezien het contingent van 50 uren is opgebruikt).
Voorbeeld 2 Een werknemer presteert in de maanden januari, februari en maart telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt. In de maand april presteert hij 30 overuren op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. Voor de rest van het jaar presteert hij enkel nog overuren op bouwplaatsen zonder EARS.
De overuren van januari (40), februari (40) en maart (40) komen in een code 44 of 45, aangezien zij nog steeds behoren tot de eerste 130 uren. Van de 30 overuren van april komen er nog 10 in aanmerking voor de eerste 130 overuren. De overuren van mei mogen worden vermeld in de code 51 of 52 aangezien zij voldoen aan de voorwaarden voor de bijkomende 50 uren. Alle andere overuren van dat jaar voldoen evenwel niet aan de voorwaarden voor de bijkomende overuren en vallen ook buiten het contingent van de eerste 130 overuren.
```

### fin-overtime-immovable-works-page p-b992be0994d592688fa8c107 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Beoogt de fiscale maatregel enkel het verplichte gebruik van een EARS of kan een werkgever ook vrijwillig een EARS gebruiken enkel en alleen met het oog op de toepassing van het belastingvoordeel voor 50 bijkomende uren overwerk?
Ingevolge de sociale wetgeving is het gebruik van een EARS verplicht voor bouwplaatsen waar werken worden uitgevoerd voor een bedrag vanaf 800.000,- euro exclusief BTW. In dergelijke gevallen zal de bouwdirectie alle op de bouwplaats aanwezige werkgevers daarvan op de hoogte brengen.
Voor bouwplaatsen waar werken worden uitgevoerd onder die grens is een EARS principieel niet verplicht. Individuele werkgevers kunnen op dergelijke bouwplaatsen toch vrijwillig gebruik maken van een EARS voor hun werknemers die op die bouwplaats tewerkgesteld zijn. In dergelijk geval hebben zij fiscaal recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de bijkomende 50 overuren die op die bouwplaats gepresteerd worden in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-dceaefc2d5de6a0ee74fc554 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Vanaf wanneer heeft een schuldenaar van de bedrijfsvoorheffing recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de 50 bijkomende overuren bovenop de 130 eerste overuren?
Vanaf 1 april 2014 en vanaf het ogenblik dat de werkgever voor de betrokken bouwplaats een EARS gebruikt voor de periode waarin de 50 bijkomende overuren worden gepresteerd, kunnen de schuldenaars van de bedrijfsvoorheffing aanspraak maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor 50 bijkomende overuren bovenop de eerste 130 overuren.
Dit betekent dat geen enkele vrijstelling van doorstorting van bedrijfsvoorheffing kan worden verleend voor de overuren die boven de 130 eerste overuren worden gepresteerd indien deze werden gepresteerd in een periode voorafgaand aan het effectieve gebruik van een EARS door de betrokken werkgever voor de bouwplaatsen waar de overuren werden gepresteerd.
```

### fin-overtime-immovable-works-page p-6c6316fc57e1164af723150e (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Hoe moet deze gedeeltelijke vrijstelling van doorstorting worden verwerkt in de aangifte bedrijfsvoorheffing?
Er moeten twee aangiftes BV worden opgesteld:
1steaangifte In de eerste aangifte die betrekking heeft op alle werknemers komt in de rubriek "Belastbare inkomsten" het bruto belastbaar inkomen en in de rubriek “Verschuldigde BV”, de aanvankelijk verschuldigde BV.
2de aangifte De tweede aangifte heeft betrekking op de werknemers waarvoor vrijstelling gevraagd wordt. In de rubriek "belastbare inkomsten" komt de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode.
In de rubriek "verschuldigde BV" komt een negatief bedrag, gelijk aan 32,19 of 41,25% van het bruto bedrag van de bezoldigingen, dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
Naargelang de situatie varieert de te gebruiken code in de rubriek “aard inkomen”.
Voor de vrijstelling m.b.t. tot de eerste 130 overuren, komt in deze rubriek de code 45 (overwerktoeslag 20%) of de code 44 (overwerktoeslag 50% of 100%). Het bedrag in de rubriek "belastbare inkomsten" moet worden beperkt tot de bezoldigingen m.b.t. de eerste 130 overuren.
Voor de vrijstelling m.b.t. de bijkomende 50 overuren, komt in deze rubriek, de code 52 (overwerktoeslag 20%) of de code 51 (overwerktoeslag 50% of 100%). In dit geval zal de rubriek “belastbare inkomsten” worden beperkt tot maximaal 50 bijkomende overuren.
Wanneer de werkgever voldoet aan de gestelde voorwaarden voor de toepassing van de verhoging van 130 uur naar 180 uur in dezelfde aangifteperiode waarin het contingent van de eerste 130 uren wordt opgebruikt, zullen er dus drie aangiftes in de bedrijfsvoorheffing worden ingediend voor die periode. De tweede aangifte zal dan de code 45 of 44 dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de eerste 130 overuren, terwijl de derde aangifte de code 52 of 51 zal dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de uren bovenop de eerste 130 met een maximum van 50.
Vanaf de daaropvolgende aangifteperiode zal de tweede aangifte enkel de codes 52 of 51 bevatten tot het contingent van de 50 bijkomende overuren is opgebruikt.
```

### fin-overtime-immovable-works-page p-fa9de019f89d3f1fb77d21ee (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Welke bewijzen moet de schuldenaar van de bedrijfsvoorheffing voorleggen om toepassing te mogen maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk?
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedurende dewelke die werknemer overwerk heeft gepresteerd.
Wat de 50 overuren betreft bovenop de eerste 130 gepresteerde overuren per werknemer per kalenderjaar, moet de schuldenaar van de bedrijfsvoorheffing bovendien aantonen dat hij een EARS heeft gebruikt voor de bouwplaatsen waar en in de periode waarin de 50 overuren werden gepresteerd in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-8fc56c2d4632a9cabd5da48f (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Welke overuren komen in aanmerking voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing (Algemene maatregel – eerste 130 overuren)?
Het betreft overuren waarop een wettelijke overwerktoeslag van 20%, 50% of 100% van toepassing is. Deze overuren moeten effectief worden gepresteerd door de werknemers waarvoor de vrijstelling wordt ingeroepen.
Overuren die niet werden uitbetaald, maar die werden omgezet in inhaalrust komen eveneens in aanmerking voor de bepaling van de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing.
Indien de werkgever geen EARS heeft gebruikt voor de bouwplaatsen waar de overuren worden gepresteerd waarvoor een vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, komen enkel de eerste 130 overuren, die per werknemer in één jaar worden gepresteerd in aanmerking voor de berekening van de vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### fin-overtime-immovable-works-page p-05f37d00ace24f299db3e7ed (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Welke overuren komen in aanmerking voor de verhoging van 130 tot 180 overuren inzake de gedeeltelijk vrijstelling van doorstorting van bedrijfsvoorheffing?
Indien de werkgever aantoont dat hij een EARS gebruikt voor al de bouwplaatsen waarop hij actief is dan komen al de overuren die op die bouwplaatsen zijn gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
De overuren moeten gepresteerd worden op een bouwplaats waar werken in onroerende staat worden verricht. Overuren gepresteerd op de hoofdzetel van een werkgever of op een andere administratieve locatie waar geen werken in onroerende staat worden verricht, zijn uitgesloten.
```

### fin-overtime-immovable-works-page p-655e2ee3d4fe417a3224b0ed (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Hoe wordt de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing vastgesteld?
Die berekeningsgrondslag bestaat uit de bezoldigingen met betrekking tot de werkelijk gepresteerde overuren die recht geven op een wettelijke overwerktoeslag van 20, 50 of 100%, ongeacht of deze effectief werden uitbetaald, dan wel omgezet in inhaalrust.
Het betreft bruto bezoldigingen, dus voor de inhouding van de sociale bijdragen.
```

### circular-2025-c-53-overtime p-5ca3ab2c55771c7ce4a503a5 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
V. PW 18.07.2025 – gecoördineerde versie van het WIB 92
16. De gecoördineerde versie van art. 154bis, WIB 92, met de wijzigingen door art. 65, PW 18.07.2025 aangeduid in vet, luidt als volgt:
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### circular-2025-c-53-overtime p-8c40651a50904483d3e73b2c (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004; excerpt; retrieve the complete passage with source.passages)

```text
[... 1748 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenw
[... 1262 characters after]
```

### circular-2025-c-53-overtime p-a780695f01af65c62d75ac6e (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
VI. Wetgeving
- Art. 65, 66 en 69, PW 18.07.2025 (BS 29.07.2025 – Numac: 2025005578)
- Art. 154bis, derde lid, WIB92
- Art. 2751, zevende lid, WIB 92
- KB 18.08.2025 (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
Interne ref.: 745.975
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### overtime-withholding-royal-decree-2026-07-22 p-056780904c0878de4286d6ae (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 2. In artikel 954/2 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 16 september 2024, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "de in dit artikel bedoelde" vervangen door de woorden "de in deze paragraaf bedoelde";
b) in het tweede lid, inleidende zin, worden in de Franse tekst de woorden "ou incluent dans le contrat commercial" vervangen door de woorden "ou incluent des dispositions dans le contrat commercial", worden in de Franse tekst de woorden "les modalités d'application de la dispense de versement du précompte professionnel visée à l'alinéa 1er sont fixées et à la manière dont la preuve doit être apportée" vervangen door de woorden "les modalités d'application de la dispense de versement du précompte professionnel visée à l'alinéa 1er et la manière dont la preuve doit être apportée" en worden in de Franse tekst de woorden "Cet accord comporte" vervangen door de woorden "Ce contrat comporte";
c) in het tweede lid, eerste streepje, wordt in de Franse tekst de woorden "dans lequel il est confirmé" vervangen door de woorden "dans laquelle il est confirmé";
d) in het derde lid, worden in de Franse tekst de woorden "les dispositions du cadre procédural visé à l'alinéa 2 qui sont inclus dans le contrat visé à l'alinéa 2" vervangen door de woorden "les dispositions du cadre procédural visé à l'alinéa 2 qui sont reprises dans le contrat visé à l'alinéa 2";
e) het artikel waarvan de bestaande tekst paragraaf 1 zal vormen, wordt aangevuld met een paragraaf 2, luidende:
" § 2. Een onderneming die erkend is voor uitzendarbeid, die één of meerdere uitzendkrachten ter beschikking stelt aan een in artikel 27513, § 1, enig lid, eerste streepje, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever, toont voor de prestatie die door deze uitzendkrachten wordt geleverd aan, dat zij het akkoord hebben verkregen van deze werkgever die de uitzendkrachten tewerkstelt om de in artikel 27513 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing toe te passen wanneer aan de in deze paragraaf bedoelde voorwaarden wordt voldaan.
De in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid en de in artikel 27513, § 1, enig lid, eerste streepje, van hetzelfde Wetboek bedoelde werkgever die de uitzendkracht van deze voormelde onderneming tewerkstelt, sluiten op schriftelijke wijze een overeenkomst, of nemen bepalingen op in de commerciële overeenkomst die beide partijen met elkaar sluiten, waarin het procedureel kader wordt vastgelegd dat voorziet op welke wijze de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast en op welke wijze het bewijs wordt geleverd dat aan alle toepassingsvoorwaarden van deze vrijstelling wordt voldaan. Deze overeenkomst omvat ten minste de volgende bepalingen:
- er wordt overeengekomen dat de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel kan toepassen voor zover het prestaties betreft waarvoor de in het eerste lid bedoelde werkgever die de uitzendkracht tewerkstelt, na de uitvoering van de prestatie, een verklaring heeft opgemaakt waaruit ondubbelzinnig blijkt dat de uitzendkracht voor die prestatie daadwerkelijk als gelegenheidsarbeider in de fruit- of groenteteelt werd tewerkgesteld en waarin wordt bevestigd dat deze werkgever in de mogelijkheid is om het bewijs daarvan te leveren;
- de wijze wordt vastgelegd waarop de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid schriftelijk en ondubbelzinnig aan de fiscale administratie het bestaan en het tijdstip kan aantonen van de in het eerste streepje bedoelde verklaring;
- er wordt overeengekomen dat de medewerking wordt gegarandeerd door de in het eerste lid bedoelde werkgever aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor het leveren van het bewijs, in het bijzonder in het geval dat de fiscale administratie aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid vraagt het bewijs te leveren dat de uitzendkracht daadwerkelijk werd tewerkgesteld voor de in het eerste lid bedoelde prestatie als gelegenheidsarbeider in de fruit- of groenteteelt;
- de aansprakelijkheid wordt vastgelegd van de in het eerste lid bedoelde werkgever die de uitzendkracht tewerkstelt ten aanzien van de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor de schade die wordt geleden door deze voormelde onderneming in het geval de voormelde werkgever foutief heeft verklaard dat de uitzendkracht werd tewerkgesteld zoals bedoeld in het eerste streepje.
Indien de administratie vaststelt dat de bepalingen van het in het tweede lid bedoelde procedurele kader die in de tweede lid bedoelde overeenkomst zijn opgenomen, niet daadwerkelijk worden toegepast, wordt het in het eerste lid bedoelde akkoord geacht niet te zijn verkregen.
In afwijking van het eerste lid kan de onderneming die erkend is voor uitzendarbeid voor de prestaties die tussen 1 januari 2026 en 31 oktober 2026 worden geleverd, het akkoord retroactief verkrijgen tot uiterlijk 31 oktober 2026.".
```

### overtime-withholding-royal-decree-2026-07-22 p-04d36f9705bd1ab1fca0244d (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 3. In de bijlage IIIbis van hetzelfde besluit, vervangen bij het koninklijk besluit van 31 juli 2009 en laatstelijk gewijzigd bij het koninklijk besluit van 20 december 2024, worden de volgende wijzigingen aangebracht:
a) in de code 44 worden de woorden "eerste 130 uren" vervangen door "eerste 180 uren";
b) in de code 45 worden de woorden "eerste 130 uren" vervangen door "eerste 180 uren";
c) de code 51 wordt opgeheven;
d) de code 52 wordt opgeheven;
e) in de code 55 worden de woorden "Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, tweede streepje, en achtste lid, WIB 92";
f) de code 58 wordt opgeheven;
g) de code 59 wordt opgeheven;
h) de code 76 wordt ingetrokken;
i) tussen de code 77 en de code 80 wordt een code 78 ingevoegd, luidende:
"78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)";
j) in de code 82 worden de woorden "Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92" en wordt het woord "spoorwerkwerken" vervangen door het woord "spoorwegwerken";
k) in de code 83 worden de woorden "Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92" en wordt het woord "spoorwerkwerken" vervangen door het woord "spoorwegwerken";
l) de "bijzondere regels met betrekking tot de toepassing van de codes voor overwerk" worden vervangen als volgt:
"Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
```

### overtime-withholding-royal-decree-2026-07-22 p-44c09e65fd94fa4aac29182f (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-5529f87312fe5b4010a1f939 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Artikel 1, a), b), e) en f), is van toepassing op de vanaf 1 januari 2021 betaalde of toegekende bezoldigingen.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-74445ac48c0b5b98a4a41c69 (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Artikel 2, a) tot g), i) en j) is van toepassing op het overwerk dat vanaf 1 juni 2024 wordt gepresteerd.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-e60bb25d62fcf02b0759836c (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 5. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### itc-royal-decree-annex-iiibis-historical p-63318b3a00eec1fbd1b23616 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### overtime-withholding-royal-decree-2026-07-22 p-4db185bab5149d44f46b82c4 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### overtime-withholding-royal-decree-2026-07-22 p-f8057eeefdf33518ea44b49c (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 5. Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend.
```

### overtime-withholding-royal-decree-2026-07-22 p-d4e1fb73e1584bd41554b6e5 (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

```text
Art. 6. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### itc-royal-decree-annex-iiibis-income-2026 p-04f192827b5759a767bad39a (cited by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### itc-royal-decree-annex-iiibis-income-2026 p-8663481c0926d7a1f5c35eba (context by lk-10b367f4-7483-4d30-ab19-98c0d31f5004)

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

### rsz-checkinatwork-who-registers p-68bd240c1f461ae91e1475dc (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Inhoud
Werkgevers
Werknemers
Zelfstandigen
Interimwerknemers
Buitenlandse werknemers en zelfstandigen
Aanwezigheidsregistraties voor schoonmaak- en onderhoudsactiviteiten
```

### rsz-checkinatwork-who-registers p-1cdf2b07963c5b506ef38db4 (cited by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Werkgevers
Als werkgever of aannemer moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van uw onderaannemers geregistreerd zijn. U kunt:
de registratie zelf doen, of
duidelijk afspreken met de werknemer of onderaannemer dat die zichzelf registreert.
Als u de werknemer of onderaannemer vraagt om de registratie zelf te doen, moet u een registratiemiddel ter beschikking stellen. Dat registratiemiddel kan ook de onlinedienst zijn.
```

### rsz-checkinatwork-faq-2025-10-15 p-b110ea43f6575c2a46fbc045 (context by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
• Het nummer van de aangifte van werken
• Het type registratie IN of OUT.
20 Moet een werkgever een smartphone voorzien?
De keuze voor het registratiemiddel ligt bij de aannemer. Als de aannemer kiest voor registratie via
een smartphone, moeten hierover duidelijke afspraken worden gemaakt met de werknemer. De
afspraken kunnen vastgelegd worden in het arbeidsreglement of arbeidscontract. De werkgever kan
de smartphone verstrekken, maar werknemers kunnen ook hun eigen smartphone gebruiken. Als de
werknemer zijn eigen smartphone gebruikt, heeft hij recht op een vergoeding van 7 euro (zie
Collectieve Arbeidsovereenkomst). Als de werknemer niet akkoord gaat met de afspraken en zijn
eigen smartphone weigert te gebruiken, heeft hij geen recht op deze vergoeding.
21 Kan de werkgever de registraties doen van zijn personeel?
Nee, de personeelsleden die onderhouds- of schoonmaakwerken van onroerende goederen
verrichten moeten zichzelf registreren in CIAO bij aanvang van de activiteiten en de rustpauze en aan
het einde van de activiteiten en de rustpauze.
22 Is het verplicht om de QR-code op de werkplek te plaatsen?
Nee, het is niet verplicht om de QR-code op de werkplek te afficheren, mits er een andere methode
beschikbaar is voor de registratie van activiteiten, zoals een badge via de webservice of een URL.
23 Kan je de QR-code van CheckinatWork (CAW) gebruiken om je te registreren in Check IN and OUT
at work (CIaO)?
Nee, de QR-codes die worden gegenereerd voor CAW en CIaO zijn niet dezelfde. Als je onderhouds-
```

### rsz-checkinatwork-faq-2025-10-15 p-9373eed659b2de95b7ed0bdf (cited by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
of schoonmaakactiviteiten van onroerende goederen uitvoert dan moet je de CIaO QR-code
gebruiken.
24 Moeten hoofdaannemers en onderaannemers hetzelfde registratiemiddel gebruiken?
Nee, de hoofdaannemer en de onderaannemers mogen verschillende registratiemethodes
gebruiken, mits deze methoden gelijkwaardige waarborgen bieden en het begin en einde van de
activiteiten correct worden geregistreerd. Het is belangrijk dat de afspraken hierover schriftelijk
worden vastgelegd, bijvoorbeeld in contracten.
25 Wie voorziet het registratiemiddel voor tijdelijke werknemers, uitzendkrachten of ter beschikking
gestelde werknemers?
De onderneming die gebruik maakt van de tijdelijke werknemers, uitzendkrachten of ter beschikking
gestelde werknemers voorziet het registratiemiddel.
5
26 Welk ondernemingsnummer moeten tijdelijke werknemers, uitzendkrachten en ter beschikking
gestelde werknemers gebruiken in CIaO?
Tijdelijke werknemers, uitzendkrachten en ter beschikking gestelde werknemers gebruiken het
ondernemingsnummer van het uitzendkantoor waarvoor ze werken. De onderneming die gebruikt
maakt van deze werknemers organiseert echter het gebruik van het registratiemiddel en volgt de
registraties op.
27 Kunnen er op één locatie meerdere registratiemiddelen worden gebruikt?
Ja, het is mogelijk om op één locatie meerdere registratiemiddelen te gebruiken. Verschillende
```

### rsz-checkinatwork-faq-2025-10-15 p-7ea66b0ef22f0889aa2ba239 (context by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
aannemers en onderaannemers kunnen elk hun eigen methode toepassen, zolang dit gebeurt
volgens de onderlinge afspraken en geldende regelgeving.
28 Hoe kan ik meerdere locaties ingeven in CIaO?
Voor werknemers die werken op meerdere locaties hebben we enkele pragmatische oplossingen
uitgewerkt die afhankelijk zijn van de situatie waarin de werknemer zich bevindt. Bekijk de
pragmatische oplossingen op onze portaalsite.
29 Waar kan ik de CIaO-applicatie downloaden?
CIaO is een online webservice. Er hoeft geen app te worden gedownload. Werknemers kunnen de QR-
code scannen of een URL gebruiken om toegang te krijgen tot de toepassing via deze link. Werkgevers
kunnen de managementapplicatie gebruiken via de portaalsite van de sociale zekerheid om de
aanwezigheidsregistraties in te kijken.
30 Moeten werknemers hun locatie via GPS delen?
Nee, locatiebepaling via GPS is niet verplicht. Werknemers kunnen kiezen tussen automatische
locatiebepaling of het handmatig invoeren van een adres. Werkgevers en werknemers kunnen
onderling schriftelijke afspraken maken waarin de werknemer akkoord gaat met locatiebepaling via
GPS.
31 Wat is de noodprocedure bij systeemstoringen?
Indien de systemen (webservice en/of eigen applicatie) niet werken, is er een noodprocedure
beschikbaar op de portaalsite van de sociale zekerheid.
32 Hoe moet ik een QR-code aanmaken om de CIaO registraties te kunnen uitvoeren?
```

### rsz-checkinatwork-faq-2025-10-15 p-704ad14f90013fc9041292c9 (cited by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Veelgestelde vragen over Check In and Out at Work (CIaO)
*Laatst bijgewerkt op 15/10/2025
Wat, wanneer en wie?
1 Wat is CIaO en wie is erbij betrokken?
CIaO (Check In and Out at Work) is een systeem voor het registreren van de begin- en eindtijden van
prestaties en rustpauzes van mensen die onderhouds- of schoonmaakactiviteiten uitvoeren. Het doel
is om meer transparantie te bieden over de aanwezigheid op de werkplek. Dit geldt specifiek voor
werknemers die onroerende goederen schoonmaken in opdracht van een derde partij, vanaf 1
september 2024. Het is verplicht voor elke werknemer die bepaalde schoonmaakactiviteiten uitvoert
in België.
2 Wat is de wettelijke basis en wanneer gaat het in?
De wettelijke basis voor de CIaO aanwezigheidsregistratie is vastgelegd in de Programmawet van
26/12/2022, titel 4, hoofdstuk 1, artikel 22 tot 48, en hoofdstuk 2, artikel 49 (§9 artikel 30 bis van de
wet van 27/06/69). Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze
verplichting.
Vanaf 1 september 2024 is de registratie van het begin, het einde van de prestaties en de rustpauzes
verplicht voor specifieke schoonmaakactiviteiten. Tot en met 30 april 2025 is er echter een
gedoogperiode in voege. De maatregel treedt op 1 mei 2025 definitief in werking.
3 Zijn er drempelwaarden van toepassing voor de CIAO registratie?
Ja, de waarde van het hoofdcontract waarbinnen je werkt bepaalt of CIaO van toepassing is. In
```

### rsz-checkinatwork-faq-2025-10-15 p-4df8753d33f184739255ac32 (context by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
afwezigheid van een koninklijk besluit tot uitvoering van art. 49 van de programmawet van
26/12/2022, blijven de voorwaarden voor de aangifte van schoonmaakwerken dezelfde als die voor
alle andere werken die vallen onder art. 30bis van de wet van 27 juni 1969. Met andere woorden,
werken in onroerende staat met een waarde van meer dan 30.000 euro zonder onderaannemer,
meer dan 5.000 euro met 1 onderaannemer en minder dan 5.000 euro met 2 of meer
onderaannemers moeten worden aangegeven. De waarde van de werken in onroerende staat
(schoonmaak en geen schoonmaak) van het hoofdcontract bepaalt of CIaO van toepassing is op de
onderhouds- of schoonmaakactiviteiten die onder hetzelfde contract vallen.
Kortom, als er een Aangifte van Werken nodig is of als de schoonmaakactiviteiten aan een bestaande
Aangifte van Werken worden toegevoegd, dan is de CIAO aanwezigheidsregistratie van toepassing
op de onderhouds- en schoonmaakactiviteiten die onder hetzelfde contract vallen.
4 Kan ik CIaO gebruiken als de drempelwaarden voor werken in onroerende staat niet worden
overschreden?
Ja, dat kan. Als de schoonmaakonderneming de aanwezigheid van zijn werknemers op al zijn
contracten wil registreren (ongeacht de drempelwaarden of het aantal onderaannemers), is het
technisch mogelijk om een Aangifte van Werken in te dienen die deze aanwezigheidsregistratie
mogelijk maakt. Een Aangifte van Werken is nodig om de aanwezigheidsregistraties te kunnen
registreren.
5 Wat gebeurt er bij een overname van een contract?
Als een contract met een opdrachtgever wordt overgenomen door een andere aannemer, moet er
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### royal-decree-2014-02-11 p-f84033dc17409f529d700391 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 9
9. Artikel 9 van het ontwerp vormt een herhaling van artikel 4 van het ontwerp en kan weggelaten worden.
```

### royal-decree-2014-02-11 p-883da65f073eb4ee91a62985 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 11
10. Artikel 11, tweede lid, van het ontwerp bepaalt dat de gegevens voor een bepaalde persoon kunnen worden geannuleerd tot op de dag waarop ze betrekking hebben, uiterlijk om 10 uur.
Deze bepaling zou praktische problemen kunnen opleveren voor werknemers die bijvoorbeeld avondwerk verrichten en na 10 uur ziek worden. Bovendien rijst de vraag of deze bepaling wel verantwoord kan worden in het licht van het gelijkheidsbeginsel aangezien de ene werknemer geruime tijd vóór de aanvang van het werk zijn gegevens geannuleerd moet hebben, terwijl de andere werknemer de gegevens nog kan annuleren tijdens zijn gewone werkuren.
```

### royal-decree-2014-02-11 p-d51f21524e118d4530a0ac5b (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 18
11. In het laatste lid van artikel 18 van het ontwerp verwijze men ook naar het gebruikersreglement voor de toegang en het gebruik door de ondernemingen, zoals ook het geval is in artikel 15 van het ontwerp.
```

### royal-decree-2026-09-16 p-8632a5194e337feac5cf1771 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden ″hetzij Art. 5. Dans l’article 9 du même arrêté, les mots ″ soit directement,
onmiddellijk hetzij anticipatief″ vervangen door het woord ″onmiddel- soit anticipativement, ″ sont remplacés par le mot ″ directement ″.
lijk″.
```

### royal-decree-2026-09-16 p-c60d4822b09911c814937dc7 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven. Art. 6. L’article 10 du même arrêté est abrogé.
o
```

### liantis-checkinatwork-postponement-2026-09-11 p-11c7b10b1ca25d1f0689c960 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
De uitbreiding van de verplichte aanwezigheidsregistratie (IN én OUT) bij werken in onroerende staat wordt uitgesteld. Eerder was voorzien dat de nieuwe regels vanaf 1 januari 2027 zouden gelden, maar intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027.
2 minuten leestijd 11 september 2026
```

### liantis-checkinatwork-postponement-2026-09-11 p-21f732a0a8e2cc773b8ef4da (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Wat verandert er ook alweer?
De Programmawet van 30 mei 2026 voert voor bouwwerkzaamheden in onroerende staat (met uitzondering van schoonmaakactiviteiten, want daar geldt dit al) een systeem van verplichte aanwezigheidsregistratie in bij aankomst én vertrek. De verplichting geldt op tijdelijke of mobiele bouwplaatsen waar de totale waarde van de werken minstens 500.000 euro exclusief btw bedraagt.
Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren. De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat. Het gaat dus om een verstrenging. De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers.
```

### liantis-checkinatwork-postponement-2026-09-11 p-d7f9be2af68f26dd193d4337 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### nar-advice-2465-attendance-registration p-b9aa19ddf939783e8d85abfa (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### nar-advice-2465-attendance-registration p-9a3725d80fd54c835bfa2c88 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### nar-advice-2465-attendance-registration p-9f023fc84b0818ad77c1bd57 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### nar-advice-2465-attendance-registration p-1f4a58d40d77313b6530b667 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### nar-advice-2465-attendance-registration p-63a3770dc547214198422e5d (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### nar-advice-2465-attendance-registration p-79e9124f888cb4daa6157adf (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### nar-advice-2465-attendance-registration p-ee8fc2c1e72eb88af9e1a09f (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
delen en materialen ter beschikking te stellen. Rekening houdende met deze alge-
mene, sociaalrechtelijke principes, is het evident dat de strafrechtelijke verantwoor-
delijkheid, net als bij Checkin@work, hoofdzakelijk bij de werkgever blijft liggen.
Belangrijke elementen in dit kader zijn:
 de louter technische aanpassing van artikel 132/1 Sociaal Strafwetboek, zoals op-
genomen in het voorontwerp van wet, zonder in enige verzwaring te voorzien;
 het behoud van de huidige wettelijke verplichtingen voor de bouwdirectie, de aan-
nemers, onderaannemers en de werkgevers, opgenomen in onder andere artike-
len 31ter tot 31sexies van de Welzijnswet;
Advies nr. 2.465 7
 de verplichting voor de werkgevers om de nodige middelen ter beschikking te stel-
len en in de nodige ondersteuning te voorzien, zodat de werknemers aan deze
checkin-checkout-verplichting kunnen voldoen;
 de verplichting voor de werkgevers om na te gaan dat de registraties in de praktijk
effectief gebeuren.
Bij de invoering is het dan ook belangrijk dat in overleg met de sociale partners maat-
regelen worden getroffen om de werknemers te informeren en mobiliseren met be-
trekking tot de nieuwe check-out-registratieplicht.
2.2.4.2 Standpunt van de leden die de werkgeversorganisaties vertegenwoordigen
De leden die de werkgeversorganisaties vertegenwoordigen, stellen, overeenkomstig
```

### hrpbw-advice-281-check-out-construction p-a88c1f49963a53d3602439b5 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Raad voor Preventie en Bescherming op het Werk van 2 juni 2026 (PPT/PBW – D299 – 943).
De Hoge Raad heeft nota genomen van de bekommernissen van de leden van het uitvoerend bureau en hun
bemerkingen en aanvullingen.
De Hoge Raad voor Preventie en Bescherming op het Werk heeft zijn advies geformuleerd tijdens de plenaire
vergadering van 2 juni 2026.
II. ADVIES VAN DE HOGE RAAD VAN 2 JUNI 2026
De Hoge Raad voor Preventie en Bescherming op het Werk brengt een unaniem positief advies uit over het
ontwerp van koninklijk besluit (OKB) tot wijziging van het koninklijk besluit tot uitvoering van de artikelen
31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies,
derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Dit advies vormt een aanvulling op het eerdere advies nr. 2.465 van de Nationale Arbeidsraad (NAR). Beide
adviezen zijn complementair aan elkaar, waarbij er niet wordt geraakt aan de eerder ingenomen (unanieme en
verdeelde) standpunten.
De Hoge Raad kan zich aansluiten bij de doelstellingen van de nieuwe maatregel nl. het bestrijden van sociale
dumping en oneerlijke concurrentie, alsook het verhogen van de veiligheid op de werven en wenst bijkomend
een aantal opmerkingen te formuleren.
De Hoge Raad:
-3-
```

### hrpbw-advice-281-check-out-construction p-d84646e9001b33a9e79f8fb3 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### hrpbw-advice-281-check-out-construction p-23fbd5817c4c90410a355e2d (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### workinginbelgium-check-in-and-out-at-work p-fcc6baffc68bf812b21c946c (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wat moet er precies geregistreerd worden?
Iedereen die bepaalde werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert, zal de eigen aankomst op en het vertrek van de werkplaats moeten registreren.
Er zijn twee soorten registraties: in en out. De registratie ‘in’ gebeurt wanneer de persoon die het werk uitvoert op de werkplaats aankomt. De registratie ‘out’ gebeurt wanneer de persoon die het werk uitvoert de werkplaats verlaat.
```

### workinginbelgium-check-in-and-out-at-work p-97a1cba0740e7e32089681ac (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wie is verantwoordelijk voor de registratie in Check in and out at work?
De verantwoordelijkheid voor de registratie ligt zowel bij de onderneming die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. Als werkgever kunt u de registratie niet op voorhand doen.
```

### workinginbelgium-check-in-and-out-at-work p-e07971dba20d4822bfd7ac02 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Werkgevers
Als werkgever, aannemer of onderneming dat een contract heeft met een opdrachtgever gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
U moet ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers geregistreerd zijn. Daarvoor moet u:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen,
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank,
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats, en
uw personeel informeren over de registratieprocedure.
```

### rsz-checkinatwork-citizen-page p-3d6d348d25f25dec12645d00 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### rsz-checkinatwork-citizen-page p-29d41f2b2f3dd64539e86322 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wanneer moet je je aanwezigheid registreren in Checkinatwork?
Je moet je registreren, of laten registreren, in Checkinatwork voordat je aan het werk gaat. Elke werkdag moet je je aanwezigheid registreren, ofwel de dag zelf, ofwel op voorhand.
```

### rsz-checkinatwork-citizen-page p-2e0d463fdd41cb37934e8228 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Hoe gebruik je Checkinatwork?
Je kunt je registreren via verschillende kanalen. Welk kanaal je precies gebruikt, spreek je af met je werkgever.
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-7afb3b54ec56f29da1ac85f2 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
2. Het voor advies voorgelegde ontwerp van koninklijk besluit wijzigt het koninklijk
besluit van 11 februari 2014 ‘tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van
4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-fce0ffc083ee50d5236494c6 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen’ teneinde de mogelijkheid van een
anticipatieve registratie uit te sluiten.1
3. Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,
tweede lid, en 3,2 van de wet van 4 augustus 1996. Deze bepalingen machtigen de Koning om de
voorwaarden en de nadere regels te bepalen waaraan een elektronisch
aanwezigheidsregistratiesysteem moet beantwoorden, evenals de gelijkwaardige waarborgen
waaraan een alternatieve automatische registratiewijze moet beantwoorden.
Zoals de gemachtigde bevestigde, moet geen beroep worden gedaan op de algemene
uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet.
VORMVEREISTEN
4. De gemachtigde bevestigde dat de adviezen van de Hoge Raad voor Preventie en
Bescherming op het Werk en van de Gegevensbeschermingsautoriteit werden gevraagd, maar nog
niet ontvangen.
Indien de aan de Raad van State voorgelegde tekst ten gevolge van het inwinnen van
de voornoemde adviezen nog wijzigingen zou ondergaan,3 moeten de gewijzigde of toegevoegde
bepalingen, ter inachtneming van het voorschrift van artikel 3, § 1, eerste lid, van de wetten op de
Raad van State, aan de afdeling Wetgeving worden voorgelegd.
‡LW-CBE[OEEAE-HJAIEUQ‡
1
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-47238a5ef17df6a6de24514b (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8022941ba2ffba6aede46692 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
gen in geval van fraude. De minister herinnert eraan cotisations sociales en cas de fraude sociale. Le ministre
dat de huidige wetgeving in bepaalde gevallen toelaat rappelle que la législation actuelle permet dans certains
dat een werkgever die schuldig wordt bevonden aan cas à un employeur reconnu coupable de fraude sociale
sociale fraude, bij een regularisatie toch nog bepaalde de bénéficier malgré tout de certaines réductions de
bijdrageverminderingen kan genieten. Volgens hem cotisations lors d’une régularisation. Selon lui, cette
is deze situatie moeilijk te verantwoorden en creëert situation est difficilement justifiable et elle crée une
zij een ongelijke behandeling tussen werkgevers. De inégalité de traitement entre les employeurs. C’est
nieuwe regeling zal daarom de rechter de mogelijk- pourquoi, la nouvelle réglementation permettra au juge
heid bieden om, naast de bestaande sancties, ook het de prononcer, en plus des sanctions existantes, la perte
verlies van de betrokken bijdrageverminderingen uit te des réductions de cotisations concernées. Dans ce cas,
spreken. In dat geval zal de RSZ deze verminderingen l’ONSS ne pourra plus appliquer ces réductions lors du
niet langer kunnen toepassen bij de herberekening van recalcul des cotisations dues.
de verschuldigde bijdragen.
Het derde luik heeft betrekking op de versterking van Le troisième volet concerne le renforcement de la lutte
de strijd tegen sociale dumping in de transportsector. contre le dumping social dans le secteur des transports.
De bevoegde sociaalinspecteurs zullen de hoedanigheid Les inspecteurs sociaux compétents obtiendront la qualité
van officier van gerechtelijke politie krijgen, waardoor zij d’officier de police judiciaire, grâce à laquelle ils pourront
onder meer onmiddellijk geldboeten zullen kunnen innen notamment percevoir ou consigner immédiatement des
of consigneren in geval van een inbreuk. De minister amendes en cas d’infraction. Le ministre souligne que
onderstreept dat sommige buitenlandse ondernemingen certaines entreprises étrangères échappent aujourd’hui à
```

### chamber-doc-56-1378-001-programme-act-bill p-17a42a1dbe7ff4068b314c8f (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### chamber-doc-56-1378-001-programme-act-bill p-159ec6f84c25fb86a640d588 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### chamber-doc-56-1378-001-programme-act-bill p-14de450289fcedef93825c7e (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
tratiesysteem worden uitgevoerd bij en dienen dan ook trement de présences sont exécutés par, et doivent
te worden samenlezen met het koninklijk besluit van être lus ensemble avec l’arrêté royal du 11 février 2014
11 februari 2014 tot uitvoering van de artikelen 31ter, portant exécution des articles 31ter, § 1er, alinéa 2 et § 3,
```

### chamber-doc-56-1378-001-programme-act-bill p-0eec6baacefd0a3f7f8bf0aa (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 118 Art. 118
Dit artikel verduidelijkt het principe dat de gegevens Cet article clarifie le principe selon lequel les données
van de aanwezigheidsregistratie onmiddellijk moeten de présence doivent être immédiatement transmises à
worden doorgestuurd naar de gegevensbank. De (on- la base de données. Le (sous) entrepreneur prend les
der)aannemer dient de nodige maatregelen te nemen mesures nécessaires à ce que chaque personne puisse
opdat elke persoon die in zijn opdracht de arbeidsplaats s’enregistrer avant de pénétrer ou de quitter, pour son
betreedt en verlaat zich kan registreren. compte, sur le chantier temporaire ou mobile.
```

### chamber-doc-56-1378-001-programme-act-bill p-cc1ac5656cb7c8a297212a25 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### chamber-doc-56-1378-001-programme-act-bill p-976cc57040869f2d6e6edf55 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
van de door de werkgever verstrekte middelen zoals een à l’aide des moyens fournis par l’employeur, tels qu’un
QR-code of een andere methode. Als de werkgever aan code QR ou une autre méthode. Si l’employeur a rempli
zijn verplichtingen heeft voldaan, is hij niet verantwoor- ses obligations, il n’est pas responsable des oublis, des
delijk voor vergetelheden, fouten, of weigering van de erreurs ou du refus de l’employé de s’enregistrer. Il n’est
werknemer om zich te registreren. Het is niet voorzien pas prévu que l’employeur doive fournir un smartphone
dat de werkgever zijn werknemers een smartphone moet à ses travailleurs afin de garantir les enregistrements
verstrekken om te zorgen voor de nodige registraties. nécessaires.
```

### chamber-doc-56-1378-001-programme-act-bill p-57fe24a02968b59a674e9171 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 117 Art. 117
De aanwezigheidsregistratie op de werf dient in real L’enregistrement des présences sur le chantier doit se
time ter plaatse te gebeuren. De registratie kan niet lan- faire en temps réel sur place. L’inscription ne peut plus
ger vanop een andere plaats gebeuren. Artikel 31quater, se faire à partir d’un autre lieu. L’article 31quater, § 2,
```

### chamber-doc-56-1378-001-programme-act-bill p-b44acee27e44d941da2e6c1a (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
§ 2, eerste en tweede lid, van de Welzijnswet wordt in alinéas, 1er et 2, de la loi sur le bien-être des travailleurs
die zin aangepast. De registratie kan niet langer vooraf est adapté en ce sens. L’enregistrement ne peut plus
door de werkgever worden gedaan in de plaats van de être effectué à l’avance par l’employeur à la place du
werknemer. De werknemer zelf is verantwoordelijk voor travailleur. Le travailleur est lui-même responsable de
het registreren van zijn aanwezigheid op de arbeidsplaats, l’enregistrement de sa présence sur le lieu de travail, au
op het moment van de activiteit. De registratie moet moment de l’activité. L’enregistrement doit être effectué
worden uitgevoerd door de werknemer zelf. par le travailleur lui-même.
De aanduiding van de actoren verantwoordelijk voor La désignation des acteurs responsables de la livrai-
de levering, de plaatsing en de goede werking van het son, de l’installation et du bon fonctionnement de l’appa-
registratieapparaat op de bouwplaats blijft onveranderd. reil d’enregistrement sur le chantier reste inchangée.
De bestaande bewoordingen van de wet zijn techno- Les termes actuels de la loi sont neutres sur le plan
logieneutraal en geschikt voor toekomstige technolo- technologique et appropriés aux technologies futures.
gieën. Zo kan de registratie bv. klassiek gebeuren via Ainsi, l’enregistrement peut par exemple se faire de
een badgesysteem waarvoor de aannemer-werkgever manière classique via un système de badges, pour
dan ook een badge ter beschikking moet stellen aan lequel l’entrepreneur-employeur doit alors mettre un
zijn werknemer of de zelfstandige die in zijn opdracht badge à la disposition de son employé ou du travailleur
de arbeidsplaats betreedt maar de registratie kan even indépendant qui accède au lieu de travail pour son
goed gebeuren door een QR-code. compte, mais l’enregistrement peut tout aussi bien se
faire via un code QR.
Ook de sancties voor de werkgever, zijn aangestelde of Les sanctions pour l’employeur, son préposé ou son
```

### chamber-doc-56-1378-001-programme-act-bill p-5a2801dc268be09cbf4422a3 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
lasthebber, blijven ongewijzigd. Het niet-naleven van de mandataire restent aussi inchangées. Le non-respect
verplichtingen uit hoofde van de Welzijnswet kan worden des obligations en vertu de la loi sur le bien-être des
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 93
bestraft met een sanctie van niveau 3 of 4 (art. 132 van travailleurs sont passibles d’une sanction de niveau 3
Sociaal Strafwetboek). ou 4 (art. 132 du Code pénal social).
```

### cleaning-attendance-royal-decree-2024 p-5208533ad9be31af313c2377 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Tekst
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-598e2e53e1da91a14f50da5c (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 5. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het moet ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens.
Het betreft:
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door de Rijksdienst voor Sociale Zekerheid om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem en de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen
```

### cleaning-attendance-royal-decree-2024 p-a4a229587f45bd0443c55ec9 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 6. De gegevensbank maakt een onmiddellijke registratie mogelijk.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een positief ontvangstbewijs op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### cleaning-attendance-royal-decree-2024 p-946893e47b54672a0914c1b9 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 7. Bij ontvangst van de in de artikelen 9 en 10 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt de Rijksdienst voor Sociale Zekerheid een ontvangstbewijs naar het registratieapparaat indien dit apparaat in die mogelijkheid voorziet.
```

### presence-registration-act-2013-12-08 p-f59ee867333ff716d23150f1 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 6. In hoofdstuk V van dezelfde wet, laatstelijk gewijzigd bij de wet van 6 mei 2009, wordt, na artikel 31, een afdeling 4 ingevoegd, luidende :
" Afdeling 4. Aanwezigheidsregistratiesysteem ".
```

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 7. In hoofdstuk V, afdeling 4, van dezelfde wet, ingevoegd bij artikel 6, wordt een artikel 31bis ingevoegd, luidende :
" Art. 31bis. § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.".
```

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 8. In dezelfde afdeling 4, wordt een artikel 31ter ingevoegd, luidende :
"Art. 31ter. § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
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
5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;
6° het tijdstip van de registratie.
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de verantwoordelijke voor de verwerking van de gegevens als bedoeld in artikel 1, § 4, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### social-penal-code-2010 p-66c5e3de4728d1292c11773a (context by lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
Art. 131/1.
<Opgeheven bij W 2016-02-29/09, art. 25, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-621a99075fc591780ef6e9cc (cited by lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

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

### social-penal-code-2010 p-b1d77c0e52bdc7abce03cc72 (cited by lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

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

### social-penal-code-2010 p-1c642a0746a68a49f06dbb14 (cited by lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een
arbeidsongeval tot gevolg hebben gehad voor een werknemer.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1
----------
(1)<W 2016-02-29/09, art. 23, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-003709fc1eb89b6a2cc393ee (context by lk-4ddd467c-29a3-48c6-ab27-d5b9212ac0cb, lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
Art. 132/1. [1 Registratieplicht op tijdelijke of mobiele bouwplaatsen
Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van
voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats en zijn aanwezigheid niet
onmiddellijk en dagelijks registreert op de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 24, 017; Inwerkingtreding : 01-05-2016>
```

### rsz-dmfa-check-in-at-work p-8230046f85589b2e80adcbae (context by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Nieuwe "Maatregelen tot reorganisatie van de arbeidstijd"
De nieuwe "Arbeidstijdgegevens"
De nieuwe "Bezoldigingscode"
Loondata-transfer - transfert de données salariales (LTDS)
Context
Pilootproject Flexi-jobs
Het Fonds Sociale Maribel van de Overheidssector
Algemeenheden
Betrokken werkgevers
Bedrag van de financiële tussenkomst
Procedure en te realiseren bijkomende tewerkstelling
Modaliteiten
Opleidingsprojecten tot zorg- en verpleegkundigen
Andere opdrachten
Varia
Contact
Attesten
Schuldvorderingen
Toezicht
Trillium
```

### rsz-dmfa-check-in-at-work p-1525ce967fc7662bf0065994 (cited by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Administratieve instructies RSZ - 2026/4
De verplichtingen
```

### rsz-dmfa-check-in-at-work p-04e791e223909a40d165830a (cited by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Checkinatwork
Er geldt een verplichte online aanwezigheidsregistratie voor elke dag waarop werken in onroerende staat, de levering van stortklaar beton en activiteiten die behoren tot de vleessector uitgevoerd worden. Via Checkinatwork moeten werkgevers en aannemers dagelijks en voorafgaand aan deze activiteiten de aanwezigheid registreren van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers.
Meer bepaald gaat het dus om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land-, tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
De werkplaatsen binnen het toepassingsgebied van de verplichte aanwezigheidsregistratie via Checkinatwork moeten ook aangegeven worden in de 'Aangifte van werken'.
Meer informatie over het gebruik van Checkinatwork en het toepassingsgebied vindt u terug op de volgende webpagina: https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/index.htm
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### rsz-dmfa-check-in-at-work p-6ef7f2c3988df4afdd6dae3d (context by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### rsz-checkinatwork-webservice-page p-476d8af9648181a65eddddf6 (context by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Stappen voorafgaand aan de integratie van de REST-webservice
Zoals bij elke REST-API (Representational State Transfer API), moet u vóór de integratie van de REST-webservice in uw IT-systeem een aantal stappen doorlopen:
Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan.
Configureer het REST-kanaal in Chaman.
Vraag een toegangstoken aan.
Gebruik het toegangstoken voor de oproepen.
Raadpleeg de REST Documentation-website (in het Engels) Nieuw venster voor technische informatie over deze stappen.
```

### rsz-checkinatwork-webservice-page p-b98d0f43702bce13aae722c8 (cited by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
REST-webservice van Check in and out at work
Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem. Met de REST-webservice kunt u:
de aanwezigheid van werknemers registreren
de aanwezigheden van werknemers en eventuele opmerkingen raadplegen
De aanwezigheden moeten onmiddellijk en ter plaatse (in ‘real time’) geregistreerd worden. Daarna voert het systeem een asynchrone verwerking uit om eventuele opmerkingen bij deze registraties op te zoeken. Na enkele ogenblikken zijn de resultaten van de verwerking beschikbaar voor raadpleging.
```

### rsz-checkinatwork-webservice-page p-b9be1eb694a99ac4497683a7 (context by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Versies van de REST-webservice voor Check in and out at work
Versie 1.4.1
Documentatie OpenAPI 1.4.1 .zip - Nieuw venster
Handleiding
Gebruikershandleiding REST-webservice .pdf - Nieuw venster
```

### rsz-checkinatwork-faq-2025-10-15 p-cd559f01fa9d5c7e196f115a (context by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Gebruik de specifieke QR code “Check In and Out at Work” om aanwezigheden bij
schoonmaakwerken te registreren in “Check In and Out at Work”. Deze QR-code wordt standaard
gegenereerd op alle aangiften. U hoeft niet langer alle werkplaatsen aan te geven.
Consultatie en correcties van prestaties
33 Welke gegevens kan mijn organisatie raadplegen en corrigeren?
Uw organisatie kan de gegevens van uw eigen werknemers en werknemers in de keten van
onderaannemers raadplegen. Wijzigingen kunnen echter alleen worden doorgevoerd door de RSZ.
34 Hoe kan ik een registratie annuleren?
Je kan een registratie niet annuleren. Enkel als de schoonmaker een foutief ondernemingsnummer
of aangiftenummer heeft gebruikt kan er een correctie worden aangevraagd. In de andere gevallen
blijven foutieve registraties geregistreerd.
35 Hoe worden opmerkingen bij een registratie opgelost?
Er kunnen verschillende opmerkingen worden gegenereerd. Een overzicht van de opmerkingen vindt
u in de noodprocedures op de portaalsite.
Niet elke fout moet aan de RSZ worden gemeld. Alleen kritieke fouten, zoals een foutief
ondernemingsnummer of aangiftenummer, kunnen worden doorgegeven via de
6
managementwebapp door op het enveloppe-icoon te klikken.
36 Er werd een foutief ondernemings- of aangiftenummer gebruikt. Hoe vraag ik een wijziging aan en
binnen welke termijn?
```

### rsz-checkinatwork-faq-2025-10-15 p-9e9fda5b5d508c7a3bbcfb43 (cited by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Als de werknemer zich registreerde op (a) een foutief ondernemingsnummer of (b) een foutief
nummer van een aangifte van werken, dan kan de werkgever een wijziging aanvragen van de
registratiegegevens. Een aanvraag tot wijzigingen moet binnen de 30 dagen na de registratie in
kwestie gemeld worden door de RSZ te contacteren via de CIaO management webservice, door op
het enveloppe-icoon te klikken en het webformulier in te vullen.
37 Een werknemer is een IN of OUT registratie vergeten. Wat moet hij doen?
Als een werker vergeten is om een IN te registreren bij de start van de activiteiten, moet hij dat doen
zodra hij zich dat realiseert, als de activiteiten nog bezig zijn. Als de activiteiten echter al zijn voltooid,
moet hij de IN niet meer registreren.
Een werknemer die vergeet om zich uit te checken (OUT) bij het beëindigen van de activiteiten of
rustpauze moet dit later niet meer doen. Er zal dan een opmerking verschijnen in de CIaO
management app.
38 Wie moet een correctie aanvragen als een werknemer zich verkeerd heeft geregistreerd?
De onderneming waarvoor de registratie is gedaan, kan de registratie inzien en de correctie
aanvragen. Als beide ondernemingen toegang hebben tot de registratie, bijvoorbeeld in het geval van
een onderaannemer, kan onderling worden afgesproken wie de aanvraag tot correctie doet.
39 Hoe exporteer ik registraties?
U kunt de registraties exporteren via de online service of uw eigen registratiesysteem. De export is
beperkt tot een periode van maximaal 100 kalenderdagen.
40 Worden ondernemings- of rijksregisternummers gecontroleerd bij registratie?
```

### rsz-checkinatwork-faq-2025-10-15 p-9428cb19d07149c099fce6e5 (context by lk-5654916b-47ca-41cb-8f46-96cd08ec55fa)

```text
Er is geen toegangsbeperking op ondernemings- of rijksregisternummers bij registratie. Elke
registratie wordt geaccepteerd, maar achteraf worden controles uitgevoerd en eventuele
onregelmatigheden worden gesignaleerd door het systeem.
Verantwoordelijkheden
41 Wat zijn de verplichtingen van de aannemer?
Onderhouds- of schoonmaakactiviteiten die op een aangifte van werken zijn gemeld moeten
geregistreerd worden via CIaO. De aannemer die werken uitvoert, ongeacht of het om onderhoud,
schoonmaak- of andere activiteiten gaat die vallen onder de art.30bis wetgeving over werken in
onroerende staat, is verantwoordelijk voor de organisatie en de opvolging van het registratiesysteem.
• ORGANISATIE:
➔ De aannemer is verplicht om het registratiesysteem ter beschikking te stellen van
zijn schoonmakende onderaannemers. Hij kan afspraken maken met de
onderaannemer over de organisatie van een gelijkwaardig registratiesysteem.
➔ De aannemer is (mede)verantwoordelijk voor de levering, de plaatsing en de goede
werking van het registratieapparaat op de werkplaats. Hij maakt hiervoor goede
(lees schriftelijke) afspraken met zijn onderaannemers en zijn eigen
schoonmakende werknemers.
➔ De aannemer die beroep doet op een zelfstandige voor onderhouds- of
schoonmaakactiviteiten gaat na of de zelfstandige in het bezit is van een
registratiemiddel dat compatibel is met het registratieapparaat op de werkplaats.
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### programme-act-2026 p-53b2450c31c8663d5ce8efed (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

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

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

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

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### programme-act-2026 p-06a50aa47a73d628a4081a40 (context by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
Art. 131. Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027.
HOOFDSTUK 2. - Verlies van het voordeel van RSZ-bijdrageverminderingen
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-4507aefd9b2661495eef0229 (cited by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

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

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-91c7af8b7b9eb5b1af06f69c (context by lk-569650ff-bf6c-4d1a-8064-827785c5f1f5)

```text
sur la compétence de l’auteur de l’acte, le fondement juridique et l’accomplissement des formalités
prescrites.
*
PORTÉE ET FONDEMENT JURIDIQUE DU PROJET
2. Le projet d’arrêté royal soumis pour avis modifie l’arrêté royal du 11 février 2014
‘portant exécution des articles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies,
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### cleaning-attendance-royal-decree-2024 p-c592341104ba9553ccff9876 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 11. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om:
1° de in artikel 23, 2°, van de programmawet van 26 december 2022 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 23 van de programmawet van 26 december 2022 bedoelde natuurlijke personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die vaststellen dat de sociale persoonsgegevens niet op nauwkeurige, volledige of juiste wijze zijn opgeslagen, kunnen een aanvraag tot rechtzetting indienen bij de Rijksdienst voor Sociale Zekerheid.
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die hun recht tot rechtzetting uitoefenen, zullen, ter ondersteuning van hun aanvraag, alle bewijsstukken die in aanmerking kunnen worden genomen, moeten indienen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK IV. - Uitvoering van artikel 37, vijfde lid, van de programmawet van 26 december 2022
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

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

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### various-fiscal-provisions-act-2024-05-12 p-0a88afbe7a51d152f47a0e33 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Artikel 51 treedt in werking op 1 januari 2026 en is van toepassing op de kosten voor de levering die worden gedaan of gedragen in de loop van 1 januari 2026 tot 31 december 2026 en de verdeelkostprijzen die worden gedaan of gedragen in de loop van 1 januari 2026 tot 31 december 2026.
HOOFDSTUK 5. - Belastingkrediet voor de verhoging van de tussenkomst van de werkgever in een treinabonnement
```

### various-fiscal-provisions-act-2024-05-12 p-586c458d4878a2334fd74dd4 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° treinabonnement: een vervoersbewijs op naam voor verplaatsingen met de trein dat in hoofdzaak is ontworpen voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling en geldig is voor de verplaatsingen tussen een bepaalde vertrek- en aankomstplaats. Een gecombineerd of geïntegreerd vervoerbewijs voor meerdere vervoersmiddelen waaronder de trein wordt gelijkgesteld met een treinabonnement voor het gedeelte dat op de trein betrekking heeft;
2° referentie-abonnement: een treinabonnement voor de duur van een jaar in tweede klasse;
3° tussenkomst van de werkgever: de tussenkomst in een treinabonnement die bij toepassing van artikel 38, § 1, eerste lid, 9°, a, van het Wetboek is vrijgesteld van inkomstenbelastingen, desgevallend beperkt tot de tussenkomst die zou verschuldigd zijn voor een treinabonnement voor dezelfde periode/duur en dezelfde afstand in tweede klasse;
4° referentietussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een referentie-abonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst of een arbeidsreglement op 31 december 2023, en anderzijds, de prijs van een referentie-abonnement op diezelfde datum; dit percentage wordt afgerond op de hogere of lagere tweede decimaal naargelang het cijfer van de derde decimaal al dan niet 5 bereikt;
5° verhoogde tussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een treinabonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst op de datum van de betaling of toekenning van de tussenkomst van de werkgever en, anderzijds, de prijs van het referentie-abonnement voor dezelfde afstand op diezelfde datum; dit percentage wordt afgerond op de hogere of lagere tweede decimaal naargelang het cijfer van de derde decimaal al dan niet 5 bereikt;
6° verhogingspercentage: het percentage gelijk aan het verschil tussen de referentietussenkomst van de werkgever, met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever; dit percentage wordt desgevallend beperkt tot 7,5 p.c.t.;
7° Wetboek: het Wetboek van de inkomstenbelastingen 1992.
```

### various-fiscal-provisions-act-2024-05-12 p-e30bd877c4550155cdeee4b9 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 57. § 1. Aan de belastingplichtigen die onderworpen zijn aan de personenbelasting, de vennootschapsbelasting, de rechtspersonenbelasting of de belasting van niet-inwoners en een werkgever zijn als bedoeld in het tweede lid, wordt onder de in het derde en vierde lid vermelde voorwaarden een belastingkrediet verleend voor de verhoging van de tussenkomst van de werkgever in een treinabonnement.
Het in het eerste lid bedoelde belastingkrediet wordt verleend aan:
1° de werkgevers die onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
3° de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
Het belastingkrediet wordt enkel verleend wanneer de verhoogde tussenkomst van de werkgever minstens 79,3 pct. bedraagt.
Het belastingkrediet wordt:
1° verleend voor zover de tussenkomst van de werkgever niet door derden wordt vergoed;
2° niet verleend voor de tussenkomst van de werkgever in een treinabonnement waarvoor de derde betalersregeling als bedoeld in artikel 40 van het openbaredienstcontract gesloten tussen de Staat en de NMBS van toepassing is;
3° niet verleend voor de tussenkomst van de werkgever die wordt betaald of toegekend aan een werknemer die van dezelfde werkgever een mobiliteitsbudget ontvangt met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget;
4° niet verleend voor de tussenkomst van de werkgever die ten laste is van een buitenlandse inrichting van de belastingplichtige;
5° wat de aan de belasting van niet-inwoners onderworpen belastingplichtigen betreft, enkel verleend voor de tussenkomst van de werkgever die, de toepassing van paragraaf 4 buiten beschouwing gelaten, drukt op de in België behaalde of verkregen inkomsten die aan één van de in het eerste lid vermelde belastingen zijn onderworpen;
6° enkel verleend wanneer de tussenkomst van de werkgever is vastgelegd in een collectieve arbeidsovereenkomst, arbeidsreglement of individuele arbeidsovereenkomst en geldt zonder beperking in de tijd.
§ 2. Het bedrag van het belastingkrediet voor de verhoging van de tussenkomst van de werkgever in een treinabonnement is gelijk aan het product van:
- het bedrag van de tussenkomst van de werkgever die in het betrokken belastbare tijdperk is betaald of toegekend, gedeeld door de verhoogde tussenkomst van de werkgever, en
- het verhogingspercentage.
§ 3. Het belastingkrediet wordt verleend voor elk belastbaar tijdperk dat verbonden is met de aanslagjaren 2024, 2025, 2026, 2027 of 2028 voor de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027.
§ 4. In afwijking van de artikelen 49, 183 en 235, van het Wetboek, is de tussenkomst van de werkgever in een treinabonnement ten belope van het bedrag van het belastingkrediet dat voor die tussenkomst wordt verleend, niet als beroepskost aftrekbaar.
```

### various-fiscal-provisions-act-2024-05-12 p-98820bdd8b2f43f17f993f05 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 58. § 1. Het in dit hoofdstuk bedoelde belastingkrediet wordt volledig met de personenbelasting, vennootschapsbelasting, rechtspersonenbelasting of belasting van niet-inwoners verrekend.
Het belastingkrediet wordt tevens verrekend met de in titel VIII van het Wetboek bedoelde aanvullende belastingen op de personenbelasting.
Het gedeelte van het belastingkrediet dat niet kan worden verrekend, wordt terugbetaald indien het tenminste 2,50 euro bedraagt.
§ 2. Het in dit hoofdstuk bedoelde belastingkrediet wordt:
1° voor de toepassing van artikel 158 van het Wetboek aangemerkt als een belastingkrediet dat betrekking heeft op de in dat artikel vermelde inkomsten;
2° voor de toepassing van artikel 245, eerste lid, van het Wetboek gelijkgesteld met het in artikel 289ter van het Wetboek bedoelde belastingkrediet;
3° voor de toepassing van artikel 413/1, § 1, tweede lid, eerste en derde streepje, van het Wetboek gelijkgesteld met het in artikel 289ter van het Wetboek bedoelde belastingkrediet;
4° voor de toepassing van artikel 413/1, § 1, tweede lid, tweede en vierde streepje, van het Wetboek gelijkgesteld met de in de artikelen 289quater tot 295 van het Wetboek bedoelde voorafbetalingen, voorheffingen en andere elementen.
```

### various-fiscal-provisions-act-2024-05-12 p-c7e40971f899372709f2ae74 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 59. De bepalingen van de artikelen 56 tot 58 worden voor de toepassing van artikel 344, § 1, van het Wetboek gelijkgesteld met een bepaling van hetzelfde Wetboek.
```

### various-fiscal-provisions-act-2024-05-12 p-2492181937206913f2ab9310 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 60. De Koning kan:
- de nadere regels vastleggen voor het leveren van het bewijs dat aan de voorwaarden voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet is voldaan;
- nadere regels vastleggen voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet op de tussenkomst in een gecombineerd of geïntegreerd vervoerbewijs.
```

### various-fiscal-provisions-act-2024-05-12 p-19c777947922027fe031bf38 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 61. Dit hoofdstuk is van toepassing op de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027.
TITEL 3. - WIJZIGINGEN VAN DE PROGRAMMAWET VAN 27 DECEMBER 2004
```

### various-fiscal-provisions-act-2024-05-12 p-5c7638e7d7931eecfa89dc02 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 62. In artikel 429, § 5, van de programmawet van 27 december 2004, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in punt 2) worden de woorden "en dit op schriftelijke aanvraag ingediend bij de diensten aangeduid door de administrateur-generaal van de douane en accijnzen." vervangen door de woorden "en dit op elektronische wijze ingediend via de online applicatie PDIE van de FOD Financiën via dewelke de aanvragers online een aanvraag indienen voor de terugbetaling van accijnzen zoals omschreven in punt 1).";
2° punt 6), opgeheven bij de programmawet van 19 december 2014, wordt hersteld als volgt:
"6) a) De in het kader van punt 2) ingezamelde persoonsgegevens worden verwerkt in het kader van de artikelen 4 en 209/2 van de algemene wet van 18 juli 1977 inzake douane en accijnzen.
b) De verwerkingsverantwoordelijke voor de in het kader van punt 2) verzamelde en verwerkte persoonsgegevens is de Federale Overheidsdienst Financiën.
c) De personen die toegang hebben tot deze gegevens zijn de personeelsleden van de Algemene Administratie van de Douane en Accijnzen.
d) De volgende categorieën van persoonsgegevens worden verwerkt:
1° naam, adres, e-mailadres en telefoonnummer;
2° KBO-nummer of rijksregisternummer voor de in België gevestigde personen;
3° BIS-nummer en btw-nummer voor de niet in België gevestigde personen;
4° indien van toepassing adres van de zetel;
5° vergunningsnummer van de vergunning energieproducten en elektriciteit;
6° het bedrag van de terugbetaling;
7° het bankrekeningnummer waarop de terugbetaling moet uitgevoerd worden en de naam en het adres van de begunstigde.
e) De bewaartermijn van de in het kader van punt 2) ingezamelde persoonsgegevens bedraagt tien jaar na indiening van de terugbetalingsaanvraag bedoeld in punt 2)."
```

