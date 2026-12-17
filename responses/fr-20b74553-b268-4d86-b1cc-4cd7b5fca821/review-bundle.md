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
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-1533ed81-cab7-43d6-82eb-049ba1443ba9

- inputSha256: `7c76acae8c04c0a1708c108ac5aa26a0723423a25c690f01e07452e70851655c`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-9da2fa795c9dced0061bb348 (context), dimona-royal-decree-2002/p-05e73db9aed7743d13a7601d (cited), dimona-royal-decree-2002/p-64104650f21c35c487e74712 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1533ed81-cab7-43d6-82eb-049ba1443ba9","kind":"obligation","title":"Additional Dimona data for occasional workers in horticulture, agriculture, funeral services, agency work and hotel and catering: daily start and end times","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"1� het tijdstip van het begin van de prestatie;"},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."},{"id":"e4","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"Een dagblok stemt overeen met prestaties van 6 uur en meer."},{"id":"e5","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."}],"actor":{"text":"Employers under the joint committees for horticulture, agriculture, funeral undertakings, agency work, and hotel and catering, for occasional workers.","evidenceIds":["e1"]},"action":{"text":"Must declare per day, with the art. 4 data, the start and end times of the work; in hotel and catering, either start and end times or only the start time for a day block.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The King may extend or restrict the article to specified sectors.","evidenceIds":["e5"]}],"quantities":[{"text":"A day block corresponds to work of 6 hours or more.","evidenceIds":["e4"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Not applicable to PC 124 construction on this text; recorded because it shows Dimona's hour-level declaration model and correction deadlines (arts. 9ter, 9quinquies).","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."]}
```

## lk-261193a7-00e0-47cc-a040-54a927cfaccc

- inputSha256: `d2bed541d1367c0e4423a71c4447046e1c2718e28ccbdc559d08986c01642531`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-086ec861b24246a8bd8064a6 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (cited), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (cited), flemish-foreign-workers-amendment-2024-12-20/p-dd93c4d1190dfdc98c4752b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-261193a7-00e0-47cc-a040-54a927cfaccc","kind":"obligation","title":"Flemish chain liability (art. 12/4, version in force from the 2023 amendment): contractor liable for direct subcontractor's illegal employment unless written statement and due diligence","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen"},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid"},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;"},{"id":"e5","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte."},{"id":"e6","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e7","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e8","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer"},{"id":"e10","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e11","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"1� de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in"},{"id":"e12","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e13","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e14","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-2c7a94324071413467302c5e","versionId":"1521433","versionStart":"2024-12-31","quote":"Dit besluit treedt in werking op 31 december 2024."}],"actor":{"text":"Contractor (outside a chain) or intermediate contractor (in a chain) whose direct subcontractor commits an offence of arts. 12/1, §1 or 12/2 or of art. 22, 1° of the decree of 15 October 2021; main and intermediate contractors and the principal for indirect subcontractors or their contractor when they knew.","evidenceIds":["e1","e9","e11"]},"action":{"text":"Is punished as if it committed the offence itself, unless it holds a written statement from its direct subcontractor that it does not and will not employ illegally staying third-country nationals and it exercised due diligence at appointment (having the subcontractor supply identification data and data on its foreign workers and self-employed, asking again for missing data and reporting a refusal immediately to the social inspectors).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Main and intermediate contractors are liable for an indirect subcontractor's offence, and the principal for its contractor's, only if they knew beforehand.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Even with statement and due diligence, it is punished if it knew beforehand that its direct subcontractor employed illegally staying third-country nationals; knowledge may be proven by any means.","evidenceIds":["e6"]}],"timing":[{"text":"The 2023 wording (art. 6 of the decree of 27 October 2023) enters into force on 1 January 2026: art. 2 of the decree of 26 April 2024 first said 1 January 2025, and the decree of 20 December 2024 replaced that by 2026 before it took effect. Justel's footnote still gives 1 January 2025.","evidenceIds":["e8","e12","e13","e14"]}],"quantities":[{"text":"6 months to 3 years and/or EUR 600 to 6,000, multiplied per foreign national concerned, capped at 100 times the maximum.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/4 (current version shown before the 'toekomstig recht' version).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The archived Justel HTML contains legacy-encoded characters rendered as U+FFFD (and some numeric entities) by the extractor; quotes keep them exactly. Check the original with its declared encoding. The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. Justel prints a later 'TOEKOMSTIG RECHT' version adding the principal from 1 January 2026 (separate proposition). Which version applied on a given date depends on the conflicting start dates (open question Q-f3643870-6cd7-4451-992a-17dfcad015cf). Flie must never decide liability; it can only keep the statement and evidence the company records.","Second-reader check 2026-12-08: no claim changed. This is not the wording to apply today. In the later version in the same copy (passage p-17de30dafa592b7fe1c5fd10, not quoted here) footnote (4) dates the addition of the principal and the risk-sector limit from 1 January 2026. So the wording recorded here applied on its own during 2025 at most (if Justel's 1 January 2025 is right) or never (if art. 6 started on 1 January 2026, as art. 2 of the archived government decree of 26 April 2024 says). docs/open-questions-details.md records the question as closed on 6 December 2026 with 1 January 2026; the Gazette text of 4 June 2024 is still not archived. \"As if it committed the offence itself\" in the action is a paraphrase: the article sets its own penalty.","Update 8 December 2026: the Belgian Official Gazette of 4 June 2024 is now archived (excerpt `flemish-foreign-workers-amendment-2024-04-26-gazette`, PDF pages 33 to 36). As first published, art. 2 of the government decision of 26 April 2024 puts arts. 6 and 8, 2° of the decree of 27 October 2023 into force on 1 January 2025 (Dutch and French text), which matches Justel. The Vlaamse Codex shows art. 2 in a version starting 1 January 2026 that says 1 January 2026; no archived act explains that change. Open question Q-f3643870-6cd7-4451-992a-17dfcad015cf is reopened as a conflict between sources: the company's administrator sets the date it applies after consulting its own advisor; the default is the published text's 1 January 2025 (decision D-047877e9-2593-41f5-8123-bc55b8264a28). With the published date, the 2023 wording recorded here applied on its own during 2025.","Update 8 December 2026, later the same day: the conflict is settled. The Flemish government decree of 20 December 2024 (Gazette 10 January 2025, `flemish-foreign-workers-amendment-2024-12-20`, Codex Vlaanderen), art. 1, replaces \"2025\" by \"2026\" in art. 2 of the decree of 26 April 2024, in force 31 December 2024 (art. 2), because the reporting application would not be ready on 1 January 2025. The 1 January 2025 in the Gazette of 4 June 2024 is the original wording that never took effect; Justel's 1 January 2025 is out of date. The date is 1 January 2026 and Q-f3643870-6cd7-4451-992a-17dfcad015cf is closed again. From 1 January 2026 the later version naming the principal applies, so this 2023 wording never applied on its own.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing."]}
```

## lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701

- inputSha256: `b6460d05841ba632a074df75e8cff035a6b592e4a1f9445977e5439b835819fd`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-36cadf589131f2f9fab1d2ae (context), dimona-royal-decree-2002/p-416033577be867e70ff52c00 (cited), dimona-royal-decree-2002/p-df488782640fee1bf1dbb84f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701","kind":"reference","title":"RSZ evaluation reports on Dimona for occasional workers due by 15 October 2007 and 1 March 2009","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-416033577be867e70ff52c00","quote":"Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers."},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-416033577be867e70ff52c00","quote":"Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid"}],"actor":{"text":"RSZ/ONSS.","evidenceIds":["e1"]},"action":{"text":"Had to deliver evaluation reports on Dimona for occasional workers (traceability of corrections and cancellations, feedback per employer, inspection of late corrections) to the ministers and the National Labour Council.","evidenceIds":["e1","e2"]},"timing":[{"text":"By 15 October 2007, and by 1 March 2009 for hotel and catering occasional workers.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Historical; deadlines have passed. No obligation for employers.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."]}
```

## lk-5ecbc2c1-e122-4669-ac15-610ec208a24b

- inputSha256: `f5d91e9ecfb8f9530d58100f73ad59ef9937666b32f25f887222a716c4bb9828`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (cited), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5ecbc2c1-e122-4669-ac15-610ec208a24b","kind":"deadline","title":"RSZ data from declarations of works kept at most three years after completion, proceedings or recovery (art. 30bis, § 7/1, future law)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"indiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16"}],"actor":{"text":"RSZ, as controller of the data processed under § 7.","evidenceIds":["e1"]},"action":{"text":"Processes identification data of principals, contractors and subcontractors, the nature of the works and the place where they are carried out, for the purposes of art. 30bis.","evidenceIds":["e1"]},"timing":[{"text":"Data are kept at most three years after completion of the works, after the end of court proceedings for non-compliance, or after recovery of sums due under § 8.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Future-law paragraph; project notes attribute it to art. 203 of the Act of 15 May 2024, in force on a date the King sets and at the latest 1 January 2027. The footnote naming the amending act is outside the cited passage.","This governs RSZ's retention, not Flie's; Flie's retention of its own declaration records is a separate decision."]}
```

## lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a

- inputSha256: `f8900ff3fb655b65f8d809e27aeb0a7c9e882bd8c63febb6bf690175eae89300`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-13348c4dcb72b2d88eddd8dc (context), programme-act-2006-limosa/p-cc5b7f2bbc1587a0ff64fce2 (cited), programme-act-2006-limosa/p-156fcbfeca561e666804f27b (cited), programme-act-2006-limosa/p-695ddfc6d721a155eae0ea4c (context), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (cited), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a","kind":"obligation","title":"Programme Act (I) 2006 art. 139, second paragraph (historical, until 30 June 2013): posted trainee or the trainee's institution declared to RSZ before the traineeship started; repealed from 1 July 2013 by the Act of 11 November 2013","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"Voorafgaandelijk aan aanvang van zijn stage op het Belgische"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"grondgebied, moet de gedetacheerde stagiair of de instelling waar hij"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"Zekerheid een elektronische melding doen, opgemaakt overeenkomstig"},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-156fcbfeca561e666804f27b","quote":"artikel 140, volgens de modaliteiten bepaald door de Koning."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>"}],"actor":{"text":"The posted trainee (gedetacheerde stagiair) or the institution where the trainee follows studies or vocational training.","evidenceIds":["e2","e3"]},"action":{"text":"Must make an electronic declaration to RSZ, drawn up in accordance with art. 140, under arrangements set by the King.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"Before the start of the traineeship on Belgian territory.","evidenceIds":["e1"]},{"text":"Repealed from 1 July 2013 (Act of 11 November 2013, art. 4).","evidenceIds":["e6"]}],"limitations":["Historical: no current obligation; Flie must not build on it. Original Gazette text of 28 December 2006 (registry status SUPERSEDED); the repeal is shown in the Justel consolidation programme-act-2006-12-27 (text to 4 June 2024).","Of limited relevance to Flie's construction employers; recorded for completeness of the assigned passages. Definitions of trainee and posted trainee are in art. 137, 4° and 5° (not cited here).","Research proposition only, not legal advice and not an executable rule; review is pending.","Second-reader check 2026-12-08: the limitation only said to verify the current wording, but the archive answers it. In the archived Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) the second paragraph of art. 139 and art. 137, 4° and 5° are deleted by the Act of 11 November 2013 with effect from 1 July 2013: the trainee declaration no longer exists. This proposition is history only.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Repealed text, kept as history. Posted trainees have no Limosa declaration duty under the consolidated art. 139 since 1 July 2013; the current employee rule is lk-a322e43e-741e-4047-87ae-9f13d4d84f86."]}
```

## lk-7b342a47-cede-4eee-9ed6-192d9a8ea936

- inputSha256: `80845479be9d32b3a2c5ae633facfda713235d65fd66fbad2f1c39550dfb106a`
- dependencyDigests: `{}`
- passages: chamber-55-3697-010/p-a62ff239e6c55974866a86b6 (context), chamber-55-3697-010/p-75436baed82338201ac0123a (cited), chamber-55-3697-010/p-13c703deb02a8b788fd7a325 (context), chamber-55-3697-010/p-639eca220ece6a8bcc570024 (context), chamber-55-3697-010/p-448779aab39c9265d543089e (cited), chamber-55-3697-010/p-2038e2e8972b70182d315992 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b342a47-cede-4eee-9ed6-192d9a8ea936","kind":"reference","title":"Committee report: member states the self-employed withholding obligation would only be operational at the end of 2025","actor":{"text":"Committee members Ms Vanrobaeys (Vooruit) and Ms Houtmeyers (N-VA), as recorded in the report.","evidenceIds":["e1","e3"]},"action":{"text":"Ms Vanrobaeys states, in a question, that the withholding obligation will only be operational at the end of 2025 because RSZ/ONSS still has to carry out IT developments; Ms Houtmeyers concludes the measure yields no net revenue in 2024 and 2025 and only some millions from 2026.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Operational date stated by a member as end of 2025, dependent on RSZ/ONSS IT developments.","evidenceIds":["e1","e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary committee report (Chamber DOC 55 3697/010, 14 December 2023, Social Affairs committee report on arts. 65-81 of the draft Programme Act) is preparatory work, not law. It records statements by the minister and committee members; the adopted Programme Act of 22 December 2023, its Belgian Official Gazette publication, implementing royal decrees and the current consolidated version must be checked before relying on any element.","These are statements and questions by committee members; the minister's recorded answers in the report do not confirm the date. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified. (corrected after the Fable review of 2026-12-08)","Do not use this proposition as a commencement date for any Flie rule.","Contradiction: the member's 'end of 2025' expectation is contradicted by RSVZ guidance, which gives 30 October 2026 as the application date (rsvz-withholding p-1240245f018e3618a0ddb72c). Correction 2026-12-08: RSVZ's press release of 28 September 2026 (rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba; same text on news.belgium.be, news-rsvz-withholding-2026-09-28 p-e4615daee3c18eaa21b435ab, p-f3dcae0ec64cfe4ef12933db) does not give 30 October: it says the withholding starts 'eind oktober' 2026, with warning letters from 1 October 2026. It too contradicts the 'end of 2025' expectation; neither is law.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law. (corrected after the Fable review of 2026-12-08)","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-7c1d5dff22339172a4742dfb, private commentary, not law) says the RSVZ withholding was originally planned for 1 January 2026 and postponed to 1 October 2026 (reminder letters) with first withholdings from 30 October 2026; this also departs from the member's 'end of 2025' expectation. No archived legal text records a 1 January 2026 or 1 October 2026 date, and the archived royal-decree-38-1967 notes give art. 15/1 an entry into force of 1 July 2024 (p-d1fd1bc5f33efbce48d7361d); whether any instrument defers application is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed); the archived texts can be read together without one, because the § 6 duty arises only once the public database lists the debtor (royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c, p-128cadafd96d426933a3f9ca). (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified. (corrected after the Fable review of 2026-12-08)","Note (Fable review 2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-010","passageId":"p-75436baed82338201ac0123a","quote":"— L’obligation de retenue ne sera opérationnelle que"},{"id":"e2","sourceId":"chamber-55-3697-010","passageId":"p-75436baed82338201ac0123a","quote":"fin 2025. L’ONSS doit encore effectuer les développe-"},{"id":"e3","sourceId":"chamber-55-3697-010","passageId":"p-448779aab39c9265d543089e","quote":"Mme Houtmeyers en conclut que pour 2024 et 2025,"},{"id":"e4","sourceId":"chamber-55-3697-010","passageId":"p-448779aab39c9265d543089e","quote":"mais ce n’est qu’à partir de 2026 qu’elle permettra"}]}
```

## lk-889141c4-031c-4b4e-a276-286d1299c1e1

- inputSha256: `8ce9410f26cf30b131fd16f2c83510b1e6261346146f7252890750c50c571597`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-8e32747f3e3f6c9302f61dd5 (cited), social-penal-code-2010/p-9e4b5916c26f7e22be69899c (cited), social-penal-code-2010/p-c992b7342dede5672a63780c (context), social-penal-code-2010/p-7e59cdb8e9dc781b0ef1c2bf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-889141c4-031c-4b4e-a276-286d1299c1e1","kind":"obligation","title":"Social Penal Code, articles 19 and 20: legitimation card and proportionate use of inspection powers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"antidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"legitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen.]1"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-8e32747f3e3f6c9302f61dd5","quote":"Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-8e32747f3e3f6c9302f61dd5","quote":"zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Carry their legitimation card and must always show it, and ensure that the means they use are appropriate and necessary for supervising compliance.","evidenceIds":["e1","e2","e5","e6"]},"exceptions":[{"text":"When testing compliance with anti-discrimination legislation under article 42/1, the card need not be shown and the inspectors need not disclose their capacity.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-8e32747f3e3f6c9302f61dd5, p-9e4b5916c26f7e22be69899c).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: background for any inspection-support material; no product behaviour follows directly.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-89fd86ba-7db0-45dc-901f-e6a6d189e857

- inputSha256: `3a7a7c328c602ea2d9b247b5e3b19161752ecffc6e0bf6bf93a41a2c86938c45`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-424d09a327f43f5b968f6e03 (context), social-security-act-1969/p-847566d99cea4f6023123711 (cited), social-security-act-1969/p-c50b6145b1048f05bb01948d (cited), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-89fd86ba-7db0-45dc-901f-e6a6d189e857","kind":"financial","title":"Employer mandataries that breach their obligations owe RSZ a fixed fee (art. 30)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-847566d99cea4f6023123711","quote":"zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-c50b6145b1048f05bb01948d","quote":"(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>"}],"actor":{"text":"Mandataries of employers (for example payroll service providers acting for the employer).","evidenceIds":["e1"]},"action":{"text":"Owe RSZ a fixed fee, set by royal decree, when they fail to meet the obligations of their mandate or the implementing decrees.","evidenceIds":["e1"]},"timing":[{"text":"A future-law version amends the cross-reference to art. 28, with entry into force recorded as 1 January 2027 (Act of 30 May 2026, art. 118).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Social secretariats (arts. 27 and 27bis) and their recognition were not analysed; Flie is not a mandatary."]}
```

## lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71

- inputSha256: `55ca85811a655dba54ceea1f43dfa9daae780869edce16a75cb5f463e23d9048`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-c971b4213ad9a2f2b36bcfda (context), social-penal-code-2010/p-6ee93de0fd9f67172d9ab109 (cited), social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (cited), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (cited), social-penal-code-2010/p-505b2baa3a161f6dea333327 (cited), social-penal-code-2010/p-ede9cd6a4fbd3862c7893911 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","kind":"prohibition","title":"Social Penal Code, article 24: when social inspectors may enter inhabited rooms","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van brand of overstroming;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"Tegen deze beslissing is geen beroep mogelijk."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"bewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van oproep vanuit die plaats;"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May enter inhabited rooms only in the five listed cases: to establish an infringement in the act, at the written prior request or with the written prior consent of the person who actually occupies the room, in case of a call from that place, in case of fire or flood, or with a search authorisation issued by the investigating judge.","evidenceIds":["e1","e2","e3","e4","e13","e5","e6"]},"conditions":[{"text":"During a visit of inhabited rooms the inspectors have the powers of sections 1 to 3 of the chapter, except the search for information carriers of article 28 and the powers of articles 30, 31, 32, 33 and 34, second paragraph; under § 5 (added by the Act of 15 May 2024, in force 1 July 2024) they may call on the police to carry out a search authorisation.","evidenceIds":["e10","e11","e12","e14"]}],"timing":[{"text":"The investigating judge decides within at most 48 hours of receiving the request, without appeal; a visit between 21:00 and 05:00 requires a specially reasoned request.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-3aa6f72235f2b6fa595c84bb, p-505b2baa3a161f6dea333327, p-6ee93de0fd9f67172d9ab109). Context passages outside the package: p-fea356e9abe17aa11a6d6035.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The exceptions in § 4 are only partly quoted. Flie relevance: background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6

- inputSha256: `9a478a4024d23a1e9a70cff0d9f1ad101dae0d5984cb331b0c8d192d184750d6`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-3f73265bba38a975990ac238 (context), programme-act-2006-12-27/p-39379c05d5e325b280478863 (cited), programme-act-2006-12-27/p-62418202d38e9469b65bb537 (context), programme-act-2006-12-27/p-e64b9a7ea280b2fc2c05d056 (context), programme-act-2006-12-27/p-6fdc9ccd29811a01a3e27779 (cited), programme-act-2006-12-27/p-e5b33c7758c2bc53eba3362a (cited), programme-act-2006-12-27/p-03792bb698542c5cca248282 (cited), programme-act-2006-12-27/p-483b8286f2733f901325bea1 (context), programme-act-2006-12-27/p-dbbbe3624ac733f12718dfd1 (context), programme-act-2006-12-27/p-dd8e00660d3be5c3fae0beae (cited), programme-act-2006-12-27/p-2447abbd8214799f21cc9463 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","kind":"financial","title":"Programme Act (I) 2006 arts. 113 and 118-120 (Asbestos Fund): monthly flat-rate allowance for asbestos diseases with exposure in Belgium, EUR 10,000 capital for mesothelioma, survivors' capital and funeral costs; appeal within three months (from 1 April 2007)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-39379c05d5e325b280478863","quote":"Het Asbestfonds heeft tot doel, onder de in dit hoofdstuk bepaalde voorwaarden, een vergoeding toe te kennen als schadeloosstelling voor de schade voortvloeiend uit een blootstelling aan asbest."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"mesothelioom;"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"asbestose;"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"larynxkanker veroorzaakt door asbest;"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"longkanker veroorzaakt door asbest;"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"eierstokkanker veroorzaakt door asbest."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e5b33c7758c2bc53eba3362a","quote":"De aanvragers moeten het bewijs leveren van de blootstelling in Belgi"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-e5b33c7758c2bc53eba3362a","quote":"Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"De tegemoetkoming is een maandelijkse forfaitaire rente die verschuldigd is vanaf de eerste dag van de maand waarin het bestaan van de erkende ziekte werd geobjectiveerd."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"De schadeloosstelling kan evenwel niet eerder van start gaan dan de eerste dag van de vierde maand die voorafgaat aan de maand waarin de aanvraag werd ingediend."},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"wordt de maand volgend op de positieve beslissing een kapitaal van 10 000 euro gestort."},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"keert het Asbestfonds een vergoeding voor begrafeniskosten uit die overeenkomt met de werkelijke kosten, met een maximum van 1 000,00 euro"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"beschikken de rechthebbenden over een termijn van zes maanden te rekenen van het overlijden van het slachtoffer om een aanvraag in te dienen"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-dd8e00660d3be5c3fae0beae","quote":"Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend."},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"omgekeerd evenredig met de geleden schade verminderd."}],"actor":{"text":"Fedris, through the Asbestos Fund (Asbestfonds) set up within it, deciding on claims by persons suffering from an asbestos-related disease and their dependants.","evidenceIds":["e1","e2","e9"]},"action":{"text":"Grants compensation for damage from asbestos exposure: a monthly flat-rate allowance (rente) from the first day of the month in which the recognised disease was objectified, a one-off capital of EUR 10,000 in the month after a positive decision for mesothelioma, a capital for dependent survivors and a refund of funeral costs.","evidenceIds":["e1","e10","e12","e13"]},"conditions":[{"text":"The person suffers from mesothelioma, asbestosis, another disease designated by royal decree, or (since 1 June 2019 / 19 August 2022) asbestos-caused laryngeal, lung or ovarian cancer.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"The applicant proves exposure to the asbestos risk in Belgium; the claim is filed in writing or electronically.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"For the diseases other than mesothelioma the monthly allowance is reduced in inverse proportion to the damage suffered, under criteria set by royal decree.","evidenceIds":["e17"]}],"timing":[{"text":"The allowance cannot start earlier than the first day of the fourth month before the month in which the application was filed.","evidenceIds":["e11"]},{"text":"Survivors of a victim who filed no application have six months from the death to apply (deaths after 31 March 2007).","evidenceIds":["e14"]},{"text":"An appeal to the labour court must be filed within three months of notification of the decision, on pain of forfeiture.","evidenceIds":["e15"]},{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e16"]}],"quantities":[{"text":"EUR 10,000 capital for mesothelioma; funeral costs refunded up to EUR 1,000.00; allowance amounts are set by royal decree (not in this passage).","evidenceIds":["e12","e13"]}],"limitations":["Research package rq-fbf987722ea19012b386c1fe76c63551. Real articles: art. 113 (creation and purpose of the Asbestos Fund), art. 118 (diseases), art. 119 (application and proof of exposure), art. 120 (allowance, capital, survivors, funeral costs, indexation), art. 124 (appeal) and art. 133 (entry into force), all in Title IV, chapter VI.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. Amendments shown in the consolidated text include the Acts of 11 May 2007, 25 May 2017, 5 May 2019 (in force 1 June 2019), 28 February 2022 and 14 June 2022 (ovarian cancer, in force 19 August 2022) and the royal decree of 23 November 2017 (Fedris).","The monthly allowance amounts and the survivors' capital are fixed by royal decree, which is not archived; the benefits are indexed (art. 120 § 4). Not verified.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: this is a benefit paid by Fedris to victims, not an employer payment; relevant for construction companies only as context for asbestos exposure records and worker information. Employer contributions financing the Fund (art. 116) belong to another package.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c76a76de-f1ba-43c6-a357-aa779370d306

- inputSha256: `cfe9045c3e1511e1a077a71b41e35441f439fc847e60f95f7b4d51011b3e28d6`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-483b8286f2733f901325bea1 (context), programme-act-2006-12-27/p-67449a80ee99bd5ed5fc619f (cited), programme-act-2006-12-27/p-f75d55c62e8e2b079e2777b1 (cited), programme-act-2006-12-27/p-dbbbe3624ac733f12718dfd1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","kind":"financial","title":"Programme Act (I) 2006 arts. 121-122: Asbestos Fund compensation fully cumulable for mesothelioma, flat-rate reduction for other asbestos diseases when other compensation is received, and not counted as income for means-tested benefits","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"De tegemoetkoming van het Asbestfonds ten gunste van de slachtoffers van mestohelioom is volledig cumuleerbaar met elke andere uitkering die krachtens een Belgische of buitenlandse wetgeving wordt toegekend."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"maakt het voorwerp van een forfaitaire vermindering uitgedrukt in percentage van de tussenkomst van het Asbestfonds uit wanneer de slachtoffer van deze ziekte geniet van een schadeloosstelling"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"hetzij een schadevergoeding gestort in het kader van een gerechtelijke procedure of een dading door de onderneming verantwoordelijk voor de schade."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"De Koning bepaalt de berekeningswijze van de in het tweede lid bedoelde forfaitaire vermindering."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-f75d55c62e8e2b079e2777b1","quote":"De tegemoetkoming van het Asbestfonds wordt niet in aanmerking genomen voor de bepaling van de inkomsten waarmee rekening wordt gehouden voor de toekenning van sociale prestaties afhankelijk van het inkomen"}],"actor":{"text":"Fedris (Asbestos Fund) when calculating compensation, and institutions granting means-tested social benefits.","evidenceIds":["e1","e5"]},"action":{"text":"Pays mesothelioma compensation in full alongside any other Belgian or foreign benefit; for the other asbestos diseases applies a flat-rate percentage reduction when the victim also receives compensation for the same condition; the Fund's payment is disregarded as income for means-tested benefits.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The reduction applies where, for the same condition, the victim receives occupational-disease or work-accident compensation, sickness or invalidity benefits (Belgian or similar foreign schemes), public-sector absence pay, or damages paid in court proceedings or a settlement by the undertaking responsible for the damage.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"The percentage of the flat-rate reduction is set by royal decree.","evidenceIds":["e4"]}],"limitations":["Research package rq-fbf987722ea19012b386c1fe76c63551. Real articles: art. 121 (cumulation) and art. 122 (income disregard). Art. 121 was amended by the Acts of 5 May 2019 and 14 June 2022 to extend the reduction to the laryngeal, lung and ovarian cancers added to art. 118. The Dutch text spells 'mestohelioom'; the quote keeps the typo.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.","The royal decree setting the reduction percentage is not archived; not verified.","For Flie: background only. A settlement paid by the responsible undertaking reduces the Fund's allowance; no employer duty is created here.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f

- inputSha256: `b95dc64e8ef47b5f3a2b45b42b7a83b8d5c189f2628e784e852590ac32c41fc5`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-23ee406f7dfdf156c4475a1a (context), dimona-royal-decree-2002/p-3279475c267de8638d7e6b0b (cited), dimona-royal-decree-2002/p-36cadf589131f2f9fab1d2ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f","kind":"deadline","title":"Longer working day than declared: adapt Dimona hours within eight hours after the announced end time","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-3279475c267de8638d7e6b0b","quote":"moet de werkgever de gegevens aanpassen betreffende de arbeidstijd"},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-3279475c267de8638d7e6b0b","quote":"uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt."},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-3279475c267de8638d7e6b0b","quote":"Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag."}],"actor":{"text":"Employer whose worker (under an hour-based Dimona) works longer than announced at the start of the day.","evidenceIds":["e1"]},"action":{"text":"Must adapt the working-time data in the Dimona.","evidenceIds":["e1"]},"timing":[{"text":"At the latest within eight hours after the end time in the initial declaration; if that end time is between 20:00 and 24:00, until 08:00 the next calendar day.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"8 hours; 20:00-24:00 window; 08:00 next day.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Same scope limits as art. 9ter (hour-based declarations).","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."]}
```

## lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5

- inputSha256: `78ca37e6694ea2e27e1a773cc329ed56f65bf2f1cc813930a28ba112091b95d8`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a77c8e3271f616da56914c55 (context), social-penal-code-2010/p-87bd590fedb882b5dcb8ad75 (cited), social-penal-code-2010/p-14e19e4fa305f7ce6439158d (cited), social-penal-code-2010/p-15673ff26b9dec068acb87b7 (cited), social-penal-code-2010/p-1d011a9824134d693136fb56 (cited), social-penal-code-2010/p-66cb644169763ff6b3575d7a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5","kind":"reference","title":"Social Penal Code, article 39: inspectors' images in inhabited rooms and their evidential value","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-87bd590fedb882b5dcb8ad75","quote":"§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-15673ff26b9dec068acb87b7","quote":"Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-15673ff26b9dec068acb87b7","quote":"van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May make findings by means of images; in inhabited rooms only with an authorisation of the investigating judge, regardless of the technical means or carrier.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Findings made with such images count as evidence until proven otherwise if the listed conditions are met, including recording the day, date, time and exact place, and attaching the images to the official report.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"The judge's authorisation is not required in the case described in the article, linked to an infringement during work after which a workplace accident occurred or could occur (wording only partly quoted).","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-14e19e4fa305f7ce6439158d, p-1d011a9824134d693136fb56). Context passages outside the package: p-15673ff26b9dec068acb87b7, p-87bd590fedb882b5dcb8ad75.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The mechanical label of passage p-1d011a98 says article 24 § 3; the text belongs to article 39 § 3. Flie relevance: background; Flie's own work-order photos are not inspector images.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b

- inputSha256: `9aba73bf5c3b34a2bb9b0bb7b8b0944ddf8e031e42f312ae7b4c767923cd5ca3`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-b9c7ba80daa455162db6f616 (context), social-penal-code-2010/p-35cc91203df1c3730eb7aa5e (cited), social-penal-code-2010/p-b712e8e9e4a96f5b9cedcbad (context), social-penal-code-2010/p-833bfbf2ee87a691ff9d4faf (context), social-penal-code-2010/p-fb94f78a464022bd32754c20 (cited), social-penal-code-2010/p-f467f07497c2f726acfccbc4 (context), social-penal-code-2010/p-4353836d43fedffa3eba085d (cited), social-penal-code-2010/p-f09fd321a6eb0d18622cb78b (cited), social-penal-code-2010/p-ca5c3a6c23dd9864bf223f67 (context), social-penal-code-2010/p-625f20fd330ce7c43e7d963f (context), social-penal-code-2010/p-713da5a7a92f16fee0278c0a (cited), social-penal-code-2010/p-9a97a2a57c6689745849a4f9 (context), social-penal-code-2010/p-c5b65155fefc4b90e60de39b (cited), social-penal-code-2010/p-fba491291268853f372377d1 (cited), social-penal-code-2010/p-2d7870e25fbe4b2dd60df952 (cited), social-penal-code-2010/p-a2ba7eb2253918492b933d0c (cited), social-penal-code-2010/p-cdd63c81e2a442560113aab4 (cited), social-penal-code-2010/p-11a2dc6dbc9b1fd65e6ddeee (cited), social-penal-code-2010/p-28a869820e5092b1495bd5f1 (cited), social-penal-code-2010/p-699213a143fc8b48af97ad9a (cited), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","kind":"exception","title":"Social Penal Code, articles 100/14 to 100/17: restriction of GDPR data-subject rights during inspection controls","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-35cc91203df1c3730eb7aa5e","quote":"ingeroepen, kan het recht op informatie worden uitgesteld, beperkt of uitgesloten voor wat betreft verwerkingen"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-fb94f78a464022bd32754c20","quote":"zekerheid te waarborgen, kan het recht op inzage van de hem betreffende persoonsgegevens geheel of"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-f09fd321a6eb0d18622cb78b","quote":"zekerheid te waarborgen, kan het recht op rectificatie worden uitgesteld, beperkt of uitgesloten voor wat betreft"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-713da5a7a92f16fee0278c0a","quote":"zekerheid te waarborgen, kan het recht op beperking van de verwerking worden uitgesteld, beperkt of"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"dan één jaar vanaf de ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op gegevens die los staan van het voorwerp van"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"vanaf de ontvangst van het verzoek dat is ingediend met toepassing van artikel 15."},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"16 van de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één"},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"in kennis van deze verlenging en van de redenen voor het uitstel."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"persoonsgegevens alsook van de redenen voor deze weigering of beperking. Die informatie over de weigering of"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"wanneer de verstrekking daarvan één van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen."},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene"},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in"},{"id":"e21","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 63, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke de artikelen 13"},{"id":"e23","sourceId":"social-penal-code-2010","passageId":"p-fb94f78a464022bd32754c20","quote":"gedeeltelijk worden uitgesteld en beperkt voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij"}],"actor":{"text":"The inspection services acting as controller of personal data processed for controls, and data subjects under control or investigation.","evidenceIds":["e1","e5"]},"action":{"text":"The rights to information, rectification and restriction of processing under the GDPR may be postponed, limited or excluded, and the right of access wholly or partly postponed and limited, for processing of which the social inspection services or the other services listed in the articles are controller, to safeguard the general-interest objectives of social security.","evidenceIds":["e1","e2","e23","e3","e4"]},"conditions":[{"text":"The derogations apply while the data subject is under control or investigation and only insofar as exercising the right would harm the control; they do not cover data unrelated to its subject.","evidenceIds":["e5","e6","e8"]},{"text":"The data protection officer informs the data subject in writing, without delay and in any case within one month of receipt of the request, of any refusal or limitation and of the reasons. That term can be extended by two months where needed, and the information may be omitted where giving it would undermine one of the objectives named in § 1.","evidenceIds":["e9","e10","e11","e17","e18"]},{"text":"The exception is lifted immediately after the control or investigation is closed. Where a file is passed to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended (quoted for article 100/15); where it is passed to the administration or institution that decides on the findings, only after that decision (read, not quoted).","evidenceIds":["e12","e19","e20"]}],"timing":[{"text":"The one-year limit concerns the preparatory work: its duration, during which the right is not applied, may not exceed one year from receipt of the request (articles 100/14 to 100/17). The limit is stated for the preparatory work, not for the control or investigation as such. The controller informs the data subject of an extension of the reply term and of the reasons.","evidenceIds":["e7","e22","e13","e14","e15","e16"]},{"text":"Article 100/15 was inserted by the Act of 5 September 2018, in force 10 September 2018 (the parallel footnotes of articles 100/14, 100/16 and 100/17 were not quoted).","evidenceIds":["e21"]}],"limitations":["Research package rq-d0510305b69673578cec356754f1222b (p-11a2dc6dbc9b1fd65e6ddeee, p-28a869820e5092b1495bd5f1, p-2d7870e25fbe4b2dd60df952, p-35cc91203df1c3730eb7aa5e, p-699213a143fc8b48af97ad9a, p-713da5a7a92f16fee0278c0a, p-a2ba7eb2253918492b933d0c, p-c5b65155fefc4b90e60de39b, p-cdd63c81e2a442560113aab4, p-f09fd321a6eb0d18622cb78b, p-fb94f78a464022bd32754c20, p-fba491291268853f372377d1). Context passages outside the package: p-4353836d43fedffa3eba085d.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","These restrictions apply to the inspection services as controller, not to a company running Flie; they do not allow an employer to refuse a worker's access request. Flie relevance: background for the privacy register only. The exact article boundaries of each passage were not mapped.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dimona-royal-decree-2002 p-9da2fa795c9dced0061bb348 (context by lk-1533ed81-cab7-43d6-82eb-049ba1443ba9)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comit� voor het bouwbedrijf de volgende gegevens mee :
1� de nummers van de kaarten, bedoeld in artikel 137, � 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2� een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002 p-05e73db9aed7743d13a7601d (cited by lk-1533ed81-cab7-43d6-82eb-049ba1443ba9)

```text
Art. 5bis.[1 � 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
� 2. De werkgever die ressorteert onder het Paritair Comit� [3 voor het tuinbouwbedrijf, het paritair comit� voor de landbouw, het paritair comit� voor de begrafenisondernemingen]3 of onder het paritair comit� voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� het tijdstip van het begin van de prestatie;
2� het tijdstip van het einde van de prestatie.
� 3. [2 De werkgever die ressorteert onder het Paritair Comit� voor het hotelbedrijf of onder het paritair comit� voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comit� voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comit� voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comit� van de gebruiker vermelden.]2 ]1
[3 � 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002 p-64104650f21c35c487e74712 (context by lk-1533ed81-cab7-43d6-82eb-049ba1443ba9)

```text
Art. 6.[1 � 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid de volgende gegevens mee :
1� de datum van aanvang van tewerkstelling bij de gebruiker;
2� de datum van het einde van de tewerkstelling bij de gebruiker;
3� het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4� het nummer van het Paritair Comit� voor de uitzendarbeid;
5� in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6� per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comit� van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1� het tijdstip van het begin van de prestaties;
2� het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 � 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comit� voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in � 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### foreign-workers-act-1999 p-086ec861b24246a8bd8064a6 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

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

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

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

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc; excerpt; retrieve the complete passage with source.passages)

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
2� [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanste
[... 1653 characters after]
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc; excerpt; retrieve the complete passage with source.passages)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden.]4
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een ver
[... 172 more characters]
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-foreign-workers-amendment-2024-12-20 p-dd93c4d1190dfdc98c4752b3 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### dimona-royal-decree-2002 p-36cadf589131f2f9fab1d2ae (context by lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701, lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

### dimona-royal-decree-2002 p-416033577be867e70ff52c00 (cited by lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701)

```text
Art. 9septies.[1 � 1. Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers.
Dit evaluatierapport moet betrekking hebben op wat volgt :
- de traceerbaarheid van de corrigerende aangiften en de annuleringen;
- de feedback per werkgever, uitgevoerd door het bestuur van de sociale zekerheid, met name over de annuleringen van de DIMONA;
- een onderzoek door de inspectiediensten van de gevallen waarin de werkgevers hun corrigerende aangifte of de annulering te laat verrichten en de redenen die de werkgevers daarvoor geven.
In dat opzicht moeten duidelijke stromen worden ge�dentificeerd om de anomalie�n en de eventuele technieken voor afspraken tussen werkgevers en werknemers aan het licht te brengen.
� 2. Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over het stelsel van DIMONA dat vanaf 1 juli 2007 van kracht is voor de gelegenheidswerknemers in de sector van het hotelbedrijf.
Dit evaluatierapport moet betrekking hebben op de elementen vermeld in � 1, lid 2 en 3.]1
----------
(1)<KB 2007-04-30/42, art. 6, 008; Inwerkingtreding : 01-07-2007>
```

### dimona-royal-decree-2002 p-df488782640fee1bf1dbb84f (context by lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701)

```text
Art. 9octies.
<Opgeheven bij KB 2013-11-12/06, art. 7, 013; Inwerkingtreding : 01-10-2013>
```

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b; excerpt; retrieve the complete passage with source.passages)

```text
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comit� voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comit� voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 � 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in � 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in � 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van � 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
� 4. De opdrachtgever die voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in � 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in � 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de �� 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in Belgi� gevestigde werkgever is, die geen sociale schulden in Belgi� heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de
[... 556 more characters]
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (cited by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
� 5. [9 De]9 opdrachtgever die de in � 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[9 De]9 aannemer die de in � 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
� 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
� 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in � 1, 1�, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in � 1, 1�, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, � 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in � 1, 1�, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financi�n.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1�, van het Sociaal Strafwetboek]2, die er om vragen.
[16 � 7/1. De verwerking van gegevens, bedoeld in � 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be�indiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
� 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van � 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van � 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
� 9. [7 De Koning kan de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van � 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op ��n enkele onderaannemer. [14 De mogelijke beperking van toepassing van � 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in � 1, 1�, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge � 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
� 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in � 1 vermelde werken uitsluitend voor priv�-doeleinden laat uitvoeren.
� 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
```

### programme-act-2006-limosa p-13348c4dcb72b2d88eddd8dc (context by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
Art. 139. Voorafgaandelijk aan de tewerkstelling van een werkne­ Art. 139. Préalablement à l’occupation d’un travailleur salarié déta­
mer gedetacheerd op het Belgische grondgebied moet zijn werkgever of chésur le territoire belge, son employeur, ou un préposé ou mandataire
een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale de celui-ci doit effectuer une déclaration par voie électronique, auprès
Zekerheid een elektronische melding doen, opgemaakt overeenkomstig de l’Office national de sécurité sociale, établie conformément à l’article
```

### programme-act-2006-limosa p-cc5b7f2bbc1587a0ff64fce2 (cited by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
artikel 140, volgens de modaliteiten bepaald door de Koning. 140, selon les modalités déterminées par le Roi.
Voorafgaandelijk aan aanvang van zijn stage op het Belgische Préalablement au début de son stage sur le territoire belge, le
grondgebied, moet de gedetacheerde stagiair of de instelling waar hij stagiaire étranger détaché ou l’institution auprès de laquelle il suit ses
zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale études ou sa formation professionnelle doit effectuer, auprès de l’Office
Zekerheid een elektronische melding doen, opgemaakt overeenkomstig national de sécurité sociale une déclaration par voie électronique,
```

### programme-act-2006-limosa p-156fcbfeca561e666804f27b (cited by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
artikel 140, volgens de modaliteiten bepaald door de Koning. établie conformément à l’article 140, selon les modalités déterminées
par le Roi.
Wanneer de werkgever of een aangestelde of zijn lasthebber of de Lorsque l’employeur, son préposé ou mandataire ou le stagiaire
gedetacheerde stagiair of de instelling waar hij zijn studies of beroep­ détaché ou l’institution auprès de laquelle il suit ses études ou sa
sopleiding volgt, in de onmogelijkheid verkeren om deze melding via formation professionnelle sont dans l’incapacité de faire cette déclara­
elektronische weg te doen, mogen zij deze zenden per fax of per brief tion par voie électronique, ils peuvent l’adresser, par fax ou par
aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten courrier, à l’Office national de sécurité sociale, selon les modalités ﬁxées
bepaald door deze Rijksdienst. par cet Office.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt Dès que la déclaration visée aux alinéas précédents est effectuée, le
de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet déclarant reçoit un accusé de réception conformément à l’article 3 de la
van 24 februari 2003 betreffende de modernisering van het beheer van loi du 24 février 2003 concernant la modernisation de la gestion de la
de sociale zekerheid en betreffende de elektronische communicatie sécurité sociale et concernant la communication électronique entre des
tussen ondernemingen en de federale overheid. Indien de melding is entreprises et l’autorité fédérale. Lorsque la déclaration a été faite par
gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid fax ou par courrier l’Office national de sécurité sociale délivre un accusé
een ontvangstmelding af per fax of per brief overeenkomstig een model de réception par fax ou par courrier suivant un modèle qu’il établit.
dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding Le Roi détermine le délai dans lequel une déclaration préalable peut
kan worden geannuleerd. être annulée.
Indien de detachering langer duurt dan de initieel gemelde duur, Lorsque le détachement se prolonge au delà de la durée initialement
moet de aangever, voorafgaand aan het einde van de gemelde duur, een déclarée, le déclarant doit procéder à une nouvelle déclaration préala­
```

### programme-act-2006-limosa p-695ddfc6d721a155eae0ea4c (context by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
nieuwe melding doen. blement à la ﬁn de la durée déclarée.
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (cited by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
Art. 139.Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de werkgever of een aangestelde of zijn lasthebber [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (context by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### chamber-55-3697-010 p-a62ff239e6c55974866a86b6 (context by lk-7b342a47-cede-4eee-9ed6-192d9a8ea936)

```text
1) Outre l’aide financière, le ministre prévoit-il aussi de 1) Zal de minister de socialeverzekeringsfondsen
proposer des bonnes pratiques aux caisses d’assurances niet alleen financieel bijstaan, maar ook best practices
sociales afin qu’elles puissent remplir au mieux leur rôle? aanbieden over hoe ze deze rol kunnen uitoefenen met
het meeste kans op succes?
2) Il faut une cohérence avec les mesures prises par 2) Er is aansluiting nodig met de maatregelen op vlak
les entités fédérées en matière de prévention. Le ministre van preventie die de deelstaten nemen. Heeft de minister
s’est-il déjà concerté au niveau interfédéral avec les al interfederaal met de deelstaten overlegd? Zijn er fora
entités fédérées? Des accords ont-ils déjà été conclus waar daaromtrent afspraken worden gemaakt?
sur cette question?
Mme Anja Vanrobaeys (Vooruit) et son groupe sous- Mevrouw Anja Vanrobaeys (Vooruit) en haar fractie
crivent pleinement aux mesures inscrites dans la loi- staan volledig achter de maatregelen opgenomen in
programme. Ces initiatives permettront de lutter contre de programmawet. Deze initiatieven zullen de sociale
la fraude sociale et le dumping chez les travailleurs fraude en dumping bij zelfstandigen tegengaan. De cij-
indépendants. Les chiffres présentés par le ministre sont fers die voorgelegd zijn door de minister spreken voor
on ne peut plus clairs. Les infractions dans ce domaine, zich. Hierbij leiden wanpraktijken, soms georganiseerd
qui résultent parfois de carrousels internationaux, sapent door internationale carrousels, tot de ondermijning van
la sécurité sociale et entraînent une concurrence déloyale de sociale zekerheid en oneerlijke concurrentie voor
pour les travailleurs indépendants. de zelfstandigen.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
16 DOC 55 3697/010
```

### chamber-55-3697-010 p-75436baed82338201ac0123a (cited by lk-7b342a47-cede-4eee-9ed6-192d9a8ea936)

```text
Pour Mme Vanrobaeys, on peut encore aller un cran Voor mevrouw Vanrobaeys mag het nog een stap
plus loin. Les donneurs d’ordre devraient être soumis à verder gaan. Opdrachtgevers zouden hoofdelijk aan-
la responsabilité solidaire. Il est par ailleurs positif que sprakelijk moeten worden gesteld. Het is ook goed dat
les données relatives aux sous-traitants et à leurs dettes de gegevens over onderaannemers en hun sociale
sociales soient publiées sur le site internet https://www​ schulden via de website www.checkinhoudingsplicht​.be
.checkobligationderetenue.​ be/​ . Les donneurs d’ordre ont openbaar zijn. Opdrachtgevers kunnen nu eerst nagaan
désormais la possibilité de vérifier si leurs sous-traitants of hun onderaannemers geen sociale schulden hebben.
n’ont pas de dettes sociales.
L’intervenante pose encore deux questions: Het commissielid heeft nog twee vragen:
— L’obligation de retenue ne sera opérationnelle que — De inhoudingsplicht zal pas operationeel zijn eind
fin 2025. L’ONSS doit encore effectuer les développe- 2025. Het RSZ moet nog de nodige IT-ontwikkelingen
ments informatiques nécessaires à cette fin. L’ONSS doorvoeren. Zal het RSZ voldoende middelen hebben
disposera-t-elle de moyens suffisants pour mener à om dit zeker tegen eind 2025 te realiseren?
bien ce chantier d’ici la fin 2025?
— Pourquoi l’obligation de retenue se limite-t-elle à — Waarom wordt de inhoudingsplicht beperkt tot twee
deux secteurs? Prévoit-on d’étendre celle-ci à d’autres sectoren? Zal er een uitbreiding komen?
secteurs?
B. Réponses du ministre B. Antwoorden van de minister
M. David Clarinval, vice-premier ministre et ministre De heer David Clarinval, vice-eersteminister en
des Classes moyennes et des Indépendants, rappelle minister van Middenstand, Zelfstandigen, kmo’s en
```

### chamber-55-3697-010 p-13c703deb02a8b788fd7a325 (context by lk-7b342a47-cede-4eee-9ed6-192d9a8ea936)

```text
que le problème de la fraude aux associés actifs avait Landbouw, Institutionele Hervormingen en Democratische
déjà été évoqué l’année dernière, et c’est la raison pour Vernieuwing, wijst erop dat fraude met werkende venno-
laquelle il semble plus que pertinent de mettre en œuvre ten reeds vorig jaar aan bod is gekomen. Het is dan ook
les mesures en projet. meer dan relevant om de maatregelen uit het ontwerp
ten uitvoer te leggen.
Mais d’autres techniques de fraude ont été identifiées, Maar er werden ook andere fraudetechnieken bloot-
comme par exemple le recours abusif au statut de pri- gelegd, zoals het onterechte gebruik van de primo-
mo-starter, qui permet notamment de bénéficier d’une starterstatus, die recht geeft op een sociale verzekering
couverture sociale et d’un titre de séjour. Cette fraude en een verblijfstitel. Tot voor kort vormde die fraude de
était jusqu’il y a peu la principale porte d’entrée de la voornaamste toegangspoort tot de sociale fraude in ons
fraude sociale dans notre pays, il y a été mis fin en modi- land. Via een aanpassing van de relevante bepalingen
fiant les dispositions pertinentes de l’arrêté royal n° 38 van koninklijk besluit nr. 38 van 27 juli 1967 werd daar
du 27 juillet 1967: désormais, les caisses d’assurances een einde aan gemaakt. Voortaan hebben de sociale-
sociales ont une vision claire de la situation au sein de verzekeringsfondsen inzake de aansluitingen onder de
leurs diverses branches locales de même qu’au sein des primo-starterstatus duidelijk zicht op de situatie binnen
autres caisses en ce qui concerne les affiliations sous hun verscheidene lokale takken én op de situatie bij de
statut de primo-starter, ce qui permet de lutter contre andere fondsen, waardoor kan worden opgetreden tegen
les inscriptions multiples ou successives. veelvuldige of opeenvolgende inschrijvingen.
Les dispositions en projet contiennent une mesure De bepalingen over de strijd tegen de sociale fraude
supplémentaire dans cet effort de lutte contre la fraude in het ontwerp van programmawet bevatten een extra
```

### chamber-55-3697-010 p-639eca220ece6a8bcc570024 (context by lk-7b342a47-cede-4eee-9ed6-192d9a8ea936)

```text
taux d’emploi. België en halen de werkzaamheidsgraad naar beneden.
Selon le CGG, 40 % des travailleurs indépendants Volgens het ABC bevinden zich onder de buitenlandse
étrangers sont de faux travailleurs indépendants. Cela zelfstandigen 40 % schijnzelfstandigen. Dit komt neer
représente 30.000 individus. Ce groupe ne cotise jamais op 30.000 casussen. Deze groep draagt nooit bij aan de
à la sécurité sociale et constitue un coût direct et indirect sociale zekerheid en berokkent het socialezekerheids-
pour le système de sécurité sociale. stelsel directe en indirecte kosten.
En outre, les créances impayées de cotisations sociales Daarnaast worden openstaande vorderingen aan
et d’impôts ne sont jamais ou presque jamais recouvrées sociale bijdragen en belastingen in het buitenland nooit
à l’étranger. Dans certains cas, ces indépendants sou- of amper ingevorderd. Soms willen deze zelfstandigen
haitent obtenir des droits de séjour, en combinaison ou verblijfsrechten verkrijgen, al dan niet in combinatie met
non avec des prestations sociales. Dans d’autres cas, il sociale voordelen. Soms gaat het over schijnzelfstandig-
s’agit de faux indépendants pour qui aucune cotisation heid waarop geen RSZ-bijdrage of belasting wordt geïnd.
ONSS ou aucune taxe n’est perçue. Par cas, le montant Per case loopt de niet ingevorderde bijdrage of belasting
non perçu s’élève en moyenne à 10.000 euros. Il s’agit gemiddeld op tot 10.000 euro. Er zijn 30.000 casussen.
de 30.000 cas. Selon l’intervenante, les intéressés font De sociale zekerheid loopt dus 300 miljoen euro mis,
donc perdre 300 millions d’euros à la sécurité sociale. aldus de spreekster.
Selon le groupe N-VA, cette mesure de la loi-pro- De N-VA-fractie vindt deze maatregel uit de program-
gramme est très insuffisante. Elle ne s’appliquera qu’à mawet een druppel op de hete plaat. De maatregel
deux secteurs. En outre, s’il a déjà des dettes au titre is van toepassing op slechts twee sectoren. Als er
de l’obligation de retenue à l’égard de l’ONSS et du bovendien al schulden bestaan in het kader van de
```

### chamber-55-3697-010 p-448779aab39c9265d543089e (cited by lk-7b342a47-cede-4eee-9ed6-192d9a8ea936)

```text
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 9
fisc, le sous-traitant concerné ne sera pas soumis à la inhoudingsverplichting van de RSZ en de fiscus, dan zal
nouvelle obligation de retenue. de betrokken onderaannemer niet worden onderworpen
aan de nieuwe inhoudingsplicht.
Mme Houtmeyers en conclut que pour 2024 et 2025, Mevrouw Houtmeyers concludeert dat voor 2024 en
cette mesure anti-fraude ne rapportera rien. Les recettes 2025 deze maatregel tegen fraudebestrijding helemaal
suffiront à couvrir le coût de cette nouvelle procédure niets oplevert. De opbrengsten zullen genoeg zijn om
mais ce n’est qu’à partir de 2026 qu’elle permettra de kosten van deze nieuwe procedure te dekken. Pas
d’engranger quelques millions de recettes. Les actions vanaf 2026 zal het resulteren in enkele miljoenen op-
se feront donc attendre alors que le problème est très brengst. De acties laten dus op zich wachten, terwijl het
actuel. probleem zeer actueel is.
L’intervenante pose les questions suivantes à propos Het commissielid stelt volgende vragen met betrek-
de ces articles: king tot deze artikels:
1) Pourquoi cette mesure est-elle introduite dans deux 1) Waarom wordt deze maatregel in twee sectoren
secteurs? Pourquoi cette restriction? ingevoerd? Vanwaar deze beperking?
2) De quels chiffres dispose-t-on en ce qui concerne 2) Wat zijn de beschikbare cijfers van fictieve aanslui-
les affiliations fictives? Le ministre a-t-il déjà calculé le tingen? Heeft de minister al berekend wat het potentieel
manque à gagner potentiel en matière de cotisations bedrag is aan gemiste inkomsten uit de sociale bijdragen
sociales et d’impôts? en belastingen?
```

### chamber-55-3697-010 p-2038e2e8972b70182d315992 (context by lk-7b342a47-cede-4eee-9ed6-192d9a8ea936)

```text
3) Les dettes impayées à l’étranger sont à peine 3) De openstaande schulden in het buitenland worden
récupérées, voire pas du tout. Ces dettes impayées sont amper of niet ingevorderd. Deze openstaande schulden
plutôt présentées comme des exceptions à l’égard de worden net aangehaald als uitzondering voor de nieuwe
la nouvelle obligation de retenue. C’est contradictoire. inhoudingsplicht. Dat is contradictorisch. Waarom is
Pourquoi cette mesure a-t-elle été prévue? deze maatregel van toepassing?
4) La nouvelle procédure exige un effort de la part 4) De nieuwe procedure vraagt een inspanning van
des caisses d’assurances sociales et de l’INASTI. Ils de socialeverzekeringsfondsen en de RSVZ. Zij krijgen
recevront pour cela 3 millions d’euros en 2024. Que hiervoor 3 miljoen euro in 2024. Waarvoor staan deze
représentent ces 3 millions d’euros? S’agit-il d’un coût 3 miljoen euro? Gaat het om een arbeidskost voor het
salarial pour le recrutement de nouveaux contrôleurs? aanwerven van nieuwe controleurs? Zijn deze mensen
Ces personnes ont-elles déjà été trouvées? al gevonden?
5) Le CGG indique qu’une solution structurelle sera 5) Het ABC geeft aan dat een structurele oplossing
nécessaire pour recouvrer les cotisations et les impôts nodig is om de openstaande invorderingen aan bijdragen
impayés à l’étranger. Que va-t-on entreprendre sur le en belastingen in het buitenland te innen. Wat zal er struc-
plan structurel dans les mois à venir? tureel nog ondernomen worden de komende maanden?
Le membre de la commission conclut de ce qui pré- Het commissielid besluit dat deze maatregel niet ge-
cède que cette mesure ne témoigne pas d’une approche tuigt van een krachtdadige aanpak. Ze zal de maatregel
vigoureuse. Elle la soutiendra, mais il faudra aller plus steunen, maar er moet meer gebeuren in de toekomst.
loin à l’avenir.
En ce qui concerne le soutien de la santé mentale Wat de ondersteuning van zelfstandigen op mentaal
```

### social-penal-code-2010 p-8e32747f3e3f6c9302f61dd5 (cited by lk-889141c4-031c-4b4e-a276-286d1299c1e1)

```text
Art. 19. Proportionaliteitsbeginsel
Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te
zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de
bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten
waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-9e4b5916c26f7e22be69899c (cited by lk-889141c4-031c-4b4e-a276-286d1299c1e1)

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

### social-penal-code-2010 p-c992b7342dede5672a63780c (context by lk-889141c4-031c-4b4e-a276-286d1299c1e1)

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

### social-penal-code-2010 p-7e59cdb8e9dc781b0ef1c2bf (context by lk-889141c4-031c-4b4e-a276-286d1299c1e1)

```text
Art. 18. Finaliteitsbeginsel
De sociaal inspecteurs oefenen de in dit hoofdstuk bedoelde bevoegdheden uit met het oog op het toezicht op
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede met het oog op het
toezicht op de naleving van de bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-security-act-1969 p-424d09a327f43f5b968f6e03 (context by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 29bis.
<Opgeheven bij W 2015-07-20/13, art. 5, 058; Inwerkingtreding : 01-09-2015>
```

### social-security-act-1969 p-847566d99cea4f6023123711 (cited by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 30.<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel 28, � 1bis, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (cited by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, � 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (context by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> � 1. Voor de toepassing van dit artikel wordt verstaan onder :
1� [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit� voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

### social-penal-code-2010 p-c971b4213ad9a2f2b36bcfda (context by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
Art. 24.Toegang tot de bewoonde ruimten
```

### social-penal-code-2010 p-6ee93de0fd9f67172d9ab109 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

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

### social-penal-code-2010 p-fea356e9abe17aa11a6d6035 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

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

### social-penal-code-2010 p-3aa6f72235f2b6fa595c84bb (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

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

### social-penal-code-2010 p-505b2baa3a161f6dea333327 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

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

### social-penal-code-2010 p-ede9cd6a4fbd3862c7893911 (context by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
Art. 25. Inwinnen van inlichtingen
Onverminderd de bepalingen van dit hoofdstuk mogen de sociaal inspecteurs overgaan tot elk onderzoek, elke
controle en elk verhoor, alsook alle inlichtingen inwinnen die zij nodig achten om zich ervan te vergewissen dat de
bepalingen van de wetgeving waarop zij toezicht uitoefenen, werkelijk worden nageleefd.
```

### programme-act-2006-12-27 p-3f73265bba38a975990ac238 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 112. Artikel 55, tweede lid, van de programmawet van 20 juli 2006 wordt aangevuld als volgt :
" In 2007 zal een transfer zoals bedoeld in de vorige zin ten gunste van de werknemers van de private en publieke sector uitgevoerd worden en 6.717. 000 euro bedragen. "
HOOFDSTUK VI. - Schadeloosstellingfonds voor asbestslachtoffers.
Afdeling 1. - Opdracht en werking van het Asbestfonds.
```

### programme-act-2006-12-27 p-39379c05d5e325b280478863 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 113.[2 Bij Fedris]2, bedoeld bij de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een " Schadeloosstellingfonds voor asbestslachtoffers " opgericht, hierna " het Asbestfonds " genoemd.
Het Asbestfonds heeft tot doel, onder de in dit hoofdstuk bepaalde voorwaarden, een vergoeding toe te kennen als schadeloosstelling voor de schade voortvloeiend uit een blootstelling aan asbest.
[1 Het Asbestfonds kan eveneens, op voorstel van het Beheerscomit� voor de beroepsziekten, [3 preventieprojecten en/of projecten ter begeleiding van de slachtoffers, alsook projecten van academisch onderzoek]3 financieren die verband houden met de asbestproblematiek binnen de grenzen bedoeld in artikel 116, eerste lid, 1�.
Een forfaitair bedrag van [3 ...]3 650 000 euro, voorafgenomen op de inkomsten bedoeld in artikel 116, eerste lid, 1�, 2� en 3�, kan jaarlijks besteed worden aan deze projecten, op voorstel van het Beheerscomit� voor de beroepsziekten[3 ...]3.
[3 Op voorstel van het Beheerscomit� voor de beroepsziekten kan aan deze projecten jaarlijks meer worden besteed dan het in het vierde lid bedoelde bedrag, bij een besluit vastgesteld na overleg in de Ministerraad.]3
Het bedrag voorafgenomen op de inkomsten bedoeld in artikel 116, eerste lid, 3�, is gelijk aan 5 % van het forfaitair bedrag bedoeld in het vierde lid en mag jaarlijks 50 000 euro niet overschrijden. Dit bedrag wordt tot en met 2025 gefinancierd met de financieringsoverschotten die voortkomen uit de reserve van het Asbestfonds dat tot stand werd gebracht door het globaal financieel beheer van het sociaal statuut van de zelfstandigen, bedoeld in artikel 2, eerste lid, van het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Op 1 januari 2019 wordt het forfaitair bedrag van 650 000 euro bedoeld in het vierde lid, gekoppeld aan het spilindexcijfer van kracht tijdens de maand december 2018.
Vanaf 2020 wordt het jaarlijks op 1 januari ge�ndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.]1
----------
(1)<W 2017-05-25/04, art. 2, 031; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 225, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 2, 035; Inwerkingtreding : 01-06-2019>
```

### programme-act-2006-12-27 p-62418202d38e9469b65bb537 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 114.� 1. [1 Het Asbestfonds is organiek opgenomen in [2 Fedris]2.
De administratiekosten nodig voor de opdrachten van het Asbestfonds komen ten laste van [3 ditzelfde Fonds]3.]1
� 2. [1 ...]1
----------
(1)<W 2015-07-20/13, art. 40, 024; Inwerkingtreding : 01-01-2015>
(2)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(3)<KB 2024-02-08/08, art. 1, 048; Inwerkingtreding : 01-01-2017>
```

### programme-act-2006-12-27 p-e64b9a7ea280b2fc2c05d056 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2�, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure.
```

### programme-act-2006-12-27 p-6fdc9ccd29811a01a3e27779 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 118.Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds, onder de voorwaarden bepaald bij of krachtens deze wet de personen - alsook de rechthebbenden van deze personen - die getroffen zijn door :
1� mesothelioom;
2� asbestose;
3� andere ziekten bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad en waarvan is bewezen dat ze op een beslissende manier het gevolg zijn van een blootstelling aan asbest.
[1 4� larynxkanker veroorzaakt door asbest;]1
[1 5� longkanker veroorzaakt door asbest;]1
[2 6� eierstokkanker veroorzaakt door asbest.]2
[1 Aangaande de in 4� en 5�, bedoelde ziekten wordt met het oog op de tegemoetkoming van het Asbestfonds verondersteld dat het slachtoffer op gelijkaardige wijze aan asbest werd blootgesteld als vereist voor de erkenning van deze aandoeningen als beroepsziekten.]1
----------
(1)<W 2019-05-05/07, art. 3, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 2, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-e5b33c7758c2bc53eba3362a (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 119.� 1. [1 Fedris]1 doet uitspraak bij toepassing van de bepalingen van deze wet over iedere aanvraag om vergoeding [2 alsmede over iedere aanvraag om herziening van reeds toegekende vergoedingen]2 ingediend door de personen bedoeld in artikel 118. Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht.
[2 De Koning stelt de nadere regels vast volgens dewelke de aanvragen om vergoeding of herziening worden ingediend en onderzocht, alsmede de nadere regels volgens dewelke Fedris de herziening ambtshalve kan uitvoeren.]2
� 2. De aanvragers moeten het bewijs leveren van de blootstelling in Belgi� aan het asbestrisico. Behoudens indien de aanvrager door een mesothelioom getroffen is, moet het bewijs geleverd worden ten aanzien van de criteria van blootstelling aan het asbestrisico of de diagnostische criteria zoals bepaald door [1 Fedris]1.
De Koning kan voor de toepassing van dit hoofdstuk, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van het Beheerscomit�, de in het vorige lid bedoelde criteria bepalen. De blootstellingcriteria kunnen verschillen volgens het type van blootstelling aan het risico.
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<W 2022-02-28/04, art. 30, 041; Inwerkingtreding : 19-03-2022>
Afdeling 4. - De tegemoetkoming van het Asbestfonds.
```

### programme-act-2006-12-27 p-03792bb698542c5cca248282 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 120.� 1. Het Asbestfonds komt tegemoet ten voordele van iedere persoon getroffen door een ziekte die verband houdt met asbest en wiens aanvraag uitmondt op een positieve beslissing.
[2 De tegemoetkoming is een maandelijkse forfaitaire rente die verschuldigd is vanaf de eerste dag van de maand waarin het bestaan van de erkende ziekte werd geobjectiveerd. De schadeloosstelling kan evenwel niet eerder van start gaan dan de eerste dag van de vierde maand die voorafgaat aan de maand waarin de aanvraag werd ingediend.]2
[2 Onder de voorwaarden en volgens de criteria die de Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, wordt de maandelijkse forfaitaire rente voor de in artikel 118, 2�, 3�, [3 4�, 5� en 6�]3, bedoelde ziekten omgekeerd evenredig met de geleden schade verminderd.]2
Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning de bedragen, de voorwaarden en de nadere regels voor de toekenning en de betaling van deze rente.
[1 Het Asbestfonds betaalt het aandeel van de met de in het artikel 118 bedoelde ziekte verband houdende kosten voor geneeskundige verzorging terug dat, volgens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen geco�rdineerd op 14 juli 1994 en na de krachtens deze laatste wet toegekende tegemoetkoming, ten laste is van de persoon die getroffen wordt door deze ziekte voor zover de persoon niet geniet van de terugbetaling van de gezondheidszorgen voor dezelfde aandoening op grond van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.
Indien de toestand van de persoon die door de in artikel 118 bedoelde ziekte getroffen wordt, de geregelde hulp van een andere persoon volstrekt noodzakelijk maakt, kan hij vanaf de dag van de aanvraag aanspraak maken op een bijkomende vergoeding, vastgesteld in functie van de noodzakelijkheid van deze hulp, op basis van het gewaarborgd gemiddeld maandelijks minimumloon, zoals voor een voltijds werknemer is vastgesteld bij collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad en van toepassing is op de datum waarop de bijkomende vergoeding wordt toegekend, voor zover die persoon geen vergoeding geniet voor dezelfde aandoening op grond van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.]1
[2 In geval van een in artikel 118, 1�, bedoelde ziekte wordt de maand volgend op de positieve beslissing een kapitaal van 10 000 euro gestort.]2
� 2. (Indien het slachtoffer overlijdt ingevolge de in artikel 118 bedoelde ziekte, komt het Asbestfonds tegemoet ten voordele van de rechthebbenden van het slachtoffer die op het tijdstip van zijn overlijden te zijnen laste zijn. Onder rechthebbende ten laste van het slachtoffer moet worden verstaan :
1� de echtgenoot die op het tijdstip van het overlijden noch uit de echt, noch van tafel en bed gescheiden is, dan wel de partner die op het tijdstip van het overlijden van het slachtoffer wettelijk met hem samenwoonde en, overeenkomstig artikel 1478 van het Burgerlijk Wetboek, met hem een overeenkomst had gesloten die beide partijen tot wederzijdse bijstand verplicht en die, zelfs na een eventuele breuk, financi�le gevolgen kan hebben, alsook op voorwaarde dat :
a) het huwelijk werd gesloten of de wettelijke samenwoning is aangevangen op een tijdstip dat het slachtoffer nog geen aanspraak maakte op de bij deze wet georganiseerde schadeloosstelling, of
b) het huwelijk werd gesloten of de wettelijke samenwoning aanving na het tijdstip waarop het slachtoffer aanspraak is beginnen te maken op de bij deze wet georganiseerde schadeloosstelling, voor zover dat huwelijk is gesloten of die wettelijke samenwoning is aangevangen ten minste 365 dagen v��r het overlijden van het slachtoffer, of
c) uit het huwelijk of de wettelijke samenwoning een kind geboren is, of
d) de echtgenoten of de wettelijk samenwonenden op het tijdstip van het overlijden een kind ten laste hadden, voor wie een van beiden kinderbijslag ontving;
2� de langstlevende echtgenoot die uit de echt of van tafel en bed is gescheiden en die wettelijk of conventioneel onderhoudsgeld genoot ten laste van het slachtoffer, alsook, in het kader van een ontbonden wettelijke samenwoning, de langstlevende partner die conventioneel onderhoudsgeld genoot ten laste van het slachtoffer;
3� de kinderen, zolang ze recht hebben op kinderbijslag en in elk geval tot de leeftijd van 18 jaar.
De tegemoetkoming is een kapitaal. Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning de nadere regels voor de betaling en het bedrag van dat kapitaal, dat kan vari�ren naar gelang van de ziekte waaraan het slachtoffer leed, alsook naar gelang van de categorie waaronder de begunstigde rechthebbende ressorteert.
Indien het slachtoffer geen aanvraag heeft ingediend met toepassing van deze wet, beschikken de rechthebbenden over een termijn van zes maanden te rekenen van het overlijden van het slachtoffer om een aanvraag in te dienen, voor zover het overlijden na 31 maart 2007 heeft plaatsgevonden.) <W 2007-05-11/53, art. 18, 003; Inwerkingtreding : 01-04-2007>
[2 � 3. Indien het slachtoffer overlijdt ingevolge de in artikel 118 bedoelde ziekte, keert het Asbestfonds een vergoeding voor begrafeniskosten uit die overeenkomt met de werkelijke kosten, met een maximum van 1 000,00 euro, aan de persoon die deze heeft gedragen, op voorwaarde dat geen enkele vergoeding als dusdanig werd toegekend krachtens de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, noch krachtens de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.]2
[2 � 4. oud � 3]2 [2 De in de � � 1, 2 en 3 bedoelde tegemoetkomingen]2 van het Asbestfonds worden ge�ndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
----------
```

### programme-act-2006-12-27 p-483b8286f2733f901325bea1 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6, lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
(1)<W 2014-02-26/08, art. 2, 019; Inwerkingtreding : 01-04-2014>
(2)<W 2019-05-05/07, art. 4, 035; Inwerkingtreding : 01-06-2019>
(3)<W 2022-06-14/14, art. 3, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-dbbbe3624ac733f12718dfd1 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6, lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 123. Ingeval van overlijden van een gerechtigde op een in dit hoofdstuk voorziene uitkering, worden de vervallen en niet uitgekeerde termijnen uitbetaald overeenkomstig artikel 64bis van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970.
Afdeling 5. - Geschillen en verjaring.
```

### programme-act-2006-12-27 p-dd8e00660d3be5c3fae0beae (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 124. Tegen de beslissingen betreffende de toepassing van dit hoofdstuk kan bij de arbeidsrechtbank beroep worden ingesteld. Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend.
```

### programme-act-2006-12-27 p-2447abbd8214799f21cc9463 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 125.� 1. Het slachtoffer en zijn rechthebbenden die schadeloos werden gesteld bij toepassing van dit hoofdstuk of van een gelijkaardige buitenlandse wetgeving voor ��n van de ziekten bedoeld in [3 artikel 118]3, kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers, met als doel een integrale schadeloosstelling daarvoor te verkrijgen voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2� en 3�, valt.
� 2. In afwijking van � 1, blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt.
Iedere derde aansprakelijke die het slachtoffer heeft blijven blootstellen aan het risico van bloostelling aan asbest terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven of waarnaar hij zich niet strikt voegt en dit binnen de vastgestelde termijn, wordt beschouwd als een persoon die de ziekte opzettelijk heeft veroorzaakt.
� 3. Voor het bedrag van de tussenkomsten van het Asbestfonds, treedt [1 Fedris]1 in de rechten van het slachtoffer of zijn rechthebbenden ten opzichte van de bedoelde aansprakelijke derde voor de schade.
� 4. Het slachtoffer en zijn rechthebbenden dienen [2 Fedris]2 alle voor de uitoefening van dit recht nodige informatie te verstrekken. De Koning kan de nadere regels van deze verplichting bepalen. Het slachtoffer moet het Fonds vooraf elke overeenkomst tussen hem en de schuldenaar van de schadeloosstelling voor akkoord voorleggen.
[3 � 5. In de gevallen waarin voor het slachtoffer, op grond van de � � 1er en 2, een burgerlijke-aansprakelijkheidsvordering openstaat, verjaart de vordering tot vergoeding van de schade door letsel of overlijden door het verstrijken van vijf jaren te rekenen van de dag volgend op die waarop het slachtoffer zowel met de schade als met de daarvoor aansprakelijke persoon bekend is geworden.]3
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 227, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 6, 035; Inwerkingtreding : 01-06-2019>
Afdeling 6. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

### programme-act-2006-12-27 p-67449a80ee99bd5ed5fc619f (cited by lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 121.De tegemoetkoming van het Asbestfonds ten gunste van de slachtoffers van mestohelioom is volledig cumuleerbaar met elke andere uitkering die krachtens een Belgische of buitenlandse wetgeving wordt toegekend.
De tussenkomst van het Asbestfonds ten gunste van de slachtoffers van een ziekte bedoeld in of krachtens [1 artikel 118, 2�, 3�, [2 4�, 5� en 6�]2]1 maakt het voorwerp van een forfaitaire vermindering uitgedrukt in percentage van de tussenkomst van het Asbestfonds uit wanneer de slachtoffer van deze ziekte geniet van een schadeloosstelling, uitgezonderd deze die op de terugbetaling van gezondheidszorgen betrekking hebben, voor dezelfde aandoening krachtens :
- hetzij de wetten betreffende de schadeloosstelling voor beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970 of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector of van een gelijkaardige buitenlandse wetgeving;
- hetzij de vergoedingen wegens primaire arbeidsongeschiktheid of invaliditeit toegekend in het kader van de verplichte verzekering gezondheidszorgen en invaliditeit of in een gelijkaardige buitenlandse wetgeving;
- hetzij elke wetgeving of reglementering met betrekking tot afwezigheden wegens ziekte of invaliditeit van toepassing in de overheidssector;
- hetzij een schadevergoeding gestort in het kader van een gerechtelijke procedure of een dading door de onderneming verantwoordelijk voor de schade.
De Koning bepaalt de berekeningswijze van de in het tweede lid bedoelde forfaitaire vermindering.
----------
(1)<W 2019-05-05/07, art. 5, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 4, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-f75d55c62e8e2b079e2777b1 (cited by lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 122. De tegemoetkoming van het Asbestfonds wordt niet in aanmerking genomen voor de bepaling van de inkomsten waarmee rekening wordt gehouden voor de toekenning van sociale prestaties afhankelijk van het inkomen van een begunstigde, zijn partner, samenwonende, huishouden of persoon ten laste.
Dat beginsel geldt inzonderheid voor :
1� de vergoeding voor primaire arbeidsongeschiktheid of voor invaliditeit, toegekend in het kader van de verplichte verzekering voor geneeskundige verzorging en uitkeringen;
2� de tegemoetkomingen voor personen met een handicap;
3� het leefloon;
4� de sociale bijstand;
5� de inkomensgarantie voor ouderen.
```

### dimona-royal-decree-2002 p-23ee406f7dfdf156c4475a1a (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002 p-3279475c267de8638d7e6b0b (cited by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9quinquies.<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006> Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, � 2, 2�, en � 3, eerste lid, 1�, artikel 6, 6�, 2� en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt. Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag.
----------
(1)<W 2013-11-11/01, art. 4, 012; Inwerkingtreding : 01-10-2013; zie ook 2013-11-11/01, art. 7>
(2)<W 2016-12-01/13, art. 2,4�, 016; Inwerkingtreding : 16-12-2016>
```

### social-penal-code-2010 p-a77c8e3271f616da56914c55 (context by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

```text
Art. 39.Vaststellingen door beeldmateriaal
```

### social-penal-code-2010 p-87bd590fedb882b5dcb8ad75 (cited by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

```text
§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1
ongeacht het technisch hulpmiddel of de drager ervan]1.
Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal
rechtmatig hebben gemaakt of verkregen.
```

### social-penal-code-2010 p-14e19e4fa305f7ce6439158d (cited by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

```text
§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken
van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe
beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur
aan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in
```

### social-penal-code-2010 p-15673ff26b9dec068acb87b7 (cited by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

```text
artikel 24, § 2.
Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de
vaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering
van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen.
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (cited by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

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

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (context by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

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

### social-penal-code-2010 p-b9c7ba80daa455162db6f616 (context by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

```text
§ 2. Alle personen die toegang hebben tot de databank epv, het eDossier-platform of de Ginaa-databank
moeten de nodige maatregelen nemen om het vertrouwelijk karakter te garanderen van de persoonsgegevens
die opgenomen zijn in deze databanken en om te garanderen dat deze gegevens enkel gebruikt zullen worden
met het oog op de in de artikelen 100/6, derde lid, 100/11, tweede lid en 100/12/3, § 2, bedoelde doeleinden.
Iedere inbreuk op de in het eerste lid bedoelde geheimhoudingsplicht wordt bestraft overeenkomstig [2 artikel
352]2 van het Strafwetboek.]1
----------
(1)<W 2023-05-13/17, art. 32, 060; Inwerkingtreding : 22-06-2023>
(2)<W 2026-03-16/16, art. 20, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5/1. [1 - Bepalingen betreffende de bescherming van natuurlijke personen in verband met de
verwerking van persoonsgegevens in het sociaal strafrecht.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 59, 030; Inwerkingtreding : 10-09-2018>
Pagina 53 van 130 Copyright Belgisch S taatsblad 10-09-2026
Afdeling 1. [1 - Het recht op informatie bij de verzameling van persoonsgegevens en op mededeling van
persoonsgegevens.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 60, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-35cc91203df1c3730eb7aa5e (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

```text
Art. 100/14.[2 Het recht op informatie bij de verzameling van persoonsgegevens]2
[1 § 1. In afwijking van de artikelen 13 en 14 van verordening (EU) 2016/679 van 27 april 2016 van het
Europees Parlement en de Raad betreffende de bescherming van natuurlijke personen in verband met de
verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van
richtlijn 95/46/EG (algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van
de sociale zekerheid te waarborgen, en voor zover artikel 14, § 5, d), in het specifieke geval niet kan worden
ingeroepen, kan het recht op informatie worden uitgesteld, beperkt of uitgesloten voor wat betreft verwerkingen
van persoonsgegevens waarvan hetzij de sociale inspectiediensten bedoeld in het Sociaal Strafwetboek en in het
koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal
Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende
bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de administratieve geldboeten of de Directie van
het epv en het eDos-sier van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij
de Dienst administratieve geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale
verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de controle van de sociale verzekeringsfondsen
voor zelfstandigen, hetzij de Dienst voor administratieve controle of de Dienst voor geneeskundige evaluatie en
controle van het Rijksinstituut voor ziekte- en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en
Opsporingsdienst de verwerkingsverantwoordelijke zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-b712e8e9e4a96f5b9cedcbad (context by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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
```

### social-penal-code-2010 p-833bfbf2ee87a691ff9d4faf (context by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-fb94f78a464022bd32754c20 (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-f467f07497c2f726acfccbc4 (context by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-4353836d43fedffa3eba085d (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-f09fd321a6eb0d18622cb78b (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-ca5c3a6c23dd9864bf223f67 (context by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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
```

### social-penal-code-2010 p-625f20fd330ce7c43e7d963f (context by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-713da5a7a92f16fee0278c0a (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-9a97a2a57c6689745849a4f9 (context by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-c5b65155fefc4b90e60de39b (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

```text
§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een
controle of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door
de voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten, alsook gedurende
de periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDos-sier
van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve
geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen,
de inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het
onderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van
personen dreigt te schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke de artikelen 13
en 14 van de algemene verordening gegevensbescherming niet van toepassing zijn, mag niet meer bedragen
dan één jaar vanaf de ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie
met toepassing van deze artikelen 13 en 14.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op gegevens die los staan van het voorwerp van
het onderzoek dat of van de controle die de weigering of beperking van informatie rechtvaardigt.
```

### social-penal-code-2010 p-fba491291268853f372377d1 (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

```text
§ 3. Bij ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie bedoeld in § 2,
derde lid, bevestigt de functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke de
ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van informatie, alsook over de redenen voor deze weigering of beperking. Die informatie
over de weigering of beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één van de
Pagina 54 van 130 Copyright Belgisch S taatsblad 10-09-2026
doelstellingen genoemd in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de verzoeken en
van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De
verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van
deze verlenging en van de redenen van het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
```

### social-penal-code-2010 p-2d7870e25fbe4b2dd60df952 (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-a2ba7eb2253918492b933d0c (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-cdd63c81e2a442560113aab4 (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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
Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek,
de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te
schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in paragraaf 2, tweede lid, gedurende dewelke artikel
16 van de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één
jaar vanaf de ontvangst van het verzoek dat is ingediend met toepassing van dit artikel 16.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het doel van het
onderzoek dat of van de controle die de weigering of beperking van rectificatie rechtvaardigt.
```

### social-penal-code-2010 p-11a2dc6dbc9b1fd65e6ddeee (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

```text
§ 3. Bij ontvangst van een verzoek tot rectificatie bevestigt de functionaris voor de gegevensbescherming van
de verwerkingsverantwoordelijke de ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op rectificatie alsook van de redenen voor deze weigering of beperking. Die
informatie over de weigering of beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één
van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de
verzoeken en van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden
verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek
in kennis van deze verlenging en van de redenen voor het uitstel.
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

### social-penal-code-2010 p-28a869820e5092b1495bd5f1 (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-699213a143fc8b48af97ad9a (cited by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b)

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

