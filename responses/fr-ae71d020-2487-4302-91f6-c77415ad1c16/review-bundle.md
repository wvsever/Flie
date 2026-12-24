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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-538b2bc3-781a-4a02-b451-c88c7e40ad35

- inputSha256: `b8f08cbb1fa9bd43402e469c180e0c749fb55c970fb90ac9fa4dc4b361823d36`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-9ef0043927d3f7c727093a05 (context), social-penal-code-2010/p-af1e4ee61fa5e68faa6b8c3c (cited), social-penal-code-2010/p-7f003f96fa06c91b4fe3b5af (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (cited), social-penal-code-2010/p-33834809459aa3876bca6877 (context), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (context), programme-act-2006-12-27/p-65b7ad063f5d0db8646f82b7 (cited), programme-act-2006-12-27/p-8b6a4a42c1f6f347364582ca (context), limosa-trainees-act-2013-11-11/p-cc4f4db8d34368ff74f1a662 (context), limosa-trainees-act-2013-11-11/p-0c2949054e5580e3964ee3b8 (cited), limosa-trainees-act-2013-11-11/p-bbd8cffdf2a533225d752d53 (cited), limosa-trainees-act-2013-11-11/p-feadb1c9ce4a0198e7e06eca (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-538b2bc3-781a-4a02-b451-c88c7e40ad35","kind":"prohibition","title":"Social Penal Code art. 183 (Programme Act (I) 2006 art. 156): an end user or client who does not report to RSZ (posted employees) or RSVZ (posted self-employed) before work starts the persons who cannot show a Limosa receipt commits a level 3 offence, fine multiplied per person","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"Art. 183.Verplichtingen van de eindgebruikers of opdrachtgevers"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"Met een sanctie van niveau 3 wordt bestraft :"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"1° iedere persoon, bij wie of voor wie door gedetacheerde werknemers"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"geen melding heeft gedaan van de identiteitsgegevens van de personen die niet in de mogelijkheid zijn een\nontvangstbewijs voor te leggen, aan de Rijksdienst voor sociale zekerheid;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"2° iedere persoon, bij wie of voor wie door gedetacheerde zelfstandigen"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"voorafgaand aan het begin van\nde tewerkstelling van deze personen, via elektronische weg"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken\nwerknemers [1 of zelfstandigen]1 ."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-af1e4ee61fa5e68faa6b8c3c","quote":"(1)<W 2013-11-11/03, art. 12, 011; Inwerkingtreding : 01-07-2013>"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-65b7ad063f5d0db8646f82b7","quote":"De inbreuken op de bepalingen van dit hoofdstuk en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e14","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-0c2949054e5580e3964ee3b8","quote":"Art. 12. In artikel 183 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht :"},{"id":"e15","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-0c2949054e5580e3964ee3b8","quote":"worden de woorden \"en gedetacheerde stagiairs\" opgeheven;"},{"id":"e16","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-0c2949054e5580e3964ee3b8","quote":"worden de woorden \"en gedetacheerde zelfstandige stagiairs\" opgeheven;"},{"id":"e17","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-bbd8cffdf2a533225d752d53","quote":"Art. 13. Deze wet heeft uitwerking met ingang van 1 juli 2013."},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e20","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"een administratieve geldboete van 800 tot 8000 euro."},{"id":"e21","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e23","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e24","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e25","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e26","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e27","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e28","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e29","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"Any person for whom or with whom posted employees or posted self-employed persons carry out work, directly or through subcontracting (the end user or client).","evidenceIds":["e1","e3","e5"]},"action":{"text":"Is punishable with a level 3 sanction for not having reported electronically, before their employment starts, the identity of posted persons who cannot show a receipt: to RSZ for posted employees, to RSVZ for posted self-employed persons.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The failure is measured against chapter VIII of title IV of the Programme Act (I) of 27 December 2006 and its implementing decrees, whose infringements are detected and punished under the Social Penal Code (Programme Act art. 156).","evidenceIds":["e3","e13"]}],"timing":[{"text":"The report is due before the start of the employment of the persons concerned.","evidenceIds":["e7"]},{"text":"Posted trainees and posted self-employed trainees were removed from art. 183, first paragraph, 1° and 2°, and the multiplication sentence now names only employees or self-employed persons, by art. 12 of the Act of 11 November 2013, which has effect from 1 July 2013 (art. 13).","evidenceIds":["e9","e14","e15","e16","e17"]},{"text":"The level 3 amounts stated here are those of art. 101 as replaced by art. 21 of the Act of 16 March 2026; art. 64 of that Act puts art. 21 into force on the day Books I and II of the new Criminal Code enter into force, which is 1 September 2026. For offences before 1 September 2026 the earlier art. 101 (as replaced by the Act of 15 May 2024) gave level 3 as a criminal fine of EUR 200 to 2,000 or an administrative fine of EUR 100 to 1,000, before surcharge.","evidenceIds":["e18","e21","e22","e23","e27"]}],"quantities":[{"text":"Level 3: among other alternatives, a criminal fine of EUR 1,600 to 16,000 or an administrative fine of EUR 800 to 8,000 (art. 101 as replaced by the Act of 16 March 2026, in force from 1 September 2026).","evidenceIds":["e2","e10","e11","e19","e20"]},{"text":"The fine is multiplied by the number of employees or self-employed persons concerned, up to 100 times the maximum fine.","evidenceIds":["e8","e12"]},{"text":"Surcharge decimes come on top of these amounts, for administrative fines too (Social Penal Code art. 102). From 1 September 2026 the Act of 5 March 1952 increases fines by '2,5 opdecimes' (art. 2 of the Act of 16 March 2026 replaced 'negentig decimes'; art. 2 is among the articles of art. 64). Read arithmetically (a decime is one tenth) this is a factor 1.25; the law states the number of decimes, not the factor. The surcharge history before 1 September 2026 is recorded in lk-7cf34716-000a-41f7-89d3-638e066372a6.","evidenceIds":["e24","e25","e26","e21"]}],"limitations":["Written 9 December 2026 as a follow-up to the second-reader check of P1-026 to P1-030: the client's duty itself is recorded from the consolidated Programme Act in lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667 (art. 141, employees) and lk-d00e697b-397c-4417-9bb9-dd1ab133ff68 (art. 155, self-employed); the original 2006 readings are lk-3c848726-9eb3-4028-9c32-4d22393f8743 and lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0. RSZ guidance: lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32 and lk-de112538-ae54-4ca6-b5eb-a4967b4fc480 (not law).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived (social-penal-code-2010), page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026, read both in the consolidated Code (passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a) and in the amending Act of 16 March 2026 (social-criminal-law-amendment-act-2026-03-16, art. 21); the surcharge decimes of art. 102 are now recorded as a quantity claim. Art. 103 caps a multiplied fine at 100 times the maximum. Whether a criminal or administrative route is taken is decided by the prosecutor and the administration, not modelled here. Which regime applies to an offence that continues across 1 September 2026 is not stated in the texts read (see lk-7cf34716-000a-41f7-89d3-638e066372a6).","Posted self-employed persons are those in risk sectors set by royal decree since 1 January 2019 (Programme Act art. 137, 8°; risk sectors in lk-f77164ce-01a4-4c8a-b8c7-1229f386296f); persons exempted by the King from the report (e.g. private individuals, lk-9e090a82-f863-4b13-b302-12c5aa2e9160) were not re-read here. RSZ guidance that a timely report frees the client from liability is not in this article.","For Flie: a construction company that receives a foreign (sub)contractor's posted staff may record that it checked the L-1 or reported its absence, but Flie must not claim a report was made without the receipt of RSZ or RSVZ, and must not show the fine amounts as a computed penalty.","Second-reader check 2026-12-09: the title said 'a Belgian end user or client'; art. 183 punishes 'iedere persoon' for whom or with whom posted persons work and has no such limit, so 'Belgian' (a wording from RSZ guidance) was removed from the title.","Follow-up 2026-12-10: the Act of 11 November 2013 is now archived (limosa-trainees-act-2013-11-11, Justel, numac 2013206405, Gazette 27 November 2013) and read: art. 12 deletes the trainee words from art. 183 and art. 13 gives the Act effect from 1 July 2013, so the trainee removal no longer rests only on Justel's footnote (e9). Justel lists an erratum to the Act (Gazette 19 May 2014), which is not archived. The Act of 16 March 2026 (social-criminal-law-amendment-act-2026-03-16) was read for arts. 2, 21 and 64: the level 3 amounts stated earlier were correct and are confirmed; the 2.5 surcharge decimes from 1 September 2026 and the lower level 3 amounts before that date were added. Legislation throughout. Review reset to null because the proposition changed.","Research proposition, not validated (an earlier Opus review was reset after the 10 December 2026 follow-up); empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e18","e28","e21","e22","e29"],"note":"Start of the latest amounts that this record states: the level 3 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The offence of art. 183 itself is older; its wording without trainees applies since 1 July 2013. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947

- inputSha256: `e0277486cc251219b73cf679e4bc27828c2a0c70fa8b47176610da7463482f86`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-8e32747f3e3f6c9302f61dd5 (context), social-penal-code-2010/p-9e4b5916c26f7e22be69899c (cited), social-penal-code-2010/p-c992b7342dede5672a63780c (context), social-penal-code-2010/p-ff3c74cd8ff547474d51d71d (context), social-penal-code-2010/p-1ebc642fb047ec4ce5c86e44 (cited), social-penal-code-2010/p-73439c3ef3346ada898e4112 (cited), social-penal-code-2010/p-67344442d95fc56a07331d94 (cited), social-penal-code-2010/p-786c4abb9f92d8fe3a4f0e5a (cited), social-penal-code-2010/p-de94e5f7e3a30b3063fb999f (cited), social-penal-code-2010/p-b001949c2f536f9baf2137ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947","kind":"obligation","title":"Social Penal Code, art. 20: social inspectors carry and always show their legitimation card, except in discrimination checks under art. 42/1","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"Wanneer de sociaal inspecteurs optreden met het oog op het opsporen en vaststellen van inbreuken op de\nantidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het\nlegitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-1ebc642fb047ec4ce5c86e44","quote":"§ 1. Met het oog op het opsporen en vaststellen van inbreuken op de antidiscriminatiewetgeving en zijn\nuitvoeringsbesluiten, hebben de sociaal inspecteurs de bevoegdheid om, [2 bij objectieve aanwijzingen van\ndiscriminatie, of na een onderbouwde klacht of een melding of op basis van resultaten van datamining en\ndatamatching]2, zich voor te doen als klanten, potentiële klanten, werknemers of potentiële werknemers om na\nte gaan of op grond van een wettelijk beschermd criterium gediscrimineerd werd of wordt."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-786c4abb9f92d8fe3a4f0e5a","quote":"§ 4. De uitoefening van de bijzondere bevoegdheid inzake discriminatie zoals bedoeld in § 1 kan slechts\ngebeuren na een schriftelijk en voorafgaand akkoord van de arbeidsauditeur of de procureur des Konings."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-786c4abb9f92d8fe3a4f0e5a","quote":"Alle acties ondernomen tijdens de opsporing en de resultaten ervan worden opgetekend in een verslag en\nworden meegedeeld aan de arbeidsauditeur of de procureur des Konings."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-73439c3ef3346ada898e4112","quote":"§ 2. Onverminderd paragraaf 3 is het de sociaal inspecteurs, belast met de uitvoering van de bijzondere\nbevoegdheid inzake discriminatie zoals bedoeld in paragraaf 1, verboden in het kader van hun opdracht\nstrafbare feiten te plegen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-67344442d95fc56a07331d94","quote":"de sociaal inspecteurs die, in het kader van hun opdracht en met het oog\nop het welslagen ervan of ter verzekering van hun eigen veiligheid, strikt noodzakelijke strafbare feiten plegen\nmet het uitdrukkelijk en voorafgaand akkoord van de arbeidsauditeur of de procureur des Konings."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-67344442d95fc56a07331d94","quote":"Die strafbare feiten [3 ...]3 moeten noodzakelijkerwijs evenredig zijn met het nagestreefde doel."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"(1)<W 2018-01-15/02, art. 33, 026; Inwerkingtreding : 01-04-2018>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-de94e5f7e3a30b3063fb999f","quote":"(2)<W 2022-04-01/14, art. 2, 053; Inwerkingtreding : 08-05-2022>"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-de94e5f7e3a30b3063fb999f","quote":"(3)<W 2022-04-01/14, art. 3, 053; Inwerkingtreding : 08-05-2022>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Carry the legitimation card of their office when performing their duties and always show it.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The card need not be shown and the capacity need not be disclosed when the inspectors act to trace and establish infringements of anti-discrimination legislation as referred to in art. 42/1.","evidenceIds":["e3"]},{"text":"Art. 42/1 limits that power. It requires objective indications of discrimination, a substantiated complaint or report, or results of data mining and data matching.","evidenceIds":["e4"]},{"text":"It also requires the prior written agreement of the labour auditor or the public prosecutor, and all actions and results are recorded in a report and communicated to that magistrate.","evidenceIds":["e5","e6"]},{"text":"Inspectors may not commit offences in this task, except strictly necessary and proportionate offences with the express prior agreement of the labour auditor or public prosecutor.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The exception applies from 1 April 2018 according to the publisher.","evidenceIds":["e10"]}],"limitations":["Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","§ 5 of art. 42/1 was not examined for this record. Its content is not stated here.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-889141c4-031c-4b4e-a276-286d1299c1e1; this record states only the legitimation card (art. 20).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-889141c4-031c-4b4e-a276-286d1299c1e1","evidenceIds":["e1"],"note":"Atomic successor: the legitimation card (art. 20)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-05-08","evidenceIds":["e11","e12"],"note":"Start of the latest part: the limits of art. 42/1 of the Social Penal Code (indications, complaint or data mining) that the record states in the wording of the Act of 1 April 2022, according to Justel. The duty in art. 20 to carry and show the card applies since 1 July 2011, and its exception for discrimination checks since 1 April 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b

- inputSha256: `832e5258e2dd4e96fe17bd8b2b3543ae5aa6cb9c01ff60a0439ac620004a2fc8`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-5bb754ac3f4b194bdb74a5a5 (context), social-penal-code-2010/p-40c68aff2b8d81cb2c1407ab (cited), social-penal-code-2010/p-a45f30e899b7009a64b5439f (context), social-penal-code-2010/p-d4472a81cd6f482bc4426fad (cited), social-penal-code-2010/p-f7db666b9a75993625f1effe (context), social-criminal-law-amendment-act-2026-03-16/p-3dc249a2725f0d541799a702 (context), social-criminal-law-amendment-act-2026-03-16/p-16f7053000cdd5533d811b5a (cited), social-criminal-law-amendment-act-2026-03-16/p-cc6ffa439cfaae183858cf48 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-c09a79238398da6e5d2ca6f6 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-922a420d48d23b665acd5022 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-75a25337c11958d1a54a1507 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), social-criminal-law-amendment-act-2026-03-16/p-621b43109fb78ab91e91603b (context), social-criminal-law-amendment-act-2026-03-16/p-8e1f8f4f0c2455479839cf89 (cited), social-criminal-law-amendment-act-2026-03-16/p-7cf06b95c45c28833e9e9114 (context), subcontracting-act-2024-05-15/p-8cc134e37dca4be6f78ca9cd (context), subcontracting-act-2024-05-15/p-8184bccf7bed2fd4073a8422 (cited), subcontracting-act-2024-05-15/p-a7c3b2de727161299758f578 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (cited), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-7f6ed655a6ff0835a3969c7e (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), social-criminal-law-amendment-act-2026-03-16/p-234ba989cb0cc89c608d26d7 (cited), social-criminal-law-amendment-act-2026-03-16/p-3bfbe3fe8b109295ddffa6c5 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b","kind":"prohibition","title":"Social Penal Code art. 177 § 1: a person who makes a hired worker available to a third party exercising part of the employer's authority, and a user who employs such a worker, outside the temporary agency work rules of the Act of 24 July 1987 commit a level 3 offence, fine multiplied per worker; level 4 when it concurs with two or more listed offences","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-40c68aff2b8d81cb2c1407ab","quote":"Met een sanctie van niveau 3 wordt bestraft :\n1° iedere persoon die, in overtreding met de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de\nuitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, een werknemer die hij\nheeft aangenomen ter beschikking stelt van een derde die hem gebruikt en op hem [1 enig gedeelte]1 van het\ngezag uitoefent, dat de werkgever toebehoort, buiten de bepalingen met betrekking tot de uitzendarbeid;"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-40c68aff2b8d81cb2c1407ab","quote":"iedere gebruiker die een werknemer tewerkstelt die hem door een onderneming ter beschikking werd gesteld\nen die op hem [1 enig gedeelte]1 van het gezag uitoefent, dat de werkgever toebehoort, buiten de bepalingen\nmet betrekking tot de uitzendarbeid voorgeschreven door de voormelde wet van 24 juli 1987."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-40c68aff2b8d81cb2c1407ab","quote":"Voor de in het eerste lid en het tweede lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het\naantal betrokken werknemers."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-40c68aff2b8d81cb2c1407ab","quote":"De inbreuken bedoeld in het eerste lid worden bestraft met de sanctie van niveau 4 wanneer er samenloop\nis met twee of meerdere inbreuken"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-40c68aff2b8d81cb2c1407ab","quote":"is met twee of meerdere inbreuken bedoeld in de artikelen 138, 140 tot 142, 156, 157, 162, tweede lid, 163,"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-40c68aff2b8d81cb2c1407ab","quote":"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-d4472a81cd6f482bc4426fad","quote":"(3)<W 2024-05-15/19, art. 93, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-d4472a81cd6f482bc4426fad","quote":"(5)<W 2026-03-16/16, art. 41, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e9","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-16f7053000cdd5533d811b5a","quote":"Art. 41. Artikel 177, "},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-16f7053000cdd5533d811b5a","quote":"tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-922a420d48d23b665acd5022","quote":"Art. 41. Artikel 177, § 1, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"39, 40, 42, 43, 45, 1"},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-8e1f8f4f0c2455479839cf89","quote":"Publicatie: 1 april 2026"},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8184bccf7bed2fd4073a8422","quote":"De sanctie is van niveau 4 wanneer enerzijds het in de betrokken sector toepasselijk minimumloon niet wordt uitbetaald aan de werknemer"},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8184bccf7bed2fd4073a8422","quote":"en er, anderzijds, samenloop is met twee of meerdere inbreuken bedoeld bij de artikelen 138, 140 tot 142, 156, 157, 163, tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 226 of 233"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e20","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e22","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e23","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit "},{"id":"e24","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e25","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e26","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e27","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e28","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"De sanctie van niveau 3 bestaat uit een van de volgende straffen:"},{"id":"e29","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:"},{"id":"e30","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de"},{"id":"e31","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000"},{"id":"e32","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het"},{"id":"e33","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"dubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e34","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e35","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>"},{"id":"e36","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e37","sourceId":"subcontracting-act-2024-05-15","passageId":"p-ea19893cef3279d9efdff27b","quote":"Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:"},{"id":"e38","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e39","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-234ba989cb0cc89c608d26d7","quote":"worden de woorden \"geldboete van minimum vijfhonderd euro\" vervangen door de woorden \"geldboete van minimum 4000 euro\" en de woorden \"met als maximum tweeduizend euro\" vervangen door de woorden \"met als maximum 16.000 euro\"."},{"id":"e40","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-922a420d48d23b665acd5022","quote":"223, § 1, eerste lid, 1"},{"id":"e41","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"Any person who makes a worker it hired available to a third party that uses the worker and exercises any part of the employer's authority over the worker (1°), and any user that employs a worker made available by an undertaking and exercises any part of the employer's authority over the worker (2°), outside the temporary agency work provisions of the Act of 24 July 1987.","evidenceIds":["e1","e2"]},"action":{"text":"Is punished with a level 3 sanction.","evidenceIds":["e1"]},"conditions":[{"text":"The sanction is level 4 when the infringement concurs with two or more infringements of arts. 138, 140 to 142, 156, 157, 162 second paragraph, 163 second paragraph, 165 to 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 223 § 1 first paragraph 1° and 1°/1, or 226 (wording of art. 41 of the Act of 16 March 2026).","evidenceIds":["e4","e5"]},{"text":"The court may also impose the penalties of arts. 106 and 107.","evidenceIds":["e6"]}],"timing":[{"text":"The concurrence paragraph (§ 1, second paragraph) was inserted by art. 93 of the Act of 15 May 2024 (in force 1 July 2024 according to the Justel footnote) and replaced by art. 41 of the Act of 16 March 2026. In the 2024 wording level 4 required both that the applicable sectoral minimum wage (or the proportional part for part-time work) was not paid, or not paid on the due date, and concurrence with two or more infringements from a partly different list (arts. 138, 140 to 142, 156, 157, 163 second paragraph, 165 to 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 226 or 233 § 1, 1°); the 2026 wording drops the minimum-wage condition and art. 233 § 1, 1°, and adds arts. 162 second paragraph and 223 § 1, first paragraph, 1° and 1°/1.","evidenceIds":["e7","e14","e15","e9","e10","e11","e40"]},{"text":"Commencement of art. 41: art. 64 of the Act of 16 March 2026, as published in the Gazette of 1 April 2026, lists the articles that enter into force with the new Criminal Code and does not list art. 41, so under the Act as published art. 41 follows the ordinary commencement after publication on 1 April 2026; the archived texts state no day. Justel's footnote in the consolidated Code gives 1 September 2026; that is an editorial annotation, not the Act, kept as documentation only.","evidenceIds":["e8","e19","e12","e13"]},{"text":"Level 3 amounts: art. 101 as replaced by art. 21 of the Act of 16 March 2026 applies from 1 September 2026 (art. 64 of that Act with art. 38 of the Book I introduction Act as amended by art. 252 of the Act of 30 March 2026). Immediately before that date, art. 101 as replaced by the Act of 15 May 2024 gave level 3 as a criminal fine of EUR 200 to 2,000 or an administrative fine of EUR 100 to 1,000, before surcharge; earlier versions are not restated.","evidenceIds":["e18","e28","e19","e20","e21","e22","e27"]},{"text":"Level 4 amounts: art. 101 was replaced by art. 21 of the Act of 16 March 2026, which art. 64 of that Act puts into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, 1 September 2026 (art. 38 of the Book I introduction Act as amended by art. 252 of the Act of 30 March 2026). Immediately before that date, art. 101 as replaced by the Act of 15 May 2024 gave level 4 as imprisonment of six months to three years and a criminal fine of EUR 600 to 7,000, or one of those alone, or an administrative fine of EUR 300 to 3,500, before surcharge; earlier versions are not restated.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24"]},{"text":"Art. 101/1 was inserted by art. 46 of the Act of 15 May 2024, whose art. 138 puts it into force on the day the Act introducing Book 1 of the Criminal Code enters into force, 1 September 2026 (art. 38 of that Act as amended by the Act of 30 March 2026); art. 22 of the Act of 16 March 2026 replaced EUR 500 and EUR 2,000 by EUR 4,000 and EUR 16,000, and art. 64 of that Act lists art. 22 among the articles in force on that same day. Justel's footnote gives 8 April 2026 for the insertion; that annotation does not match art. 138 read with the postponed Book 1 date and is kept as documentation only. On this reading the EUR 500 and EUR 2,000 wording never applied.","evidenceIds":["e35","e36","e37","e38","e39","e19","e20","e21","e22"]}],"quantities":[{"text":"For the infringements of the first and second paragraphs the fine is multiplied by the number of workers concerned (sentence as replaced by art. 93 of the Act of 15 May 2024).","evidenceIds":["e3","e7"]},{"text":"Level 3 from 1 September 2026 consists of one of several penalties, among them a criminal fine of EUR 1,600 to 16,000 or an administrative fine of EUR 800 to 8,000 (art. 101; the other options listed there are a probation penalty, a work penalty and a fine based on the advantage), before surcharge decimes.","evidenceIds":["e25","e26","e28"]},{"text":"Level 4 from 1 September 2026: among other alternatives, a criminal fine of EUR 4,800 to 56,000 or an administrative fine of EUR 2,400 to 28,000 (art. 101), before surcharge decimes. This applies where the concurrence rule raises the offence to level 4. For an offence committed by a legal person the criminal fine is set by art. 101/1 instead (next claim); the administrative fine is the same for natural and legal persons.","evidenceIds":["e16","e17"]},{"text":"Criminal fine for a legal person at level 4 from 1 September 2026 (art. 101/1): a minimum of EUR 4,000 multiplied by the number of months of the minimum custodial sentence, but not lower than the minimum fine set for the offence, and a maximum of EUR 16,000 multiplied by the number of months of the maximum custodial sentence, but not lower than double the maximum fine set for the offence. With the level 4 imprisonment of six months to three years (art. 101), this reads arithmetically as EUR 24,000 to 576,000 before surcharge decimes and before the multiplication per worker; the Code does not state these figures.","evidenceIds":["e29","e30","e31","e32","e33","e34"]}],"limitations":["Split in LR5 from lk-0d20bd67-a5a6-449a-b193-8618cb802d34; passages p-40c68aff2b8d81cb2c1407ab (art. 177 § 1) and p-d4472a81cd6f482bc4426fad (footnotes); Act of 16 March 2026 arts. 21, 41 and 64 (Justel and Dutch Gazette); Act of 15 May 2024 arts. 45 and 93; sanction levels p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a.","Whether a making-available is outside the Act of 24 July 1987 depends on that Act: art. 31 § 1 and its carve-outs (lk-45ef0346-b226-421a-89c4-8ce468b4e970), arts. 32 and 32bis (lk-380fd0bf-7b24-4aa1-a9a0-a3197031a05d, lk-a1937daa-f687-42d0-a662-ea1e46788ed1); the civil consequences are in lk-c9cfd6bf-5183-4246-9ecf-eecba72072f4. § 2 (level 2, the user's information duties) and § 3 (sex work) are not in this record.","The commencement of art. 41 follows the same pattern as conflict row 45 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, which notes that Justel's footnotes for arts. 40 to 44 look shifted against art. 64 but settles only art. 40. Flie computes no penalty, so the date is documentation only; how an offence that continues across the change is treated is not stated in the texts read.","Surcharge decimes come on top of the fines, for administrative fines too (art. 102); the surcharge periods are recorded in lk-39faef93-3381-4c7b-913d-b8d620f0baeb's successors and lk-7cf34716-000a-41f7-89d3-638e066372a6. Arts. 110/1 and 115/1 (intent as aggravating factor for level 4 offences and, from 1 February 2026, a fine floor of half the level 4 maximum) are recorded in lk-9635572e-12a1-4bf8-bc25-4dc94c96966e; arts. 106 and 107 in lk-3c20644c-a97a-4c94-93d6-cb7966e9621f. Not repeated here.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-16: split from the compound record lk-0d20bd67-a5a6-449a-b193-8618cb802d34 after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states art. 177 § 1 of the Social Penal Code (level 3, level 4 on concurrence, multiplication per worker, arts. 106-107), with the amendment of the concurrence rule and the amounts before and from 1 September 2026. Quotations re-checked against the archived texts. The original keeps its text and history.","LR5 improvement 2026-12-16: after the final review run-lr5-opus-w13-ac87-fa (package lp-42e0168952fe127838a1326f) the legal-person criminal fine of Social Penal Code art. 101/1 (inserted by the Act of 15 May 2024, amended by art. 22 of the Act of 16 March 2026, both from 1 September 2026) was added as a quantity with its commencement; the art. 101 criminal fine range now points to it. Not checked: how art. 101/1 combines with the multiplication per worker and the art. 103 cap of 100 times the maximum fine, and with the Book I Criminal Code rules on legal persons (art. 101/3 equates level 4 with Criminal Code level 3).","LR5 improvement 2026-12-16 (minor): the comparison of the 2024 and 2026 concurrence lists now says that the 2026 list no longer contains art. 233 § 1, 1° and adds art. 223 § 1, first paragraph, 1° and 1°/1 (final reviews run-lr5-opus-w13-ac87-fa f2 and -fb f1).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0d20bd67-a5a6-449a-b193-8618cb802d34","evidenceIds":["e1"],"note":"Atomic successor: Social Penal Code art. 177 § 1 (criminal sanction for prohibited making-available)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e18","e19","e20","e21","e41"],"note":"Start of the latest amounts that this record states: the level 3 and level 4 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. Justel gives the same date for the new list of concurring offences (art. 41 of that Act); under the Act as published that part may have started earlier, in April 2026. The offence of art. 177, § 1, itself is older. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6788d4f0-a123-4f36-8f72-1a4809c4923c

- inputSha256: `0c44edc470632a6661ca4d608791ddcc132d43f5a6aad9be62c35f80efaa15ef`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-6ee93de0fd9f67172d9ab109 (context), social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (cited), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6788d4f0-a123-4f36-8f72-1a4809c4923c","kind":"obligation","title":"Social Penal Code, art. 24, § 2: what a request to the investigating judge for a visit of inhabited rooms must contain","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"§ 2. Voor het bekomen van een machtiging tot visitatie richten de sociaal inspecteurs een met redenen omkleed\nverzoek aan de onderzoeksrechter. Dit verzoek bevat minstens de volgende gegevens :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"- de identificatie van de bewoonde ruimten die het voorwerp zijn van de visitatie;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"- de wetgeving die het voorwerp is van het toezicht en waarvoor de sociaal inspecteurs van oordeel zijn een\nmachtiging tot visitatie nodig te hebben;"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"- wanneer dit het geval is, de eventuele inbreuken die het voorwerp zijn van het toezicht;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"- alle bescheiden en inlichtingen waaruit blijkt dat het gebruik van dit middel nodig is."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"Een machtiging tot visitatie kan door de sociaal inspecteurs worden bekomen voor de toegang tot de\nbewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt\ngemotiveerd."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors who seek an authorisation for a visit.","evidenceIds":["e1"]},"action":{"text":"Address a reasoned request to the investigating judge with at least the listed information.","evidenceIds":["e1"]},"conditions":[{"text":"Identification of the inhabited rooms to be visited.","evidenceIds":["e2"]},{"text":"The legislation supervised for which the inspectors consider the authorisation necessary.","evidenceIds":["e3"]},{"text":"Where applicable, the possible infringements that are the object of the supervision.","evidenceIds":["e4"]},{"text":"All documents and information showing that this means is necessary.","evidenceIds":["e5"]},{"text":"For access after 21:00 and before 5:00 the request must state special reasons.","evidenceIds":["e6"]}],"limitations":["Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71; this record states only the request for an authorisation (art. 24, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","evidenceIds":["e1"],"note":"Atomic successor: the request for an authorisation (art. 24, § 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e7"],"note":"Art. 24, § 2, of the Social Penal Code shows no amendment mark in the archived consolidation, so its wording starts with the Code itself, on 1 July 2011 according to the Justel header. The same power may have existed earlier in another Act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-77edb521-139f-45c3-bff5-2ade20cb3cca

- inputSha256: `aba4a97de58a78f785333fcea96aeaea3afae38a987a2359e34d80b56d4a74ce`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-876d8cf0916ef553946f8eb6 (context), social-penal-code-2010/p-d2819684be0558f324abf6a9 (cited), social-penal-code-2010/p-0daa865e0732ae8f550e9284 (cited), social-penal-code-2010/p-732c7f746cab53e60c7150f9 (cited), social-penal-code-2010/p-cab09e7dd211a305ea109374 (cited), social-penal-code-2010/p-ca8ab964f76e25f7b00311ac (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-c440f3ae2b53e1013b0f8a0b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-c4457ca8b45345b94b79eab8 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-c247388e553149c76bf29c38 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-6a49e10e02db9d0186b9bbc5 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-cadc4fa3dfa0aa4d45863fcf (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), chamber-doc-56-1373-001-social-penal-code-bill/p-5d436d395d8477cd33519a18 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cdbf8802bec6fc7e299a45ad (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-6f5103d63ffe15623d572a2c (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9212c1850f09f0d38f31605a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-f77abb1497df4747c36be76a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-5981529c13b260b829cf4b96 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-b32e55337e0d5bc673244098 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77edb521-139f-45c3-bff5-2ade20cb3cca","kind":"prohibition","title":"Social Penal Code, article 184/1/2: a principal (including the consignee of the transport contract), transport commissioner or forwarding agent that orders road-transport services is liable to a level 4 sanction when it knows or should have known that the carrying employer breaches Posting Act art. 7/1/1 or 7/1/2 or Wage Protection Act art. 15ter","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-d2819684be0558f324abf6a9","quote":"1° \"de opdrachtgever\" : elke natuurlijke persoon of rechtspersoon die, in het kader van een"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-d2819684be0558f324abf6a9","quote":"aannemingsovereenkomst, tegen een prijs de uitvoering van diensten van wegvervoer bestelt of laat bestellen."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-d2819684be0558f324abf6a9","quote":"Dit artikel is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die uitsluitend voor"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-0daa865e0732ae8f550e9284","quote":"§ 2. Met een sanctie van niveau 4 wordt bestraft, de opdrachtgever, de vervoerscommissionair of de"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-0daa865e0732ae8f550e9284","quote":"bestellen, wanneer deze opdrachtgever, vervoerscommissionair of commissionair-expediteur, alle relevante"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-0daa865e0732ae8f550e9284","quote":"omstandigheden in aanmerking genomen, weet of had moeten weten dat, in het kader van een dergelijke"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-0daa865e0732ae8f550e9284","quote":"uitvoering, de werkgever die het vervoer bewerkstelligt de verplichtingen bepaald bij artikel 7/1/1 van de wet van"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-732c7f746cab53e60c7150f9","quote":"uitvoering, de werkgever die het vervoer bewerkstelligt de verplichtingen bepaald bij artikel 15ter van de wet van"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-cab09e7dd211a305ea109374","quote":"uitvoering, de werkgever, die het vervoer bewerkstelligt de detacheringsverklaring voorzien in artikel 7/1/2 van de"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-cab09e7dd211a305ea109374","quote":"(1)<Ingevoegd bij W 2022-06-19/01, art. 33, 054; Inwerkingtreding : 11-07-2022>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-cab09e7dd211a305ea109374","quote":"[2 § 5. Voor de in de paragrafen 2, 3 en 4 bedoelde inbreuken kan de rechter bovendien de straffen bepaald in"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-cab09e7dd211a305ea109374","quote":"de artikelen 106 en 107 uitspreken.]2"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-cab09e7dd211a305ea109374","quote":"(2)<W 2026-03-16/16, art. 47, 073; Inwerkingtreding : 11-04-2026>"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-d2819684be0558f324abf6a9","quote":"privédoeleinden activiteiten in de sector van het wegvervoer laat uitvoeren."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-732c7f746cab53e60c7150f9","quote":"12 april 1965 betreffende de bescherming van het loon der werknemers, niet naleeft."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-0daa865e0732ae8f550e9284","quote":"5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-c4457ca8b45345b94b79eab8","quote":"Art. 47. Artikel 184/1/2 van hetzelfde Wetboek, ingevoegd bij de wet van 19 juni 2022, wordt aangevuld met een paragraaf 5, luidende:"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-6a49e10e02db9d0186b9bbc5","quote":"Inhoudstafel van 1 april 2026"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e20","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":", 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e21","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cdbf8802bec6fc7e299a45ad","quote":"Dit artikel vult artikel 184/1/2 van het Sociaal Straf-"},{"id":"e22","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-6f5103d63ffe15623d572a2c","quote":"een paragraaf 5 om de rechter de mogelijkheid te bieden"},{"id":"e23","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-6f5103d63ffe15623d572a2c","quote":"Het betreft een aanbeveling van de Adviesraad"},{"id":"e24","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-5981529c13b260b829cf4b96","quote":"34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,"},{"id":"e25","sourceId":"social-penal-code-2010","passageId":"p-d2819684be0558f324abf6a9","quote":"De bestemmeling van de vervoerovereenkomst wordt in dit kader gelijkgesteld met de opdrachtgever;"}],"actor":{"text":"A principal ordering, or having ordered, road-transport services for a price under a contract for services; the consignee of the transport contract is treated as the principal (§ 1, 1°, second sentence); or a transport commissioner or forwarding agent.","evidenceIds":["e1","e2","e25","e4"]},"action":{"text":"Is punished with a level 4 sanction where it orders road-transport services from an employer and, all relevant circumstances considered, knows or should have known that the employer carrying out the transport does not comply with article 7/1/1 of the Act of 5 March 2002 on posting (§ 2) or article 15ter of the Wage Protection Act of 12 April 1965 (§ 3), or has not submitted the posting declaration of article 7/1/2 of the Act of 5 March 2002 (§ 4).","evidenceIds":["e4","e5","e6","e7","e16","e8","e15","e9"]},"conditions":[{"text":"For the infringements of §§ 2 to 4 the court may also impose the penalties of articles 106 and 107 (§ 5).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Not applicable to a principal who is a natural person and has road-transport activities carried out exclusively for private purposes.","evidenceIds":["e3","e14"]}],"timing":[{"text":"Inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e10"]},{"text":"§ 5 was added by article 47 of the Act of 16 March 2026, published in the Official Gazette of 1 April 2026. Article 64 of that Act, as published, does not list article 47 among the provisions tied to the entry into force of the new Criminal Code, so the ordinary commencement after publication applies; the Justel footnote gives 11 April 2026.","evidenceIds":["e13","e17","e18","e19","e20"]},{"text":"Parliamentary documents of the Act of 16 March 2026 (Chamber dossier 56-1373; not law): the bill as tabled does not list article 47 in its commencement article 64 either. The explanatory memorandum presents § 5 as a recommendation of the advisory council on social criminal law, to let the court apply the additional penalties of articles 106 and 107 to these level 4 infringements; it does not present it as an adaptation to the new Criminal Code.","evidenceIds":["e21","e22","e23","e24"]}],"limitations":["Research package rq-5f2b923cf8b5cbb4fcfd3d0d97cebc80 (p-0daa865e0732ae8f550e9284, p-732c7f746cab53e60c7150f9, p-cab09e7dd211a305ea109374, p-d2819684be0558f324abf6a9).","9 December 2026, archived texts: the commencement of article 47 of the Act of 16 March 2026 was checked against the Official Gazette of 1 April 2026 (Dutch; article 64 does not list it). The date 11 April 2026 itself is Justel's; the Gazette text states no date for the provisions it does not list. Other statutory dates come from the Justel amendment footnotes as extracted and were not checked against the Belgian Official Gazette.","Flie relevance: a construction company that orders road transport from foreign carriers, or that receives goods as consignee of a transport contract (for example material deliveries carried by a foreign haulier hired by a supplier), may be treated as the principal; Flie's vehicle features concern the company's own vehicles and do not address this.","9 December 2026, later saved texts: the bill with its explanatory memorandum (chamber-doc-56-1373-001; parliamentary document, not law) was read for articles 47 and 64 and agrees with the published Act: article 47 was never among the provisions tied to the new Criminal Code. The day 11 April 2026 is still Justel's figure (the tenth day after publication on 1 April 2026); neither the Act nor the parliamentary documents state it.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","The content of the level 4 sanction (Social Penal Code art. 101) is not stated here; it must be read in the version in force, together with the rules of Book I of the new Criminal Code on fines where they apply.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53), added to the actor that the consignee of the transport contract is treated as the principal (§ 1, 1°, second sentence, quote e25), retitled the record to name the three breached duties (Posting Act arts. 7/1/1 and 7/1/2 and Wage Protection Act art. 15ter, which is not a posting provision), adapted the Flie relevance note and added a pointer that the level 4 sanction content is not stated. Formal review cleared for the new digest.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-11","evidenceIds":["e13","e18","e19"],"note":"Start of the latest part: § 5 of art. 184/1/2 of the Social Penal Code (extra penalties), added by art. 47 of the Act of 16 March 2026. The Act was published on 1 April 2026 and its art. 64 does not list art. 47, so the ordinary start after publication applies; Justel gives 11 April 2026. The offences of §§ 2 to 4 apply since 11 July 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7aedd97e-2d2f-4a1b-a121-204514c2582d

- inputSha256: `03e77fe107ee41b80e4fbdfc21fd96d7ce68ac905c1fc9fc915f8af4fc542b46`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (context), social-penal-code-2010/p-505b2baa3a161f6dea333327 (cited), social-penal-code-2010/p-ede9cd6a4fbd3862c7893911 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7aedd97e-2d2f-4a1b-a121-204514c2582d","kind":"reference","title":"Social Penal Code, art. 24, §§ 4 and 5: powers of social inspectors during a visit of inhabited rooms","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden\nbedoeld in Boek 1, Titel 2, Hoofdstuk 2, afdelingen 1, 2 en 3, met uitzondering van de opsporing van\ninformatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,\ntweede lid."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot\nvisitatie uit te voeren."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors who visit inhabited rooms.","evidenceIds":["e1"]},"action":{"text":"Have all powers of Book 1, Title 2, Chapter 2, sections 1, 2 and 3.","evidenceIds":["e1"]},"conditions":[{"text":"Under § 5 they can call on the police, where necessary, to carry out an authorisation for a visit.","evidenceIds":["e2"]}],"exceptions":[{"text":"Excluded are the search for information carriers of art. 28 and the powers of arts. 30, 31, 32, 33 and 34, second paragraph.","evidenceIds":["e1"]}],"timing":[{"text":"§ 5 applies from 1 July 2024 according to the publisher.","evidenceIds":["e3"]}],"limitations":["The articles referred to were not examined for this record.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71; this record states only the powers during the visit and police assistance (art. 24, §§ 4 and 5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","evidenceIds":["e1"],"note":"Atomic successor: the powers during the visit and police assistance (art. 24, §§ 4 and 5)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e3"],"note":"Start of § 5 of art. 24 of the Social Penal Code (help of the police), added by art. 16 of the Act of 15 May 2024, according to Justel. § 4 shows no amendment mark and applies since 1 July 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f

- inputSha256: `71518ffb228fec2e7b5c52aea27750dd7a489e18a56c6075e874183eb0975577`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-7e5e295e69f8604d06978951 (context), social-penal-code-2010/p-e1fdb8648d43005aefa4b8c1 (cited), social-penal-code-2010/p-ac363ed9af0e03996bd29793 (context), social-penal-code-2010/p-524633bdeaddcac3d434997f (context), social-penal-code-2010/p-9ef0043927d3f7c727093a05 (cited), social-penal-code-2010/p-af1e4ee61fa5e68faa6b8c3c (context), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (context), programme-act-2006-12-27/p-65b7ad063f5d0db8646f82b7 (cited), programme-act-2006-12-27/p-8b6a4a42c1f6f347364582ca (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f","kind":"prohibition","title":"Social Penal Code art. 182 § 2 (Programme Act (I) 2006 art. 156): a posted self-employed person who makes no Limosa declaration to RSVZ before starting a professional activity in Belgium commits a level 3 offence","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-e1fdb8648d43005aefa4b8c1","quote":"Art. 182. Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9ef0043927d3f7c727093a05","quote":"§ 2. Met een sanctie van niveau 3 wordt bestraft, de gedetacheerde zelfstandige die"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9ef0043927d3f7c727093a05","quote":"geen melding bij het\nRijksinstituut voor de sociale verzekeringen der zelfstandigen heeft gedaan voorafgaand aan de uitoefening van\neen beroepsactiviteit als gedetacheerd zelfstandige"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-65b7ad063f5d0db8646f82b7","quote":"De inbreuken op de bepalingen van dit hoofdstuk en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-9ef0043927d3f7c727093a05","quote":"de gedetacheerde zelfstandige die, in strijd met hoofdstuk VIII"},{"id":"e6","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e7","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e9","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e13","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"De sanctie van niveau 3 bestaat uit een van de volgende straffen:"},{"id":"e18","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"The posted self-employed person.","evidenceIds":["e2"]},"action":{"text":"Is punishable with a level 3 sanction for not declaring to RSVZ, in breach of chapter VIII of title IV of the Programme Act (I) of 27 December 2006 and its implementing decrees, before starting a professional activity as posted self-employed person in Belgium.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The failure is measured against chapter VIII of title IV of the Programme Act (I) of 27 December 2006 and its implementing decrees (Programme Act art. 156).","evidenceIds":["e5","e4"]}],"timing":[{"text":"Level 3 amounts: art. 101 as replaced by art. 21 of the Act of 16 March 2026 applies from 1 September 2026 (art. 64 of that Act with art. 38 of the Book I introduction Act as amended by art. 252 of the Act of 30 March 2026). Immediately before that date, art. 101 as replaced by the Act of 15 May 2024 gave level 3 as a criminal fine of EUR 200 to 2,000 or an administrative fine of EUR 100 to 1,000, before surcharge; earlier versions are not restated.","evidenceIds":["e9","e17","e10","e11","e12","e13","e16"]}],"quantities":[{"text":"Level 3 from 1 September 2026 consists of one of several penalties, among them a criminal fine of EUR 1,600 to 16,000 or an administrative fine of EUR 800 to 8,000 (art. 101; the other options listed there are a probation penalty, a work penalty and a fine based on the advantage), before surcharge decimes.","evidenceIds":["e14","e15","e17"]},{"text":"Surcharge decimes come on top of these amounts, for administrative fines too (art. 102). From 1 September 2026 the Act of 5 March 1952 increases fines by '2,5 opdecimes' (art. 2 of the Act of 16 March 2026, listed in art. 64); read arithmetically this is a factor 1.25, a reading the law does not state. Earlier surcharge periods are recorded in lk-7cf34716-000a-41f7-89d3-638e066372a6.","evidenceIds":["e6","e7","e8","e11"]}],"limitations":["Split in LR5 from lk-39faef93-3381-4c7b-913d-b8d620f0baeb; passages p-e1fdb8648d43005aefa4b8c1 (heading) and p-9ef0043927d3f7c727093a05 (art. 182 § 2), p-65b7ad063f5d0db8646f82b7 (Programme Act art. 156), sanction levels p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a, Act of 16 March 2026 arts. 21 and 64, Act of 15 May 2024 art. 45.","§ 2 contains no sentence multiplying the fine or allowing the penalties of arts. 106 and 107; those sentences in § 1 refer to the infringements of § 1, first paragraph. Whether the fine is multiplied per self-employed person is not stated; not resolved here.","The offence only arises where a declaration is required: since 1 January 2019 the declaration of posted self-employed persons is limited to risk sectors (lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc; risk sectors lk-f77164ce-01a4-4c8a-b8c7-1229f386296f; construction under the Limosa royal decree art. 3, 1° lk-88bfb069-9fc6-4654-89cf-681963ecfae8), and the Limosa royal decree art. 2 excludes some posted self-employed persons (lk-293d35e4-72e3-423f-ad1d-48a9e376bc96). The employer offence of § 1 is in lk-576886d9-cf63-4480-ae23-9ce3b7f0d55a.","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived (social-penal-code-2010), page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","For Flie: Flie does not make Limosa declarations; a Belgian construction company meets this as client of posted self-employed persons, context for the L-1 check.","LR5 improvement 2026-12-16: split from the compound record lk-39faef93-3381-4c7b-913d-b8d620f0baeb after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states art. 182 § 2 (the posted self-employed person's missing Limosa declaration to RSVZ), level 3, with the amounts before and from 1 September 2026. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-39faef93-3381-4c7b-913d-b8d620f0baeb","evidenceIds":["e2"],"note":"Atomic successor: Social Penal Code art. 182 § 2 (posted self-employed person)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e9","e10","e11","e12","e18"],"note":"Start of the latest amounts that this record states: the level 3 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The offence of art. 182, § 2, itself is older; its own start is not stated in the record. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8684cd8d-38b4-495e-b402-3198394edfeb

- inputSha256: `9724a3a93dc65120c2638842ac06c5d8ae28bf1760a474a84be118d902667c52`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-e1fdb8648d43005aefa4b8c1 (context), social-penal-code-2010/p-ac363ed9af0e03996bd29793 (cited), social-penal-code-2010/p-524633bdeaddcac3d434997f (cited), social-penal-code-2010/p-9ef0043927d3f7c727093a05 (cited), social-penal-code-2010/p-af1e4ee61fa5e68faa6b8c3c (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (context), programme-act-2006-12-27/p-65b7ad063f5d0db8646f82b7 (cited), programme-act-2006-12-27/p-8b6a4a42c1f6f347364582ca (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (cited), social-criminal-law-amendment-act-2026-03-16/p-234ba989cb0cc89c608d26d7 (cited), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0dae10462ccb2b0a3afa26ed (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-00f773a032c2b6193c2246fb (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-2d97319f38c895d12f3f6b4c (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), social-criminal-law-amendment-act-2026-03-16/p-621b43109fb78ab91e91603b (context), social-criminal-law-amendment-act-2026-03-16/p-8e1f8f4f0c2455479839cf89 (cited), social-criminal-law-amendment-act-2026-03-16/p-7cf06b95c45c28833e9e9114 (context), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-7f6ed655a6ff0835a3969c7e (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), social-criminal-law-amendment-act-2026-03-16/p-3bfbe3fe8b109295ddffa6c5 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8684cd8d-38b4-495e-b402-3198394edfeb","kind":"prohibition","title":"Social Penal Code art. 182 § 1, 4° (Programme Act (I) 2006 art. 156): from 1 July 2024, an employer, appointee or agent that makes no new Limosa declaration to RSZ before the declared end of a posting that lasts longer than first declared commits a level 4 offence, fine multiplied per employee","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-ac363ed9af0e03996bd29793","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft :"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-ac363ed9af0e03996bd29793","quote":"[3 4° de werkgever, zijn aangestelde of zijn lasthebber die, vóór het einde van de aangegeven duur, geen"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-524633bdeaddcac3d434997f","quote":"nieuwe melding bij de Rijksdienst voor sociale zekerheid gedaan heeft wanneer de detachering langer duurt dan\nde oorspronkelijk aangegeven duur.]3"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-524633bdeaddcac3d434997f","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken\nwerknemers"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-524633bdeaddcac3d434997f","quote":"Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106\nen 107 uitspreken.]4"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-9ef0043927d3f7c727093a05","quote":"(3)<W 2024-05-15/19, art. 95, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-9ef0043927d3f7c727093a05","quote":"(4)<W 2026-03-16/16, art. 44, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-65b7ad063f5d0db8646f82b7","quote":"De inbreuken op de bepalingen van dit hoofdstuk en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-f4811a4c5cfef356930d93b3","quote":"een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-f4811a4c5cfef356930d93b3","quote":"een administratieve geldboete van 2400 tot 28.000 euro."},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e20","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e21","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e22","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e23","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e24","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit "},{"id":"e25","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e26","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-00f773a032c2b6193c2246fb","quote":"Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken."},{"id":"e27","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"39, 40, 42, 43, 45, 1"},{"id":"e28","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-8e1f8f4f0c2455479839cf89","quote":"Publicatie: 1 april 2026"},{"id":"e32","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:"},{"id":"e33","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de"},{"id":"e34","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000"},{"id":"e35","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het"},{"id":"e36","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"dubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e37","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e38","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>"},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e40","sourceId":"subcontracting-act-2024-05-15","passageId":"p-ea19893cef3279d9efdff27b","quote":"Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:"},{"id":"e41","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e42","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-234ba989cb0cc89c608d26d7","quote":"worden de woorden \"geldboete van minimum vijfhonderd euro\" vervangen door de woorden \"geldboete van minimum 4000 euro\" en de woorden \"met als maximum tweeduizend euro\" vervangen door de woorden \"met als maximum 16.000 euro\"."},{"id":"e43","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"The employer, its appointee or agent, where it posted an employee and declared a posting duration.","evidenceIds":["e5"]},"action":{"text":"Is punishable with a level 4 sanction for not making a new declaration to RSZ before the end of the declared period when the posting lasts longer than the duration first declared (§ 1, 4°).","evidenceIds":["e2","e5","e6"]},"conditions":[{"text":"Trigger: the posting lasts longer than the originally declared duration and no new declaration was made before the end of the declared duration.","evidenceIds":["e5","e6"]},{"text":"The declaration duty itself follows from chapter VIII of title IV of the Programme Act (I) of 27 December 2006 and its implementing decrees (Programme Act art. 156); § 1, 4° does not itself refer to that chapter.","evidenceIds":["e13"]},{"text":"The court may also impose the penalties of arts. 106 and 107 for the § 1 infringements.","evidenceIds":["e8"]}],"timing":[{"text":"§ 1, 4° was inserted by art. 95 of the Act of 15 May 2024 and applies from 1 July 2024; failures before that date are not punishable under 4°.","evidenceIds":["e5","e9"]},{"text":"Corrected: the judge's power to add the penalties of arts. 106 and 107 (§ 1, last paragraph) comes from art. 44 of the Act of 16 March 2026, published on 1 April 2026. Art. 64 of that Act, as published, lists the articles that enter into force with the new Criminal Code (1 September 2026) and does not list art. 44, so art. 44 follows the ordinary commencement after publication; the Act states no date for it. Justel's footnote in the consolidated Code gives 1 September 2026 (e10); that is Justel's annotation, not the Act.","evidenceIds":["e8","e10","e26","e27","e17","e28"]},{"text":"The level 4 amounts stated here are those of art. 101 as replaced by art. 21 of the Act of 16 March 2026, which art. 64 puts into force with Books I and II of the new Criminal Code, on 1 September 2026. For offences before that date the earlier art. 101 (Act of 15 May 2024) gave level 4 as imprisonment of six months to three years and a criminal fine of EUR 600 to 7,000, or one of those alone, or an administrative fine of EUR 300 to 3,500, before surcharge.","evidenceIds":["e14","e17","e18","e19","e20","e24","e25"]},{"text":"Art. 101/1 was inserted by art. 46 of the Act of 15 May 2024, whose art. 138 puts it into force on the day the Act introducing Book 1 of the Criminal Code enters into force, 1 September 2026 (art. 38 of that Act as amended by the Act of 30 March 2026); art. 22 of the Act of 16 March 2026 replaced EUR 500 and EUR 2,000 by EUR 4,000 and EUR 16,000, and art. 64 of that Act lists art. 22 among the articles in force on that same day. Justel's footnote gives 8 April 2026 for the insertion; that annotation does not match art. 138 read with the postponed Book 1 date and is kept as documentation only. On this reading the EUR 500 and EUR 2,000 wording never applied.","evidenceIds":["e38","e39","e40","e41","e42","e17","e18","e19","e20"]}],"quantities":[{"text":"Level 4: among other alternatives, a criminal fine of EUR 4,800 to 56,000 or an administrative fine of EUR 2,400 to 28,000 (art. 101 as in force from 1 September 2026); the fine is multiplied by the number of employees concerned. For an offence committed by a legal person the criminal fine is set by art. 101/1 instead (next claim); the administrative fine is the same for natural and legal persons.","evidenceIds":["e2","e7","e11","e12","e15","e16"]},{"text":"Criminal fine for a legal person at level 4 from 1 September 2026 (art. 101/1): a minimum of EUR 4,000 multiplied by the number of months of the minimum custodial sentence, but not lower than the minimum fine set for the offence, and a maximum of EUR 16,000 multiplied by the number of months of the maximum custodial sentence, but not lower than double the maximum fine set for the offence. With the level 4 imprisonment of six months to three years (art. 101), this reads arithmetically as EUR 24,000 to 576,000 before surcharge decimes and before the multiplication per worker; the Code does not state these figures.","evidenceIds":["e32","e33","e34","e35","e36","e37"]},{"text":"Surcharge decimes come on top of these amounts, for administrative fines too (art. 102). From 1 September 2026 the Act of 5 March 1952 increases fines by '2,5 opdecimes' (art. 2 of the Act of 16 March 2026, listed in art. 64); read arithmetically this is a factor 1.25, a reading the law does not state. Earlier surcharge periods are recorded in lk-7cf34716-000a-41f7-89d3-638e066372a6.","evidenceIds":["e21","e22","e23","e18"]}],"limitations":["Split in LR5 from lk-39faef93-3381-4c7b-913d-b8d620f0baeb via lk-576886d9-cf63-4480-ae23-9ce3b7f0d55a; passages p-e1fdb8648d43005aefa4b8c1, p-ac363ed9af0e03996bd29793 and p-524633bdeaddcac3d434997f (art. 182 § 1), p-9ef0043927d3f7c727093a05 (footnotes), p-65b7ad063f5d0db8646f82b7 (Programme Act art. 156) and the passages of arts. 101, 102 and of the amending Acts cited in the evidence.","The offence only arises where a declaration is required. The Limosa royal decree of 20 March 2007 excludes several groups of posted employees from the declaration (art. 1, 1° to 5°: lk-64f26606-534d-467d-889d-16e7930340c6; art. 1, 6° to 11°: lk-db4954ee-adcb-4656-8f32-ac88461f90aa, lk-786ab072-8171-4272-bf4e-8106442c01e2, lk-bd7305a1-96c5-4380-895b-321d7df9fb50, lk-764a947b-a2d4-448a-a4e0-ca8996395773, lk-f897c7b0-ec38-459a-af7c-00d106f98f0e, lk-012e47c6-9be7-45fc-bcbc-938479d488f8); the declaration duty is recorded in lk-a322e43e-741e-4047-87ae-9f13d4d84f86 and the client's sanction in lk-538b2bc3-781a-4a02-b451-c88c7e40ad35 (art. 183).","The § 2 offence of the posted self-employed person is recorded in lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f. Art. 182, § 1, 2° and 3° (posting declarations of road-transport drivers under the Posting Act 2002, art. 7/1/2) are not claimed here; see lk-77edb521-139f-45c3-bff5-2ade20cb3cca for the road-transport principal. Arts. 106 and 107 (operating and professional bans) are recorded in lk-3c20644c-a97a-4c94-93d6-cb7966e9621f and were not re-read.","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived (social-penal-code-2010), page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026, read in the consolidated Code (passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a) and in the amending Act of 16 March 2026 (art. 21). The surcharge decimes are now recorded as a quantity claim; art. 103 caps a multiplied fine at 100 times the maximum. Whether a criminal or administrative route is taken is decided by the prosecutor and the administration, not modelled here; how an offence that continues across 1 September 2026 is treated is not stated in the texts read.","Arts. 110/1 and 115/1 (intent as aggravating factor for level 4 offences; from 1 February 2026 a fine floor of half the level 4 maximum) are recorded in lk-9635572e-12a1-4bf8-bc25-4dc94c96966e and not repeated here.","For Flie: Flie does not make Limosa declarations; a Belgian construction company is usually the client, not the declaring employer, so this matters as context for the L-1 check.","LR5 improvement 2026-12-16: split from the compound record lk-39faef93-3381-4c7b-913d-b8d620f0baeb after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states art. 182 § 1, 1° and 4° (the employer's missing Limosa declaration or extension declaration), level 4, with the amounts before and from 1 September 2026. Quotations re-checked against the archived texts. The original keeps its text and history.","LR5 improvement 2026-12-16: after the final review run-lr5-opus-w13-ac87-fa (package lp-42e0168952fe127838a1326f) the legal-person criminal fine of Social Penal Code art. 101/1 (inserted by the Act of 15 May 2024, amended by art. 22 of the Act of 16 March 2026, both from 1 September 2026) was added as a quantity with its commencement; the art. 101 criminal fine range now points to it. Not checked: how art. 101/1 combines with the multiplication per worker and the art. 103 cap of 100 times the maximum fine, and with the Book I Criminal Code rules on legal persons (art. 101/3 equates level 4 with Criminal Code level 3).","LR5 improvement 2026-12-16: split from lk-576886d9-cf63-4480-ae23-9ce3b7f0d55a after a blind final review (run-lr5-opus-w13-fin2a-fb, package lp-9a917b593ba7e04a101f096e) found it joined two offences of art. 182 § 1 with different triggers and histories; this record states § 1, 4° (no new declaration before the end of the declared duration when the posting lasts longer, inserted from 1 July 2024) only, with the shared multiplication per employee, the arts. 106-107 paragraph and the level 4 amounts. The § 1, 1° offence (no prior declaration) is the sibling successor lk-360e8c70-bb26-4032-b9ab-c765572483aa. The citation of Justel's 1 September 2026 footnote for art. 44 now points to e10, not e12. The 2013 trainee history of § 1 is kept in the sibling only.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-576886d9-cf63-4480-ae23-9ce3b7f0d55a","evidenceIds":["e5"],"note":"Atomic successor: Social Penal Code art. 182 § 1, 4° (missing new declaration on extension, from 1 July 2024)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e14","e17","e18","e19","e43"],"note":"Start of the latest amounts that this record states: the level 4 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. Justel gives the same date for the added power to impose the penalties of arts. 106 and 107 (art. 44 of that Act); under the Act as published that part may have started earlier, in April 2026. The offence of art. 182, § 1, 4°, itself applies since 1 July 2024. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5

- inputSha256: `53a1877c474f6c080355a4b842182346ccc57185f01c89492bd1bc734a4155e0`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-625f20fd330ce7c43e7d963f (context), social-penal-code-2010/p-713da5a7a92f16fee0278c0a (cited), social-penal-code-2010/p-9a97a2a57c6689745849a4f9 (cited), social-penal-code-2010/p-28a869820e5092b1495bd5f1 (cited), social-penal-code-2010/p-699213a143fc8b48af97ad9a (cited), social-penal-code-2010/p-2c9274340d5d4490480358f1 (cited), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5","kind":"exception","title":"Social Penal Code, art. 100/17: the right to restriction of processing can be postponed, limited or excluded during social inspections","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-713da5a7a92f16fee0278c0a","quote":"om de doelstellingen van algemeen belang van de sociale\nzekerheid te waarborgen, kan het recht op beperking van de verwerking worden uitgesteld, beperkt of\nuitgesloten, voor wat betreft"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-713da5a7a92f16fee0278c0a","quote":"De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de\nopvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de\nprocedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle\nof een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de\nvoormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek of\nde voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te\nschenden."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"§ 3. Bij ontvangst van een verzoek tot beperking van de verwerking bevestigt de functionaris voor de\ngegevensbescherming van de verwerkingsverantwoordelijke de ontvangst hiervan."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of\njuridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de\nGegevensbeschermingsautoriteit."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over\nde mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te\nstellen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene\npas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in\nvoorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de\nrechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de\nbevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld\nnadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp\nvan het onderzoek dat of van de controle die de weigering van de beperking van de verwerking rechtvaardigt."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"kan achterwege worden gelaten wanneer de verstrekking daarvan één van de doelstellingen genoemd\nin § 1, tweede lid, zou ondermijnen."},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere\nweigering of beperking van zijn recht op beperking van de verwerking van de hem betreffende\npersoonsgegevens alsook van de redenen voor deze weigering of beperking."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"kan die termijn indien nodig met nog eens twee maanden worden verlengd. De\nverwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van\ndeze verlenging en van de redenen voor het uitstel."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 18 van\nde algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar\nvanaf de ontvangst van het verzoek dat is ingediend in toepassing van dit artikel 18."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-9a97a2a57c6689745849a4f9","quote":"met een maximale bewaartermijn die [2 vijf jaar]2 na de\ndefinitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen die\nvoortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag overschrijden."}],"actor":{"text":"The social inspection services and the other services listed in § 1, as controllers of the personal data.","evidenceIds":["e1"]},"action":{"text":"May postpone, limit or exclude the right to restriction of processing of art. 18 of the General Data Protection Regulation, to safeguard the general-interest objectives of social security.","evidenceIds":["e1"]},"conditions":[{"text":"The processing serves the preparation, organisation, management and follow-up of investigations by these services, including procedures for an administrative fine or sanction.","evidenceIds":["e2"]},{"text":"The derogation applies while the person is under control or investigation or related preparatory work, and while the listed services handle the documents to bring proceedings.","evidenceIds":["e3"]},{"text":"It applies only insofar as using the right would harm the control, the investigation or the preparatory work, or threatens to breach the secrecy of the criminal investigation or the safety of persons.","evidenceIds":["e4"]},{"text":"The data protection officer of the controller confirms receipt of the request, gives the factual or legal reasons, keeps them available for the Data Protection Authority, and informs the person of the possibility of a complaint to that Authority and an appeal to a court.","evidenceIds":["e5","e6","e7"]},{"text":"The exception is lifted at once after the control or investigation is closed, except in the two cases of transfer below.","evidenceIds":["e8"]},{"text":"If the file goes to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended and, where applicable, after the service for administrative fines has decided. Information gathered on the instructions of the judicial authorities may be disclosed only with their express authorisation.","evidenceIds":["e9","e10"]},{"text":"If the file goes to the administration or institution that decides on the findings, the rights are restored only after that decision.","evidenceIds":["e11"]}],"exceptions":[{"text":"The derogation does not cover data unrelated to the subject of the investigation or control that justifies it.","evidenceIds":["e12"]},{"text":"The information about a refusal or limitation may be omitted if giving it would undermine one of the objectives named in § 1, second paragraph.","evidenceIds":["e13"]}],"timing":[{"text":"The data protection officer informs the person in writing of a refusal or limitation and its reasons, without delay and at the latest one month after receipt of the request. That period can be extended by two months where needed; the controller informs the person of the extension and its reasons within one month after receipt.","evidenceIds":["e14","e15"]},{"text":"The preparatory work during which the right is not applied may last at most one year from receipt of the request. This limit is stated for the preparatory work only.","evidenceIds":["e16"]},{"text":"Inserted from 10 September 2018 and amended from 22 June 2023 according to the publisher.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Data resulting from the derogation are kept no longer than necessary and at most five years after the final end of the proceedings and appeals. Exceptions apply to archiving, research and statistics.","evidenceIds":["e19"]}],"limitations":["Art. 23 of the General Data Protection Regulation sets its own requirements for such restrictions, including necessity and proportionality. They were not examined for this record, and whether a restriction is justified in a given case is UNKNOWN.","These rules apply to the inspection services as controllers. They do not allow an employer to refuse a request of a worker.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","Split on 23 December 2026 from lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b; this record states only the right to restriction of processing (art. 100/17).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","evidenceIds":["e1"],"note":"Atomic successor: the right to restriction of processing (art. 100/17)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-22","evidenceIds":["e18"],"note":"Start of the current wording of art. 100/17 of the Social Penal Code, amended by art. 36 of the Act of 13 May 2023, according to Justel; the five-year limit for keeping data is part of that change. The article itself was inserted on 10 September 2018, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61

- inputSha256: `ce08f7266045728fe396f136993ea0329f8bc918489001cc384b4a123c371b4c`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-87bd590fedb882b5dcb8ad75 (context), social-penal-code-2010/p-14e19e4fa305f7ce6439158d (cited), social-penal-code-2010/p-15673ff26b9dec068acb87b7 (cited), social-penal-code-2010/p-1d011a9824134d693136fb56 (cited), social-penal-code-2010/p-66cb644169763ff6b3575d7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61","kind":"prohibition","title":"Social Penal Code, art. 39, § 2: images by social inspectors in inhabited rooms require an authorisation of the investigating judge, with one exception","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken\nvan beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe\nbeschikken over een machtiging uitgereikt door de onderzoeksrechter."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"Het verzoek dat de sociaal inspecteur\naan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-15673ff26b9dec068acb87b7","quote":"artikel 24, § 2."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-15673ff26b9dec068acb87b7","quote":"Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de\nvaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering\nvan hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May make findings with images in inhabited rooms only with an authorisation issued by the investigating judge.","evidenceIds":["e1"]},"conditions":[{"text":"The request to the investigating judge contains at least the information listed in art. 24, § 2.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"No authorisation for the images is required if two conditions are met together. The images are intended to establish infringements of the legislation on the well-being of workers at work, and an occupational accident has occurred or could occur as a result of that infringement.","evidenceIds":["e4"]}],"timing":[{"text":"The current wording of art. 39 includes changes from 1 July 2024 according to the publisher.","evidenceIds":["e5"]}],"limitations":["The exception concerns only the authorisation for making images. It gives no access to the inhabited rooms; art. 24 governs access.","The index labels two passages of art. 39 as art. 24, because the text refers to \"artikel 24, § 2\" at the start of a line. In the archived text they follow art. 39, § 2, directly and belong to art. 39.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5; this record states only images in inhabited rooms (art. 39, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5","evidenceIds":["e1"],"note":"Atomic successor: images in inhabited rooms (art. 39, § 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e5"],"note":"Start of the current wording of art. 39 of the Social Penal Code, amended by art. 23 of the Act of 15 May 2024, according to Justel. The need for an authorisation and its exception show no amendment mark and are older. An earlier wording applied from 1 July 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346

- inputSha256: `e1782031d1890dfe6c9896eaeb7cf611eb1c008367edfc2e6ee7d1ac6be58727`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (context), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (cited), social-penal-code-2010/p-505b2baa3a161f6dea333327 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346","kind":"deadline","title":"Social Penal Code, art. 24, § 3: the investigating judge gives a reasoned decision within 48 hours, and the supporting documents are added to the file","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"De beslissing van de onderzoeksrechter is met redenen omkleed."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"Tegen deze beslissing is geen beroep mogelijk."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"De beslissing van de onderzoeksrechter ten gevolge van een verzoek tot visitatie voor de toegang tot de\nbewoonde ruimten na 21 uur en voor 5 uur is echter bijzonder gemotiveerd."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"Met uitzondering van de stukken waaruit de identiteit van de indiener van een eventuele klacht of aangifte kan\nworden afgeleid en onverminderd de toepassing van artikel 59 dient het geheel van de motiveringsstukken tot\nhet bekomen van de machtiging tot visitatie, zoals bedoeld in § 2, eerste lid, aan het strafdossier of aan het\ndossier in het kader waarvan een administratieve geldboete kan worden opgelegd, te worden toegevoegd."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"The investigating judge who receives the request.","evidenceIds":["e1"]},"action":{"text":"Gives a reasoned decision on the request. No appeal is possible.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For access after 21:00 and before 5:00 the decision states special reasons.","evidenceIds":["e4"]},{"text":"All supporting documents for the authorisation are added to the criminal file or to the file in which an administrative fine can be imposed.","evidenceIds":["e5"]}],"exceptions":[{"text":"Documents from which the identity of a person who made a complaint or report can be derived are not added. Art. 59 continues to apply.","evidenceIds":["e5"]}],"timing":[{"text":"Within at most 48 hours after receipt of the request.","evidenceIds":["e1"]}],"quantities":[{"text":"48 hours.","evidenceIds":["e1"]}],"limitations":["Art. 59 was not examined for this record.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71; this record states only the decision of the investigating judge and the file (art. 24, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","evidenceIds":["e1"],"note":"Atomic successor: the decision of the investigating judge and the file (art. 24, § 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e6"],"note":"Art. 24, § 3, of the Social Penal Code shows no amendment mark in the archived consolidation, so its wording starts with the Code itself, on 1 July 2011 according to the Justel header. The same power may have existed earlier in another Act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999

- inputSha256: `5ca98f03388b10dc6864114a1fe1b05b5287e518acf4f37aafe3419613ddabaf`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-833bfbf2ee87a691ff9d4faf (context), social-penal-code-2010/p-fb94f78a464022bd32754c20 (cited), social-penal-code-2010/p-f467f07497c2f726acfccbc4 (cited), social-penal-code-2010/p-2d7870e25fbe4b2dd60df952 (cited), social-penal-code-2010/p-a2ba7eb2253918492b933d0c (cited), social-penal-code-2010/p-4353836d43fedffa3eba085d (cited), social-penal-code-2010/p-f09fd321a6eb0d18622cb78b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999","kind":"exception","title":"Social Penal Code, art. 100/15: the right of access can be wholly or partly postponed and limited during social inspections","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-fb94f78a464022bd32754c20","quote":"om de doelstellingen van algemeen belang van de sociale\nzekerheid te waarborgen, kan het recht op inzage van de hem betreffende persoonsgegevens geheel of\ngedeeltelijk worden uitgesteld en beperkt"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-fb94f78a464022bd32754c20","quote":"De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de\nopvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de\nprocedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een\ncontrole of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door\nde voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het\nonderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van\npersonen dreigt te schenden."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"§ 3. Bij ontvangst van een verzoek tot inzage bevestigt de functionaris voor de gegevensbescherming van de\nverwerkingsverantwoordelijke de ontvangst hiervan."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of\njuridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de\nGegevensbeschermingsautoriteit."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over\nde mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te\nstellen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,\neerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene\npas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in\nvoorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de\nrechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de\nbevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de\nbetrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het\nonderzoek.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die los staan van het voorwerp\nvan het onderzoek dat of van de controle die de weigering of beperking van inzage rechtvaardigt."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"kan achterwege worden gelaten\nwanneer de verstrekking daarvan één van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen."},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere\nweigering of beperking van zijn recht op inzage van de hem betreffende gegevens alsook van de redenen voor\ndeze weigering of beperking."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"kan die termijn indien nodig met\nnog eens twee maanden worden verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één\nmaand na ontvangst van het verzoek in kennis van deze verlenging en van de redenen van het uitstel."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 15 van\nde algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar\nvanaf de ontvangst van het verzoek dat is ingediend met toepassing van artikel 15."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 63, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"(2)<W 2023-05-13/17, art. 34, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-f467f07497c2f726acfccbc4","quote":"met een maximale bewaartermijn die [2 vijf jaar]2\nna de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen\ndie voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag\noverschrijden."}],"actor":{"text":"The social inspection services and the other services listed in § 1, as controllers of the personal data.","evidenceIds":["e1"]},"action":{"text":"May wholly or partly postpone and limit the right of access of art. 15 of the General Data Protection Regulation, to safeguard the general-interest objectives of social security.","evidenceIds":["e1"]},"conditions":[{"text":"The processing serves the preparation, organisation, management and follow-up of investigations by these services, including procedures for an administrative fine or sanction.","evidenceIds":["e2"]},{"text":"The derogation applies while the person is under control or investigation or related preparatory work, and while the listed services handle the documents to bring proceedings.","evidenceIds":["e3"]},{"text":"It applies only insofar as using the right would harm the control, the investigation or the preparatory work, or threatens to breach the secrecy of the criminal investigation or the safety of persons.","evidenceIds":["e4"]},{"text":"The data protection officer of the controller confirms receipt of the request, gives the factual or legal reasons, keeps them available for the Data Protection Authority, and informs the person of the possibility of a complaint to that Authority and an appeal to a court.","evidenceIds":["e5","e6","e7"]},{"text":"The exception is lifted at once after the control or investigation is closed, except in the two cases of transfer below.","evidenceIds":["e8"]},{"text":"If the file goes to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended and, where applicable, after the service for administrative fines has decided. Information gathered on the instructions of the judicial authorities may be disclosed only with their express authorisation.","evidenceIds":["e9","e10"]},{"text":"If the file goes to the administration or institution that decides on the findings, the rights are restored only after that decision.","evidenceIds":["e11"]}],"exceptions":[{"text":"The derogation does not cover data unrelated to the subject of the investigation or control that justifies it.","evidenceIds":["e12"]},{"text":"The information about a refusal or limitation may be omitted if giving it would undermine one of the objectives named in § 1, second paragraph.","evidenceIds":["e13"]}],"timing":[{"text":"The data protection officer informs the person in writing of a refusal or limitation and its reasons, without delay and at the latest one month after receipt of the request. That period can be extended by two months where needed; the controller informs the person of the extension and its reasons within one month after receipt.","evidenceIds":["e14","e15"]},{"text":"The preparatory work during which the right is not applied may last at most one year from receipt of the request. This limit is stated for the preparatory work only.","evidenceIds":["e16"]},{"text":"Inserted from 10 September 2018 and amended from 22 June 2023 according to the publisher.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Data resulting from the derogation are kept no longer than necessary and at most five years after the final end of the proceedings and appeals. Exceptions apply to archiving, research and statistics.","evidenceIds":["e19"]}],"limitations":["Art. 23 of the General Data Protection Regulation sets its own requirements for such restrictions, including necessity and proportionality. They were not examined for this record, and whether a restriction is justified in a given case is UNKNOWN.","These rules apply to the inspection services as controllers. They do not allow an employer to refuse a request of a worker.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","Split on 23 December 2026 from lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b; this record states only the right of access (art. 100/15).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","evidenceIds":["e1"],"note":"Atomic successor: the right of access (art. 100/15)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-22","evidenceIds":["e18"],"note":"Start of the current wording of art. 100/15 of the Social Penal Code, amended by art. 34 of the Act of 13 May 2023, according to Justel; the five-year limit for keeping data is part of that change. The article itself was inserted on 10 September 2018, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b34a8f94-b021-48b9-94d3-96c0f2f93230

- inputSha256: `e4b17143680634b706426e57d497bc4ab8b8815861b4468d52628ad8a9613b08`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-3f91a00b79a77682a359f6b3 (context), social-penal-code-2010/p-e883483edb6eb643587bd161 (cited), social-penal-code-2010/p-ccdc2aa03a0518de161c4b2a (context), social-penal-code-2010/p-d5a23f2f5a12f32e12046dec (context), social-penal-code-2010/p-90ffbba0fe38bf8907e94c54 (cited), social-penal-code-2010/p-ea0f0eb783e909530305d0ec (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (context), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (cited), social-penal-code-aggravation-act-2025-12-19/p-c7e74f3d3396a58fd38e10ba (cited), social-penal-code-aggravation-act-2025-12-19/p-4315560480c8009f60e612e6 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), social-penal-code-aggravation-act-2025-12-19/p-f41f154089c7bf345ae6da53 (cited), social-penal-code-aggravation-act-2025-12-19/p-4cfb67e6bb82fa35a83e2074 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-395fbfc139c38c2a6c2e9791 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-ac77a407bfbb15bc1b8b2e39 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-7cee2da824e3d15a3b196ba7 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b34a8f94-b021-48b9-94d3-96c0f2f93230","kind":"threshold","title":"Social Penal Code arts. 110/1 and 115/1, second and third paragraphs (from 1 February 2026): a criminal fine imposed may not be lower than half the maximum level-4 criminal fine of art. 101, and an administrative fine not lower than half the maximum level-4 administrative fine, except where intent already raised the sanction to level 4","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"[2 Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"[2 Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e11","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-44dbff1e5c209965abbb82c7","quote":"Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:"},{"id":"e12","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-c7e74f3d3396a58fd38e10ba","quote":"Art. 4. Artikel 115/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:"},{"id":"e13","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Publicatie: 30 december 2025"},{"id":"e14","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-f41f154089c7bf345ae6da53","quote":"Art. 6. Deze wet treedt in werking op de eerste dag van de maand na afloop van een termijn van tien dagen te rekenen van de dag volgend op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e15","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e19","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"},{"id":"e22","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e23","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e24","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e26","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e27","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3"},{"id":"e28","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet"}],"actor":{"text":"The criminal judge imposing a criminal fine (art. 110/1) and the competent administration imposing an administrative fine (art. 115/1) for a level-4 infringement.","evidenceIds":["e1","e3"]},"action":{"text":"A criminal fine imposed may not be lower than half the maximum criminal fine of the level-4 sanction in art. 101; the administrative fine imposed may not be lower than half the maximum administrative fine of the level-4 sanction in art. 101.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The floor paragraphs sit in the articles on the aggravating factor for level-4 infringements committed knowingly and willingly ('opzettelijk' from 1 September 2026) but do not repeat that condition; whether they apply only where that aggravating factor is present is not settled by the binding text (see limitations).","evidenceIds":["e27","e28","e1","e3"]}],"exceptions":[{"text":"The floors (and the preceding paragraphs) do not apply to infringements for which the fact that they were committed knowingly and willingly was already taken into account to raise the sanction from a lower level to level 4.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Added by arts. 3 and 4 of the Act of 19 December 2025, published 30 December 2025, in force 1 February 2026 under its art. 6.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"quantities":[{"text":"Level-4 ranges of art. 101 from 1 September 2026 (as replaced by art. 21 of the Act of 16 March 2026, in force on the day the Criminal Code introduction Acts enter into force, 1 September 2026): criminal fine 4,800 to 56,000 euro, administrative fine 2,400 to 28,000 euro. Half the maximum is therefore 28,000 and 14,000 euro before any multiplication or surcharge; this halving is arithmetic, not stated in the text.","evidenceIds":["e16","e17","e18","e22","e23","e24","e25","e26"]},{"text":"From 1 February to 31 August 2026 the floors refer to art. 101 as replaced by art. 45 of the Act of 15 May 2024: level-4 criminal fine 600 to 7,000 euro (with or without six months to three years of imprisonment) or administrative fine 300 to 3,500 euro; half the maximum is 3,500 and 1,750 euro before surcharges (arithmetic, not stated in the text).","evidenceIds":["e19","e20","e21","e22"]}],"limitations":["Research package of lk-6890bb75-0889-4020-958f-b45d3035f6e9; passages p-e883483edb6eb643587bd161, p-90ffbba0fe38bf8907e94c54, p-a82d57cfa4ba78d7371d4f6a and the amending Acts' passages.","Sources: the amending Act of 15 May 2024 as archived from Justel; the Justel consolidated Dutch text of the Social Penal Code (amendments published up to 1 June 2026 processed, PDF dated 10 September 2026); the Act of 19 December 2025; the Official Gazette text of the Act of 16 March 2026 (arts. 21, 31, 33, 64); the Acts of 29 February 2024 introducing Books I and II of the Criminal Code. Dates of the 2024 insertion come from Justel footnotes and were not checked against the Gazette; the French text and amendments after the consolidation were not read.","Reading of the floors: the explanatory memorandum of the bill behind the Act of 19 December 2025 (Chamber document 56K1094/001, a parliamentary document, not law) presents the floors as a rule for an infringement committed with an aggravating factor and says the new provisions apply to infringements committed after their entry into force; this interpretive aid does not settle the binding text. How the floors relate to the reduction for mitigating circumstances in arts. 110 and 115 was not settled.","Surcharge decimes (Act of 5 March 1952, art. 1; applied to administrative fines by art. 102 of the Code) come on top of the art. 101 amounts and are recorded in lk-1adcd478-c1e0-42ac-9565-71dbe735dbca (seventy decimes until 31 January 2026, ninety from 1 February 2026, 2.5 from 1 September 2026); they are not repeated here. The Social Penal Code has its own sanction levels; the general Criminal Code multiplier for special laws without a penalty level does not replace them.","Wording of the exception paragraph: arts. 31 and 33 of the Act of 16 March 2026 replace 'wetens en willens' by 'opzettelijk' in arts. 110/1 and 115/1 without saying 'telkens' (each time); the consolidated code still reads 'wetens en willens' in the 2025 exception paragraph, so whether that paragraph changed too is not settled by the texts read. How the 1 September 2026 change applies to offences committed earlier was not researched.","LR5 improvement 2026-12-16: split from lk-6890bb75-0889-4020-958f-b45d3035f6e9 after a blind Opus review (run-lr5-opus-w13-fe9d-b) found it joined the aggravating-factor duty, the fine floors, the art. 101 ranges and the surcharge decimes; this record keeps the floors with their art. 101 reference amounts; the decimes are referred to lk-1adcd478 and the memorandum reading is moved to limitations (finding f2). Overlaps lk-9635572e-12a1-4bf8-bc25-4dc94c96966e, which is not assigned here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6890bb75-0889-4020-958f-b45d3035f6e9","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor holding the fine floors of arts. 110/1 and 115/1 added by the Act of 19 December 2025."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e22","e23","e24","e25","e26"],"note":"Start of the latest amounts that this record states: the level 4 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The minimum of half the maximum fine itself applies since 1 February 2026 (Act of 19 December 2025, arts. 3, 4 and 6); until 31 August 2026 it was counted on the lower amounts. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63

- inputSha256: `e8cb77ac11dc492ceadac741e516bb5083e6d1cbf13fca2584d42c1442923cf2`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-7318c7c430fc47838fdbad75 (context), social-penal-code-2010/p-b7ea3f7df8b65fd48581e85b (cited), social-penal-code-2010/p-b26ee2f13237428cbb3bc235 (context), social-penal-code-2010/p-e28083e4864339b59fe43dac (context), social-penal-code-2010/p-82ed5ec555cd77f3c576b183 (cited), social-penal-code-2010/p-b15169ea56955cad0bea9079 (context), social-penal-code-2010/p-7259d61187c678bb189301f8 (cited), social-penal-code-2010/p-7dcf95969f68b56caaf0f8d0 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (cited), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-7f6ed655a6ff0835a3969c7e (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), social-criminal-law-amendment-act-2026-03-16/p-234ba989cb0cc89c608d26d7 (cited), social-criminal-law-amendment-act-2026-03-16/p-3bfbe3fe8b109295ddffa6c5 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63","kind":"prohibition","title":"Social Penal Code art. 175/1 § 6: in a subcontracting chain, the main contractor and an intermediate contractor are punished at level 4 when an indirect subcontractor commits a § 2 infringement, if they knew beforehand that it employs illegally staying third-country nationals; fine multiplied per worker","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-b7ea3f7df8b65fd48581e85b","quote":"§ 6. Met een sanctie van niveau 4 worden bestraft de hoofdaannemer en intermediaire aannemer, in het kader"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-b7ea3f7df8b65fd48581e85b","quote":"van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een in paragraaf 2 bedoelde"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-b7ea3f7df8b65fd48581e85b","quote":"inbreuk pleegt, indien zij, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-b7ea3f7df8b65fd48581e85b","quote":"onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-b7ea3f7df8b65fd48581e85b","quote":"Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde kennisgeving zijn."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-b7ea3f7df8b65fd48581e85b","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"§ 2. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"1° niet vooraf nagegaan heeft of deze over een geldige verblijfsvergunning of een andere geldige machtiging"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"2° niet ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van zijn verblijfsvergunning"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"3° geen aangifte heeft gedaan van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"is dat de werkgever wist dat dit document een vervalsing was."},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"(1)<Ingevoegd bij W 2018-05-09/10, art. 4, 034; Inwerkingtreding : 24-12-2018>"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e19","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit "},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:"},{"id":"e23","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de"},{"id":"e24","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000"},{"id":"e25","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het"},{"id":"e26","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"dubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e27","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e28","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>"},{"id":"e29","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e30","sourceId":"subcontracting-act-2024-05-15","passageId":"p-ea19893cef3279d9efdff27b","quote":"Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:"},{"id":"e31","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e32","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-234ba989cb0cc89c608d26d7","quote":"worden de woorden \"geldboete van minimum vijfhonderd euro\" vervangen door de woorden \"geldboete van minimum 4000 euro\" en de woorden \"met als maximum tweeduizend euro\" vervangen door de woorden \"met als maximum 16.000 euro\"."},{"id":"e33","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"The main contractor and an intermediate contractor in a chain of subcontractors.","evidenceIds":["e1","e2"]},"action":{"text":"Are punished with a level 4 sanction when their indirect subcontractor commits an infringement referred to in § 2, if, before the infringement they committed, they knew that their indirect subcontractor employs one or more illegally staying third-country nationals; the notification of art. 49/2 can be proof of that knowledge.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The § 2 infringements are those of an employer, its appointee or agent who, contrary to the Act of 9 May 2018, when employing a third-country national did not check beforehand that the national holds a valid residence permit or other authorisation to stay, did not keep a copy or the data of it available for the inspection services for at least the duration of the employment, or did not declare the start and end of the employment; where the document shown is forged, the § 2 sanction applies only if it is proven that the employer knew of the forgery.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Article 175/1 was inserted by the Act of 9 May 2018, in force 24 December 2018.","evidenceIds":["e12"]},{"text":"Level 4 amounts: art. 101 was replaced by art. 21 of the Act of 16 March 2026, which art. 64 of that Act puts into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, 1 September 2026 (art. 38 of the Book I introduction Act as amended by art. 252 of the Act of 30 March 2026). Immediately before that date, art. 101 as replaced by the Act of 15 May 2024 gave level 4 as imprisonment of six months to three years and a criminal fine of EUR 600 to 7,000, or one of those alone, or an administrative fine of EUR 300 to 3,500, before surcharge; earlier versions are not restated.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]},{"text":"Art. 101/1 was inserted by art. 46 of the Act of 15 May 2024, whose art. 138 puts it into force on the day the Act introducing Book 1 of the Criminal Code enters into force, 1 September 2026 (art. 38 of that Act as amended by the Act of 30 March 2026); art. 22 of the Act of 16 March 2026 replaced EUR 500 and EUR 2,000 by EUR 4,000 and EUR 16,000, and art. 64 of that Act lists art. 22 among the articles in force on that same day. Justel's footnote gives 8 April 2026 for the insertion; that annotation does not match art. 138 read with the postponed Book 1 date and is kept as documentation only. On this reading the EUR 500 and EUR 2,000 wording never applied.","evidenceIds":["e28","e29","e30","e31","e32","e16","e17","e18","e19"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e6"]},{"text":"Level 4 from 1 September 2026: among other alternatives, a criminal fine of EUR 4,800 to 56,000 or an administrative fine of EUR 2,400 to 28,000 (art. 101), before surcharge decimes. For an offence committed by a legal person the criminal fine is set by art. 101/1 instead (next claim); the administrative fine is the same for natural and legal persons.","evidenceIds":["e13","e14"]},{"text":"Criminal fine for a legal person at level 4 from 1 September 2026 (art. 101/1): a minimum of EUR 4,000 multiplied by the number of months of the minimum custodial sentence, but not lower than the minimum fine set for the offence, and a maximum of EUR 16,000 multiplied by the number of months of the maximum custodial sentence, but not lower than double the maximum fine set for the offence. With the level 4 imprisonment of six months to three years (art. 101), this reads arithmetically as EUR 24,000 to 576,000 before surcharge decimes and before the multiplication per worker; the Code does not state these figures.","evidenceIds":["e22","e23","e24","e25","e26","e27"]}],"limitations":["Split in LR5 from lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7; passages p-b7ea3f7df8b65fd48581e85b (§ 6), p-82ed5ec555cd77f3c576b183 (§ 2), p-7259d61187c678bb189301f8 (insertion footnote), sanction levels p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a.","§ 6 makes prior knowledge a requirement and, unlike § 5, has no written-declaration exemption. § 5 (direct subcontractor) is in lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705 and § 7 (principal) in lk-44dd32de-289f-4fc3-8d23-1192991b1eb6.","The Act of 9 May 2018 is not archived; the Social Penal Code (art. 16) does not define principal (opdrachtgever), contractor, intermediate contractor or subcontracting chain, so their meaning for art. 175/1 is not established here. The notification of art. 49/2 was not re-read. Arts. 175/1 §§ 5 to 7 were not amended by the Act of 16 March 2026 (its art. 40 amends § 8 only).","Surcharge decimes come on top of the fines, for administrative fines too (art. 102); the surcharge periods are recorded in lk-39faef93-3381-4c7b-913d-b8d620f0baeb's successors and lk-7cf34716-000a-41f7-89d3-638e066372a6. Arts. 110/1 and 115/1 (intent as aggravating factor for level 4 offences and, from 1 February 2026, a fine floor of half the level 4 maximum) are recorded in lk-9635572e-12a1-4bf8-bc25-4dc94c96966e; arts. 106 and 107 in lk-3c20644c-a97a-4c94-93d6-cb7966e9621f. Not repeated here.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Flie relevance: liability here turns on what the contractor knew beforehand about the subcontractor further down the chain; Flie must not infer or record such knowledge on its own, and it must not store residence permits unless the company decides so for a defined purpose.","LR5 improvement 2026-12-16: split from the compound record lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7 after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states the § 6 liability of the main and intermediate contractor for an indirect subcontractor, subject to prior knowledge. Quotations re-checked against the archived texts. The original keeps its text and history.","LR5 improvement 2026-12-16: after the final review run-lr5-opus-w13-ac87-fa (package lp-42e0168952fe127838a1326f) the legal-person criminal fine of Social Penal Code art. 101/1 (inserted by the Act of 15 May 2024, amended by art. 22 of the Act of 16 March 2026, both from 1 September 2026) was added as a quantity with its commencement; the art. 101 criminal fine range now points to it. Not checked: how art. 101/1 combines with the multiplication per worker and the art. 103 cap of 100 times the maximum fine, and with the Book I Criminal Code rules on legal persons (art. 101/3 equates level 4 with Criminal Code level 3).","LR5 improvement 2026-12-16: the Flie relevance note, copied from the § 5 record and referring to a written declaration that this paragraph does not provide, was replaced by one that fits the prior-knowledge condition (final review run-lr5-opus-w13-ac87-fa, f2).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7","evidenceIds":["e1"],"note":"Atomic successor: art. 175/1 § 6 (main and intermediate contractor, indirect subcontractor)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e15","e16","e17","e18","e33"],"note":"Start of the latest amounts that this record states: the level 4 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The offence of art. 175/1, § 6, itself applies since 24 December 2018. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d459aa84-f6d1-439e-85c2-86122653766e

- inputSha256: `4eb62890f076b83b037e3b2b532b3497dfd9b4d4810b2202d4fa8510035a6bb3`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-15673ff26b9dec068acb87b7 (context), social-penal-code-2010/p-1d011a9824134d693136fb56 (cited), social-penal-code-2010/p-66cb644169763ff6b3575d7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d459aa84-f6d1-439e-85c2-86122653766e","kind":"reference","title":"Social Penal Code, art. 39, § 3: findings from images made by social inspectors count until proven otherwise if the official report contains all listed information","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan\nde hierna vermelde voorwaarden :"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"1° de vaststellingen moeten het voorwerp uitmaken van een proces-verbaal tot vaststelling van een inbreuk\ndoor middel van beeldmateriaal, dat naast de in artikel 64 vermelde gegevens ook nog de volgende gegevens\nmoet bevatten :"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- de identiteit van de ambtenaar die het beeldmateriaal heeft gemaakt;\n- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is\ngemaakt;\n- de volledige identificatie van het technisch hulpmiddel waarmee het beeldmateriaal is gemaakt;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- een beschrijving van wat op dat beeldmateriaal is te zien, alsmede het verband met de vastgestelde inbreuk;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- wanneer het gaat om een detailopname, een aanduiding op het beeldmateriaal waaruit de schaal blijkt;"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- het beeldmateriaal als bijlage bij het proces-verbaal"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- wanneer er meerdere beelden of meerdere dragers zijn, een nummering van dit beelden of deze dragers,\ndie eveneens moet voorkomen in de ermee overeenstemmende beschrijving, in het proces-verbaal, van wat op\nde beelden is te zien"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors who made findings with their own images.","evidenceIds":["e1"]},"action":{"text":"Their findings count as evidence until proven otherwise, for the application of the Social Penal Code.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The findings are the subject of an official report that establishes an infringement by means of images and contains the information of art. 64 and all the following information.","evidenceIds":["e3"]},{"text":"The identity of the official who made the images; the day, date, time and exact description of the place; and the full identification of the technical means.","evidenceIds":["e4"]},{"text":"A description of what the images show and the link with the infringement.","evidenceIds":["e5"]},{"text":"For a detail shot, an indication of the scale on the image.","evidenceIds":["e6"]},{"text":"The images as an annex to the report.","evidenceIds":["e7"]},{"text":"For several images or carriers, a numbering that also appears in the matching description in the report.","evidenceIds":["e8"]}],"timing":[{"text":"The rules on the annex and the numbering apply from 1 July 2024 according to the publisher.","evidenceIds":["e7","e8","e9"]}],"limitations":["§ 3 concerns images made by the inspectors. It does not give images of third parties this value.","Art. 64 was not examined for this record.","The index labels two passages of art. 39 as art. 24, because the text refers to \"artikel 24, § 2\" at the start of a line. In the archived text they follow art. 39, § 2, directly and belong to art. 39.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5; this record states only the value as evidence of images made by inspectors (art. 39, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5","evidenceIds":["e1"],"note":"Atomic successor: the value as evidence of images made by inspectors (art. 39, § 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e9"],"note":"Start of the current wording of art. 39 of the Social Penal Code, amended by art. 23 of the Act of 15 May 2024, according to Justel. The conditions on the annex and the numbering start on that date; the other conditions are older. An earlier wording applied from 1 July 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c

- inputSha256: `becdbc6283c698eda82ab0d62d2b32bab4a24979ba4d5172b07d3bc3aeb05259`
- dependencyDigests: `{"lk-6788d4f0-a123-4f36-8f72-1a4809c4923c": "0c44edc470632a6661ca4d608791ddcc132d43f5a6aad9be62c35f80efaa15ef"}`
- passages: social-penal-code-2010/p-c971b4213ad9a2f2b36bcfda (context), social-penal-code-2010/p-6ee93de0fd9f67172d9ab109 (cited), social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c","kind":"prohibition","title":"Social Penal Code, art. 24, § 1: social inspectors may enter inhabited rooms only on five grounds","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van oproep vanuit die plaats;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van brand of overstroming;"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de\nonderzoeksrechter."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Have access to inhabited rooms only in one of the five listed cases.","evidenceIds":["e1"]},"conditions":[{"text":"They go there to establish an infringement in the act.","evidenceIds":["e2"]},{"text":"At the request or with the consent of the person who actually enjoys the use of the room, given in writing and before the visit.","evidenceIds":["e3","e4"]},{"text":"In case of a call from that place.","evidenceIds":["e5"]},{"text":"In case of fire or flood.","evidenceIds":["e6"]},{"text":"They hold an authorisation for the visit issued by the investigating judge.","evidenceIds":["e7"]}],"limitations":["The cases are alternatives. The special reasons for access between 21:00 and 5:00 belong to the authorisation of the investigating judge and not to the other cases.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71; this record states only the five grounds of access (art. 24, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","evidenceIds":["e1"],"note":"Atomic successor: the five grounds of access (art. 24, § 1)."},{"type":"DEPENDS_ON","target":"lk-6788d4f0-a123-4f36-8f72-1a4809c4923c","evidenceIds":["e1"],"note":"The fifth case rests on the authorisation requested under § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8"],"note":"Art. 24, § 1, of the Social Penal Code shows no amendment mark in the archived consolidation, so its wording starts with the Code itself, on 1 July 2011 according to the Justel header. The same power may have existed earlier in another Act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50

- inputSha256: `e17e377ccfd855ca8d405acc261682157deefa1fcc16495d20722f374bee3087`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-2f10b2e8e8d5e642e1c4f0c1 (context), social-penal-code-2010/p-080bfe5d5561dd63a7104d8e (cited), social-penal-code-2010/p-e28083e4864339b59fe43dac (context), social-penal-code-2010/p-b15169ea56955cad0bea9079 (context), social-penal-code-2010/p-c4cf88d6c1847ef827d3c09a (cited), social-penal-code-2010/p-7318c7c430fc47838fdbad75 (context), social-penal-code-2010/p-b26ee2f13237428cbb3bc235 (context), social-penal-code-2010/p-7259d61187c678bb189301f8 (cited), social-penal-code-2010/p-7dcf95969f68b56caaf0f8d0 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (cited), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-7f6ed655a6ff0835a3969c7e (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), social-criminal-law-amendment-act-2026-03-16/p-234ba989cb0cc89c608d26d7 (cited), social-criminal-law-amendment-act-2026-03-16/p-3bfbe3fe8b109295ddffa6c5 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50","kind":"prohibition","title":"Social Penal Code art. 175/1 § 4: anyone who, contrary to the Act of 9 May 2018, brings a foreign national into Belgium for work or contributes to it, promises or takes payment to find work or complete formalities, or acts as a misleading intermediary is punished at level 4, fine multiplied per worker","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-080bfe5d5561dd63a7104d8e","quote":"Art. 175/1.[1 De buitenlandse werknemers gemachtigd te werken op basis van een specifieke verblijfssituatie"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"§ 4. Met een sanctie van niveau 4 wordt bestraft, eenieder die, in strijd met de wet van 9 mei 2018 betreffende"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"1° een buitenlandse onderdaan België heeft laten binnenkomen om er te worden tewerkgesteld of daartoe"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"heeft bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldig document dat hem machtigt om"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"2° een buitenlandse onderdaan heeft beloofd, tegen betaling van een vergoeding in welke voor ook, hetzij een"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"3° van een buitenlandse onderdaan een vergoeding in welke vorm ook heeft geëist of aangenomen, hetzij om"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"4° als tussenpersoon is opgetreden tussen een buitenlandse onderdaan en een werkgever of de autoriteiten"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"(1)<Ingevoegd bij W 2018-05-09/10, art. 4, 034; Inwerkingtreding : 24-12-2018>"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"te werken en met uitzondering van de buitenlandse onderdaan voor wie de werkgever een machtiging kan"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken."},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-c4cf88d6c1847ef827d3c09a","quote":"hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de genoemde autoriteiten kunnen misleiden."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e19","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit "},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:"},{"id":"e23","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de"},{"id":"e24","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000"},{"id":"e25","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het"},{"id":"e26","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"dubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e27","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e28","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>"},{"id":"e29","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e30","sourceId":"subcontracting-act-2024-05-15","passageId":"p-ea19893cef3279d9efdff27b","quote":"Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:"},{"id":"e31","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e32","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-234ba989cb0cc89c608d26d7","quote":"worden de woorden \"geldboete van minimum vijfhonderd euro\" vervangen door de woorden \"geldboete van minimum 4000 euro\" en de woorden \"met als maximum tweeduizend euro\" vervangen door de woorden \"met als maximum 16.000 euro\"."},{"id":"e33","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"Anyone acting contrary to the Act of 9 May 2018 on the employment of foreign nationals in a specific residence situation.","evidenceIds":["e1","e2"]},"action":{"text":"Is punished with a level 4 sanction for bringing a foreign national into Belgium for employment or contributing to it (item 1°, subject to the exceptions below), promising for payment to find or provide a job or to complete formalities for employment in Belgium (2°), demanding or accepting payment from a foreign national for the same (3°), or acting as intermediary between a foreign national and an employer or the authorities, or between an employer and those authorities, where acts were done that can mislead the foreign national, the employer or the authorities (4°).","evidenceIds":["e2","e3","e5","e6","e7","e12"]},"conditions":[{"text":"The court may also impose the penalties of articles 106 and 107.","evidenceIds":["e11"]}],"exceptions":[{"text":"Item 1° does not apply where the foreign national holds a valid document authorising work, nor for a foreign national for whom the employer can obtain an authorisation after arrival in Belgium.","evidenceIds":["e4","e10"]}],"timing":[{"text":"Article 175/1 was inserted by the Act of 9 May 2018, in force 24 December 2018.","evidenceIds":["e9"]},{"text":"Level 4 amounts: art. 101 was replaced by art. 21 of the Act of 16 March 2026, which art. 64 of that Act puts into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, 1 September 2026 (art. 38 of the Book I introduction Act as amended by art. 252 of the Act of 30 March 2026). Immediately before that date, art. 101 as replaced by the Act of 15 May 2024 gave level 4 as imprisonment of six months to three years and a criminal fine of EUR 600 to 7,000, or one of those alone, or an administrative fine of EUR 300 to 3,500, before surcharge; earlier versions are not restated.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]},{"text":"Art. 101/1 was inserted by art. 46 of the Act of 15 May 2024, whose art. 138 puts it into force on the day the Act introducing Book 1 of the Criminal Code enters into force, 1 September 2026 (art. 38 of that Act as amended by the Act of 30 March 2026); art. 22 of the Act of 16 March 2026 replaced EUR 500 and EUR 2,000 by EUR 4,000 and EUR 16,000, and art. 64 of that Act lists art. 22 among the articles in force on that same day. Justel's footnote gives 8 April 2026 for the insertion; that annotation does not match art. 138 read with the postponed Book 1 date and is kept as documentation only. On this reading the EUR 500 and EUR 2,000 wording never applied.","evidenceIds":["e28","e29","e30","e31","e32","e16","e17","e18","e19"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e8"]},{"text":"Level 4 from 1 September 2026: among other alternatives, a criminal fine of EUR 4,800 to 56,000 or an administrative fine of EUR 2,400 to 28,000 (art. 101), before surcharge decimes. For an offence committed by a legal person the criminal fine is set by art. 101/1 instead (next claim); the administrative fine is the same for natural and legal persons.","evidenceIds":["e13","e14"]},{"text":"Criminal fine for a legal person at level 4 from 1 September 2026 (art. 101/1): a minimum of EUR 4,000 multiplied by the number of months of the minimum custodial sentence, but not lower than the minimum fine set for the offence, and a maximum of EUR 16,000 multiplied by the number of months of the maximum custodial sentence, but not lower than double the maximum fine set for the offence. With the level 4 imprisonment of six months to three years (art. 101), this reads arithmetically as EUR 24,000 to 576,000 before surcharge decimes and before the multiplication per worker; the Code does not state these figures.","evidenceIds":["e22","e23","e24","e25","e26","e27"]}],"limitations":["Split in LR5 from lk-0393a23b-7f1b-493c-850a-2df217395d3d; passages p-c4cf88d6c1847ef827d3c09a (§ 4), p-080bfe5d5561dd63a7104d8e (heading) and p-7259d61187c678bb189301f8 (insertion footnote); sanction levels p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a; Act of 16 March 2026 arts. 21 and 64; Act of 15 May 2024 art. 45.","The Act of 9 May 2018 on the employment of foreign nationals in a specific residence situation is not archived: what acting 'contrary to' it covers, and its definitions, are unknown here. Paragraphs 1 to 3 are not in this record; the § 8 confiscation rule, which applies to every infringement of art. 175/1, is in lk-08d5c510-3240-4c45-9283-a1fc1e33abac; §§ 5 to 7 are in the successors of lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7. Art. 40 of the Act of 16 March 2026 amends only § 8, not § 4.","Surcharge decimes come on top of the fines, for administrative fines too (art. 102); the surcharge periods are recorded in lk-39faef93-3381-4c7b-913d-b8d620f0baeb's successors and lk-7cf34716-000a-41f7-89d3-638e066372a6. Arts. 110/1 and 115/1 (intent as aggravating factor for level 4 offences and, from 1 February 2026, a fine floor of half the level 4 maximum) are recorded in lk-9635572e-12a1-4bf8-bc25-4dc94c96966e; arts. 106 and 107 in lk-3c20644c-a97a-4c94-93d6-cb7966e9621f. Not repeated here.","Statutory dates come from the Justel amendment footnotes and the amending Acts as archived. Flie relevance: background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-16: split from the compound record lk-0393a23b-7f1b-493c-850a-2df217395d3d after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states art. 175/1 § 4 (bringing in, recruiting or brokering foreign nationals for work) with its level 4 amounts before and from 1 September 2026. Quotations re-checked against the archived texts. The original keeps its text and history.","LR5 improvement 2026-12-16: after the final review run-lr5-opus-w13-ac87-fa (package lp-42e0168952fe127838a1326f) the legal-person criminal fine of Social Penal Code art. 101/1 (inserted by the Act of 15 May 2024, amended by art. 22 of the Act of 16 March 2026, both from 1 September 2026) was added as a quantity with its commencement; the art. 101 criminal fine range now points to it. Not checked: how art. 101/1 combines with the multiplication per worker and the art. 103 cap of 100 times the maximum fine, and with the Book I Criminal Code rules on legal persons (art. 101/3 equates level 4 with Criminal Code level 3).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0393a23b-7f1b-493c-850a-2df217395d3d","evidenceIds":["e2"],"note":"Atomic successor: art. 175/1 § 4 (offences 1° to 4°, level 4, multiplication per worker, arts. 106-107, exceptions to 1°)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e15","e16","e17","e18","e33"],"note":"Start of the latest amounts that this record states: the level 4 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The offence of art. 175/1, § 4, itself applies since 24 December 2018. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f203e795-d969-4b8b-bfec-b35b75026c94

- inputSha256: `f97874cf8bdf67485ffb53a0072a97172fea64e83ddc112ad5bd6497c4970e17`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-814574f54593a52254b3c360 (context), social-penal-code-2010/p-292ce19acd5cd288ddaf1f3b (cited), social-penal-code-2010/p-c886979e0d7fc5631d179f97 (context), social-penal-code-2010/p-c20c77047fcb5730b6f9fa7a (context), social-penal-code-2010/p-b2e32040bd5024088a9ab60a (cited), social-penal-code-2010/p-7c4eee9352ef4485ed9f6e71 (cited), social-penal-code-2010/p-528d0b2045f79658e519a259 (context), social-penal-code-2010/p-2f10b2e8e8d5e642e1c4f0c1 (cited), social-penal-code-2010/p-080bfe5d5561dd63a7104d8e (context), foreign-workers-act-1999/p-66ac7d49da23267eabb7c862 (context), foreign-workers-act-1999/p-572192016d78b82a09153180 (cited), foreign-workers-act-1999/p-a1fd2f9dda44f223e287c4cb (cited), foreign-workers-act-1999/p-9e275a8584fc15f557e39f99 (context), foreign-workers-act-1999/p-086ec861b24246a8bd8064a6 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (cited), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (context), brussels-economic-migration-ordinance-2024-02-01/p-2ace2274acc44f3daf7c0749 (context), brussels-economic-migration-ordinance-2024-02-01/p-8dbbff299ac8aa1749e39a2f (cited), brussels-economic-migration-ordinance-2024-02-01/p-f03985e48191578d589edf29 (context), brussels-economic-migration-ordinance-2024-02-01/p-052b45796312c0200f4fb307 (context), brussels-economic-migration-ordinance-2024-02-01/p-5317d64a8fb9fea77c151b40 (cited), brussels-economic-migration-ordinance-2024-02-01/p-1e3964dbe15bf23e9d9e4fda (context), brussels-economic-migration-ordinance-2024-02-01/p-5bee71fd5e985712799b7709 (context), brussels-economic-migration-ordinance-2024-02-01/p-390b88818b3f88bfef79d7f3 (cited), brussels-economic-migration-ordinance-2024-02-01/p-16dc0532f701a4d158b81d0f (context), brussels-economic-migration-ordinance-2024-02-01/p-d2e3666f546562ef36d0e8eb (cited), brussels-economic-migration-ordinance-2024-02-01/p-acc8a6cc265a2d68546a8ada (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f203e795-d969-4b8b-bfec-b35b75026c94","kind":"reference","title":"Social Penal Code, article 175: repealed except for young au pairs; chain liability and confiscation in the remaining text","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-292ce19acd5cd288ddaf1f3b","quote":"NOTA : opgeheven, behalve wat de jonge au pairs, bedoeld in artikel 3, 4° van de wet van 9 mei 2018"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-292ce19acd5cd288ddaf1f3b","quote":"betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke verblijfssituatie bevinden"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-b2e32040bd5024088a9ab60a","quote":"§ 3. Met een sanctie van niveau 4 wordt bestraft, eenieder die, in strijd met de wet van 30 april 1999"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-7c4eee9352ef4485ed9f6e71","quote":"[2 § 3/1. Met een sanctie van niveau 4 wordt bestraft de aannemer, buiten het kader van een keten van"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-7c4eee9352ef4485ed9f6e71","quote":"van niveau 4, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"§ 4. In afwijking van [4 artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring]4, die"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"<Opgeheven bij DVR 2016-12-23/67, art. 55, 023; Inwerkingtreding : 01-01-2017>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"Art. 175_VLAAMS_GEWEST."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"Art. 175_WAALS_GEWEST."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"<Opgeheven bij DWG 2019-02-28/25, art. 150, 042; Inwerkingtreding : 01-07-2019>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"<Opgeheven bij DDG 2023-03-27/17, art. 106, 061; Inwerkingtreding : 01-07-2023>"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"(3)<W 2018-05-09/10, art. 3, 034; Inwerkingtreding : 24-12-2018>"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"Art. 175_DUITSTALIGE_GEMEENSCHAP."},{"id":"e14","sourceId":"foreign-workers-act-1999","passageId":"p-572192016d78b82a09153180","quote":"(1)<DVR 2016-12-23/67, art. 27, 009; Inwerkingtreding : 01-01-2017>"},{"id":"e15","sourceId":"foreign-workers-act-1999","passageId":"p-a1fd2f9dda44f223e287c4cb","quote":"(1)<Ingevoegd bij DVR 2016-12-23/67, art. 28, 009; Inwerkingtreding : 01-01-2017>"},{"id":"e16","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"Art. 12/4_VLAAMS_GEWEST.[1 "},{"id":"e17","sourceId":"foreign-workers-act-1999","passageId":"p-572192016d78b82a09153180","quote":"(1)<DWG 2019-02-28/25, art. 113, 013; Inwerkingtreding : 01-07-2019>"},{"id":"e18","sourceId":"foreign-workers-act-1999","passageId":"p-a1fd2f9dda44f223e287c4cb","quote":"(1)<Ingevoegd bij DDG 2023-03-27/17, art. 101, 015; Inwerkingtreding : 01-07-2023>"},{"id":"e19","sourceId":"foreign-workers-act-1999","passageId":"p-572192016d78b82a09153180","quote":"Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST."},{"id":"e20","sourceId":"foreign-workers-act-1999","passageId":"p-572192016d78b82a09153180","quote":"<Opgeheven bij ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>"},{"id":"e21","sourceId":"brussels-economic-migration-ordinance-2024-02-01","passageId":"p-8dbbff299ac8aa1749e39a2f","quote":"1 FEBRUARI 2024. - Ordonnantie betreffende economische migratie"},{"id":"e22","sourceId":"brussels-economic-migration-ordinance-2024-02-01","passageId":"p-5317d64a8fb9fea77c151b40","quote":"de werkgever, zijn aangestelde of zijn lasthebber die arbeid doet of laat verrichten door een onderdaan van een derde land die niet is toegelaten of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in Belgi"},{"id":"e23","sourceId":"brussels-economic-migration-ordinance-2024-02-01","passageId":"p-5317d64a8fb9fea77c151b40","quote":"hetzij met een administratieve geldboete van 300 tot 3.000 euro, eenieder die, in strijd met deze ordonnantie en haar uitvoeringsmaatregelen:"},{"id":"e24","sourceId":"brussels-economic-migration-ordinance-2024-02-01","passageId":"p-5317d64a8fb9fea77c151b40","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e25","sourceId":"brussels-economic-migration-ordinance-2024-02-01","passageId":"p-390b88818b3f88bfef79d7f3","quote":"De wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers wordt opgeheven wat betreft de bepalingen die tot de bevoegdheid van het Brussels Hoofdstedelijk Gewest behoren."},{"id":"e26","sourceId":"brussels-economic-migration-ordinance-2024-02-01","passageId":"p-d2e3666f546562ef36d0e8eb","quote":"Art. 27. Deze ordonnantie treedt in werking op de door de Brusselse Hoofdstedelijke Regering bepaalde datum."},{"id":"e27","sourceId":"brussels-economic-migration-ordinance-2024-02-01","passageId":"p-8dbbff299ac8aa1749e39a2f","quote":"Inwerkingtreding : 1 oktober 2024"},{"id":"e28","sourceId":"social-penal-code-2010","passageId":"p-2f10b2e8e8d5e642e1c4f0c1","quote":"(4)<W 2026-03-16/16, art. 39, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e29","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51"},{"id":"e30","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e31","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e32","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"Persons punishable under the remaining federal text of article 175: anyone committing the acts of § 3 contrary to the Act of 30 April 1999, and contractors or intermediate contractors under § 3/1.","evidenceIds":["e3","e4"]},"action":{"text":"Justel notes that article 175 is repealed except for young au pairs referred to in article 3, 4° of the Act of 9 May 2018 (note attributed by footnote (3) to that Act, in force 24 December 2018); the remaining text contains level 4 sanctions, a chain-liability rule for contractors with a written-declaration exemption, and a confiscation rule.","evidenceIds":["e1","e2","e12","e3","e4","e5","e6"]},"conditions":[{"text":"Regional versions of article 175 appear in the consolidated text as repealed: Flemish Region by decree of 23 December 2016, in force 1 January 2017; Walloon Region by decree of 28 February 2019, in force 1 July 2019; German-speaking Community by decree of 27 March 2023, in force 1 July 2023. The cited passage shows no version for the Brussels-Capital Region.","evidenceIds":["e7","e8","e9","e10","e13","e11"]},{"text":"In the regions that repealed their version of article 175, the penalties moved into regional versions of the Act of 30 April 1999 on the employment of foreign workers: for the Flemish Region articles 12 and 12/1 to 12/7 (decree of 23 December 2016, in force 1 January 2017, with later amendments), including a chain-liability article 12/4; for the Walloon Region article 12 and following (decree of 28 February 2019, in force 1 July 2019); for the German-speaking Community articles 12/1 and following (decree of 27 March 2023, in force 1 July 2023). For the Brussels-Capital Region the Act of 30 April 1999 is repealed by the ordinance of 1 February 2024, in force 1 October 2024.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]},{"text":"For the Brussels-Capital Region the ordinance of 1 February 2024 on economic migration has its own penalty article instead of a regional version of article 175: article 19 punishes, with imprisonment and criminal fines or administrative fines stated in euro amounts and not as sanction levels of the Code, the employer who has work done by a third-country national without a right of residence of more than three months (§ 1), who does not check or keep available the residence permit (§ 2) or who employs without or outside a work authorisation (§ 3), and anyone who brings in a third-country national for work, takes payment for finding work or acts as a misleading intermediary (§ 4); the fine is multiplied by the number of workers concerned. Article 25 repeals the Act of 30 April 1999 as far as Brussels competence goes, and article 27 leaves the commencement to the Brussels Government (Justel gives 1 October 2024). The ordinance as read contains no chain-liability rule for contractors and does not mention article 175 of the Social Penal Code.","evidenceIds":["e21","e22","e23","e24","e25","e26","e27"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-2f10b2e8e8d5e642e1c4f0c1, p-7c4eee9352ef4485ed9f6e71, p-b2e32040bd5024088a9ab60a). Context passages outside the package: p-292ce19acd5cd288ddaf1f3b.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","9 December 2026, archived texts: What replaced the repealed regional versions was read in the saved Act of 30 April 1999 (foreign-workers-act-1999): regional penalty articles for the Flemish Region, the Walloon Region and the German-speaking Community; their content is not reproduced here. The Flemish chain-liability article 12/4 asks more than the written declaration of the federal text (also due care when appointing the subcontractor). The Brussels ordinance of 1 February 2024 (brussels-economic-migration-ordinance-2024-02-01) was read in its Dutch Justel text: its article 19 carries the Brussels penalties, with no contractor chain liability in the ordinance, and article 25 repeals the 1999 Act for Brussels competence. Still open, as a question of legal judgment: the ordinance neither amends nor repeals article 175 of the Code, so whether anything of the federal text of article 175 (for example its § 3/1 on contractors) still applies in Brussels beyond young au pairs is not stated in either text. The French text of the ordinance and its three implementing decrees listed by Justel were not read. For employment of foreign nationals in a specific residence situation, article 175/1 is the operative federal provision (separate propositions). Flie relevance: do not build behaviour on article 175.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e28","e29","e30","e31","e32"],"note":"Start of the latest part: the confiscation rule of art. 175, § 4, of the Social Penal Code in the wording of art. 39 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The other parts are older: the federal repeal except for young au pairs applies since 24 December 2018, the regional repeals since 1 January 2017, 1 July 2019 and 1 July 2023, and the Brussels ordinance since 1 October 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-penal-code-2010 p-9ef0043927d3f7c727093a05 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft, de gedetacheerde zelfstandige die, in strijd met hoofdstuk VIII
van titel IV van de voormelde wet van 27 december 2006 en de uitvoeringsbesluiten ervan, geen melding bij het
Rijksinstituut voor de sociale verzekeringen der zelfstandigen heeft gedaan voorafgaand aan de uitoefening van
een beroepsactiviteit als gedetacheerd zelfstandige op het Belgisch grondgebied volgens de door de Koning
bepaalde nadere regels.
----------
(1)<W 2013-11-11/03, art. 11, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2022-06-19/01, art. 29, 054; Inwerkingtreding : 11-07-2022>
(3)<W 2024-05-15/19, art. 95, 068; Inwerkingtreding : 01-07-2024>
(4)<W 2026-03-16/16, art. 44, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-af1e4ee61fa5e68faa6b8c3c (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 183.Verplichtingen van de eindgebruikers of opdrachtgevers
Met een sanctie van niveau 3 wordt bestraft :
1° iedere persoon, bij wie of voor wie door gedetacheerde werknemers [1 ...]1, rechtstreeks of via
onderaanneming, werkzaamheden verricht worden, in strijd met hoofdstuk VIII van titel IV van de
programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan, die voorafgaand aan het begin van
de tewerkstelling van deze personen, via elektronische weg en volgens de nadere regels bepaald door de Koning,
geen melding heeft gedaan van de identiteitsgegevens van de personen die niet in de mogelijkheid zijn een
ontvangstbewijs voor te leggen, aan de Rijksdienst voor sociale zekerheid;
2° iedere persoon, bij wie of voor wie door gedetacheerde zelfstandigen [1 ...]1 , rechtstreeks of via
onderaanneming, werkzaamheden verricht worden, in strijd met hoofdstuk VIII van titel IV van de voormelde wet
van 27 december 2006 en de uitvoeringsbesluiten ervan, die voorafgaand aan het begin van de tewerkstelling
van deze personen, via elektronische weg en volgens de nadere regels bepaald door de Koning, geen melding
heeft gedaan van de identiteitsgegevens van de personen die niet in de mogelijkheid zijn een ontvangstbewijs
voor te leggen, aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers [1 of zelfstandigen]1 .
----------
(1)<W 2013-11-11/03, art. 12, 011; Inwerkingtreding : 01-07-2013>
Afdeling 1/1.[1 - Niet-aangegeven arbeid in hoofde van de werknemer]1
----------
```

### social-penal-code-2010 p-7f003f96fa06c91b4fe3b5af (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35)

```text
(1)<W 2016-02-29/09, art. 31, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### social-penal-code-2010 p-33834809459aa3876bca6877 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35)

```text
Art. 104. Burgerrechtelijke aansprakelijkheid voor de betaling van de strafrechtelijk geldboete
De werkgever is burgerrechtelijk aansprakelijk voor de betaling van de strafrechtelijke geldboeten waartoe zijn
aangestelden of lasthebbers zijn veroordeeld.
```

### programme-act-2006-12-27 p-2609d9a6aa28741b18f1bf4b (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 155.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 8� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 7, 017; Inwerkingtreding : 01-07-2013>
Afdeling 4. - Toezicht en sancties.
```

### programme-act-2006-12-27 p-65b7ad063f5d0db8646f82b7 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 156. [1 De inbreuken op de bepalingen van dit hoofdstuk en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 103, 011; Inwerkingtreding : 01-07-2011>
```

### programme-act-2006-12-27 p-8b6a4a42c1f6f347364582ca (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 157. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 55�, 011; Inwerkingtreding : 01-07-2011>
```

### limosa-trainees-act-2013-11-11 p-cc4f4db8d34368ff74f1a662 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35)

```text
Art. 11. In artikel 182, § 1, van hetzelfde Wetboek worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de 2° en 3° opgeheven;
2° in het tweede lid worden de woorden ", stagiairs of zelfstandige stagiairs" opgeheven.
```

### limosa-trainees-act-2013-11-11 p-0c2949054e5580e3964ee3b8 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35)

```text
Art. 12. In artikel 183 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, worden de woorden "en gedetacheerde stagiairs" opgeheven;
2° in het eerste lid, 2°, worden de woorden "en gedetacheerde zelfstandige stagiairs" opgeheven;
3° in het tweede lid, worden de woorden ", stagiairs, zelfstandigen of zelfstandige stagiairs" vervangen door de woorden "of zelfstandigen".
HOOFDSTUK 4. - Slotbepaling
```

### limosa-trainees-act-2013-11-11 p-bbd8cffdf2a533225d752d53 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35)

```text
Art. 13. Deze wet heeft uitwerking met ingang van 1 juli 2013.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 11 november 2013.
FILIP
Van Koningswege :
De Eerste Minister,
E. DI RUPO
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van de Werk,
Mevr. M. DE CONINCK
De Minister van Zelfstandigen,
Mevr. S. LARUELLE
De staatssecretaris voor de Bestrijding van sociale en fiscale fraude,
J. CROMBEZ
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### limosa-trainees-act-2013-11-11 p-feadb1c9ce4a0198e7e06eca (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35)

```text
Parlementaire werkzaamheden
Kamer van voklsvertegenwoordigers. - Stuk : 53K2952. - Senaat. - Stuk : (5-2291). (Erratum,B.St. 19-05-2014,p. 39884)
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0bb23cd1cacfc6600a04d000 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-77edb521-139f-45c3-bff5-2ade20cb3cca, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-da6e4b6519e4f893e2a7c741 (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-77edb521-139f-45c3-bff5-2ade20cb3cca, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 16 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Justitie,
A. VERLINDEN
De Minister van Socialefraudebestrijding,
R. BEENDERS
De minister van Zelfstandigen,
E. SIMONET
Met 's Lands zegel gezegeld :
De Minister van Justitie,
A. VERLINDEN
_______
Nota
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-058b79be5daa37c466aee68e (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-77edb521-139f-45c3-bff5-2ade20cb3cca, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
(1) Kamer van volksvertegenwoordigers
(www.dekamer.be)
Stukken : 56-1373
Integraal Verslag : 10 maart 2026
```

### criminal-code-book-2-introduction-act-2024-02-29 p-14a936265b358b337e8dfd43 (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 118.
<Opgeheven bij W 2026-03-16/08, art. 126, 006; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Inwerkingtredingsbepaling
```

### criminal-code-book-2-introduction-act-2024-02-29 p-ce2ef0664a868b7435acb04e (cited by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1.
----------
(1)<W 2026-03-30/01, art. 253, 004; Inwerkingtreding : 03-04-2026>
```

### criminal-code-book-2-introduction-act-2024-02-29 p-9bc665e10ac9ddfedf6f95ac (context by lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3518 (2023-2024) Integraal verslag: 22 februari 2024
```

### social-penal-code-2010 p-8e32747f3e3f6c9302f61dd5 (context by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
Art. 19. Proportionaliteitsbeginsel
Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te
zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de
bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten
waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-9e4b5916c26f7e22be69899c (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
Art. 20.Legitimatiebewijs
De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt.
De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen.
De Koning bepaalt het model van dit legitimatiebewijs.
[1 Wanneer de sociaal inspecteurs optreden met het oog op het opsporen en vaststellen van inbreuken op de
antidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het
legitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen.]1
----------
(1)<W 2018-01-15/02, art. 33, 026; Inwerkingtreding : 01-04-2018>
```

### social-penal-code-2010 p-c992b7342dede5672a63780c (context by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
Art. 21.De beoordelingsbevoegdheid van de sociaal inspecteurs
Onverminderd het vorderingsrecht van het openbaar ministerie en van de onderzoeksrechter, bedoeld in de
artikelen 28ter, § 3, en 56, § 2, van het Wetboek van strafvordering, bezitten de sociaal inspecteurs een
beoordelingsbevoegdheid om :
1° inlichtingen en adviezen te verschaffen, met name met betrekking tot de meest doeltreffende middelen voor
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek II van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten, waarop ze toezicht houden;
2° waarschuwingen te geven;
3° de overtreder een termijn te verlenen om zich in regel te stellen;
4° de maatregelen te nemen, bedoeld in de artikelen 23 tot 49;
[1 4°/1 aan de opdrachtgever, de aannemers of de onderaannemers zoals bedoeld in artikel 35/1 van de wet
van 12 april 1965 betreffende de bescherming van het loon der werknemers, een schriftelijke kennisgeving over
te zenden zoals bepaald in artikel 49/1.]1
[2 4°/2 aan de aannemers en opdrachtgevers bedoeld in artikel 35/9 tot 35/11 van de wet van 12 april 1965
betreffende de bescherming van het loon der werknemers, de in artikel 49/2 van dit Wetboek bedoelde
schriftelijke kennisgeving te verrichten.]2
[3 4°/3 aan de hoofdelijk aansprakelijke personen bedoeld in de artikelen 35/6/1 tot 35/6/3 van de wet van 12
april 1965 betreffende de bescherming van het loon der werknemers, de in artikel 49/3 van dit Wetboek
bedoelde schriftelijke kennisgeving te verrichten.]3
```

### social-penal-code-2010 p-ff3c74cd8ff547474d51d71d (context by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
Art. 42/1.[1 Bijzondere bevoegdheid inzake discriminatie
```

### social-penal-code-2010 p-1ebc642fb047ec4ce5c86e44 (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 1. Met het oog op het opsporen en vaststellen van inbreuken op de antidiscriminatiewetgeving en zijn
uitvoeringsbesluiten, hebben de sociaal inspecteurs de bevoegdheid om, [2 bij objectieve aanwijzingen van
discriminatie, of na een onderbouwde klacht of een melding of op basis van resultaten van datamining en
datamatching]2, zich voor te doen als klanten, potentiële klanten, werknemers of potentiële werknemers om na
te gaan of op grond van een wettelijk beschermd criterium gediscrimineerd werd of wordt.
```

### social-penal-code-2010 p-73439c3ef3346ada898e4112 (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 2. Onverminderd paragraaf 3 is het de sociaal inspecteurs, belast met de uitvoering van de bijzondere
bevoegdheid inzake discriminatie zoals bedoeld in paragraaf 1, verboden in het kader van hun opdracht
strafbare feiten te plegen.
```

### social-penal-code-2010 p-67344442d95fc56a07331d94 (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 3. [3 Plegen geen strafbaar feit]3, de sociaal inspecteurs die, in het kader van hun opdracht en met het oog
op het welslagen ervan of ter verzekering van hun eigen veiligheid, strikt noodzakelijke strafbare feiten plegen
met het uitdrukkelijk en voorafgaand akkoord van de arbeidsauditeur of de procureur des Konings.
Die strafbare feiten [3 ...]3 moeten noodzakelijkerwijs evenredig zijn met het nagestreefde doel.
[3 Pleegt geen strafbaar feit]3 de magistraat die machtiging verleent aan een sociaal inspecteur tot het plegen
van strafbare feiten in het kader van de uitoefening van de bijzondere bevoegdheid inzake discriminatie zoals
bedoeld in paragraaf 1.
```

### social-penal-code-2010 p-786c4abb9f92d8fe3a4f0e5a (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 4. De uitoefening van de bijzondere bevoegdheid inzake discriminatie zoals bedoeld in § 1 kan slechts
gebeuren na een schriftelijk en voorafgaand akkoord van de arbeidsauditeur of de procureur des Konings. Dit
Pagina 25 van 130 Copyright Belgisch S taatsblad 10-09-2026
akkoord heeft eveneens betrekking op de strikt noodzakelijke strafbare feiten en de machtiging daartoe, zoals
bedoeld in § 3.
Alle acties ondernomen tijdens de opsporing en de resultaten ervan worden opgetekend in een verslag en
worden meegedeeld aan de arbeidsauditeur of de procureur des Konings.
```

### social-penal-code-2010 p-de94e5f7e3a30b3063fb999f (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 5. De betrokken persoon of personen waarbij vaststellingen worden gedaan, mogen niet worden
geprovoceerd in de zin van het artikel 30 van de voorafgaande titel van het Wetboek van Strafvordering.
De opsporingsmethode moet zich beperken tot het creëren van de gelegenheid om een discriminerende
praktijk aan het licht te brengen. Deze bevoegdheid kan enkel worden uitgeoefend indien het voor de uitoefening
van het toezicht noodzakelijk is om de reële omstandigheden die gelden voor gewone klanten, potentiële klanten,
werknemers of potentiele werknemers te kunnen vaststellen [4 en indien deze vaststellingen, rekening houdend
met het proportionaliteitsbeginsel, niet op een andere manier kunnen gebeuren]4. Zij mag niet tot gevolg hebben
dat een discriminerende praktijk gecreëerd wordt terwijl er geen ernstige aanwijzing was van praktijken die men
kan bestempelen als directe of indirecte discriminatie.]1
[5 § 6. De sociaal inspecteur kan, onder de voorwaarden en volgens de nadere regels die de Koning bij een in
Ministerraad overlegd besluit bepaalt, in het kader van de opdrachten die hem door dit artikel worden
toevertrouwd kortstondig een beroep doen op een persoon die niet tot de inspectiediensten behoort indien zulks
kennelijk noodzakelijk is voor het welslagen van zijn opdracht.
De in het eerste lid bedoelde persoon die niet tot de inspectiediensten behoort is onderworpen aan de
bepalingen van paragraaf 5.]5
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 32, 026; Inwerkingtreding : 01-04-2018>
(2)<W 2022-04-01/14, art. 2, 053; Inwerkingtreding : 08-05-2022>
(3)<W 2022-04-01/14, art. 3, 053; Inwerkingtreding : 08-05-2022>
(4)<W 2022-04-01/14, art. 4, 053; Inwerkingtreding : 08-05-2022>
```

### social-penal-code-2010 p-b001949c2f536f9baf2137ed (context by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
(5)<W 2022-04-01/14, art. 5, 053; Inwerkingtreding : 08-05-2022>
```

### social-penal-code-2010 p-5bb754ac3f4b194bdb74a5a5 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 176/1.[1 De strafrechtelijke aansprakelijkheid van de gebruiker van uitzendkrachten
Tijdens de periode waarin de uitzendkracht bij de gebruiker werkt, wordt deze laatste beschouwd als
werkgever voor de toepassing van de bepalingen van dit Wetboek, in geval van inbreuk op de bepalingen
waarvan de toepassing deel uitmaakt van zijn verantwoordelijkheid krachtens de wet van 24 juli 1987 betreffende
de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,
en die betrekking hebben op de arbeidsduur, de feestdagen, de zondagsrust, de vrouwenarbeid, de
moederschapsbescherming, de bescherming van moeders die borstvoeding geven, de arbeid van jeugdige
personen, de nachtarbeid, de arbeidsreglementen, de bepalingen inzake het toezicht op de prestaties van de
deeltijdse werknemers, [2 de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals
bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de
bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het
Paritair Comité voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor
tewerkstelling van studenten die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het
treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze studenten te allen tijde
ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden,]2 de gezondheid en
de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 28, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2024-05-15/19, art. 92, 068; Inwerkingtreding : 01-07-2024>
Afdeling 3. - Terbeschikkingstelling
```

### social-penal-code-2010 p-40c68aff2b8d81cb2c1407ab (cited by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 177. Terbeschikkingstelling
[2 § 1.]2 Met een sanctie van niveau 3 wordt bestraft :
1° iedere persoon die, in overtreding met de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de
uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, een werknemer die hij
heeft aangenomen ter beschikking stelt van een derde die hem gebruikt en op hem [1 enig gedeelte]1 van het
gezag uitoefent, dat de werkgever toebehoort, buiten de bepalingen met betrekking tot de uitzendarbeid;
2° iedere gebruiker die een werknemer tewerkstelt die hem door een onderneming ter beschikking werd gesteld
en die op hem [1 enig gedeelte]1 van het gezag uitoefent, dat de werkgever toebehoort, buiten de bepalingen
met betrekking tot de uitzendarbeid voorgeschreven door de voormelde wet van 24 juli 1987.
[3[5 De inbreuken bedoeld in het eerste lid worden bestraft met de sanctie van niveau 4 wanneer er samenloop
is met twee of meerdere inbreuken bedoeld in de artikelen 138, 140 tot 142, 156, 157, 162, tweede lid, 163,
tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 223, § 1, eerste
lid, 1° en 1° /1, of 226.]5]3.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
[3 Voor de in het eerste lid en het tweede lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het
aantal betrokken werknemers.]3
[2 § 2. Wordt gestraft met een sanctie van niveau 2, de gebruiker, zijn aangestelde of lasthebber die:
1° in strijd met de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking
stellen van werknemers ten behoeve van gebruikers, de werkgever van de hem ter beschikking gestelde
werknemer, niet vóór de aanvang van de uitvoering van de arbeidsprestaties bedoeld, al naar gelang het geval, in
```

### social-penal-code-2010 p-a45f30e899b7009a64b5439f (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
de artikelen 32, § 5, en 32bis, § 8, van de voormelde wet van 24 juli 1987, schriftelijk of op elektronische wijze, de
informatie bedoeld in dezelfde artikelen 32, § 5, en 32bis, § 8, meegedeeld heeft;
2° in strijd met de wet van 12 augustus 2000 houdende sociale, budgettaire en andere bepalingen, de
werkgeversgroepering die hem de werknemer ter beschikking gesteld heeft, niet vóór de aanvang van de
arbeidsprestaties bedoeld in artikel 192/1, eerste lid, van de voormelde wet van 12 augustus 2000, schriftelijk of
op elektronische wijze, de informatie bedoeld in hetzelfde artikel 192/1, eerste lid, van de voormelde wet van 12
augustus 2000, meegedeeld heeft.
Wat betreft de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal
betrokken werknemers.]2
[4 § 3. Met een sanctie van niveau 4 wordt bestraft:
1° iedere persoon die, in strijd met de wet van 3 mei 2024 houdende bepalingen betreffende sekswerk onder
arbeidsovereenkomst, een sekswerker die hij heeft aangenomen ter beschikking stelt van een derde die gebruik
maakt van de diensten van deze sekswerker en op hem enig gedeelte van het gezag uitoefent, dat de werkgever
toebehoort;
2° iedere gebruiker die, in strijd met de wet van 3 mei 2024 houdende bepalingen betreffende sekswerk onder
arbeidsovereenkomst, een sekswerker tewerkstelt die hem door een werkgever ter beschikking werd gesteld en
die op hem enig gedeelte van het gezag uitoefent, dat de werkgever toebehoort.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
Pagina 97 van 130 Copyright Belgisch S taatsblad 10-09-2026
sekswerkers.]4
```

### social-penal-code-2010 p-d4472a81cd6f482bc4426fad (cited by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
----------
(1)<W 2016-02-29/09, art. 64, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2020-06-12/05, art. 21, 046; Inwerkingtreding : 30-07-2020>
(3)<W 2024-05-15/19, art. 93, 068; Inwerkingtreding : 01-07-2024>
(4)<W 2024-05-03/26, art. 23, 069; Inwerkingtreding : 01-12-2024>
(5)<W 2026-03-16/16, art. 41, 073; Inwerkingtreding : 01-09-2026>
Afdeling 3/1. [1 - De dienstencheques]1
Afdeling 3/1. (VLAAMS GEWEST)
<Opgeheven bij DVR 2015-04-24/05, art. 43, 014; Inwerkingtreding : 01-05-2015>
----------
(1)<Ingevoegd bij W 2012-06-22/02, art. 15, 006; Inwerkingtreding : 24-12-2012>
```

### social-penal-code-2010 p-f7db666b9a75993625f1effe (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 177/1.[1 De dienstencheques
```

### social-criminal-law-amendment-act-2026-03-16 p-3dc249a2725f0d541799a702 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 40. In artikel 175/1, § 8, van hetzelfde Wetboek, ingevoegd bij de wet van 9 mei 2018, worden de woorden "artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring" vervangen door de woorden "artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring".
```

### social-criminal-law-amendment-act-2026-03-16 p-16f7053000cdd5533d811b5a (cited by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 41. Artikel 177, § 1, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt vervangen als volgt:
"De inbreuken bedoeld in het eerste lid worden bestraft met de sanctie van niveau 4 wanneer er samenloop is met twee of meerdere inbreuken bedoeld in de artikelen 138, 140 tot 142, 156, 157, 162, tweede lid, 163, tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 223, § 1, eerste lid, 1° en 1° /1, of 226.".
```

### social-criminal-law-amendment-act-2026-03-16 p-cc6ffa439cfaae183858cf48 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 42. In artikel 181, § 1, derde lid en § 2, derde lid, van hetzelfde Wetboek, vervangen bij de wet van 29 februari 2016, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-c09a79238398da6e5d2ca6f6 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 40. In artikel 175/1, § 8, van hetzelfde Wetboek, ingevoegd bij de wet van 9 mei 2018, worden de woorden "artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring" vervangen door de woorden "artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-922a420d48d23b665acd5022 (cited by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 41. Artikel 177, § 1, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt vervangen als volgt:
"De inbreuken bedoeld in het eerste lid worden bestraft met de sanctie van niveau 4 wanneer er samenloop is met twee of meerdere inbreuken bedoeld in de artikelen 138, 140 tot 142, 156, 157, 162, tweede lid, 163, tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 223, § 1, eerste lid, 1° en 1° /1, of 226.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-75a25337c11958d1a54a1507 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 42. In artikel 181, § 1, derde lid en § 2, derde lid, van hetzelfde Wetboek, vervangen bij de wet van 29 februari 2016, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-621b43109fb78ab91e91603b (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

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
Dossiernummer : 2026031616
Naar boven
Naar boven
```

### social-criminal-law-amendment-act-2026-03-16 p-8e1f8f4f0c2455479839cf89 (cited by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Titel
2026002190
16 MAART 2026. - Wet tot wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, van het Sociaal Strafwetboek en van verscheidene bepalingen van het sociaal strafrecht
Bron: Justitie
Publicatie: 1 april 2026
Nummer: 2026002190
bladzijde: 19627
Dossiernummer: 2026-03-16/16
Inwerkingtreding : 1 september 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2005009650 2010009590 2022043127 2024202750 1996012650 2010A09589
```

### social-criminal-law-amendment-act-2026-03-16 p-7cf06b95c45c28833e9e9114 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### subcontracting-act-2024-05-15 p-8cc134e37dca4be6f78ca9cd (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 92. In artikel 176/1 van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het Paritair Comité voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor tewerkstelling van studenten die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze studenten te allen tijde ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden," ingevoegd tussen de woorden "de deeltijdse werknemers," en de woorden "de gezondheid".
```

### subcontracting-act-2024-05-15 p-8184bccf7bed2fd4073a8422 (cited by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 93. In artikel 177, § 1, van hetzelfde Wetboek, gewijzigd bij de wet van 12 juni 2020, worden de volgende wijzigingen aangebracht:
1° een lid wordt tussen het eerste lid en het tweede lid ingevoegd, luidende:
"De sanctie is van niveau 4 wanneer enerzijds het in de betrokken sector toepasselijk minimumloon niet wordt uitbetaald aan de werknemer - of in geval van deeltijdse arbeid het gedeelte van het minimumloon dat in verhouding is verschuldigd - of niet wordt uitbetaald op de datum dat het loon invorderbaar is, en er, anderzijds, samenloop is met twee of meerdere inbreuken bedoeld bij de artikelen 138, 140 tot 142, 156, 157, 163, tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 226 of 233, § 1, 1°.";
2° het vroegere derde lid, dat het vierde lid wordt, wordt vervangen als volgt:
"Voor de in het eerste lid en het tweede lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.".
```

### subcontracting-act-2024-05-15 p-a7c3b2de727161299758f578 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b)

```text
Art. 94. In artikel 181 van hetzelfde Wetboek, vervangen bij de wet van 29 februari 2016, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, 2°, worden de woorden "in de artikelen 5bis, § 2, 2°, en 6, 6°, 2°, van voormeld koninklijk besluit van 5 november 2002" vervangen door de woorden "in het artikel 5bis, § 2,2°, en § 3, eerste lid, 1°, het artikel 6, 6°, 2°, en het artikel 7/1, tweede lid, van voormeld koninklijk besluit van 5 november 2002,";
2° in paragraaf 2, eerste lid, worden de woorden "in de artikelen 5bis, § 2, 2°, en 6, 6°, 2°, van voormeld koninklijk besluit van 5 november 2002" vervangen door de woorden "in het artikel 5bis, § 2, 2°, en § 3, eerste lid, 1°, het artikel 6, 6°, 2°, en het artikel 7/1, tweede lid, van voormeld koninklijk besluit van 5 november 2002.";
3° in paragraaf 2, eerste lid, wordt het woord "gelegenheidswerknemer" vervangen door het woord "werknemer".
```

### social-penal-code-2010 p-adddcd9d69ae5f908379cd55 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 101/2. [1 De vervangende straffen bij niet-uitvoering van de probatiestraffen en werkstraffen
Wanneer de rechter een probatiestraf of een werkstraf van niveau 2 of 3 uitspreekt, legt hij een geldboete van
minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten
hoogste zes maanden op.
Wanneer hij een probatiestraf of een werkstraf van niveau 4 uitspreekt, legt de rechter een geldboete van
minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten
hoogste één jaar op.
Deze vervangende straffen kunnen worden toegepast in geval van de niet-uitvoering van de probatiestraf of
van de werkstraf.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 23, 073; Inwerkingtreding : 01-09-2026>
```

### subcontracting-act-2024-05-15 p-7f6ed655a6ff0835a3969c7e (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 47. Artikel 105 van hetzelfde Wetboek wordt vervangen als volgt:
"De administratieve geldboete kan alleen aan de overtreder worden opgelegd, zelfs indien de inbreuk is begaan door een aangestelde of een lasthebber, behalve als de overtreder kan aantonen dat hij geen fout heeft begaan, omdat hij naar zijn vermogen alle maatregelen heeft genomen om te verhinderen dat het materieel element van de inbreuk zich voordoet.
De administratieve beslissing tot schuldigverklaring kan slechts worden genomen ten aanzien van de overtreder, zelfs indien de inbreuk is begaan door een aangestelde of een lasthebber, behalve als de overtreder kan aantonen dat hij geen fout heeft begaan, omdat hij naar zijn vermogen alle maatregelen heeft genomen om te verhinderen dat het materiële element van de inbreuk zich voordoet.".
```

### subcontracting-act-2024-05-15 p-34adafa647783ac63b78aaa4 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 137. In artikel 3 van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "of de beslissing tot schuldigverklaring" ingevoegd tussen het woord "Strafwetboek" en het woord "betwist";
2° tussen het eerste en het tweede lid wordt een lid ingevoegd, luidende:
"Wanneer de overtreder in België noch een woonplaats, noch een verblijfplaats, noch een gekozen woonplaats heeft, wordt de hem verleende termijn verlengd als volgt:
1° vijftien dagen, wanneer hij in een aangrenzend land of in het Verenigd Koninkrijk verblijft;
2° dertig dagen, wanneer hij in een ander land van Europa verblijft;
3° tachtig dagen, wanneer hij in een ander werelddeel verblijft.".
HOOFDSTUK 9. - Inwerkingtreding
```

### subcontracting-act-2024-05-15 p-1ae8874e7bd71226e0701f79 (cited by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek.
HOOFDSTUK 10. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### subcontracting-act-2024-05-15 p-cb1643e119db2f18ea0fb3c0 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 139. Artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt vervangen als volgt:
"Art. 39ter. § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden op het loon.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan.".
```

### social-criminal-law-amendment-act-2026-03-16 p-234ba989cb0cc89c608d26d7 (cited by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 22. In artikel 101/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, worden de woorden "geldboete van minimum vijfhonderd euro" vervangen door de woorden "geldboete van minimum 4000 euro" en de woorden "met als maximum tweeduizend euro" vervangen door de woorden "met als maximum 16.000 euro".
```

### social-criminal-law-amendment-act-2026-03-16 p-3bfbe3fe8b109295ddffa6c5 (context by lk-65f2be19-bbf7-4a0c-903a-cbd2f23f668b, lk-8684cd8d-38b4-495e-b402-3198394edfeb, lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 23. In boek 1, titel 6, hoofdstuk 1, van hetzelfde Wetboek, wordt een artikel 101/2 ingevoegd, luidende:
"Art. 101/2. De vervangende straffen bij niet-uitvoering van de probatiestraffen en werkstraffen
Wanneer de rechter een probatiestraf of een werkstraf van niveau 2 of 3 uitspreekt, legt hij een geldboete van minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten hoogste zes maanden op.
Wanneer hij een probatiestraf of een werkstraf van niveau 4 uitspreekt, legt de rechter een geldboete van minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten hoogste één jaar op.
Deze vervangende straffen kunnen worden toegepast in geval van de niet-uitvoering van de probatiestraf of van de werkstraf.".
```

### social-penal-code-2010 p-6ee93de0fd9f67172d9ab109 (cited by lk-6788d4f0-a123-4f36-8f72-1a4809c4923c, lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c)

```text
§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :
- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;
- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het
verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;
- in geval van oproep vanuit die plaats;
- in geval van brand of overstroming;
- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de
onderzoeksrechter.
```

### social-penal-code-2010 p-fea356e9abe17aa11a6d6035 (cited by lk-6788d4f0-a123-4f36-8f72-1a4809c4923c, lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346, lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c)

```text
§ 2. Voor het bekomen van een machtiging tot visitatie richten de sociaal inspecteurs een met redenen omkleed
verzoek aan de onderzoeksrechter. Dit verzoek bevat minstens de volgende gegevens :
- de identificatie van de bewoonde ruimten die het voorwerp zijn van de visitatie;
- de wetgeving die het voorwerp is van het toezicht en waarvoor de sociaal inspecteurs van oordeel zijn een
machtiging tot visitatie nodig te hebben;
- wanneer dit het geval is, de eventuele inbreuken die het voorwerp zijn van het toezicht;
- alle bescheiden en inlichtingen waaruit blijkt dat het gebruik van dit middel nodig is.
Een machtiging tot visitatie kan door de sociaal inspecteurs worden bekomen voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt
gemotiveerd.
```

### social-penal-code-2010 p-3aa6f72235f2b6fa595c84bb (cited by lk-6788d4f0-a123-4f36-8f72-1a4809c4923c, lk-7aedd97e-2d2f-4a1b-a121-204514c2582d, lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346)

```text
§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek.
De beslissing van de onderzoeksrechter is met redenen omkleed.
De beslissing van de onderzoeksrechter ten gevolge van een verzoek tot visitatie voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur is echter bijzonder gemotiveerd.
Tegen deze beslissing is geen beroep mogelijk.
Met uitzondering van de stukken waaruit de identiteit van de indiener van een eventuele klacht of aangifte kan
worden afgeleid en onverminderd de toepassing van artikel 59 dient het geheel van de motiveringsstukken tot
het bekomen van de machtiging tot visitatie, zoals bedoeld in § 2, eerste lid, aan het strafdossier of aan het
dossier in het kader waarvan een administratieve geldboete kan worden opgelegd, te worden toegevoegd.
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-6788d4f0-a123-4f36-8f72-1a4809c4923c, lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346, lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-6788d4f0-a123-4f36-8f72-1a4809c4923c, lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346, lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### social-penal-code-2010 p-876d8cf0916ef553946f8eb6 (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 184/1/2.[1 De medeaansprakelijkheid in geval van het uitvoeren van diensten van wegvervoer.
```

### social-penal-code-2010 p-d2819684be0558f324abf6a9 (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
§ 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° "de opdrachtgever" : elke natuurlijke persoon of rechtspersoon die, in het kader van een
aannemingsovereenkomst, tegen een prijs de uitvoering van diensten van wegvervoer bestelt of laat bestellen.
De bestemmeling van de vervoerovereenkomst wordt in dit kader gelijkgesteld met de opdrachtgever;
Pagina 103 van 130 Copyright Belgisch S taatsblad 10-09-2026
2° "vervoerscommissionair" : elke natuurlijke of rechtspersoon die, tegen vergoeding, de verbintenis aangaat
een transport van goederen te verrichten en dit transport in eigen naam door derden laat uitvoeren;
3° "commissionair-expediteur" : elke natuurlijke of rechtspersoon die, tegen vergoeding, de verbintenis aangaat
goederen te laten vervoeren in eigen naam maar voor rekening van zijn committent, en één of meer met dat
vervoer samenhangende verrichtingen, zoals het in ontvangst nemen, het bezorgen aan derden-vervoerders,
het opslaan, de verzekering en het in- of uitklaren, uit te voeren of te doen uitvoeren.
Dit artikel is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die uitsluitend voor
privédoeleinden activiteiten in de sector van het wegvervoer laat uitvoeren.
```

### social-penal-code-2010 p-0daa865e0732ae8f550e9284 (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
§ 2. Met een sanctie van niveau 4 wordt bestraft, de opdrachtgever, de vervoerscommissionair of de
commissionair-expediteur, die bij een werkgever de uitvoering van diensten van wegvervoer bestelt of laat
bestellen, wanneer deze opdrachtgever, vervoerscommissionair of commissionair-expediteur, alle relevante
omstandigheden in aanmerking genomen, weet of had moeten weten dat, in het kader van een dergelijke
uitvoering, de werkgever die het vervoer bewerkstelligt de verplichtingen bepaald bij artikel 7/1/1 van de wet van
5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van
werknemers in België en de naleving ervan, niet naleeft.
```

### social-penal-code-2010 p-732c7f746cab53e60c7150f9 (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
§ 3. Met een sanctie van niveau 4 wordt bestraft, de opdrachtgever, de vervoerscommissionair of de
commissionair-expediteur, die bij een werkgever de uitvoering van diensten van wegvervoer bestelt of laat
bestellen, wanneer deze opdrachtgever, vervoerscommissionair of commissionair-expediteur, alle relevante
omstandigheden in aanmerking genomen, weet of had moeten weten dat, in het kader van een dergelijke
uitvoering, de werkgever die het vervoer bewerkstelligt de verplichtingen bepaald bij artikel 15ter van de wet van
12 april 1965 betreffende de bescherming van het loon der werknemers, niet naleeft.
```

### social-penal-code-2010 p-cab09e7dd211a305ea109374 (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
§ 4. Met een sanctie van niveau 4 wordt bestraft, de opdrachtgever, de vervoerscommissionair of de
commissionair-expediteur, die bij een werkgever de uitvoering van diensten van wegvervoer bestelt of laat
bestellen, wanneer deze opdrachtgever, vervoerscommissionair of commissionair-expediteur alle relevante
omstandigheden in aanmerking genomen, weet of had moeten weten dat, in het kader van een dergelijke
uitvoering, de werkgever, die het vervoer bewerkstelligt de detacheringsverklaring voorzien in artikel 7/1/2 van de
wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering
van werknemers in België en de naleving ervan, niet ingediend heeft.]1
[2 § 5. Voor de in de paragrafen 2, 3 en 4 bedoelde inbreuken kan de rechter bovendien de straffen bepaald in
de artikelen 106 en 107 uitspreken.]2
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 33, 054; Inwerkingtreding : 11-07-2022>
(2)<W 2026-03-16/16, art. 47, 073; Inwerkingtreding : 11-04-2026>
HOOFDSTUK 5/3. [1 - De organisatie van de onderaanneming]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 175, 068; Inwerkingtreding : 21-07-2024>
```

### social-penal-code-2010 p-ca8ab964f76e25f7b00311ac (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 184/1/3.[1 De organisatie van de onderaanneming in het kader van overheidsopdrachten
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-c440f3ae2b53e1013b0f8a0b (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 46. In artikel 184, tweede en derde lid, van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-c4457ca8b45345b94b79eab8 (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 47. Artikel 184/1/2 van hetzelfde Wetboek, ingevoegd bij de wet van 19 juni 2022, wordt aangevuld met een paragraaf 5, luidende:
" § 5. Voor de in de paragrafen 2, 3 en 4 bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-c247388e553149c76bf29c38 (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 48. De artikelen 184/1/3 en 184/1/4 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, worden aangevuld met een paragraaf 4, luidende:
" § 4. Voor de in de vorige paragrafen bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-6a49e10e02db9d0186b9bbc5 (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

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
Belgisch Staatsblad
Inhoudstafel van 1 april 2026
Numac : 2026002190
2026002190
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-cadc4fa3dfa0aa4d45863fcf (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Federale Overheidsdienst Justitie
16 MAART 2026. - Wet tot wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, van het Sociaal Strafwetboek en van verscheidene bepalingen van het sociaal strafrecht (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamer van volksvertegenwoordigers heeft aangenomen en Wij bekrachtigen, hetgeen volgt :
HOOFDSTUK 1. - Algemene bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-5d436d395d8477cd33519a18 (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
artikel 31 van het wetsontwerp et werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 43
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cdbf8802bec6fc7e299a45ad (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 47 Art. 47
Dit artikel vult artikel 184/1/2 van het Sociaal Straf- Cet article complète l’article 184/1/2 du Code pénal
wetboek, dat werd ingevoegd door de wet van 19 juni 2022 social qui y a été inséré par la loi du 19 juin 2022 por-
houdende diverse bepalingen betreffende de detache- tant diverses dispositions concernant le détachement
ring van bestuurders in de wegvervoersector aan om de conducteurs dans le domaine du transport routier
de rechter in staat te stellen de voorziene in artike- pour permettre au juge de pouvoir prononcer les peines
len 106 en 107 bijkomende straffen op te leggen wan- accessoires prévues aux articles 106 et 107 quand il
neer hij kennis moet nemen van inbreuken bedoeld in a à connaître d’infractions visées aux paragraphes 2,
de paragrafen 2, 3 en 4 van dit artikel 184/1/2. 3 et 4 de cet article 184/1/2.
Gezien de aard van de inbreuken die op grond van Etant donné la nature des infractions punissables
```

### chamber-doc-56-1373-001-social-penal-code-bill p-6f5103d63ffe15623d572a2c (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
artikel 184/1/2 (de medeaansprakelijkheid in geval van het par l’article 184/1/2 (la coresponsabilité en cas d’exé-
uitvoeren van diensten van wegvervoer) strafbaar zijn met cution de services de transport routier) de la sanction
de sanctie van niveau 4, wordt dit artikel aangevuld met de niveau 4, il est complété par un paragraphe 5 pour y
een paragraaf 5 om de rechter de mogelijkheid te bieden prévoir la possibilité pour le juge d’appliquer les peines
de bijkomende straffen van de artikelen 106 en 107 toe accessoires des articles 106 et 107.
te passen.
Het betreft een aanbeveling van de Adviesraad Il s’agit d’une recommandation émise par le Conseil
van het sociaal strafrecht in zijn advies nr. 2025/001 consultatif du droit pénal social dans son avis n° 2025/001
van 29 april 2025, dat op eigen initiatief werd uitgebracht, du 29 avril 2025 rendu d’initiative concernant des modi-
betreffende de noodzakelijk door te voeren wijzigin- fications nécessaires à apporter au droit pénal social à
gen in het sociaal strafrecht als gevolg van eerdere la suite de modifications législatives antérieures.
wetswijzigingen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9212c1850f09f0d38f31605a (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 48 en 49 Art. 48 et 49
Deze artikelen vullen de artikelen 184/1/3, 184/1/4 en Ces articles complètent les articles 184/1/3, 184/1/4
184/1/5 van het Sociaal Strafwetboek aan, die daarin et 184/1/5 du Code pénal social qui y ont été insérés par
werden ingevoegd door de wet van 15 mei 2024 hou- la loi du 15 mai 2024 modifiant le droit pénal social et
dende wijziging van het sociaal strafrecht en diverse diverses dispositions en droit du travail, pour permettre
arbeidsrechtelijke bepalingen, om de rechter in staat au juge de pouvoir prononcer les peines accessoires
te stellen de in de artikelen 106 en 107 voorziene bijko- prévues aux articles 106 et 107 quand il a à connaître
mende straffen op te leggen wanneer hij kennis moet d’infractions visées à ces articles.
nemen van de in deze artikelen bedoelde inbreuken.
Deze artikelen bestraffen respectievelijk inbreuken Ces articles punissent respectivement les infractions
i.v.m. de organisatie van de onderaanneming in het en matière d’organisation de la sous-traitance dans le
kader van overheidsopdrachten (artikel 184/1/3), de cadre de marchés publics (article 184/1/3), dans le cadre
organisatie van de onderaanneming in het kader van des contrats de concessions (article 184/1/4) ou hors
concessieovereenkomsten (artikel 184/1/4) en buiten marchés publics (article 184/1/5).
het kader van overheidsopdrachten (artikel 184/1/5).
De voormelde wet van 15 mei 2024 heeft in het La loi précitée du 15 mai 2024 a inséré dans le Code
Sociaal Strafwetboek deze artikelen ingevoegd die pénal social ces articles qui se trouvaient au départ
oorspronkelijk in een ander wetsontwerp stonden maar dans un autre projet de loi mais qui ont été introduits
die d.m.v. amendementen ingevoegd werden in het par amendements dans le projet de loi complétant et
wetsontwerp tot aanvulling en wijziging van het Sociaal modifiant le Code pénal social et diverses dispositions
```

### chamber-doc-56-1373-001-social-penal-code-bill p-f77abb1497df4747c36be76a (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 63 Art. 63
In artikel 17, 2°, van dezelfde wet worden de woorden Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
“als dader, mededader of medeplichtige, in België of in het coauteur ou complice, en Belgique ou à l’étranger, à une
buitenland, tot een correctionele of criminele hoofdstraf, peine principale correctionnelle ou criminelle, même
zelfs met uitstel, bestaande uit een gevangenisstraf, een assortie d’un sursis, consistant en un emprisonnement,
geldboete, een werkstraf, een elektronisch toezicht of une amende, une peine de travail, une surveillance élec-
een autonome probatie” vervangen door de woorden “als tronique ou une probation autonome” sont remplacés par
dader of deelnemer, in België of in het buitenland, tot een les mots “qu’auteur ou participant à une peine principale
in artikel 36 van het Strafwetboek bedoelde hoofdstraf, visée à l’article 36 du Code pénal, même assortie d’un
zelfs met uitstel, bestaande uit een gevangenisstraf, een sursis, consistant en une peine d’emprisonnement, une
geldboete, een werkstraf, een straf onder elektronisch amende, une peine de travail, une peine de surveillance
toezicht of een probatiestraf”. électronique ou une peine de probation”.
HOOFDSTUK 9 CHAPITRE 9
Inwerkingtreding Entrée en vigueur
```

### chamber-doc-56-1373-001-social-penal-code-bill p-5981529c13b260b829cf4b96 (cited by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
Art. 64 Art. 64
De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, ,14, 16, 17, 18, Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18,
19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,
55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in 55, 56, 57, 58, 59, 61, 62, 63 et 64 de la présente loi
werking op de dag waarop de wet van 29 februari 2024 tot entrent en vigueur le jour de l’entrée en vigueur de la loi
invoering van boek I van het Strafwetboek en de wet du 29 février 2024 introduisant le livre Ier du Code pénal
van 29 februari 2024 tot invoering van boek II van het et de la loi du 29 février 2024 introduisant le livre II du
Strafwetboek in werking treedt. Code pénal.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 107
Gegeven te Brussel, 14 februari 2026. Donné à Bruxelles, le 14 février 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi:
De minister van Werk, Le ministre de l’Emploi,
David Clarinval David Clarinval
De minister van Sociale Zaken, Le ministre des Affaires sociales,
Frank Vandenbroucke Frank Vandenbroucke
De minister van Justitie, La ministre de la Justice,
Annelies Verlinden Annelies Verlinden
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b32e55337e0d5bc673244098 (context by lk-77edb521-139f-45c3-bff5-2ade20cb3cca)

```text
De minister van Socialefraudebestrijding, Le ministre de la Lutte contre la fraude sociale,
Rob Beenders Rob Beenders
De minister van Zelfstandigen, La ministre des Indépendants,
Eléonore Simonet Eléonore Simonet
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
108 DOC 56 1373/001
COÖRDINATIE VAN DE ARTIKELEN
Basistekst Tekst aangepast aan het wetsontwerp
Hoofdstuk 2 – Wijziging van de wet van 5 maart 1952 betreffende de opdécimes op de
strafrechtelijke geldboeten
```

### social-penal-code-2010 p-505b2baa3a161f6dea333327 (cited by lk-7aedd97e-2d2f-4a1b-a121-204514c2582d, lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346)

```text
§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden
bedoeld in Boek 1, Titel 2, Hoofdstuk 2, afdelingen 1, 2 en 3, met uitzondering van de opsporing van
informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,
tweede lid.
[1 § 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot
visitatie uit te voeren.]1
----------
(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-ede9cd6a4fbd3862c7893911 (context by lk-7aedd97e-2d2f-4a1b-a121-204514c2582d)

```text
Art. 25. Inwinnen van inlichtingen
Onverminderd de bepalingen van dit hoofdstuk mogen de sociaal inspecteurs overgaan tot elk onderzoek, elke
controle en elk verhoor, alsook alle inlichtingen inwinnen die zij nodig achten om zich ervan te vergewissen dat de
bepalingen van de wetgeving waarop zij toezicht uitoefenen, werkelijk worden nageleefd.
```

### social-penal-code-2010 p-7e5e295e69f8604d06978951 (context by lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f)

```text
§ 2. Met een sanctie van niveau 2 wordt bestraft, de werkgever die ressorteert onder het paritair comité voor
de uitzendarbeid en die een gelegenheidswerknemer tewerkstelt bij een gebruiker die ressorteert onder het
paritair comité voor het hotelbedrijf, zijn aangestelde of zijn lasthebber, die, in strijd met het koninklijk besluit van
5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38
van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van
de wettelijke pensioenstelsels, het ondernemingsnummer en het paritair comité van de gebruiker niet vermeld
heeft.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Wanneer de inbreuk [2 opzettelijk]2 is gepleegd, kan de rechter bovendien de straffen bepaald [3 in de artikelen
106, 107 en 107/1/1]3 uitspreken.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 30, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2026-03-16/16, art. 43, 073; Inwerkingtreding : 11-04-2026>
(3)<W 2026-05-30/01, art. 134, 075; Inwerkingtreding : 01-07-2026>
```

### social-penal-code-2010 p-e1fdb8648d43005aefa4b8c1 (cited by lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 182. Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen
```

### social-penal-code-2010 p-ac363ed9af0e03996bd29793 (cited by lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft :
1° de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met hoofdstuk VIII van titel IV van de
programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan, geen melding bij de Rijksdienst voor
sociale zekerheid heeft gedaan voorafgaand aan de tewerkstelling van een werknemer gedetacheerd op het
Belgisch grondgebied volgens de nadere regels bepaald door de Koning;
2° [2 de werkgever, gevestigd in een lidstaat van de Europese Unie of gevestigd in het Verenigd Koninkrijk, die,
in strijd met artikel 7/1/2, § 1, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en
tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan,
voorafgaand aan de tewerkstelling van een bestuurder op het Belgisch grondgebied in het kader van activiteiten
Pagina 101 van 130 Copyright Belgisch S taatsblad 10-09-2026
in de sector van het wegvervoer, geen detacheringsverklaring heeft ingediend bij de door de Koning aangewezen
ambtenaren, door middel van het meertalig standaardformulier van de openbare interface die is verbonden met
het bij Verordening (EU) nr. 1024/2012 ingestelde informatiesysteem voor de interne markt]2;
3° [2 de werkgever, die gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd
Koninkrijk is, en die, in strijd met artikel 7/1/2, § 2, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en
tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan,
voorafgaand aan de tewerkstelling van een bestuurder op het Belgisch grondgebied in het kader van activiteiten
in de sector van het wegvervoer, geen detacheringsverklaring heeft ingediend bij de door de Koning aangewezen
ambtenaren]2;
[3 4° de werkgever, zijn aangestelde of zijn lasthebber die, vóór het einde van de aangegeven duur, geen
```

### social-penal-code-2010 p-524633bdeaddcac3d434997f (cited by lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f, lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
nieuwe melding bij de Rijksdienst voor sociale zekerheid gedaan heeft wanneer de detachering langer duurt dan
de oorspronkelijk aangegeven duur.]3
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers [2 of bestuurders]2 [1 ...]1 .
[4 Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106
en 107 uitspreken.]4
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0dae10462ccb2b0a3afa26ed (context by lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 43. In artikel 181/1, § 1, derde lid en § 2, derde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-00f773a032c2b6193c2246fb (cited by lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 44. Artikel 182, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 15 mei 2024, wordt aangevuld met een lid, luidende:
"Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-2d97319f38c895d12f3f6b4c (context by lk-8684cd8d-38b4-495e-b402-3198394edfeb)

```text
Art. 45. In artikel 183/1 van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016 en gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° het wordt aangevuld met een lid, luidende:
"De inbreuk bedoeld in het eerste lid wordt niet bestraft wanneer ze door een slachtoffer van mensenhandel gepleegd is als direct gevolg van zijn uitbuiting.".
```

### social-penal-code-2010 p-625f20fd330ce7c43e7d963f (context by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Pagina 57 van 130 Copyright Belgisch S taatsblad 10-09-2026
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 65, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 35, 060; Inwerkingtreding : 22-06-2023>
Afdeling 4. [1 - Het recht op beperking van de verwerking.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 66, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-713da5a7a92f16fee0278c0a (cited by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
Art. 100/17.[2 Uitstel, beperking of uitsluiting van het recht op beperking van de verwerking]2
[1 § 1. In afwijking van artikel 18 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op beperking van de verwerking worden uitgesteld, beperkt of
uitgesloten, voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij de sociale inspectiediensten
bedoeld in het Sociaal Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16,
13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van
de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de
administratieve geldboeten of de Directie van het epv en het eDossier van de Federale Overheidsdienst
Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij de Dienst administratieve geldboeten of de Directie eerlijke
concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de
controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor administratieve controle of
de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte- en
invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke
zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-9a97a2a57c6689745849a4f9 (cited by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegeven die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan noodzakelijk
voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2 na de
definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen die
voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag overschrijden.
[2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien anonimisering
niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of historisch
onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-28a869820e5092b1495bd5f1 (cited by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
§ 2. Deze afwijking geldt gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle
of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de
voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten alsook gedurende de
periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten of
de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek of
de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te
schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 18 van
de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar
vanaf de ontvangst van het verzoek dat is ingediend in toepassing van dit artikel 18.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp
van het onderzoek dat of van de controle die de weigering van de beperking van de verwerking rechtvaardigt.
```

### social-penal-code-2010 p-699213a143fc8b48af97ad9a (cited by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
§ 3. Bij ontvangst van een verzoek tot beperking van de verwerking bevestigt de functionaris voor de
gegevensbescherming van de verwerkingsverantwoordelijke de ontvangst hiervan.
Pagina 58 van 130 Copyright Belgisch S taatsblad 10-09-2026
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op beperking van de verwerking van de hem betreffende
persoonsgegevens alsook van de redenen voor deze weigering of beperking. Die informatie over de weigering of
beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één van de doelstellingen genoemd
in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de verzoeken en van het aantal
verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De
verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van
deze verlenging en van de redenen voor het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
```

### social-penal-code-2010 p-87bd590fedb882b5dcb8ad75 (context by lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61)

```text
§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1
ongeacht het technisch hulpmiddel of de drager ervan]1.
Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal
rechtmatig hebben gemaakt of verkregen.
```

### social-penal-code-2010 p-14e19e4fa305f7ce6439158d (cited by lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61)

```text
§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken
van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe
beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur
aan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in
```

### social-penal-code-2010 p-15673ff26b9dec068acb87b7 (cited by lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61, lk-d459aa84-f6d1-439e-85c2-86122653766e)

```text
artikel 24, § 2.
Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de
vaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering
van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen.
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (cited by lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61, lk-d459aa84-f6d1-439e-85c2-86122653766e)

```text
§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan
Pagina 24 van 130 Copyright Belgisch S taatsblad 10-09-2026
door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan
de hierna vermelde voorwaarden :
1° de vaststellingen moeten het voorwerp uitmaken van een proces-verbaal tot vaststelling van een inbreuk
door middel van beeldmateriaal, dat naast de in artikel 64 vermelde gegevens ook nog de volgende gegevens
moet bevatten :
- de identiteit van de ambtenaar die het beeldmateriaal heeft gemaakt;
- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is
gemaakt;
- de volledige identificatie van het technisch hulpmiddel waarmee het beeldmateriaal is gemaakt;
- een beschrijving van wat op dat beeldmateriaal is te zien, alsmede het verband met de vastgestelde inbreuk;
- wanneer het gaat om een detailopname, een aanduiding op het beeldmateriaal waaruit de schaal blijkt;
[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;
[1 - wanneer er meerdere beelden of meerdere dragers zijn, een nummering van dit beelden of deze dragers,
die eveneens moet voorkomen in de ermee overeenstemmende beschrijving, in het proces-verbaal, van wat op
de beelden is te zien]1;
2° [1 ...]1
----------
(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (context by lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61, lk-d459aa84-f6d1-439e-85c2-86122653766e)

```text
Art. 40. De bevoegdheid maatregelen te bevelen
De sociaal inspecteurs mogen :
1° bevelen dat de documenten die moeten worden aangeplakt ingevolge de wetgevingen waarop zij toezicht
uitoefenen, daadwerkelijk aangeplakt worden en blijven, binnen een termijn die zij bepalen of zonder uitstel;
2° indien ze zulks nodig achten in het belang van de rechthebbenden van de sociale zekerheid of van hen die er
aanspraak op maken, opdracht geven aan de instellingen van sociale zekerheid om aan voormelde personen,
binnen de termijn die ze vaststellen, de sociale gegevens van persoonlijke aard mee te delen die op hen
betrekking hebben of om, eveneens binnen de termijn die ze vaststellen, de onjuiste, onvolledige, onnauwkeurige
of overbodige sociale gegevens die ze bewaren, te verbeteren, uit te wissen of niet te gebruiken.
```

### social-penal-code-2010 p-833bfbf2ee87a691ff9d4faf (context by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 61, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 33, 060; Inwerkingtreding : 22-06-2023>
Afdeling 2. [1 - Het recht op inzage van persoonsgegevens.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 62, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-fb94f78a464022bd32754c20 (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
Art. 100/15.[2 Het recht op inzage van persoonsgegevens]2
[1 § 1. In afwijking van artikel 15 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op inzage van de hem betreffende persoonsgegevens geheel of
gedeeltelijk worden uitgesteld en beperkt voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij
de sociale inspectiediensten bedoeld in het Sociaal Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot
uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de
datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, hetzij [2
de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de Federale
Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij de Dienst administratieve geldboeten of de
Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, hetzij de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke
zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-f467f07497c2f726acfccbc4 (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
Pagina 55 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-2d7870e25fbe4b2dd60df952 (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een
controle of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door
de voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten, alsook gedurende
de periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van
de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten
of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het
onderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van
personen dreigt te schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 15 van
de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar
vanaf de ontvangst van het verzoek dat is ingediend met toepassing van artikel 15.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die los staan van het voorwerp
van het onderzoek dat of van de controle die de weigering of beperking van inzage rechtvaardigt.
```

### social-penal-code-2010 p-a2ba7eb2253918492b933d0c (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
§ 3. Bij ontvangst van een verzoek tot inzage bevestigt de functionaris voor de gegevensbescherming van de
verwerkingsverantwoordelijke de ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op inzage van de hem betreffende gegevens alsook van de redenen voor
deze weigering of beperking. Die informatie over de weigering of beperking kan achterwege worden gelaten
wanneer de verstrekking daarvan één van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen.
Afhankelijk van de complexiteit van de verzoeken en van het aantal verzoeken kan die termijn indien nodig met
nog eens twee maanden worden verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één
maand na ontvangst van het verzoek in kennis van deze verlenging en van de redenen van het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
```

### social-penal-code-2010 p-4353836d43fedffa3eba085d (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 63, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 34, 060; Inwerkingtreding : 22-06-2023>
Afdeling 3. [1 - Het recht op rectificatie.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 64, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-f09fd321a6eb0d18622cb78b (context by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
Art. 100/16.[2 Het recht op rectificatie]2
[1 § 1. In afwijking van artikel 16 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op rectificatie worden uitgesteld, beperkt of uitgesloten voor wat betreft
verwerkingen van persoonsgegevens waarvan hetzij de sociale inspectiediensten bedoeld in het Sociaal
Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en
88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010
houdende bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de administratieve geldboeten of de
Pagina 56 van 130 Copyright Belgisch S taatsblad 10-09-2026
Directie van het epv en het eDossier van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal
Overleg]2, hetzij de Dienst administratieve geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut
voor sociale verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de controle van de sociale
verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor administratieve controle of de Dienst voor
geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte- en invaliditeitsverzekeringen, hetzij de
Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-3f91a00b79a77682a359f6b3 (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
, loon- en tewerkstellingsvoorwaarden, wordt er rekening gehouden met dit gebrek aan informatie bij het bepalen
van de sanctie overeenkomstig het eerste en derde lid van dit artikel.]1
Pagina 62 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2020-06-12/05, art. 18, 046; Inwerkingtreding : 30-07-2020>
(2)<W 2026-03-16/16, art. 1, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-e883483edb6eb643587bd161 (cited by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 110/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze
van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.]1
[2 Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het
maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 31, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 4. - De op de administratieve geldboeten toepasselijke regels
```

### social-penal-code-2010 p-ccdc2aa03a0518de161c4b2a (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 111.Herhaling
[1 In geval van herhaling binnen de drie jaar die volgen op een administratieve of gerechtelijke beslissing tot
schuldigverklaring, op een administratieve beslissing tot oplegging van een administratieve geldboete van niveau
1, 2, 3 of 4 of op een gerechtelijke beslissing tot veroordeling tot een sanctie van niveau 1, 2, 3 of 4, kan het
bedrag van de administratieve geldboete op het dubbele van het maximum worden gebracht.
Deze termijn van drie jaar gaat in op de dag waarop de administratieve beslissing niet meer vatbaar is voor
beroep of op de dag waarop de gerechtelijke beslissing in kracht van gewijsde is gegaan.
De termijn wordt van de zoveelste tot de dag vóór de zoveelste berekend, vanaf de dag na de handeling of
gebeurtenis die er aanleiding toe geeft.
Deze regels zijn ook van toepassing in geval van herhaling binnen de voormelde termijn van drie jaar die volgt
op een administratieve beslissing tot schuldigverklaring of tot het opleggen van een administratieve geldboete
van een overheid die afhangt van de gefedereerde entiteiten, voor inbreuken van sociaal strafrecht, of op
gerechtelijke beslissingen tot veroordeling of tot schuldigverklaring met betrekking tot deze inbreuken.]1
----------
(1)<W 2024-05-15/19, art. 53, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-d5a23f2f5a12f32e12046dec (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
----------
(1)<W 2020-06-12/05, art. 19, 046; Inwerkingtreding : 30-07-2020>
```

### social-penal-code-2010 p-90ffbba0fe38bf8907e94c54 (cited by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 115/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet
nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4.]1
[2 Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het
maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 33, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ea0f0eb783e909530305d0ec (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 116. Uitstel
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (cited by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-c7e74f3d3396a58fd38e10ba (cited by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 4. Artikel 115/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-4315560480c8009f60e612e6 (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 5. Artikel 209, vijfde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met de volgende zin:
"Als een strafrechtelijke of een administratieve geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke of administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.".
HOOFDSTUK 4. - Inwerkingtreding
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### social-penal-code-aggravation-act-2025-12-19 p-f41f154089c7bf345ae6da53 (cited by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 6. Deze wet treedt in werking op de eerste dag van de maand na afloop van een termijn van tien dagen te rekenen van de dag volgend op de bekendmaking ervan in het Belgisch Staatsblad.
```

### social-penal-code-aggravation-act-2025-12-19 p-4cfb67e6bb82fa35a83e2074 (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1094 Integraal Verslag : 18 december 2025
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-395fbfc139c38c2a6c2e9791 (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-ac77a407bfbb15bc1b8b2e39 (cited by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-7cee2da824e3d15a3b196ba7 (context by lk-b34a8f94-b021-48b9-94d3-96c0f2f93230)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-penal-code-2010 p-7318c7c430fc47838fdbad75 (context by lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
§ 5. Met een sanctie van niveau 4 wordt bestraft de aannemer, buiten het kader van een keten van
onderaannemers, of de intermediaire aannemer, in het kader van dergelijke keten, wanneer hun rechtstreekse
onderaannemer een in paragraaf 2 bedoelde inbreuk pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met een sanctie
van niveau 4, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer
bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de
schriftelijke verklaring bestraft met een sanctie van niveau 4, indien zij, voorafgaand aan de inbreuk bedoeld in
het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal
verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2
bedoelde kennisgeving zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-b7ea3f7df8b65fd48581e85b (cited by lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63)

```text
§ 6. Met een sanctie van niveau 4 worden bestraft de hoofdaannemer en intermediaire aannemer, in het kader
Pagina 95 van 130 Copyright Belgisch S taatsblad 10-09-2026
van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een in paragraaf 2 bedoelde
inbreuk pleegt, indien zij, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun
onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt.
Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde kennisgeving zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-b26ee2f13237428cbb3bc235 (context by lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
§ 7. Met een sanctie van niveau 4 wordt bestraft:
1° de opdrachtgever, buiten het kader van een onderaanneming, wanneer zijn aannemer één van de in
paragraaf 2 bedoelde inbreuken pleegt, indien de opdrachtgever voorafgaand aan de door hem gepleegde
inbreuk, op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van
derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde kennisgeving zijn.
2° de opdrachtgever, binnen het kader van een onderaanneming, wanneer de na zijn aannemer rechtstreeks
of onrechtstreeks komende onderaannemer een in paragraaf 2 bedoelde inbreuk pleegt, indien de
opdrachtgever voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn
aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende
onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde
kennisgeving zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-e28083e4864339b59fe43dac (context by lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 9 mei 2018 betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke
verblijfssituatie bevinden, arbeid doen of laten verrichten door een buitenlandse onderdaan die niet is toegelaten
of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in België.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-82ed5ec555cd77f3c576b183 (cited by lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63)

```text
§ 2. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 9 mei 2018 betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke
verblijfssituatie bevinden, op het ogenblik van de tewerkstelling van een onderdaan van een derde land:
1° niet vooraf nagegaan heeft of deze over een geldige verblijfsvergunning of een andere geldige machtiging
tot verblijf beschikt;
2° niet ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van zijn verblijfsvergunning
of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten;
3° geen aangifte heeft gedaan van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de
wettelijke en reglementaire bepalingen.
In het geval dat de verblijfsvergunning of de andere machtiging tot verblijf die door de buitenlandse onderdaan
wordt voorgelegd een vervalsing is, is de in het eerste lid bedoelde sanctie van toepassing wanneer het bewezen
is dat de werkgever wist dat dit document een vervalsing was.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-b15169ea56955cad0bea9079 (context by lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
§ 3. Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 9 mei 2018 betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke
verblijfssituatie bevinden:
1° een buitenlandse onderdaan arbeid heeft doen of laten verrichten van wie de verblijfsvergunning of de
machtiging tot verblijf expliciet vermeldt dat de houder van die vergunning of die machtiging niet de machtiging
heeft om te werken;
2° een buitenlandse onderdaan arbeid heeft doen of laten verrichten van wie de verblijfsvergunning of de
machtiging tot verblijf expliciet vermeldt dat de houder van die vergunning of die machtiging enkel de machtiging
heeft om te werken onder bepaalde voorwaarden of binnen bepaalde grenzen, als deze voorwaarden of grenzen
niet worden nageleefd;
3° een buitenlandse onderdaan arbeid heeft doen of laten verrichten van wie de verblijfsvergunning of de
machtiging tot verblijf die hem machtigt om te werken werd ingetrokken.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-7259d61187c678bb189301f8 (cited by lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
§ 8. In afwijking van [2 artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring]2,
die wordt opgelegd door de rechter, eveneens worden toegepast op de roerende goederen en op de
onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een
inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van deze inbreuk, zelfs
wanneer deze goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij W 2018-05-09/10, art. 4, 034; Inwerkingtreding : 24-12-2018>
(2)<W 2026-03-16/16, art. 40, 073; Inwerkingtreding : 11-04-2026>
Afdeling 2. - Uitzendarbeid
```

### social-penal-code-2010 p-7dcf95969f68b56caaf0f8d0 (context by lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63, lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
Art. 176.Uitzendarbeid
```

### social-penal-code-2010 p-c971b4213ad9a2f2b36bcfda (context by lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c)

```text
Art. 24.Toegang tot de bewoonde ruimten
```

### social-penal-code-2010 p-2f10b2e8e8d5e642e1c4f0c1 (cited by lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
§ 4. In afwijking van [4 artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring]4, die
wordt opgelegd door de rechter, eveneens worden toegepast op de roerende goederen en op de onroerende
goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit
artikel of die gediend hebben tot of bestemd waren voor het plegen van deze inbreuk, zelfs wanneer deze
goederen niet behoren tot de eigendom van de overtreder.
----------
(1)<W 2013-02-11/13, art. 16, 009; Inwerkingtreding : 04-03-2013>
(2)<W 2013-02-11/13, art. 34, 009; Inwerkingtreding : 04-03-2013>
(3)<W 2018-05-09/10, art. 3, 034; Inwerkingtreding : 24-12-2018>
(4)<W 2026-03-16/16, art. 39, 073; Inwerkingtreding : 01-09-2026>
Art. 175_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij DDG 2023-03-27/17, art. 106, 061; Inwerkingtreding : 01-07-2023>
Art. 175_WAALS_GEWEST.
<Opgeheven bij DWG 2019-02-28/25, art. 150, 042; Inwerkingtreding : 01-07-2019>
Art. 175_VLAAMS_GEWEST.
Pagina 94 van 130 Copyright Belgisch S taatsblad 10-09-2026
<Opgeheven bij DVR 2016-12-23/67, art. 55, 023; Inwerkingtreding : 01-01-2017>
```

### social-penal-code-2010 p-080bfe5d5561dd63a7104d8e (cited by lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50, lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 175/1.[1 De buitenlandse werknemers gemachtigd te werken op basis van een specifieke verblijfssituatie
```

### social-penal-code-2010 p-c4cf88d6c1847ef827d3c09a (cited by lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50)

```text
§ 4. Met een sanctie van niveau 4 wordt bestraft, eenieder die, in strijd met de wet van 9 mei 2018 betreffende
de tewerkstelling van buitenlandse onderdanen die zich in een specifieke verblijfssituatie bevinden:
1° een buitenlandse onderdaan België heeft laten binnenkomen om er te worden tewerkgesteld of daartoe
heeft bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldig document dat hem machtigt om
te werken en met uitzondering van de buitenlandse onderdaan voor wie de werkgever een machtiging kan
verkrijgen na diens aankomst in België om er te worden tewerkgesteld;
2° een buitenlandse onderdaan heeft beloofd, tegen betaling van een vergoeding in welke voor ook, hetzij een
betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen met het
oog op diens tewerkstelling in België;
3° van een buitenlandse onderdaan een vergoeding in welke vorm ook heeft geëist of aangenomen, hetzij om
voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te
vervullen met het oog op diens tewerkstelling in België;
4° als tussenpersoon is opgetreden tussen een buitenlandse onderdaan en een werkgever of de autoriteiten
die zijn belast met de toepassing van de bepalingen van de voormelde wet van 9 mei 2018 of van de
uitvoeringsbesluiten ervan, of nog tussen een werkgever en diezelfde autoriteiten, waarbij daden zijn gesteld die
hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de genoemde autoriteiten kunnen misleiden.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-814574f54593a52254b3c360 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 174/2. [1 Een andere vorm van werk
Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees
Parlement en de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de
Europese Unie, de werknemer die aan de voorwaarden voldoet en die een meer zekere en meer voorspelbare
vorm van werk vraagt op basis van artikel 23 van voormelde wet van 7 oktober 2022, niet op schriftelijke of
elektronische wijze, met redenen omkleed en binnen de voorziene termijn te rekenen vanaf de datum van
ontvangst van het verzoek beantwoordt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 41, 056; Inwerkingtreding : 10-11-2022>
HOOFDSTUK 4. - Illegale arbeid
Afdeling 1. - Buitenlandse arbeidskrachten
```

### social-penal-code-2010 p-292ce19acd5cd288ddaf1f3b (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 175. Buitenlandse arbeidskrachten
[3 NOTA : opgeheven, behalve wat de jonge au pairs, bedoeld in artikel 3, 4° van de wet van 9 mei 2018
betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke verblijfssituatie bevinden
betreft.]3
```

### social-penal-code-2010 p-c886979e0d7fc5631d179f97 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, arbeid doen of laten
verrichten door een buitenlandse onderdaan die niet is toegelaten of gemachtigd tot een verblijf van meer dan
drie maanden of tot vestiging in België.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
[1 § 1/1. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in
strijd met de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, op het ogenblik
van de tewerkstelling van een onderdaan van een derde land :
1° niet vooraf nagegaan heeft of deze over een geldige verblijfsvergunning of een andere machtiging tot verblijf
beschikt;
2° niet ten minste voor de duur van de tewerkstelling, een afschrift of de gegevens van zijn verblijfsvergunning
of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten;
3° geen aangifte heeft gedaan van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de
wettelijke en reglementaire bepalingen.
In het geval dat de verblijfsvergunning of de andere machtiging tot verblijf die door de buitenlandse onderdaan
wordt voorgelegd een vervalsing is, is de in het eerste lid bedoelde sanctie van toepassing wanneer het bewezen
is dat de werkgever op de hoogte was dat dit document een vervalsing was.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1
```

### social-penal-code-2010 p-c20c77047fcb5730b6f9fa7a (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers :
1° een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder een arbeidsvergunning te hebben
verkregen van de bevoegde overheid en/of die niet over een arbeidskaart beschikt;
2° een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder de grenzen van deze
arbeidsvergunning en/of arbeidskaart te respecteren;
3° een buitenlandse onderdaan arbeid heeft doen of laten verrichten voor een duur welke de duur van de
arbeidsvergunning en van de arbeidskaart overschrijdt;
4° een buitenlandse onderdaan arbeid heeft doen of laten verrichten na de intrekking van de arbeidsvergunning
of de arbeidskaart;
5° de arbeidsvergunning niet heeft teruggegeven aan de buitenlandse werknemer of hem die heeft bezorgd
tegen betaling van een bedrag of vergoeding in welke vorm ook.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
```

### social-penal-code-2010 p-b2e32040bd5024088a9ab60a (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
§ 3. Met een sanctie van niveau 4 wordt bestraft, eenieder die, in strijd met de wet van 30 april 1999
betreffende de tewerkstelling van buitenlandse werknemers :
Pagina 93 van 130 Copyright Belgisch S taatsblad 10-09-2026
1° een buitenlandse onderdaan België heeft laten binnenkomen om er te worden tewerkgesteld of daartoe heeft
bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering
van de buitenlandse onderdaan voor wie de werkgever na diens aankomst in België een arbeidsvergunning kan
verkrijgen om er te worden tewerkgesteld;
2° een buitenlandse onderdaan heeft beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking
voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen met het oog op diens
tewerkstelling in België;
3° van een buitenlandse onderdaan een vergoeding in welke vorm ook heeft geëist of aangenomen, hetzij om
voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te
vervullen met het oog op diens tewerkstelling in België;
4° als tussenpersoon is opgetreden tussen een buitenlandse onderdaan en een werkgever of de autoriteiten
die zijn belast met de toepassing van de bepalingen van de voormelde wet van 30 april 1999 of van de
uitvoeringsbesluiten ervan, of nog tussen een werkgever en diezelfde autoriteiten, waarbij daden zijn gesteld die
hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de genoemde autoriteiten op een dwaalspoor
kunnen brengen.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
```

### social-penal-code-2010 p-7c4eee9352ef4485ed9f6e71 (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
[2 § 3/1. Met een sanctie van niveau 4 wordt bestraft de aannemer, buiten het kader van een keten van
onderaannemers, of de intermediaire aannemer, in het kader van dergelijke keten, wanneer hun rechtstreekse
onderaannemer een in § 1/1 bedoelde inbreuk pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met een sanctie
van niveau 4, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer
bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de
schriftelijke verklaring bestraft met een sanctie van niveau 4, indien zij, voorafgaand aan de inbreuk bedoeld in
het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal
verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 van
het Sociaal Strafwetboek bedoelde kennisgeving zijn".
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 3/2. Met een sanctie van niveau 4 worden bestraft de hoofdaannemer en intermediaire aannemer, in het
kader van een keten van onderaannemers wanneer hun onrechtstreekse onderaannemer een in § 1/1 bedoelde
inbreuk pleegt, indien zij voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun
onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt.
Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn".
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 3/3. Met een sanctie van niveau 4 wordt bestraft :
```

### social-penal-code-2010 p-528d0b2045f79658e519a259 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
1° de opdrachtgever, buiten het kader van een onderaanneming, wanneer zijn aannemer één van de in § 1/1
bedoelde inbreuken pleegt, indien de opdrachtgever voorafgaand aan de door hem gepleegde inbreuk, op de
hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van derde landen
tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde
kennisgeving zijn".
2° de opdrachtgever, binnen het kader van een onderaanneming, wanneer de na zijn aannemer rechtstreeks
of onrechtstreeks komende onderaannemer een in § 1/1 bedoelde inbreuk pleegt, indien de opdrachtgever
voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer
rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende onderdanen van
derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek
bedoelde kennisgeving zijn".
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]2
```

### foreign-workers-act-1999 p-66ac7d49da23267eabb7c862 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
� 3. Wordt bestraft hetzij met een strafrechtelijke geldboete van 100 tot 1.000 euro, hetzij met een administratieve geldboete van 50 tot 500 euro, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen:
1� een buitenlandse onderdaan arbeid heeft doen of laten verrichten ofwel :
a) zonder een arbeidsvergunning te hebben verkregen van de bevoegde overheid en/of die niet over een arbeidskaart beschikt;
b) zonder de grenzen van deze arbeidsvergunning en/of arbeidskaart te respecteren;
c) voor een duur welke de duur van de arbeidsvergunning en van de arbeidskaart overschrijdt;
d) na de intrekking van de arbeidsvergunning of de arbeidskaart;
2� de arbeidsvergunning niet heeft teruggegeven aan de buitenlandse werknemer of hem die heeft bezorgd tegen betaling van een bedrag of vergoeding in welke vorm ook.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
� 4. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of ��n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, eenieder die, in strijd met deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen:
1� een buitenlandse onderdaan Belgi� heeft laten binnenkomen om er te worden tewerkgesteld of daartoe heeft bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van de buitenlandse onderdaan voor wie de werkgever na diens aankomst in Belgi� een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2� een buitenlandse onderdaan heeft beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen met het oog op diens tewerkstelling in Belgi�;
3� van een buitenlandse onderdaan een vergoeding in welke vorm ook heeft ge�ist of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen met het oog op diens tewerkstelling in Belgi�;
4� als tussenpersoon is opgetreden tussen een buitenlandse onderdaan en een werkgever of de autoriteiten die zijn belast met de toepassing van de bepalingen van deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen, of nog tussen een werkgever en diezelfde autoriteiten, waarbij daden zijn gesteld die hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de genoemde autoriteiten op een dwaalspoor kunnen brengen.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
� 5. Voor de inbreuken als bedoeld in �� 1, 2 en 4, kan de rechter bovendien de veroordeelde het verbod opleggen om gedurende een periode van ��n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk werd begaan geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid dan ook in dienst te worden genomen.
� 6. Voor de inbreuken als bedoeld in �� 1, 2 en 4, kan de rechter bovendien, mits hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken werden begaan, bevelen voor de duur van ��n maand tot drie jaar.
� 7. De duur van de straf die wordt uitgesproken met toepassing van � 5 of � 6 gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, voor zover deze laatste niet ingetrokken wordt. De gevolgen zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
� 8. De rechter kan de in � 5 of � 6 bedoelde straffen slechts opleggen wanneer dit noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat zij zich herhalen, op voorwaarde dat de veroordeling tot deze straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
Voor de inbreuken van � 3 kunnen de in � 5 of � 6 bedoelde straffen bovendien slechts worden opgelegd voor zover de gezondheid of de veiligheid van personen door deze inbreuken in gevaar wordt gebracht. Deze straffen doen geen afbreuk aan de rechten van derden.
```

### foreign-workers-act-1999 p-572192016d78b82a09153180 (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
� 9. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van � 5 of � 6 wordt bestraft met een sanctie van � 3.]1
----------
(1)<DWG 2019-02-28/25, art. 113, 013; Inwerkingtreding : 01-07-2019>
Art. 12_VLAAMS_GEWEST. [1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van [2 300 tot 3000 euro]2, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan :
1� een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder dat hij een arbeidsvergunning heeft verkregen of als de buitenlandse onderdaan niet over een arbeidskaart beschikt;
2� een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder de grenzen of de voorwaarden van de arbeidsvergunning of arbeidskaart te respecteren;
3� de arbeidskaart niet heeft teruggegeven aan de buitenlandse werknemer of als hij hem die arbeidskaart heeft bezorgd tegen betaling van een bedrag of tegen vergoeding in welke vorm ook.
[2 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een werkgever, zijn lasthebber of een aangestelde gestraft met een strafrechtelijke geldboete van 100 euro tot 1000 euro als hij de arbeids- overeenkomst van de buitenlandse onderdaan verbreekt of een betekenisvolle wijziging aan de arbeidsvoorwaarden doorvoert en moedwillig nalaat de bevoegde overheid hiervan schriftelijk te verwittigen.]2
[2 De geldboete die opgelegd wordt met toepassing van het eerste lid, 1� tot en met 3�, en het tweede lid, wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]2
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<DVR 2016-12-23/67, art. 27, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/17, art. 4, 017; Inwerkingtreding : 10-12-2023>
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>
Art. 12/1_DUITSTALIGE_GEMEENSCHAP. [1 &#1031; 1 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 euro tot 3.000 euro: de aannemer, bij ontstentenis van een keten van onderaannemers, of de intermediaire aannemer, in geval van het voorhandenzijn van een dergelijke keten, wanneer hun rechtstreekse onderaannemer een inbreuk bedoeld in artikel 12, &#1031; 2, pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met &#1097;&#1097;n van de straffen vermeld in het eerste lid, als ze in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de schriftelijke verklaring bestraft ofwel met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met enkel &#1097;&#1097;n van die straffen ofwel met een administratieve geldboete van 300 euro tot 3.000 euro, als ze, voorafgaand aan de inbreuk vermeld in het eerste lid, op de hoogte waren van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
&#1031; 2 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 euro tot 3.000 euro: de hoofdaannemer en de intermediaire aannemer, in geval van het voorhandenzijn van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een inbreuk vermeld in artikel 12, &#1031; 2, pleegt en zij op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
```

### foreign-workers-act-1999 p-a1fd2f9dda44f223e287c4cb (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
&#1031; 3 - Wordt bestraft met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 6.000 euro of met &#1097;&#1097;n van deze straffen alleen, of met een administratieve geldboete van 300 tot 3.000 euro:
1&#1040; de opdrachtgever, bij ontstentenis van een onderaanneming, wanneer zijn aannemer een van de inbreuken vermeld in artikel 12, &#1031; 2, pleegt, als de opdrachtgever reeds v&#1107;&#1107;r de inbreuk op de hoogte was van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn;
2&#1040; de opdrachtgever, bij het voorhandenzijn van een onderaanneming, wanneer de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12, &#1031; 2, pleegt, als de opdrachtgever reeds v&#1107;&#1107;r de inbreuk op de hoogte was van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 101, 015; Inwerkingtreding : 01-07-2023>
Art. 12/1_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan arbeid heeft doen of laten verrichten door een buitenlandse onderdaan die niet is toegelaten of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 28, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 8, 016; Inwerkingtreding : 01-01-2024>
Art. 12/1_WAALS_GEWEST. [1 � 1.Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of ��n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de aannemer, bij ontstentenis van een keten van onderaannemers, of de intermediaire aannemer, in geval van het voorhandenzijn van een dergelijke keten, wanneer hun rechtstreekse onderaannemer een inbreuk bedoeld in artikel 12, � 2, pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met de straf bedoeld in het eerste lid als ze in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de schriftelijke verklaring bestraft ofwel met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 6.000 euro of met enkel ��n van die straffen ofwel met een administratieve geldboete van 300 tot 3.000 euro, als ze, voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
� 2. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of ��n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de hoofdaannemer en de intermediaire aannemer, in geval van het voorhandenzijn van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een inbreuk, vermeld in artikel 12, � 2, op de hoogte is van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### foreign-workers-act-1999 p-9e275a8584fc15f557e39f99 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
� 3. Met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 1.000 euro of met ��n van deze straffen alleen, of met een administratieve geldboete van 300 tot 3.000 euro worden gestraft:
1� de opdrachtgever, bij ontstentenis van een onderaanneming, wanneer zijn aannemer een van de inbreuken, vermeld in artikel 12, � 2, pleegt, als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn;
2� de opdrachtgever, bij het voorhandenzijn van een onderaanneming, wanneer de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12, � 2, pleegt, als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij DWG 2019-02-28/25, art. 114, 013; Inwerkingtreding : 01-07-2019>
Art. 12/2_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan op het ogenblik van de tewerkstelling van een onderdaan van een derde land :
1� niet vooraf nagegaan heeft of die over een geldige verblijfsvergunning of een andere machtiging tot verblijf beschikt;
2� niet, ten minste voor de duur van de tewerkstelling, een afschrift of de gegevens van zijn verblijfsvergunning of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten.
Als de verblijfsvergunning of de andere machtiging tot verblijf die de buitenlandse onderdaan voorlegt, een vervalsing is, is de sanctie, vermeld in het eerste lid, van toepassing als de werkgever ervan op de hoogte was dat het document vervalst was.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 29, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 9, 016; Inwerkingtreding : 01-01-2024>
Art. 12/2_DUITSTALIGE_GEMEENSCHAP. [1 De sociaal inspecteurs kunnen de aannemers bedoeld in de artikelen 35/9 en 35/10 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, schriftelijk in kennis stellen van de omstandigheid dat hun rechtstreekse of onrechtstreekse onderaannemer, een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt.
De sociaal inspecteurs kunnen de opdrachtgevers bedoeld in artikel 35/11 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, schriftelijk in kennis stellen van de omstandigheid dat hun aannemer of onderaannemer, een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt.
Deze kennisgeving vermeldt:
1&#1040; het aantal en de identiteit van de illegaal verblijvende onderdanen van derde landen waarvan de inspectie heeft vastgesteld dat zij prestaties hebben geleverd in het raam van de activiteiten die de bestemmeling van de kennisgeving laat uitvoeren;
```

### foreign-workers-act-1999 p-086ec861b24246a8bd8064a6 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
2&#1040; de identiteit en het adres van de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in 1&#1040; heeft tewerkgesteld;
3&#1040; de plaats waar de illegaal verblijvende onderdanen van derde landen de prestaties bedoeld in 1&#1040; hebben geleverd;
4&#1040; de identiteit en het adres van de bestemmeling van de kennisgeving.
Een afschrift van deze kennisgeving wordt door de sociaal inspecteurs overgezonden aan de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in het derde lid, 1&#1040;, heeft tewerkgesteld.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 102, 015; Inwerkingtreding : 01-07-2023>
Art. 12/3_VLAAMS_GEWEST. [1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als ze [3 ...]3 :
1� een buitenlandse onderdaan Belgi� hebben laten binnenkomen om er te worden tewerkgesteld, of daaraan hebben bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van een buitenlandse onderdaan voor wie de werkgever na zijn aankomst in Belgi� een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2� een buitenlandse onderdaan hebben beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
3� van een buitenlandse onderdaan een vergoeding in welke vorm ook hebben [3 gevraagd]3 of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
4� [5 zijn opgetreden tussen de volgende personen en autoriteiten en er daden zijn gesteld die die personen of autoriteiten op een dwaalspoor kunnen brengen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of met de controle en het toezicht op deze wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de autoriteiten, vermeld in punt b)]5.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 30, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 10, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94; excerpt; retrieve the complete passage with source.passages)

```text
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden de volgende personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen :
1� de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2� de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorie�n van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van 
[... 227 more characters]
```

### brussels-economic-migration-ordinance-2024-02-01 p-2ace2274acc44f3daf7c0749 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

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
Dossiernummer : 2024020118
Naar boven
Naar boven
```

### brussels-economic-migration-ordinance-2024-02-01 p-8dbbff299ac8aa1749e39a2f (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Titel
2024001045
1 FEBRUARI 2024. - Ordonnantie betreffende economische migratie
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 19 maart 2024
Nummer: 2024001045
bladzijde: 33062
Dossiernummer: 2024-02-01/18
Inwerkingtreding : 1 oktober 2024
Deze tekst heeft de volgende teksten gewijzigd:
1965021902 1999012338
3 uitvoeringbesluiten
```

### brussels-economic-migration-ordinance-2024-02-01 p-f03985e48191578d589edf29 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-economic-migration-ordinance-2024-02-01 p-052b45796312c0200f4fb307 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 18. § 1. De toepassing van de administratieve geldboeten zoals bedoeld in dit hoofdstuk is onderworpen aan de bepalingen van de ordonnantie van 9 juli 2015 houdende geharmoniseerde regels betreffende de administratieve geldboeten bepaald bij de wetgeving op het vlak van werkgelegenheid en economie.
§ 2. Al wie, na te zijn veroordeeld of bestraft wegens een inbreuk zoals bedoeld in de huidige ordonnantie, een nieuwe inbreuk pleegt zoals bedoeld in artikel 19 of artikel 20, kan worden bestraft met een strafrechtelijke geldboete die wordt gebracht op het dubbel van het door deze bepalingen vastgestelde maximum.
Onderafdeling 1. - Strafbepalingen en administratieve geldboeten
```

### brussels-economic-migration-ordinance-2024-02-01 p-5317d64a8fb9fea77c151b40 (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 19. § 1. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of slechts één van die straffen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de werkgever, zijn aangestelde of zijn lasthebber die arbeid doet of laat verrichten door een onderdaan van een derde land die niet is toegelaten of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in België.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 2. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met deze ordonnantie en haar uitvoeringsmaatregelen, op het ogenblik van de tewerkstelling van een onderdaan van een derde land:
1° niet vooraf nagegaan heeft of deze over een geldige verblijfsvergunning of een andere machtiging tot verblijf beschikt;
2° niet ten minste voor de duur van de tewerkstelling, een afschrift of de gegevens van zijn verblijfsvergunning of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten.
In het geval dat de verblijfsvergunning of de andere machtiging tot verblijf die door de onderdaan van een derde land wordt voorgelegd een vervalsing is, is de in het eerste lid bedoelde sanctie van toepassing wanneer het bewezen is dat de werkgever op de hoogte was dat dit document een vervalsing was.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 3. Wordt bestraft hetzij met een strafrechtelijke geldboete van 100 tot 1.000 euro, hetzij met een administratieve geldboete van 50 tot 500 euro, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met deze ordonnantie en haar uitvoeringsmaatregelen:
1° een onderdaan van een derde land arbeid heeft doen of laten verrichten zonder een toelating tot arbeid te hebben verkregen van de bevoegde overheid en/of die niet over een toelating tot arbeid beschikt;
2° een onderdaan van een derde land arbeid heeft doen of laten verrichten zonder de grenzen van de toelating tot arbeid beschikt te respecteren;
3° een onderdaan van een derde land arbeid heeft doen of laten verrichten voor een duur welke de duur van de toelating tot arbeid overschrijdt;
4° een onderdaan van een derde land arbeid heeft doen of laten verrichten na de intrekking van de toelating tot arbeid;
5° de toelating tot arbeid niet heeft teruggegeven aan de onderdaan van een derde land of hem die heeft bezorgd tegen betaling van een bedrag of vergoeding in welke vorm ook.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 4. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, eenieder die, in strijd met deze ordonnantie en haar uitvoeringsmaatregelen:
1° een onderdaan van een derde land België heeft laten binnenkomen om er te worden tewerkgesteld of daartoe heeft bijgedragen, tenzij de buitenlandse werknemer in het bezit is van een geldige toelating tot arbeid en met uitzondering van de buitenlandse werknemer voor wie de werkgever na diens aankomst in België een toelating tot arbeid kan verkrijgen om er te worden tewerkgesteld;
2° een onderdaan van een derde land heeft beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen met het oog op diens tewerkstelling in België;
3° van een onderdaan van een derde land een vergoeding in welke vorm ook heeft geëist of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen met het oog op diens tewerkstelling in België;
4° als tussenpersoon is opgetreden tussen een onderdaan van een derde land en een werkgever of de autoriteiten die zijn belast met de toepassing van de bepalingen van deze ordonnantie en haar uitvoeringsmaatregelen, of nog tussen een werkgever en diezelfde autoriteiten, waarbij daden zijn gesteld die hetzij die onderdaan van een derde land, hetzij de werkgever, hetzij de genoemde autoriteiten op een dwaalspoor kunnen brengen.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### brussels-economic-migration-ordinance-2024-02-01 p-1e3964dbe15bf23e9d9e4fda (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 20. Wordt bestraft hetzij met een gevangenisstraf van acht dagen tot drie maanden en een strafrechtelijke geldboete van 26 tot 1.000 euro of een van die straffen alleen, hetzij met een administratieve geldboete van 50 tot 500 euro:
1° de onderdaan van een derde land die onderworpen aan de verplichtingen vermeld in artikel 9 van onderhavige ordonnantie, een zelfstandige activiteit uitoefent zonder in het bezit te zijn van een toelating om een zelfstandige activiteit uit te oefenen;
2° de onderdaan van een derde land die een zelfstandige activiteit uitoefent niettegenstaande de staking van de bedrijvigheid werd gelast of de sluiting van de geëxploiteerde zaak werd bevolen;
3° de onderdaan van een derde land die door het aanwenden van listige kunstgrepen een toelating om een zelfstandige activiteit uit te oefenen verkrijgt;
4° hij die wetens en willens onjuiste inlichtingen verstrekt of onjuiste documenten heeft bezorgd aan de ambtenaren en agenten belast met het toezicht;
5° hij die een toelating om een zelfstandige beroepsactiviteit uit te oefenen heeft nagemaakt voor zichzelf of voor een ander.
Onderafdeling 2. - Bijzondere bepalingen inzake strafrechtelijke sancties
```

### brussels-economic-migration-ordinance-2024-02-01 p-5bee71fd5e985712799b7709 (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
- de gegevens met betrekking tot de rol van de werknemer in het kader van de beroepsactiviteit die het voorwerp uitmaakt van de aanvraag of de toelating;
- de gegevens met betrekking tot de eerdere beroepservaring van de aanvrager, zijn huidige beroepscompetenties en, in voorkomend geval, over het feit of alle wettelijke voorwaarden vervuld zijn voor toegang tot de overwogen beroepsactiviteit.
Naast de specifieke wettelijke bepalingen die de gewestelijke overheden verplichten om persoonsgegevens mee te delen die ze hebben verzameld in het kader van de uitoefening van hun bevoegdheden op het vlak van economische migratie, delen de op grond van het eerste lid door de regering aangewezen diensten aan de federale overheidsdienst bevoegd voor de toegang tot het grondgebied en het verblijf de persoonsgegevens mee op grond waarvan de federale overheid beslist over de toekenning van een verblijfsmachtiging met het oog op arbeid als werknemer of als zelfstandige, of over de verlenging of de beëindiging van deze machtiging.
```

### brussels-economic-migration-ordinance-2024-02-01 p-390b88818b3f88bfef79d7f3 (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 25. § 1. De wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers wordt opgeheven wat betreft de bepalingen die tot de bevoegdheid van het Brussels Hoofdstedelijk Gewest behoren.
§ 2. De wet van 19 februari 1965 betreffende de uitoefening van de zelfstandige beroepsactiviteiten der vreemdelingen wordt opgeheven wat betreft de bepalingen die tot de bevoegdheid van het Brussels Hoofdstedelijk Gewest behoren.
```

### brussels-economic-migration-ordinance-2024-02-01 p-16dc0532f701a4d158b81d0f (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 26. De verlenging van rechtswege van de geldigheid van de toelating om een zelfstandige activiteit uit te oefenen, bedoeld in artikel 11, § 1, lid 3, en de opschortende werking van het beroep zoals bedoeld in artikel 16, zijn enkel van toepassing op de aanvragen tot verlenging en hernieuwing van de toelating om een zelfstandige activiteit uit te oefenen en op de beroepen die worden ingediend na de inwerkingtreding van deze ordonnantie.
```

### brussels-economic-migration-ordinance-2024-02-01 p-d2e3666f546562ef36d0e8eb (cited by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Art. 27. Deze ordonnantie treedt in werking op de door de Brusselse Hoofdstedelijke Regering bepaalde datum.
```

### brussels-economic-migration-ordinance-2024-02-01 p-acc8a6cc265a2d68546a8ada (context by lk-f203e795-d969-4b8b-bfec-b35b75026c94)

```text
Parlementaire werkzaamheden
Documenten van het Parlement: Gewone zitting 2023-2024 A-802/1 Ontwerp van ordonnantie A-802/2 Verslag A-802/3 Amendementen na verslag Integraal verslag: Bespreking en aanneming: vergadering van vrijdag 26 januari 2024
```

