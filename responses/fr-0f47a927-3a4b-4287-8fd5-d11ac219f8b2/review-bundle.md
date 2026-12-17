# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at dfa5b61e340940f9407a174b7ed768d89724cd0c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at dfa5b61e340940f9407a174b7ed768d89724cd0c"
 }
]
```

## lk-6c92090c-6c28-48df-b379-c858c73b7630

- inputSha256: `1b861c22c22afbf5060d1f534c8c7ecea2e57a7fad63b43dff4074301d175717`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c92090c-6c28-48df-b379-c858c73b7630","kind":"obligation","title":"Act of 8 December 2013, art. 31sexies as inserted (applicable 1 April 2014 to 31 December 2026): each person must register presence on site immediately and daily; employer supplies compatible registration means; off-site registration exception (repealed from 1 January 2027)","actor":{"text":"Each person listed in art. 31bis § 1 presenting on a covered site; employers; execution directorate, contractors or subcontractors engaging self-employed persons.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Register own presence on the site; employers deliver a registration means compatible with the on-site device to their workers; whoever engages a self-employed person delivers the means to that person.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Covered site: a temporary or mobile site within art. 31bis, § 2, where the total amount of works excluding VAT is at least €500,000 since 1 March 2016 (€800,000 before; lk-6df412f6-e660-42d0-a5d9-636afcb042d9, current text lk-35dba91e-200a-4627-ae4d-00bff61477f4).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"If registration takes place elsewhere than on the site, the personal on-site duty in § 1 does not apply; the responsible persons must ensure registration actually happens with equivalent guarantees, checked by the Minister of Work. This applies until 31 December 2026: § 3 is repealed from 1 January 2027 (Programme Act of 30 May 2026, art. 127, 4°).","evidenceIds":["e4","e5","e6","e9"]}],"timing":[{"text":"Immediately and daily on presenting at the site.","evidenceIds":["e1"]},{"text":"The 'daily' wording and the off-site exception apply until 31 December 2026. From 1 January 2027 the Programme Act of 30 May 2026, art. 127 (chapter 1 of title 6, in force on that date under royal decree of 16 September 2026, art. 8) deletes 'en dagelijks' and repeals § 3; the 2027 text (registration at each arrival and departure, own registration means when the social security online application is used) is stated in lk-47f4364c-db3f-4846-b262-8988321a843c.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","The King's determinations are not in this source. Cross-check 2026-12-08: royal-decree-2014-02-11 arts. 15 and 16 (passages p-f912da2f754f71af75f9143b, p-2e8ae3f48a88e0b23afd6aae) make the notifying contractor ensure that the client, the public-procurement representative, the design and control directorates and the safety coordinator hold a compatible means, or register them by another automatic method, and require the on-site device to accept the eID, the electronic residence card, the L1 receipt and other RSZ-accepted documents. Current force not certified.","Contradiction (from 1 January 2027): the archived consolidated welfare-act-1996 art. 31sexies § 1 (passage p-8e9bd7ac6be1801242e271d9, Justel text updated to 1 June 2026) shows 'en dagelijks' deleted by the Programme Act of 30 May 2026, art. 127, annotated in force 1 January 2027; programme-act-2026 art. 127 also adds 'bij elke aankomst en vertrek' (registration at each arrival and departure), which the archived Justel consolidation does not display, while the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) does. royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) puts that chapter in force on 1 January 2027. 'Daily' registration is therefore not the wording of the archived consolidated text from that date. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) lists two ways to register: by smartphone, through the employer's own app, through a QR code or web link from the employer leading to the 'Check in and out at work' online service, or directly in that service (sign-in with itsme or the MyGov app, for non-Belgians eIDAS or e-mail TOTP, with geolocation switched on); or automatically with a badge or another means chosen by the employer. hrpbw-advice-281-check-out-construction (passage p-d84646e9001b33a9e79f8fb3; opinion, not law) notes that, without advance registration, foreign workers may be unable to register when no registration device is on site because the mobile app was then technically not usable for them, and asks for formally fixed solutions. Whether each listed means meets the legal 'own means' and equivalent-method rules is not settled by these texts.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-0641e6d451465f0caf204963 and p-1bf8629313e90e92cfb2937d) and rsz-ciao-who (passage p-1a5c618601d342f94901b74c) say that under 'Check in and out at work' workers, self-employed persons, agency workers, job students and trainees register their own presence immediately and on site, that registration cannot be made in advance, and that for works in immovable property an IN is registered on arrival and an OUT on leaving the workplace, without registering rest breaks, from 1 April 2027. Apart from the date this matches Programme Act 2026 art. 127 and royal-decree-2026-09-16 as summarised above. Contradiction: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified.","Contradiction (from the commencement of Programme Act 2026 art. 127): programme-act-2026 art. 127, 4° (passage p-28c919c227d4b4a905e3c395) reads 'paragraaf 3 wordt opgeheven', repealing art. 31sexies § 3; the archived consolidated welfare-act-1996 art. 31sexies (passage p-8e9bd7ac6be1801242e271d9, Justel text updated to 1 June 2026) shows § 3 as '[3 ...]3', annotated W 2026-05-30/01, art. 127, in force 1 January 2027. The off-site registration exception stated here (and in the title) is therefore not in the archived consolidated text from that date; the line above on 'daily' does not cover it. social-penal-code-2010 art. 132, first paragraph, 9° to 11° (passage p-b1d77c0e52bdc7abce03cc72) still refers to art. 31sexies § 3. Current force not certified.","Cross-check 2026-12-09 (bill memorandum, not law; chamber-doc-56-1378-001-programme-act-bill passages p-cc1ac5656cb7c8a297212a25 and p-976cc57040869f2d6e6edf55): the memorandum says the repealed § 3 of art. 31sexies is the possibility to register from a place other than the site, which answers the exception line as to intent. On 'own means' it says the worker registers himself with means supplied by the employer 'such as a QR code or another method', that an employer who met his duties is not answerable for a worker's forgetting, error or refusal, and that no smartphone need be supplied. Unsettled: this is intent; no archived legal text decides whether an employer's own automated system satisfies the last paragraph of § 2.","LR5 improvement 2026-12-10: the claims stated the 2013 text of art. 31sexies without an end. Title, exception and timing are now bounded to 1 April 2014 to 31 December 2026, legalValidity is set with the amending and commencement texts, a covered-site condition (art. 31bis, § 2) is added, and the 2027 text is linked (lk-47f4364c-db3f-4846-b262-8988321a843c) rather than restated. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies. The amendments of 25 February 2023 (Act of 26 December 2022, art. 9) only add data-protection advice to the King's powers in § 2."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren."},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel"},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is"},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"In dat geval treffen de in"},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;"},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven."},{"id":"e10","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e7"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including art. 11 that inserts art. 31sexies, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e10","e11","e12","e13"],"note":"Exclusive, for the 'daily' wording and the off-site exception of § 3; the duty to supply a compatible registration means in § 2 continues, with an own-means paragraph added. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-10"}}
```

## lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8

- inputSha256: `23845137d35871f6f27d13679e080b773b46076f8703fd0514a8f83f35f412e3`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (context), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (cited), presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (cited), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8","kind":"obligation","title":"Act of 8 December 2013, art. 31ter as inserted: presence of every person on a covered site is registered by the electronic registration system or an equivalent automatic method, with integrity guarantees; data list as applicable from 1 April 2014 to 31 December 2026","actor":{"text":"No duty holder is named: art. 31ter, § 1 is passive (the presence of each natural person listed in art. 31bis, § 1 on a covered site 'wordt ... geregistreerd'), and the integrity guarantee is a property of the system. Who must organise and perform the registration is set in arts. 31quater to 31sexies (lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-6c92090c-6c28-48df-b379-c858c73b7630).","evidenceIds":["e1","e6"]},"action":{"text":"Presence is registered through the electronic presence registration system (database, registration device, registration means) or through another automatic registration method offering equivalent guarantees. In the text applicable until 31 December 2026 the data are the person's identification data, the site address or location, the capacity in which the person works, the employer's identification for a worker or, for a self-employed person, the identification of the person on whose order the work is done, and the time of registration. The data are social personal data and must not be changeable unnoticed after transmission.","evidenceIds":["e1","e2","e4","e5","e6","e8","e9"]},"conditions":[{"text":"An alternative method requires equivalent guarantees and proof that persons presenting on site are actually registered; the King sets the minimum equivalent guarantees and the system's detailed rules (characteristics, maintenance, data, transmission timing, means, data not to be registered).","evidenceIds":["e2","e3","e7"]},{"text":"Covered site: a temporary or mobile site within art. 31bis, § 2, where the total amount of works excluding VAT is at least €500,000 since 1 March 2016 (€800,000 before; lk-6df412f6-e660-42d0-a5d9-636afcb042d9, current text lk-35dba91e-200a-4627-ae4d-00bff61477f4).","evidenceIds":["e18","e19"]}],"timing":[{"text":"The data list as stated (5° principal's identification for a self-employed person, 6° time of registration) applies until 31 December 2026. From 1 January 2027 (Programme Act of 30 May 2026, art. 124, chapter 1 of title 6, in force on that date under royal decree of 16 September 2026, art. 8) 5° becomes the enterprise number of the self-employed person's or helper's own undertaking or of the undertaking helped, 6° the time of each arrival and each departure, and a new 7° adds the identification number of the declaration of works; this 2027 list is stated in lk-57eb9e5f-8aba-4471-a767-051a1448963e. The system, the equivalent method, the social-data status and the integrity guarantee stay in the consolidated text.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e20"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","Cross-check 2026-12-08: welfare-act-1996 art. 31ter (passages p-fee3bfac3d569f2235fc79c7, p-0a8f45901d2b6dd94223209b, Justel text updated to 1 June 2026) keeps the system and the equivalent method, now refers to Regulation (EU) 2016/679, and from 1 January 2027 records each arrival and departure and the declaration-of-works number (Programme Act of 30 May 2026, art. 124; commencement in royal-decree-2026-09-16 art. 8, passage p-234af3c95525b1b18e73b4d0). The archived law does not name CIaO. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-adb995d376d6050a86c68b41 and p-e269421b5f32aa4a895c40c4) names the government online service 'Check in and out at work' (checkinandout.fgov.be) for construction registration from 1 April 2027, and nar-advice-2465-attendance-registration (passage p-0cd5d89b427aa9ac3351b9ae) calls the current check-IN online service 'Checkinatwork'. The archived law still names neither service.","LR5 improvement 2026-12-10: the data list was stated without an end, and the 2027 change to 5° (own enterprise number, helpers included) was not mentioned. The data-list claim and the title are now bounded to 1 April 2014 to 31 December 2026, the 2013 wording of 5° is quoted, the three 2027 changes are recorded with their texts and linked to lk-57eb9e5f-8aba-4471-a767-051a1448963e, legalValidity is set, a covered-site condition is added, and the actor is described as a passive registration rule. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem"},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd."},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"de identificatiegegevens van de natuurlijke persoon;"},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"het tijdstip van de registratie."},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt."},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-2d48060660ea96eb7bf9df23","quote":"bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden"},{"id":"e8","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard"},{"id":"e9","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;"},{"id":"e10","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e14","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e15","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e10"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including art. 8 that inserts art. 31ter, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"],"note":"Exclusive, for the data list 5° and 6° as stated; the rest of art. 31ter continues in the consolidated text. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-10"}}
```

## lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c

- inputSha256: `1b363c9aed31c117be5c4c3b1dd55cfc2816086c4b3ae82b33d2fe3a8cb28912`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (cited), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (cited), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-6393a50b6bff817441c78085 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c","kind":"obligation","title":"Act of 8 December 2013, arts. 31quater and 31quinquies as inserted (applicable 1 April 2014 to 31 December 2026): execution directorate, contractors and subcontractors must make the registration system available down the chain or apply an equivalent method, and ensure registration before entering the site","actor":{"text":"Execution directorate (or assimilated declaring contractor), each contractor and each subcontractor in the chain.","evidenceIds":["e1","e2"]},"action":{"text":"Make the registration system available to the next link (or agree on an equivalent method), use it and pass it on; be responsible for delivery, installation and proper functioning of an on-site device, or take measures for equivalent guarantees when registering elsewhere; ensure that each person entering the site on their behalf is registered.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Covered site: a temporary or mobile site within art. 31bis, § 2, where the total amount of works excluding VAT is at least €500,000 since 1 March 2016 (€800,000 before; lk-6df412f6-e660-42d0-a5d9-636afcb042d9, current text lk-35dba91e-200a-4627-ae4d-00bff61477f4).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Before the person enters the site (text applicable until 31 December 2026).","evidenceIds":["e5"]},{"text":"These texts apply until 31 December 2026. From 1 January 2027 (Programme Act of 30 May 2026, chapter 1 of title 6, in force on that date under royal decree of 16 September 2026, art. 8): art. 125 replaces art. 31quater, § 2, first paragraph by an unconditional responsibility for delivery, placement and proper functioning of the on-site device and repeals the second paragraph (registration elsewhere with the same guarantees), stated in lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc; art. 126 replaces the result duty of art. 31quinquies, third paragraph ('ensures that each person ... is registered before entering') by a duty to take the necessary measures so that each person can register before entering or leaving the site, and adds immediate transmission, stated in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","Art. 31quinquies (art. 10 of the Act) is cited from the neighbouring passage for the 'before entering' timing.","Cross-check 2026-12-08: welfare-act-1996 art. 31quater (passage p-08e7192b9c52777d0f568d10, Justel text updated to 1 June 2026): § 1 places the duty on the execution directorate, each contractor it engages and every subsequent subcontractor; § 2, as replaced by the Programme Act of 30 May 2026, art. 125 (annotated in force 1 January 2027), makes those persons responsible for delivery, placement and proper functioning of the device and repeals the second paragraph. Current force not certified.","Cross-check 2026-12-08: welfare-act-1996 art. 31quinquies (passage p-d8919dc1c0c81555db9cadb4), as amended by art. 126 of that Act, requires immediate transmission and that each person can register before entering or leaving the site. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified.","Contradiction (from the commencement of Programme Act 2026 art. 125): programme-act-2026 art. 125 (passage p-53b2450c31c8663d5ce8efed) replaces the first paragraph of art. 31quater § 2 by an unconditional duty ('De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.') and provides 'het tweede lid wordt opgeheven'; the archived consolidated welfare-act-1996 art. 31quater § 2 (passage p-08e7192b9c52777d0f568d10, annotated W 2026-05-30/01, art. 125, in force 1 January 2027) shows that sentence and '[3 ...]3' in place of the second paragraph. The condition 'where registration uses a device on site' and the off-site 'same guarantees' branch stated in this proposition's action (the repealed second paragraph is that off-site branch) are not in the archived consolidated text from that date. Current force not certified.","LR5 improvement 2026-12-10: the claims stated the 2013 texts of arts. 31quater and 31quinquies without an end. Title and timing are now bounded to 1 April 2014 to 31 December 2026, legalValidity is set with the amending and commencement texts, a covered-site condition (art. 31bis, § 2) is added, and the 2027 texts are linked (lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe) rather than restated. The change from a result duty to a means duty in art. 31quinquies matters for liability from 1 January 2027. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies. The amendments of 25 February 2023 (Act of 26 December 2022, arts. 7 and 8) only add data-protection advice to the King's powers."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet"},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden."},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"het tweede lid wordt opgeheven."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e9","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e10","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e6"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including arts. 9 and 10 that insert arts. 31quater and 31quinquies, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7","e8","e9","e10","e11","e12"],"note":"Exclusive, for the device paragraph of art. 31quater, § 2 and the third paragraph of art. 31quinquies as stated; the chain duty of art. 31quater, § 1 continues unchanged. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-10"}}
```

## lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426

- inputSha256: `b807ff7923ff5a1e3e7eec1e3ff22afe33871e3db1cb4db24b7af041e151283b`
- dependencyDigests: `{"lk-6c92090c-6c28-48df-b379-c858c73b7630": "1b861c22c22afbf5060d1f534c8c7ecea2e57a7fad63b43dff4074301d175717", "lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c": "1b363c9aed31c117be5c4c3b1dd55cfc2816086c4b3ae82b33d2fe3a8cb28912"}`
- passages: rsz-checkinatwork-who-registers/p-3d5c05af5c549bde1596fa06 (context), rsz-checkinatwork-who-registers/p-7d35d2d317a24334578231c6 (cited), rsz-checkinatwork-who-registers/p-68bd240c1f461ae91e1475dc (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-dmfa-check-in-at-work/p-8230046f85589b2e80adcbae (context), rsz-dmfa-check-in-at-work/p-1525ce967fc7662bf0065994 (cited), rsz-dmfa-check-in-at-work/p-04e791e223909a40d165830a (cited), rsz-dmfa-check-in-at-work/p-6ef7f2c3988df4afdd6dae3d (context), rsz-checkinatwork-citizen-page/p-52ae50679d4e47da7d307aef (context), rsz-checkinatwork-citizen-page/p-3d6d348d25f25dec12645d00 (cited), rsz-checkinatwork-citizen-page/p-29d41f2b2f3dd64539e86322 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context), rsz-checkinatwork-faq-2025-10-15/p-3cb396e4c9a16a44854e23f2 (cited), rsz-checkinatwork-faq-2025-10-15/p-fbd557c43ffbcc5ca9bafe79 (cited), rsz-checkinatwork-faq-2025-10-15/p-46534e39e9fd84e2639f95b4 (context), rsz-checkinatwork-faq-2025-10-15/p-22208fd269158bae3587fb95 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (cited), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426","kind":"obligation","title":"Until 31 December 2026 (legal default; RSZ guidance: until 31 March 2027): on construction sites of EUR 500,000 or more excluding VAT each contractor and subcontractor ensures that every person entering on its behalf is registered before entering, and each person registers immediately and daily, unless the registration is made elsewhere than on the site (Welfare Act arts. 31quinquies and 31sexies as inserted in 2013); RSZ guidance (not law): in Checkinatwork the sender and the worker agree who registers","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-7d35d2d317a24334578231c6","quote":"Iedereen die bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of bepaalde werkzaamheden in de vleessector uitvoert op een werkplek, moet worden geregistreerd."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-7d35d2d317a24334578231c6","quote":"De verantwoordelijkheid voor de registratie ligt zowel bij de persoon die iemand uitstuurt om te werken, als bij de persoon die het werk doet."},{"id":"e3","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-7d35d2d317a24334578231c6","quote":"Zij moeten onderling afspreken wie de registratie doet, en beide partijen kunnen controleren of de registratie gebeurd is."},{"id":"e4","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers."},{"id":"e5","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden."},{"id":"e6","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De registratie moet dagelijks gebeuren"},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"de persoon die de werken uitvoert aan het werk gaat."},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag"},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken."},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e11","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-1525ce967fc7662bf0065994","quote":"Administratieve instructies RSZ - 2026/4"},{"id":"e12","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-04e791e223909a40d165830a","quote":"Via Checkinatwork moeten werkgevers en aannemers dagelijks en voorafgaand aan deze activiteiten de aanwezigheid registreren van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers."},{"id":"e13","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-04e791e223909a40d165830a","quote":"op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag"},{"id":"e14","sourceId":"rsz-checkinatwork-citizen-page","passageId":"p-3d6d348d25f25dec12645d00","quote":"Jullie moeten onderling afspreken wie de registratie uitvoert en je kunt controleren of de registratie gebeurd is."},{"id":"e15","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"*Laatst bijgewerkt op 15/10/2025"},{"id":"e16","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e17","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-fbd557c43ffbcc5ca9bafe79","quote":"CAW bestaat enkel uit één aanwezigheidsregistratie per werkdag en per aangifte"},{"id":"e18","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-fbd557c43ffbcc5ca9bafe79","quote":"IN van de werkdag in CIaO wordt ook geregistreerd in CAW."},{"id":"e19","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-fbd557c43ffbcc5ca9bafe79","quote":"Registraties in CAW worden echter niet opgenomen in CIaO."},{"id":"e20","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-3cb396e4c9a16a44854e23f2","quote":"registraties die via CIaO worden opgeslagen ook in CheckinatWork terechtkomen."},{"id":"e21","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden."},{"id":"e22","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e24","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren."},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;"},{"id":"e26","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e27","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e28","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e29","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e30","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e31","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e32","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e33","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is"},{"id":"e34","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"1 niet van toepassing."},{"id":"e35","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."}],"actor":{"text":"In law: each contractor and each subcontractor, for every person who enters the temporary or mobile construction site on its behalf (Welfare Act, art. 31quinquies, third paragraph, as inserted by the Act of 8 December 2013, art. 10), and each person presenting at the site, for his own presence (art. 31sexies, § 1, as inserted by art. 11). RSZ guidance (INSTRUCTION, not law): responsibility lies both with the person who sends someone to work and with the person who does the work.","evidenceIds":["e21","e24","e2"]},"action":{"text":"In law: make sure that the person is registered before entering the site (art. 31quinquies, third paragraph, as inserted) and register one's presence on the site immediately and daily (art. 31sexies, § 1, as inserted). RSZ guidance on Checkinatwork (INSTRUCTION, not law): everyone performing construction work (cleaning excluded) at a workplace must be registered; the parties agree among themselves who registers and both may check that the registration was made (who-registers page and citizen page); employers and contractors register their own employees, their subcontractors and their self-employed subcontractors, and employees or self-employed subcontractors may also register themselves (portal page; RSZ's DmfA instructions 2026/4 say the same for employers and contractors). The guidance describes how RSZ expects the work to be shared; it does not allocate legal liability.","evidenceIds":["e21","e24","e1","e3","e14","e4","e5","e11","e12"]},"conditions":[{"text":"Temporary or mobile construction site where works are carried out of a total amount excluding VAT equal to or above 500,000 euro (Welfare Act, art. 31bis, § 2, amount set by the royal decree of 15 February 2016, art. 1, in force 1 March 2016). RSZ's portal page and DmfA instructions 2026/4 (guidance) refer only to a 'specific threshold' without stating it.","evidenceIds":["e30","e31","e8","e13"]},{"text":"RSZ portal page (guidance, not law): sites under compulsory Checkinatwork registration must be notified in the declaration of works.","evidenceIds":["e9"]},{"text":"RSZ FAQ on Check In and Out at Work, last updated 15 October 2025 (INSTRUCTION, not law, written for the period before the 2027 rules): Checkinatwork (CAW) consists of one registration per working day and per declaration of works for works under art. 30bis other than cleaning; the first IN of the day in Check In and Out at Work is also recorded in CAW, but CAW registrations are not copied into CIaO; on a mixed site an employer may organise only CIaO for workers who do both kinds of work.","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"exceptions":[{"text":"In law: if the registration is made elsewhere than on the site, art. 31sexies, § 1 (register immediately and daily on the site) does not apply; in that case the persons in § 2, first to third paragraphs (the employer for its employees; the construction management in charge of execution, the contractor or the subcontractor who uses a self-employed person, for that person; the persons the King designates for others) take the measures needed so that the registration actually takes place and offers the same guarantees as registration on the site (art. 31sexies, § 3, as inserted by the Act of 8 December 2013, art. 11). Section 3 does not disapply art. 31quinquies, third paragraph: the person must still be registered before entering the site.","evidenceIds":["e33","e34","e35","e21"]},{"text":"RSZ guidance (not law): cleaning work is excluded from Checkinatwork registration; its 2025 FAQ says only cleaning on behalf of third parties falls under Check In and Out at Work. The statutory basis of this exclusion was not read for this record.","evidenceIds":["e1","e16"]}],"timing":[{"text":"In law: registration before entering the site (art. 31quinquies, third paragraph, as inserted) and immediately and daily (art. 31sexies, § 1, as inserted). RSZ portal page and DmfA instructions 2026/4 (guidance): registration must be made daily, before the person who carries out the works starts work.","evidenceIds":["e21","e24","e6","e7","e12"]},{"text":"End of this regime in law: the Programme Act of 30 May 2026 replaces the third paragraph of art. 31quinquies (each contractor and subcontractor takes the measures needed so that each person can register before entering or leaving the site) and repeals the words 'en dagelijks' in art. 31sexies, § 1; title 6, chapter 1 of that Act enters into force on 1 January 2027 under the royal decree of 16 September 2026, art. 8, within the Act's limit of at the latest 1 January 2027. RSZ guidance (not law): the IN and OUT registration obligation takes effect only on 1 April 2027.","evidenceIds":["e23","e25","e26","e27","e28","e29","e32","e10"]}],"limitations":["Statutory duties are quoted from the Act of 8 December 2013 that inserted arts. 31quinquies and 31sexies (presence-registration-act-2013-12-08); the archived consolidation of the Welfare Act (welfare-act-1996) already shows the 2027 wording of both articles and is not the source for this period. The full statutory records are lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c (arts. 31quater and 31quinquies until 2026) and lk-6c92090c-6c28-48df-b379-c858c73b7630 (art. 31sexies until 2026, including the off-site registration of § 3). The rules from 1 January 2027 are in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe (art. 126), lk-47f4364c-db3f-4846-b262-8988321a843c (art. 127), lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc (art. 125), lk-57eb9e5f-8aba-4471-a767-051a1448963e (art. 124), lk-d952d541-6347-4755-81a0-72dac444becd (art. 128) and lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8 (Social Penal Code art. 132/1); RSZ's IN and OUT guidance is in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and the date conflict in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","The RSZ pages (rsz-checkinatwork-who-registers, rsz-checkinatwork-portal, rsz-checkinatwork-citizen-page), the DmfA instructions 2026/4 (rsz-dmfa-check-in-at-work) and the 2025 FAQ (rsz-checkinatwork-faq-2025-10-15) are INSTRUCTION, not law, archived without a recorded effective date. The agreement on who registers is RSZ's practical arrangement; how liability is divided if no one registers is not settled by a text read here. The meat-sector registration that the who-registers page also mentions has another legal basis and is outside this record.","LR5 improvement 2026-12-10: created as a successor of lk-6f1e8371-5963-4952-b2ac-4af78d8e8180, which mixed this regime with the IN and OUT rules from 2027. The statutory actors, the 500,000 euro threshold of art. 31bis, § 2 (now read) and the end date are added from the archived texts. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the end of this regime defaults to 31 December 2026 (1 January 2027 exclusive, royal decree of 16 September 2026, art. 8); RSZ guidance keeps Checkinatwork until 31 March 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc). The company's administrator sets the date it applies, recorded as its own unvalidated value.","LR5 improvement 2026-12-10: added the exception of art. 31sexies, § 3, as inserted by the Act of 8 December 2013, art. 11 (registration made elsewhere than on the site: § 1 does not apply; the persons in § 2 take the measures so that it actually takes place with the same guarantees), quoted from the archived Act, and reflected it in the title. The archived extraction renders the section sign as an unreadable character, so the quotations e33 to e35 stop before or start after it.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or timing."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6f1e8371-5963-4952-b2ac-4af78d8e8180","evidenceIds":["e1","e3"],"note":"Atomic successor for the Checkinatwork regime until 31 December 2026 (legal default), with the statutory duties added; the original also carried the 2027 IN and OUT guidance and preparatory texts."},{"type":"DEPENDS_ON","target":"lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c","evidenceIds":["e21"],"note":"The contractor's and subcontractor's duty to ensure registration before entry is art. 31quinquies, third paragraph, as inserted, recorded in full there."},{"type":"DEPENDS_ON","target":"lk-6c92090c-6c28-48df-b379-c858c73b7630","evidenceIds":["e24"],"note":"Each person's duty to register immediately and daily is art. 31sexies, § 1, as inserted, recorded in full there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e22"],"note":"Act of 8 December 2013, art. 16, 2°: arts. 6 to 14, which insert arts. 31bis to 31sexies, in force on 1 April 2014. The 500,000 euro amount applies from 1 March 2016 (royal decree of 15 February 2016); the earlier amount is not recorded here."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e23","e25","e26","e27","e28","e29","e32","e10"],"note":"Exclusive. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"verifiedOn":"2026-12-10"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, � 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. � 1. Elke persoon bedoeld in artikel 31bis, � 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
� 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
� 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is � 1 niet van toepassing.
In dat geval treffen de in � 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comit� van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1� elke persoon bedoeld in artikel 31bis, � 1,eerste lid : voor zijn eigen prestaties;
2� de opdrachtgever : voor zijn bouwplaats;
3� het openbaar bestuur : bij een overheidsopdracht;
4� de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5� de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6� de co�rdinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1� de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2� de artikelen 6 tot 14 treden in werking op 1 april 2014;
3� de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet ge�voceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1� in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2� het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1� in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2� paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3� paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4� paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comit� van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit� bedoeld in artikel 41 van voormelde wet".
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13�, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13�, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die v��r die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 124. In artikel 31ter, � 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5� wordt vervangen als volgt:
"5� wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6� wordt vervangen als volgt:
"6� het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7�, luidende:
"7� het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5� en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 31bis.[1 � 1. Deze afdeling is van toepassing op :
1� de werkgevers bedoeld in artikel 2, � 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2� de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1, tweede lid, die opdrachten uitvoeren voor de in 1� bedoelde werkgevers;
3� de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4� de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, � 1, 8� ;
5� de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, � 1, 9� ;
6� de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, � 1, 10� ;
7� de co�rdinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, � 1, 12� ;
8� de co�rdinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, � 1, 13�.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
� 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, � 1, 1�, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 31ter.[1 � 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, � 1, eerste lid, geregistreerd :
1� door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2� door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1� en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1�, omvat :
1� een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
� 2. Het registratiesysteem bedoeld in � 1, eerste lid, 1�, en de registratiewijze, bedoeld in � 1, eerste lid, 2�, geeft de volgende gegevens weer :
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3� de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6� [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7� het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 7. In hoofdstuk V, afdeling 4, van dezelfde wet, ingevoegd bij artikel 6, wordt een artikel 31bis ingevoegd, luidende :
" Art. 31bis. � 1. Deze afdeling is van toepassing op :
1� de werkgevers bedoeld in artikel 2, � 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2� de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1, tweede lid, die opdrachten uitvoeren voor de in 1� bedoelde werkgevers;
3� de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4� de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, � 1, 8� ;
5� de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, � 1, 9� ;
6� de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, � 1, 10� ;
7� de co�rdinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, � 1, 12� ;
8� de co�rdinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, � 1, 13�.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
� 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, � 1, 1�, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.".
```

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 8. In dezelfde afdeling 4, wordt een artikel 31ter ingevoegd, luidende :
"Art. 31ter. � 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, � 1, eerste lid, geregistreerd :
1� door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2� door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1� en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1�, omvat :
1� een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
� 2. Het registratiesysteem bedoeld in � 1, eerste lid, 1�, en de registratiewijze, bedoeld in � 1, eerste lid, 2�, geeft de volgende gegevens weer :
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3� de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;
6� het tijdstip van de registratie.
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de verantwoordelijke voor de verwerking van de gegevens als bedoeld in artikel 1, � 4, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
� 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1� de eigenschappen van het systeem;
2� de nadere regels betreffende het bijhouden van het systeem;
3� de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4� de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5� de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6� welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 9. In dezelfde afdeling 4, wordt een artikel 31quater ingevoegd, luidende :
"Art. 31quater. � 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, � 1, eerste lid, 2�, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, � 1, eerste lid, 2�, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, � 1, eerste lid, 2�, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, � 1, eerste lid, 2�, toe te passen.
� 2. Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.
Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de maatregelen bedoeld in deze paragraaf nader bepalen."
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 125. In artikel 31quater, � 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1� het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2� het tweede lid wordt opgeheven.
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
� 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1� de eigenschappen van het systeem;
2� de nadere regels betreffende het bijhouden van het systeem;
3� de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4� de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5� de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6� welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### rsz-checkinatwork-who-registers p-3d5c05af5c549bde1596fa06 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-who-registers p-7d35d2d317a24334578231c6 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Voor wie is Checkinatwork bedoeld?
Iedereen die bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of bepaalde werkzaamheden in de vleessector uitvoert op een werkplek, moet worden geregistreerd.
De verantwoordelijkheid voor de registratie ligt zowel bij de persoon die iemand uitstuurt om te werken, als bij de persoon die het werk doet. Zij moeten onderling afspreken wie de registratie doet, en beide partijen kunnen controleren of de registratie gebeurd is.
```

### rsz-checkinatwork-who-registers p-68bd240c1f461ae91e1475dc (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Inhoud
Werkgevers
Werknemers
Zelfstandigen
Interimwerknemers
Buitenlandse werknemers en zelfstandigen
Aanwezigheidsregistraties voor schoonmaak- en onderhoudsactiviteiten
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Checkinatwork
```

### rsz-dmfa-check-in-at-work p-8230046f85589b2e80adcbae (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-dmfa-check-in-at-work p-1525ce967fc7662bf0065994 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Administratieve instructies RSZ - 2026/4
De verplichtingen
```

### rsz-dmfa-check-in-at-work p-04e791e223909a40d165830a (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-dmfa-check-in-at-work p-6ef7f2c3988df4afdd6dae3d (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### rsz-checkinatwork-citizen-page p-52ae50679d4e47da7d307aef (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-citizen-page p-3d6d348d25f25dec12645d00 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-citizen-page p-29d41f2b2f3dd64539e86322 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Wanneer moet je je aanwezigheid registreren in Checkinatwork?
Je moet je registreren, of laten registreren, in Checkinatwork voordat je aan het werk gaat. Elke werkdag moet je je aanwezigheid registreren, ofwel de dag zelf, ofwel op voorhand.
```

### rsz-checkinatwork-faq-2025-10-15 p-704ad14f90013fc9041292c9 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-faq-2025-10-15 p-4df8753d33f184739255ac32 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-faq-2025-10-15 p-3cb396e4c9a16a44854e23f2 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
uitvoeren). Let op, CheckinatWork (ook wel bekend als CAW) is mogelijks wel van
toepassing.
➔ Werknemers die afwisselend bouw- en schoonmaakactiviteiten uitvoeren moeten enkel de
schoonmaakactiviteiten registreren via CIaO. Als CheckinatWork ook van toepassing is op de
werkplek dan kan de aannemer ervoor kiezen om enkel CIaO te organiseren omdat de
registraties die via CIaO worden opgeslagen ook in CheckinatWork terechtkomen. Op die
manier moet de aannemer slechts een registratiesysteem voorzien voor zijn werknemers die
beide activiteiten uitvoeren.
7 Wat is het verschil tussen Check IN and OUT at work (CIaO) en Checkinatwork (CAW)?
Check IN and OUT at work en Checkinatwork zijn beiden onlindediensten voor het registreren van
aanwezigheden op de werkplek. De twee diensten zijn echter niet te verwarren met elkaar:
a. Check IN and OUT at work (CIaO):
➔ CIaO is een systeem voor het registreren van de begin- en eindtijden van prestaties
en rustpauzes van mensen die in opdracht van derden onderhouds- of
2
schoonmaakactiviteiten uitvoeren voor werken in onroerende staat. CIaO viseert
dus ENKEL onderhouds- of schoonmaakactiviteiten.
➔ Er zijn twee soorten aanwezigheidsregistraties in CIaO: een IN bij de aanvang van
de werken en een OUT aan het einde van de werken. Het begin en het einde van
de rustpauze wordt ook geregistreerd, door een OUT aan het begin van de pauze
```

### rsz-checkinatwork-faq-2025-10-15 p-fbd557c43ffbcc5ca9bafe79 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
en een IN aan het einde van de pauze.
b. CheckinatWork (CAW):
➔ CAW is een systeem voor het registreren van aanwezigheden van werknemers op
78een werkplaats waar werken in onroerende staat plaatsvinden. Het gaat over
werken die vallen onder de artikel 30bis wetgeving, met uitzondering van
onderhouds- of schoonmaakactiviteiten.
➔ CAW bestaat enkel uit één aanwezigheidsregistratie per werkdag en per aangifte
van werken.
8 Bestaat er een link tussen Check IN and OUT at work en CheckinatWork?
Ja, er bestaat een link tussen Check IN and OUT at work (CIaO) en Checkinatwork (CAW). De eerste
IN van de werkdag in CIaO wordt ook geregistreerd in CAW. Zo weet de aannemer wie er precies
aanwezig is op de werkplek wanneer hij CAW consulteert.
Registraties in CAW worden echter niet opgenomen in CIaO.
9 Ik doe onderhouds- en schoonmaakactiviteiten. Moet ik me nog registreren met CheckinatWork?
Nee, mensen die onderhouds- of schoonmaakactiviteiten uitvoeren die op een Aangifte van Werken
staan gemeld zijn verplicht om zich te registreren via CIaO. Zij moeten echter niet registreren met
CheckinatWork (CAW). CIaO is enkel van toepassing op onderhoud- of schoonmaakactiviteiten.
CAW is van toepassing op alle andere werken in onroerende staat. Wil je meer weten over de
CheckinatWork registraties, klik dan hier.
10 Ik voer werken in onroerende staat uit die onder de 30bis wetgeving vallen. Is CIAO van toepassing?
```

### rsz-checkinatwork-faq-2025-10-15 p-46534e39e9fd84e2639f95b4 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
JA als
• er onderhouds- of schoonmaakactiviteiten plaatsvinden
EN
• het hoofdcontract waaronder de werken vallen de drempelwaarden voor werken
in onroerende staat overschrijdt. Er is dus een Aangifte van Werken nodig.
NEE als
• de werken in onroerende staat geen onderhouds- of schoonmaakactiviteiten
betreffen
OF als
• het hoofdcontract waaronder de werken vallen de drempelwaarden voor werken
in onroerende NIET overschrijdt. Er is geen Aangifte van Werken nodig.
11 Wie moet de aanwezigheid van werknemers melden?
De werknemer zelf is verantwoordelijk voor het registreren van de aanwezigheid op de werkplaats,
op het moment van de activiteit. De registratie moet worden uitgevoerd door de werknemer, met
behulp van de door de werkgever verstrekte middelen zoals een QR-code of een andere methode.
12 Moeten teamleiders en opleiders zich ook registreren?
Ja, iedereen die schoonmaakactiviteiten uitvoert in een onroerende staat, moet zich registreren bij
CIaO, ongeacht hun functie. Dit geldt ook voor bedienden, teamleiders, en opleiders van
schoonmaaktechnieken. Het geven van opleidingen wordt gezien als een schoonmaakactiviteit,
3
```

### rsz-checkinatwork-faq-2025-10-15 p-22208fd269158bae3587fb95 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
van Werken gelijk of hoger is dan €500 000. Voor meer info over CheckinatWork, klik hier.
➔ Onderaannemers en hun werknemers die onderhouds- of schoonmaakactiviteiten uitvoeren
moeten deze activiteiten en hun pauzes registreren via CIaO.
➔ Zelfstandigen en hun helpers die schoonmaakactiviteiten uitvoeren in onderaanneming
moeten deze activiteiten registreren via CIaO.
Situatie 2: Een aannemer heeft een contract met daarin enkel onderhouds- of
schoonmaakactiviteiten. Er bestaat een Aangifte van Werken waarop het contract is gemeld.
➔ De aannemer en zijn werknemers die schoonmaakactiviteiten in onroerende staat uitvoeren
moeten deze activiteiten en hun pauzes registreren via CIaO.
➔ Onderaannemers en hun werknemers die onderhouds- of schoonmaakactiviteiten uitvoeren
moeten deze activiteiten en hun pauzes registreren via CIaO.
➔ Zelfstandigen en hun helpers die schoonmaakactiviteiten uitvoeren in onderaanneming
moeten deze activiteiten registreren via CIaO.
Situatie 3: Een aannemer heeft een contract met zowel bouw- als schoonmaakactiviteiten in
onroerende staat. Er bestaat een Aangifte van Werken waarop het contract van de aannemer is
gemeld. De aannemer voert zelf ZOWEL bouwactiviteiten als schoonmaakactiviteiten uit.
➔ Werknemers die schoonmaak- en onderhoudswerkzaamheden uitvoeren, moeten het
begin, het einde en de pauzes van hun werkzaamheden registreren in CIaO.
➔ CIAO is NIET van toepassing op werknemers die GEEN onderhouds- of
schoonmaakactiviteiten verrichten (bv. werknemers die ENKEL bouwwerkzaamheden
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

