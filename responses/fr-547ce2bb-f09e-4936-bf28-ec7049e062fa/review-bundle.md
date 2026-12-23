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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at 2f684b24de0951046b3a2df305a735d1e9e28ff9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 2f684b24de0951046b3a2df305a735d1e9e28ff9"
 }
]
```

## lk-306decd4-8f1a-4c7a-ab60-de96a42862e9

- inputSha256: `546b3e2bcc82469284a6b743d48f600d3dbf94a8d39a9792167c8b22d40e1e0a`
- dependencyDigests: `{"lk-5976040d-b174-4945-9125-c4cc4f8054ba": "ee52c145326391656ca6b6ef30bf7627f0e92cf84bc79d18195f9b4371e7f4d9"}`
- passages: temporary-work-act-1987-recopy-2026-12/p-74deed30c992bece48b4a3a3 (context), temporary-work-act-1987-recopy-2026-12/p-dc5cfe930ce3c27fa8ff9673 (cited), temporary-work-act-1987-recopy-2026-12/p-1c162a9192154bf61bd1d1b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306decd4-8f1a-4c7a-ab60-de96a42862e9","kind":"obligation","title":"Temporary Work Act art. 32 § 2: the conditions and duration of a making-available under art. 32 § 1 must be set, before it starts, in a writing signed by the employer, the user and the worker; the worker's written consent is not needed where tacit consent is customary in the sector","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-dc5cfe930ce3c27fa8ff9673","quote":"De voorwaarden en de duur van de periode van het in"},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-dc5cfe930ce3c27fa8ff9673","quote":"moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de gebruiker en de werknemer."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-dc5cfe930ce3c27fa8ff9673","quote":"Dit geschrift moet worden opgesteld vóór het begin van het ter beschikking stellen."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-dc5cfe930ce3c27fa8ff9673","quote":"Het geschreven akkoord van de werknemer is evenwel niet vereist wanneer de stilzwijgende toestemming een gewoonte is in de bedrijfstak"}],"actor":{"text":"The employer, the user and the worker in a making-available under art. 32 § 1 (with authorisation or in the exempted cases).","evidenceIds":["e1","e2"]},"action":{"text":"Set the conditions and the duration of the making-available in a writing signed by the employer, the user and the worker.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The worker's written agreement is not required where tacit consent is customary in the branch of activity in which the worker is employed.","evidenceIds":["e4"]}],"timing":[{"text":"The writing must be drawn up before the making-available begins.","evidenceIds":["e3"]}],"limitations":["Research package rq-005719b7e473404a6e94f2dfaf32a7f4 (p-598b965f8dfca25343727884).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated. Legislation.","The consequence of a missing writing and any criminal sanction for it were not researched and remain unknown. For Flie, lending crew to another company should keep the signed writing with the assignment; no feature is derived.","LR5 improvement 2026-12-16: split from lk-380fd0bf-7b24-4aa1-a9a0-a3197031a05d after a blind Opus review (run-lr5-opus-w13-fe9d-b) found it compound; this record holds the tripartite writing of art. 32 § 2.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from temporary-work-act-1987 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-380fd0bf-7b24-4aa1-a9a0-a3197031a05d","evidenceIds":["e2","e3"],"note":"Atomic successor holding art. 32 § 2."},{"type":"DEPENDS_ON","target":"lk-5976040d-b174-4945-9125-c4cc4f8054ba","evidenceIds":["e1"],"note":"The writing concerns 'het in § 1 bedoelde ter beschikking stellen', the making-available permitted by art. 32 § 1 (with authorisation or in the exempted cases)."}]}
```

## lk-47f4364c-db3f-4846-b262-8988321a843c

- inputSha256: `9c861f9aa6b17ed9d7bae0e02f98f476521bd4d6d4291dbb5e6b90c7b2629bac`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47f4364c-db3f-4846-b262-8988321a843c","kind":"obligation","title":"Registration on construction sites at each arrival and departure, with own means when the social security online application is used (Programme Act 2026, art. 127)","actor":{"text":"Each person listed in art. 31bis § 1, first paragraph, of the Welfare Act of 4 August 1996 who presents himself on a temporary or mobile construction site: employers and assimilated persons acting as contractor or subcontractor, their workers and assimilated persons, self-employed persons acting as contractor or subcontractor, the project supervision in charge of the design, of the execution and of the control of the execution, and the safety and health coordinators for the design and the execution stage.","evidenceIds":["e2","e7","e9","e10","e11","e12"]},"action":{"text":"Registers his presence on the site immediately, at each arrival and departure. Art. 127 amends art. 31sexies: in § 1 only the words 'en dagelijks' (and daily) are deleted, so 'onmiddellijk' (immediately) and 'op de bouwplaats' (on the site) stay, and § 1 is completed with 'bij elke aankomst en vertrek' (at each arrival and departure). Art. 127, 4° also repeals § 3 of art. 31sexies, which disapplied § 1 where registration took place elsewhere than on the site; that exception ends.","evidenceIds":["e1","e7","e8","e15","e14"]},"conditions":[{"text":"Scope of the section: it applies to temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (Welfare Act art. 31bis § 2).","evidenceIds":["e13"]},{"text":"Where the registration means used on the site is the social security online application, each person presenting himself on the site must, by derogation from the preceding paragraphs of § 2, have a registration means himself.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 127 applies from 1 January 2027: the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act into force on that date, within the Act's limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e4","e5","e3","e6"]}],"quantities":[{"text":"EUR 500,000 excluding VAT, boundary included ('gelijk is aan of hoger is dan').","evidenceIds":["e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows the amending wording only, not the consolidated Welfare Act of 4 August 1996 or Social Penal Code; read the consolidated articles before relying on the resulting text.","Art. 129 (and art. 131 for the Social Penal Code) leaves commencement to a date set by the King and at the latest 1 January 2027. Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified.","Who must register and the site threshold are set by art. 31bis of the Welfare Act, quoted here from the archived consolidation, not by the Programme Act. Cross-check 2026-12-08: welfare-act-1996 art. 31bis (passage p-d03fc06e3dd6188a0260f476, Justel text updated to 1 June 2026) lists the eight categories of persons and the EUR 500,000 excluding VAT threshold (threshold-royal-decree-2016-02-15, in force 1 March 2016). Current force not certified.","Whether a registration made through an employer's own automated means satisfies the 'own means' wording, and how RSZ treats registrations during any transition, are not answered by this source.","Note: the archived consolidated welfare-act-1996 art. 31sexies § 1 (passage p-8e9bd7ac6be1801242e271d9) shows the deletion of 'en dagelijks' and the new own-means paragraph but not the words 'bij elke aankomst en vertrek' added by art. 127, 2°. Read the official consolidation before relying on the resulting wording.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act art. 127; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: the Justel copy checkinatwork-amendment-royal-decree-2026-09-16 (art. 2, passage p-c603c4996ac6e7824e269587; art. 4, passage p-f546d0b63c25d6d5a5e07ee9; art. 8, passage p-58a882a36626cf89fd8e3060; Justel gives entry into force on 1 January 2027) has the same wording as the Gazette copy royal-decree-2026-09-16 (passages p-6300bf80eed500424e7432b0 to p-234af3c95525b1b18e73b4d0). From 1 January 2027 it deletes anticipatory registration from royal-decree-2014-02-11 art. 4, repeals art. 10 (advance registration for up to 31 calendar days, cancellable until the end of the day), the last sentence of art. 7, 4° (days of actual presence for an advance registration) and art. 11, 5°, limits art. 9 to immediate registration, and replaces art. 8, 6° by one registration time: the moment the sent data are recorded in the database, timestamped by the RSZ on receipt. The archived royal-decree-2014-02-11 lists this decree among its amendments (passage p-5c8b0733cd9f1733d8c4d5b7, articles 1, 4 and 7 to 11) but its text, updated to 19 December 2022, still shows the pre-2027 wording (e.g. art. 10, passage p-0b0c73c734c4188d398d4119). Current force not certified.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) lists two ways to register: by smartphone, through the employer's own app, through a QR code or web link from the employer leading to the 'Check in and out at work' online service, or directly in that service (sign-in with itsme or the MyGov app, for non-Belgians eIDAS or e-mail TOTP, with geolocation switched on); or automatically with a badge or another means chosen by the employer. hrpbw-advice-281-check-out-construction (passage p-d84646e9001b33a9e79f8fb3; opinion, not law) notes that, without advance registration, foreign workers may be unable to register when no registration device is on site because the mobile app was then technically not usable for them, and asks for formally fixed solutions. Whether each listed means meets the legal 'own means' and equivalent-method rules is not settled by these texts.","Cross-check 2026-12-08 (round I; advisory opinion, not law): nar-advice-2465-attendance-registration (passage p-8945046442ec80d69e8d90cc) reports the minister's representative explaining that IN and OUT registration must be in real time and that the measure is a presence-registration system, 'in no case' a working-time registration system. This supports keeping official attendance separate from Flie's internal time records; it is not law.","Cross-check 2026-12-08 (round J; parliamentary procedure page, not law): chamber-dossier-56k1378-programme-act-2026 (passage p-906b1be9578167fef9fab092) records bill 56K1378 (Constitution art. 74, unicameral procedure) filed on 23 February 2026, adopted by the Chamber on 28 May 2026 (adopted text, document 042 of 28 May 2026, passage p-19a2df14c5e5976405af3aaf), an Act dated 30 May 2026 and a Belgian Official Gazette date of 1 June 2026 (no. 119). This matches the Justel header of programme-act-2026 (passage p-5769e094b53bee7945bbdfe1: published 1 June 2026, number 2026003986, page 29687). The social affairs committee handled bill arts. 52 to 84 and 97 to 137 (passages p-9aa7146a99408c269974a09f and p-385192dfefd72be062971740: report 56K1378025 of 20 March 2026 and supplementary report 56K1378039 of 27 May 2026), but the page does not say which bill articles became Programme Act arts. 124 to 131, shows no sanction date, and none of the bill, reports or adopted texts is archived. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d; the page carries news items dated 30 July and 23 October 2026) and rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) say that IN and OUT registration for works in immovable property (except cleaning activities) and deliveries of ready-mix concrete applies from 1 April 2027 at places with works of at least EUR 500,000 excluding VAT, citing the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131; the employer page adds that an IN is registered on arrival and an OUT on leaving, that rest breaks need not be registered, and (passage p-0641e6d451465f0caf204963) that registration cannot be made in advance. rsz-catena-chain-declaration-faq (passage p-1955a1c739da6f80118266e8) also says the 'Catena' chain declaration and 'Check in and out at work' services are used for these works from 1 April 2027. Contradiction: the employer page still gives 1 April 2027 in a version that also carries a news item of 23 October 2026, after royal-decree-2026-09-16 was published (Belgian Official Gazette of 25 September 2026), and does not cite that decree, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Ready-mix concrete is not named in welfare-act-1996, programme-act-2026 or vat-royal-decree-1-art-20 (search for 'stortklaar beton' and 'beton'); welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476) defines the site by reference to the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969. Current force not certified.","Cross-check 2026-12-09 (bill and committee report, not law; chamber-doc-56-1378-001-programme-act-bill passages p-a8a14273babcb505c25b2b92 to p-2581362294fd5a9cb9698cb4, chamber-doc-56-1378-024-report-social-affairs-arts-116-129 passage p-c12e24d6e0c8322a89a29c04): this answers in part the round J statement that the bill and reports are not archived. Programme Act arts. 124 to 131 were bill arts. 116 to 123 (arts. 120 to 127 in the committee text, document 028, according to council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-47238a5ef17df6a6de24514b). The Dutch bill wording equals the adopted wording and the committee adopted the articles in first reading without amendment. Documents 028, 037 and 042 are not archived, so the renumbering rests on the identical wording and that footnote.","Cross-check 2026-12-09 (Council of State advice and Justel annotation, not law; council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-4507aefd9b2661495eef0229, programme-act-2026-05-30-justel passage p-be6a3e9112b235e881d88834): the draft decree left its own commencement to the King 'at the latest 1 January 2027'; the Council advised that the decree should itself bring title 6, chapter 1 into force if that was intended, which royal-decree-2026-09-16 art. 8 does, and Justel lists that decree as bringing arts. 124 to 131 into force. This confirms the 1 January 2027 chain only: rsz-checkinatwork-citizen-page (passage p-52ae50679d4e47da7d307aef) repeats 1 April 2027, no archived legal text sets that date, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-09 (bill memorandum, not law; chamber-doc-56-1378-001-programme-act-bill passages p-cc1ac5656cb7c8a297212a25 and p-976cc57040869f2d6e6edf55): the memorandum says the repealed § 3 of art. 31sexies is the possibility to register from a place other than the site, which answers the exception line as to intent. On 'own means' it says the worker registers himself with means supplied by the employer 'such as a QR code or another method', that an employer who met his duties is not answerable for a worker's forgetting, error or refusal, and that no smartphone need be supplied. Unsettled: this is intent; no archived legal text decides whether an employer's own automated system satisfies the last paragraph of § 2.","Cross-check 2026-12-10 (Chamber documents, not law): documents 028, 037 and 042 are now saved. The committees' text of 24 March 2026 numbers these articles 120 to 127, e.g. 'Art. 120 (vroeger art. 116)' and 'Art. 127 (vroeger art. 123)' (chamber-doc-56-1378-028-programme-act passages p-ba78e2352a76c81c55d616b5, p-cb44ecb4c44de587c634eb50). The articles adopted by the plenary on 13 May 2026 number them 124 to 131, with art. 127 amending art. 31sexies and art. 131 'uiterlijk op 1 januari 2027' (chamber-doc-56-1378-037-programme-act passages p-914fac6da5567091655ebe45, p-bd0c073cea51febdf0b6e8d7, p-f887ed027998d82e15101e1b). The text adopted by the plenary on 28 May 2026 is declared the same as document 037 (chamber-doc-56-1378-042-programme-act passages p-e091353a0742cc48be5c0d4f, p-40b6675f27f00833f4424f83). This completes the chain from bill to Act that the line above based on the wording and a footnote; it changes no rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"1° in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;\n2° paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e4","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e5","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e6","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"zijn aanwezigheid op de bouwplaats te registreren"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro"},{"id":"e14","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5","e3","e6"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Programme Act or royal decree; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a1937daa-f687-42d0-a662-ea1e46788ed1

- inputSha256: `1019006565580e4832b153dc0e0b2bcf020e956b7bfa4298e52cd870177bc0ac`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-dc5cfe930ce3c27fa8ff9673 (context), temporary-work-act-1987-recopy-2026-12/p-1c162a9192154bf61bd1d1b8 (cited), temporary-work-act-1987-recopy-2026-12/p-edbe74ae499af1dc83cf9441 (cited), temporary-work-act-1987-recopy-2026-12/p-4a31b288a09e92b258220061 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a1937daa-f687-42d0-a662-ea1e46788ed1","kind":"exception","title":"Temporary Work Act art. 32bis: workers hired in a regionally recognised employment trajectory may be made available to a user for a limited time with 24 hours' notice, an approved writing and joint liability","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door het gewest"},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de door de Koning aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"goedgekeurd door de gewestelijke bemiddelingsdienst en ondertekend door de werkgever, de gebruiker en de werknemer nog voor het begin van de terbeschikkingstelling."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen."},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-edbe74ae499af1dc83cf9441","quote":"worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-edbe74ae499af1dc83cf9441","quote":"(4)<DDG 2023-11-13/19, art. 10, 034; Inwerkingtreding : 01-01-2024>"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"is de gebruiker verantwoordelijk voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid, die gelden op de plaats van het werk zoals bedoeld bij artikel 19."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt."},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006>"},{"id":"e13","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien."},{"id":"e14","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"De werknemers kunnen evenwel de overeenkomst beëindigen zonder opzegging, noch vergoeding."},{"id":"e15","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten."},{"id":"e16","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"}],"actor":{"text":"An employer that hired non-working job seekers or social-integration-income recipients in a regionally recognised employment trajectory, and the user.","evidenceIds":["e1","e2"]},"action":{"text":"May make those workers available to a user for a limited time; the user notifies the designated official and the union delegation at least 24 hours before, and conditions, duration and the task are set in a writing approved by the regional employment service and signed by all three before the start.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"The user may not use them to replace its own workers; during the period it is responsible for applying the labour regulation and protection rules that apply at the place of work, as meant in art. 19, and it is jointly liable for the contributions, wages, allowances and benefits arising from the worker's contract with the employer.","evidenceIds":["e4","e9","e6"]},{"text":"The employment contract between the employer and the worker must be in writing before its performance starts and must state that it is concluded with a view to making the worker available to users.","evidenceIds":["e10"]},{"text":"Wages, allowances and benefits may in no case be lower than those of workers in the same functions in the user's undertaking.","evidenceIds":["e11"]},{"text":"Competence: the conditions under which agency work can be used within employment trajectories are a regional matter of employment policy (Special Act of 8 August 1980, art. 6 § 1, IX, 13°, inserted with effect from 1 July 2014). The item speaks of agency work ('uitzendarbeid'); art. 32bis itself concerns making workers available.","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"If used in breach of the article, the user and the workers are deemed bound by an open-ended contract from the start of work; the workers may end that contract without notice or indemnity until the date the making-available would normally have ended, and the user and the person who made the workers available are jointly liable for the contributions, wages, allowances and benefits under it.","evidenceIds":["e7","e14","e13"]}],"timing":[{"text":"Art. 32bis was inserted by the Act of 23 December 2005 with effect from 1 August 2006.","evidenceIds":["e12"]},{"text":"The German-speaking Community version was last amended with effect from 1 January 2024.","evidenceIds":["e8"]}],"limitations":["Research package rq-005719b7e473404a6e94f2dfaf32a7f4 (p-85756fcbde62f72ba8d52384, p-c5322080fa5d3738ea359a1d).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation.","9 December 2026, archived texts: the Special Act of 8 August 1980 is archived (source special-act-institutional-reform-1980-08-08) and its art. 6 § 1, IX, 13° is recorded. Whether that item, worded for agency work, is the basis on which art. 32bis became regional is a reading the text does not settle; the archived Act does hold a German-speaking Community version of art. 32bis and Walloon and Brussels versions of art. 35/1 (supervision). The Special Act as read holds no rule in art. 6 § 1, IX on which region is competent for a given undertaking or person (place of residence, establishment or work). Which regional version applies to a given establishment unit was therefore not determined. Low relevance for a typical construction employer.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from temporary-work-act-1987 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from special-act-institutional-reform-1980-08-08 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3

- inputSha256: `49e89629c3115107fe77d4f25547aa325214b823dcb90b4a459e44bf8f966706`
- dependencyDigests: `{"lk-47f4364c-db3f-4846-b262-8988321a843c": "9c861f9aa6b17ed9d7bae0e02f98f476521bd4d6d4291dbb5e6b90c7b2629bac"}`
- passages: programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (cited), chamber-doc-56-1378-001-programme-act-bill/p-fd595d3102647f417149f456 (context), nar-advice-2465-attendance-registration/p-9f023fc84b0818ad77c1bd57 (context), nar-advice-2465-attendance-registration/p-e01b3160d1def5dbaedfc178 (cited), nar-advice-2465-attendance-registration/p-58e4d2110def396fa7989b29 (context), nar-advice-2465-attendance-registration/p-63a3770dc547214198422e5d (context), nar-advice-2465-attendance-registration/p-79e9124f888cb4daa6157adf (cited), nar-advice-2465-attendance-registration/p-ee8fc2c1e72eb88af9e1a09f (cited), nar-advice-2465-attendance-registration/p-ee04b3b8141936e8c30f75e0 (cited), nar-advice-2465-attendance-registration/p-4285dc389eb540e669b39235 (cited), nar-advice-2465-attendance-registration/p-d037e9c12335499c2a8986ae (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (context), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (cited), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), chamber-doc-56-1378-001-programme-act-bill/p-57fe24a02968b59a674e9171 (context), chamber-doc-56-1378-001-programme-act-bill/p-b44acee27e44d941da2e6c1a (cited), chamber-doc-56-1378-001-programme-act-bill/p-5a2801dc268be09cbf4422a3 (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8022941ba2ffba6aede46692 (context), rsz-ciao-who/p-14bea87936127c0c5b783a42 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (cited), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), social-penal-code-2010/p-66c5e3de4728d1292c11773a (context), social-penal-code-2010/p-621a99075fc591780ef6e9cc (cited), social-penal-code-2010/p-b1d77c0e52bdc7abce03cc72 (cited), social-penal-code-2010/p-1c642a0746a68a49f06dbb14 (cited), social-penal-code-2010/p-003709fc1eb89b6a2cc393ee (context), social-penal-code-2010/p-d8fab7e6a3a2eb27b5c68cf8 (cited), social-penal-code-2010/p-7743446fb593545aa5cde4f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3","kind":"reference","title":"From 1 January 2027 (legal default; RSZ guidance: 1 April 2027): readings, none of them law, of who bears responsibility for IN and OUT registration on construction sites; the explanatory memorandum puts it on the worker once the employer has met its obligations, the minister expects the employer to see to it that the worker complies, the National Labour Council was split on a shift of liability under Social Penal Code art. 132/1, and RSZ guidance puts it on both the enterprise and the person","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"1° in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;\n2° paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e5","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e6","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e7","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e8","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"zorgen dat zijn werknemer zich kan registreren. De"},{"id":"e9","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"werknemer zelf is verantwoordelijk voor de registratie"},{"id":"e10","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"zijn verplichtingen heeft voldaan, is hij niet verantwoor-"},{"id":"e11","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"delijk voor vergetelheden, fouten, of weigering van de"},{"id":"e12","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"werknemer om zich te registreren. Het is niet voorzien"},{"id":"e13","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-e01b3160d1def5dbaedfc178","quote":"Sociaal Strafwetboek zouden moeten leiden tot een overdracht van de verantwoor-"},{"id":"e14","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-79e9124f888cb4daa6157adf","quote":"De Raad was niet in staat een eenparig standpunt in te nemen over deze kwestie."},{"id":"e15","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ee8fc2c1e72eb88af9e1a09f","quote":"delijkheid, net als bij Checkin@work, hoofdzakelijk bij de werkgever blijft liggen."},{"id":"e16","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ee04b3b8141936e8c30f75e0","quote":"liggen. Daaruit blijkt een bewuste intentie om de verantwoordelijkheid te verleggen"},{"id":"e17","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-4285dc389eb540e669b39235","quote":"de praktijk evenwel niet toegepast: de administratieve boetes worden door de sociale"},{"id":"e18","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert."},{"id":"e19","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers."},{"id":"e20","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"dat de werkgever zijn werknemers een smartphone moet"},{"id":"e21","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e22","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro"},{"id":"e23","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"Ook de sancties voor de werkgever, zijn aangestelde of"},{"id":"e24","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-5a2801dc268be09cbf4422a3","quote":"lasthebber, blijven ongewijzigd. Het niet-naleven van de"},{"id":"e25","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-5a2801dc268be09cbf4422a3","quote":"bestraft met een sanctie van niveau 3 of 4 (art. 132 van"},{"id":"e26","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter"},{"id":"e27","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank"},{"id":"e28","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank."},{"id":"e29","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e30","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"schaft en de verantwoordelijkheid van de werkgever"},{"id":"e31","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"zal er in hoofdzaak in bestaan erop toe te zien dat de"},{"id":"e32","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"werknemer correct geïnformeerd is over de procedure"},{"id":"e33","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"en dat hij de registratieverplichting naleeft."},{"id":"e34","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn."},{"id":"e35","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-4285dc389eb540e669b39235","quote":"Die wijziging volstaat niet om een"},{"id":"e36","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-4285dc389eb540e669b39235","quote":"dat een volledige herformulering van de artikelen 31bis tot 31octies van de wet van"},{"id":"e37","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"Met een sanctie van niveau 3 wordt bestraft :"},{"id":"e38","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"10° de aannemer en onderaannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de"},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"artikelen 31ter, 31quater, § 1, tweede tot vierde lid en § 2, 31quinquies en 31sexies, § 2, tweede en derde lid en §"},{"id":"e40","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"11° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31sexies, § 2,"},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"eerste en derde lid, en § 3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;"},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"Voor de inbreuken bedoeld in het eerste lid, 9°, 10° en 11°, wordt de geldboete vermenigvuldigd met het aantal"},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een"},{"id":"e44","sourceId":"social-penal-code-2010","passageId":"p-d8fab7e6a3a2eb27b5c68cf8","quote":"Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van"}],"actor":{"text":"Enacted text from the 2027 rules (Welfare Act as amended by the Programme Act of 30 May 2026). (1) Contractors and subcontractors, art. 31quinquies: each ensures that the data of art. 31ter § 2, first paragraph, that relate to its own undertaking are actually and correctly registered and immediately forwarded to the database (first paragraph, as amended by art. 126); each that uses a subcontractor takes measures so that its co-contractor actually and correctly registers all data and forwards them to the database (second paragraph); each takes the measures needed so that each person entering the site on its instructions can register before entering or leaving it (third paragraph, as replaced by art. 126). (2) Each person presenting at the site, art. 31sexies § 1 as amended by art. 127: registers at each arrival and departure. (3) Registration means, art. 31sexies § 2: the employer is responsible for giving its workers a registration means compatible with the device used on the site (first paragraph); the project supervision in charge of the execution, the contractor or the subcontractor that uses a self-employed person is responsible for giving that person one (second paragraph). Where the means used on the site is the social security online application, each person must, by derogation from the preceding paragraphs of § 2, have a registration means himself (last paragraph, added by art. 127).","evidenceIds":["e26","e27","e28","e3","e1","e21","e29","e2"]},"action":{"text":"Records how texts that are not law read the division of responsibility under those duties. Explanatory memorandum to the Programme Act bill (doc 56-1378/001, preparatory), on art. 31sexies: the employer must ensure that its worker can register; the worker is responsible for registering; an employer that has met its obligations is not responsible for the worker's forgetting, errors or refusal; the employer need not provide a smartphone. The same memorandum says that the sanctions for the employer, its agent or representative stay unchanged and that breaches of the Welfare Act duties can be punished at level 3 or 4 (Social Penal Code art. 132). Committee report on the bill (doc 56-1378/024, preparatory): the minister says that the employer's responsibility will mainly consist of seeing to it that the worker is correctly informed of the procedure and complies with the registration duty. RSZ's Check in and out at work employer page (INSTRUCTION): responsibility lies both with the entrepreneur who puts someone to work and with the person who does the work. RSZ's page on who must register (INSTRUCTION): an employer, contractor or undertaking that has a contract with a client must ensure that its workers, subcontractors and subcontractors' workers are correctly registered. Liantis (SECONDARY): the obligation applies not only to employees but also to self-employed persons and subcontractors.","evidenceIds":["e8","e9","e10","e11","e12","e18","e19","e20","e23","e24","e25","e30","e31","e32","e33","e34"]},"conditions":[{"text":"Scope of the section: it applies to temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (Welfare Act art. 31bis § 2).","evidenceIds":["e22"]},{"text":"National Labour Council advice 2.465 of 21 October 2025 on the preliminary draft (preparatory, not law): the minister's representative explained that the amendments to Social Penal Code art. 132/1 should shift responsibility for non-compliance from the employer to the worker; the Council could not reach a unanimous position. Workers' members hold that criminal liability stays mainly with the employer, as under Checkin@work; employers' members see a deliberate shift to the worker and note that administrative fines under art. 132/1 are in practice still addressed to employers; they consider the words added by the draft insufficient to change that practice and ask for a full reformulation of arts. 31bis to 31octies.","evidenceIds":["e13","e14","e15","e16","e17","e35","e36"]},{"text":"Enacted sanctions exist on both sides. Social Penal Code art. 132 punishes with level 3 the contractor and subcontractor, their agent or representative, for a breach of, among others, art. 31quinquies (10°) and the employer, its agent or representative, for a breach of art. 31sexies § 2, first paragraph (11°); the fine is multiplied by the number of persons concerned, and level 4 applies where the breach caused a worker health damage or an accident at work. Art. 132/1 punishes with level 1 each person who presents himself on the site and does not register as art. 31sexies § 1 requires.","evidenceIds":["e37","e38","e39","e40","e41","e42","e43","e44"]}],"timing":[{"text":"The enacted duties apply from 1 January 2027 under the royal decree of 16 September 2026, art. 8, within the Act's limit of at the latest 1 January 2027; RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e5","e6","e4","e7"]}],"limitations":["Only the enacted text binds. The enacted wording of Social Penal Code art. 132/1 (Programme Act arts. 130 and 131) is recorded in lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8; the statutory duties are in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe (art. 31quinquies, art. 126) and lk-47f4364c-db3f-4846-b262-8988321a843c (art. 31sexies, art. 127), with the device duty in lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, the registered data in lk-57eb9e5f-8aba-4471-a767-051a1448963e and data access in lk-d952d541-6347-4755-81a0-72dac444becd. RSZ's practical IN and OUT guidance is in lk-967f1df8-7ac8-4563-b2f0-690eba381d53. Social Penal Code art. 132 is recorded in lk-2551526e-3b3f-4686-8dfe-486144fecdae. The preparatory and guidance readings do not remove the duties of art. 31quinquies: the memorandum does not say how its statement on forgetting, errors or refusal fits with the duty of each contractor to ensure that the data of its undertaking are actually and correctly registered. How liability is divided in a given case where a person does not register is not settled by a text read here.","The 2027 wording of art. 31sexies, § 1 ('bij elke aankomst en vertrek') is quoted from the Programme Act of 30 May 2026 itself; the archived consolidation of the Welfare Act shows the deletion of 'en dagelijks' but not the added words.","LR5 improvement 2026-12-10: created as a successor of lk-6f1e8371-5963-4952-b2ac-4af78d8e8180 for its 2027 statements on responsibility; RSZ's IN and OUT guidance it also carried is already recorded in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and is linked, not repeated. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the start defaults to 1 January 2027 (royal decree of 16 September 2026, art. 8); RSZ guidance gives 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc). The company's administrator sets the date it applies, recorded as its own unvalidated value.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6f1e8371-5963-4952-b2ac-4af78d8e8180","evidenceIds":["e9","e14"],"note":"Atomic successor for the preparatory and secondary readings of responsibility under the 2027 IN and OUT rules; the original mixed them with the Checkinatwork regime until 2026."},{"type":"DEPENDS_ON","target":"lk-47f4364c-db3f-4846-b262-8988321a843c","evidenceIds":["e1","e9"],"note":"The memorandum comments on art. 31sexies as amended by Programme Act art. 127, recorded there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e6","e4","e7"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the texts read; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### temporary-work-act-1987-recopy-2026-12 p-74deed30c992bece48b4a3a3 (context by lk-306decd4-8f1a-4c7a-ab60-de96a42862e9)

```text
Art. 31.§ 1. Verboden is de activiteit die buiten de in de hoofdstukken I en II voorgeschreven regels, door een natuurlijke persoon of een rechtspersoon wordt uitgeoefend om door hen in dienst genomen werknemers ter beschikking te stellen van derden die deze werknemers gebruiken en over hen enig gedeelte van het gezag uitoefenen dat normaal aan de werkgever toekomt, (...). <W 1998-02-13/32, art. 71, 007; Inwerkingtreding : 01-03-1998>
[1 Geldt voor de toepassing van dit artikel evenwel niet als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, het naleven door deze derde van de verplichtingen die op hem rusten inzake het welzijn op het werk.]1
[1 Geldt voor de toepassing van dit artikel evenmin als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, de instructies die door de derde worden gegeven aan de werknemers van de werkgever in uitvoering van een geschreven overeenkomst tussen de derde en de werkgever, op voorwaarde dat in deze geschreven overeenkomst uitdrukkelijk en gedetailleerd is bepaald welke instructies precies door de derde kunnen worden gegeven aan de werknemers van de werkgever, dat dit instructierecht van de derde het werkgeversgezag van de werkgever op geen enkele wijze uitholt en dat de feitelijke uitvoering van deze overeenkomst tussen de derde en de werkgever volledig overeenstemt met de uitdrukkelijke bepalingen van voormelde geschreven overeenkomst.
Geldt voor de toepassing van dit artikel daarentegen wel als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, eender welke instructie, andere dan deze bepaald in het tweede lid, die gegeven wordt hetzij zonder dat er tussen de derde en de werkgever een geschreven overeenkomst bestaat, hetzij wanneer de tussen de derde en de werkgever gesloten geschreven overeenkomst niet voldoet aan de in het voorgaande lid bepaalde vereisten, hetzij wanneer de feitelijke uitvoering van de tussen de derde en de werkgever gesloten geschreven overeenkomst niet overeenstemt met de in deze overeenkomst opgenomen uitdrukkelijke bepalingen.
Wanneer, overeenkomstig de bepalingen van het derde lid, tussen een derde en een werkgever een overeenkomst wordt afgesloten waarin wordt bepaald welke instructies in uitvoering van die overeenkomst door de derde kunnen worden gegeven aan de werknemers van de werkgever, brengt de derde onverwijld zijn ondernemingsraad op de hoogte van het bestaan van deze overeenkomst. De derde bezorgt vervolgens aan de leden van zijn ondernemingsraad die hierom verzoeken een afschrift van het gedeelte van de voormelde overeenkomst waarin de instructies zijn bepaald die door de derde aan de werknemers van de werkgever kunnen worden gegeven. Wanneer de derde, na hiertoe een verzoek te hebben ontvangen, weigert om het bedoelde afschrift van de overeenkomst over te maken, wordt een geschreven overeenkomst voor de toepassing van dit artikel geacht niet te bestaan. Bij ontstentenis van ondernemingsraad wordt de in dit lid bedoelde informatie verstrekt aan het comité voor preventie en bescherming op het werk en, bij ontstentenis hiervan, aan de leden van de vakbondsafvaardiging. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de procedure volgens dewelke de in dit lid bepaalde informatieverplichtingen worden nageleefd.]1
§ 2. De overeenkomst waarbij een werknemer in dienst werd genomen om ter beschikking te worden gesteld van een gebruiker in strijd met de bepaling van § 1, is nietig vanaf het begin der uitvoering van de arbeid bij laatstgenoemde.
§ 3. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepaling van § 1, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid.
De werknemers kunnen evenwel de overeenkomst beëindigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
§ 4. De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepaling van § 1, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de bij § 3 bedoelde overeenkomst voortvloeien.
----------
(1)<W 2012-12-27/06, art. 21, 017; Inwerkingtreding : 10-01-2013>
```

### temporary-work-act-1987-recopy-2026-12 p-dc5cfe930ce3c27fa8ff9673 (cited by lk-306decd4-8f1a-4c7a-ab60-de96a42862e9, lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
Art. 32.§ 1. (In afwijking van artikel 31 kan een werkgever, naast zijn gewone activiteit(en), zijn vaste werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker als hij vooraf de toestemming van de door de Koning aangewezen ambtenaar heeft verkregen.) (Een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan het begrip beperkte tijd preciseren). <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998> <W 2000-08-12/62, art. 182, 1°, 009; Inwerkingtreding : 10-09-2000>
De voorafgaande toestemming bedoeld in het eerste lid is echter niet vereist wanneer een vaste werknemer die met zijn werkgever verbonden blijkt krachtens zijn oorspronkelijke arbeidsovereenkomst, uitzonderlijk ter beschikking wordt gesteld van een gebruiker :
a) in het kader van de samenwerking tussen de ondernemingen van eenzelfde economische en financiële entiteit;
b) met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen; (een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan de begrippen kortstondige uitvoering en gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen, preciseren). <W 2000-08-12/62, art. 182, 2°, 009; Inwerkingtreding : 10-09-2000>
In die gevallen verwittigt de gebruiker minstens 24 uren vooraf de door de Koning aangewezen ambtenaar.
(De beperkte duur van de terbeschikkingstelling van werknemers is niet vereist wanneer het mindervalide werknemers betreft die zijn tewerkgesteld door een beschermde werkplaats die erkend is op grond van de reglementering betreffende de sociale reclassering van de mindervaliden.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
§ 2. De voorwaarden en de duur van de periode van het in § 1 bedoelde ter beschikking stellen moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de gebruiker en de werknemer. Het geschreven akkoord van de werknemer is evenwel niet vereist wanneer de stilzwijgende toestemming een gewoonte is in de bedrijfstak waar de werknemer wordt tewerkgesteld.
Dit geschrift moet worden opgesteld vóór het begin van het ter beschikking stellen.
§ 3. De bij § 1 bedoelde toestemming wordt enkel verleend na akkoord tussen de gebruiker en de vakbondsafvaardiging van het personeel van zijn onderneming of, bij ontstentenis van die afvaardiging, de werknemersorganisaties die zijn vertegenwoordigd in het paritair comité waaronder zijn onderneming ressorteert. In geval van onenigheid bij de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegd paritair comité.
§ 4. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden tijdens de periode van het in § 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen.
(De verplichtingen bedoeld bij artikel 19, eerste en tweede lid, zijn eveneens van toepassing in geval van de terbeschikkingstelling van een werknemer ten behoeve van een gebruiker.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
Wanneer evenwel het vierde lid van § 1 wordt toegepast, stelt de door de Koning aangewezen ambtenaar de lonen, vergoedingen en voordelen vast welke aan de betrokken minder-valide werknemers worden uitgekeerd; het loon mag in geen geval minder bedragen dan het minimum dat is vastgesteld ter uitvoering van artikel 23 van de wet van 16 april 1963 betreffende de sociale reclassering van de minder-validen.
[1 § 5. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan België door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in België gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan België deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 15, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 26, 031; Inwerkingtreding : 11-07-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-1c162a9192154bf61bd1d1b8 (cited by lk-306decd4-8f1a-4c7a-ab60-de96a42862e9, lk-a1937daa-f687-42d0-a662-ea1e46788ed1; excerpt; retrieve the complete passage with source.passages)

```text
Art. 32bis.<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> § 1. In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt. De Koning kan het begrip beperkte tijd preciseren.
§ 2. De werknemers die in het kader van § 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad. De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt. In de overeenkomst moet worden verduidelijkt dat zij gesloten wordt met het oog op het ter beschikking stellen van de werknemers ten behoeve van gebruikers.
§ 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de door de Koning aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het paritair comité waaronder zijn onderneming ressorteert. De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft.
§ 4. Gedurende de periode waarin de werknemer ter beschikking van de gebruiker wordt gesteld is de gebruiker verantwoordelijk voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid, die gelden op de plaats van het werk zoals bedoeld bij artikel 19.
§ 5. De voorwaarden en de duur van de terbeschikkingstelling evenals de aard van de opdracht moeten worden vastgesteld in een geschrift, goedgekeurd door de gewestelijke bemiddelingsdienst en ondertekend door de werkgever, de gebruiker en de werknemer nog voor het begin van de terbeschikkingstelling.
§ 6. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden, tijdens de periode van het in § 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen. In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
§ 7. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepalingen van dit artikel, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid. De werknemers kunnen evenwel de overeenkomst beëindigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepalingen van dit artikel, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien.
[1 § 8. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan België door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in België gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan België deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>
Art. 32bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> § 1. [1 In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door de [4 door de Regering bepaalde dienst]4. De Regering kan het begrip "voor een beperkte tijd" preciseren.]1
§ 2. De werknemers die in het kader van § 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. [1 De Regering kan de doelgroepen wijzigen.]1 De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gestel
[... 1952 characters after]
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (context by lk-47f4364c-db3f-4846-b262-8988321a843c)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c)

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

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (context by lk-47f4364c-db3f-4846-b262-8988321a843c)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### temporary-work-act-1987-recopy-2026-12 p-edbe74ae499af1dc83cf9441 (cited by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
§ 7. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepalingen van dit artikel, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid. De werknemers kunnen evenwel de overeenkomst beëindigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepalingen van dit artikel, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien.
[2 § 8. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan België door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in België gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan België deze arbeidsprestaties zullen worden verricht.
[3 ...]3]2
----------
(1)<DDG 2016-04-25/10, art. 32, 022; Inwerkingtreding : 01-01-2016>
(2)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>
(3)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>
(4)<DDG 2023-11-13/19, art. 10, 034; Inwerkingtreding : 01-01-2024>
HOOFDSTUK IV. - Algemene bepaling.
```

### temporary-work-act-1987-recopy-2026-12 p-4a31b288a09e92b258220061 (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
Art. 33. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemers in te korten of hun verplichtingen te verzwaren.
HOOFDSTUK V. - Toezicht en strafbepalingen.
HOOFDSTUK V. WAALS_GEWEST. - Toezicht [1 strafbepalingen en administratieve geldboetes]1.
----------
(1)<DWG 2019-02-28/25, art. 98, 029; Inwerkingtreding : 01-07-2019>
HOOFDSTUK V. BRUSSELS_HOOFDSTEDELIJK_GEWEST. - Toezicht [1 , strafbepalingen en administratieve geldboeten]1.
----------
(1)<ORD 2015-07-09/04, art. 36, 024; Inwerkingtreding : 01-09-2016 (BESL 2016-07-14/05, art. 10,1°)>
Afdeling 1. - Toezicht.
```

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
[12 ...]12
[12 ...]12
[12 ...]12
[12 2°/1 de tewerkstelling van personen die het recht op maatschappelijke integratie of het recht op financiële maatschappelijke hulp genieten;]12
3° [12 3° de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen en de vrijstellingen van beroepskaarten verbonden aan de specifieke verblijfssituatie van de betrokken personen.
De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de federale overheid gemachtigde ambtenaren.]12
[12 4° de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid. De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de gewesten gemachtigde ambtenaren;
5° de beslissings- en uitvoeringsbevoegdheid om de actieve en passieve beschikbaarheid van de werklozen te controleren en het opleggen van sancties dienaangaande.
De federale overheid blijft bevoegd voor het normatief kader voor de regelgeving inzake passende betrekking, actief zoekgedrag, administratieve controle en sancties, en voor de materiële uitvoering van de sancties, en dit zonder afbreuk te doen aan de gewestelijke bevoegdheid bedoeld in 6°.
Het gewest kan de uitoefening van zijn bevoegdheid inzake de controle op de actieve beschikbaarheid delegeren aan de federale overheid tegen betaling. In dat geval sluiten de gewestregering en de federale overheid voorafgaandelijk een overeenkomst om de kost van deze dienst te bepalen;
6° het bepalen van de voorwaarden waaronder vrijstellingen van beschikbaarheid voor de arbeidsmarkt voor uitkeringsgerechtigde werklozen met behoud van de uitkeringen in geval van studiehervatting, het volgen van een beroepsopleiding of een stage kunnen worden toegekend en de beslissing om deze vrijstelling al dan niet toe te kennen.
Voor het bepalen van de soort rechthebbende werkzoekende die voor de in eerste lid bedoelde vrijstelling in aanmerking komt, is het eensluidend advies van de Ministerraad vereist.
De gewesten kennen een financiële tegemoetkoming toe aan de federale overheid voor de in het eerste lid bedoelde vrijstellingen wanneer het percentage van vrijgestelde dagen in de loop van één jaar omwille van beroepsopleiding, studiehervatting of stage in verhouding tot het totaal aantal vergoede dagen werkloosheid van hetzelfde jaar, 12 % overschrijdt in dit gewest. De vrijstellingen voor beroepsopleidingen die voorbereiden op een knelpuntberoep en de vrijstellingen toegekend in het kader van een activiteitencoöperatie worden niet in aanmerking genomen in dit mechanisme;
7° het doelgroepenbeleid :
a) de verminderingen van de werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid is niet bevoegd om vermindering van werkgeversbijdragen in te voeren die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid blijft echter bevoegd voor de structurele verminderingen van werkgeversbijdragen voor de sociale zekerheid, voor de verminderingen van werknemersbijdragen alsook voor de vermindering van werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werkgever of in functie van de activiteitensector.
Evenwel zijn de gewesten bevoegd voor :
- de verminderingen voor de bagger- en sleepvaartsector en voor de koopvaardij, met uitzondering van de vermindering van werknemersbijdragen voor de sociale zekerheid voor de bagger- en sleepvaartsector;
- de verminderingen voor de sector van de sociale economie;
```

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (cited by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
- de verminderingen voor onthaalouders;
- de verminderingen voor huispersoneel;
- de verminderingen voor kunstenaars.
De federale instellingen bevoegd voor de socialezekerheidsbijdragen, zijn de enige administratieve en technische operatoren.
b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand, in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon.
De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor financiële maatschappelijke bijstand, zijn de enige administratieve en technische operatoren.
c) de toekenning van premies aan uitkeringsgerechtigde werklozen die het werk hervatten of die een beroepsopleiding hebben gevolgd;
d) de toekenning van premies aan de werkgevers en de leerlingen in het kader van stelsels van alternerend leren;
8° de bevordering van de buurtdiensten en -banen;
9° de toekenning van toelagen die tot doel hebben de bevordering van de arbeidsmogelijkheden van de oudere werknemers, de kwaliteit van de arbeidsvoorwaarden van de oudere werknemers en de organisatie van de arbeid van oudere werknemers;
10° het stelsel waarbij werknemers het recht hebben om op het werk afwezig te zijn met behoud van hun loon voor het volgen van erkende opleidingen;
11° de plaatselijke werkgelegenheidsagentschappen (PWA).
Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort. Indien het aantal personen dat in het PWA-systeem is tewerkgesteld gemiddeld over het jaar hoger is dan 7 291 gerechtigden wat betreft het Vlaamse Gewest en 7 466 gerechtigden wat betreft het Waalse Gewest, dan is het betrokken gewest een responsabiliseringsbijdrage verschuldigd overeenkomstig artikel 35nonies, § 3, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de gemeenschappen en gewesten;
12° in de aangelegenheid van de outplacement, de terugbetaling van de outplacementkosten aan de werkgevers, het opleggen van sancties aan de werkgevers bij gebrek aan outplacement en het opleggen van andere vereisten dan deze die het voorwerp uitmaken van de collectieve arbeidsovereenkomst nr. 51 van 10 februari 1992 betreffende outplacement, gesloten in de schoot van de Nationale Arbeidsraad, en bindend verklaard bij het koninklijk besluit van 10 april 1992 en de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002 betreffende outplacement voor werknemers van vijfenveertig jaar en ouder die worden ontslagen, bindend verklaard bij het koninklijk besluit van 20 september 2002, zoals gewijzigd bij de collectieve arbeidsovereenkomst nr. 82bis, gesloten in de schoot van de Nationale Arbeidsraad op 17 juli 2007 en bindend verklaard bij het koninklijk besluit van 3 oktober 2007;
13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten.]12
X. (Wat de openbare werken en het vervoer betreft :
1° de wegen en hun aanhorigheden;
2° de waterwegen en hun aanhorigheden;
(2°bis het juridisch stelsel van de land- en waterwegenis, welke ook de beheerder ervan zij, met uitzondering van de spoorwegen beheerd door de Nationale Maatschappij der Belgische Spoorwegen.) <W 1993-07-16/30, art. 2, § 9, 006; Inwerkingtreding : 1993-07-30>
3° de havens en hun aanhorigheden;
```

### special-act-institutional-reform-1980-08-08 p-ea40487da96632fac0ac0c86 (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
4° de zeewering;
5° de dijken;
6° de veerdiensten;
7° de uitrusting en de uitbating van de luchthavens en de openbare vliegvelden, met uitzondering van de luchthaven Brussel-Nationaal;
8° het gemeenschappelijk stads- en streekvervoer, met inbegrip van de bijzondere vormen van geregeld vervoer(, het taxivervoer en het verhuren van auto's met chauffeur;) <W 1993-07-16/30, art. 2, § 10, 006; Inwerkingtreding : 1993-07-30>
9° de loodsdiensten en de bebakeningsdiensten van en naar de havens, evenals de reddings- en sleepdiensten op zee.
[13 10° de regels van politie over het verkeer op waterwegen, met uitsluiting van de regelgeving inzake het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking, het vervoer van radioactieve stoffen en het vervoer van ontplofbare stoffen;
11° de regels met betrekking tot de bemanningsvoorschriften inzake de binnenvaart en de regels inzake de veiligheid van binnenschepen en binnenschepen die ook voor niet-internationale reizen op zee worden gebruikt;
12° de minimale technische veiligheidsnormen inzake het bouwen en onderhouden van wegen en hun aanhorigheden, en van waterwegen en hun aanhorigheden;
13° de reglementering inzake het vervoer van gevaarlijke goederen en uitzonderlijk vervoer over de weg, met uitsluiting van de regelgeving inzake nucleair vervoer, het vervoer van explosieven en het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking;
14° onder de voorwaarde van het afsluiten van een samenwerkingsakkoord overeenkomstig artikel 92bis, § 4nonies, en voor een periode die beperkt is tot de duur ervan, de bijkomende financiering voor investeringen in de aanleg, aanpassing of modernisering van de spoorlijnen, alsook van de bijkomende uitrusting op de onbewaakte stopplaatsen, om hun zichtbaarheid en intermodaliteit met openbaar vervoer, actieve vervoerswijzen, taxi's en autodelen te verbeteren voor zover deze verder gaan dan de investeringen die voorzien zijn in een meerjareninvesteringsplan dat effectief in voldoende financiering door de federale overheid voorziet teneinde een aantrekkelijk en performant aanbod voor het spoorvervoer dat goed aansluit op de andere vervoermiddelen te verzekeren op het gehele grondgebied, en in een door het bovengenoemde samenwerkingsakkoord vastgelegde evenredigheid ten opzichte van de federale financiering.]13
De bevoegdheden bedoeld in 2°, 3°, 4° en 9°, houden het recht in om in de territoriale wateren en op het continentaal plat de werken en aktiviteiten uit te voeren, met inbegrip van het baggeren, die noodzakelijk zijn voor de uitoefening van deze bevoegdheden.) <W 1988-08-08/30, art. 4, § 11, 002; Inwerkingtreding : 1989-01-01>
[14 XI. Het dierenwelzijn.]14
[15 XII. Wat het verkeersveiligheidsbeleid betreft :
1° het bepalen van de snelheidsbeperkingen op de openbare wegen, met uitzondering van de autosnelwegen zoals gedefinieerd in artikel 1, j), van het verdrag inzake het wegverkeer, gedaan te Wenen op 8 november 1968;
2° de regelgeving inzake het plaatsen en de technische eisen, evenals de controle op de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen;
3° de regelgeving inzake maximaal toegelaten massa en massa's over de assen van de voertuigen die gebruik maken van de openbare wegen, evenals de ladingzekering en de afmetingen en de signalisatie van de lading;
4° het toezicht op de naleving van de technische federale voorschriften voor voertuigen met het oog op hun inverkeerstelling en de technische keuring van voertuigen die op de weg rijden in toepassing van de federale normen, met dien verstande dat de natuurlijke en rechtspersonen gevestigd in een gewest vrij zijn om hun voertuig te laten controleren in een centrum voor technische keuring dat in een ander gewest is gelegen;
5° de homologatie van radars en andere instrumenten die gelinkt zijn met de gewestelijke bevoegdheden;
6° de reglementering inzake de scholing en examens betreffende de kennis en de vaardigheid die nodig zijn voor het besturen van voertuigen van elke categorie, met inbegrip van de organisatie en erkenningsvoorwaarden van rijscholen en examencentra en met inbegrip van het toezicht op de rijgeschiktheid van de bestuurders en de kandidaat-bestuurders die lijden aan een vermindering van hun functionele vaardigheden, met uitzondering van de federale bevoegdheid inzake het bepalen van de kennis en de vaardigheden die nodig zijn voor het besturen van voertuigen, met dien verstande dat de inwoners van een gewest vrij zijn om een rijschool te kiezen die, of examen af te leggen in een centrum dat in een ander gewest is gelegen en met dien verstande dat een in een bepaald gewest erkende rijschool eveneens in de andere gewesten werkzaam mag zijn;
```

### special-act-institutional-reform-1980-08-08 p-b3248eb598da08206257e4ba (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
3° de samenwerking tussen de spoorwegen, enerzijds, en de maatschappijen voor stads- en streekvervoer, anderzijds, met het oog op de coördinatie en de bevordering van het openbaar vervoer;) <W 1988-08-08/30, art. 4, § 15, 002; Inwerkingtreding : 1989-01-01
4° [18 de wijziging van de opdrachten bedoeld in artikel 5, § 1, III, tweede lid;]18
(5° de maatregelen die een weerslag hebben op het landbouwbeleid.) <W 1993-07-16/30, art. 2, § 12, 006; Inwerkingtreding : 1993-07-30>
[18 6° het vaststellen van de regels van politie over het verkeer op waterwegen.]18
§ 4. (De (Regeringen) worden betrokken bij : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° (het ontwerpen van de federale regelingen inzake produktnormen [19 ...]19 , bedoeld in § 1, II, tweede lid, 1° [19 ...]19 .) <W 1993-07-16/30, art. 2, § 13, 006; Inwerkingtreding : 1994-05-07>
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
3° het ontwerpen van de regels van de algemene politie [19 met uitzondering van de regels van politie over het verkeer op waterwegen bedoeld in § 1, X, 10°,]19 en de reglementering op het verkeer en vervoer, alsook van de technische voorschriften inzake verkeers- en vervoermiddelen;
[19 Indien, wat de opstelling van de politieregels voor het wegverkeer betreft, in het kader van deze betrokkenheid een ongunstig advies wordt uitgebracht door een van de betrokken regeringen, organiseert de bevoegde federale overheid een interministeriële conferentie alvorens een beslissing te nemen. Bij gebrek aan een akkoord, neemt de federale Ministerraad de uiteindelijke beslissing.
Elke gewestregering kan wijzigingen aan de politieregels voor het wegverkeer voorstellen. De bevoegde federale overheid legt die ter overleg voor aan de regeringen van de drie gewesten. In geval van een consensus over die wijzigingen, neemt de Koning ze aan of dient Hij ze in de Kamer van volksvertegenwoordigers.]19
4° het ontwerpen van de regels betreffende de organisatie en de uitwerking van de veiligheid van het luchtverkeer op de regionale luchthavens en de openbare vliegvelden;
5° de uitwerking van [19 de studies over de perspectieven van energiebevoorrading]19 bedoeld in artikel 6, § 1, VII, tweede lid.) <W 1988-08-08/30, art. 4, § 16, 002; Inwerkingtreding : 1989-01-01>
(6° het ontwerpen van de federale algemene bepalingen bedoeld in artikel 9, § 1, tweede lid, van de wet van 31 december 1963 betreffende de civiele bescherming;
7° het ontwerpen van federale algemene bepalingen bedoeld in artikel 189 van de nieuwe gemeentewet.) <W 1993-07-16/30, art. 2, § 13, b), 006; Inwerkingtreding : 1993-07-30>
[19 8° het ontwerpen van de regels betreffende de organisatie en de werking van het nationaal crisiscentrum.]19
[20 § 4bis. De federale overheid wordt betrokken bij het sluiten van het samenwerkingsakkoord bedoeld in artikel 92bis, § 2, i).]20
§ 5. (De federale overheid en de betrokken Gewestregeringen bepalen in overleg de wijze waarop het beleid inzake in-, uit-, en doorvoer van afvalstoffen kan worden gecoördineerd.) <W 1993-07-16/30, art. 2, § 14, 006; Inwerkingtreding : 1993-07-30>
[21 § 5bis. Alvorens de toestemming kan worden gegeven voor een handelsvestiging, bedoeld in artikel 6, § 1, VI, eerste lid, 6°, met een netto-handelsoppervlakte van meer dan 20 000 m2 gelegen op een afstand van minder dan twintig kilometer van een ander gewest of van verschillende andere gewesten, geeft de regering van het gewest op het grondgebied waar de handelsvestiging gelegen is, kennis van het ontwerp van handelsvestiging aan de regering van elk betrokken gewest.
Indien de regering van een betrokken gewest hierom verzoekt, wordt er tussen de betrokken regeringen overleg gepleegd.]21
§ 6. De (Regeringen) geven inlichtingen : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
```

### special-act-institutional-reform-1980-08-08 p-9ed12691025f1ef4842e925e (cited by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
1° Aan de Minister tot wiens bevoegdheid de energie behoort, over het beheer van de verenigingen van gemeenten voor gas- en electriciteitsvoorziening;
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
[22 § 6bis. In de aangelegenheden die tot de bevoegdheid van de federale overheid behoren, vereisen de individuele erkenning of de erkenning van rechtswege van één of meer plaatsen als toeristisch of gelijkaardig centrum, en de wijziging van de desbetreffende normering, het eensluidend advies van het betrokken gewest of de betrokken gewesten.]22
§ 7. De (Regeringen) bedoeld in de § 2 tot 6 zijn de (Regeringen) bepaald in deze wet alsmede de overheid die bevoegd is voor het andere grondgebied dan dat van het Vlaamse Gewest of het Waalse Gewest.
§ 8. (Indien een voorstel van wet, decreet of ordonnantie een materie betreft, bedoeld in de §§ 2, 2bis, 3, 3bis, 4, 5, en in artikel 11, tweede lid, vindt het overleg, de betrokkenheid of de adviesverlening van de federale overheid en de betrokken Gemeenschaps- of Gewestregeringen plaats volgens de regelen bepaald in het reglement van de Wetgevende Kamer of (het Parlement) waarbij het voorstel van wet, decreet of ordonnantie wordt ingediend.) <W 1993-07-16/30, art. 2, § 15, 006; Inwerkingtreding : 1993-07-30> <W 2006-03-27/33, art. 2, B, 032; Inwerkingtreding : 21-04-2006>
----------
(1)<W 2010-02-21/01, art. 2, 037; Inwerkingtreding : 08-03-2010>
(2)<W 2012-07-19/27, art. 5, 042; Inwerkingtreding : 14-10-2012>
(3)<W 2012-07-19/27, art. 6, 042; Inwerkingtreding : 14-10-2012>
(4)<W 2014-01-06/54, art. 14, 046; Inwerkingtreding : 01-07-2014>
(5)<W 2014-01-06/54, art. 15, 046; Inwerkingtreding : 01-07-2014>
(6)<W 2014-01-06/54, art. 16, 046; Inwerkingtreding : 01-07-2014>
(7)<W 2014-01-06/54, art. 17, 046; Inwerkingtreding : 01-07-2014>
(8)<W 2014-01-06/54, art. 18, 046; Inwerkingtreding : 01-07-2014>
(9)<W 2014-01-06/54, art. 19, 046; Inwerkingtreding : 01-07-2014>
(10)<W 2014-01-06/54, art. 20, 046; Inwerkingtreding : 01-07-2014>
(11)<W 2014-01-06/54, art. 21, 046; Inwerkingtreding : 01-07-2014>
(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>
(13)<W 2014-01-06/54, art. 23, 046; Inwerkingtreding : 01-07-2014>
(14)<W 2014-01-06/54, art. 24, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-b3f1fe098bf4bb0cefced2dc (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
(15)<W 2014-01-06/54, art. 25, 046; Inwerkingtreding : 01-07-2014>
(16)<W 2014-01-06/54, art. 26, 046; Inwerkingtreding : 01-07-2014>
(17)<W 2014-01-06/54, art. 27, 046; Inwerkingtreding : 01-07-2014>
(18)<W 2014-01-06/54, art. 28, 046; Inwerkingtreding : 01-07-2014>
(19)<W 2014-01-06/54, art. 29, 046; Inwerkingtreding : 01-07-2014>
(20)<W 2014-01-06/54, art. 30, 046; Inwerkingtreding : 01-07-2014>
(21)<W 2014-01-06/54, art. 31, 046; Inwerkingtreding : 01-07-2014>
(22)<W 2014-01-06/54, art. 32, 046; Inwerkingtreding : 01-07-2014>
(23)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
(24)<W 2018-07-30/32, art. 2, 050; Inwerkingtreding : 06-09-2018>
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### chamber-doc-56-1378-001-programme-act-bill p-0eec6baacefd0a3f7f8bf0aa (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 118 Art. 118
Dit artikel verduidelijkt het principe dat de gegevens Cet article clarifie le principe selon lequel les données
van de aanwezigheidsregistratie onmiddellijk moeten de présence doivent être immédiatement transmises à
worden doorgestuurd naar de gegevensbank. De (on- la base de données. Le (sous) entrepreneur prend les
der)aannemer dient de nodige maatregelen te nemen mesures nécessaires à ce que chaque personne puisse
opdat elke persoon die in zijn opdracht de arbeidsplaats s’enregistrer avant de pénétrer ou de quitter, pour son
betreedt en verlaat zich kan registreren. compte, sur le chantier temporaire ou mobile.
```

### chamber-doc-56-1378-001-programme-act-bill p-cc1ac5656cb7c8a297212a25 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### chamber-doc-56-1378-001-programme-act-bill p-976cc57040869f2d6e6edf55 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
van de door de werkgever verstrekte middelen zoals een à l’aide des moyens fournis par l’employeur, tels qu’un
QR-code of een andere methode. Als de werkgever aan code QR ou une autre méthode. Si l’employeur a rempli
zijn verplichtingen heeft voldaan, is hij niet verantwoor- ses obligations, il n’est pas responsable des oublis, des
delijk voor vergetelheden, fouten, of weigering van de erreurs ou du refus de l’employé de s’enregistrer. Il n’est
werknemer om zich te registreren. Het is niet voorzien pas prévu que l’employeur doive fournir un smartphone
dat de werkgever zijn werknemers een smartphone moet à ses travailleurs afin de garantir les enregistrements
verstrekken om te zorgen voor de nodige registraties. nécessaires.
```

### chamber-doc-56-1378-001-programme-act-bill p-fd595d3102647f417149f456 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 120 Art. 120
Deze bepaling betreft een terminologische correc- Cette disposition concerne une correction termino-
tie van de verwijzing naar de beraadslaging van het logique de la référence à la délibération du Comité de
Informatieveiligheidscomité (IVC). sécurité de l’information (CSI).
```

### nar-advice-2465-attendance-registration p-9f023fc84b0818ad77c1bd57 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### nar-advice-2465-attendance-registration p-e01b3160d1def5dbaedfc178 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
artikel 132/1 van het Sociaal Strafwetboek voornamelijk worden opgelegd aan onder-
nemingen, hoewel de verantwoordelijkheid voor de aanwezigheidsregistratie zowel
bij de werkgever ligt die een werknemer naar een bouwplaats stuurt, als bij de werk-
nemer die op die bouwplaats aanwezig is.
De Raad merkt hierbij op dat artikel x+6 van het ter advies voorgelegde voorontwerp
van wet artikel 132/1 van het Sociaal Strafwetboek aanpast door te preciseren dat de
verplichting om de aanwezigheid op de bouwplaats te registreren onmiddellijk bij elke
aankomst en elk vertrek moet gebeuren.
Op basis van de uitleg van de vertegenwoordiger van de minister belast met Sociale
Fraudebestrijding, merkt de Raad op dat de aanpassingen aan artikel 132/1 van het
Sociaal Strafwetboek zouden moeten leiden tot een overdracht van de verantwoor-
delijkheid van de werkgever naar de werknemer in geval van niet-naleving van die
nieuwe bepaling.
2.2 Standpunt van de Raad
De Raad benadrukt vooreerst dat de bestrijding van sociale dumping en het waar-
borgen van de veiligheid van de werknemers, in dit geval de veiligheid op bouwplaat-
sen, thema's zijn die voor de sociale partners van bijzonder belang zijn.
Uit de memorie van toelichting bij het voorontwerp van wet blijkt dat de invoering van
een verplichte aanwezigheidsregistratie bij het verlaten van de bouwplaats kadert in
het optimaliseren van de strijd tegen de sociale fraude en oneerlijke concurrentie,
```

### nar-advice-2465-attendance-registration p-58e4d2110def396fa7989b29 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### nar-advice-2465-attendance-registration p-63a3770dc547214198422e5d (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### nar-advice-2465-attendance-registration p-79e9124f888cb4daa6157adf (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### nar-advice-2465-attendance-registration p-ee8fc2c1e72eb88af9e1a09f (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### nar-advice-2465-attendance-registration p-ee04b3b8141936e8c30f75e0 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
de uitleg van de beleidscel van de minister belast met Sociale Fraudebestrijding, vast
dat de verplichting voor de aanwezigheidsregistratie voortaan bij de werknemer zal
liggen. Daaruit blijkt een bewuste intentie om de verantwoordelijkheid te verleggen
van de werkgever naar de werknemer.
```

### nar-advice-2465-attendance-registration p-4285dc389eb540e669b39235 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Artikel 132/1 van het Sociaal Strafwetboek voorziet echter al sinds 2016 in een ad-
ministratieve boete (sanctie van niveau 1) voor elke persoon die op een bouwplaats
aanwezig is en niet voldoet aan de verplichting om zijn aanwezigheid te registreren.
In strijd met dit beginsel en zoals bevestigd door de beleidscel, wordt artikel 132/1 in
de praktijk evenwel niet toegepast: de administratieve boetes worden door de sociale
inspectie nog steeds aan de werkgever gericht in plaats van aan de werknemer.
Gezien de verscherping van de verplichte aanwezigheidsregistratie is het van cruci-
aal belang dat het in geval van een inbreuk de werknemer is die verantwoordelijk
wordt gehouden voor de verplichting om zijn aanwezigheid te registreren. Alleen hij
weet op het moment zelf wanneer hij de bouwplaats betreedt en verlaat.
De verantwoordelijkheid van de werknemer moet dus opnieuw worden gedefinieerd
in de wet van 4 augustus 1996, want volgens het ter advies voorgelegde voorontwerp
van wet, zou de registratieplicht enkel worden aangevuld met de woorden "bij elke
aankomst op en elk vertrek van de bouwplaats". Die wijziging volstaat niet om een
verandering in de praktijk van de sociale inspectiediensten te bewerkstelligen. Om te
garanderen dat de overdracht van verantwoordelijkheid daadwerkelijk wordt toege-
past, zijn de leden die de werkgeversorganisaties vertegenwoordigen, van mening
dat een volledige herformulering van de artikelen 31bis tot 31octies van de wet van
4 augustus 1996 onvermijdelijk is. Met het nieuwe registratiesysteem zal de wetgever
eenieders verantwoordelijkheden duidelijk moeten definiëren:
```

### nar-advice-2465-attendance-registration p-d037e9c12335499c2a8986ae (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
 De hoofdaannemer moet aan alle actoren in de keten duidelijk meedelen dat het
om een werf van meer dan 500.000 euro gaat; die informatie moet in de applicatie
van de RSZ worden vermeld;
Advies nr. 2.465 8
 De onderaannemers worden door hun opdrachtgevers contractueel op de hoogte
gebracht van de applicatie en, in voorkomend geval, van het check-in-check-out-
systeem;
 De werkgever moet zijn personeel vooraf op de hoogte stellen van de registratie-
plicht, hetzij via de arbeidsovereenkomst, hetzij via het arbeidsreglement;
 De werknemer moet zijn aanwezigheid correct registreren bij elke aankomst op en
elk vertrek van de bouwplaats.
2.2.5 Aandachtspunten met betrekking tot de onlinedienst
- Geolokalisatie
De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als
voor een doeltreffende controle van de aanwezigheden.
Hij heeft ook kennis kunnen nemen van de praktische moeilijkheden die gepaard
gaan met geolokalisatie bij het gebruik van de onlinedienst voor aanwezigheids-
registratie, met name wanneer bouwplaatsen dicht in elkaars buurt liggen of wan-
neer de gegevens van het "track and trace"-systeem onjuist zijn.
Hij vraagt dat er concrete oplossingen worden gevonden voor de eventuele pro-
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### liantis-checkinatwork-postponement-2026-09-11 p-11c7b10b1ca25d1f0689c960 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
De uitbreiding van de verplichte aanwezigheidsregistratie (IN én OUT) bij werken in onroerende staat wordt uitgesteld. Eerder was voorzien dat de nieuwe regels vanaf 1 januari 2027 zouden gelden, maar intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027.
2 minuten leestijd 11 september 2026
```

### liantis-checkinatwork-postponement-2026-09-11 p-21f732a0a8e2cc773b8ef4da (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Wat verandert er ook alweer?
De Programmawet van 30 mei 2026 voert voor bouwwerkzaamheden in onroerende staat (met uitzondering van schoonmaakactiviteiten, want daar geldt dit al) een systeem van verplichte aanwezigheidsregistratie in bij aankomst én vertrek. De verplichting geldt op tijdelijke of mobiele bouwplaatsen waar de totale waarde van de werken minstens 500.000 euro exclusief btw bedraagt.
Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren. De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat. Het gaat dus om een verstrenging. De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers.
```

### liantis-checkinatwork-postponement-2026-09-11 p-f6c14bf57f398e5839c4c493 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Waarom dit uitstel?
Volgens de RSZ is het uitstel bedoeld om voldoende tijd te bieden voor de verdere ontwikkeling en uitrol van de nodige toepassingen en om ondernemingen de kans te geven zich praktisch voor te bereiden op de nieuwe verplichtingen.
```

### chamber-doc-56-1378-001-programme-act-bill p-57fe24a02968b59a674e9171 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 117 Art. 117
De aanwezigheidsregistratie op de werf dient in real L’enregistrement des présences sur le chantier doit se
time ter plaatse te gebeuren. De registratie kan niet lan- faire en temps réel sur place. L’inscription ne peut plus
ger vanop een andere plaats gebeuren. Artikel 31quater, se faire à partir d’un autre lieu. L’article 31quater, § 2,
```

### chamber-doc-56-1378-001-programme-act-bill p-b44acee27e44d941da2e6c1a (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### chamber-doc-56-1378-001-programme-act-bill p-5a2801dc268be09cbf4422a3 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
lasthebber, blijven ongewijzigd. Het niet-naleven van de mandataire restent aussi inchangées. Le non-respect
verplichtingen uit hoofde van de Welzijnswet kan worden des obligations en vertu de la loi sur le bien-être des
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 93
bestraft met een sanctie van niveau 3 of 4 (art. 132 van travailleurs sont passibles d’une sanction de niveau 3
Sociaal Strafwetboek). ou 4 (art. 132 du Code pénal social).
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8022941ba2ffba6aede46692 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### rsz-ciao-who p-14bea87936127c0c5b783a42 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Inhoud
Werkgevers
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Buitenlandse ondernemingen, zelfstandigen en werknemers
```

### rsz-ciao-who p-f4204a25ab33f47b40264dd8 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Werkgevers
Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn. U moet:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats
uw personeel informeren over de registratieprocedure. Uw medewerkers vinden meer informatie over de registratie onder Check in and out at work op het portaal Burger van de sociale zekerheid.
Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### social-penal-code-2010 p-66c5e3de4728d1292c11773a (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 131/1.
<Opgeheven bij W 2016-02-29/09, art. 25, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-621a99075fc591780ef6e9cc (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### social-penal-code-2010 p-b1d77c0e52bdc7abce03cc72 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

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

### social-penal-code-2010 p-1c642a0746a68a49f06dbb14 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een
arbeidsongeval tot gevolg hebben gehad voor een werknemer.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1
----------
(1)<W 2016-02-29/09, art. 23, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-003709fc1eb89b6a2cc393ee (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 132/1. [1 Registratieplicht op tijdelijke of mobiele bouwplaatsen
Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van
voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats en zijn aanwezigheid niet
onmiddellijk en dagelijks registreert op de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 24, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-d8fab7e6a3a2eb27b5c68cf8 (cited by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 132/1 TOEKOMSTIG RECHT.
[1 Registratieplicht op tijdelijke of mobiele bouwplaatsen
Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van
voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats en zijn aanwezigheid niet
onmiddellijk [2 op de bouwplaats registreert bij elke aankomst en elk vertrek]2.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 24, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2026-05-30/01, art. 130, 075; Inwerkingtreding : 01-01-2027>
```

### social-penal-code-2010 p-7743446fb593545aa5cde4f6 (context by lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3)

```text
Art. 133.[1 Roken op de werkplaats
Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de bepalingen van hoofdstuk 4 van de wet van 22 december 2009 betreffende een algemene regeling voor
rookvrije gesloten plaatsen toegankelijk voor het publiek en ter bescherming van werknemers tegen tabaksrook
en op de uitvoeringsbesluiten van deze bepalingen :
1° geen werkruimten en sociale voorzieningen, vrij van tabaksrook, ter beschikking stelt van zijn werknemers;
2° het roken niet verbiedt in de werkruimten, de sociale voorzieningen, evenals in de vervoermiddelen die hij
voor gemeenschappelijk vervoer van en naar het werk ter beschikking stelt van het personeel;
3° niet de nodige maatregelen neemt teneinde erover te waken dat derden die zich in de onderneming
bevinden, geïnformeerd worden over de maatregelen die hij toepast overeenkomstig voormelde wet van 22
Pagina 74 van 130 Copyright Belgisch S taatsblad 10-09-2026
december 2009;
4° niet de nodige maatregelen neemt om elk element dat tot roken kan aanzetten of dat laat geloven dat roken
toegestaan is, te verbieden in de werkruimten, de sociale voorzieningen, evenals in de vervoermiddelen die hij
voor gemeenschappelijk vervoer van en naar het werk ter beschikking stelt van het personeel;
5° voorziet in een rookkamer binnen de onderneming, zonder voorafgaand advies van het comité voor
preventie en bescherming op het werk;
6° wanneer een rookkamer is toegelaten binnen de onderneming, een rookkamer voorziet die niet afdoende
verlucht wordt of niet voorzien wordt van een rookafzuigsysteem dat de rook afdoende verwijdert, of niet de
bijkomende door de Koning bepaalde voorwaarden naleeft waaraan de rookkamer dient te beantwoorden;
```

