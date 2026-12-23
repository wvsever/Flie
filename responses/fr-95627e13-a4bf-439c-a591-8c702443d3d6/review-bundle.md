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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 15f85b3c1fbd7c26efe61cba2f9451afa4eade97"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 15f85b3c1fbd7c26efe61cba2f9451afa4eade97"
 }
]
```

## lk-47f4364c-db3f-4846-b262-8988321a843c

- inputSha256: `9c861f9aa6b17ed9d7bae0e02f98f476521bd4d6d4291dbb5e6b90c7b2629bac`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47f4364c-db3f-4846-b262-8988321a843c","kind":"obligation","title":"Registration on construction sites at each arrival and departure, with own means when the social security online application is used (Programme Act 2026, art. 127)","actor":{"text":"Each person listed in art. 31bis § 1, first paragraph, of the Welfare Act of 4 August 1996 who presents himself on a temporary or mobile construction site: employers and assimilated persons acting as contractor or subcontractor, their workers and assimilated persons, self-employed persons acting as contractor or subcontractor, the project supervision in charge of the design, of the execution and of the control of the execution, and the safety and health coordinators for the design and the execution stage.","evidenceIds":["e2","e7","e9","e10","e11","e12"]},"action":{"text":"Registers his presence on the site immediately, at each arrival and departure. Art. 127 amends art. 31sexies: in § 1 only the words 'en dagelijks' (and daily) are deleted, so 'onmiddellijk' (immediately) and 'op de bouwplaats' (on the site) stay, and § 1 is completed with 'bij elke aankomst en vertrek' (at each arrival and departure). Art. 127, 4° also repeals § 3 of art. 31sexies, which disapplied § 1 where registration took place elsewhere than on the site; that exception ends.","evidenceIds":["e1","e7","e8","e15","e14"]},"conditions":[{"text":"Scope of the section: it applies to temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (Welfare Act art. 31bis § 2).","evidenceIds":["e13"]},{"text":"Where the registration means used on the site is the social security online application, each person presenting himself on the site must, by derogation from the preceding paragraphs of § 2, have a registration means himself.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 127 applies from 1 January 2027: the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act into force on that date, within the Act's limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e4","e5","e3","e6"]}],"quantities":[{"text":"EUR 500,000 excluding VAT, boundary included ('gelijk is aan of hoger is dan').","evidenceIds":["e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows the amending wording only, not the consolidated Welfare Act of 4 August 1996 or Social Penal Code; read the consolidated articles before relying on the resulting text.","Art. 129 (and art. 131 for the Social Penal Code) leaves commencement to a date set by the King and at the latest 1 January 2027. Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified.","Who must register and the site threshold are set by art. 31bis of the Welfare Act, quoted here from the archived consolidation, not by the Programme Act. Cross-check 2026-12-08: welfare-act-1996 art. 31bis (passage p-d03fc06e3dd6188a0260f476, Justel text updated to 1 June 2026) lists the eight categories of persons and the EUR 500,000 excluding VAT threshold (threshold-royal-decree-2016-02-15, in force 1 March 2016). Current force not certified.","Whether a registration made through an employer's own automated means satisfies the 'own means' wording, and how RSZ treats registrations during any transition, are not answered by this source.","Note: the archived consolidated welfare-act-1996 art. 31sexies § 1 (passage p-8e9bd7ac6be1801242e271d9) shows the deletion of 'en dagelijks' and the new own-means paragraph but not the words 'bij elke aankomst en vertrek' added by art. 127, 2°. Read the official consolidation before relying on the resulting wording.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act art. 127; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: the Justel copy checkinatwork-amendment-royal-decree-2026-09-16 (art. 2, passage p-c603c4996ac6e7824e269587; art. 4, passage p-f546d0b63c25d6d5a5e07ee9; art. 8, passage p-58a882a36626cf89fd8e3060; Justel gives entry into force on 1 January 2027) has the same wording as the Gazette copy royal-decree-2026-09-16 (passages p-6300bf80eed500424e7432b0 to p-234af3c95525b1b18e73b4d0). From 1 January 2027 it deletes anticipatory registration from royal-decree-2014-02-11 art. 4, repeals art. 10 (advance registration for up to 31 calendar days, cancellable until the end of the day), the last sentence of art. 7, 4° (days of actual presence for an advance registration) and art. 11, 5°, limits art. 9 to immediate registration, and replaces art. 8, 6° by one registration time: the moment the sent data are recorded in the database, timestamped by the RSZ on receipt. The archived royal-decree-2014-02-11 lists this decree among its amendments (passage p-5c8b0733cd9f1733d8c4d5b7, articles 1, 4 and 7 to 11) but its text, updated to 19 December 2022, still shows the pre-2027 wording (e.g. art. 10, passage p-0b0c73c734c4188d398d4119). Current force not certified.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) lists two ways to register: by smartphone, through the employer's own app, through a QR code or web link from the employer leading to the 'Check in and out at work' online service, or directly in that service (sign-in with itsme or the MyGov app, for non-Belgians eIDAS or e-mail TOTP, with geolocation switched on); or automatically with a badge or another means chosen by the employer. hrpbw-advice-281-check-out-construction (passage p-d84646e9001b33a9e79f8fb3; opinion, not law) notes that, without advance registration, foreign workers may be unable to register when no registration device is on site because the mobile app was then technically not usable for them, and asks for formally fixed solutions. Whether each listed means meets the legal 'own means' and equivalent-method rules is not settled by these texts.","Cross-check 2026-12-08 (round I; advisory opinion, not law): nar-advice-2465-attendance-registration (passage p-8945046442ec80d69e8d90cc) reports the minister's representative explaining that IN and OUT registration must be in real time and that the measure is a presence-registration system, 'in no case' a working-time registration system. This supports keeping official attendance separate from Flie's internal time records; it is not law.","Cross-check 2026-12-08 (round J; parliamentary procedure page, not law): chamber-dossier-56k1378-programme-act-2026 (passage p-906b1be9578167fef9fab092) records bill 56K1378 (Constitution art. 74, unicameral procedure) filed on 23 February 2026, adopted by the Chamber on 28 May 2026 (adopted text, document 042 of 28 May 2026, passage p-19a2df14c5e5976405af3aaf), an Act dated 30 May 2026 and a Belgian Official Gazette date of 1 June 2026 (no. 119). This matches the Justel header of programme-act-2026 (passage p-5769e094b53bee7945bbdfe1: published 1 June 2026, number 2026003986, page 29687). The social affairs committee handled bill arts. 52 to 84 and 97 to 137 (passages p-9aa7146a99408c269974a09f and p-385192dfefd72be062971740: report 56K1378025 of 20 March 2026 and supplementary report 56K1378039 of 27 May 2026), but the page does not say which bill articles became Programme Act arts. 124 to 131, shows no sanction date, and none of the bill, reports or adopted texts is archived. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d; the page carries news items dated 30 July and 23 October 2026) and rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) say that IN and OUT registration for works in immovable property (except cleaning activities) and deliveries of ready-mix concrete applies from 1 April 2027 at places with works of at least EUR 500,000 excluding VAT, citing the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131; the employer page adds that an IN is registered on arrival and an OUT on leaving, that rest breaks need not be registered, and (passage p-0641e6d451465f0caf204963) that registration cannot be made in advance. rsz-catena-chain-declaration-faq (passage p-1955a1c739da6f80118266e8) also says the 'Catena' chain declaration and 'Check in and out at work' services are used for these works from 1 April 2027. Contradiction: the employer page still gives 1 April 2027 in a version that also carries a news item of 23 October 2026, after royal-decree-2026-09-16 was published (Belgian Official Gazette of 25 September 2026), and does not cite that decree, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Ready-mix concrete is not named in welfare-act-1996, programme-act-2026 or vat-royal-decree-1-art-20 (search for 'stortklaar beton' and 'beton'); welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476) defines the site by reference to the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969. Current force not certified.","Cross-check 2026-12-09 (bill and committee report, not law; chamber-doc-56-1378-001-programme-act-bill passages p-a8a14273babcb505c25b2b92 to p-2581362294fd5a9cb9698cb4, chamber-doc-56-1378-024-report-social-affairs-arts-116-129 passage p-c12e24d6e0c8322a89a29c04): this answers in part the round J statement that the bill and reports are not archived. Programme Act arts. 124 to 131 were bill arts. 116 to 123 (arts. 120 to 127 in the committee text, document 028, according to council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-47238a5ef17df6a6de24514b). The Dutch bill wording equals the adopted wording and the committee adopted the articles in first reading without amendment. Documents 028, 037 and 042 are not archived, so the renumbering rests on the identical wording and that footnote.","Cross-check 2026-12-09 (Council of State advice and Justel annotation, not law; council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-4507aefd9b2661495eef0229, programme-act-2026-05-30-justel passage p-be6a3e9112b235e881d88834): the draft decree left its own commencement to the King 'at the latest 1 January 2027'; the Council advised that the decree should itself bring title 6, chapter 1 into force if that was intended, which royal-decree-2026-09-16 art. 8 does, and Justel lists that decree as bringing arts. 124 to 131 into force. This confirms the 1 January 2027 chain only: rsz-checkinatwork-citizen-page (passage p-52ae50679d4e47da7d307aef) repeats 1 April 2027, no archived legal text sets that date, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-09 (bill memorandum, not law; chamber-doc-56-1378-001-programme-act-bill passages p-cc1ac5656cb7c8a297212a25 and p-976cc57040869f2d6e6edf55): the memorandum says the repealed § 3 of art. 31sexies is the possibility to register from a place other than the site, which answers the exception line as to intent. On 'own means' it says the worker registers himself with means supplied by the employer 'such as a QR code or another method', that an employer who met his duties is not answerable for a worker's forgetting, error or refusal, and that no smartphone need be supplied. Unsettled: this is intent; no archived legal text decides whether an employer's own automated system satisfies the last paragraph of § 2.","Cross-check 2026-12-10 (Chamber documents, not law): documents 028, 037 and 042 are now saved. The committees' text of 24 March 2026 numbers these articles 120 to 127, e.g. 'Art. 120 (vroeger art. 116)' and 'Art. 127 (vroeger art. 123)' (chamber-doc-56-1378-028-programme-act passages p-ba78e2352a76c81c55d616b5, p-cb44ecb4c44de587c634eb50). The articles adopted by the plenary on 13 May 2026 number them 124 to 131, with art. 127 amending art. 31sexies and art. 131 'uiterlijk op 1 januari 2027' (chamber-doc-56-1378-037-programme-act passages p-914fac6da5567091655ebe45, p-bd0c073cea51febdf0b6e8d7, p-f887ed027998d82e15101e1b). The text adopted by the plenary on 28 May 2026 is declared the same as document 037 (chamber-doc-56-1378-042-programme-act passages p-e091353a0742cc48be5c0d4f, p-40b6675f27f00833f4424f83). This completes the chain from bill to Act that the line above based on the wording and a footnote; it changes no rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"1° in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;\n2° paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e4","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e5","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e6","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"zijn aanwezigheid op de bouwplaats te registreren"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro"},{"id":"e14","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5","e3","e6"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Programme Act or royal decree; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671

- inputSha256: `4ef97ad34b6d2c584ea5b09c3b96f1ec88791438366cbadfae4a3e9e56f4abe6`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ad905c393986f0d45cd5eb2a (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-a792a34fd0ee9a642ae00192 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-bb504f31844c5e543656951d (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ad3dd370d3d3247276fb08da (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-3f85075ccbcc845fba606b21 (context), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-ec2a97bdb748174022b82a5f (context), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-2fea856a8efd63c1e9953b6a (cited), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-e96aedb375b630bf67c4a753 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671","kind":"financial","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 7 to 9, and ministerial decree of 31 March 2022, art. 4: a premium is granted only if it reaches at least €250 per application; it is capped at €200,000 per residential building for façade works and works on common parts, €50,000 per dwelling for private parts only, and 90 % of the invoiced amount of eligible works; once a cap is reached, or for identical works already subsidised, no new premium for ten years from the last award","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-a792a34fd0ee9a642ae00192","quote":"Art. 7. Er wordt een tegemoetkoming door het Gewest toegekend wanneer het bedrag van de premie minstens 250 EUR per aanvraag bedraagt."},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-a792a34fd0ee9a642ae00192","quote":"Voor eenzelfde woning of voor huisvesting bestemd gebouw kunnen meerdere premieaanvragen worden ingediend voor zover het bedrag van de premie voor elke aanvraag het hierboven genoemde minimum haalt, zonder dat evenwel het totaalbedrag van deze aanvragen hoger ligt dan de maximumbedragen die in artikel 8 worden voorzien."},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-bb504f31844c5e543656951d","quote":"Art. 8. De premies worden toegekend voor een bedrag van maximaal 200.000 EUR per voor huisvesting bestemd gebouw, voor de gevelverfraaiingswerken en voor de renovatiewerken aan de gemeenschappelijke delen van het genoemde gebouw."},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-bb504f31844c5e543656951d","quote":"Wanneer de aanvraag enkel private delen betreft, worden de premies toegekend voor een bedrag van maximaal 50.000 EUR per woning."},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-bb504f31844c5e543656951d","quote":"Het toegekende premiebedrag mag niet meer dan 90 % bedragen van het gefactureerde bedrag voor de werken die in aanmerking komen voor de premie, op basis van de lijst die in artikel 6 wordt bedoeld."},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-bb504f31844c5e543656951d","quote":"Wanneer de maximumbedragen, bepaald in lid 1 en in lid 2, worden bereikt per woning of per voor huisvesting bestemd gebouw, al naargelang, kan deze woning of dit gebouw niet opnieuw een premie genieten met toepassing van dit besluit vóór een termijn van tien jaar is verstreken vanaf de mededeling van de beslissing tot toekenning van de laatste premie zelfs niet voor andere werken dan die waarvoor de premie is toegekend."},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ad3dd370d3d3247276fb08da","quote":"Art. 9. Wanneer de woning of het voor huisvesting bestemde gebouw reeds een premie heeft genoten op grond van dit besluit voor de realisatie van in aanmerking komende werken, opgenomen in de lijst bedoeld in artikel 6, kan deze woning of dit gebouw niet opnieuw een premie genieten met toepassing van dit besluit voor werken die identiek zijn aan die waarvoor een premie werd toegekend, vóór een termijn van tien jaar is verstreken vanaf de mededeling van de beslissing tot toekenning van de laatste premie, zelfs als de voorziene maximumbedragen niet werden bereikt."},{"id":"e8","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-2fea856a8efd63c1e9953b6a","quote":"Art. 4. De premie wordt toegekend binnen de limieten, voorzien in de artikelen 7 tot 9 van het besluit van de Regering."}],"actor":{"text":"The Brussels-Capital Region, through the minister, grants the premium to the applicant within these limits.","evidenceIds":["e1","e8"]},"action":{"text":"A regional premium is granted only when it reaches at least €250 per application, within the caps per building, per dwelling and as a share of the invoiced amount.","evidenceIds":["e1","e3","e4","e5","e8"]},"conditions":[{"text":"Several applications for the same dwelling or building are possible if each reaches the minimum and their total stays under the caps of art. 8.","evidenceIds":["e2"]}],"exceptions":[{"text":"Once a cap is reached, the dwelling or building cannot receive a new premium under the decree for ten years from notification of the last award, even for other works; for works identical to subsidised works the ten-year bar applies even if the caps were not reached.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Ten-year bar counted from notification of the decision awarding the last premium.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Minimum €250 per application; €200,000 per residential building (façade and common parts); €50,000 per dwelling (private parts only); at most 90 % of the invoiced amount of eligible works.","evidenceIds":["e1","e3","e4","e5"]}],"limitations":["Packages rq-b9db0ce0afa8444e974dcd48767d5ed5 (arts. 7 to 11) and rq-8f676db48a6d76a0a3ac036e2de0d17b (ministerial decree art. 4, p-877a2bdfdf8a2e9c6a963d84). The income categories of arts. 10 and 11 (above €75,100; up to €75,100; up to €37,600, indexed each 1 January, with increases for households) were read and are not part of this proposition because they concern the applicant's personal situation.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The amounts per item are in annex I of the ministerial decree (see the separate proposition); this proposition gives no per-item amount. The €250 minimum is a premium amount, not an invoice amount.","For Flie: These caps explain to the office why a customer's premium may be lower than expected; Flie must not compute or promise an amount. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022, brussels-renovation-premiums-ministerial-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-782921fa-5c10-438d-88d8-d56db802b165

- inputSha256: `ac19401b65b6f2ab2c95e3de260e68143382b727290bf852134f51fabdb67c18`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-a5c02a53b0956e89903ab160 (context), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-bda9d45306e4d12c85296386 (cited), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-08f32c555bfc83e0976bd752 (context), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-63fa0090aa5162e2e4606369 (context), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-aac350a3c15274b360242bed (cited), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-925e933f84ac7e472e71422a (cited), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-ec2a97bdb748174022b82a5f (cited), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-2fea856a8efd63c1e9953b6a (context), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-e96aedb375b630bf67c4a753 (context), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-7ed3481b536857cf43c67f14 (cited), brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12/p-693b56b87feb1f960679ed78 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ec6b8df7f930f294fb64c300 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ad905c393986f0d45cd5eb2a (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-a792a34fd0ee9a642ae00192 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-782921fa-5c10-438d-88d8-d56db802b165","kind":"reference","title":"Brussels ministerial decree of 31 March 2022 executing the RENOLUTION premium decree, arts. 1 to 3 and annex I, with art. 6 of the government decree: the detailed list of eligible renovation and façade works, the permitted technical processes and materials, and the factors per item for the regional contribution (varying with the applicant's income category) are set by the minister in annex I, which the saved Justel text does not reproduce (image, amended with effect from 1 January 2023)","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-bda9d45306e4d12c85296386","quote":"31 MAART 2022. - Ministerieel besluit houdende de uitvoering van het besluit van de Brusselse Hoofdstedelijke Regering van 31 maart 2022 betreffende de toekenning van premies voor de verbetering van het woonmilieu(NOTA : Raadpleging van vroegere versies vanaf 08-06-2022 en tekstbijwerking tot 20-01-2023)"},{"id":"e2","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-aac350a3c15274b360242bed","quote":"Verder dient te worden verwezen naar de definities, bepaald in artikel 1 van het besluit van de Regering."},{"id":"e3","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-925e933f84ac7e472e71422a","quote":"Art. 2. De werkzaamheden voor de renovatie of de verfraaiing van de gevels die in aanmerking komen voor een premie voor de verbetering van het woonmilieu, conform artikel 5 van het besluit van de Regering, worden opgesomd in bijlage I bij dit besluit."},{"id":"e4","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-925e933f84ac7e472e71422a","quote":"Bijlage I bij dit besluit beschrijft de subsidieerbare werken en verduidelijkt de toegelaten technische procedés en eventueel de toegelaten materialen."},{"id":"e5","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-ec2a97bdb748174022b82a5f","quote":"Art. 3. Bijlage I bij dit besluit verduidelijkt de factoren waarmee rekening dient te worden gehouden, naargelang de posten van de subsidieerbare werken, om het bedrag te bepalen van de gewestelijke tegemoetkoming die kan worden toegekend aan de aanvragers van een premie voor de verbetering van het woonmilieu, conform de artikelen 7 tot 11 van het besluit van de Regering, voor de uitvoering van de hoger genoemde werken."},{"id":"e6","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-ec2a97bdb748174022b82a5f","quote":"De gewestelijke tegemoetkoming varieert naargelang de inkomenscategorie van de aanvrager(s) op het moment van de indiening van de aanvraag, conform de artikelen 10 en 11 van het besluit van de Regering."},{"id":"e7","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-7ed3481b536857cf43c67f14","quote":"(Beeld niet opgenomen om technische redenen, zie B.St. van 08-06-2022, p. 49003)"},{"id":"e8","sourceId":"brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12","passageId":"p-7ed3481b536857cf43c67f14","quote":"<MB 2022-12-19/12, art. 1, 002; Inwerkingtreding : 01-01-2023>"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ad905c393986f0d45cd5eb2a","quote":"Art. 6. De gedetailleerde lijst van de werken die voor de premie in aanmerking komen, van de toegestane werkwijzen en materialen, evenals van de prijzen die voor de berekening van de financiële tegemoetkoming in aanmerking worden genomen, worden bepaald door de Minister."}],"actor":{"text":"The minister responsible for urban renewal, who sets the list under art. 6 of the government decree.","evidenceIds":["e9","e3"]},"action":{"text":"Annex I to the ministerial decree lists the eligible works, the permitted technical processes and, where relevant, materials, and the factors per item of works used to determine the regional contribution.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The contribution varies with the applicant's income category at the time of the application; the definitions of the government decree apply.","evidenceIds":["e6","e2"]},{"text":"The Justel copy does not reproduce the annex; it is an image published in the Belgian Official Gazette of 8 June 2022, p. 49003.","evidenceIds":["e7"]}],"timing":[{"text":"The annex was amended by the ministerial decree of 19 December 2022, in force 1 January 2023; the Justel text is updated to 20 January 2023.","evidenceIds":["e8","e1"]}],"limitations":["Package rq-8f676db48a6d76a0a3ac036e2de0d17b. Passages read: title, arts. 1 to 4 and 6 and the annex heading (p-4b9ab2f99df25a4afd4e357b, p-7a57be82fa627a1018f7f017, p-8d8d75781dbdfd3d8234e78f, p-a84c1d2fce5e5f0b27d73bc5, p-e3bb7485f8f2d0188dd668c7, p-877a2bdfdf8a2e9c6a963d84, p-8c59d43c85a7add9c3b054de); art. 6 of the government decree (p-86530983e21e2754763fcb80, package rq-b9db0ce0afa8444e974dcd48767d5ed5).","Source: Justel consolidated Dutch text of the ministerial decree of 31 March 2022 (published 8 June 2022), text updated to 20 January 2023. The annex is an image the copy does not contain ('Beeld niet opgenomen'); the project holds a separate copy, brussels-renovation-premiums-annex-1-2023 (Gazette page images of annex I from 1 January 2023), which was not read for this proposition. The Justel list of implementing decrees of the government decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only this ministerial decree and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023); no ministerial decree published after January 2023, and so no later replacement of annex I, is listed as of that date. The source register records that the current Justel page of this ministerial decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree not yet linked by Justel cannot be ruled out, and whether the scheme still accepts applications was not verified; no source read says so.","For Flie: Any list of eligible works or technical requirements shown to the office must come from the current annex with its version, never from this proposition. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022, brussels-renovation-premiums-ministerial-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-93840ebb-18f3-471a-9239-648fb316e55e

- inputSha256: `4900dda479a0062e78c04f925892c68ec20b863cd86bdb7c7feed6ed9429493b`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-ac6a5c83c6e711fb917beb0c (context), rva-infoblad-e21-construction-economic/p-dbe8f50729c751c6e899bbb3 (cited), rva-infoblad-e21-construction-economic/p-87ed820d177a7af60da274bc (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-88dc21c9f1afd68c8a069119 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), rva-infoblad-e21-construction-economic/p-49882846ac00eaedca2f03d0 (cited), rva-infoblad-e21-construction-economic/p-3019e6e016934a4af25ffb6e (cited), rva-infoblad-e21-construction-economic/p-2f273a14f3dcaf03d81b62f5 (context), rva-infoblad-e21-construction-economic/p-69425b5636551174b110db5d (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (cited), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93840ebb-18f3-471a-9239-648fb316e55e","kind":"obligation","title":"RVA guidance (E21), not law: in its paper-card section, which it limits to the transition (to 30 June 2025) and to PC 327 employers, E21 tells an employer hiring a worker who uses the electronic control card eC3.2 to state the dummy numbers 1212 (month of hiring) and 1313 (following month) in the DIMONA declaration; the practice after the transition is unknown","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-dbe8f50729c751c6e899bbb3","quote":"Opmerking: indien de werknemer gebruik maakt van een elektronische controlekaart eC3.2, dan vermeldt u in de DIMONA-aangifte voor de maand van indiensttreding en de volgende maand de volgende dummy nummers: nummer 1212 (voor de maand van indiensttreding) en nummer 1313 (voor de daaropvolgende maand)."},{"id":"e2","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ad82bdd618fcca0120e2e2fd","quote":"paragraaf 4 wordt opgeheven."},{"id":"e3","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-3019e6e016934a4af25ffb6e","quote":"Maandelijks afleveren van een controlekaart C3.2A-bouw aan de arbeiders (alleen onder de twee bovengenoemde uitzonderingen)"},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:"},{"id":"e6","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren."},{"id":"e7","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers."},{"id":"e8","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;"}],"actor":{"text":"Construction (PC 124) employer hiring a manual worker who uses the electronic control card eC3.2, as addressed by RVA leaflet E21 within its section on monthly delivery of paper control cards C3.2A-bouw, which the leaflet limits to its two exceptions: the transition (paper cards until 30 June 2025 at the latest) and PC 327 employers (a joint committee other than PC 124). For a PC 124 employer after the transition, E21 gives no applicable instruction.","evidenceIds":["e1","e4","e5","e6","e7"]},"action":{"text":"States in the DIMONA declaration, for the month of hiring and the following month, the dummy numbers 1212 (month of hiring) and 1313 (following month).","evidenceIds":["e1"]},"conditions":[{"text":"E21 places the remark in the section headed 'monthly delivery of a control card C3.2A-bouw to the workers (only under the two above-mentioned exceptions)'; the two exceptions are the transition, under which paper cards could be delivered until 30 June 2025 at the latest, and employers under PC 327 (sheltered-work companies), which may continue indefinitely.","evidenceIds":["e1","e4","e5","e6","e7"]},{"text":"The binding transition: art. 7, § 2 and § 3, of the royal decree of 9 July 2024 keeps arts. 71, 71ter, 137, 138bis and 154 of the unemployment royal decree in their earlier version, on conditions, until 30 June 2025; art. 7, § 4, lets the Minister replace that date with one no later than 31 December 2025. Whether the Minister did so is not shown by an archived text.","evidenceIds":["e8","e9"]},{"text":"The DIMONA royal decree of 5 November 2002, art. 5, 1°, still requires a PC 124 employer to state the numbers of the cards referred to in art. 137, § 4, second paragraph, of the unemployment royal decree; art. 137, § 4, was repealed by art. 3, 4°, of the royal decree of 9 July 2024, in force 1 January 2025. Whether DIMONA still requires card numbers, or these dummy numbers, after the transition is not shown by an archived binding text and is unknown.","evidenceIds":["e10","e11","e2","e3"]}],"limitations":["Split in LR5 from lk-e632ade7-0feb-42ef-800d-b927f381e9c9; passages: p-dbe8f50729c751c6e899bbb3, p-3019e6e016934a4af25ffb6e and p-49882846ac00eaedca2f03d0 (leaflet E21, guidance), p-ad82bdd618fcca0120e2e2fd and p-65314ef2051f38a3b72de3a2 (royal decree of 9 July 2024, arts. 3 and 7), p-9da2fa795c9dced0061bb348 (DIMONA royal decree 2002, art. 5).","Guidance only: RVA leaflet E21 (rva-infoblad-e21-construction-economic, archived update of 18 March 2025) is administrative guidance (INSTRUCTION), not law. The dummy numbers are an RVA/DIMONA practice; their legal basis was not found and is unknown. The DIMONA royal decree's card-number item for PC 124 employers and its link to the repealed art. 137, § 4, are recorded in lk-e4957e58-817e-4dd6-b01e-abfd13b62785, which leaves open whether the item still applies.","Currency: the archived E21 update (18 March 2025) predates the end of the transition and gives the dummy numbers only inside its paper-card section limited to the transition and PC 327; it does not show that the practice continues for PC 124 employers. The current RSZ/ONSS DIMONA instructions and technical glossary were not checked; the practice after the transition is unknown (possibly historical).","For Flie: Flie does not file DIMONA declarations; this is context for the company or its social secretariat. Never report a DIMONA as accepted without the institution's positive confirmation.","LR5 improvement 2026-12-16: split from lk-e632ade7-0feb-42ef-800d-b927f381e9c9 after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) found this possibly current DIMONA practice mixed into an obsolete paper-card obligation; recorded on its own with its currency left open.","LR5 improvement 2026-12-16: after the blind final reviews (run-lr5-opus-w14-g4-fa and -fb, package lp-e0c29ee9c42f0218756415a9), limited the title, actor and conditions to E21's paper-card section (transition to 30 June 2025, at the latest 31 December 2025 under art. 7, § 4, of the royal decree of 9 July 2024, and PC 327), marked the practice after the transition as unknown, dropped the reading that the 2025 update shows currency, and cited the DIMONA royal decree of 5 November 2002, art. 5, 1°, directly.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-e632ade7-0feb-42ef-800d-b927f381e9c9","evidenceIds":["e1"],"note":"Atomic successor: the DIMONA dummy-number practice for eC3.2 users (guidance E21)."}]}
```

## lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff

- inputSha256: `fdbb9ce8f964bd5989ae6e9cf24c42e50c727d617d4ffda2c2cd35790d1cf09d`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-1f87f3b7bbd76c898f012216 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ec6b8df7f930f294fb64c300 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ad905c393986f0d45cd5eb2a (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-76b52eb2522bfce55221e04d (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-cdf145c3b50c9513fd2d00ef (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-4b7c312e6ac4afeb086f5092 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-a792a34fd0ee9a642ae00192 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff","kind":"financial","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 1, 10°, 19° and 20°, 5, 6 and 13, 1°, a): only works on a dwelling or residential building in the Brussels-Capital Region built at least ten years before the year of application qualify, for works on the minister's list (renovation or façade embellishment), and only if the necessary authorisations, including planning permits, were obtained before the works were carried out and before the application; the file states the permit number where a permit is required","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ec6b8df7f930f294fb64c300","quote":"Art. 5. Kunnen worden gesubsidieerd:"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ec6b8df7f930f294fb64c300","quote":"uitgevoerd aan een woning, een voor huisvesting bestemd gebouw of een gevel van een woning of van een voor huisvesting bestemd gebouw dat werd gebouwd minstens 10 jaar voor het jaar van indiening van de premieaanvraag, en"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ec6b8df7f930f294fb64c300","quote":"- de werken waarvoor de noodzakelijke toelatingen, waaronder de stedenbouwkundige vergunningen, werden verkregen voorafgaand aan hun uitvoering en aan de indiening van de premieaanvraag."},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"a) hetzij vanaf de openbare ruimte zichtbaar is;"},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;"},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit."},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ad905c393986f0d45cd5eb2a","quote":"Art. 6. De gedetailleerde lijst van de werken die voor de premie in aanmerking komen, van de toegestane werkwijzen en materialen, evenals van de prijzen die voor de berekening van de financiële tegemoetkoming in aanmerking worden genomen, worden bepaald door de Minister."},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning."},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"c) en dat, in beide gevallen, mandelig is."}],"actor":{"text":"The premium applicant (customer); the condition concerns the works the contractor carries out for that customer.","evidenceIds":["e1"]},"action":{"text":"Works are eligible only if they are on the minister's list and are carried out on a dwelling or residential building in the Brussels-Capital Region built at least ten years before the year of the application, mainly used as a main residence after the works.","evidenceIds":["e1","e2","e4","e9"]},"conditions":[{"text":"The necessary authorisations, including planning permits, were obtained before the works were carried out and before the application was filed.","evidenceIds":["e3"]},{"text":"Where the works require a prior planning permit, the application states that and gives the number of the permit obtained.","evidenceIds":["e10"]},{"text":"Façade-embellishment works concern the façades of a dwelling or residential building that is either visible from the public space or set back at most twelve metres from the boundary with the public road, and that in both cases is 'mandelig' (art. 1, 19°, c), a cumulative element not interpreted here); renovation works are those on the minister's list.","evidenceIds":["e5","e6","e7","e11","e8"]},{"text":"For a building owned by forced co-owners, the building must be 80 % intended for housing.","evidenceIds":["e4"]}],"quantities":[{"text":"Building at least ten years old, counted to the year of application; façade set back at most 12 m; 80 % housing use for co-owned buildings.","evidenceIds":["e2","e7","e4"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: arts. 1 (10°, 19°, 20°), 5, 6 and 13; the list of works of art. 1, 20° continues in p-d73d8c1abccf90ba661c9214 (outside the batch, read: works for the regional planning regulation, quality improvement and energy saving).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","Art. 1, 19°, c) adds a third element ('en dat, in beide gevallen, mandelig is') whose meaning for a street façade is unclear in the extraction; it was not interpreted. The list of works is in annex I of the ministerial decree, see the separate proposition on that decree.","For Flie: A site that holds the planning permit number and its date could let the office see, before works start, whether the customer's premium file will have the permit reference it needs; Flie does not decide whether a permit is required. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b

- inputSha256: `4ce7a5e49a46c416017d71fd1f348df1a129ce55356dacf1dd5b4fcb0c066e62`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-7d015c0d07c0bb178c489deb (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-76b52eb2522bfce55221e04d (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-cdf145c3b50c9513fd2d00ef (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-4b7c312e6ac4afeb086f5092 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 1, 9°, and art. 13, 1°, c): the premium invoice is a detailed invoice in the applicant's name (or the owners' association's for common parts) by a qualifying contractor, showing the site address, date, number, contractor's name and legal form, VAT and enterprise number, bank account, address, exact description (quantity and type), unit price excluding VAT with discounts and transport costs, VAT rate, VAT amount, total price and delivery or service date; the application file holds the final invoice(s)","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7°, met vermelding van het adres van de werf en van:"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de datum van de factuur,"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het factuurnummer,"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn btw- en ondernemingsnummer,"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn rekeningnummer,"},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn adres,"},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,"},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het btw-tarief, toegepast op elke maatstaf van heffing,"},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het verschuldigde btw-bedrag,"},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"- de totaalprijs,"},{"id":"e13","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"- de datum van levering of prestatie;"},{"id":"e14","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend."}],"actor":{"text":"The contractor who invoices works for which the customer will request a Brussels housing-improvement premium; the invoice is filed by the applicant.","evidenceIds":["e1","e14"]},"action":{"text":"The invoice used for the premium is a detailed invoice drawn up by a qualifying contractor (art. 1, 7°) in the name of the applicant or, for works on common parts, of the owners' association, and states the site address and the listed items.","evidenceIds":["e1"]},"conditions":[{"text":"Items the invoice states: invoice date; invoice number; the contractor's name or company name and legal form; its VAT and enterprise number; its bank account number; its address; the exact description (quantity and type) of supplies, goods delivered or services; the unit price excluding VAT in euro with any cash discounts, reductions, price reductions, refunds and transport costs; the VAT rate applied to each taxable base; the VAT due; the total price; the date of delivery or service.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"The application file contains the invoice(s) with the final settlement (eindafrekening) of the eligible works the contractor carried out.","evidenceIds":["e14"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: art. 1, 9° (spanning p-e7e05102350ef088b88c1ff9 and p-7fdcfab887664b4c16f24c37) and art. 13, 1° (p-b615a1f53346bd45a10ce8a5).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","Several items overlap with the general VAT invoice rules; this decree adds the site address, the bank account and the unit price excluding VAT with discounts as items the administration checks. Whether a structured (electronic) invoice satisfies the item list in the same way was not examined. The register entry records the same list from an earlier reading.","For Flie: Flie could check, as a convenience warning in the office, that an invoice for a customer who said they will apply for this premium carries these items (for example the site address and unit prices excluding VAT), never block the invoice and never state that the premium will be granted. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-b7416d44-584d-437f-9a61-f2771ff3f5b0

- inputSha256: `679b8b4354420fc23478ce8d080b5943796d540d21e5466ec3ad1cc49ec057d2`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-5a389210ac93d9f16a609584 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ccac41594e081482f4162cf4 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-213d0c814d39bfa7e75a8428 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-92710b72635f8a116b59e7b8 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-4a026f504c1cd17a940e0196 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-a358e6789ae401e884607a95 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-402da4a6569cea385fe2eb03 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-dfb7c61f4431108ccd5db21c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7416d44-584d-437f-9a61-f2771ff3f5b0","kind":"obligation","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 13, 1°, d), and 18: the application file contains proof of payment of the final-settlement invoice(s), and the applicant must respect the legal limits on cash payments of the anti-money-laundering act of 18 September 2017","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"d) het bewijs van betaling van deze factuur/uren;"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ccac41594e081482f4162cf4","quote":"Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten."},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-4a026f504c1cd17a940e0196","quote":"HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-402da4a6569cea385fe2eb03","quote":"Art. 22. § 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-402da4a6569cea385fe2eb03","quote":"2° in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;"}],"actor":{"text":"The premium applicant, who pays the contractor's invoice.","evidenceIds":["e1","e2"]},"action":{"text":"The applicant proves payment of the invoice(s) with the final settlement and respects the rules limiting cash payments.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 18 sits in chapter VI, the obligations of the applicant or beneficiary; breaching those obligations is a ground for repayment under art. 22, § 1, 2°.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Packages rq-b9db0ce0afa8444e974dcd48767d5ed5 (arts. 13 and 18) and rq-77a0c518def60a451818e405419284ef (art. 22, p-bcac36058082b3e2378292b0, the repayment ground). The chapter VI heading stands at the end of the art. 16 passage (p-0e29c3f7fb9eea31432ed2f8).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The cash limit itself (in the act of 18 September 2017) was not read here; no amount is stated in this proposition. The duty falls on the applicant; the contractor's own duties under the same act were not examined.","For Flie: If the company records how an invoice was paid, a non-cash payment reference helps the customer prove payment; Flie must not advise a customer on cash limits. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3

- inputSha256: `49e89629c3115107fe77d4f25547aa325214b823dcb90b4a459e44bf8f966706`
- dependencyDigests: `{"lk-47f4364c-db3f-4846-b262-8988321a843c": "9c861f9aa6b17ed9d7bae0e02f98f476521bd4d6d4291dbb5e6b90c7b2629bac"}`
- passages: programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (cited), chamber-doc-56-1378-001-programme-act-bill/p-fd595d3102647f417149f456 (context), nar-advice-2465-attendance-registration/p-9f023fc84b0818ad77c1bd57 (context), nar-advice-2465-attendance-registration/p-e01b3160d1def5dbaedfc178 (cited), nar-advice-2465-attendance-registration/p-58e4d2110def396fa7989b29 (context), nar-advice-2465-attendance-registration/p-63a3770dc547214198422e5d (context), nar-advice-2465-attendance-registration/p-79e9124f888cb4daa6157adf (cited), nar-advice-2465-attendance-registration/p-ee8fc2c1e72eb88af9e1a09f (cited), nar-advice-2465-attendance-registration/p-ee04b3b8141936e8c30f75e0 (cited), nar-advice-2465-attendance-registration/p-4285dc389eb540e669b39235 (cited), nar-advice-2465-attendance-registration/p-d037e9c12335499c2a8986ae (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (context), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (cited), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), chamber-doc-56-1378-001-programme-act-bill/p-57fe24a02968b59a674e9171 (context), chamber-doc-56-1378-001-programme-act-bill/p-b44acee27e44d941da2e6c1a (cited), chamber-doc-56-1378-001-programme-act-bill/p-5a2801dc268be09cbf4422a3 (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8022941ba2ffba6aede46692 (context), rsz-ciao-who/p-14bea87936127c0c5b783a42 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (cited), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), social-penal-code-2010/p-66c5e3de4728d1292c11773a (context), social-penal-code-2010/p-621a99075fc591780ef6e9cc (cited), social-penal-code-2010/p-b1d77c0e52bdc7abce03cc72 (cited), social-penal-code-2010/p-1c642a0746a68a49f06dbb14 (cited), social-penal-code-2010/p-003709fc1eb89b6a2cc393ee (context), social-penal-code-2010/p-d8fab7e6a3a2eb27b5c68cf8 (cited), social-penal-code-2010/p-7743446fb593545aa5cde4f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c04c4ae6-ac75-4ca7-b766-ad290bb36ac3","kind":"reference","title":"From 1 January 2027 (legal default; RSZ guidance: 1 April 2027): readings, none of them law, of who bears responsibility for IN and OUT registration on construction sites; the explanatory memorandum puts it on the worker once the employer has met its obligations, the minister expects the employer to see to it that the worker complies, the National Labour Council was split on a shift of liability under Social Penal Code art. 132/1, and RSZ guidance puts it on both the enterprise and the person","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"1° in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;\n2° paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e5","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e6","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e7","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e8","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"zorgen dat zijn werknemer zich kan registreren. De"},{"id":"e9","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"werknemer zelf is verantwoordelijk voor de registratie"},{"id":"e10","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"zijn verplichtingen heeft voldaan, is hij niet verantwoor-"},{"id":"e11","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"delijk voor vergetelheden, fouten, of weigering van de"},{"id":"e12","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"werknemer om zich te registreren. Het is niet voorzien"},{"id":"e13","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-e01b3160d1def5dbaedfc178","quote":"Sociaal Strafwetboek zouden moeten leiden tot een overdracht van de verantwoor-"},{"id":"e14","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-79e9124f888cb4daa6157adf","quote":"De Raad was niet in staat een eenparig standpunt in te nemen over deze kwestie."},{"id":"e15","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ee8fc2c1e72eb88af9e1a09f","quote":"delijkheid, net als bij Checkin@work, hoofdzakelijk bij de werkgever blijft liggen."},{"id":"e16","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ee04b3b8141936e8c30f75e0","quote":"liggen. Daaruit blijkt een bewuste intentie om de verantwoordelijkheid te verleggen"},{"id":"e17","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-4285dc389eb540e669b39235","quote":"de praktijk evenwel niet toegepast: de administratieve boetes worden door de sociale"},{"id":"e18","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert."},{"id":"e19","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers."},{"id":"e20","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"dat de werkgever zijn werknemers een smartphone moet"},{"id":"e21","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e22","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro"},{"id":"e23","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"Ook de sancties voor de werkgever, zijn aangestelde of"},{"id":"e24","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-5a2801dc268be09cbf4422a3","quote":"lasthebber, blijven ongewijzigd. Het niet-naleven van de"},{"id":"e25","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-5a2801dc268be09cbf4422a3","quote":"bestraft met een sanctie van niveau 3 of 4 (art. 132 van"},{"id":"e26","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter"},{"id":"e27","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank"},{"id":"e28","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank."},{"id":"e29","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e30","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"schaft en de verantwoordelijkheid van de werkgever"},{"id":"e31","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"zal er in hoofdzaak in bestaan erop toe te zien dat de"},{"id":"e32","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"werknemer correct geïnformeerd is over de procedure"},{"id":"e33","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"en dat hij de registratieverplichting naleeft."},{"id":"e34","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn."},{"id":"e35","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-4285dc389eb540e669b39235","quote":"Die wijziging volstaat niet om een"},{"id":"e36","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-4285dc389eb540e669b39235","quote":"dat een volledige herformulering van de artikelen 31bis tot 31octies van de wet van"},{"id":"e37","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"Met een sanctie van niveau 3 wordt bestraft :"},{"id":"e38","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"10° de aannemer en onderaannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de"},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"artikelen 31ter, 31quater, § 1, tweede tot vierde lid en § 2, 31quinquies en 31sexies, § 2, tweede en derde lid en §"},{"id":"e40","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"11° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31sexies, § 2,"},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"eerste en derde lid, en § 3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;"},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"Voor de inbreuken bedoeld in het eerste lid, 9°, 10° en 11°, wordt de geldboete vermenigvuldigd met het aantal"},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een"},{"id":"e44","sourceId":"social-penal-code-2010","passageId":"p-d8fab7e6a3a2eb27b5c68cf8","quote":"Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van"}],"actor":{"text":"Enacted text from the 2027 rules (Welfare Act as amended by the Programme Act of 30 May 2026). (1) Contractors and subcontractors, art. 31quinquies: each ensures that the data of art. 31ter § 2, first paragraph, that relate to its own undertaking are actually and correctly registered and immediately forwarded to the database (first paragraph, as amended by art. 126); each that uses a subcontractor takes measures so that its co-contractor actually and correctly registers all data and forwards them to the database (second paragraph); each takes the measures needed so that each person entering the site on its instructions can register before entering or leaving it (third paragraph, as replaced by art. 126). (2) Each person presenting at the site, art. 31sexies § 1 as amended by art. 127: registers at each arrival and departure. (3) Registration means, art. 31sexies § 2: the employer is responsible for giving its workers a registration means compatible with the device used on the site (first paragraph); the project supervision in charge of the execution, the contractor or the subcontractor that uses a self-employed person is responsible for giving that person one (second paragraph). Where the means used on the site is the social security online application, each person must, by derogation from the preceding paragraphs of § 2, have a registration means himself (last paragraph, added by art. 127).","evidenceIds":["e26","e27","e28","e3","e1","e21","e29","e2"]},"action":{"text":"Records how texts that are not law read the division of responsibility under those duties. Explanatory memorandum to the Programme Act bill (doc 56-1378/001, preparatory), on art. 31sexies: the employer must ensure that its worker can register; the worker is responsible for registering; an employer that has met its obligations is not responsible for the worker's forgetting, errors or refusal; the employer need not provide a smartphone. The same memorandum says that the sanctions for the employer, its agent or representative stay unchanged and that breaches of the Welfare Act duties can be punished at level 3 or 4 (Social Penal Code art. 132). Committee report on the bill (doc 56-1378/024, preparatory): the minister says that the employer's responsibility will mainly consist of seeing to it that the worker is correctly informed of the procedure and complies with the registration duty. RSZ's Check in and out at work employer page (INSTRUCTION): responsibility lies both with the entrepreneur who puts someone to work and with the person who does the work. RSZ's page on who must register (INSTRUCTION): an employer, contractor or undertaking that has a contract with a client must ensure that its workers, subcontractors and subcontractors' workers are correctly registered. Liantis (SECONDARY): the obligation applies not only to employees but also to self-employed persons and subcontractors.","evidenceIds":["e8","e9","e10","e11","e12","e18","e19","e20","e23","e24","e25","e30","e31","e32","e33","e34"]},"conditions":[{"text":"Scope of the section: it applies to temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (Welfare Act art. 31bis § 2).","evidenceIds":["e22"]},{"text":"National Labour Council advice 2.465 of 21 October 2025 on the preliminary draft (preparatory, not law): the minister's representative explained that the amendments to Social Penal Code art. 132/1 should shift responsibility for non-compliance from the employer to the worker; the Council could not reach a unanimous position. Workers' members hold that criminal liability stays mainly with the employer, as under Checkin@work; employers' members see a deliberate shift to the worker and note that administrative fines under art. 132/1 are in practice still addressed to employers; they consider the words added by the draft insufficient to change that practice and ask for a full reformulation of arts. 31bis to 31octies.","evidenceIds":["e13","e14","e15","e16","e17","e35","e36"]},{"text":"Enacted sanctions exist on both sides. Social Penal Code art. 132 punishes with level 3 the contractor and subcontractor, their agent or representative, for a breach of, among others, art. 31quinquies (10°) and the employer, its agent or representative, for a breach of art. 31sexies § 2, first paragraph (11°); the fine is multiplied by the number of persons concerned, and level 4 applies where the breach caused a worker health damage or an accident at work. Art. 132/1 punishes with level 1 each person who presents himself on the site and does not register as art. 31sexies § 1 requires.","evidenceIds":["e37","e38","e39","e40","e41","e42","e43","e44"]}],"timing":[{"text":"The enacted duties apply from 1 January 2027 under the royal decree of 16 September 2026, art. 8, within the Act's limit of at the latest 1 January 2027; RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e5","e6","e4","e7"]}],"limitations":["Only the enacted text binds. The enacted wording of Social Penal Code art. 132/1 (Programme Act arts. 130 and 131) is recorded in lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8; the statutory duties are in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe (art. 31quinquies, art. 126) and lk-47f4364c-db3f-4846-b262-8988321a843c (art. 31sexies, art. 127), with the device duty in lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, the registered data in lk-57eb9e5f-8aba-4471-a767-051a1448963e and data access in lk-d952d541-6347-4755-81a0-72dac444becd. RSZ's practical IN and OUT guidance is in lk-967f1df8-7ac8-4563-b2f0-690eba381d53. Social Penal Code art. 132 is recorded in lk-2551526e-3b3f-4686-8dfe-486144fecdae. The preparatory and guidance readings do not remove the duties of art. 31quinquies: the memorandum does not say how its statement on forgetting, errors or refusal fits with the duty of each contractor to ensure that the data of its undertaking are actually and correctly registered. How liability is divided in a given case where a person does not register is not settled by a text read here.","The 2027 wording of art. 31sexies, § 1 ('bij elke aankomst en vertrek') is quoted from the Programme Act of 30 May 2026 itself; the archived consolidation of the Welfare Act shows the deletion of 'en dagelijks' but not the added words.","LR5 improvement 2026-12-10: created as a successor of lk-6f1e8371-5963-4952-b2ac-4af78d8e8180 for its 2027 statements on responsibility; RSZ's IN and OUT guidance it also carried is already recorded in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and is linked, not repeated. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the start defaults to 1 January 2027 (royal decree of 16 September 2026, art. 8); RSZ guidance gives 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc). The company's administrator sets the date it applies, recorded as its own unvalidated value.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6f1e8371-5963-4952-b2ac-4af78d8e8180","evidenceIds":["e9","e14"],"note":"Atomic successor for the preparatory and secondary readings of responsibility under the 2027 IN and OUT rules; the original mixed them with the Checkinatwork regime until 2026."},{"type":"DEPENDS_ON","target":"lk-47f4364c-db3f-4846-b262-8988321a843c","evidenceIds":["e1","e9"],"note":"The memorandum comments on art. 31sexies as amended by Programme Act art. 127, recorded there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e6","e4","e7"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the texts read; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cf46470c-d157-4830-8f2e-79ad40111020

- inputSha256: `30ae967eeebc6e2238122e366bc1404ad6dc1f342e8396da3631d5feee1a157c`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-7d015c0d07c0bb178c489deb (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-76b52eb2522bfce55221e04d (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-cdf145c3b50c9513fd2d00ef (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-1e0cab48fc74cf96af6b276b (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-92710b72635f8a116b59e7b8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf46470c-d157-4830-8f2e-79ad40111020","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 1, 4°, art. 13, 1°, e) and f), and art. 14: the contractor's attestation, on a model made available by the administration, completes the invoice with the techniques, methods and products used, their quantities and details per room or per m² of the works; the file also holds the attestation and, for façade works, photos of the street façade, and the administration may ask for further items such as a supplementary photo report","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"Attest van de aannemer: het attest opgemaakt door de aannemer zoals bepaald in 7°, waarvan een model door het bevoegd bestuur ter beschikking wordt gesteld, dat strekt tot de vervollediging van de informatie in de factuur zoals gedefinieerd in 9° en dat volgende inlichtingen bevat: de beschrijving van de technieken, van de methodes en van de gebruikte producten, evenals hun hoeveelheid en - per vertrek of per m2 - de details over de verschillende uitgevoerde werken;"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"e) het attest van de aannemer;"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"f) met betrekking tot de gevelverfraaiingswerken, relevante foto's die de uitgevoerde werken aan de straatgevel illustreren;"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-1e0cab48fc74cf96af6b276b","quote":"Art. 14. In ieder geval kan het bestuur in de loop van de procedure bijkomende elementen vragen, zoals een aanvullend fotoverslag, zodat het met volledige kennis van zaken een uitspraak kan doen."}],"actor":{"text":"The contractor who carried out the works draws up the attestation; the applicant files it with the application.","evidenceIds":["e1","e2"]},"action":{"text":"The contractor draws up an attestation, on a model the competent administration makes available, that completes the invoice with a description of the techniques, methods and products used, their quantity and, per room or per m², the details of the works carried out.","evidenceIds":["e1"]},"conditions":[{"text":"A complete application includes the contractor's attestation and, for façade-embellishment works, relevant photos of the works on the street façade.","evidenceIds":["e2","e3"]},{"text":"During the procedure the administration may ask for additional items, such as a supplementary photo report.","evidenceIds":["e4"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: art. 1, 4° (p-e7e05102350ef088b88c1ff9), art. 13 (p-b615a1f53346bd45a10ce8a5, p-38995dfabb56c1b9aa0070b3); art. 14 (p-d7e8b69c236978988e8886e9, outside the batch) read and cited as context.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The model attestation itself is not in the saved texts; its current version and fields must be taken from the administration (Urban.brussels / Brussels Environment) before any template is built. No deadline for the contractor to deliver the attestation is set in the passages read; the customer's 12-month application deadline (art. 12) makes it time-bound in practice.","For Flie: A job record could keep the products, quantities, rooms or m² and photos the company itself recorded, so the office can fill in the official model; Flie never signs or produces the attestation as if signed. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-ad905c393986f0d45cd5eb2a (cited by lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671, lk-782921fa-5c10-438d-88d8-d56db802b165, lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 6. De gedetailleerde lijst van de werken die voor de premie in aanmerking komen, van de toegestane werkwijzen en materialen, evenals van de prijzen die voor de berekening van de financiële tegemoetkoming in aanmerking worden genomen, worden bepaald door de Minister.
HOOFDSTUK IV. - Gewestelijke tegemoetkoming
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-a792a34fd0ee9a642ae00192 (cited by lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671, lk-782921fa-5c10-438d-88d8-d56db802b165, lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 7. Er wordt een tegemoetkoming door het Gewest toegekend wanneer het bedrag van de premie minstens 250 EUR per aanvraag bedraagt.
Voor eenzelfde woning of voor huisvesting bestemd gebouw kunnen meerdere premieaanvragen worden ingediend voor zover het bedrag van de premie voor elke aanvraag het hierboven genoemde minimum haalt, zonder dat evenwel het totaalbedrag van deze aanvragen hoger ligt dan de maximumbedragen die in artikel 8 worden voorzien.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-bb504f31844c5e543656951d (cited by lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671)

```text
Art. 8. De premies worden toegekend voor een bedrag van maximaal 200.000 EUR per voor huisvesting bestemd gebouw, voor de gevelverfraaiingswerken en voor de renovatiewerken aan de gemeenschappelijke delen van het genoemde gebouw.
Wanneer de aanvraag enkel private delen betreft, worden de premies toegekend voor een bedrag van maximaal 50.000 EUR per woning.
Het toegekende premiebedrag mag niet meer dan 90 % bedragen van het gefactureerde bedrag voor de werken die in aanmerking komen voor de premie, op basis van de lijst die in artikel 6 wordt bedoeld.
Wanneer de maximumbedragen, bepaald in lid 1 en in lid 2, worden bereikt per woning of per voor huisvesting bestemd gebouw, al naargelang, kan deze woning of dit gebouw niet opnieuw een premie genieten met toepassing van dit besluit vóór een termijn van tien jaar is verstreken vanaf de mededeling van de beslissing tot toekenning van de laatste premie zelfs niet voor andere werken dan die waarvoor de premie is toegekend.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-ad3dd370d3d3247276fb08da (cited by lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671)

```text
Art. 9. Wanneer de woning of het voor huisvesting bestemde gebouw reeds een premie heeft genoten op grond van dit besluit voor de realisatie van in aanmerking komende werken, opgenomen in de lijst bedoeld in artikel 6, kan deze woning of dit gebouw niet opnieuw een premie genieten met toepassing van dit besluit voor werken die identiek zijn aan die waarvoor een premie werd toegekend, vóór een termijn van tien jaar is verstreken vanaf de mededeling van de beslissing tot toekenning van de laatste premie, zelfs als de voorziene maximumbedragen niet werden bereikt.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-3f85075ccbcc845fba606b21 (context by lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671)

```text
Art. 10. § 1. De bedragen van de premies hangen af van de bedragen van het inkomen van de aanvrager(s), die in drie categorieën worden ingedeeld:
1° Inkomenscategorie I: wanneer het inkomen van de aanvrager(s) hoger is dan 75.100 EUR;
2° Inkomenscategorie II: wanneer het inkomen van de aanvrager(s) niet hoger is dan 75.100 EUR;
3° Inkomenscategorie III: wanneer het inkomen van de aanvrager(s) niet hoger is dan 37.600 EUR.
§ 2. De in dit artikel vermelde inkomsten worden afgerond naar het volgende honderdtal en elk jaar op 1 januari geïndexeerd op basis van de consumptieprijsindex van juni 2021 (basis 2004).
§ 3. De bedragen van de premies die overeenkomen met de inkomenscategorieën I, II en III worden vastgelegd door de Minister.
Voor de toepassing van de bedragen van de premies op basis van het inkomen, worden de sociale verhuurkantoren en de eigenaar/beheerder niet-bewoner die een huurcontract of een mandaatovereenkomst heeft gesloten met een sociaal verhuurkantoor, ingedeeld in de inkomenscategorie III.
Voor de toepassing van de bedragen van de premies op basis van het inkomen, worden de gedwongen eigenaars ingedeeld in de inkomenscategorie II.
Voor de toepassing van de bedragen van de premies op basis van het inkomen wordt de premieaanvrager die niet het bewijs van zijn inkomen heeft geleverd of die het bestuur niet conform artikel 13 van dit besluit toegang tot de desbetreffende gegevens heeft verschaft, ingedeeld in de inkomenscategorie I.
De gedwongen mede-eigenaars die een inkomen genieten dat tot categorie III behoort en die gedomicilieerd zijn in het voor huisvesting bestemde gebouw waarop de premieaanvraag betrekking heeft, kunnen, in het kader van elke premieaanvraag door hun vereniging van mede-eigenaars of hun syndicus, een bijkomende premie aanvragen, waarvan de proportie zal worden berekend op basis van het verschil tussen een tegemoetkoming met toepassing van inkomenscategorie II en een tegemoetkoming met toepassing van inkomenscategorie III, met een maximum van 750 EUR per woning, voor zover artikel 9 is nageleefd. De aanvraag voor een bijkomende premie moet uiterlijk 6 maanden na de beslissing tot toekenning van de overeenkomstige premie ten voordele van de vereniging van mede-eigenaars of van de syndicus ingediend worden.
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-ec2a97bdb748174022b82a5f (cited by lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671, lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Art. 3. Bijlage I bij dit besluit verduidelijkt de factoren waarmee rekening dient te worden gehouden, naargelang de posten van de subsidieerbare werken, om het bedrag te bepalen van de gewestelijke tegemoetkoming die kan worden toegekend aan de aanvragers van een premie voor de verbetering van het woonmilieu, conform de artikelen 7 tot 11 van het besluit van de Regering, voor de uitvoering van de hoger genoemde werken.
De gewestelijke tegemoetkoming varieert naargelang de inkomenscategorie van de aanvrager(s) op het moment van de indiening van de aanvraag, conform de artikelen 10 en 11 van het besluit van de Regering.
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-2fea856a8efd63c1e9953b6a (cited by lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671, lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Art. 4. De premie wordt toegekend binnen de limieten, voorzien in de artikelen 7 tot 9 van het besluit van de Regering.
HOOFDSTUK IV. - Slotbepalingen
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-e96aedb375b630bf67c4a753 (context by lk-52659ff9-cbbe-41f2-b40b-e1a578bf7671, lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Art. 5. Het huidige besluit treedt in werking op 31 maart 2022.
Het huidige besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding.
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-a5c02a53b0956e89903ab160 (context by lk-782921fa-5c10-438d-88d8-d56db802b165)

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
Dossiernummer : 2022033136
Naar boven
Naar boven
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-bda9d45306e4d12c85296386 (cited by lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Titel
2022032301
31 MAART 2022. - Ministerieel besluit houdende de uitvoering van het besluit van de Brusselse Hoofdstedelijke Regering van 31 maart 2022 betreffende de toekenning van premies voor de verbetering van het woonmilieu(NOTA : Raadpleging van vroegere versies vanaf 08-06-2022 en tekstbijwerking tot 20-01-2023)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 8 juni 2022
Nummer: 2022032301
bladzijde: 49002
Dossiernummer: 2022-03-31/36
Inwerkingtreding : 31 maart 2022
1 gearchiveerde versie
1 uitvoeringbesluit
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-08f32c555bfc83e0976bd752 (context by lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Inhoudstafel
HOOFDSTUK I. - Definities
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-63fa0090aa5162e2e4606369 (context by lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Tekst
HOOFDSTUK I. - Definities
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-aac350a3c15274b360242bed (cited by lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder `besluit van de Regering', het besluit van de Brusselse Hoofdstedelijke Regering van 31 maart 2022 van betreffende de toekenning van premies voor de verbetering van het woonmilieu.
Verder dient te worden verwezen naar de definities, bepaald in artikel 1 van het besluit van de Regering.
HOOFDSTUK II. - Subsidieerbare werken
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-925e933f84ac7e472e71422a (cited by lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Art. 2. De werkzaamheden voor de renovatie of de verfraaiing van de gevels die in aanmerking komen voor een premie voor de verbetering van het woonmilieu, conform artikel 5 van het besluit van de Regering, worden opgesomd in bijlage I bij dit besluit.
Bijlage I bij dit besluit beschrijft de subsidieerbare werken en verduidelijkt de toegelaten technische procedés en eventueel de toegelaten materialen.
HOOFDSTUK III. - Berekening van de premie
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-7ed3481b536857cf43c67f14 (cited by lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Art. 6. De minister bevoegd voor Stadsvernieuwing, wordt belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N1.Lijst van de subsidieerbare werken en van de gewestelijke tegemoetkoming
(Beeld niet opgenomen om technische redenen, zie B.St. van 08-06-2022, p. 49003)
Gewijzigd door:
<MB 2022-12-19/12, art. 1, 002; Inwerkingtreding : 01-01-2023>
```

### brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12 p-693b56b87feb1f960679ed78 (context by lk-782921fa-5c10-438d-88d8-d56db802b165)

```text
Handtekening
Brussel, 31 maart 2022.
R. VERVOORT
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-ec6b8df7f930f294fb64c300 (cited by lk-782921fa-5c10-438d-88d8-d56db802b165, lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 5. Kunnen worden gesubsidieerd:
- de werken zoals bedoeld in artikel 1, 19° en 20°, uitgevoerd aan een woning, een voor huisvesting bestemd gebouw of een gevel van een woning of van een voor huisvesting bestemd gebouw dat werd gebouwd minstens 10 jaar voor het jaar van indiening van de premieaanvraag, en
- de werken waarvoor de noodzakelijke toelatingen, waaronder de stedenbouwkundige vergunningen, werden verkregen voorafgaand aan hun uitvoering en aan de indiening van de premieaanvraag.
```

### rva-infoblad-e21-construction-economic p-ac6a5c83c6e711fb917beb0c (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Nominatieve Controlekaart C3.2A-BOUW / Constructiv
Vóór de aanvang van de maand geeft u aan de arbeider een controlekaart die u maandelijks van Constructiv ontvangt (nieuwe benaming vanaf 01.10.2016 voor FBZ-bouw). Het gaat om een nominatieve controlekaart C3.2A-bouw waarop uw identiteit en die van de arbeider en de betrokken maand vooraf zijn gedrukt.
Indien u de kaarten niet ontvangt (staking bij de post, verlies bij de post, verkeerd adres ...) of de zending onvolledig ontvangt, neem dan contact op met Constructiv zodat Constructiv u een nieuwe uitgifte van kaarten (duplicaat of heruitgifte) met dezelfde nummer kan toesturen.
Indien Constructiv u informeert dat een nieuwe kaart zal worden uitgegeven en toegestuurd, moet u zelf de kaart niet afleveren.
Constructiv levert ook genummerde controlekaarten C 3.2A af voor leerlingen die een opleiding in de bouw volgen, behalve voor IBO-contracten. Voor de maand van indiensttreding en de volgende maand levert de werkgever een niet-nominatieve kaart af (zie volgend punt), vanaf de derde maand ontvangt de werkgever nominatieve kaarten van Constructiv.
```

### rva-infoblad-e21-construction-economic p-dbe8f50729c751c6e899bbb3 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Niet-nominatieve Controlekaart C3.2A-BOUW / RVA
U ontvangt van Constructiv een beperkt aantal niet-nominatieve genummerde controlekaarten waarop uw identiteit is voorgedrukt.
Indien Constructiv u meedeelt dat ze geen nominatieve kaarten kan toesturen, levert u zelf een niet-nominatieve kaart af aan de arbeider, na de RVA hierover te hebben geïnformeerd.
U duidt vakje C aan, vermeldt de datum van afgifte van de kaart, identiteit van de werknemer en de maand en faxt of verstuurt per e-mail een fotokopie van de ingevulde kaart naar het werkloosheidsbureau van de RVA bevoegd voor de exploitatiezetel (of u deelt deze gegevens mee per fax, e-mail of aangetekende brief).
Indien u een nieuwe arbeider in dienst neemt, dan levert u een niet-nominatieve kaart af voor de maand van indiensttreding en de volgende maand. U duidt het vakje A aan, vermeldt de identiteit van de werknemer en de maand en u vermeldt de nummer van deze kaarten in de DIMONA-aangifte.
Indien de nieuwe arbeider reeds, via een vorige werkgever, in het bezit is van een kaart, dan levert u voor deze maand geen nieuwe kaart af maar dan vult u op deze kaart het vakje 'nieuwe werkgever' in en vermeldt u de nummer van deze kaart in de DIMONA-aangifte.
Opmerking: indien de werknemer gebruik maakt van een elektronische controlekaart eC3.2, dan vermeldt u in de DIMONA-aangifte voor de maand van indiensttreding en de volgende maand de volgende dummy nummers: nummer 1212 (voor de maand van indiensttreding) en nummer 1313 (voor de daaropvolgende maand).
Ingeval van verlies van de kaart door de werknemer of diefstal van de kaart, levert u eveneens aan de arbeider een niet-nominatieve kaart af, geldend als duplicaat, na de RVA hierover te hebben geïnformeerd (zie verder).
U kunt eveneens blanco controlekaarten C3.2A-BOUW / RVA bekomen bij het werkloosheidsbureau indien u (nog) niet in het bezit bent van niet-nominatieve kaarten afgeleverd door Constructiv (bijv. indien u pas gestart bent als werkgever of indien Constructiv u niet tijdig niet-nominatieve kaarten heeft kunnen bezorgen. U moet dan contact opnemem met Constructiv zodat zij u de kaarten zo snel mogelijk kunnen bezorgen.
```

### rva-infoblad-e21-construction-economic p-87ed820d177a7af60da274bc (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Wie levert de controlekaart C 3.2A-bouw af voor arbeiders uitzendkrachten?
Het uitzendkantoor erkend om activiteiten uit te voeren in de bouwsector, levert de controlekaart C3.2A-bouw af aan de arbeider uitzendkracht. Het uitzendkantoor ontvangt semi-nominatieve kaarten van het Constructiv. Deze kaarten zijn voorgedrukt, met de naam van het uitzendkantoor, maar zonder de naam van de arbeider of de maand. Het uitzendkantoor overhandigt een kaart aan de arbeider uitzendkracht die nog niet in het bezit is van een kaart, na de identiteit van de arbeider uitzendkracht en de betrokken maand te hebben ingevuld. Rekening houdend met de tewerkstellingsperspectieven, overhandigt het uitzenkantoor een kaart voor de lopende maand, of voor de lopende maand en de volgende maand.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-88dc21c9f1afd68c8a069119 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 4. In artikel 138bis, § 1, van het hetzelfde besluit, vervangen bij het besluit van 20 januari 2017 en gewijzigd bij de koninklijke besluiten van 22 oktober 2017 en 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "artikel 137, § § 1, 2 en 4" vervangen door de woorden "artikel 137, § § 1 en 2";
2° in het tweede lid wordt de bepaling onder 1° opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### rva-infoblad-e21-construction-economic p-49882846ac00eaedca2f03d0 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Uitzondering
In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:
Indien u gebruik maakt van de overgangsregeling, zoals uitgelegd in het infoblad E2/T2 - Overgangsregeling, kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren.
Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers. Indien u een maatwerkbedrijf bent en verder gebruik maakt van de papieren controlekaart C3.2A, kunt u voor uw doelgroepwerknemers aan de RVA een afwijking vragen op de reglementaire procedure voor het bijhouden van de papieren controlekaart C3.2A-tijdelijke werkloosheid. U kunt deze afwijking aanvragen door gebruik te maken van het formulier Aanvraag-Afwijking-C3.2A-Maatwerkbedrijf.
```

### rva-infoblad-e21-construction-economic p-3019e6e016934a4af25ffb6e (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Maandelijks afleveren van een controlekaart C3.2A-bouw aan de arbeiders (alleen onder de twee bovengenoemde uitzonderingen)
```

### rva-infoblad-e21-construction-economic p-2f273a14f3dcaf03d81b62f5 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Wanneer en hoe levert u de controlekaart C3.2A-BOUW af?
```

### rva-infoblad-e21-construction-economic p-69425b5636551174b110db5d (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Principe
Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen.
Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen.
Vanaf de eerste werkloosheidsdag moet de werknemer de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende. Zo moet de arbeider o.a. (vóór de aanvang van de arbeid) alle arbeidsprestaties vermelden die hij verricht voor zichzelf of voor een derde, alsook de ziektedagen, de vakantiedagen en de niet-gepresteerde dagen gedekt door loon.
Op het einde van de maand moet de arbeider de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling (HVW,SYNOVA, ACV, ABVV) en de verzending bevestigen.
Voor meer uitleg over de elektronische controlekaart, zie het infoblad E74 (“De elektronische controlekaart eC3.2”).
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :
1° het nummer waaronder de werkgever is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4° van het koninklijk besluit van 18 december 1996 houdende maatregelen met het oog op de invoering van een sociale identiteitskaart ten behoeve van alle sociaal verzekerden, met toepassing van de artikelen 38, 40, 41 en 49 van de wet van 26 juli 1996 houdende de modernisering van de sociale zekerheid en tot vrijwaring van de wettelijke pensioenstelsels of, bij ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;
3° het nummer van de sociale identiteitskaart, bedoeld in artikel 2, derde lid, 7°, van voormeld koninklijk besluit van 18 december 1996;
4° de datum van indiensttreding van de werknemer;
5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;
6° in voorkomend geval, de datum van uitdiensttreding van de werknemer;
7° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-1f87f3b7bbd76c898f012216 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 4. Mogen geen aanvraag indienen tot een premie of geen premie genieten:
1° de huisvestingsmaatschappijen zoals bepaald in artikel 1, 17° ;
2° de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest;
3° de gemeentelijke en gewestelijke grondregieën;
4° de gemeenten;
5° de openbare centra voor maatschappelijk welzijn;
6° de collectieve verblijven (zoals internaten en studentenkamers die eigendom zijn van een universiteit), behalve welke door een SVK voor studenten worden omkaderd, de bejaardentehuizen, rusthuizen, rust- en verzorgingstehuizen, evenals de homes en de gebouwen met een gelijkaardige functie;
7° de federale, gewestelijke, communautaire, Europese, internationale of supranationale overheidsdiensten.
HOOFDSTUK III. - Subsidieerbare werken
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-76b52eb2522bfce55221e04d (cited by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff, lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-cf46470c-d157-4830-8f2e-79ad40111020)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1° Bevoegd bestuur: hetzij het bestuur dat bevoegd is voor Stadsvernieuwing, hetzij het bestuur dat bevoegd is voor Energie, afhankelijk van het type aanvrager en van het type premie zoals bepaald door de bevoegde Minister(s);
2° Sociaal verhuurkantoor (SVK): vereniging zoals bedoeld in de artikelen 120 en volgende van de Brusselse Huisvestingscode. Onder deze definitie vallen ook de Sociale verhuurkantoren voor studenten (SVKS);
3° Vereniging van mede-eigenaars: vereniging, bedoeld in artikel 3.86 van boek 3 van het burgerlijk wetboek, dit wil zeggen de rechtspersoonlijkheid die een geheel van gedwongen mede-eigenaars kan aannemen voor het beheer van het gebouw;
4° Attest van de aannemer: het attest opgemaakt door de aannemer zoals bepaald in 7°, waarvan een model door het bevoegd bestuur ter beschikking wordt gesteld, dat strekt tot de vervollediging van de informatie in de factuur zoals gedefinieerd in 9° en dat volgende inlichtingen bevat: de beschrijving van de technieken, van de methodes en van de gebruikte producten, evenals hun hoeveelheid en - per vertrek of per m2 - de details over de verschillende uitgevoerde werken;
5° Gedwongen mede-eigenaars: mede-eigenaars, bedoeld in artikel 3.78 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen die een kavel van een gebouw bezitten bestaande uit een privaat deel en een aandeel in het gemeenschappelijke deel van dit gebouw, geregeld door een basisakte en een reglement van mede-eigendom;
6° Toevallige en vrijwillige mede-eigenaars: de mede-eigenaars bedoeld door de ondertitels 1 en 2 van Titel 4 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen een gebouw in onverdeelde eigendom bezitten;
7° Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;
8° Staat van de eigendom: de inlichtingen over de eigendomstitel van het goed bedoeld door de premieaanvraag, afgegeven conform artikel 144 van het wetboek der successierechten door de bevoegde bureaus van de Algemene Administratie van de Patrimoniumdocumentatie in wiens rechtsgebied het goed is gelegen of, indien de akte dateert van minder dan 6 maanden voor de indiening van de aanvraag, een attest van de notaris die deze akte heeft opgesteld;
9° Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7°, met vermelding van het adres van de werf en van:
- de datum van de factuur,
- het factuurnummer,
- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,
- zijn btw- en ondernemingsnummer,
- zijn rekeningnummer,
- zijn adres,
- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,
- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,
- het btw-tarief, toegepast op elke maatstaf van heffing,
- het verschuldigde btw-bedrag,
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-cdf145c3b50c9513fd2d00ef (cited by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff, lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-cf46470c-d157-4830-8f2e-79ad40111020)

```text
- de totaalprijs,
- de datum van levering of prestatie;
10° Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;
11° Gezin: het gezin zoals bepaald in artikel 2, § 1, 6°, van de Brusselse Huisvestingscode;
12° Minister: de minister die bevoegd is voor Stadsvernieuwing;
13° Personen ten laste: de personen ten laste in de zin van artikel 136 van het wetboek van inkomstenbelastingen 1992 gedurende het jaar bedoeld in 16°, derde lid, van dit artikel;
13° bis: Erkende gehandicapte persoon: de persoon erkend als gehandicapte overeenkomstig artikel 135, eerste lid, van het Wetboek van de Inkomstenbelastingen. Bovendien wordt de persoon die voor meer dan 66 % als gehandicapte door de Federale Overheidsdienst Sociale Zekerheid op basis van feiten opgetreden na de leeftijd van 65 jaar erkend is, als erkende gehandicapte persoon beschouwd;
14° Premie: het financiële voordeel dat overeenkomt met een deel van de aankoopprijs van een voorziening of van een studie, of van de kostprijs van een investering of een prestatie van diensten, met als doel renovatie- of gevelverfraaiingswerken uit te voeren of werken ter bevordering van rationeel energieverbruik, van de energieprestatie en van de luchtkwaliteit van een of meerdere gebouwen, het gebruik van hernieuwbare energiebronnen, inclusief de bevordering van het respect voor het milieu bij de keuze van technieken en materialen;
15° Eigenaar: houder van een zakelijk eigendomsrecht op een woning;
16° Inkomen: de som van de globaal belastbare inkomens van het gezin.
Worden eveneens in aanmerking genomen: de inkomsten van de personen, bedoeld in artikel 4 van het wetboek van inkomstenbelastingen van 1992, die niet aan de personenbelasting zijn onderworpen.
De inkomsten die in aanmerking worden genomen, zijn die welke worden vermeld op het laatst beschikbare aanslagbiljet, per persoon die in het vorige lid wordt bedoeld, op het ogenblik van de indiening van de aanvraag, of, bij het ontbreken van een dergelijk aanslagbiljet of in geval van een aanslagbiljet waaruit de reële inkomsten niet blijken, op een equivalent fiscaal attest;
17° Huisvestingsmaatschappij: hetzij de openbare vastgoedmaatschappij erkend door de Brusselse Gewestelijke Huisvestingsmaatschappij, hetzij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
18° Syndicus: verantwoordelijke voor het dagelijks beheer van de mede-eigendom, aangeduid conform artikel 3.89 van boek 3 van het burgerlijk wetboek;
19° Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:
a) hetzij vanaf de openbare ruimte zichtbaar is;
b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;
c) en dat, in beide gevallen, mandelig is.
20° Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit. Het betreft meer bepaald volgende werken:
- de werken betreffende de bouwfysische toestand van de woning of van het voor huisvesting bestemde gebouw en die bijdragen tot het voldoen aan de minimumvoorwaarden op het vlak van gezondheid en veiligheid, overeenkomstig het besluit van de Brusselse Hoofdstedelijke Regering van 4 september 2003 tot bepaling van de elementaire verplichtingen inzake veiligheid, gezondheid en uitrusting van de woningen;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-4b7c312e6ac4afeb086f5092 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff, lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
- de werken met als doel de woning of het voor huisvesting bestemde gebouw aan te passen aan de normen bepaald in de gewestelijke stedenbouwkundige verordening;
- de werken met betrekking tot het betrekken van de woning of van het voor huisvesting bestemde gebouw en die de kwaliteitsverbetering ervan nastreven, met inbegrip van deze die beogen een oorspronkelijke toestand weg te werken die de kwaliteit van de woning of van het voor huisvesting bestemde gebouw aanzienlijk bezwaart;
- de energiebesparingswerken met betrekking tot een woning of een voor huisvesting bestemd gebouw;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-37e29f8f508b711580483ee2 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff, lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0, lk-cf46470c-d157-4830-8f2e-79ad40111020)

```text
Art. 12. § 1. Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:
- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;
- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;
- bij het bevoegde bestuur;
- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd.
§ 2. Het formulier dat op het gewestelijke onlineportaal beschikbaar is, vraagt de gegevens die noodzakelijk zijn voor de behandeling van de aanvragen die op grond van dit besluit worden ingediend, met name:
- De gegevens over de aanvrager, de samenstelling van zijn gezin en zijn inkomen;
- Het adres van het betreffende goed;
- Gegevens met betrekking tot de woning of het voor huisvesting bestemde gebouw;
- De bewoning van het goed;
- Het bestaan van een lening bij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
- De beschrijving van de uitgevoerde werken;
- De toelatingen van de (mede-)eigenaars zoals deze in het kader van artikel 13 worden gevraagd.
§ 3. Het formulier stelt bovendien dat de aanvrager er door de indiening van zijn aanvraag mee instemt om in het kader van deze aanvraag op digitale wijze met het bevoegde bestuur te communiceren en dat deze uitwisselingen rechtsgevolgen hebben voor hem.
§ 4. De persoonsgegevens die in dit kader worden verzameld, worden door het bestuur behandeld conform de Verordening (EU) 2016/679 van het Europees parlement en de Raad van 27 april 2016 betreffende de bescherming van de natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, en conform de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens.
§ 5. Het bevoegde bestuur is verantwoordelijk voor de behandeling van de persoonsgegevens die noodzakelijk zijn voor de uitvoering van de opdrachten waartoe het krachtens dit besluit is gehouden.
§ 6. De persoonsgegevens worden door het bevoegde bestuur tien jaar bewaard.
Afdeling 2. - Samenstelling van het aanvraagdossier
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-fb2f0c1d4723a3df8543c369 (cited by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff, lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0, lk-cf46470c-d157-4830-8f2e-79ad40111020)

```text
Art. 13.De aanvraag is volledig, als bij het aanvraagformulier volgende documenten werden gevoegd:
1° in ieder geval:
a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning. Indien de plannen aangehecht aan de stedenbouwkundige vergunning niet in het bezit zijn van de uitreikende overheid dient de aanvrager deze te verstrekken.;
b) een toestemming voor het bestuur om de kadastrale gegevens te gebruiken, met naleving van de wet van 30 juli 2018 tot bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een uittreksel van de kadastrale legger dat niet ouder is dan één jaar en waarin de einddatum van de bouwwerken aan de woning of aan het voor huisvesting bestemde gebouw vermeldt wordt;
c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend.
d) het bewijs van betaling van deze factuur/uren;
e) het attest van de aannemer;
f) met betrekking tot de gevelverfraaiingswerken, relevante foto's die de uitgevoerde werken aan de straatgevel illustreren;
g) wanneer de aanvraag wordt ingediend door een persoon met een erkende handicap, een toestemming voor het bestuur om de gegevens te gebruiken van de Federale Overheidsdienst Sociale Zekerheid, de directie-generaal Personen met een handicap met betrekking tot het statuut van de handicap van de aanvrager, of, bij gebrek hieraan, een attest van erkenning of een attest dat recht biedt op een uitkering voor personen met een erkende handicap;
2° wanneer de aanvraag wordt ingediend door een eigenaar, een erfpachter of toevallige of vrijwillige mede-eigenaars:
a) een staat van eigendom zoals bepaald in artikel 1, 8°, of de erfpachtovereenkomst;
b) een toestemming voor het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
c) een toestemming voor het bestuur om de gegevens van het ministerie van Financiën met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegeven of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16° ;
d) indien de aanvraag door toevallige of vrijwillige mede-eigenaars wordt ingediend, een document dat de goedkeuring van alle mede-eigenaars garandeert met betrekking tot de uitvoering van de werken waarop de premieaanvraag betrekking heeft, tot de aanvraag van premies en tot het bankrekeningnummer waarop de premie dient te worden betaald;
3° Wanneer de aanvraag wordt ingediend voor gedwongen mede-eigenaars, via hun syndicus of hun vereniging van mede-eigenaars:
a) een kopie van de notulen van de algemene vergadering, of, bij gebrek hieraan, een kopie van het akkoord van alle mede-eigenaars waaruit de instemming van de mede-eigendom blijkt over:
- de uitvoering van de werken die het voorwerp van de premieaanvraag uitmaken,
- de premieaanvraag,
- de verplichtingen die eruit voortvloeien,
- het bankrekeningnummer waarop de premie dient te worden betaald;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-e126bd7bc5c04ac737db4779 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff, lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0, lk-cf46470c-d157-4830-8f2e-79ad40111020)

```text
b) een afschrift van de basisakte;
c) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, § 3, vijfde lid, de staat van eigendom van de mede-eigenaar die de bijkomende premie aanvraagt;
d) Indien een van de mede-eigenaars een bijkomende premie aanvraagt, conform artikel 10, § 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het ministerie van Financiën met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16° ;
e) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, § 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
4° Wanneer de aanvraag wordt ingediend door de aanvragers, bedoeld in artikel 3, 1° :
a) de staat van eigendom zoals bepaald in artikel 1, 8° ;
b) het afschrift van het eventuele beheermandaat, bedoeld in artikel 3 , 1° ;
c) het afschrift van eventuele huurcontracten, bedoeld in artikel 3, 1°, met de verbintenis tot registratie van de eventuele huurcontracten.
Wanneer enkel de elementen, bedoeld in artikel 13, 2°, c), en 3°, d), ontbreken, wordt de aanvraag geacht volledig te zijn en wordt de aanvrager beschouwd als behorend tot de inkomenscategorie I, conform artikel 10, § 3, vierde lid, van dit besluit.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-7d015c0d07c0bb178c489deb (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-cf46470c-d157-4830-8f2e-79ad40111020)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-5a389210ac93d9f16a609584 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 17. Indien de aanvraag werd ingediend door toevallige of vrijwillige mede-eigenaars, verbinden alle mede-eigenaren zich hoofdelijk en ondeelbaar tot het vervullen van de verplichtingen die het gevolg zijn van de indiening van een premieaanvraag.
Indien de aanvraag betrekking heeft op de gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, komen de verplichtingen ten laste van alle eigenaars van kavels waarop de aanvraag betrekking heeft.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-ccac41594e081482f4162cf4 (cited by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-213d0c814d39bfa7e75a8428 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn.
Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-92710b72635f8a116b59e7b8 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0, lk-cf46470c-d157-4830-8f2e-79ad40111020)

```text
Art. 15. Teneinde toe te zien op de toepassing van de Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, brengt de aanvrager het bevoegde bestuur op de hoogte van alle staatssteun die hij heeft ontvangen gedurende de drie jaren die voorafgaan aan de datum van de aanvraag gedaan met toepassing van dit besluit.
Het bedrag van de premie wordt door het bevoegde bestuur aangepast indien blijkt dat de aanvrager de grens die door eerder genoemde regelgeving wordt bepaald, bereikt of heeft bereikt.
Afdeling 3. - Behandeling van de aanvraag
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-4a026f504c1cd17a940e0196 (cited by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 16. § 1. De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt.
§ 2. Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend.
Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen.
De aanvankelijk beslissingstermijn, bedoeld in § 1, wordt opgeschort tijdens de termijn, bedoeld in het eerste lid, eventueel verlengd in overeenstemming met het tweede lid.
Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard.
HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-a358e6789ae401e884607a95 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 21. Wat betreft de gevelverfraaiingswerken kan de begunstigde de bestemming of het gebruik van het gebouw niet wijzigingen binnen de vijf jaar na de bekendmaking van de beslissing tot toekenning van de premie.
HOOFDSTUK VII. - Terugbetaling
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-402da4a6569cea385fe2eb03 (cited by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 22. § 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:
1° in geval van onjuiste of bedrieglijke verklaring, afgelegd teneinde de bij dit besluit toegekende premie onterecht te verkrijgen;
2° in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;
3° in geval van niet-naleving van de toekenningsvoorwaarden van de premie.
§ 2. Het bedrag van de aan het Gewest terug te betalen premie moet worden gestort aan het Fonds voor Stedenbouw en Grondbeheer, ingeschreven onder Titel III, afdeling 16 van de Middelenbegroting van het Brussels Hoofdstedelijk Gewest.
§ 3. Bij het uitblijven van de terugbetaling binnen zestig dagen na de ingebrekestelling van de begunstigde, zijn medeschuldenaars of zijn rechthebbenden, wordt overgegaan tot de invordering via dwangmaatregelen, opgelegd, gevalideerd en uitvoerbaar gemaakt door de rekenplichtige van de ontvangsten, belast met fiscale zaken.
HOOFDSTUK VIII. - Overgangs- en slotbepalingen
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-dfb7c61f4431108ccd5db21c (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 23. Dit besluit treedt in werking op 31 maart 2022.
Aanvragen met een datum van ontvangst van het desbetreffende aangetekende schrijven of een indieningsdatum vóór 1 januari 2022 blijven geregeld door de reglementering die op die datum van kracht was.
Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later.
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

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-1e0cab48fc74cf96af6b276b (cited by lk-cf46470c-d157-4830-8f2e-79ad40111020)

```text
Art. 14. In ieder geval kan het bestuur in de loop van de procedure bijkomende elementen vragen, zoals een aanvullend fotoverslag, zodat het met volledige kennis van zaken een uitspraak kan doen.
```

