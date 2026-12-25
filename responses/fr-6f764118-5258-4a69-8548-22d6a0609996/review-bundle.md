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
  "seconds": 14.9,
  "detail": "run by the remote factory executor at 369f21c876acc140621c8d8d92d6afaa9d5ba692"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at 369f21c876acc140621c8d8d92d6afaa9d5ba692"
 }
]
```

## lk-006692ec-32f2-4485-8574-e64532307ea4

- inputSha256: `e07f7a609ac828ac31e94376bc0fc29f2c5e20f1964b5ec0d27f07d5fe6e71e2`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (context), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (cited), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (context), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (context), rsz-ciao-who/p-487602b358727ca124d4c4dc (cited), rsz-ciao-who/p-1a5c618601d342f94901b74c (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-27f47c25ea1f28fe65969d35 (context), rsz-checkinatwork-rest-user-guide-1-4/p-fe5cfbc7a705de0acfefcb73 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8a6aff4bdc33da07b55825d1 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-149c2db62b2dcc9bdbad8088 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-82ecc5194e6d4e8682a57b67 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-49fb52ccdb1b96151cf17087 (context), rsz-checkinatwork-rest-user-guide-1-4/p-963066add3c6fc45e4516cf0 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-a6fa78d031cc1e93c81e98a8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-72d2900149a602f020d34ae8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-employer-management-guide/p-57d2e169f9a9f57df615304c (context), rsz-checkinatwork-employer-management-guide/p-06c0791c2bea35da128390bb (cited), rsz-checkinatwork-employer-management-guide/p-2b458b21a664c2ec736d8024 (context), rsz-checkinatwork-employer-management-guide/p-61d8dc52a7a42d62326094d6 (context), rsz-checkinatwork-employer-management-guide/p-7a6651e43bf44eb723ac8a33 (cited), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context), presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (cited), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-006692ec-32f2-4485-8574-e64532307ea4","kind":"definition","title":"Royal decree of 11 February 2014, art. 7, 4°, second sentence: the time of a presence registration is the timestamp RSZ places on receipt (since 1 April 2014, unchanged from 1 January 2027)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie."},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden."},{"id":"e3","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e4","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e9","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse."},{"id":"e10","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e11","sourceId":"rsz-ciao-who","passageId":"p-487602b358727ca124d4c4dc","quote":"Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren."},{"id":"e12","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"De datum waarop de IN of OUT heeft"},{"id":"e13","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8a6aff4bdc33da07b55825d1","quote":"\"registrationDate\": \"2019-08-28T14:15:22Z\","},{"id":"e14","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-149c2db62b2dcc9bdbad8088","quote":"\"registrationDate\": \"2019-08-28T15:15:22+02:00\","},{"id":"e15","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-963066add3c6fc45e4516cf0","quote":"De status van de aanwezigheid. Dit object heeft 2 eigenschappen:"},{"id":"e16","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-82ecc5194e6d4e8682a57b67","quote":"\"date\": \"2024-02-27T07:00:33.460412229+01:00\""},{"id":"e17","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e18","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-06c0791c2bea35da128390bb","quote":"Registratie-uur: tijdstip waarop de registratie werd gedaan in CIaO"},{"id":"e19","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e20","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e21","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de\nschoonmaaksector."},{"id":"e22","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:"},{"id":"e23","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"\"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.\"."},{"id":"e24","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014."},{"id":"e25","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e26","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"500.000"},{"id":"e27","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e28","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro."},{"id":"e29","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e30","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e31","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e32","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e33","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"RSZ, timestamping registrations.","evidenceIds":["e1"]},"action":{"text":"The registration time equals the timestamp RSZ places on receipt of a formally valid presence registration; other required data are derived by comparison with authentic sources.","evidenceIds":["e1","e2"]},"conditions":[{"text":"This rule operates only within the presence registration of the Welfare Act, that is on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2). That amount applies since 1 March 2016; before that date it was EUR 800,000. This record does not establish a rule for sites below the amount.","evidenceIds":["e25","e26","e27","e28"]}],"exceptions":[{"text":"Cleaning: since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, whatever the joint committee of the undertaking that carries them out, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. They have their own registration rules, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, data lk-a5c735e6-512e-4d89-8d46-95ee073a3342, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e29","e30","e31","e32","e33"]}],"timing":[{"text":"The royal decree of 16 September 2026 does not amend this sentence, so it continues after 31 December 2026; from 1 January 2027 it only repeals the last sentence of art. 7, 4° (arts. 3 and 8; see lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce). Art. 8, 6°, as replaced from the same date (art. 4), likewise makes the time of registration the time at which the sent data are recorded in the database, for which RSZ places a timestamp on receipt.","evidenceIds":["e1","e3","e4","e5","e6","e22","e23"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law) names Check in and out at work as RSZ's online service for the IN and OUT registrations and announces their start on 1 April 2027; it does not say how arrival or departure times are timestamped.","evidenceIds":["e7","e8"]},{"text":"RSZ guidance for Check in and out at work (employer page, leaflet and 'who' page, INSTRUCTION, not law): the person registers immediately and on site ('in real time'); an employer asks RSZ for changes to its own staff's registrations within 30 days of the registration date, with supporting evidence. The guidance does not say which time RSZ records for an arrival or a departure.","evidenceIds":["e9","e10","e11"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4) and CIaO Management guide (technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; the CIaO Management guide itself still describes it as the service for the cleaning sector; INSTRUCTION, not law): the sender supplies registrationDate, the date and time the IN or OUT took place (ISO 8601 with time zone); in the guide's example the request has registrationDate 2019-08-28T14:15:22Z and the answer 2019-08-28T15:15:22+02:00, which is one hour later on the clock but, read with its offset, one hour earlier (13:15:22Z), so the example is not consistent and does not show whether RSZ returns the sender's time unchanged; the answer also has a separate status object carrying its own date; registrations more than 10 minutes late are not accepted; the management application shows the 'registration hour' as the time the registration was made in CIaO.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]}],"limitations":["The archived Justel consolidation of royal-decree-2014-02-11 is updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. In the decree RSZ's receipt timestamp is the time of the registration (arts. 7, 4° and 8, 6°), without a separate rule for arrivals and departures; no guidance read says which time RSZ treats as official for them in Check in and out at work, so that stays open.","Flie must not present a device-side or queued time as the official registration time. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 124, b), replaces art. 31ter, § 2, first paragraph, 6°: the data now include 'het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek'. The Act names the time of registration of each arrival and departure but not who sets it; it does not contradict the decree's RSZ receipt timestamp.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 describes registrationDate as the date on which the IN or OUT took place, supplied by the sender, and its example answer returns a registrationDate (not the same instant as in the example request, see the fourth timing entry) plus a status date. Possible conflict between law and guidance, not resolved: arts. 7, 4° and 8, 6° (legislation) make the time recorded in the database with RSZ's receipt timestamp the registration time, while the webservice (guidance) records the time of the IN or OUT as sent, up to 10 minutes earlier. Which time an inspector treats as official is not stated. Committee report 024 says nothing on the timestamp.","In the REST user guide the example request has 2019-08-28T14:15:22Z and the example answer 2019-08-28T15:15:22+02:00, which are different instants, not the same moment in another time-zone notation. The conflict between art. 7, 4° (RSZ's receipt timestamp) and the guide (time supplied by the sender, at most 10 minutes earlier) is row 53 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and is not resolved.","Split on 25 December 2026 from lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc; this record states only the time of registration (art. 7, 4°, second sentence, and the derivation of other data).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e24"],"note":"Art. 18 of the royal decree. The archived consolidation shows no amendment of art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"The amending decree of 16 September 2026 leaves this sentence in place."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc","evidenceIds":["e1"],"note":"Successor for the time of registration (art. 7, 4°, second sentence, and the derivation of other data)."}]}
```

## lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83

- inputSha256: `9b57e0d542b7c7c9251220effe8a1a17a564ecfa3f493a814369f46c96173525`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-68bd240c1f461ae91e1475dc (context), rsz-checkinatwork-who-registers/p-1cdf2b07963c5b506ef38db4 (cited), rsz-checkinatwork-who-registers/p-5ae4797c472da929137286c8 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), rsz-checkinatwork-who-registers/p-3d5c05af5c549bde1596fa06 (context), rsz-checkinatwork-who-registers/p-7d35d2d317a24334578231c6 (cited), rsz-checkinatwork-who-registers/p-6154398cd81386848247801c (context), rsz-checkinatwork-who-registers/p-eaf117bae389eaad25c77925 (cited), rsz-checkinatwork-who-registers/p-f6de65862102a389aaa66c25 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83","kind":"obligation","title":"RSZ guidance (not law), for Checkinatwork as it works until 31 December 2026 (legal date, royal decree of 16 September 2026; RSZ guidance: until 31 March 2027): on construction sites of EUR 500,000 or more (not for cleaning activities) the employer or contractor ensures that its employees, subcontractors and subcontractors' employees are registered, by registering them itself or by clearly agreeing that they register themselves","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-1cdf2b07963c5b506ef38db4","quote":"Als werkgever of aannemer moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van uw onderaannemers geregistreerd zijn."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-1cdf2b07963c5b506ef38db4","quote":"de registratie zelf doen, of\nduidelijk afspreken met de werknemer of onderaannemer dat die zichzelf registreert."},{"id":"e3","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-1cdf2b07963c5b506ef38db4","quote":"Als u de werknemer of onderaannemer vraagt om de registratie zelf te doen, moet u een registratiemiddel ter beschikking stellen. Dat registratiemiddel kan ook de onlinedienst zijn."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e8","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e9","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e11","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e12","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e18","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-7d35d2d317a24334578231c6","quote":"Iedereen die bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden)"},{"id":"e19","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-eaf117bae389eaad25c77925","quote":"Schoonmaakactiviteiten vallen dus niet meer onder de IN-aanwezigheidsregistratie die specifiek is voor de CAW-toepassing."}],"actor":{"text":"Employer or contractor.","evidenceIds":["e1"]},"action":{"text":"Until 31 December 2026 (legal date): ensure that its employees, subcontractors and subcontractors' employees are registered, either by registering itself or by clearly agreeing that the employee or subcontractor registers.","evidenceIds":["e1","e2","e8","e9","e10"]},"conditions":[{"text":"If the employee or subcontractor is asked to self-register, the employer/contractor must provide a registration means, which may be the online service.","evidenceIds":["e3"]},{"text":"For construction work, only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (Welfare Act, art. 31bis, § 2). The RSZ page does not state the threshold.","evidenceIds":["e7"]}],"exceptions":[{"text":"Cleaning is excluded. RSZ guidance (same page): Checkinatwork is for construction work except cleaning, and cleaning work no longer falls under the Checkinatwork registration. Legislation: since 1 January 2024 (at the latest; art. 48) the presence registration section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, whatever the joint committee of the undertaking that carries them out, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. They have their own registration rules, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, data lk-a5c735e6-512e-4d89-8d46-95ee073a3342, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e18","e19","e13","e14","e15","e16","e17"]}],"timing":[{"text":"Legislation (default): this rule describes the Checkinatwork service as it works under the registration rules that apply until 31 December 2026, and ends on that day. The royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act of 30 May 2026 (mandatory registration on temporary or mobile construction sites) in force on 1 January 2027; from that date the employer can no longer register for its workers in advance and each person registers personally (lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad, lk-967f1df8-7ac8-4563-b2f0-690eba381d53).","evidenceIds":["e8","e9","e10"]},{"text":"RSZ guidance (INSTRUCTION, not law): the IN and OUT registration obligation only takes effect on 1 April 2027, and from that date works in immovable property can no longer be registered in Check in at work; read that way the current service stays in use until 31 March 2027. Guidance does not amend art. 8 of the royal decree.","evidenceIds":["e11","e12"]}],"limitations":["Source of the claim is an archived RSZ Checkinatwork web page (INSTRUCTION), not law; verify against the Welfare at Work Act (art. 31bis ff.), its implementing royal decrees and their current versions and effective dates before applying. The binding texts of the current rules are stated in lk-6c92090c-6c28-48df-b379-c858c73b7630 (art. 31sexies) and lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c (arts. 31quater and 31quinquies).","Flie relevance: supports an explicit 'who registers' agreement per site and a provided registration means during the current period only; the page does not prescribe the form of the agreement or its evidence. The choice to register for the worker ends with this rule: no record allows the employer to register for its workers after it ends.","Date conflict: this is conflict 1 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, covered by decision D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the default is the date of the instrument in force: the Check in and out at work rules apply from 1 January 2027 (royal decree of 16 September 2026, art. 8, putting chapter 1 of title 6 of the Programme Act of 30 May 2026 in force), so the current Checkinatwork rule ends on 31 December 2026. RSZ's 1 April 2027 is guidance only and does not amend art. 8; the company's administrator sets the date it applies, recorded as the company's own unvalidated value. The sources for both readings are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","RSZ's webservice page (rsz-checkinatwork-webservice-page) is not a source for this record: it is titled 'Check in and out at work webservice', its sections are headed 'REST-webservice van Check in and out at work' and 'Versies van de REST-webservice voor Check in and out at work', and it says presences must be registered immediately and on site, so it describes the Check in and out at work service, not the current Checkinatwork service. Its note that RSZ does not certify suppliers' software and that using a supplier's solution does not relieve the employer of its liability is recorded in lk-86ff7ca2-10ab-4379-9358-02b8660c302f (rule from 1 January 2027); RSZ's technical guidance for the IN and OUT service (REST user guide 1.4) is cited in lk-967f1df8-7ac8-4563-b2f0-690eba381d53.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d8cfcc55-d7ac-4a95-b2c1-8bc789a606d7","evidenceIds":["e1","e2","e3"],"note":"Successor for the current Checkinatwork period, taken from evidence e1 to e3 and e10 to e12 of the original (same passages). The original's webservice note is not carried over: its page concerns the Check in and out at work service."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The RSZ page is archived without a date, so the start of this guidance is not known. The registration rules it explains apply since 1 April 2014 (lk-6c92090c-6c28-48df-b379-c858c73b7630)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e10"],"note":"Exclusive. Date in the law: art. 8 of the royal decree of 16 September 2026 brings the new registration rules into force on 1 January 2027. RSZ guidance says that the present service is used until 31 March 2027 (see timing); it does not amend the decree."},"verifiedOn":"2026-12-25"}}
```

## lk-617d7841-2697-495a-ba4d-e642b3b1e8e0

- inputSha256: `f2bb1a85e1bb28985d6af21cbad325a4f9b2f92331e3907830488c0d52dede8e`
- dependencyDigests: `{"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5": "dc594cda3adf666db9f9846a2af19456ea8a35dc7ac4b10001e065d327d740fa"}`
- passages: eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (cited), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (cited), eu-ai-act-regulation-2024-1689/p-7703580785ce574fb8a401e5 (context), eu-ai-act-regulation-2024-1689/p-bdeef1367d5a51839c3aade9 (cited), eu-ai-act-regulation-2024-1689/p-b7b97e893121fd2b1f539379 (context), eu-ai-act-regulation-2024-1689/p-015b2cae79a8fbfe893a95e1 (cited), eu-ai-act-regulation-2024-1689/p-cca9b2cd66b1202351ab0de7 (context), eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-b082dc361adc270efaf212cf (cited), eu-ai-act-regulation-2024-1689/p-0d6e21b258d8a0e163a3f02d (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-617d7841-2697-495a-ba4d-e642b3b1e8e0","kind":"deadline","title":"AI Act Article 73(3), future rule (high-risk classification starts on 2 December 2027 for Annex III systems and on 2 August 2028 for Annex I systems): a widespread infringement, or a serious incident that seriously and irreversibly disrupts critical infrastructure, must be reported immediately and at the latest two days after awareness","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een ernstige en onomkeerbare verstoring van het beheer of de exploitatie van kritieke infrastructuur;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-015b2cae79a8fbfe893a95e1","quote":"„wijdverbreide inbreuk”: alle handelingen of omissies die in strijd zijn met het Unierecht ter bescherming van de belangen van natuurlijke personen, waarbij:"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-015b2cae79a8fbfe893a95e1","quote":"schade is veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen met verblijfplaats in ten minste twee andere lidstaten dan de lidstaat waar:"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-015b2cae79a8fbfe893a95e1","quote":"schade is veroorzaakt, wordt veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen, en die gemeenschappelijke kenmerken hebben, waaronder dezelfde onrechtmatige praktijk of een inbreuk op hetzelfde belang, en die zich gelijktijdig voordoen en door dezelfde operator worden begaan in ten minste drie lidstaten;"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b082dc361adc270efaf212cf","quote":"In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e16","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e17","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e18","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e19","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e20","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e21","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht."}],"actor":{"text":"Provider of a high-risk AI system placed on the Union market.","evidenceIds":["e1"]},"action":{"text":"Reports it to the market surveillance authority of the Member State where the incident occurred.","evidenceIds":["e2","e1"]},"conditions":[{"text":"The case is a widespread infringement, or a serious incident under Article 3(49)(b): a serious and irreversible disruption of the management or operation of critical infrastructure.","evidenceIds":["e2","e3","e4"]},{"text":"Widespread infringement (Article 3(61)): acts or omissions contrary to Union law protecting the interests of natural persons that harm or are likely to harm collective interests, either of persons residing in at least two Member States other than the one linked to the act, the provider or the infringing deployer, or, with common features and at the same time, by the same operator in at least three Member States.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Annex III systems whose provider is subject to Union legal instruments with equivalent reporting duties: reporting of serious incidents is limited to incidents under Article 3(49)(c), breach of Union-law obligations protecting fundamental rights (Article 73(9)). The two-day limit for critical-infrastructure incidents then does not apply under this article.","evidenceIds":["e8","e9"]},{"text":"Systems that are safety components of devices, or are themselves devices, under Regulations (EU) 2017/745 and (EU) 2017/746: reporting is likewise limited to Article 3(49)(c) incidents and goes to the national competent authority designated for that purpose (Article 73(10)). The two-day limit for critical-infrastructure incidents then does not apply under this article.","evidenceIds":["e10","e9"]},{"text":"Provider of a high-risk system for which the AI Office is competent under Article 75(1): it reports every serious incident to the AI Office instead; Article 73(2) to (9), including this time limit, applies accordingly (Article 75(1 bis)).","evidenceIds":["e11"]},{"text":"High-risk systems under Article 6(1) related to products under Annex I, section B: Article 73 is not among the provisions that apply to them (Article 2(2)).","evidenceIds":["e12"]},{"text":"Existing systems (Article 111(2)): where a high-risk system was placed on the market or put into service before the application date for Chapter III given in Article 113, the Regulation applies to its operators only if the design of the system is significantly changed from that date. Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e19","e20"]},{"text":"Article 111(2) does not cover the systems of Article 111(1): AI components of the large-scale IT systems set up under the acts in Annex X, placed on the market or put into service before 2 August 2027. These must be brought into line with the Regulation by 31 December 2030.","evidenceIds":["e19","e21"]}],"timing":[{"text":"Immediately, and at the latest two days after the provider or, where applicable, the deployer becomes aware of the incident.","evidenceIds":["e2"]},{"text":"Where necessary to ensure timely reporting, an initial incomplete report may be made, followed by a complete report (Article 73(5)).","evidenceIds":["e13"]},{"text":"The Regulation applies in general from 2 August 2026, and Article 73 is not among the listed exceptions. The high-risk classification rules of Article 6 apply only from 2 December 2027 (Annex III) or 2 August 2028 (Annex I) (Article 113).","evidenceIds":["e14","e15","e16","e17"]}],"limitations":["UNKNOWN: whether a widespread infringement must still be reported within two days where Article 73(9) or (10) limits reporting to Article 3(49)(c) incidents. Those paragraphs speak of serious incidents and do not mention widespread infringements.","UNKNOWN: how Article 73 operates before the classification rules of Article 6 apply to a system. Article 113 does not say so expressly; no conclusion is drawn here.","The general duty and the 15-day limit are in lk-3cda3b61-f1c4-474f-8cea-5184bca443e5; the staged dates in lk-a0e931a9-797c-4080-8aa1-289a836b9dc2. Article 73(6) (investigation after the report), Article 60(7) (testing in real-world conditions) and the deployer duty to inform the provider in Article 26(5) are not restated. The Commission guidance announced in Article 73(7) was not found in the archive or read. The text counts in days and does not say here how the period is calculated.","Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","UNKNOWN: Article 111(2) refers to one application date for Chapter III, but Article 113 gives that chapter more than one. The archived text does not say in words which date counts for which system."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f","evidenceIds":["e2"],"note":"Successor for Article 73(3): two-day limit."},{"type":"EXCEPTION_TO","target":"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5","evidenceIds":["e2"],"note":"Same report as in that record; this time limit applies notwithstanding the general limit of Article 73(2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e14","e15","e18","e17"],"note":"Latest start among the parts the rule needs. Article 73 of Regulation (EU) 2024/1689 (AI Act) is in Chapter IX, which falls under the general application date of 2 August 2026. It concerns high-risk systems, and the classification and requirements of Chapter III, Sections 1 to 3, apply only from 2 December 2027 (Annex III) and 2 August 2028 (Article 6(1) and Annex I) under Article 113, as changed by Regulation (EU) 2026/1744. From 2 August 2028 the rule applies to every group in the record. It applies earlier to Annex III systems, and whether it already has effect between 2 August 2026 and 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6

- inputSha256: `b14754c4bce789aa2885ab6d198d08c2269223e8f77e314e39f340afbea1d50a`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (context), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (cited), eu-ai-act-regulation-2024-1689/p-00337c731c9b9f7c110fa370 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6","kind":"obligation","title":"AI Act Article 26(11), future rule (applies from 2 December 2027): deployers of Annex III high-risk AI systems that make or help make decisions about natural persons must inform those persons that the system is applied to them","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b50d2def93e06e82b41964b0","quote":"Onverminderd artikel 50 van deze verordening informeren gebruiksverantwoordelijken van in bijlage III bedoelde AI-systemen met een hoog risico die beslissingen met betrekking tot natuurlijke personen nemen of helpen nemen, de natuurlijke personen dat het AI-systeem met een hoog risico op hen wordt toegepast. Op AI-systemen met een hoog risico die voor rechtshandhavingsdoeleinden worden gebruikt, is artikel 13 van Richtlijn (EU) 2016/680 van toepassing."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht."}],"actor":{"text":"Deployers of Annex III high-risk AI making or assisting decisions about natural persons.","evidenceIds":["e1"]},"action":{"text":"Inform affected natural persons that the high-risk AI system is applied to them.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to article 50.","evidenceIds":["e1"]}],"exceptions":[{"text":"For high-risk AI used for law enforcement, Directive 2016/680 article 13 applies.","evidenceIds":["e1"]},{"text":"Existing systems (Article 111(2)): where a high-risk system was placed on the market or put into service before the application date for Chapter III given in Article 113, the Regulation applies to its operators only if the design of the system is significantly changed from that date. Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e4","e5"]},{"text":"Article 111(2) does not cover the systems of Article 111(1): AI components of the large-scale IT systems set up under the acts in Annex X, placed on the market or put into service before 2 August 2027. These must be brought into line with the Regulation by 31 December 2030.","evidenceIds":["e4","e6"]}],"timing":[{"text":"Not yet applicable. Chapter III, Sections 1 to 3 (which include Article 26) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III.","evidenceIds":["e2","e3"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions before applying.","UNKNOWN: Article 111(2) refers to one application date for Chapter III, but Article 113 gives that chapter more than one. The archived text does not say in words which date counts for which system.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e2","e3"],"note":"Future rule. Article 26(11) of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3, and the record concerns only Annex III systems. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply to such systems from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64395198-ff1a-4756-92a3-2a572d84805d

- inputSha256: `3af5383245cf55a2b7e2858eed82a50726de3bb3c0c4a59830fd609b98dbe791`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2026-02-10/p-d290849426d5773018517fa4 (cited), various-fiscal-provisions-act-2026-02-10/p-d82bff811c87c3cfe1073acb (cited), various-fiscal-provisions-act-2026-02-10/p-0a94ea750d7587eab7351c81 (context), mobility-greening-act-2021-11-25/p-cecee296d6ca5514a7d8f976 (context), mobility-greening-act-2021-11-25/p-37c7aa3c12a3d7aa86d4663e (cited), mobility-greening-act-2021-11-25/p-8832d3d73d7c94e5d337e77e (context), mobility-greening-act-2021-11-25/p-cb56690c50b409575ef277d4 (cited), mobility-greening-act-2021-11-25/p-0e24ddbdf2027d887a039dff (cited), mobility-greening-act-2021-11-25/p-c094adee9861fd745f8279e1 (context), various-fiscal-provisions-act-2026-02-10/p-11cc97f496b772ab84fd1b2c (cited), various-fiscal-provisions-act-2026-02-10/p-9e374a029eb86db7af28051a (context), mobility-greening-act-2021-11-25/p-f2442ddfa06dc2013ea551e6 (context), various-fiscal-provisions-act-2026-02-10/p-8aa6d1345de630f7de00e4de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64395198-ff1a-4756-92a3-2a572d84805d","kind":"financial","title":"ITC 1992 art. 550, first and fourth paragraphs, only for taxable periods starting from 1 January 2026 and before 1 January 2028: car costs for vehicles bought, leased or hired from 1 July 2023 to 31 December 2025 are deductible at 120 pct. minus 0.5 pct. x coefficient x g CO2/km, or at 0 pct. where the registration service has no emission data","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd vóór 1 januari 2026 aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 pct. - (0,5 pct. * coëfficiënt * aantal gram CO2 per kilometer), waarbij de coëfficiënt wordt vastgesteld op 1 voor voertuigen met enkel een dieselmotor en op 0,95 voor andere voertuigen."},{"id":"e2","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"Wanneer het voertuig is uitgerust met een aardgasmotor en een belastbaar vermogen heeft van minder dan 12 fiscale paardenkracht wordt de coëfficiënt verder verlaagd tot 0,90."},{"id":"e4","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-37c7aa3c12a3d7aa86d4663e","quote":"4° in het vierde lid worden de woorden \"50 pct.\" vervangen door de woorden \"25 pct.\";"},{"id":"e5","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-0e24ddbdf2027d887a039dff","quote":"Artikel 11, 4°, treedt in werking op 1 januari 2027 en is van toepassing vanaf het aanslagjaar 2028 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2027."},{"id":"e6","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"en bedraagt het tarief 0 pct. indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen."},{"id":"e7","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-11cc97f496b772ab84fd1b2c","quote":"De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026."},{"id":"e8","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-37c7aa3c12a3d7aa86d4663e","quote":"1° in het eerste lid worden de woorden \"vóór 1 januari 2026\" vervangen door de woorden \"vóór 1 juli 2023\" en wordt de laatste zin aangevuld met de woorden \"en kan niet lager zijn dan 50 pct."},{"id":"e9","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-37c7aa3c12a3d7aa86d4663e","quote":"2° het tweede en het vierde lid worden opgeheven;"},{"id":"e10","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-cb56690c50b409575ef277d4","quote":"Artikel 11, 1° tot 3°, 4° /1 en 5°]2, treedt in werking op 1 januari 2028 en is van toepassing vanaf het aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028."},{"id":"e11","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:"},{"id":"e12","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"a) met betrekking tot elektriciteitskosten: 100 pct.;"},{"id":"e13","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;"},{"id":"e14","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"c) wat de andere kosten betreft: tegen het percentage bepaald door de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct."},{"id":"e15","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d290849426d5773018517fa4","quote":"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."}],"actor":{"text":"A taxpayer deducting professional costs of an ITC art. 65 vehicle bought, leased or hired from 1 July 2023 to 31 December 2025.","evidenceIds":["e1","e2"]},"action":{"text":"Deducts those costs at 120 pct. minus 0.5 pct. x coefficient x g CO2/km, within the maximum of the fourth paragraph.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The coefficient is 1 for vehicles with only a diesel engine and 0.95 for other vehicles; for a natural-gas engine with a taxable power of less than 12 fiscal horsepower it is 0.90.","evidenceIds":["e1","e3"]},{"text":"The rate is capped unless the vehicle emits no CO2. The cap has its own records because it changes: 50 pct. for taxable periods starting before 1 January 2027 (lk-5e1340aa-ccf4-414d-87b2-84c34978b92d) and 25 pct. for taxable periods starting from 1 January 2027 (lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3).","evidenceIds":["e2","e4","e5"]}],"exceptions":[{"text":"The rate is 0 pct. where the vehicle registration service (DIV) has no CO2 emission data for the vehicle.","evidenceIds":["e6"]},{"text":"Plug-in hybrids (ITC art. 36, § 2, tenth paragraph) acquired in the same period: the fifth paragraph derogates from the first and fourth paragraphs and sets a rate per type of cost: electricity costs 100 pct.; petrol and diesel costs the rate under the fourth paragraph; other costs the formula rate, at most 75 pct., or 100 pct. where the vehicle emits at most 50 g CO2/km. This derogation falls away where art. 198bis ITC applies (next point).","evidenceIds":["e11","e12","e13","e14"]},{"text":"Limit on that derogation: art. 198bis ITC, as replaced by art. 57 of the Act of 10 February 2026, reads that art. 66, § 1/1, and art. 550, third and fifth paragraphs, do not apply. It does not mention the first and fourth paragraphs. Read together, where art. 198bis applies the formula, with the maximum of the fourth paragraph, covers all costs of such a plug-in hybrid, electricity included.","evidenceIds":["e15","e11","e1","e2"]}],"timing":[{"text":"Applies from assessment year 2027 linked to a taxable period starting on or after 1 January 2026.","evidenceIds":["e7"]},{"text":"For taxable periods starting on or after 1 January 2028 the first paragraph covers only vehicles acquired before 1 July 2023, and the fourth paragraph is repealed.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"120 pct.; 0.5 pct. per g CO2/km; coefficients 1, 0.95 and 0.90; 0 pct. without emission data.","evidenceIds":["e1","e3","e6"]}],"limitations":["Archived texts: art. 550 of the Income Tax Code 1992 (ITC) as replaced by art. 58 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10), and arts. 11 and 12 of the consolidated Act of 25 November 2021 (mobility-greening-act-2021-11-25). Dutch text only; the French text was not compared.","Split on 25 December 2026 from the compound record lk-8f265af6-6cb0-4886-81ef-917736f32785, which joined rules of art. 550 with different periods.","UNKNOWN: art. 11 of the Act of 25 November 2021 was written for art. 550 as inserted by art. 10 of that Act. Art. 58 of the Act of 10 February 2026 later replaced art. 550 and does not mention art. 11. The paragraphs and words that art. 11 changes are still in the same place in the replaced text, but no consolidated art. 550 for income year 2027 or later is archived that confirms the result.","The 2026 text says 'tot 31 december 2025', where the version of the Act of 18 December 2025 said 'tot en met 31 december 2025'. The first paragraph covers vehicles acquired 'vóór 1 januari 2026'. Whether 31 December 2025 itself is included in 'tot' is not settled by the archived texts.","Only where art. 198bis ITC does not apply do plug-in hybrids acquired in this period have separate rates per type of cost: petrol and diesel (lk-997fd237-071c-4dd4-b27a-1b3f316551a1), electricity (lk-957f63b6-ea62-4d72-b0a0-3fd8c836424b) and other costs (lk-8b9d0a23-0530-4a95-8ff3-5f53b8cecf58). The CO2 value for certain plug-in hybrids is in lk-ce619912-632c-4173-b639-e89a0cecab6e.","UNKNOWN: which taxpayers art. 198bis covers. The archived article does not name them and its heading in the Code is not archived. Its number points to the corporate-tax part of the Code, which would mean that a company subject to corporate tax cannot use the separate plug-in hybrid rates, but the archive does not confirm this. A company should have this checked before it applies the separate rates.","Which rate applies to these vehicles for taxable periods starting on or after 1 January 2028 is not worked out here.","Not set out here: rounding of the rate to the nearest tenth (first paragraph), the deduction of capital losses (eighth paragraph) and the King's powers in the ninth and tenth paragraphs.","Income-tax rule for the taxpayer's own return, not a payroll, reimbursement or mileage rate. Flie does not compute taxes. Not legal advice and not an executable rule; empty arrays do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f265af6-6cb0-4886-81ef-917736f32785","evidenceIds":["e1","e2"],"note":"Art. 550, first and fourth paragraphs: formula for vehicles acquired from 1 July 2023 to 31 December 2025."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e7"],"note":"Art. 59 of the Act of 10 February 2026: with effect from 1 January 2026, from assessment year 2027 linked to a taxable period that starts on or after that date. The start of the taxable period decides, not the date of the cost."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e8","e9","e10"],"note":"Exclusive. Art. 11, 1° and 2°, limits the formula to vehicles acquired before 1 July 2023 and repeals the fourth paragraph. This applies from assessment year 2029 linked to a taxable period starting on or after 1 January 2028 (art. 12 of the Act of 25 November 2021). For a financial year that starts before that date and runs on into 2028, this rule still applies until that financial year ends."},"verifiedOn":"2026-12-25"}}
```

## lk-70b58898-5f13-44db-88a4-e6159ccc3de3

- inputSha256: `b0feb13fa60c7ba7b24c63af655e5cf910e249f02275ef771d46fe6825f93810`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (context), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (cited), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70b58898-5f13-44db-88a4-e6159ccc3de3","kind":"obligation","title":"AI Act Article 26(4), future rule (applies from 2 December 2027 for Annex III systems and from 2 August 2028 for Annex I systems): deployers who control the input data of a high-risk AI system must ensure that the data are relevant and sufficiently representative for its intended purpose","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Onverminderd de leden 1 en 2 zorgt de gebruiksverantwoordelijke, voor zover hij controle heeft over de inputdata, ervoor dat de inputdata relevant en voldoende representatief zijn voor het beoogde doel van het AI-systeem met een hoog risico."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht."}],"actor":{"text":"Deployer of a high-risk AI system.","evidenceIds":["e1"]},"action":{"text":"Ensure input data are relevant and sufficiently representative for the system's intended purpose.","evidenceIds":["e1"]},"conditions":[{"text":"To the extent that the deployer controls input data.","evidenceIds":["e1"]}],"exceptions":[{"text":"Article 26 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them (Article 2(2)).","evidenceIds":["e5"]},{"text":"Existing systems (Article 111(2)): where a high-risk system was placed on the market or put into service before the application date for Chapter III given in Article 113, the Regulation applies to its operators only if the design of the system is significantly changed from that date. Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e6","e7"]},{"text":"Article 111(2) does not cover the systems of Article 111(1): AI components of the large-scale IT systems set up under the acts in Annex X, placed on the market or put into service before 2 August 2027. These must be brought into line with the Regulation by 31 December 2030.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Not yet applicable. Chapter III, Sections 1 to 3 (which include Article 26) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","UNKNOWN: Article 111(2) refers to one application date for Chapter III, but Article 113 gives that chapter more than one. The archived text does not say in words which date counts for which system.","Research proposition, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce

- inputSha256: `28c430c3e860c5c7376d55a2495ba7f7dd78d494e521862bf8b9ef19f34ca7d3`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (context), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (cited), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (context), royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (cited), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context), presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (cited), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce","kind":"obligation","title":"Until 31 December 2026: on construction sites of EUR 500,000 or more, a presence registration made one or more days in advance must state the day or days of actual presence (royal decree of 11 February 2014, art. 7, 4°, last sentence; repealed from 1 January 2027; not for cleaning activities)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld."},{"id":"e2","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e3","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e4","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e6","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e9","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014."},{"id":"e10","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"Wanneer een registratie wordt uitgevoerd een of meer dagen vóór de dag(en) van aanwezigheid waarop die betrekking heeft, dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld."},{"id":"e11","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"500.000"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e15","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro."},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e18","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e19","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e20","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Whoever registers in advance: a self-employed person for own work, or an employer for its employees (art. 10).","evidenceIds":["e11"]},"action":{"text":"State the day or days of actual presence to which the registration relates.","evidenceIds":["e1","e10"]},"conditions":[{"text":"This rule operates only within the presence registration of the Welfare Act, that is on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2). That amount applies since 1 March 2016; before that date it was EUR 800,000. This record does not establish a rule for sites below the amount.","evidenceIds":["e12","e13","e14","e15"]},{"text":"The registration is made one or more days before the day or days of presence.","evidenceIds":["e10"]}],"exceptions":[{"text":"Cleaning: since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, whatever the joint committee of the undertaking that carries them out, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. They have their own registration rules, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, data lk-a5c735e6-512e-4d89-8d46-95ee073a3342, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"The sentence is repealed from 1 January 2027 (royal decree of 16 September 2026, arts. 3 and 8).","evidenceIds":["e2","e3","e4","e5"]},{"text":"RSZ guidance (INSTRUCTION, not law) puts the start of the new registration duty on 1 April 2027 and says that from then works in immovable property can no longer be registered in Check in at work. It says nothing about this sentence and does not amend the decree.","evidenceIds":["e6","e7","e8"]}],"limitations":["Registration in advance itself is recorded in lk-3a60caae-c47c-45de-9958-a4f762dd081d and ends on the same day. No replacing rule exists; from 1 January 2027 registration is at each arrival and departure (lk-47f4364c-db3f-4846-b262-8988321a843c).","No archived text with legal force says what happens to registrations made in December 2026 for days from 1 January 2027.","Text read in the archived Justel consolidation, updated to 19 December 2022.","Split on 25 December 2026 from lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc; this record states only the duty to state the days of actual presence for a registration made in advance (art. 7, 4°, last sentence).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e9"],"note":"Art. 18 of the royal decree. The archived consolidation shows no amendment of art. 7."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3","e4","e5"],"note":"Exclusive: repealed by art. 3 of the royal decree of 16 September 2026, in force on 1 January 2027 (art. 8)."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc","evidenceIds":["e1"],"note":"Successor for the duty to state the days of actual presence for a registration made in advance (art. 7, 4°, last sentence)."}]}
```

## lk-9961669c-8a82-4e68-95fb-433361188495

- inputSha256: `75e4928bfd8dd5689cefc9ec4d7dd86f3a057f43920537ce32ded2b5ab96855d`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), programme-act-2026/p-f77dbd677a25736631d407d1 (cited), programme-act-2026/p-12bd71bb5e282e08996dcfb9 (cited), programme-act-2026/p-dd0dc6844b499ac3b1b91071 (context), welfare-act-1996/p-e8f95c7194d40eae7e49cb27 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (cited), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), programme-act-2026/p-73f552ae7e0c95023b28fbf8 (context), programme-act-2026/p-7db90b6cf7cf296e77c7f072 (context), programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (cited), programme-act-2026/p-c413117258a104c27d2b409b (context), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-160e4420d8f4ab4e68a49326 (context), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-d0d0aaaf4afae404c69d6a0b (cited), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-cecef2ba15bc42409d3b7211 (cited), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-2f6bf02d128c6d1fbd1d1c1d (context), personal-income-tax-reform-act-2026-07-15/p-cc6c796ecf26b7172865124e (context), personal-income-tax-reform-act-2026-07-15/p-e83fe2babf8c0d253782b078 (cited), personal-income-tax-reform-act-2026-07-15/p-70ae02c757db6c354721427d (cited), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (context), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (cited), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-7642943eba86c5fd46c4ad46 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-f86e806e252acbe87f81c5ab (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (cited), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9961669c-8a82-4e68-95fb-433361188495","kind":"threshold","title":"Art. 275^1 WIB 92, from 1 January 2027 (pay paid or granted from that date): overtime withholding exemption of 24.75% of the overtime-premium base, raised by art. 95/1 KB/WIB 92 to 32.19% for hours with a 20% premium and 41.25% for hours with a 50 or 100% premium, for the first 180 hours (280 hours for imposed road/rail works with electronic presence registration), then reduced by the correction factor of art. 275^0/2","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden"},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002"},{"id":"e3","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren"},{"id":"e4","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e6","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e7","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-12bd71bb5e282e08996dcfb9","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e10","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of"},{"id":"e11","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e12","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-339778fe3192c901481f11f3","quote":"Aanwezigheidsregistratiesysteem"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon"},{"id":"e16","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"- tussen 1 januari 2027 en 31 december 2027: 97 pct.;"},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"die wordt ingehouden op de bezoldigingen die worden betaald of toegekend"},{"id":"e19","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e20","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"},{"id":"e21","sourceId":"programme-act-2026","passageId":"p-6ddb6a41b98cf86ba71cdfda","quote":"Art. 33. Deze afdeling treedt in werking op 1 januari 2027."},{"id":"e22","sourceId":"kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor","passageId":"p-d0d0aaaf4afae404c69d6a0b","quote":"De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing"},{"id":"e23","sourceId":"kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor","passageId":"p-cecef2ba15bc42409d3b7211","quote":"Dit besluit treedt in werking op 1 januari 2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend."},{"id":"e24","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e25","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"},{"id":"e26","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-e83fe2babf8c0d253782b078","quote":"worden de woorden \"artikel 38, § 1, eerste lid, 30° \" vervangen door de woorden \"artikel 38, § 1, eerste lid, 29° /1 en 30° \"."},{"id":"e27","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-70ae02c757db6c354721427d","quote":"Dit hoofdstuk treedt in werking op 1 april 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."},{"id":"e28","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek"},{"id":"e29","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e30","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-ce8b9af85c8cd411f28dd9ee","quote":"\"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd.\""},{"id":"e31","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f86e806e252acbe87f81c5ab","quote":"3° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend."},{"id":"e32","sourceId":"programme-act-2025-07-18","passageId":"p-afcde47aa5ecb7c400c805c6","quote":"worden in de bepaling onder 3° de woorden \"30 juni 2025\" vervangen door de woorden \"31 december 2025\"."},{"id":"e33","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"in het zesde lid worden de woorden \"eerste 130 uren\" vervangen door de woorden \"eerste 180 uren\""},{"id":"e34","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."}],"actor":{"text":"Employers subject to the Act of 5 December 1968 for workers under the Labour Act of 16 March 1971 in category 1 (art. 330 Programme Act of 24 December 2002), recognised temporary work agencies for such workers, and the listed public companies, that withhold payroll tax on remuneration for overtime.","evidenceIds":["e1","e2"]},"action":{"text":"Are exempted from paying over to the Treasury part of the payroll withholding tax on remuneration for overtime that gives right to a legal overtime premium under art. 29 Labour Act or art. 7 of royal decree no. 213 (construction joint committee): the statutory 24.75% of the gross remuneration used as the basis for the overtime premium (third paragraph), which art. 95/1 KB/WIB 92, under the fourth paragraph, raises to 32.19% for an hour with a 20% statutory overtime premium and 41.25% for an hour with a 50 or 100% premium. The resulting amount is then reduced in proportion to the correction factor of art. 2750/2 (twelfth paragraph).","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The payroll withholding tax must be withheld in full on that remuneration.","evidenceIds":["e1"]},{"text":"The 280-hour ceiling applies only to employers mainly carrying out road works (excluding laying underground pipes and cables) or rail works that the authorities directly or indirectly require at weekends, on public holidays or at night, that use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and only for workers who actually performed those works during all overtime hours for which the exemption is claimed; temporary work agencies qualify for agency workers placed with such employers on the same condition of actual works.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Chapter V, section 4 of the Welfare Act is the section 'Aanwezigheidsregistratiesysteem' on presence registration on temporary or mobile construction sites (arts. 31bis ff.).","evidenceIds":["e14","e15"]},{"text":"The employer must prove, with its withholding-tax declaration, that the workers concerned performed overtime giving right to a legal overtime premium in the declared period; the King sets the proof details.","evidenceIds":["e16"]},{"text":"The correction factor depends on when the pay is paid or granted, not on when the overtime was worked: 97% for pay in 2027. The percentages for later years and the power of the King to change them are in lk-711fc805-b672-4921-a249-07837543b912.","evidenceIds":["e17","e18"]},{"text":"The ceilings of 180 and 280 hours as stated here apply to overtime worked from 1 January 2026 (arts. 48 and 49 of the Act of 15 July 2026). For overtime worked before that date and paid in 2027 the correction factor applies too, but the archived texts do not settle which ceiling counts (see the limitations of lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64).","evidenceIds":["e33","e34","e18"]}],"exceptions":[{"text":"The exemption does not apply to overtime that qualifies for the income-tax exemption of art. 38, § 1, first paragraph, 29°/1 (240 voluntary overtime hours) and 30°. The reference to 29°/1 applies only to overtime worked from 1 April 2026 (arts. 45 and 46 of the Act of 15 July 2026); for overtime worked earlier and paid in 2027 this paragraph excludes only 30°.","evidenceIds":["e19","e26","e27"]},{"text":"The exemption does not apply either to voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours (art. 9, § 3 of the Act of 31 July 2023), also when it is paid in 2027: 120 such hours worked from 1 January to 31 March 2026 (art. 9, § 1, 4°, added by art. 54 of the Act of 10 February 2026), and 120 such hours worked from 1 January to 31 December 2025 and paid or granted at the latest on 31 December 2027 (3°, as changed by art. 68 of the Programme Act of 18 July 2025).","evidenceIds":["e28","e29","e30","e31","e32"]}],"timing":[{"text":"The twelfth paragraph of art. 2751 (reduction by the correction factor) enters into force on 1 January 2027 (Programme Act of 30 May 2026, arts. 20 and 33). The other paragraphs are the same as for overtime worked from 1 January 2026.","evidenceIds":["e20","e9","e21"]},{"text":"From 1 January 2027 the royal decree of 20 November 2026 adds a third withholding-tax return used only to correct the amount that, because of the correction factor of art. 2750/2, effectively need not be paid over; it applies to remuneration paid or granted from that date.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"24.75% of the overtime-premium base, raised to 32.19% for an hour with a 20% statutory premium and 41.25% for an hour with a 50 or 100% premium; correction factor 97% for pay in 2027; 180 hours per worker per year; 280 hours for qualifying road/rail works; 360 hours applies to the hotel joint committee (not construction).","evidenceIds":["e4","e5","e6","e7","e17","e24","e10","e25"]}],"limitations":["Sources: FisconetPlus consolidated text of art. 2751 WIB 92 for income 2027 and the Programme Act of 30 May 2026. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs.","Art. 95/1 KB/WIB 92 is archived only in the version for income 2026, which shows no end date; the royal decree of 20 November 2026 amends only art. 95/2. Other changes to art. 95/1 for 2027 were not checked.","The statute names chapter V, section 4 of the Welfare Act (construction-site presence registration, arts. 31bis ff.), not a named service; whether an equivalent 'other automatic registration method' under art. 31ter, § 1, 2° satisfies the condition, and how 'use' is proven, are not stated.","Guidance on the 280-hour ceiling (circular 2026/C/40, overtime worked until 31 December 2025) is recorded in lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29; whether it also holds for later years is not stated. The employee side (art. 154bis) is in lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d (overtime worked in 2026) and lk-58ad0456-690b-4cb3-9fc4-940571cedf30 (overtime worked from 1 January 2027).","The gloss '240 voluntary overtime hours' comes from art. 43 of the Act of 15 July 2026, not from the quoted paragraph.","The declaration codes for 2027 were not checked. Flie could at most supply overtime hour totals per worker and work type, and must not claim eligibility. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie.","The rule for pay until 31 December 2026 is in lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64.","'Art. 2751' in the extracted texts and in the claims is art. 275^1 (275/1); the superscript was lost in extraction.","Research proposition, not validated; empty arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e8","e4"],"note":"Successor for the period from 1 January 2027, with the correction factor."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e20","e21","e18"],"note":"Arts. 19, 20 and 33 of the Programme Act of 30 May 2026: the correction factor applies to pay paid or granted from 1 January 2027, also for overtime worked earlier. The same exemption without the factor applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The correction factor changes by year (lk-711fc805-b672-4921-a249-07837543b912); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9ed323d4-0c3d-4470-bc2c-077c122342b4

- inputSha256: `3da2187ee8cb7000c93607bf45e640589525d744a6d0c2a11f0147ffd45ac543`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (context), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (cited), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ed323d4-0c3d-4470-bc2c-077c122342b4","kind":"deadline","title":"AI Act Article 26(6), future rule (applies from 2 December 2027 for Annex III systems and from 2 August 2028 for Annex I systems): deployers of high-risk AI systems must keep the automatically generated logs that are under their control","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Gebruiksverantwoordelijken van AI-systemen met een hoog risico bewaren de logs die automatisch worden gegenereerd door dat AI-systeem met een hoog risico voor zover dergelijke logs onder hun controle vallen gedurende een periode die passend is voor het beoogde doel van het AI-systeem met een hoog risico, of ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht, meer in het bijzonder het Unierecht over de bescherming van persoonsgegevens."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Gebruiksverantwoordelijken die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, bewaren de logs als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende Unierecht inzake financiële diensten."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht."}],"actor":{"text":"Deployers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Keep automatically generated logs within their control.","evidenceIds":["e1"]},"exceptions":[{"text":"Different applicable Union or national law, particularly personal-data protection law.","evidenceIds":["e1"]},{"text":"Article 26 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them (Article 2(2)).","evidenceIds":["e5"]},{"text":"Deployers that are financial institutions subject to internal governance requirements under Union financial services law keep the logs as part of the documentation kept under that law (Article 26(6), second subparagraph).","evidenceIds":["e6"]},{"text":"Existing systems (Article 111(2)): where a high-risk system was placed on the market or put into service before the application date for Chapter III given in Article 113, the Regulation applies to its operators only if the design of the system is significantly changed from that date. Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e7","e8"]},{"text":"Article 111(2) does not cover the systems of Article 111(1): AI components of the large-scale IT systems set up under the acts in Annex X, placed on the market or put into service before 2 August 2027. These must be brought into line with the Regulation by 31 December 2030.","evidenceIds":["e7","e9"]}],"timing":[{"text":"Period appropriate to intended purpose; the archived Dutch text states at least six months as an alternative formulation. Verify authoritative interpretation before setting retention.","evidenceIds":["e1"]},{"text":"Not yet applicable. Chapter III, Sections 1 to 3 (which include Article 26) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","UNKNOWN: Article 111(2) refers to one application date for Chapter III, but Article 113 gives that chapter more than one. The archived text does not say in words which date counts for which system.","Research proposition, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d089d470-fc13-4907-9a6c-dc29d9598565

- inputSha256: `a6344ecdc80347fdb47d563477071d32087d368b75fc01ec3cdfab31855cb644`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-4f881a95c47e52bae2f5cbab (context), programme-act-2023-12-22/p-2f60489d86e2dd052591fb51 (cited), programme-act-2023-12-22/p-8143d1ede4506f37b66e30ed (cited), programme-act-2023-12-22/p-208acd46ffd21d473da3ab4b (cited), programme-act-2023-12-22/p-92bfd43962a6ffc6103dbe44 (context), programme-act-2026-05-30-justel/p-35d03ff1c712ff86f0284eed (context), programme-act-2026-05-30-justel/p-fe9ac2239ddf70d6ee072771 (cited), programme-act-2026-05-30-justel/p-c914e5478faa290b77caf5bb (cited), programme-act-2026-05-30-justel/p-55304240b827920f0c60b6cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d089d470-fc13-4907-9a6c-dc29d9598565","kind":"financial","title":"Work bonus reduction of employee social security contributions split into parts A and B with wage thresholds S1, S1bis and S2; maximum amounts of parts A and B set by royal decree (×1.08 for manual workers), from 1 April 2024 to 31 December 2027","actor":{"text":"Employers (and their payroll providers) applying the work bonus reduction of personal social security contributions for low-wage employees under the Law of 20 December 1999.","evidenceIds":["e1"]},"action":{"text":"The work bonus is split into part A and part B. For full-time employees with full performance, part A is 0 above S2, a maximum amount set by royal decree (times 1.08 for manual workers) at or below S1bis, and decreasing proportionally between S1bis and S2; part B is 0 above S1bis, a maximum amount (times 1.08 for manual workers) at or below S1, and decreasing proportionally between S1 and S1bis; the structure applies proportionally to part-time, incomplete-performance, non-monthly and successive-contract cases.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 2, § 2, second paragraph, of the Act of 20 December 1999, as replaced by art. 179, 7° of the Programme Act of 22 December 2023: the King may, by royal decree deliberated in the Council of Ministers, change the amounts of the wage thresholds and of the contribution reduction of §§ 1, 1/1 and 1/2, for all or for some groups of workers. Whether any such royal decree has changed S1, S1bis, S2 or the reduction is unknown: the consolidated Act and the royal decrees are not archived.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Chapter 3 (work bonus) enters into force on 1 April 2024.","evidenceIds":["e4"]},{"text":"Future change: from 1 January 2028 (Programme Act of 30 May 2026, arts. 101 and 102) S2 = average minimum monthly income × 156.9662 percent (no longer the 1 April 2022 value indexed) and S1bis = average minimum monthly income × 132.1751 percent, which also sets the upper limit of part B (§ 1/2 a) refers to S1bis); S1 (103 percent) is not amended. The archived texts show no other statutory change before that date, but the King may change the wage thresholds and the reduction by royal decree (art. 2, § 2, second paragraph, as replaced by art. 179, 7°); such decrees are not archived, so whether one changed the values, before or after 1 January 2028, is unknown.","evidenceIds":["e5","e6","e7","e8","e9"]}],"quantities":[{"text":"Statutory formulas as enacted by art. 179, from 1 April 2024 to 31 December 2027; any change by royal decree under art. 2, § 2, second paragraph, is unknown (not archived): S2 = average minimum monthly income on 1 April 2022 × 157.6814 percent, indexed; S1bis = average minimum monthly income × 131.5328 percent; S1 = average minimum monthly income × 103 percent. The factor 1.08 for manual workers applies to the maximum amounts of parts A and B set by royal decree (§ 1/1 b) and § 1/2 b)), not to the thresholds S1, S1bis and S2.","evidenceIds":["e2","e3","e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Flie does not calculate pay or social contributions; this is context for the payroll file handed to the social secretariat, not a rule for Flie to compute.","Maximum amounts are set by royal decree and are not in this source; the related fiscal work bonus (articles 19-20) and later amendments are not covered.","Cross-check 2026-12-08: no archived source on the work bonus (werkbonus) maximum amounts was found by search of the source list for 'work bonus' or 'werkbonus'; the generic royal decree no. 38 and Code of Economic Law caution in this proposition does not concern the work bonus.","Cross-check 2026-12-09 (round N): the related fiscal work bonus mentioned above is now archived as consolidated art. 289ter/1 WIB 92 (income-tax-code-art-289ter-1-income-2026, p-1a0398a7103f4a848e1a2c56; FisconetPlus, administrative publication): a tax credit equal to 33.14 % of part A and 63 % of part B of the social work-bonus reduction actually granted under art. 2, §§ 1/1 and 1/2, of the Act of 20 December 1999, at most EUR 2,000 (indexed amount) per taxable period. These figures are the version for income 2026 (assessment year 2027): personal-income-tax-reform-act-2026-07-15 art. 96, 2° and 4° (p-fa3fb45a8c3744853caf3d1b) raised part B from 52.54 to 63 pct. and the base maximum from EUR 765 to EUR 970 from assessment year 2027 (art. 97, p-7859d7db058d7e63c7598e94), so before that the amounts were those of the Programme Act of 22 December 2023, art. 19 (p-8b65136e7210d0c3c44a10bd): 52.54 pct. of part B, for reductions granted from 1 April 2024 (art. 20, p-7f80a149d93a2988465ac9ff), and a base maximum of EUR 710 for assessment year 2025, income 2024 (p-23029f801c1a859a5e5c6456), and EUR 765 for assessment year 2026, income 2025 (p-3cf4172f5b738f9cb2ca2e38); art. 96, 1° and 3° raise the percentages to 35 and 72 pct. from assessment year 2029 (p-c486a94a1427985de9fc7365). EUR 2,000 is the base EUR 970 indexed (970 × 2.0592 = 1,997.42, rounded to the nearest EUR 10; coefficient from an administrative notice). It does not state the social work-bonus maximum amounts, which remain without an archived source. Flie does not calculate pay or social contributions. Current force not certified.","The consolidated Act of 20 December 1999 and any royal decree under its art. 2, § 2, second paragraph, are not archived, so any change by royal decree, other later amendments and the maximum amounts of parts A and B stay unchecked. In § 1/1 b) and § 1/2 b) the words '(maal 1,08 voor de handarbeiders)' qualify the maximum amount set by the King, not the thresholds S1, S1bis and S2.","lk-0ee34613-8427-48ba-ae0b-81862d433e75 states the same work bonus rule and the same period, partly from the bill; it also gives the percentages from 1 January 2028. No separate record for the period from 1 January 2028 was found."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"Art. 179. In artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, laatst gewijzigd bij de wet van 10 augustus 2015, worden volgende wijzigingen aangebracht:\n1° in paragraaf 1, eerste lid, worden de woorden \"opgedeeld in een luik A en een luik B\" ingevoegd tussen de woorden \"een werkbonus\" en de woorden \"onder de vorm van een vermindering\";\n2° het tekstgedeelte van paragraaf 1, dat aanvangt met de woorden \"Voor de voltijdse werknemers met volledige prestaties:\" en eindigt met de woorden \"bij koninklijk besluit vastgestelde nadere bepalingen.\" wordt opgeheven;\n3° er wordt een nieuwe paragraaf 1/1 ingevoegd, luidende als volgt:"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"\" § 1/1. Het luik A wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:\na) voor de werknemers met een maandelijks loon groter dan S2: 0 euro.\nS2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet.\nb) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1bis: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent.\nc) voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/1, b), tot 0,00 euro.\nd) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.\";"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"\" § 1/2. Het luik B wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:\na) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro.\nS1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.\nb) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent.\nc) voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/2, b), tot 0,00 euro.\nd) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.\";"},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-208acd46ffd21d473da3ab4b","quote":"Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024."},{"id":"e5","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fe9ac2239ddf70d6ee072771","quote":"vervangen door de woorden \"vermenigvuldigd met 156,9662 procent\";"},{"id":"e6","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fe9ac2239ddf70d6ee072771","quote":"in de bepaling onder b) wordt het getal \"131,5328\" vervangen door het getal \"132,1751\"."},{"id":"e7","sourceId":"programme-act-2026-05-30-justel","passageId":"p-c914e5478faa290b77caf5bb","quote":"Art. 102. Artikel 101 treedt in werking op 1 januari 2028."},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"7° in paragraaf 2 wordt het tweede lid vervangen als volgt:"},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4"],"note":"Art. 180 of the Programme Act of 22 December 2023: the work bonus chapter is in force from 1 April 2024."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e5","e6","e7"],"note":"Exclusive, for the thresholds S2 and S1bis as stated here: arts. 101 and 102 of the Programme Act of 30 May 2026 replace their percentages from 1 January 2028. The division into parts A and B and S1 continue."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2014-02-11 p-63490c14082e0a2dd21008eb (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-05589211e3b61fe065fc616f (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Checkinatwork
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (cited by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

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

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (context by lk-006692ec-32f2-4485-8574-e64532307ea4)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### royal-decree-2014-02-11 p-9fb7cf3eb66de4358913f285 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 18. Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014.
De artikelen 11 en 12 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaats treden in werking op 1 oktober 2014.
```

### royal-decree-2014-02-11 p-9342c090af67c0d91705f7d1 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 19. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-9961669c-8a82-4e68-95fb-433361188495)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce, lk-9961669c-8a82-4e68-95fb-433361188495)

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

### presence-registration-act-2013-12-08 p-f59ee867333ff716d23150f1 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 6. In hoofdstuk V van dezelfde wet, laatstelijk gewijzigd bij de wet van 6 mei 2009, wordt, na artikel 31, een afdeling 4 ingevoegd, luidende :
" Afdeling 4. Aanwezigheidsregistratiesysteem ".
```

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-006692ec-32f2-4485-8574-e64532307ea4, lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83, lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### rsz-checkinatwork-who-registers p-5ae4797c472da929137286c8 (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Werknemers
Werknemers moeten zich ervan verzekeren dat hun aanwezigheid op de werkplaats geregistreerd is. Zij kunnen:
zichzelf registreren, als dat zo afgesproken is met de werkgever, of
de registratie door hun werkgever consulteren en nakijken.
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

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

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### rsz-checkinatwork-who-registers p-3d5c05af5c549bde1596fa06 (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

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

### rsz-checkinatwork-who-registers p-7d35d2d317a24334578231c6 (cited by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Voor wie is Checkinatwork bedoeld?
Iedereen die bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of bepaalde werkzaamheden in de vleessector uitvoert op een werkplek, moet worden geregistreerd.
De verantwoordelijkheid voor de registratie ligt zowel bij de persoon die iemand uitstuurt om te werken, als bij de persoon die het werk doet. Zij moeten onderling afspreken wie de registratie doet, en beide partijen kunnen controleren of de registratie gebeurd is.
```

### rsz-checkinatwork-who-registers p-6154398cd81386848247801c (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Buitenlandse aannemers
Als buitenlandse aannemer kunt u zelf aanwezigheidsregistraties doen door de QR-codes van Limosa1-documenten te scannen via de mobiele onlinedienst. U heeft daarvoor geen beveiligde toegang tot het portaal nodig.
Om de onlinedienst Checkinatwork te gebruiken en aanwezigheden te registreren, raadplegen en annuleren, kunt u via een speciale procedure een beveiligde toegang tot het portaal van de Belgische sociale zekerheid aanvragen. Dat doet u via dit aanvraagformulier .pdf - Nieuw venster.
Om het formulier in te vullen, heeft u de volgende gegevens nodig:
een Belgisch ondernemingsnummer (KBO-nummer);
een hoofdtoegangsbeheerder van de eigen onderneming. Deze hoofdtoegangsbeheerder heeft een Belgisch rijksregisternummer of een bisnummer nodig.
Als u niet beschikt over deze identificatienummers, wordt u tijdens het invullen van het formulier doorverwezen naar de onlinediensten (Aangifte van Werken en Limosa) waarmee u ze kunt krijgen.
Binnen de twee weken na uw aanvraag ontvangt u de toegangen voor de Hoofdtoegangsbeheerder per post. Meer informatie vindt u op de Limosawebsite Nieuw venster.
```

### rsz-checkinatwork-who-registers p-eaf117bae389eaad25c77925 (cited by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Aanwezigheidsregistraties voor schoonmaak- en onderhoudsactiviteiten
Iedereen die schoonmaak- of onderhoudswerkzaamheden uitvoert op een werkplek (Belgische en buitenlandse werknemers, zelfstandigen, zelfstandige helpers, uitzendkrachten, ...) in het kader van een contract dat valt onder een aangifte van werken, moet zijn aanwezigheid IN en UIT registreren in de CIaO-toepassing.
Schoonmaakactiviteiten vallen dus niet meer onder de IN-aanwezigheidsregistratie die specifiek is voor de CAW-toepassing.
Meer informatie over de IN en OUT aanwezigheidsregistratie vindt u op onze portaalsite voor ondernemingen en burgers.
```

### rsz-checkinatwork-who-registers p-f6de65862102a389aaa66c25 (context by lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83)

```text
Checkinatwork
```

### eu-ai-act-regulation-2024-1689 p-f0bf8f68d9a2de96645ee720 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
Artikel 72
Monitoring door aanbieders na het in de handel brengen en plan voor monitoring na het in de handel brengen voor AI-systemen met een hoog risico
1.
Aanbieders moeten een systeem voor monitoring na het in de handel brengen vaststellen en documenteren op een manier die evenredig is aan de aard van de AI-technologieën en de risico’s van het AI-systeem met een hoog risico.
2.
Het systeem voor monitoring na het in de handel brengen verzamelt, documenteert en analyseert actief en systematisch relevante data die door gebruiksverantwoordelijken kunnen zijn verstrekt of via andere bronnen kunnen zijn verzameld, over de prestaties van AI-systemen met een hoog risico gedurende hun hele levensduur, en die de aanbieder in staat stellen na te gaan of AI-systemen blijvend voldoen aan de in hoofdstuk III, afdeling 2, vermelde voorschriften. In voorkomend geval omvat de monitoring na het in de handel brengen een analyse van de interactie met andere AI-systemen. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijken die rechtshandhavingsinstanties zijn.
▼M1
3.
Het systeem voor monitoring na het in de handel brengen, is gebaseerd op een plan voor monitoring na het in de handel brengen. Het plan voor monitoring na het in de handel brengen, maakt deel uit van de in bijlage IV bedoelde technische documentatie. De Commissie stelt uiterlijk op 2 september 2027 richtsnoeren vast, met inbegrip van een model, voor het plan voor monitoring na het in de handel brengen en houdt daarbij zoveel mogelijk rekening met het advies van de AI-board.
▼B
4.
Voor AI-systemen met een hoog risico die onder de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie vallen, hebben aanbieders, indien er krachtens die wetgeving reeds een systeem en een plan voor monitoring na het in de handel brengen zijn vastgesteld, ten behoeve van de consistentie, ter vermijding van doublures en om extra lasten tot een minimum te beperken, de keuze om de noodzakelijke in de leden 1, 2 en 3 beschreven elementen te integreren, met gebruikmaking van het in lid 3 bedoelde model, in systemen en plannen die reeds bestaan op grond van die wetgeving, mits dat een gelijkwaardig beschermingsniveau garandeert.
De eerste alinea van dit lid is ook van toepassing op in punt 5 van bijlage III bedoelde aI-systemen met een hoog risico die in de handel worden gebracht of in gebruik worden gesteld door financiële instellingen waarvoor krachtens het Unierecht inzake financiële diensten vereisten met betrekking tot hun interne governance, regelingen of processen gelden.
AFDELING 2
Delen van informatie over ernstige incidenten
```

### eu-ai-act-regulation-2024-1689 p-656e652d721d92eb40fd8512 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
Artikel 73
Melding van ernstige incidenten
1.
Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden.
2.
De in lid 1 bedoelde melding wordt gedaan onmiddellijk nadat de aanbieder een oorzakelijk verband tussen het AI-systeem en het ernstige incident of de redelijke waarschijnlijkheid van een dergelijk verband heeft vastgesteld en in ieder geval uiterlijk 15 dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
Bij de in de eerste alinea bedoelde meldingstermijn wordt rekening gehouden met de ernst van het ernstige incident.
3.
Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident.
4.
Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
5.
Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding.
6.
Na de melding van een ernstig incident op grond van lid 1 verricht de aanbieder onverwijld het nodige onderzoek in verband met het ernstige incident en het betrokken AI-systeem. Dit omvat een risicobeoordeling van het incident en corrigerende maatregelen.
De aanbieder werkt tijdens het in de eerste alinea genoemde onderzoek samen met de bevoegde autoriteiten en, in voorkomend geval, met de betrokken aangemelde instantie, en verricht geen onderzoek waarbij het AI-systeem wordt gewijzigd op een wijze die van invloed kan zijn op de latere evaluatie van de oorzaken van het incident, zonder de bevoegde autoriteiten daarvan vooraf in kennis te stellen.
7.
Na ontvangst van een melding met betrekking tot een ernstig incident als bedoeld in artikel 3, punt 49), c), stelt de betrokken markttoezichtautoriteit de in artikel 77, lid 1, bedoelde nationale overheidsinstanties of -organen in kennis. De Commissie ontwikkelt specifieke richtsnoeren om nakoming van de in lid 1 van dit artikel vermelde verplichtingen te vergemakkelijken. Die richtsnoeren worden uiterlijk op 2 augustus 2025 uitgevaardigd en worden regelmatig geëvalueerd.
8.
De markttoezichtautoriteit neemt passende maatregelen, zoals bedoeld in artikel 19 van Verordening (EU) 2019/1020, binnen zeven dagen na de datum waarop zij de in lid 1 van dit artikel bedoelde kennisgeving heeft ontvangen, en volgt de kennisgevingsprocedures waarin die verordening voorziet.
```

### eu-ai-act-regulation-2024-1689 p-05c4f8219beb25e4e766c489 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
9.
Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten.
▼C2
10.
Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan.
11.
De nationale bevoegde autoriteiten stellen de Commissie onmiddellijk in kennis van elk ernstig incident, ongeacht of zij al dan niet maatregelen hebben getroffen, overeenkomstig artikel 20 van Verordening (EU) 2019/1020.
▼B
AFDELING 3
Handhaving
```

### eu-ai-act-regulation-2024-1689 p-7703580785ce574fb8a401e5 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
36)
„biometrische verificatie”: de geautomatiseerde één-op-éénverificatie, met inbegrip van de authenticatie, van de identiteit van natuurlijke personen door hun biometrische gegevens te vergelijken met eerder verstrekte biometrische gegevens;
37)
„bijzondere categorieën persoonsgegevens”: de categorieën persoonsgegevens als bedoeld in artikel 9, lid 1, van Verordening (EU) 2016/679, artikel 10 van Richtlijn (EU) 2016/680 en artikel 10, lid 1, van Verordening (EU) 2018/1725;
38)
„gevoelige operationele gegevens”: operationele gegevens met betrekking tot activiteiten op het gebied van preventie, opsporing, onderzoek of vervolging van strafbare feiten waarvan de openbaarmaking de integriteit van strafprocedures in het gedrang zou kunnen brengen;
39)
„systeem voor het herkennen van emoties”: een AI-systeem dat is bedoeld voor het vaststellen of afleiden van de emoties of intenties van natuurlijke personen op basis van hun biometrische gegevens;
40)
„systeem voor biometrische categorisering” een AI-systeem dat is bedoeld voor het indelen van natuurlijke personen in specifieke categorieën op basis van hun biometrische gegevens, tenzij dit een aanvulling vormt op een andere commerciële dienst en om objectieve technische redenen strikt noodzakelijk is;
41)
„systeem voor biometrische identificatie op afstand”: een AI-systeem dat is bedoeld voor het identificeren van natuurlijke personen, zonder dat zij daar actief bij betrokken zijn en doorgaans van een afstand, door middel van vergelijking van de biometrische gegevens van een persoon met de biometrische gegevens die zijn opgenomen in een referentiedatabank;
42)
„systeem voor biometrische identificatie op afstand in real time”: een systeem voor biometrische identificatie op afstand, waarbij het vastleggen van biometrische gegevens, de vergelijking en de identificatie zonder significante vertraging plaatsvinden, zowel wanneer de identificatie niet enkel onmiddellijk plaatsvindt, maar ook wanneer de identificatie met beperkte korte vertragingen plaatsvindt, om omzeiling te voorkomen;
43)
„systeem voor biometrische identificatie op afstand achteraf”: een ander biometrisch systeem voor de identificatie op afstand dan een systeem voor biometrische identificatie op afstand in real time;
44)
„openbare ruimte”: een fysieke plek die in publieke of private handen is en toegankelijk is voor een onbepaald aantal natuurlijke personen, ongeacht of bepaalde voorwaarden voor de toegang van toepassing zijn, en ongeacht eventuele capaciteitsbeperkingen;
45)
„rechtshandhavingsinstantie”:
```

### eu-ai-act-regulation-2024-1689 p-bdeef1367d5a51839c3aade9 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
a)
iedere overheidsinstantie die bevoegd is voor de voorkoming van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid, of
b)
ieder ander orgaan dat of iedere andere entiteit die krachtens het recht van de lidstaten is gemachtigd openbaar gezag en openbare bevoegdheden uit te oefenen met het oog op de voorkoming van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
46)
„rechtshandhaving”: activiteiten die worden verricht door of namens rechtshandhavings-instanties met het oog op de voorkoming van, het onderzoek naar, de opsporing of de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
47)
„AI-bureau”: de taak van de Commissie waarbij zij bijdraagt aan de uitvoering van, de monitoring van en het toezicht op AI-systemen en AI-modellen voor algemene doeleinden, en AI-governance, als bepaald in het besluit van de Commissie van 24 januari 2024; verwijzingen in deze verordening naar het AI-bureau worden begrepen als verwijzingen naar de Commissie;
48)
„nationale bevoegde autoriteit”: een aanmeldende autoriteit of een de markttoezichtautoriteit; wat betreft AI-systemen die door instellingen, organen en instanties van de EU in gebruik worden gesteld of worden gebruikt, worden verwijzingen naar nationale bevoegde autoriteiten of markttoezichtautoriteiten in deze verordening begrepen als verwijzingen naar de Europese Toezichthouder voor gegevensbescherming;
49)
„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:
a)
het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;
b)
een ernstige en onomkeerbare verstoring van het beheer of de exploitatie van kritieke infrastructuur;
c)
een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;
d)
ernstige schade aan eigendommen of het milieu;
```

### eu-ai-act-regulation-2024-1689 p-b7b97e893121fd2b1f539379 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
50)
„persoonsgegevens”: persoonsgegevens zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
51)
„niet-persoonsgebonden gegevens”: andere gegevens dan persoonsgegevens zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
52)
„profilering”: profilering zoals gedefinieerd in artikel 4, punt 4, van Verordening (EU) 2016/679;
53)
„plan voor testen onder reële omstandigheden”: een document waarin de doelstellingen, methode, geografische reikwijdte, betrokken personen, duur, monitoring, organisatie en wijze van uitvoering van een test onder reële omstandigheden worden omschreven;
54)
„testomgevingsplan”: tussen de deelnemende aanbieder en de bevoegde autoriteit overeengekomen document waarin de doelstellingen, de voorwaarden, het tijdschema, de methode en de vereisten voor de in de testomgeving uitgevoerde activiteiten worden beschreven;
55)
„AI-testomgeving voor regelgeving”: een door een bevoegde autoriteit opgezet gecontroleerd kader dat aanbieders of toekomstige aanbieders van AI-systemen de mogelijkheid biedt een innovatief AI-systeem te ontwikkelen, trainen, valideren en testen, zo nodig onder reële omstandigheden, volgens een testomgevingsplan, voor een beperkte periode en onder begeleiding van een toezichthouder;
56)
„AI-geletterdheid”: vaardigheden, kennis en begrip die aanbieders, gebruiksverantwoordelijken en betrokken personen, rekening houdend met hun respectieve rechten en plichten in het kader van deze verordening, in staat stellen geïnformeerd AI-systemen in te zetten en zich bewuster te worden van de kansen en risico’s van AI en de mogelijke schade die zij kan veroorzaken;
57)
„testen onder reële omstandigheden”: het tijdelijk testen van een AI-systeem voor zijn beoogde doel onder reële omstandigheden buiten een laboratorium of anderszins gesimuleerde omgeving teneinde betrouwbare en robuuste gegevens te verkrijgen, en te beoordelen en te verifiëren of het AI-systeem overeenstemt met de voorschriften van deze verordening en het wordt niet aangemerkt als het in de handel brengen of in gebruik stellen van het AI-systeem in de zin van deze verordening, mits aan alle in artikel 57 of artikel 60 vastgestelde voorwaarden is voldaan;
58)
„proefpersoon” in het kader van tests onder reële omstandigheden: een natuurlijk persoon die deelneemt aan een test onder reële omstandigheden;
59)
„geïnformeerde toestemming”: de vrijelijk gegeven, specifieke, ondubbelzinnige en vrijwillige uiting door een proefpersoon van zijn of haar bereidheid deel te nemen aan een bepaalde test onder reële omstandigheden, na geïnformeerd te zijn over alle aspecten van de test die van belang zijn voor zijn of haar beslissing om deel te nemen;
```

### eu-ai-act-regulation-2024-1689 p-015b2cae79a8fbfe893a95e1 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
60)
„deepfake”: door AI gegenereerd of gemanipuleerd beeld-, audio- of videomateriaal dat een gelijkenis vertoont met bestaande personen, voorwerpen, plaatsen, entiteiten of gebeurtenissen, en door een persoon ten onrechte voor authentiek of waarheidsgetrouw zou worden aangezien;
61)
„wijdverbreide inbreuk”: alle handelingen of omissies die in strijd zijn met het Unierecht ter bescherming van de belangen van natuurlijke personen, waarbij:
a)
schade is veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen met verblijfplaats in ten minste twee andere lidstaten dan de lidstaat waar:
i)
de handeling of omissie haar oorsprong vond of plaatshad;
ii)
de betrokken aanbieder of, waar van toepassing, diens gemachtigde zich bevindt of is gevestigd, of
iii)
de gebruiksverantwoordelijke is gevestigd, indien de inbreuk door de gebruiksverantwoordelijke is gepleegd;
b)
schade is veroorzaakt, wordt veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen, en die gemeenschappelijke kenmerken hebben, waaronder dezelfde onrechtmatige praktijk of een inbreuk op hetzelfde belang, en die zich gelijktijdig voordoen en door dezelfde operator worden begaan in ten minste drie lidstaten;
62)
„kritieke infrastructuur”: kritieke infrastructuur zoals gedefinieerd in artikel 2, punt 4, van Richtlijn (EU) 2022/2557;
63)
„AI-model voor algemene doeleinden”: een AI-model, ook wanneer het is getraind met een grote hoeveelheid data met behulp van self-supervision op grote schaal, dat een aanzienlijk algemeen karakter vertoont en in staat is op competente wijze een breed scala aan verschillende taken uit te voeren, ongeacht de wijze waarop het model in de handel wordt gebracht, en dat kan worden geïntegreerd in een verscheidenheid aan systemen verder in de AI-waardeketen of toepassingen verder in de AI-waardeketen, met uitzondering van AI-modellen die worden gebruikt voor onderzoek, ontwikkeling of prototypingactiviteiten alvorens zij in de handel worden gebracht;
64)
„capaciteiten met een grote impact”: capaciteiten die overeenkomen met of groter zijn dan de capaciteiten die worden opgetekend bij de meest geavanceerde AI-modellen voor algemene doeleinden;
```

### eu-ai-act-regulation-2024-1689 p-cca9b2cd66b1202351ab0de7 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
65)
„systeemrisico”: een risico dat specifiek is voor de capaciteiten met een grote impact van AI-modellen voor algemene doeleinden, die aanzienlijke gevolgen hebben voor de markt van de Unie vanwege hun bereik, of vanwege feitelijke of redelijkerwijs te voorziene negatieve gevolgen voor de gezondheid, de veiligheid, de openbare veiligheid, de grondrechten of de samenleving als geheel, en dat op grote schaal in de hele waardeketen kan worden verspreid;
66)
„AI-systeem voor algemene doeleinden”: een AI-systeem dat is gebaseerd op een AI-model voor algemene doeleinden en dat verschillende doeleinden kan dienen, zowel voor direct gebruik als voor integratie in andere AI-systemen;
67)
zwevendekommabewerking of „floating-point operation (FLOP)”: elke wiskundige bewerking of toewijzing met zwevendekommagetallen, die een subset vormen van de reële getallen die gewoonlijk op computers worden gerepresenteerd door een geheel getal met een vaste precisie, geschaald door een gehele exponent van een vaste basis;
68)
„aanbieder verder in de AI-waardeketen”: een aanbieder van een AI-systeem, met inbegrip van een AI-systeem voor algemene doeleinden, waarin een AI-model is geïntegreerd, ongeacht of het AI-model door hemzelf wordt verstrekt en verticaal geïntegreerd is of door een andere entiteit wordt aangeboden op basis van contractuele betrekkingen.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
Artikel 74
Markttoezicht op en controle van AI-systemen op de markt van de Unie
1.
Verordening (EU) 2019/1020 is van toepassing op AI-systemen die onder deze verordening vallen. Ten behoeve van de doeltreffende handhaving van deze verordening geldt echter het volgende:
a)
verwijzingen naar een marktdeelnemer krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle in artikel 2, lid 1, van deze verordening geïdentificeerde operators;
b)
verwijzingen naar een product krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle AI-systemen die binnen het toepassingsgebied van deze verordening vallen.
2.
In het kader van hun rapportageverplichtingen krachtens artikel 34, lid 4, van Verordening (EU) 2019/1020 brengen de markttoezichtautoriteiten jaarlijks aan de Commissie en de bevoegde nationale mededingingsautoriteiten verslag uit over alle informatie die in het kader van markttoezichtactiviteiten is verkregen en die van belang kan zijn voor de toepassing van het Unierecht inzake mededingingsregels. Daarnaast brengen zij de Commissie jaarlijks verslag uit over het gebruik van verboden praktijken in de loop van dat jaar en over de maatregelen die genomen zijn.
3.
Voor AI-systemen met een hoog risico met betrekking tot producten waarop de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, is voor de toepassing van deze verordening de markttoezichtautoriteit de autoriteit die verantwoordelijk is voor markttoezichtactiviteiten uit hoofde van die rechtshandelingen.
In afwijking van de eerste alinea kunnen de lidstaten in passende omstandigheden een andere relevante autoriteit aanwijzen om als markttoezichtautoriteit op te treden, mits zij zorgen voor coördinatie met de relevante sectorale markttoezichtautoriteiten die verantwoordelijk zijn voor de handhaving van de in bijlage I vermelde harmonisatiewetgeving van de Unie.
4.
De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing.
5.
Onverminderd de bevoegdheden van markttoezichtautoriteiten krachtens artikel 14 van Verordening (EU) 2019/1020 kunnen markttoezichtautoriteiten met het oog op de doeltreffende handhaving van deze verordening de in artikel 14, lid 4, punten d) en j), van die verordening bedoelde bevoegdheden naargelang van het geval op afstand uitoefenen.
6.
Voor AI-systemen met een hoog risico die in de handel worden gebracht, in gebruik worden gesteld of worden gebruikt door financiële instellingen die onder het Unierecht inzake financiële diensten vallen, is de markttoezichtautoriteit voor de toepassing van deze verordening de relevante nationale autoriteit die verantwoordelijk is voor het financiële toezicht op die instellingen krachtens die wetgeving, voor zover het in de handel brengen, in gebruik stellen of gebruik van het AI-systeem rechtstreeks verband houdt met de verlening van die financiële diensten.
7.
```

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
Artikel 75
▼M1
Markttoezicht en controle van AI-systemen en wederzijdse bijstand
1.
Het AI-bureau is exclusief bevoegd voor het toezicht op en de handhaving van de verplichtingen uit hoofde van deze verordening met betrekking tot de volgende AI-systemen:
a)
AI-systemen die gebaseerd zijn op AI-modellen voor algemene doeleinden wanneer het model en het systeem door dezelfde aanbieder zijn ontwikkeld, of door aanbieders die deel uitmaken van dezelfde onderneming als die aanbieder, met uitzondering van:
i)
AI-systemen die verband houden met producten die onder de in bijlage I vermelde harmonisatiewetgeving van de Unie vallen;
ii)
AI-systemen zoals bedoeld in bijlage III, punt 2;
iii)
AI-systemen die worden aangeboden door rechtshandhavingsinstanties, grensbeheerautoriteiten en financiële instellingen, voor zover die AI-systemen onder artikel 74, lid 6, vallen; en
iv)
AI-systemen zoals bedoeld in bijlage III, punt 8, wat betreft de rechtsbedeling;
b)
AI-systemen die een overeenkomstig Verordening (EU) 2022/2065 aangewezen zeer groot onlineplatform of zeer grote onlinezoekmachine vormen of daarin zijn geïntegreerd.
De exclusieve bevoegdheid zoals bedoeld in de eerste alinea is van toepassing op de aanbieders van die systemen. Zij is alleen op de gebruiksverantwoordelijken van die systemen van toepassing wanneer zij ook de aanbieder zijn of deel uitmaken van dezelfde onderneming als de aanbieder.
▼M1
1 bis.
```

### eu-ai-act-regulation-2024-1689 p-b082dc361adc270efaf212cf (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing. Het AI-bureau geeft de relevante informatie onverwijld door aan de markttoezichtautoriteit van de lidstaat op het grondgebied waarvan de aanbieder of zijn wettelijke vertegenwoordiger zich bevindt.
1 ter.
De autoriteiten die betrokken zijn bij de toepassing van deze verordening werken actief samen met het AI-bureau en bieden het AI-bureau de nodige bijstand voor de uitoefening van zijn bevoegdheden, met inbegrip van, in voorkomend geval, met betrekking tot inspecties of andere handhavingsmaatregelen die op het grondgebied van een lidstaat moeten worden uitgevoerd. Daartoe beschikken die autoriteiten over de bevoegdheden waarin wordt voorzien op grond van deze verordening en Verordening (EU) 2019/1020, en in voorkomend geval en beperkt tot wat nodig is om hun taken uit hoofde van dit lid te vervullen, overeenkomstig de toepasselijke nationale procedures.
1 quater.
Bij het nemen van onderzoeks- of handhavingsmaatregelen op het grondgebied van een lidstaat waarbij toegang tot de gegevens of het AI-systeem van een overheidsinstantie betrokken is, wordt het AI-bureau bijgestaan door de relevante markttoezichtautoriteit.
1 quinquies.
Alvorens een besluit te nemen dat tot gevolg zou hebben dat het op een nationale markt aanbieden of in gebruik stellen van het AI-systeem wordt verboden of beperkt, of een besluit om het AI-systeem uit de handel te nemen of terug te roepen van die markt, stelt het AI-bureau de voor die markt bevoegde markttoezichtautoriteit zonder onnodige vertraging in kennis van zijn voornemen om een dergelijk besluit te nemen. Het AI-bureau raadpleegt in voorkomend geval de bij de toepassing van deze verordening betrokken autoriteiten over alle aangelegenheden die verband houden met de toepassing en handhaving van deze verordening.
1 sexies.
Het AI-bureau is bevoegd voor conformiteitsbeoordelingen en tests ten aanzien van in lid 1 van dit artikel bedoelde AI-systemen als die zijn ingedeeld als AI-systemen met een hoog risico en onderworpen zijn aan conformiteitsbeoordelingen door derden op grond van artikel 43, voordat dergelijke AI-systemen in de handel worden gebracht of in gebruik worden gesteld. Bij deze tests en beoordelingen wordt nagegaan of de systemen voldoen aan de desbetreffende eisen van deze verordening en overeenkomstig deze verordening in de Unie in de handel mogen worden gebracht of in gebruik worden gesteld. De Commissie vertrouwt de uitvoering van deze tests of beoordelingen toe aan overeenkomstig deze verordening aangewezen aangemelde instanties, in welk geval de aangemelde instantie namens de Commissie optreedt. Indien een aangemelde instantie waaraan de Commissie uit hoofde van dit lid taken heeft gedelegeerd, deze taken niet naar behoren uitvoert, kan de Commissie de delegatie met onmiddellijke ingang intrekken.
De vergoedingen voor test- en beoordelingsactiviteiten worden opgelegd aan de aanbieder van een AI-systeem met een hoog risico die bij de Commissie een conformiteitsbeoordeling door een derde partij heeft aangevraagd. De aanbieder betaalt de kosten in verband met de diensten die de Commissie overeenkomstig dit artikel aan de aangemelde instanties toevertrouwt rechtstreeks aan de aangemelde instantie.
▼B
2.
Indien de relevante markttoezichtautoriteiten voldoende reden hebben om van mening te zijn dat AI-systemen voor algemene doeleinden die door gebruiksverantwoordelijken rechtstreeks kunnen worden gebruikt voor ten minste één doel dat op grond van deze verordening naar hoog risico is ingedeeld, niet in overeenstemming zijn met de voorschriften van deze verordening, werken zij samen met het AI-bureau om nalevingsevaluaties te verrichten, en stellen zij de AI-board en andere markttoezichtautoriteiten daarvan in kennis.
▼M1
2 bis.
Wanneer een markttoezichtautoriteit gegronde en voldoende redenen heeft om te vermoeden dat een aanbieder of gebruiksverantwoordelijke van een in lid 1 van dit artikel bedoeld AI-systeem inbreuk heeft gemaakt op deze verordening, kan zij het AI-bureau via het desbetreffende overeenkomstig artikel 70, lid 2, aangewezen centrale contactpunt verzoeken de zaak te beoordelen om de nodige toezichts- en handhavingsmaatregelen te nemen om een snelle naleving van deze verordening te waarborgen. Een dergelijk verzoek wordt terdege gemotiveerd en bevat ten minste het volgende:
a)
de naam van de betrokken aanbieder of gebruiksverantwoordelijke;
b)
een beschrijving van de relevante feiten, de bepalingen van deze verordening waarop inbreuk zou zijn gemaakt en alle gegronde en voldoende redenen om een inbreuk te vermoeden, waaronder in voorkomend geval een beschrijving van de negatieve gevolgen van de vermeende inbreuk;
```

### eu-ai-act-regulation-2024-1689 p-0d6e21b258d8a0e163a3f02d (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
c)
de markttoezichtautoriteit die het verzoek indient.
Het AI-bureau houdt zoveel mogelijk rekening met het verzoek en de markttoezichtautoriteit werkt actief samen met het AI-bureau en verleent het de nodige bijstand bij de uitoefening van zijn bevoegdheden overeenkomstig lid 1 bis.
Het AI-bureau stelt het centrale contactpunt zonder onnodige vertraging en in elk geval uiterlijk vier maanden na ontvangst van het verzoek in kennis van zijn voornemen om zijn bevoegdheden overeenkomstig artikel 75 bis uit te oefenen of van de redenen waarom het zijn bevoegdheden niet uitoefent. Indien het AI-bureau besluit zijn bevoegdheden overeenkomstig artikel 75 bis uit te oefenen, stelt het dat centrale contactpunt periodiek in kennis van belangrijke ontwikkelingen in de procedure en de uitkomst van die procedure, zonder vertrouwelijke informatie openbaar te maken.
▼B
3.
Indien een markttoezichtautoriteit haar onderzoek naar het AI-systeem met een hoog risico niet kan afronden omdat zij geen toegang heeft tot bepaalde informatie met betrekking tot het AI-model voor algemene doeleinden, hoewel zij al het nodige heeft gedaan om die informatie te verkrijgen, kan zij een met redenen omkleed verzoek indienen bij het AI-bureau, waarmee de toegang tot die informatie wordt afgedwongen. In dat geval verstrekt het AI-bureau de verzoekende autoriteit onverwijld, en in ieder geval binnen dertig dagen, alle informatie die het relevant acht om vast te stellen of een AI-systeem met een hoog risico non-conform is. Markttoezichtautoriteiten waarborgen dat de door hen verkregen informatie overeenkomstig artikel 78 van deze verordening vertrouwelijk wordt behandeld. De procedure van hoofdstuk VI van Verordening (EU) 2019/1020 is van overeenkomstige toepassing.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op:
a)
aanbieders die AI-systemen in de Unie in de handel brengen of in gebruik stellen, of AI-modellen voor algemene doeleinden in de handel brengen, ongeacht of deze aanbieders in de Unie of in een derde land zijn gevestigd of er zich bevinden;
b)
gebruiksverantwoordelijken van AI-systemen die in de Unie zijn gevestigd of er zich bevinden;
c)
aanbieders en gebruiksverantwoordelijken van AI-systemen die in een derde land zijn gevestigd of er zich bevinden, indien de output van het AI-systeem in de Unie wordt gebruikt;
d)
importeurs en distributeurs van AI-systemen;
e)
fabrikanten van producten die samen met hun product en onder hun eigen naam of merk een AI-systeem in de handel brengen of in gebruik stellen;
f)
gemachtigden van aanbieders die niet in de Unie gevestigd zijn;
g)
getroffen personen die zich in de Unie bevinden.
▼M1
2.
```

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie.
▼B
3.
Deze verordening is niet van toepassing op gebieden die buiten het toepassingsgebied van het Unierecht vallen en doet in geen geval afbreuk aan de bevoegdheden van de lidstaten op het gebied van nationale veiligheid, ongeacht het soort entiteit dat door de lidstaten is belast met de uitvoering van taken in verband met die bevoegdheden.
Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
4.
Deze verordening is niet van toepassing op overheidsinstanties in derde landen of internationale organisaties die op grond van lid 1 binnen het toepassingsgebied van deze verordening vallen, wanneer deze instanties of organisaties AI-systemen gebruiken in het kader van internationale samenwerking of overeenkomsten met de Unie of een of meer lidstaten op het gebied van rechtshandhaving en justitie, op voorwaarde dat een dergelijk derde land of internationale organisatie passende waarborgen biedt met betrekking tot de bescherming van de grondrechten en fundamentele vrijheden van natuurlijke personen.
5.
Deze verordening laat de toepassing van de bepalingen inzake de aansprakelijkheid van aanbieders van tussenhandelsdiensten als vastgelegd in hoofdstuk II van Verordening (EU) 2022/2065 onverlet.
6.
Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel.
▼M1
7.
Het Unierecht inzake de bescherming van persoonsgegevens, de privacy en de vertrouwelijkheid van communicatie is van toepassing op persoonsgegevens die worden verwerkt in verband met de rechten en verplichtingen die in deze verordening zijn vastgelegd. Onverminderd artikel 4 bis en artikel 59 van deze verordening laat deze verordening de Verordeningen (EU) 2016/679 of (EU) 2018/1725, of de Richtlijnen 2002/58/EG of (EU) 2016/680 onverlet.
▼B
8.
Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting.
9.
Deze verordening doet geen afbreuk aan de regels die zijn vastgelegd in andere rechtshandelingen van de Unie betreffende consumentenbescherming en productveiligheid.
```

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
10.
Deze verordening is niet van toepassing op verplichtingen van gebruiksverantwoordelijken die natuurlijke personen zijn die AI-systemen gebruiken in het kader van een louter persoonlijke niet-professionele activiteit.
11.
Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan.
12.
Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt.
▼M1
13.
Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:
a)
de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en
b)
een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet.
Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast om deze verordening aan te vullen door de betrokken AI-systemen met een hoog risico, de eisen of verplichtingen die kunnen worden beperkt, de voorwaarden waaronder een dergelijke beperking van toepassing is en de reikwijdte van de beperking nader te bepalen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-ai-act-regulation-2024-1689 p-ba4b2e26fc3a9074923d25ce (cited by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
Artikel 26
Verplichtingen van gebruiksverantwoordelijken van AI-systemen met een hoog risico
1.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico nemen passende technische en organisatorische maatregelen om te waarborgen dat zij dergelijke systemen gebruiken in overeenstemming met de gebruiksaanwijzingen die bij de systemen zijn gevoegd, op grond van de leden 3 en 6.
2.
Gebruiksverantwoordelijken dragen het menselijk toezicht op aan natuurlijke personen die over de nodige bekwaamheid, opleiding en autoriteit beschikken en de nodige ondersteuning krijgen.
3.
De verplichtingen van de leden 1 en 2 doen geen afbreuk aan andere verplichtingen van gebruiksverantwoordelijken op grond van het Unie- of nationaal recht en aan de vrijheid van gebruiksverantwoordelijken om hun eigen middelen en activiteiten te organiseren voor de uitvoering van de maatregelen inzake menselijk toezicht zoals aangegeven door de aanbieder.
4.
Onverminderd de leden 1 en 2 zorgt de gebruiksverantwoordelijke, voor zover hij controle heeft over de inputdata, ervoor dat de inputdata relevant en voldoende representatief zijn voor het beoogde doel van het AI-systeem met een hoog risico.
5.
Gebruiksverantwoordelijken monitoren de werking van het AI-systeem met een hoog risico op basis van de gebruiksaanwijzingen en stellen in voorkomend geval de aanbieders in kennis overeenkomstig artikel 72. Wanneer gebruiksverantwoordelijken redenen hebben om aan te nemen dat het gebruik overeenkomstig de gebruiksaanwijzingen ertoe kan leiden dat dat AI-systeem een risico vormt in de zin van artikel 79, lid 1, stellen zij de aanbieder of distributeur en de betreffende markttoezichtautoriteit hiervan zonder onnodige vertraging in kennis en onderbreken zij het gebruik van dat systeem. Wanneer gebruiksverantwoordelijke een ernstig incident vaststellen, stellen zij ook onmiddellijk eerst de aanbieder hiervan in kennis, en vervolgens de importeur of distributeur en de betreffende markttoezichtautoriteiten van dat incident. Wanneer de gebruiksverantwoordelijke de aanbieder niet kan bereiken, is artikel 73 mutatis mutandis van toepassing. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijke van AI-systemen die de hoedanigheid van rechtshandhavingsinstanties hebben.
Voor gebruiksverantwoordelijke die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, wordt de monitoringsverplichting overeenkomstig de eerste alinea geacht te zijn vervuld door te voldoen aan de regels inzake interne governance, regelingen of processen en -mechanismen uit hoofde van het desbetreffende recht inzake financiële diensten.
6.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico bewaren de logs die automatisch worden gegenereerd door dat AI-systeem met een hoog risico voor zover dergelijke logs onder hun controle vallen gedurende een periode die passend is voor het beoogde doel van het AI-systeem met een hoog risico, of ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht, meer in het bijzonder het Unierecht over de bescherming van persoonsgegevens.
Gebruiksverantwoordelijken die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, bewaren de logs als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende Unierecht inzake financiële diensten.
7.
Voordat een AI-systeem met een hoog risico op de werkplek in gebruik wordt gesteld of wordt gebruikt, delen gebruiksverantwoordelijken die werkgever zijn werknemersvertegenwoordigers en de betrokken werknemers mee dat zij zullen worden onderworpen aan het gebruik van het AI-systeem met een hoog risico. Deze informatie wordt, indien van toepassing, verstrekt in overeenstemming met de in het Unie- en nationaal recht vastgelegde regels en procedures en de praktijk inzake informatie van werknemers en hun vertegenwoordigers.
8.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico die de hoedanigheid van overheidsinstanties of instellingen, organen of instanties van de Unie hebben, leven de in artikel 49 bedoelde registratieverplichtingen na. Wanneer deze gebruiksverantwoordelijke vaststellen dat het AI-systeem met een hoog risico dat zij voornemens zijn te gebruiken niet in de in artikel 71 bedoelde EU-databank is geregistreerd, gebruiken zij dat systeem niet en stellen zij de aanbieder of de distributeur daarvan in kennis.
```

### eu-ai-act-regulation-2024-1689 p-b50d2def93e06e82b41964b0 (cited by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
9.
Indien van toepassing, gebruiken gebruiksverantwoordelijken van AI-systemen met een hoog risico de informatie die op grond van artikel 13 van deze verordening wordt verstrekt om hun verplichting na te komen om een gegevensbeschermingseffectbeoordeling uit te voeren op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680.
10.
Onverminderd Richtlijn (EU) 2016/680 verzoekt de gebruiksverantwoordelijke van een AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf in het kader van een onderzoek waarbij gericht wordt gezocht naar een persoon die wordt verdacht van of veroordeeld is voor het plegen van een strafbaar feit, vooraf of zonder onnodige vertraging en uiterlijk 48 uur na het feit, om toestemming van een gerechtelijke instantie of administratieve instantie, van wie de beslissing bindend is en onderworpen is aan rechterlijke toetsing, voor het gebruik van dat systeem, behalve wanneer het wordt gebruikt voor de initiële identificatie van een potentiële verdachte op basis van objectieve en verifieerbare feiten die rechtstreeks verband houden met het strafbare feit. Elk gebruik wordt beperkt tot hetgeen strikt noodzakelijk is voor het onderzoek naar een specifiek strafbaar feit.
Indien de op grond van de eerste alinea verzochte toestemming wordt geweigerd, wordt het gebruik van het systeem voor biometrische identificatie op afstand achteraf dat verband houdt met de verzochte toestemming met onmiddellijke ingang stopgezet en worden de persoonsgegevens die verband houden met het gebruik van het AI-systeem met een hoog risico waarvoor de toestemming is gevraagd, gewist.
Een dergelijk AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf mag in geen geval op niet-gerichte wijze worden gebruikt voor rechtshandhavingsdoeleinden, zonder enig verband met een strafbaar feit, een strafrechtelijke procedure, een werkelijke en actuele of werkelijke en te verwachten dreiging van een strafbaar feit, of zoektocht naar een specifieke vermiste persoon. Er moet voor worden gezorgd dat rechtshandhavingsinstanties geen enkel besluit met nadelige rechtsgevolgen voor een persoon mogen nemen op basis van uitsluitend de output van dergelijke systemen voor biometrische identificatie op afstand achteraf.
Deze alinea doet geen afbreuk aan artikel 9 van Verordening (EU) 2016/679 en artikel 10 van Richtlijn (EU) 2016/680 voor de verwerking van biometrische gegevens.
Ongeacht het doel of de gebruiksverantwoordelijke wordt elk gebruik van dergelijke AI-systemen met een hoog risico gedocumenteerd in het desbetreffende politiedossier en op verzoek ter beschikking gesteld van de relevante markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. Deze alinea doet geen afbreuk aan de bij Richtlijn (EU) 2016/680 aan de toezichthoudende autoriteiten verleende bevoegdheden.
Gebruiksverantwoordelijken dienen bij de relevante markttoezichtautoriteiten en de nationale gegevensbeschermingsautoriteiten jaarverslagen in over hun gebruik van systemen voor biometrische identificatie op afstand achteraf, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. De verslagen kunnen worden samengevoegd, zodat ze informatie bevatten over meerdere soorten van inzetten.
De lidstaten kunnen, in overeenstemming met het Unierecht, beperkendere wetgeving invoeren inzake het gebruik van systemen voor biometrische identificatie op afstand achteraf.
11.
Onverminderd artikel 50 van deze verordening informeren gebruiksverantwoordelijken van in bijlage III bedoelde AI-systemen met een hoog risico die beslissingen met betrekking tot natuurlijke personen nemen of helpen nemen, de natuurlijke personen dat het AI-systeem met een hoog risico op hen wordt toegepast. Op AI-systemen met een hoog risico die voor rechtshandhavingsdoeleinden worden gebruikt, is artikel 13 van Richtlijn (EU) 2016/680 van toepassing.
12.
Gebruiksverantwoordelijken werken samen met de relevante bevoegde autoriteiten bij alle door deze autoriteiten genomen maatregelen met betrekking tot een AI-systeem met een hoog risico met het oog op de uitvoering van deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-00337c731c9b9f7c110fa370 (context by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6)

```text
Artikel 27
Beoordeling van de gevolgen voor de grondrechten van AI-systemen met een hoog risico
1.
Voordat een AI-systeem met een hoog risico als bedoeld in artikel 6, lid 2, in gebruik wordt gesteld, met uitzondering van AI-systemen met een hoog risico die bedoeld zijn om te worden gebruikt op het in punt 2 van bijlage III vermelde gebied, voeren gebruiksverantwoordelijken die publiekrechtelijke organen zijn of particuliere entiteiten zijn die openbare diensten verlenen, en gebruiksverantwoordelijken van AI-systemen met een hoog risico als bedoeld in bijlage III, punt 5, b) en c), een beoordeling uit van de gevolgen voor de grondrechten die het gebruik van een dergelijk systeem kan opleveren. Daartoe voeren gebruiksverantwoordelijken een beoordeling uit die bestaat uit:
a)
een beschrijving van de processen van de gebruiksverantwoordelijke waarbij het AI-systeem met een hoog risico zal worden gebruikt in overeenstemming met het beoogde doel ervan;
b)
een beschrijving van de periode waarbinnen en de frequentie waarmee elk AI-systeem met een hoog risico zal worden gebruikt;
c)
categorieën van natuurlijke personen en groepen die naar verwachting gevolgen zullen ondervinden van het gebruik van het systeem in een specifieke context;
d)
de specifieke risico’s op schade die waarschijnlijk gevolgen zullen hebben voor de op grond van punt c) van dit lid geïdentificeerde categorieën natuurlijke personen of groepen personen, rekening houdend met de door de aanbieder op grond van artikel 13 verstrekte informatie;
e)
een beschrijving van de uitvoering van maatregelen voor menselijk toezicht, overeenkomstig de gebruiksaanwijzing;
f)
de maatregelen die moeten worden genomen wanneer die risico’s zich voordoen, met inbegrip van de regelingen voor interne governance en klachtenregelingen.
2.
De verplichting als neergelegd in lid 1 is van toepassing op het eerste gebruik van een AI-systeem met een hoog risico. De gebruiksverantwoordelijke kan in soortgelijke gevallen gebruik maken van eerder uitgevoerde effectbeoordelingen op het gebied van de grondrechten of bestaande effectbeoordelingen die door de aanbieder zijn uitgevoerd. Indien de gebruiksverantwoordelijke tijdens het gebruik van het AI-systeem met een hoog risico ziet dat een van de in lid 1 vermelde elementen is gewijzigd of niet langer actueel is, neemt de gebruiksverantwoordelijke de nodige maatregelen om de informatie te actualiseren.
3.
Zodra de in lid 1 van dit artikel bedoelde beoordeling is uitgevoerd, stelt de gebruiksverantwoordelijke de markttoezichtautoriteit in kennis van de resultaten ervan, en dient hij als onderdeel van de kennisgeving het in lid 5 van dit artikel bedoelde ingevulde sjabloon in. In het in artikel 46, lid 1, bedoelde geval kunnen gebruiksverantwoordelijken van de verplichting tot kennisgeving worden vrijgesteld.
```

### various-fiscal-provisions-act-2026-02-10 p-d290849426d5773018517fa4 (cited by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Art. 57. Artikel 198bis van hetzelfde Wetboek, vervangen bij de wet van 25 november 2021, wordt vervangen als volgt:
"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
```

### various-fiscal-provisions-act-2026-02-10 p-d82bff811c87c3cfe1073acb (cited by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Art. 58. Artikel 550 van hetzelfde Wetboek, ingevoegd bij de wet van 25 november 2021 en laatstelijk gewijzigd bij de wet van 18 december 2025, wordt vervangen als volgt:
"Art. 550. In afwijking van artikel 66, §§ 1 en 1/1, zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd vóór 1 januari 2026 aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 pct. - (0,5 pct. * coëfficiënt * aantal gram CO2 per kilometer), waarbij de coëfficiënt wordt vastgesteld op 1 voor voertuigen met enkel een dieselmotor en op 0,95 voor andere voertuigen. Wanneer het voertuig is uitgerust met een aardgasmotor en een belastbaar vermogen heeft van minder dan 12 fiscale paardenkracht wordt de coëfficiënt verder verlaagd tot 0,90. Het tarief wordt afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Voor de voertuigen aangekocht, geleased of gehuurd vóór 1 juli 2023 kan het overeenkomstig het eerste lid vastgestelde tarief niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct.
In afwijking van het tweede lid, bedraagt het overeenkomstig het eerste lid vastgestelde tarief voor de gedane of gedragen beroepskosten met betrekking tot het gebruik van vóór 1 januari 2018 aangekochte, geleasede of gehuurde voertuigen:
- minimum 75 pct. in aanslagjaar 2026;
- minimum 70 pct. in aanslagjaar 2027;
- minimum 65 pct. in aanslagjaar 2028;
- minimum 60 pct. in aanslagjaar 2029;
- minimum 55 pct. in aanslagjaar 2030;
- minimum 50 pct. vanaf aanslagjaar 2031.
Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot, en bedraagt het tarief 0 pct. indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen.
In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:
a) met betrekking tot elektriciteitskosten: 100 pct.;
b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;
c) wat de andere kosten betreft: tegen het percentage bepaald door de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct.
Indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is als bedoeld in artikel 36, § 2, tiende lid, dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof. Indien er geen overeenstemmend voertuig bestaat dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof, wordt de uitstootwaarde vermenigvuldigd met 2,5. Voor de berekening van de energiecapaciteit, wordt het verkregen resultaat afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Het in het eerste lid vastgestelde tarief kan niet hoger zijn dan 50 pct. voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 tot 30 juni 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig.
In afwijking van het eerste lid en van artikel 66, §§ 1 en 1/1, zijn de minderwaarden met betrekking tot de in het eerste lid bedoelde voertuigen als beroepskosten aftrekbaar tot de in procenten uitgedrukte verhouding tussen de som van de vóór de verkoop fiscaal aangenomen afschrijvingen, voor elk belastbaar tijdperk beperkt tot 100 pct., en de som van de geboekte afschrijvingen voor de overeenstemmende belastbare tijdperken.
De Koning bepaalt wat moet worden verstaan onder overeenstemmend voertuig.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in het eerste lid bedoelde coëfficiënt van toepassing voor voertuigen uitgerust met een aardgasmotor en met een belastbaar vermogen van minder dan 12 fiscale paardenkracht verlagen tot minimum 0,75, en de in het zesde lid bedoelde minimale energiecapaciteit verhogen tot maximaal 2,1 kWh per 100 kilogram van het wagengewicht.
```

### various-fiscal-provisions-act-2026-02-10 p-0a94ea750d7587eab7351c81 (context by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Het zesde lid is niet van toepassing voor de hybride- voertuigen die worden aangekocht vóór 1 januari 2018.".
```

### mobility-greening-act-2021-11-25 p-cecee296d6ca5514a7d8f976 (context by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Het zesde lid is niet van toepassing voor de hybridevoertuigen die worden aangekocht vóór 1 januari 2018."]1
----------
(1)<W 2025-12-18/06, art. 26, 005; Inwerkingtreding : 09-01-2026>
```

### mobility-greening-act-2021-11-25 p-37c7aa3c12a3d7aa86d4663e (cited by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Art. 11.In artikel 550 van hetzelfde Wetboek, ingevoegd bij artikel 10, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "vóór 1 januari 2026" vervangen door de woorden "vóór 1 juli 2023" en wordt de laatste zin aangevuld met de woorden "en kan niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct.";
2° het tweede en het vierde lid worden opgeheven;
3° in het vroegere derde lid, dat het tweede lid wordt, worden de woorden "het tweede lid" vervangen door de woorden "het eerste lid";
4° in het vierde lid worden de woorden "50 pct." vervangen door de woorden "25 pct.";
[1 4° /1 in het vroegere vijfde lid, dat het derde lid wordt, worden de woorden "In afwijking van het eerste en vierde lid" vervangen door de woorden "In afwijking van het eerste lid", en wordt de bepaling onder b) opgeheven;"]1
5° [1 in het vroegere tiende en elfde lid, die het achtste en negende lid worden, worden de woorden "zesde lid" telkens vervangen door de woorden "vierde lid"]1.
----------
(1)<W 2025-12-18/06, art. 27, 005; Inwerkingtreding : 09-01-2026>
```

### mobility-greening-act-2021-11-25 p-8832d3d73d7c94e5d337e77e (context by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Art. 12.Artikel 2, 1°, heeft uitwerking met ingang van 1 januari 2020 en is van toepassing vanaf het aanslagjaar 2021 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2020.
```

### mobility-greening-act-2021-11-25 p-cb56690c50b409575ef277d4 (cited by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Artikel 3, 9°, treedt in werking op 1 januari 2030.
De artikelen 4, 1°, [1 6, 2° en 8°]1, 7, 2°, [1 8, 2° en 8°]1, en 9, 2°, treden in werking op 1 januari 2027.
De artikelen 4, 2°, 6, 3°, en 8, 3°, treden in werking op 1 januari 2028.
De artikelen 4, 3°, 6, 4°, en 8, 4°, treden in werking op 1 januari 2029.
De artikelen 4, 4°, 6, 5°, en 8, 5°, treden in werking op 1 januari 2030.
De artikelen 4, 5°, 6, 6°, en 8, 6°, treden in werking op 1 januari 2031.
[2 Artikel 11, 1° tot 3°, 4° /1 en 5°]2, treedt in werking op 1 januari 2028 en is van toepassing vanaf het aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
```

### mobility-greening-act-2021-11-25 p-0e24ddbdf2027d887a039dff (cited by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Artikel 11, 4°, treedt in werking op 1 januari 2027 en is van toepassing vanaf het aanslagjaar 2028 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2027.
----------
(1)<W 2022-07-05/03, art. 47, 003; Inwerkingtreding : 25-07-2022>
(2)<W 2025-12-18/06, art. 28, 005; Inwerkingtreding : 09-01-2026>
HOOFDSTUK 2. - Verhoogde kostenaftrek voor laadstations voor elektrische wagens
```

### mobility-greening-act-2021-11-25 p-c094adee9861fd745f8279e1 (context by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Art. 13. In titel II, hoofdstuk II, afdeling IV, onderafdeling 3, onderdeel A, van het Wetboek van de inkomstenbelastingen 1992 wordt een artikel 64quater ingevoegd, luidende:
"Art. 64quater. De afschrijvingen met betrekking tot in nieuwe staat verkregen of tot stand gebrachte laadstations voor elektrische wagens die publiek toegankelijk zijn, zijn aftrekbaar:
- ten belope van 200 pct. voor afschrijvingen met betrekking tot investeringen gedaan in de periode van 1 september 2021 tot 31 december 2022;
- ten belope van 150 pct. voor afschrijvingen met betrekking tot investeringen gedaan in de periode van 1 januari 2023 tot 31 augustus 2024.
De in het eerste lid bedoelde verhoogde aftrek is van toepassing:
- slechts wanneer het laadstation lineair over minstens vijf belastbare tijdperken wordt afgeschreven;
- slechts wanneer voor de uitgaven met betrekking tot het laadstation geen aanspraak wordt gemaakt op de in artikel 69, § 1, eerste lid, 2°, e), bedoelde investeringsaftrek voor elektrische laadinfrastructuur;
- ten vroegste vanaf het aanslagjaar verbonden met het belastbaar tijdperk in de loop waarvan het laadstation operationeel en publiek toegankelijk is;
- wat de daaropvolgende aanslagjaren betreft, slechts voor deze verbonden met een belastbaar tijdperk waarvoor gedurende het hele tijdperk aan de in het derde lid, eerste streepje, bedoelde voorwaarde is voldaan, zonder rekening te houden met ontoegankelijkheden veroorzaakt buiten de wil van de belastingplichtige om.
Voor de toepassing van dit artikel wordt een laadstation als publiek toegankelijk beschouwd wanneer het:
- ten minste gedurende de gangbare openingstijden, dan wel sluitingstijden van de onderneming vrij toegankelijk is voor elke derde; en
- binnen de door de Koning vastgestelde termijn aangemeld is bij de Federale overheidsdienst Financiën.
Enkel laadstations die via een gestandaardiseerd protocol digitaal gekoppeld kunnen worden met een beheerssysteem, met inbegrip van die van derde partijen tegen uiterlijk 1 januari 2023, dat de laadtijd en het laadvermogen van het laadstation kan sturen en waarbij deze verbinding vrij ter beschikking wordt gesteld van de gebruikers komen voor deze verhoogde aftrek in aanmerking. Het bovenvermelde gestandaardiseerd protocol moet ofwel van het type OCPP zijn, ofwel een eigen protocol waarvan de beschrijving in de technische documentatie van het laadstation is opgenomen, ofwel van een andere internationale standaard die voor deze connectie ontwikkeld wordt. Het type connectie wordt bij de technische specificaties van het laadstation vermeld.
Het aftrekbare bedrag per belastbaar tijdperk wordt bekomen door het normale bedrag van de afschrijvingen van dat tijdperk met, naargelang het geval, 100 pct. of 50 pct. te verhogen.
In het kader van de in het derde lid, tweede streepje, bedoelde aanmelding, geeft de belastingplichtige aan de Federale Overheidsdienst Financiën de toestemming om het laadstation te laten vermelden op de webstek van het Europese observatorium voor alternatieve brandstoffen (eafo.eu). De Koning bepaalt de vorm van de in het derde lid, tweede streepje, bedoelde aanmelding en de gegevens die ze bevat evenals de manier waarop de hiervoor vermelde toestemming wordt verleend.
De afschrijvingen die overeenkomstig het vijfde lid worden aanvaard bovenop de aanschaffings- of beleggingswaarde van de in het eerste lid bedoelde laadstations, komen niet in aanmerking voor het bepalen van de latere meerwaarden en minderwaarden op die laadstations.".
```

### various-fiscal-provisions-act-2026-02-10 p-11cc97f496b772ab84fd1b2c (cited by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Art. 59. De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### various-fiscal-provisions-act-2026-02-10 p-9e374a029eb86db7af28051a (context by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken: K56-1127 Integraal verslag: 5 februari 2026
```

### mobility-greening-act-2021-11-25 p-f2442ddfa06dc2013ea551e6 (context by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Artikel 3, 1° tot 4°, treedt in werking op 1 januari 2025 en is van toepassing vanaf het aanslagjaar 2026 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2025.
De artikelen 3, 5° tot 8°, 5, [1 6, 1° en 7°]1, 7, 1°, [1 8, 1° en 7°]1, 9, 1°, en 10 treden in werking op 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### various-fiscal-provisions-act-2026-02-10 p-8aa6d1345de630f7de00e4de (context by lk-64395198-ff1a-4756-92a3-2a572d84805d)

```text
Art. 56. In artikel 66 van het Wetboek van de inkomstenbelastingen 1992, vervangen bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 18 december 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden "Paragraaf 1 en artikel 550 zijn niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
2° in paragraaf 3 worden de woorden "in paragraaf 1 en in artikel 550" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
3° in paragraaf 4 worden de woorden "In afwijking van paragraaf 1 van dit artikel en artikel 550" vervangen door de woorden "In afwijking van paragrafen 1 en 1/1 van dit artikel en artikel 550".
```

### eu-ai-act-regulation-2024-1689 p-8c8d8f6790acb369c67243e9 (context by lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
het bieden van gerichte technische toegang aan de nieuwe aanbieders, onder meer voor testen en validatie.
Dit lid is niet van toepassing in gevallen waarin de oorspronkelijke aanbieder duidelijk heeft aangegeven dat zijn AI-systeem niet mag worden gewijzigd in een AI-systeem met een hoog risico en derhalve niet onder de verplichting valt om samen te werken met de nieuwe aanbieders en om de documentatie te verstrekken.
▼B
3.
Bij AI-systemen met een hoog risico die veiligheidscomponenten van producten zijn die vallen onder de in bijlage I, afdeling A, genoemde harmonisatiewetgeving van de Unie, wordt de productfabrikant beschouwd als de aanbieder van het AI-systeem met een hoog risico en is hij onderworpen aan de verplichtingen krachtens artikel 16 in een van de volgende situaties:
a)
het AI-systeem met een hoog risico wordt samen met het product onder de naam of het merk van de productfabrikant in de handel gebracht;
b)
het AI-systeem met een hoog risico wordt onder de naam of het merk van de productfabrikant in gebruik gesteld nadat het product in de handel is gebracht.
▼M1
4.
De aanbieder van een AI-systeem met een hoog risico en de derde partij die een AI-systeem, een AI-model, instrumenten, diensten, onderdelen of processen levert die worden gebruikt of geïntegreerd in een AI-systeem met een hoog risico, preciseren in een schriftelijke overeenkomst de nodige informatie, capaciteiten, technische toegang en andere bijstand, op basis van de algemeen erkende stand van de techniek, om de aanbieder van het AI-systeem met een hoog risico in staat te stellen volledig te voldoen aan de verplichtingen van deze verordening. Dit lid is niet van toepassing op derden die andere instrumenten, diensten, processen of onderdelen dan AI-modellen voor algemene doeleinden onder een kosteloze en opensource licentie toegankelijk maken voor het publiek.
▼B
Het AI-bureau kan vrijwillige modelvoorwaarden ontwikkelen en aanbevelen voor contracten tussen aanbieders van AI-systemen met een hoog risico en derden die instrumenten, diensten, componenten of processen leveren die worden gebruikt of geïntegreerd in AI-systemen met een hoog risico. Bij de ontwikkeling van die vrijwillige modelvoorwaarden moet het AI-bureau rekening houden met de contractuele eisen die kunnen gelden in specifieke sectoren of businesscases. De vrijwillige modelvoorwaarden worden gepubliceerd en kosteloos beschikbaar gesteld in een gemakkelijk bruikbaar elektronisch formaat.
5.
De leden 2 en 3 doen geen afbreuk aan de noodzaak om intellectuele-eigendomsrechten, vertrouwelijke bedrijfsinformatie en bedrijfsgeheimen te eerbiedigen en te beschermen overeenkomstig het Unierecht en het nationale recht.
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (context by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### royal-decree-2014-02-11 p-0b0c73c734c4188d398d4119 (cited by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

```text
Art. 10. Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd met behulp van een andere automatische registratiewijze in de zin van artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996. De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen.
De gegevens die in het kader van een anticipatieve registratie worden meegedeeld dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs. Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben.
```

### royal-decree-2014-02-11 p-85048cb9293701581ed907fe (context by lk-8daf0e1e-d346-40bd-a71f-8fd7d25e33ce)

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

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 2751, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 20 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### programme-act-2026 p-f77dbd677a25736631d407d1 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 19. In titel VI, hoofdstuk I, afdeling 4, onderafdeling 3, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 2750/2 ingevoegd, luidende:
"Art. 2750/2. De correctiefactor die in rekening moet worden gebracht bij de bepaling van het in dit hoofdstuk vastgestelde bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden doorgestort, bedraagt voor de berekening van deze van doorstorting vrijgestelde bedrijfsvoorheffing die wordt ingehouden op de bezoldigingen die worden betaald of toegekend:
- tussen 1 januari 2027 en 31 december 2027: 97 pct.;
- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;
- vanaf 1 januari 2029: 95,9 pct.
De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026.
De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht op het bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden gestort.".
```

### programme-act-2026 p-12bd71bb5e282e08996dcfb9 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 20. Artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, en laatstelijk gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-dd0dc6844b499ac3b1b91071 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 21. Artikel 2752, § 2, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de wet van 28 maart 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### welfare-act-1996 p-e8f95c7194d40eae7e49cb27 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 30.[1 ...]1
----------
(1)<Opgeheven bij W 2009-05-06/03, art. 52, 019; Inwerkingtreding : 29-05-2009>
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-9961669c-8a82-4e68-95fb-433361188495)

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

### programme-act-2026 p-73f552ae7e0c95023b28fbf8 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Artikel 13, 14, 1°, 15, 4°, en 16 treden in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden.
Voor dividenden zoals bedoeld in artikel 171, 3° septies, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 171, 3° septies, a), derde streepje, van hetzelfde Wetboek van toepassing.
Voor dividenden zoals bedoeld in artikel 269, § 1, 8°, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 269, § 1, 8°, a), derde streepje, van hetzelfde Wetboek, van toepassing.
Afdeling 3. - Vrijstelling doorstorting bedrijfsvoorheffing
```

### programme-act-2026 p-7db90b6cf7cf296e77c7f072 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 32. Artikel 27512, § 5, van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat, op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-160e4420d8f4ab4e68a49326 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-d0d0aaaf4afae404c69d6a0b (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Artikel 1. In artikel 952, van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 22 juli 2026 worden de volgende wijzigingen aangebracht:
a) in paragraaf 1, eerste lid, worden de woorden "twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid" vervangen door de woorden "drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid";
b) in paragraaf 1, tweede lid, worden de woorden "drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid" vervangen door de woorden "vier afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de paragrafen 2, 3, 3/1 en 3bis vermelde onderscheid";
c) er wordt een paragraaf 3/1 ingevoegd, luidende:
" § 3/1. De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing dat ten gevolge van de toepassing van de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor effectief niet in de Schatkist moet worden gestort. Deze aangifte moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten":
1° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2027 en 31 december 2027: code 92;
2° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2028 en 31 december 2028: code 93;
3° voor de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2029: code 94;
b) in het vak "belastbare inkomsten" een positief bedrag gelijk aan het totaal van het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat voor die periode in het vak "verschuldigde bedrijfsvoorheffing" van één of meerdere in paragraaf 3 bedoelde tweede aangiftes werd opgenomen;
c) in het vak "verschuldigde bedrijfsvoorheffing" een positief bedrag gelijk aan het bedrag dat in het vak "belastbare inkomsten" werd ingevuld, vermenigvuldigd met het percentage dat wordt bekomen door 100 pct. te verminderen met de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor.";
d) in paragraaf 3bis, enig lid, inleidende zin, worden de woorden "derde aangifte in de bedrijfsvoorheffing" vervangen door de woorden "vierde aangifte in de bedrijfsvoorheffing";
e) paragraaf 3bis, enig lid, b), wordt aangevuld met de woorden ", gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor";
f) paragraaf 3bis, enig lid, c), wordt aangevuld met de woorden ", gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor".
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-cecef2ba15bc42409d3b7211 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-2f6bf02d128c6d1fbd1d1c1d (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 3. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### personal-income-tax-reform-act-2026-07-15 p-cc6c796ecf26b7172865124e (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 44. In artikel 154bis, negende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 16 november 2015 en gewijzigd bij de programmawet van 25 december 2017, worden in de bepaling onder a) de woorden "artikel 38, § 1, eerste lid, 30° " vervangen door de woorden "artikel 38, § 1, eerste lid, 29° /1 en 30° ".
```

### personal-income-tax-reform-act-2026-07-15 p-e83fe2babf8c0d253782b078 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 45. In artikel 2751, elfde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 16 november 2015, worden de woorden "artikel 38, § 1, eerste lid, 30° " vervangen door de woorden "artikel 38, § 1, eerste lid, 29° /1 en 30° ".
```

### personal-income-tax-reform-act-2026-07-15 p-70ae02c757db6c354721427d (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 46. Dit hoofdstuk treedt in werking op 1 april 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
In afwijking van het eerste lid, is artikel 43, b), wat de in artikel 38, § 1, eerste lid, 30°, van het Wetboek van de inkomstenbelastingen 1992 bedoelde overuren betreft, van toepassing op de overeenkomstig de voormelde bepaling van het Wetboek van de inkomstenbelastingen 1992 vrijgestelde bezoldigingen voor overuren die vanaf 1 januari 2026 worden betaald of toegekend.
HOOFDSTUK 2. - Overwerk met belastingvermindering en vrijstelling van doorstorten van bedrijfsvoorheffing
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-287dc36de1a066891c939948 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
§ 2. Wanneer de belastingplichtige bijkomende vrijwillige overuren heeft gepresteerd:
1° in 2023 en niet alle bezoldigingen voor die in 2023 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2023 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
2° in 2024 en niet alle bezoldigingen voor die in 2024 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2024 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
3° in 2025 en niet alle bezoldigingen voor die in 2025 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2025 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend.
Wanneer in een belastbaar tijdperk bezoldigingen worden betaald of toegekend voor meer dan het aantal voor dat belastbare tijdperk vrijstelbare bijkomende vrijwillige overuren, wordt de vrijstelling verhoudingsgewijs aangerekend op de bezoldigingen voor de respectievelijk in 2023, 2024 of 2025, gepresteerde bijkomende vrijwillige overuren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-164afd79d7277336e2973557 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
§ 3. De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992 en de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-a371fb6c2402026b724af2f5 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
§ 4. De in paragraaf 1 bedoelde bezoldigingen worden vermeld op de berekeningsnota die gevoegd is bij het aanslagbiljet inzake personenbelasting van de genieter.
```

### various-fiscal-provisions-act-2026-02-10 p-9538f5ae2620ff4d1798990a (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 53. In artikel 2 van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, gewijzigd bij de programmawet van 18 juli 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden "en in de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026";
2° in paragraaf 2 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026";
3° in paragraaf 3 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026".
```

### various-fiscal-provisions-act-2026-02-10 p-ce8b9af85c8cd411f28dd9ee (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 54. Artikel 9, § 1, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 18 juli 2025, wordt aangevuld met een bepaling onder 4°, luidende:
"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd."
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7642943eba86c5fd46c4ad46 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 8. Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
HOOFDSTUK 2. - Vrijstelling van de relance-uren
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f86e806e252acbe87f81c5ab (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 9. § 1. In afwijking van de artikelen 31, tweede lid, 1°, en 32 van het Wetboek van de inkomstenbelastingen 1992, worden vrijgesteld van inkomstenbelastingen:
1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2025 worden betaald of toegekend;
2° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2024 tot en met 31 december 2024 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2026 worden betaald of toegekend;
3° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend.
De in het eerste lid bedoelde vrijstelling is slechts van toepassing op voorwaarde dat de bezoldigingen voor de betrokken uren niet meer bedragen dan de bezoldigingen die overeenkomstig de arbeidsovereenkomst, het arbeidsreglement of een collectieve arbeidsovereenkomst verschuldigd zijn voor die uren wanneer ze niet als overuur zouden kwalificeren.
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### programme-act-2023-12-22 p-4f881a95c47e52bae2f5cbab (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 178. Deze afdeling treedt in werking op 1 januari 2024.
HOOFDSTUK 3. - Werkbonus
```

### programme-act-2023-12-22 p-2f60489d86e2dd052591fb51 (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 179. In artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, laatst gewijzigd bij de wet van 10 augustus 2015, worden volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "opgedeeld in een luik A en een luik B" ingevoegd tussen de woorden "een werkbonus" en de woorden "onder de vorm van een vermindering";
2° het tekstgedeelte van paragraaf 1, dat aanvangt met de woorden "Voor de voltijdse werknemers met volledige prestaties:" en eindigt met de woorden "bij koninklijk besluit vastgestelde nadere bepalingen." wordt opgeheven;
3° er wordt een nieuwe paragraaf 1/1 ingevoegd, luidende als volgt:
" § 1/1. Het luik A wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:
a) voor de werknemers met een maandelijks loon groter dan S2: 0 euro.
S2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet.
b) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1bis: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.
S1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent.
c) voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/1, b), tot 0,00 euro.
d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.";
4° er wordt een nieuwe paragraaf 1/2 ingevoegd, luidende als volgt:
" § 1/2. Het luik B wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:
a) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro.
S1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.
b) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.
S1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent.
c) voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/2, b), tot 0,00 euro.
d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.";
5° er wordt een paragraaf 1/3 ingevoegd, luidende als volgt:
```

### programme-act-2023-12-22 p-8143d1ede4506f37b66e30ed (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
" § 1/3. Voor de toepassing van deze wet wordt onder gemiddeld minimum maandinkomen verstaan het gemiddeld minimum maandinkomen zoals bepaald in artikel 3 van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.";
6° in paragraaf 2, eerste lid, worden de woorden "zoals bedoeld in artikel 2, § 1, b)" vervangen door de woorden "zoals bedoeld in artikel 2, §§ 1/1, b) en 1/2, b)";
7° in paragraaf 2 wordt het tweede lid vervangen als volgt:
"De Koning bepaalt bij een in Ministerraad overlegd besluit wat men verstaat onder loon, onder maandloon, onder voltijdse werknemers met volledige prestaties, onder voltijdse werknemers met onvolledige prestaties, onder deeltijdsen en onder een bedrag dat proportioneel afneemt. Hij kan ook, bij een besluit vastgesteld na overleg in de Ministerraad, naar maximaal bedrag verwijzen met door Hem te bepalen modaliteiten en voorzien dat het individuele loon van de werknemer een nieuwe bepalende factor is. Hij bepaalt ook de modaliteiten voor het aftoppen van de verminderingen bedoeld in § 1, § 1/1 en § 1/2 van dit artikel, artikel 3bis, artikel 3bis/1 en artikel 3bis/2, tot het bedrag aan persoonlijke werknemersbijdrage op de door Hem bepaalde loonelementen. Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen.";
8° in paragraaf 2 worden het huidige vierde en vijfde lid opgeheven.
```

### programme-act-2023-12-22 p-208acd46ffd21d473da3ab4b (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024.
HOOFDSTUK 4. - Flexi-jobs
Afdeling 1. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers
```

### programme-act-2023-12-22 p-92bfd43962a6ffc6103dbe44 (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 181. In artikel 38, § 3sexdecies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, laatstelijk gewijzigd bij de wet van 16 november 2015, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "25 %" vervangen door de woorden "28 %";
b) in het derde lid worden de woorden "de aangiften met verantwoording van de bijdragen," opgeheven;
c) een lid wordt tussen het derde en het vierde lid ingevoegd, luidende:
"Wat betreft de aangifte met verantwoording van de bijdragen gelden de termijnen bepaald in artikel 21/1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
Afdeling 2. - Wijziging van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### programme-act-2026-05-30-justel p-35d03ff1c712ff86f0284eed (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Artikel 97, 24° treedt in werking op een door de Koning te bepalen datum.
TITEL 5. - Sociale zaken
HOOFDSTUK 1. - Sociale werkbonus
```

### programme-act-2026-05-30-justel p-fe9ac2239ddf70d6ee072771 (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 101. In artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ingevoegd bij de programmawet van 22 december 2023, worden volgende wijzigingen aangebracht:
1° in de bepaling onder a) worden de woorden "geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet" vervangen door de woorden "vermenigvuldigd met 156,9662 procent";
2° in de bepaling onder b) wordt het getal "131,5328" vervangen door het getal "132,1751".
```

### programme-act-2026-05-30-justel p-c914e5478faa290b77caf5bb (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 102. Artikel 101 treedt in werking op 1 januari 2028.
HOOFDSTUK 2. - Eerste aanwervingen
```

### programme-act-2026-05-30-justel p-55304240b827920f0c60b6cd (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 103. Artikel 336, § 1, van de programmawet (I) van 24 december 2002, gewijzigd bij de wetten van 26 december 2015 en van 16 oktober 2023, wordt aangevuld met een lid, luidende:
"G21 is gelijk aan 2000 euro."
```

