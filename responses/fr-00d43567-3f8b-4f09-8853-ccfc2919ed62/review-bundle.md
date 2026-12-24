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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-38b625cf-1e6e-4292-9345-5716467c54a1

- inputSha256: `84835c0a273439ea06fc665df1e6921e9833c8f23a16d2669f9b540655119078`
- dependencyDigests: `{"lk-e56a6027-9a83-4511-8447-c6457d227bc3": "756c6ac284e672f2ad9351627f28c69235debbddb9575304a405f9d0f671073a"}`
- passages: royal-decree-38-1967/p-e2fba2723173ccba9091b246 (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (cited), royal-decree-38-1967/p-480d18105e50960318975559 (context), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context), royal-decree-38-1967/p-ab88a441f6e72d3673616af4 (context), royal-decree-38-1967/p-79e03f34c9e05ef215393aee (cited), royal-decree-38-1967/p-b0609055748760742e101aa4 (cited), royal-decree-38-1967/p-d4fc40376c422faa2f6e736c (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (context), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (cited), programme-act-2023-12-22/p-fd19196207bd85e22342d353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38b625cf-1e6e-4292-9345-5716467c54a1","kind":"financial","title":"Royal decree no. 38 art. 17bis § 1quater (in force 1 July 2024): a self-employed person who performs art. 30bis construction works and does not, or not correctly, register his helpers in the KBO within the art. 23bis/2 time limits incurs an administrative fine of EUR 500 to 4,000 per established infringement","jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-4c6c87b18309417acc0e3a2c","quote":"§ 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-4c6c87b18309417acc0e3a2c","quote":"zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-4c6c87b18309417acc0e3a2c","quote":"binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-4c6c87b18309417acc0e3a2c","quote":"ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in"},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-79e03f34c9e05ef215393aee","quote":"Art. 23bis/2. [1 De zelfstandigen die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van"},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-b0609055748760742e101aa4","quote":"uitzondering van de personen bedoeld in de artikelen 7 en 7bis."},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-5294aead765ac16d3fcd1313","quote":"De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2"}],"actor":{"text":"A self-employed person within art. 23bis/2 of royal decree no. 38 (performing works within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969) who did not, or not correctly, complete the helper formalities of that article within its time limits.","evidenceIds":["e2","e3","e6"]},"action":{"text":"Incurs an administrative fine of EUR 500 to 4,000 per established infringement.","evidenceIds":["e1"]},"conditions":[{"text":"The infringement is established by a competent official of the RSVZ or by a person referred to in art. 23bis.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Persons referred to in arts. 7 and 7bis (excluded helpers, such as the assisting spouse) are not helpers for art. 23bis/2, so no helper formality and no fine arises for them.","evidenceIds":["e7"]}],"timing":[{"text":"Paragraph inserted by the Programme Act of 22 December 2023, art. 66, in force 1 July 2024 (Justel note).","evidenceIds":["e5"]},{"text":"Transitional: for helpers already active on 1 July 2024 or starting in that semester, art. 78 § 2 of the Programme Act set the time limit at the end of the semester of entry into force (recorded in lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1).","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 500 minimum and EUR 4,000 maximum per established infringement; no indexation clause in the paragraph.","evidenceIds":["e1"]}],"limitations":["Source: royal decree no. 38 (royal-decree-38-1967), Justel consolidation with amendments published up to 1 June 2026 (copy dated 9 June 2026), art. 17bis as amended by the Programme Act of 22 December 2023, art. 66; the enacted amending article is also archived (programme-act-2023-12-22 p-094699b71f8780533071e873, same wording). Later amendments after 1 June 2026 were not verified.","Scope: only self-employed persons within art. 23bis/2 who perform art. 30bis § 1, 1°, a) construction works and have helpers. Negative scenario: unlike § 1ter, § 1quater names no jointly liable director or manager; a company with working partners falls under § 1ter (lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a). The duty itself is stated in lk-e56a6027-9a83-4511-8447-c6457d227bc3.","Linked rules recorded separately: reduction below the minimum (art. 17bis § 2; lk-ac994167-27c1-4535-bf45-ce95bb4e8173) and the repeat fine (art. 17bis § 2/1; lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5). For a § 1quater fine the competent social insurance fund is the one the self-employed person is (or was last) affiliated with (art. 17ter, p-c86bfa37bb258569bb146e84).","This is an administrative fine imposed by the RSVZ official referred to in art. 17ter, not a criminal fine; the twelve-month limit for notifying a possible fine runs from the establishment of the infringement (art. 17ter, recorded in lk-3f7d26fc-e47c-41cb-82ef-45180635a8fd). Under art. 17bis § 2 the official may also grant full or partial suspension of payment (uitstel) if no other administrative fine was imposed in the previous five years; that rule is not stated as a separate record. Unpaid fines count as social debts for the RSVZ withholding (art. 15/1, § 1, 5°).","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): successor created by splitting lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b (helper fine of § 1quater), after the blind Opus initial review run-lr5-opus-w15-7785-a (SPLIT); it also supersedes the bill-based lk-a4c3b6d1-3dfa-4286-a019-26a11aa59431 for helpers."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b","evidenceIds":["e1","e2"],"note":"Atomic successor for the self-employed helper fine of art. 17bis § 1quater, from the consolidated royal decree no. 38."},{"type":"SUPERSEDES","target":"lk-a4c3b6d1-3dfa-4286-a019-26a11aa59431","evidenceIds":["e1","e5"],"note":"The bill text recorded in the target was enacted unchanged as art. 17bis § 1quater (Programme Act of 22 December 2023, art. 66, in force 1 July 2024); this record states the binding text for helpers."},{"type":"DEPENDS_ON","target":"lk-e56a6027-9a83-4511-8447-c6457d227bc3","evidenceIds":["e2","e3"],"note":"The fine sanctions not, or not correctly, completing the helper formalities of art. 23bis/2 within its time limits, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e5"],"note":"The quoted wording of royal decree no. 38 of 27 July 1967 is in force from 1 July 2024 (Act of 22 December 2023, art. 66). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de112538-ae54-4ca6-b5eb-a4967b4fc480

- inputSha256: `b30210a697578922365018d4b75640547794a61fb97c3e88d2472b5ea003ef94`
- dependencyDigests: `{}`
- passages: rsz-client-report-about/p-1fa2e792594f28d1c9b98db0 (context), rsz-client-report-about/p-b8c3069e398f709c3c694cea (cited), rsz-client-report-about/p-b9a39f2f928d81b2b8f180cb (cited), rsz-client-report-about/p-eb7d8c1167a8125b44cc9850 (cited), rsz-client-report-about/p-cd63dc9dc4bae9bb5bf82092 (cited), rsz-client-report-about/p-f2118fa043de1507f68af22c (cited), rsz-client-report-about/p-585543c02d3c242254ad06b0 (cited), rsz-client-report-about/p-677b5347d45df1aa48182103 (context), rsz-client-report-about/p-3767af5c3abf2bdb193647fd (context), rsz-client-report-about/p-b36f226717bf9dac966336ef (cited), rsz-client-report-about/p-0a668afd5f3ea74437e1c245 (context), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context), programme-act-2006-12-27/p-53f4d577d01610752fb647a8 (cited), programme-act-2006-12-27/p-e7119f362778e61cd9ccc021 (context), programme-act-2006-12-27/p-e2aa1f2b9222527f22a4189e (context), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (cited), programme-act-2006-12-27/p-65b7ad063f5d0db8646f82b7 (context), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (context), limosa-royal-decree-2007-03-20/p-13461db86d1b0f1c0c8a5cf2 (cited), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de112538-ae54-4ca6-b5eb-a4967b4fc480","kind":"reference","title":"RSZ guidance (not law) on the Belgian client's Limosa report, read with Programme Act (I) 2006 art. 141 and royal decree of 20 March 2007 arts. 1 and 8: the binding duty is to report electronically to RSZ, before the employment starts, the posted employees who cannot present the Limosa receipt; 'ask for the Limosa-1' and 'report immediately' are the page's wording, not the Act's","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"rsz-client-report-about","passageId":"p-b8c3069e398f709c3c694cea","quote":"Wanneer iemand uit het buitenland tijdelijk bij u of voor u in België komt werken, moet deze persoon u een Limosa-1 meldingsbewijs kunnen voorleggen."},{"id":"e2","sourceId":"rsz-client-report-about","passageId":"p-b8c3069e398f709c3c694cea","quote":"U moet hiernaar vragen."},{"id":"e3","sourceId":"rsz-client-report-about","passageId":"p-b8c3069e398f709c3c694cea","quote":"Als iemand u geen Limosa-1 kan tonen, moet u dat melden."},{"id":"e4","sourceId":"rsz-client-report-about","passageId":"p-b9a39f2f928d81b2b8f180cb","quote":"U moet de melding doen indien de activiteiten bij u of voor u worden uitgevoerd."},{"id":"e5","sourceId":"rsz-client-report-about","passageId":"p-b9a39f2f928d81b2b8f180cb","quote":"U kan de melding ook laten uitvoeren door een derde."},{"id":"e6","sourceId":"rsz-client-report-about","passageId":"p-eb7d8c1167a8125b44cc9850","quote":"Werknemers en zelfstandigen binnen bepaalde risicosectoren moeten een Limosa-1 kunnen voorleggen."},{"id":"e7","sourceId":"rsz-client-report-about","passageId":"p-cd63dc9dc4bae9bb5bf82092","quote":"U moet naar de Limosa-1 meldingsbewijzen vragen vóór aanvang van de activiteiten in België."},{"id":"e8","sourceId":"rsz-client-report-about","passageId":"p-cd63dc9dc4bae9bb5bf82092","quote":"Als iemand geen Limosa-1 kan voorleggen, moet u dit meteen melden."},{"id":"e9","sourceId":"rsz-client-report-about","passageId":"p-f2118fa043de1507f68af22c","quote":"Er bestaan verschillende vrijstellingen op deze algemene verplichting. Die hangen af van de redenen van de komst naar België en de duur van het verblijf."},{"id":"e10","sourceId":"rsz-client-report-about","passageId":"p-585543c02d3c242254ad06b0","quote":"U moet eerst een gebruikersnaam en een wachtwoord aanvragen."},{"id":"e11","sourceId":"rsz-client-report-about","passageId":"p-585543c02d3c242254ad06b0","quote":"Daarna kan u snel en eenvoudig een melding doen via de onlinedienst."},{"id":"e12","sourceId":"rsz-client-report-about","passageId":"p-b36f226717bf9dac966336ef","quote":"Als u het ontbreken van een Limosa-1 niet meldt, kan dit aanleiding geven tot sancties."},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning."},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting."},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e18","sourceId":"programme-act-2006-12-27","passageId":"p-2609d9a6aa28741b18f1bf4b","quote":"melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e19","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt."},{"id":"e20","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten"},{"id":"e21","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector"},{"id":"e22","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e23","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"Binding rule (Programme Act art. 141): every person at whose place or for whom posted employees within the meaning of art. 137, 2° perform work, directly or through subcontracting. Per RSZ guidance: the page addresses this person as the one at whose premises or for whom a person from abroad temporarily works in Belgium, and says the report may also be made by a third party.","evidenceIds":["e13","e14","e1","e4","e5"]},"action":{"text":"Binding rule: report electronically to RSZ, in the manner set by the King, the identity data of the posted employees who cannot present the receipt issued under art. 139 (the Limosa-1). Per RSZ guidance: ask the worker for the Limosa-1 and, if none can be shown, report its absence through the online service after requesting a user name and password; 'ask for it' is the page's practical step, not wording of the Act.","evidenceIds":["e14","e15","e2","e3","e10","e11"]},"conditions":[{"text":"The art. 141 duty concerns posted employees (art. 137, 2°). Posted self-employed persons in risk sectors, whom the RSZ page names together with employees, are reported to RSVZ (Rijksinstituut voor de sociale verzekeringen der zelfstandigen) under the parallel art. 155; that duty is not covered here.","evidenceIds":["e6","e18"]},{"text":"Per RSZ guidance: failing to report a missing Limosa-1 can lead to sanctions. The sanction provisions were not read for this record.","evidenceIds":["e12"]}],"exceptions":[{"text":"Royal decree of 20 March 2007 art. 8 (made under art. 141, last paragraph): a natural person is exempt from the report when the posted employees or self-employed persons work for it for strictly private purposes.","evidenceIds":["e16","e19"]},{"text":"Categories of posted employees excluded from the Limosa chapter by royal decree of 20 March 2007 art. 1 fall outside the duty; the eight-day exclusion for initial assembly or first installation of a supplied good does not apply to activities in the construction sector. Per RSZ guidance: several exemptions exist, depending on the reason for coming to Belgium and the length of stay.","evidenceIds":["e20","e21","e9"]}],"timing":[{"text":"Binding rule: before the start of the employment of these persons; chapter in force from 1 April 2007 and art. 141 in its wording since 1 July 2013. Per RSZ guidance: ask for the Limosa-1 before activities in Belgium begin and report a missing Limosa-1 'immediately' ('meteen'); the statutory deadline is before the employment starts.","evidenceIds":["e14","e17","e22","e7","e8"]}],"limitations":["Reference record. The RSZ client-report page (rsz-client-report-about) is an INSTRUCTION, guidance not law, and cites no article. The binding text is Programme Act (I) of 27 December 2006 art. 141 with royal decree of 20 March 2007 arts. 1 and 8, read in the archived Justel consolidations; the law-led records are lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32 and lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667. Guidance never overrides legislation.","Date of the archived page and its currency were not verified; amendments to the Act and the decree after the archived consolidations were not verified.","Research proposition only, not legal advice and not an executable rule; review is pending.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w13-b728-a and -b, package lp-b72895a0cf5ee7cdaad2c2e2) found an obligation record led only by the RSZ page although Programme Act art. 141 and the royal decree of 20 March 2007 are archived, with the page's 'immediately' in place of the statutory 'before the start of the employment', the exemptions left as 'not archived' and the RSVZ duty for self-employed persons merged in. The record is now a reference to the guidance that states the binding rule and its timing, the royal decree art. 8 and art. 1 exemptions, and the separate art. 155 duty; the duty itself is carried by the law-led art. 141 records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e23","e17"],"note":"Latest start among the parts stated here: the record refers to all categories excluded by art. 1 of the royal decree of 20 March 2007, and that list has its present wording from 2 February 2022 (royal decree of 30 July 2022, art. 2, on international transport). The duty itself, art. 141 of the Programme Act (I) of 27 December 2006, has its present wording from 1 July 2013 and exists from 1 April 2007. The RSZ page is guidance without a start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059

- inputSha256: `89bae3e32b64c2de04f606da8c549cb5acc9b435746084132382bd54c4869f8d`
- dependencyDigests: `{}`
- passages: rsz-client-report-who/p-20cc3da9dc6f9642bc5e67f1 (cited), rsz-client-report-who/p-c9103f23f00efb2d14bf2e61 (cited), rsz-client-report-who/p-d332ea3625beaa2468586069 (context), rsz-client-report-who/p-f9aa7a5e22924e3db58de4f0 (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (cited), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (context), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059","kind":"definition","title":"Programme Act (I) 2006 art. 137, 1°-3° and art. 138 (Limosa chapter): a posted employee is an employee who works in Belgium temporarily or partially and either habitually works in one or more other countries or was recruited in another country; the chapter applies to posted employees and their employers, minus the categories the royal decree of 20 March 2007 art. 1 excludes; the RSZ page's 'non-Belgian employer' and 'not subject to Belgian social security' are not statutory criteria","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"rsz-client-report-who","passageId":"p-c9103f23f00efb2d14bf2e61","quote":"Algemeen gesteld moet er een melding gedaan worden bij de tewerkstelling van werknemers die hetzij"},{"id":"e2","sourceId":"rsz-client-report-who","passageId":"p-c9103f23f00efb2d14bf2e61","quote":"gewoonlijk in een ander land dan België werken"},{"id":"e3","sourceId":"rsz-client-report-who","passageId":"p-c9103f23f00efb2d14bf2e61","quote":"zijn aangeworven in een ander land dan België"},{"id":"e4","sourceId":"rsz-client-report-who","passageId":"p-c9103f23f00efb2d14bf2e61","quote":"Anders gezegd: de verplichte Limosa-melding geldt voor alle werknemers die tijdelijk of gedeeltelijk in België tewerkgesteld worden door een niet-Belgische werkgever."},{"id":"e5","sourceId":"rsz-client-report-who","passageId":"p-20cc3da9dc6f9642bc5e67f1","quote":"werknemers die tijdelijk of gedeeltelijk in België komen werken en in principe niet onderworpen zijn aan de Belgische sociale zekerheid."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"gedetacheerde werknemers : de personen bedoeld in punt 1"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi"},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"zijn aangeworven in een ander land dan Belgi"},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"werkgevers : de natuurlijke of rechtspersonen die de in 2"},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-fbb20b225562a202705bfb59","quote":"de gedetacheerde werknemers en op hun werkgevers;"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-fbb20b225562a202705bfb59","quote":"De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-fbb20b225562a202705bfb59","quote":"(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e16","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten"},{"id":"e17","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector"},{"id":"e18","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"The Limosa chapter (Programme Act (I) of 27 December 2006, title IV, chapter 8) applies to posted employees and to their employers, the natural or legal persons who employ them (arts. 137, 3° and 138). The prior-declaration duty itself lies on the employer, an appointee or its agent under art. 139 and is not stated in this record.","evidenceIds":["e11","e12"]},"action":{"text":"Defines a posted employee (art. 137, 2°): an employee within art. 137, 1° (a person who performs work for pay under the authority of another person) who performs work in Belgium temporarily or partially and who either (a) habitually works in the territory of one or more countries other than Belgium or (b) was recruited in a country other than Belgium.","evidenceIds":["e6","e7","e8","e9","e10"]},"conditions":[{"text":"Both elements are cumulative: the work in Belgium is temporary or partial, and at least one of (a) habitual work abroad or (b) recruitment abroad applies. The text of art. 137, 2° sets no condition on where the employer is established or on which social security legislation applies.","evidenceIds":["e8","e9","e10"]},{"text":"Per RSZ guidance (INSTRUCTION, not law): the page restates the definition as employees who habitually work in another country or were recruited in another country, 'put otherwise' all employees employed temporarily or partially in Belgium by a non-Belgian employer, and describes them as in principle not subject to Belgian social security. 'By a non-Belgian employer' and 'in principle not subject to Belgian social security' are the administration's simplifications, not criteria of art. 137; where the page and the Act differ, the Act applies.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Art. 138: the King may exclude categories of posted employees and their employers from the chapter, taking account of the duration of their work in Belgium or the nature of their activities.","evidenceIds":["e13"]},{"text":"Royal decree of 20 March 2007 art. 1 excludes eleven categories of posted employees from the Limosa chapter, among them: international transport workers, unless they carry out cabotage in Belgium in a sector other than road transport (1°); initial assembly or first installation of a supplied good lasting no more than eight days, an exclusion that does not apply to activities in the construction sector (2°); specialised technicians doing urgent maintenance or repair of equipment their employer supplied, stay at most 5 days per calendar month (3°); scientific congresses (4°); closed-circle meetings, at most 60 days per calendar year and 20 consecutive days per meeting (5°); and the categories of 6° to 11° (public services, international public-law institutions, diplomatic and consular missions, international sport, artists of international renown, researchers). Details: lk-64f26606-534d-467d-889d-16e7930340c6 and the successors of lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b.","evidenceIds":["e16","e17"]}],"timing":[{"text":"Chapter 8 is in force from 1 April 2007 (art. 167). Art. 138 is in its wording since 1 July 2013 (Act of 11 November 2013, which removed the references to trainees). Royal decree art. 1, 1° was last amended by the royal decree of 30 July 2022; the consolidation gives 2 February 2022 as the entry into force of that change.","evidenceIds":["e14","e15","e18"]}],"limitations":["Binding text: Programme Act (I) of 27 December 2006 arts. 137, 138 and 167 and royal decree of 20 March 2007 art. 1, read in the archived Justel consolidations (programme-act-2006-12-27; limosa-royal-decree-2007-03-20, text updated to 10 November 2022); amendments after those consolidations were not verified. The RSZ page rsz-client-report-who (e1-e5) is guidance (INSTRUCTION) and only explains the definition.","Posted self-employed persons (art. 137, 7° and 8°, risk sectors) are defined separately and are not covered by this record; the page's sentence on them and its exceptions section (e.g. frontier workers, multi-state workers of Belgian employers) are not claimed here.","Currency of the archived page not verified.","Research proposition only, not legal advice and not an executable rule; review is pending.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w13-b728-a and -b, package lp-b72895a0cf5ee7cdaad2c2e2) found the definition led only by the RSZ page although Programme Act arts. 137 and 138 are archived, and the page adds 'by a non-Belgian employer' and 'in principle not subject to Belgian social security', which are not in the Act. The record now leads with art. 137, 1° to 3° and art. 138, states the royal decree art. 1 exclusions, keeps the RSZ wording as labelled guidance, and names the employer only as a person the chapter applies to; the declaration duty stays with the art. 139 records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e18"],"note":"The current wording of article 1, 1° of the Limosa Royal Decree of 20 March 2007 has effect from 2 February 2022; the amending decree is dated 30 July 2022. This is the latest start among the texts relied on. The reporting duty in the Programme Act of 27 December 2006 is older, so an earlier wording applied before this date. Any social security web page cited is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-019d24d0-3885-47e6-ac26-96a8a57e42d1

- inputSha256: `e550c40e33768e7ae7c35566b842d21b21617e73c9ad580a43f0c053d9a67f97`
- dependencyDigests: `{}`
- passages: rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (context), rva-communications-royal-decree-2011/p-713c6184f191a935599c90f4 (context), rva-communications-royal-decree-2011/p-7207acb34779fd684049f3ff (cited), rva-communications-royal-decree-2011/p-edad90725cd8ffb85a807f43 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-019d24d0-3885-47e6-ac26-96a8a57e42d1","kind":"obligation","title":"Royal decree of 14 November 2011, art. 2, third paragraph (from 1 August 2016): RVA notifies the workers named in a monthly first-day communication (arts. 49, § 2, 50, third paragraph, 51, § 3quater, and 77/4, § 1/1, of the Act of 3 July 1978), and in any cancellation under art. 3bis, of its content through the secure eBox of art. 4/2 of the Act of 24 February 2003","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De inhoud van de mededeling bedoeld in artikelen 49,"},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"eerste lid, 50, derde lid, 51,"},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening"},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003"},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-7207acb34779fd684049f3ff","quote":"Inwerkingtreding : 30 november 2011"},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-7207acb34779fd684049f3ff","quote":"(NOTA : Raadpleging van vroegere versies vanaf 30-11-2011 en tekstbijwerking tot 20-07-2016)"}],"actor":{"text":"The National Employment Office (RVA).","evidenceIds":["e3"]},"action":{"text":"Notifies the content of the communication to the workers named in it through the secure mailbox (eBox) referred to in art. 4/2 of the Act of 24 February 2003, for communications under art. 49, § 2, first paragraph, art. 50, third paragraph, art. 51, § 3quater, first paragraph, and art. 77/4, § 1/1, first paragraph, of the Act of 3 July 1978, and, where applicable, the cancellation under art. 3bis of the decree.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope: only these monthly first-day communications and the cancellation of the economic first-day communication; the notice communications under art. 51, § 1, third paragraph, and § 2, fifth paragraph, and the technical-disruption communications of art. 49, § 1, are not listed.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Inserted by the royal decree of 12 July 2016, in force 1 August 2016; the decree itself is in force since 30 November 2011, and the archived text is updated to 20 July 2016.","evidenceIds":["e5","e6","e7"]}],"limitations":["Royal decree of 14 November 2011 read in the archived Justel consolidation (rva-communications-royal-decree-2011, text updated to 20 July 2016); later amendments not verified. Section signs and some accented letters are damaged in the extraction, so quotes stop before them.","Not archived: the Act of 24 February 2003 (art. 4/2, the eBox); how and when workers receive the message was not verified.","For Flie: the eBox notice is RVA's act; Flie must not present it as a notice from the employer or as proof that the worker was informed under other rules (e.g. the notice to workers of the PC 124 royal decree of 30 July 2010).","LR5 improvement 2026-12-16: split from the compound record lk-5faf40a4-f323-467b-9632-b78afd09f78b (art. 2 of the royal decree of 14 November 2011), which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found joined an employer duty with RVA duties; this record holds one of them. Quotations re-checked against the archived text; the original keeps its text and history. This record: RVA's eBox notification to the workers (art. 2, third paragraph).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5faf40a4-f323-467b-9632-b78afd09f78b","evidenceIds":["e4"],"note":"Atomic successor: RVA notifies the named workers through the eBox (art. 2, third paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e5"],"note":"Start of the current scope of the royal decree of 14 November 2011 on RVA communications: art. 2 was last amended by art. 5 of the royal decree of 12 July 2016, in force on 1 August 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35

- inputSha256: `925a7e3c5e69c1584692f6ceb67b8579d68a022235a65728228cbdce92cc5d2f`
- dependencyDigests: `{}`
- passages: rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), rva-first-day-notice-royal-decree-2014-02-03/p-dba39893f0091c200714ddf2 (context), rva-first-day-notice-royal-decree-2014-02-03/p-e9961f4647ddb527360b0167 (cited), rva-first-day-notice-royal-decree-2014-02-03/p-e78a55482818a6a8dfe866b5 (cited), rva-first-day-notice-royal-decree-2014-02-03/p-cfbc13262f5023df27efac4f (context), rva-first-day-notice-royal-decree-2014-02-03/p-a58f6f3ea0c46bc44dc4907e (cited), rva-first-day-notice-royal-decree-2014-02-03/p-810522306311c6ccc674cd1b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35","kind":"deadline","title":"Royal decree 14 November 2011 art. 1ter: RVA communication of economic temporary unemployment on the first day of actual suspension each month (or up to five working days earlier), with a cancellation window","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt"},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt."},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;"},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben."},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;"},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e8","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-e9961f4647ddb527360b0167","quote":"In artikel 1ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 20 september 2012, worden de volgende wijzigingen aangebracht"},{"id":"e9","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-e9961f4647ddb527360b0167","quote":"bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e10","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-e9961f4647ddb527360b0167","quote":"De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt."},{"id":"e11","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-e78a55482818a6a8dfe866b5","quote":"In hetzelfde besluit wordt een artikel 3bis ingevoegd, luidende"},{"id":"e12","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-a58f6f3ea0c46bc44dc4907e","quote":"Inhoudstafel van 13 maart 2014"}],"actor":{"text":"The employer that suspends employment contracts for lack of work for economic reasons (art. 51, § 3quater, first paragraph, of the Act of 3 July 1978).","evidenceIds":["e1"]},"action":{"text":"Makes the communication to RVA of the actual suspension for economic reasons.","evidenceIds":["e1"]},"timing":[{"text":"On the first day of actual suspension in each calendar month or the working day that follows; if the employer knows with certainty that the contract will be suspended, at the earliest on the fifth working day before that first day.","evidenceIds":["e1","e2","e9"]},{"text":"The employer may cancel the communication between the fifth working day before the first day of actual suspension and the working day after that first day.","evidenceIds":["e3","e10","e11"]},{"text":"The wording allowing the communication up to five working days earlier and the cancellation paragraph come from art. 3 of the royal decree of 3 February 2014 (Official Gazette 13 March 2014), which also inserted art. 3bis on how the cancellation is made (art. 4); the decree has no entry-into-force article, so it applied from the tenth day after publication, 23 March 2014, the date of the Justel annotation.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Data to communicate include the first day of suspension in the month, the worker's name, first name and social security identification number, and the full address of the place where the worker would normally have worked that day.","evidenceIds":["e4","e5","e6"]}],"limitations":["Archived Justel consolidation updated to 20 July 2016; later amendments not verified. The notice to workers and the PC 124 sector regime for economic unemployment are separate (see other propositions on the 2010 PC 124 royal decree).","Not legal advice; no executable rule; Flie must not send RVA communications on its own.","The amending royal decree of 3 February 2014 (Official Gazette 13 March 2014, Numac 2014200559) is archived as rva-first-day-notice-royal-decree-2014-02-03. Its art. 3 replaces the first paragraph of art. 1ter and inserts the cancellation paragraph with exactly the wording of the consolidation quoted here; its art. 4 inserts art. 3bis (the cancellation follows the arrangements of arts. 2 and 3). It has no entry-into-force article; the general ten-day rule gives 23 March 2014, as Justel records. The original 2012 wording of art. 1ter is recorded in lk-7c821843.","Research proposition only; review is pending."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e7"],"note":"Latest start among the quoted parts: the amendment of the royal decree of 14 November 2011 on RVA communications by art. 3 of the royal decree of 3 February 2014, in force on 23 March 2014. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-56619d5f-c887-43d4-827d-4817ea504a58

- inputSha256: `26ec3ae28962ef5c2e9595c301f5dc1da0371aa07f8d4e5cfc7b657419859736`
- dependencyDigests: `{}`
- passages: rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56619d5f-c887-43d4-827d-4817ea504a58","kind":"deadline","title":"Royal decree 14 November 2011 art. 1bis: RVA communication of temporary unemployment due to bad weather on the first day of actual suspension each month, with site address and weather and work details","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt"},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;"},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;"},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;"},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;"},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"de aard van het slechte weder op dat ogenblik;"},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"de aard van het op dat ogenblik in uitvoering zijnde werk;"},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden."},{"id":"e10","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49,"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"}],"actor":{"text":"The employer that suspends the performance of employment contracts because of bad weather; the communication is the one required by art. 50, third paragraph, of the Employment Contracts Act of 3 July 1978 (first day of actual suspension in each calendar month, immediately and electronically).","evidenceIds":["e1","e11"]},"action":{"text":"Makes the communication to the National Employment Office (RVA) of the suspension due to bad weather.","evidenceIds":["e1","e11"]},"exceptions":[{"text":"No bad-weather communication is due for a worker for whom, in the same calendar month, a communication was already made under art. 49, § 2, first paragraph (technical disruption), or art. 51, § 3quater, first paragraph (first day of economic unemployment), of the Act (art. 50 of the Act; exemption in force since 1 January 1999, the reference to art. 49, § 2, added from 1 October 2012).","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"On the first day of actual suspension due to bad weather in each calendar month, or the working day that follows.","evidenceIds":["e1"]},{"text":"Alternatively, if the employer knows with certainty that the contract will actually be suspended, on the working day before that first day.","evidenceIds":["e2"]},{"text":"The timing wording results from the amendment by royal decree of 3 February 2014, in force 23 March 2014.","evidenceIds":["e10"]}],"quantities":[{"text":"Data to communicate: employer name, address and enterprise number; worker's name, first name and social security identification number; first day of suspension in the month; full address of the place where the worker would normally have worked that day; nature of the bad weather at that moment; nature of the work in progress; reason why the work is impossible given the weather and the work.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]}],"limitations":["Archived Justel consolidation updated to 20 July 2016; later amendments (if any) and the current RVA electronic form were not verified.","For Flie: site address and planned work can prefill a draft, but the communication is sent by the employer through RVA's channel; no filing or eligibility decision may be implied. PC 124-specific rules (bad-weather wages, notification to workers) are separate.","Art. 50 of the Act of 3 July 1978 read in the archived Justel consolidation (employment-contracts-act-1978, text updated to 15 June 2026); section signs are damaged in the extraction, so quotes stop before them. Not claimed here: the last paragraph of art. 50 (an employer that does not comply with the third paragraph pays the normal wage for the days actually suspended; on late compliance only for the period before the communication).","Not in force: art. 50 also requires the employer to state in the communication whether it has a training plan under art. 51ter; the Justel note gives that sentence (Act of 27 December 2012) an undetermined entry into force ('onbepaald').","The electronic communication may be replaced by a registered letter or fax in the three cases of art. 3 of the same royal decree (record lk-c7485b53-e114-4f85-a32a-6d1af727f898).","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b), art. 50 of the Act was read and its monthly exemption added as an exception (no bad-weather communication where a technical-disruption or economic first-day communication was already made for the worker in the same month); the statutory duty of art. 50, third paragraph, is now cited as evidence.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e10"],"note":"Latest start among the quoted parts: the amendment of the royal decree of 14 November 2011 on RVA communications by art. 2 of the royal decree of 3 February 2014, in force on 23 March 2014. The exemption it refers to dates from 1 October 2012. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5773e314-e4ff-483e-a247-4d7e4060ecfb

- inputSha256: `a22a62f66c6d14e07d248cc78755700bb43b5bef9dea442fd27fd1f7de7ccd31`
- dependencyDigests: `{}`
- passages: rva-communications-royal-decree-2011/p-2f9920b1d692f59a3ec504fc (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb","kind":"deadline","title":"Royal decree 14 November 2011 art. 1: RVA communication of temporary unemployment for technical disruption on the first day of actual suspension each month after the seven-day period","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49,"},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49,"},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;"},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"de aard van de technische stoornis."},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;"},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;"},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51,"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012"},{"id":"e14","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>"}],"actor":{"text":"The employer whose workers' employment contracts are suspended because of a technical disruption in the undertaking (art. 49 of the Act of 3 July 1978); the communication is the one required by art. 49, § 2, first paragraph, of that Act.","evidenceIds":["e1","e9"]},"action":{"text":"Communicates electronically to the National Employment Office (RVA) the first day of actual suspension for technical disruption in each calendar month (art. 49, § 2, first paragraph, of the Act); art. 1 of the royal decree of 14 November 2011 sets when the communication is made and what it contains.","evidenceIds":["e9","e1"]},"conditions":[{"text":"The seven-day period after which this communication is due is the period of art. 49, § 1, first paragraph, of the Act: for seven days from the date of the technical disruption the worker keeps the right to the normal wage.","evidenceIds":["e12","e1"]},{"text":"For the first month of unemployment due to technical disruption, this communication can also count as the communication under art. 49, § 1, fifth paragraph, of the Act.","evidenceIds":["e3"]},{"text":"If the employer does not make the communication, or makes it late, art. 49, § 2, last paragraph, of the Act applies the wage consequence of art. 49, § 1, seventh paragraph; that consequence is outside this record (see the limitations).","evidenceIds":["e11"]}],"exceptions":[{"text":"No communication under art. 49, § 2, is due for a worker for whom, in the same calendar month, a communication was already made under art. 50, third paragraph (bad weather), or art. 51, § 3quater, first paragraph (first day of economic unemployment), of the Act.","evidenceIds":["e10"]}],"timing":[{"text":"On the first day of actual suspension after the seven-day period of art. 49, § 1, first paragraph, in each calendar month, or the working day that follows; or, if the suspension is certain, the working day before that first day.","evidenceIds":["e1","e2"]},{"text":"Art. 49, § 2, of the Act is in force since 1 October 2012; the first paragraph of art. 1 of the royal decree has its present wording ('werkdag', working day) since 23 March 2014.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"The communication states: (1) the name, address and enterprise number of the employer or undertaking; (2) the name, first name and social security identification number of the worker; (3) the first day in the month on which the contract is suspended for technical disruption, where applicable after the seven-day period; (4) the full address of the place where the worker would normally have worked that day; (5) the nature of the technical disruption.","evidenceIds":["e6","e7","e8","e4","e5"]}],"limitations":["Royal decree read in the archived Justel consolidation updated to 20 July 2016; later amendments not verified. Art. 49 of the Act of 3 July 1978 read in the archived Justel consolidation (employment-contracts-act-1978, text updated to 15 June 2026); section signs are damaged in the extraction, so quotes stop before them.","Not claimed here: the wage consequence. Art. 49, § 2, last paragraph, refers to § 1, seventh paragraph; in the archived consolidation the paragraph of § 1 on missing or late communication formalities obliges the employer to pay the normal wage for six days from the first day of unemployment, but the paragraph count of § 1 in the consolidation (amended several times) was not verified, so the cross-reference is left to a record on art. 49, § 1.","Not in force: art. 49, § 2, also requires the employer to state in the communication whether it has a training plan under art. 51ter; the Justel note gives that sentence (Act of 27 December 2012) an undetermined entry into force ('onbepaald').","The electronic communication may be replaced by a registered letter or fax in the three cases of art. 3 of the same royal decree (record lk-c7485b53-e114-4f85-a32a-6d1af727f898).","For Flie: Flie does not send this communication; a draft of the data items could be prepared for the employer, without implying that RVA received it.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b), art. 49 of the Act was read: the statutory basis (art. 49, § 2, first paragraph), the monthly exemption where a bad-weather or economic first-day communication was already made for the worker in the same month, and the cross-reference to the wage consequence were added; all five data items of art. 1 are now listed; the stale 'art. 49 not read' limitation was replaced.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e14"],"note":"Latest start among the quoted parts: the amendment of the royal decree of 14 November 2011 on RVA communications by art. 1 of the royal decree of 3 February 2014, in force on 23 March 2014. Art. 49 § 2 of the Employment Contracts Act stands in its wording from 1 October 2012. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9

- inputSha256: `192a6dbb66055a8042f9a3fc3847db53495cb97cb51f354da6ece242bf504eff`
- dependencyDigests: `{}`
- passages: rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context), rva-communications-royal-decree-2011/p-713c6184f191a935599c90f4 (context), rva-communications-royal-decree-2011/p-7207acb34779fd684049f3ff (cited), rva-communications-royal-decree-2011/p-edad90725cd8ffb85a807f43 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9","kind":"obligation","title":"Royal decree of 14 November 2011, art. 2, first and second paragraphs: the employer makes the electronic temporary-unemployment communications of arts. 49, 50, 51 and 77/4 of the Act of 3 July 1978 by completing RVA's electronic form at the electronic address set by RVA's management committee, with an identification procedure that identifies and authenticates the employer with certainty; registered letter or fax only in the three cases of art. 3","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49,"},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"3quater, eerste lid, en 77/4,"},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomit"},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomit"},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"die moet toelaten dat de werkgever met zekerheid wordt ge"},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier."},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres."},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :"},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e10","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is."},{"id":"e11","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht."},{"id":"e12","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"wordt een faxbericht gelijkgesteld met een ter post aangetekende brief."},{"id":"e13","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e14","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"},{"id":"e15","sourceId":"rva-communications-royal-decree-2011","passageId":"p-7207acb34779fd684049f3ff","quote":"Inwerkingtreding : 30 november 2011"},{"id":"e16","sourceId":"rva-communications-royal-decree-2011","passageId":"p-7207acb34779fd684049f3ff","quote":"(NOTA : Raadpleging van vroegere versies vanaf 30-11-2011 en tekstbijwerking tot 20-07-2016)"}],"actor":{"text":"The employer making an electronic communication to the National Employment Office (RVA) under art. 49 (§ 1, fourth and fifth paragraphs, and § 2, first paragraph), art. 50, third paragraph, art. 51 (§ 1, third paragraph, § 2, fifth paragraph, and § 3quater, first paragraph) or art. 77/4 (§ 1, fifth paragraph, and § 1/1, first paragraph) of the Act of 3 July 1978.","evidenceIds":["e1","e2"]},"action":{"text":"Makes the communication using the electronic address set for it by RVA's management committee and the identification procedure accepted there, which must allow the employer to be identified and authenticated with certainty, by completing an electronic form whose content RVA's management committee sets, taking account of the data the Act requires; the form is made available at that electronic address.","evidenceIds":["e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Under art. 3 of the same decree the electronic communication may be replaced by a registered letter to the RVA unemployment office of the place where the undertaking is established (a fax counts as a registered letter) in three cases: the first communication following a suspension of the contract; a period of exemption from electronic communication granted by the office director; technical problems, proved in the letter. Details and the 24-month look-back are in record lk-c7485b53-e114-4f85-a32a-6d1af727f898.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"The decree is in force since 30 November 2011; the list of communications in the first paragraph was amended with effect from 1 October 2012 and extended to art. 51, § 3quater, and art. 77/4 from 1 August 2016; the archived text is updated to 20 July 2016.","evidenceIds":["e15","e16","e13","e14"]}],"limitations":["Royal decree of 14 November 2011 read in the archived Justel consolidation (rva-communications-royal-decree-2011, text updated to 20 July 2016); later amendments not verified. Section signs and some accented letters are damaged in the extraction, so quotes stop before them.","The address and identification sentence is quoted in fragments because of damaged characters; the omitted words ('van de Rijksdienst voor Arbeidsvoorziening', 'geïdentificeerd en geauthentificeerd') were read in the extraction. The current address and form (the social security portal's online service or batch channel, per guidance) are not set by the decree.","For Flie: Flie does not make these communications; it must not claim one was made without RVA's receipt (record lk-ddb185c0-fea7-4fde-9939-03ca5eafba81).","LR5 improvement 2026-12-16: split from the compound record lk-5faf40a4-f323-467b-9632-b78afd09f78b (art. 2 of the royal decree of 14 November 2011), which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found joined an employer duty with RVA duties; this record holds one of them. Quotations re-checked against the archived text; the original keeps its text and history. This record: the employer's electronic communication through RVA's address, identification procedure and form (art. 2, first and second paragraphs), with the art. 3 alternative.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5faf40a4-f323-467b-9632-b78afd09f78b","evidenceIds":["e6"],"note":"Atomic successor: employer duty to communicate through RVA's electronic address, identification procedure and form (art. 2, first and second paragraphs)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e14"],"note":"Start of the current scope of the royal decree of 14 November 2011 on RVA communications: art. 2 was last amended by art. 5 of the royal decree of 12 July 2016, in force on 1 August 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7485b53-e114-4f85-a32a-6d1af727f898

- inputSha256: `faea3c30352c9cb066bae307aa6ca0fd9c375bc8153457a1e7844d1d01a6fc67`
- dependencyDigests: `{}`
- passages: rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context), rva-temporary-unemployment-electronic-communication/p-5a1e5dc2b3996a89d0b84e31 (context), rva-temporary-unemployment-electronic-communication/p-9b28b09a7b7649dae4b80ae2 (cited), rva-temporary-unemployment-electronic-communication/p-6dd9e315468013acf0b11661 (cited), rva-temporary-unemployment-electronic-communication/p-2aea03c43ccae46db27f9e11 (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7485b53-e114-4f85-a32a-6d1af727f898","kind":"exception","title":"Royal decree 14 November 2011 art. 3: RVA communication by registered letter (or fax) instead of electronically in three cases","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is"},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum"},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige"},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht."},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer."},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"wordt een faxbericht gelijkgesteld met een ter post aangetekende brief."},{"id":"e8","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-9b28b09a7b7649dae4b80ae2","quote":"In de volgende drie gevallen mag u de elektronische mededeling vervangen door een aangetekende brief gericht aan het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd:"},{"id":"e9","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-6dd9e315468013acf0b11661","quote":"Bij ontvangst van uw mededeling per aangetekend schrijven zal het werkloosheidsbureau van de RVA u een brief sturen met informatie over de verplichting om de mededeling elektronisch te verrichten"},{"id":"e10","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"}],"actor":{"text":"The employer that would otherwise communicate electronically under art. 2, first paragraph.","evidenceIds":["e1"]},"action":{"text":"May replace the electronic communication by a registered letter to the RVA unemployment office of the place where the undertaking is established; a fax counts as a registered letter.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Case 1: it is the first communication following a suspension of the contract; communications sent outside the preceding 24 months (date to date) are disregarded.","evidenceIds":["e2","e3"]},{"text":"Case 2: during an exemption from electronic communication granted by the director of the unemployment office, for 24 months, when the employer shows it lacks the necessary computerised means (renewable on a new request).","evidenceIds":["e4"]},{"text":"Case 3: technical problems prevent electronic communication, with proof attached to the registered letter.","evidenceIds":["e5"]},{"text":"The registered letter must also state the employer's name, address and enterprise number.","evidenceIds":["e6"]},{"text":"Current RVA practice (page E53, INSTRUCTION, update of 20 September 2024): the registered-letter fallback still exists in the same three cases; after a first communication by registered letter the office writes to the employer about the duty to communicate electronically. E53 does not mention fax.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"24-month look-back for the first-communication case; 24-month duration of the director's exemption.","evidenceIds":["e3","e4"]}],"limitations":["Archived consolidation updated to 20 July 2016; a later amendment of the decree was not checked. RVA page E53 (guidance, update of 20 September 2024) shows the registered-letter fallback still applied in RVA practice; whether fax is still accepted in practice is not shown by E53.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule.","Follow-up 2026-12-10: RVA page E53 (rva-temporary-unemployment-electronic-communication, INSTRUCTION) is now archived and read; it partly resolves the former limitation on whether the paper fallback still exists (yes, by registered letter, per guidance). Fax remains confirmed only by the decree and leaflet E21."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e10"],"note":"The rule applies to the communications listed in art. 2 of the royal decree of 14 November 2011 on RVA communications, a list last amended by art. 5 of the royal decree of 12 July 2016, in force on 1 August 2016. The wording of art. 3 itself dates from 1 October 2012 or, for unamended parts, 30 November 2011. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d6a44ed3-1936-40d0-b681-4ada2c11469c

- inputSha256: `e117ee9e997f7159b4556c1e1becabd137cd724a8f0e77b0977269e8da4a9ce9`
- dependencyDigests: `{}`
- passages: rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (context), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (cited), rva-communications-royal-decree-2011/p-c2b4a63e0c2d0bf2160597fc (context), socialsecurity-temporary-unemployment-application-about/p-2d9eda2380390bbf5bbf14fb (context), socialsecurity-temporary-unemployment-application-about/p-a5753c657a672bea6fa677c7 (cited), socialsecurity-temporary-unemployment-application-about/p-b77aa3e2a1ccc5d0c6f311c6 (context), rva-infosheet-e21-construction-economic-causes/p-df4125aab0e21d5fca4f23e9 (context), rva-infosheet-e21-construction-economic-causes/p-01a6584d7b2c5399bc6bfdbb (cited), rva-infosheet-e21-construction-economic-causes/p-8a7bd96d43fa2dc0e29d245f (context), rva-infosheet-e21-construction-economic-causes/p-a6f199ef465ac7dab5c0c951 (context), rva-infosheet-e21-construction-economic-causes/p-bdd25333dcb1e2e038f7fce3 (cited), rva-infosheet-e21-construction-economic-causes/p-6168bb8b8fde9df59a521ba9 (context), rva-infosheet-e21-construction-economic-causes/p-bee40374eae31705453c6eef (context), rva-infosheet-e21-construction-economic-causes/p-3ea5fb3808ad512fe6d6ee5b (cited), rva-infosheet-e21-construction-economic-causes/p-69c96aa6378c10ec3c0517a3 (context), rva-temporary-unemployment-electronic-communication/p-96d91d7f23590f907fd8068e (context), rva-temporary-unemployment-electronic-communication/p-5a1e5dc2b3996a89d0b84e31 (cited), rva-temporary-unemployment-electronic-communication/p-9b28b09a7b7649dae4b80ae2 (context), rva-temporary-unemployment-electronic-communication/p-4fc6a66836e3d7c504111b6f (context), rva-temporary-unemployment-electronic-communication/p-eafef34c59b4076e9712c491 (cited), rva-temporary-unemployment-electronic-communication/p-7a4cc34a52d574f644e79f51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6a44ed3-1936-40d0-b681-4ada2c11469c","kind":"deadline","title":"Royal decree of 14 November 2011, art. 1ter, third paragraph: the employer may cancel the monthly first-day communication for economic unemployment only between the fifth working day before the first day of actual suspension and the working day after it; the portal's 15th of the following month is guidance on what the application accepts","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt."},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-0eddaaf67c2a9466f937f0ee","quote":"De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e4","sourceId":"socialsecurity-temporary-unemployment-application-about","passageId":"p-a5753c657a672bea6fa677c7","quote":"En cas de communication pour intempéries ou de communication du premier jour de chômage effectif pour causes économiques, une modification ou une annulation est possible jusqu’au 15ème jour du mois suivant le mois au cours duquel survient le premier jour de chômage."},{"id":"e5","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-01a6584d7b2c5399bc6bfdbb","quote":"De wet voorziet dat dit moet gebeuren ten laatste de werkdag volgend op de dag die als eerste effectieve werkloosheidsdag is meegedeeld aan de RVA."},{"id":"e6","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-01a6584d7b2c5399bc6bfdbb","quote":"De elektronische toepassing laat toe dat de mededeling na deze datum kan geannuleerd worden. Met deze annulatie wordt evenwel geen rekening gehouden indien blijkt dat de werkgever ter kwader trouw is of de annulaties een repetitief karakter vertonen."},{"id":"e7","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-bdd25333dcb1e2e038f7fce3","quote":"Indien nodig kunt u de mededeling van de 1ste effectieve dag annuleren binnen een termijn lopend van de 5de werkdag voorafgaand aan de vermelde 1ste effectieve dag en de werkdag die erop volgt"},{"id":"e8","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-3ea5fb3808ad512fe6d6ee5b","quote":"Laatste update : 18.03.2025"},{"id":"e9","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-5a1e5dc2b3996a89d0b84e31","quote":"Indien nodig, kunt u een elektronische mededeling annuleren of wijzigen."},{"id":"e10","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-eafef34c59b4076e9712c491","quote":"Laatste update : 20.09.2024"}],"actor":{"text":"The employer that made the communication of the first day of actual suspension for lack of work for economic reasons (art. 1ter of the royal decree; art. 51, § 3quater, first paragraph, of the Act of 3 July 1978).","evidenceIds":["e1"]},"action":{"text":"May cancel that communication, where applicable, within a period running from the fifth working day before the first day of actual suspension to the working day after that first day (art. 1ter, third paragraph); the cancellation is made in the manner of arts. 2 and 3 (electronically, or by registered letter or fax in the art. 3 cases) (art. 3bis).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Guidance (RVA leaflet E21 for construction, economic reasons, last update 18 March 2025; not law): an employer who sent the communication by mistake must cancel it as soon as possible and, 'as the law provides', at the latest on the working day after the day communicated as the first actual unemployment day; the leaflet gives the same window as the decree. The electronic application accepts a later cancellation, but it is not taken into account where the employer is in bad faith or the cancellations are repetitive.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Guidance (social security portal, not law): a communication of the first day of economic unemployment can be modified or cancelled until the 15th of the month after the month of the first unemployment day. Read with E21, this is what the application accepts, not the legal period.","evidenceIds":["e4"]},{"text":"Guidance (RVA page E53, last update 20 September 2024; not law): an electronic communication can be cancelled or changed where needed; no period is given.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Third paragraph of art. 1ter and art. 3bis in force since 23 March 2014 (royal decree of 3 February 2014).","evidenceIds":["e3"]}],"limitations":["Royal decree of 14 November 2011 read in the archived Justel consolidation (rva-communications-royal-decree-2011, text updated to 20 July 2016); later amendments not verified.","Social security portal page 'À propos du chômage temporaire' (socialsecurity-temporary-unemployment-application-about, French, archived; INSTRUCTION, not law); its publication date and currency were not verified.","Default under D-047877e9: the decree's window is the legal instrument in force and is the default; the portal's 15th of the following month is guidance on the tool and does not change it. Whether RVA accepts a later cancellation in a given case is RVA practice described by E21 (bad faith, repetition), not a legal period.","Overlap: record lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35 states art. 1ter as a whole, including this window.","LR5 improvement 2026-12-16: split from the compound record lk-63945f78-47ed-4a7e-9ada-9d76aeb107b2, which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found bundled separate rules (channel, cancellation and modification periods per communication type, start-date bar, strike and agency-worker communications) led by portal guidance although the binding texts are archived; this record holds one of them. Quotations re-checked against the archived texts; the original keeps its text and history. This record: cancellation of the economic first-day communication (decree leads; portal, E21 and E53 as guidance).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-63945f78-47ed-4a7e-9ada-9d76aeb107b2","evidenceIds":["e1"],"note":"Atomic successor: cancellation window of the economic first-day communication (art. 1ter, third paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e3"],"note":"The amendment note under article 1ter of the Royal Decree of 14 November 2011 gives 23 March 2014 (Royal Decree of 3 February 2014, article 3). The portal and leaflet guidance cited is undated. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ddb185c0-fea7-4fde-9939-03ca5eafba81

- inputSha256: `eed667bdcd76b9f90991ad1f9e744afc154344649b315ba857d6c00b916882f1`
- dependencyDigests: `{}`
- passages: rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (context), rva-communications-royal-decree-2011/p-713c6184f191a935599c90f4 (context), rva-communications-royal-decree-2011/p-7207acb34779fd684049f3ff (cited), rva-communications-royal-decree-2011/p-edad90725cd8ffb85a807f43 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddb185c0-fea7-4fde-9939-03ca5eafba81","kind":"obligation","title":"Royal decree of 14 November 2011, art. 2, fourth paragraph: for each electronic temporary-unemployment communication the employer receives an electronic receipt with the date, the content and a unique communication number that can prove to the unemployment insurance bodies that the communication was made for the worker","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht."},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49,"},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-7207acb34779fd684049f3ff","quote":"Inwerkingtreding : 30 november 2011"},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-7207acb34779fd684049f3ff","quote":"(NOTA : Raadpleging van vroegere versies vanaf 30-11-2011 en tekstbijwerking tot 20-07-2016)"},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"}],"actor":{"text":"The National Employment Office (RVA) system receiving an electronic communication under art. 2 of the decree; the employer is the recipient of the receipt.","evidenceIds":["e1","e2"]},"action":{"text":"For each electronic communication the employer receives an electronic receipt stating the date on which the communication was made, its content and a unique communication number.","evidenceIds":["e1"]},"timing":[{"text":"Part of the decree as in force since 30 November 2011; the consolidation shows no amendment of this paragraph.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"The unique communication number can be used to show the institutions competent for unemployment insurance that the communication was made for the worker concerned.","evidenceIds":["e1"]}],"limitations":["Royal decree of 14 November 2011 read in the archived Justel consolidation (rva-communications-royal-decree-2011, text updated to 20 July 2016); later amendments not verified. Section signs and some accented letters are damaged in the extraction, so quotes stop before them.","A communication by registered letter or fax under art. 3 is not covered by this receipt rule.","For Flie: storing the RVA communication number as evidence of a communication the employer made is a product idea; Flie must not claim a communication succeeded without RVA's receipt.","LR5 improvement 2026-12-16: split from the compound record lk-5faf40a4-f323-467b-9632-b78afd09f78b (art. 2 of the royal decree of 14 November 2011), which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found joined an employer duty with RVA duties; this record holds one of them. Quotations re-checked against the archived text; the original keeps its text and history. This record: the electronic receipt (art. 2, fourth paragraph).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5faf40a4-f323-467b-9632-b78afd09f78b","evidenceIds":["e1"],"note":"Atomic successor: electronic receipt with date, content and unique communication number (art. 2, fourth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e5"],"note":"The rule applies to the communications listed in art. 2 of the royal decree of 14 November 2011 on RVA communications, a list last amended by art. 5 of the royal decree of 12 July 2016, in force on 1 August 2016. The quoted paragraph itself has not been amended since 30 November 2011, for the communications then listed. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-31cb6313-9bcf-4014-a376-e54a1fa8383d

- inputSha256: `df2e3a54a7c2cd670d3df0decc951c3ec755f867f3336c09964bbe199b809d10`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-f54da206ca9853b954ccb77b (context), rva-infoblad-e21-construction-economic/p-8e365ffeb9fcee294e3099d9 (cited), rva-infoblad-e21-construction-economic/p-f5d704cd7d3c28466829bd67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31cb6313-9bcf-4014-a376-e54a1fa8383d","kind":"financial","title":"RVA E21 guidance: consequences of temporary unemployment without a valid economic suspension","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-8e365ffeb9fcee294e3099d9","quote":"In dergelijk geval bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-8e365ffeb9fcee294e3099d9","quote":"U moet in dergelijk geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-8e365ffeb9fcee294e3099d9","quote":"U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-8e365ffeb9fcee294e3099d9","quote":"Deze werkwijze is van toepassing op de ten onrechte betaalde uitkeringen die betrekking hebben op de periode vanaf 1 juli 2022."}],"actor":{"text":"Employer that placed workers in temporary unemployment without a valid suspension for lack of work on economic grounds (RVA guidance).","evidenceIds":["e1"]},"action":{"text":"According to the RVA guidance (INSTRUCTION), must pay the normal wage for the days not validly suspended and repay the gross amount of wrongly paid benefits to the RVA.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The employer may withhold the net amount of the wrongly paid benefits from the net wage owed to the workers.","evidenceIds":["e3"]}],"timing":[{"text":"Applies to wrongly paid benefits relating to the period from 1 July 2022.","evidenceIds":["e4"]}],"limitations":["INSTRUCTION source: RVA/ONEM employer information leaflet E21 on temporary unemployment for economic reasons in construction (archived page, update of 18 March 2025). It is administrative guidance describing RVA practice, not legislation; it does not override the underlying law (Art. 51 of the Employment Contracts Act of 3 July 1978, the royal decree of 25 November 1991 and the PC 124 royal decree of 30 July 2010), which was not re-read for this proposition.","The legal basis of the repayment mechanism was not identified or verified.","The current version of the leaflet, later RVA updates, effective dates and the current consolidated legal provisions were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e4"],"note":"RVA leaflet E21 itself says that this working method applies to undue benefits relating to the period from 1 July 2022. This is the start date of the RVA practice, not of a statute; the wage duty in the Act of 3 July 1978 may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d28c40c-fb08-471c-a91c-e85842a4da96

- inputSha256: `9c9e0af28c020d725b77619405481e59a511a3e914ecc495a3657e10725b1a3d`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-1227ba34fd1e606b27a14da0 (context), rva-infoblad-e21-construction-economic/p-721501c151b1ae1bc1e0eba2 (cited), rva-infoblad-e21-construction-economic/p-542663dd427f5ca786dac4aa (cited), rva-infoblad-e21-construction-economic/p-952318851cef910f43b921f3 (context), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d28c40c-fb08-471c-a91c-e85842a4da96","kind":"threshold","title":"PC 124 economic temporary unemployment, partial work (royal decree of 30 July 2010 art. 4): at most three months where fewer than three working days a week or less than one working week in two are worked, at most four weeks where the worked week then has fewer than two working days, and no maximum where at least three days a week or one week in two are worked (the employer sets the duration in the notice); RVA E21's 12-month end date is guidance, not law","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-721501c151b1ae1bc1e0eba2","quote":"maximum 3 maanden, indien u minder dan 3 arbeidsdagen per week voorziet of minder dan één arbeidsweek op twee (in de elektronische mededeling wordt dit 'grote' schorsing genoemd);"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-721501c151b1ae1bc1e0eba2","quote":"In dit geval voorziet de reglementering geen maximumduur, maar de regeling kan echter niet worden ingevoerd voor onbepaalde duur. Er moet steeds een einddatum worden vermeld met een maximum van 12 maanden."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"(minstens 2 arbeidsdagen)"},{"id":"e4","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan"},{"id":"e5","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving."},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."}],"actor":{"text":"Employer of manual workers in an undertaking under PC 124 that introduces a partial-work regime for lack of work for economic reasons.","evidenceIds":["e4","e7"]},"action":{"text":"May introduce the partial-work regime only within the maximum duration that art. 4 of the decree sets for the number of working days the regime keeps.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"Scope and time: the decree applies to employers and manual workers of undertakings under PC 124 (art. 1) and is in force from 3 September 2010 (art. 6).","evidenceIds":["e7","e8"]},{"text":"The duration counted is the duration the employer states in its notice (art. 51, § 6, first paragraph, of the Act).","evidenceIds":["e9"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): calls the regime of fewer than three days a week or less than one week in two the 'grote schorsing' (maximum three months; its table adds 'at least 2 working days') and the regime with more working days the 'kleine schorsing'; for the latter it says the rules set no maximum but requires an end date of at most 12 months and no open-ended regime.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Fewer than three working days a week or less than one working week in two: maximum three months (art. 4, first paragraph).","evidenceIds":["e4"]},{"text":"Less than one working week in two where the worked week has fewer than two working days: maximum four weeks (art. 4, third paragraph).","evidenceIds":["e5"]},{"text":"At least three working days a week or one working week in two: no maximum duration; the employer freely sets the duration in the prior notice (art. 4, fourth paragraph).","evidenceIds":["e6"]},{"text":"Law: beyond the duration limits set by or under art. 51 or notified by the employer, the normal wage is due for the period that exceeds them (art. 51, § 7, second paragraph, of the Act).","evidenceIds":["e10","e11"]}],"limitations":["Binding text leads: arts. 1, 3, 4 and 6 of the royal decree of 30 July 2010 for PC 124 (pc124-economic-unemployment-royal-decree-2010, Justel), adopted under art. 51, § 1, of the Act of 3 July 1978, and art. 51, §§ 6 and 7, of that Act (employment-contracts-act-1978, Justel consolidated text; section signs are damaged in the extraction, so quotations stop before them). RVA/ONEM leaflet E21 (update of 18 March 2025) is administrative guidance; it is cited only in claims labelled as guidance and never leads.","Conflict between law and guidance on the 'kleine schorsing': art. 4, fourth paragraph, of the decree sets no maximum and lets the employer set the duration, while leaflet E21 requires an end date at most 12 months away ('12 maanden (RVA)' in its table). Under D-047877e9 the instrument in force is the default (no maximum); the 12-month end date is RVA practice and is never presented as a legal limit. The conflict is already recorded as row 39 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (company value, only if Flie warns on the length of a planned scheme).","After three months a full working week of full work must precede a new partial-work regime: lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191. Full-suspension maximum: lk-51173459-3ec8-4572-ac17-b547efa129d2. Related decree record: lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-d5bf8b16-64fd-4d91-8f72-00ac314d44d4 (partial-work part) after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led and stated its 12-month end date as a limit although art. 4 of the royal decree of 30 July 2010 sets no maximum; rebuilt on art. 4 (with the four-week limit of its third paragraph as a quantity), the 12-month end date kept only as labelled guidance."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d5bf8b16-64fd-4d91-8f72-00ac314d44d4","evidenceIds":["e4","e6"],"note":"Partial-work durations of the compound original, now led by art. 4 of the royal decree of 30 July 2010."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e8"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. The parts of art. 51 of the Employment Contracts Act of 3 July 1978 quoted here have no later marker. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-46324cef-6b91-4dcf-a04c-cf2e72078f71

- inputSha256: `1871621ac948b06b1eb31e1f9e71fb3fd3ddea65183afe49ec923d7ca2a63d5b`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-cc9f4cdbf33852efefc37292 (context), rva-infoblad-e21-construction-economic/p-b32c028bee5ade25dd75966d (cited), rva-infoblad-e21-construction-economic/p-f14f9e3c41b72a728682eb51 (cited), rva-infoblad-e21-construction-economic/p-fecb8f4028c1505df531d50f (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (cited), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46324cef-6b91-4dcf-a04c-cf2e72078f71","kind":"obligation","title":"PC 124 royal decree of 30 July 2010, arts. 2 and 5: notice of economic unemployment to construction manual workers by posting when all workers of the undertaking or a site are affected, by a written document handed to each worker when only some are, stating the start date, the end date and the unemployment dates; RVA leaflet E21 (guidance) on electronic notice and further particulars","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-b32c028bee5ade25dd75966d","quote":"Door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming of door een individuele kennisgeving verstuurd naar de werkloos gestelde arbeiders."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-b32c028bee5ade25dd75966d","quote":"Zowel een elektronische collectieve kennisgeving (vb. via Intranet) als een elektronische individuele kennisgeving (vb. via sms of mail) kunnen worden gebruikt als alternatief voor respectievelijk de aanplakking of de geschreven individuele kennisgeving, op voorwaarde dat de elektronische kennisgevingen dezelfde waarborgen bieden en voldoende verstaanbaar en toegankelijk zijn."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f14f9e3c41b72a728682eb51","quote":"de identiteit van de werknemers die u werkloos stelt (naam, voornaam);"},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f14f9e3c41b72a728682eb51","quote":"het aantal werkloosheidsdagen en data waarop elke werknemer werkloos zal zijn;"},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f14f9e3c41b72a728682eb51","quote":"de begindatum en het einde van de regeling."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld."},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen."},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan"},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-7a3402840c7199f4b1e01110","quote":"vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn."},{"id":"e11","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn;"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Bij ontstentenis van de bij"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"}],"actor":{"text":"The employer of an undertaking under the Joint Committee for construction (PC 124) that fully suspends manual workers' contracts or introduces a partial-work regime for lack of work for economic reasons (royal decree of 30 July 2010, arts. 1 and 2).","evidenceIds":["e8","e9"]},"action":{"text":"Gives the notice by posting a notice when all manual workers of the undertaking or of a building site are made unemployed collectively, or by handing a written document to the worker when only part of the workers of the undertaking or of a given site are made unemployed; the document is sent by post to a worker who, being absent with good reason, could not see the notice or receive the document (art. 2, first and second paragraphs).","evidenceIds":["e9","e6","e7"]},"conditions":[{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): the leaflet presents posting and individual notice as alternatives, the individual notice being meant mainly for workers absent at the time of posting. The decree ties the form to the situation (collective: posting; partial: written document), and the decree leads.","evidenceIds":["e1"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): an electronic collective notice (e.g. intranet) or electronic individual notice (e.g. SMS or e-mail) may replace posting or the written individual notice if it offers the same guarantees and is sufficiently understandable and accessible. No binding text read provides for electronic notice.","evidenceIds":["e2"]}],"timing":[{"text":"The royal decree of 30 July 2010 is in force since 3 September 2010 (art. 6). The notice periods of art. 2, third and fourth paragraphs, are in record lk-742b6ea0-c85c-451b-a551-3b5b56f56587.","evidenceIds":["e11"]}],"quantities":[{"text":"Law: the notice states the date on which the full suspension or partial-work regime starts, the date on which it ends, and the dates on which the workers will be unemployed (art. 5 of the royal decree, applying art. 51, § 1, fifth paragraph, of the Act).","evidenceIds":["e10"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): the leaflet also lists the identity (surname, first name) of the workers and the number of unemployment days per worker. Art. 5 of the PC 124 decree does not require these; in the Act, identity and number of days are particulars of the notice under art. 51, § 2, which applies where no royal decree under § 1 exists. For PC 124 they rest on the leaflet.","evidenceIds":["e3","e4","e5","e12","e13"]}],"limitations":["Leading text: arts. 1, 2, 5 and 6 of the PC 124 royal decree of 30 July 2010 (pc124-economic-unemployment-royal-decree-2010, Justel text as published, in force 3 September 2010; later amendments not verified) and art. 51, §§ 1 and 2, of the Act of 3 July 1978 (archived Justel consolidation updated to 15 June 2026; section signs damaged in the extraction, so quotes stop before them). The RVA leaflet E21 (archived update of 18 March 2025) is administrative guidance cited only for the points labelled as guidance.","Overlap: record lk-a6280b58-3113-428d-9920-2a4757b43f3b states the same art. 2 form rule from the decree; a merge should be considered. Related records lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771, lk-8635ea07-6f3a-409a-822e-9314a02154ac and lk-742b6ea0-c85c-451b-a551-3b5b56f56587 hold the other rules of the decree.","For Flie: an electronic notice through the app would need to meet the 'same guarantees' condition, which the leaflet does not define; not verified.","The current version of the leaflet and later RVA updates were not verified.","Opus review 2026-12-10: art. 2 and art. 5 of the royal decree of 30 July 2010 read. The decree ties the form to collective or partial unemployment, which the leaflet presents as a free choice; the decree's rule was added as a condition. Art. 5 requires the start date, the end date and the dates of unemployment. (Corrected 2026-12-16: that list does not agree with the leaflet's, which also names the workers' identity and the number of days.) The leaflet's acceptance of electronic notice (intranet, SMS, e-mail) is in no law text read and remains RVA practice.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b), the action is restated from art. 2 of the royal decree of 30 July 2010 (posting for collective unemployment, written document otherwise, by post for a justified absentee) instead of the leaflet's free choice; the content is stated from art. 5 (start date, end date, unemployment dates), and the leaflet's identity and number-of-days items are labelled as guidance; the scope article (art. 1) and the in-force date (art. 6) were added.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e14","e11"],"note":"Latest start among the parts stated here: the electronic notice to the RVA in art. 51 § 2 of the Employment Contracts Act of 3 July 1978 (Act of 4 July 2011, art. 7) applies from 1 October 2011. The PC 124 royal decree of 30 July 2010 itself applies from 3 September 2010 (art. 6), so an earlier wording applied before this date. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90

- inputSha256: `5c9ad2e2ba740a7760e54d90fc84a6173f9d63658b60f771ecfabcc477868dfc`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-317e39eb9ea6fd7012be9267 (context), rva-infoblad-e21-construction-economic/p-879fd3386b558db11de6aacb (cited), rva-infoblad-e21-construction-economic/p-0b94043747b83f4b4627daf4 (context), rva-infoblad-e21-construction-economic/p-6192ceebe48e6b2049b26f85 (cited), rva-infoblad-e21-construction-economic/p-adc99e681fb677fe9434cb8e (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-cb0a4d615f797411e7b73f28 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-e394a853d1b4101fa69f29bc (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-38f684ecab8236f9d7563090 (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-dc7a9dc33bbf7e97198f1e58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90","kind":"deadline","title":"Act of 3 July 1978 art. 51 § 3quater and royal decree of 14 November 2011 art. 1ter: each calendar month the employer communicates electronically to the RVA the first day of actual economic suspension of each manual worker (construction; RVA E21 practice marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-879fd3386b558db11de6aacb","quote":"Deel maandelijks aan de RVA de 1ste effectieve werkloosheidsdag van de maand mee voor elke arbeider."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6192ceebe48e6b2049b26f85","quote":"U bent vrijgesteld van die mededeling als u tijdens de betrokken kalendermaand al een mededeling hebt gedaan van een eerste effectieve dag van tijdelijke werkloosheid wegens slecht weer of technische stoornis voor de betrokken arbeider(s)."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6192ceebe48e6b2049b26f85","quote":"ofwel de eerste effectieve werkloosheidsdag;"},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6192ceebe48e6b2049b26f85","quote":"ofwel de volgende (*) werkdag;"},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6192ceebe48e6b2049b26f85","quote":"ofwel, indien u met zekerheid weet dat de arbeider werkloos zal zijn, ten vroegste de vijfde werkdag (*) die voorafgaat aan de eerste effectieve werkloosheidsdag. De elektronische toepassing aanvaardt de mededeling indien ze ten vroegste de zevende kalenderdag die voorafgaat aan de eerste effectieve werkloosheidsdag is verstuurd."},{"id":"e6","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6192ceebe48e6b2049b26f85","quote":"(*) Onder ‘werkdag’ worden alle dagen van de week verstaan met uitzondering van de zondagen, de feestdagen, de vervangende feestdagen en de brugdagen."},{"id":"e7","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6192ceebe48e6b2049b26f85","quote":"Opmerking: indien de volgende werkdag een zaterdag is, aanvaardt de RVA dat de mededeling verstuurd wordt de volgende maandag."},{"id":"e8","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6192ceebe48e6b2049b26f85","quote":"Opgelet: Het is belangrijk dat de voorafgaandelijke mededeling wordt verstuurd vóór de mededeling van de eerste effectieve werkloosheidsdag."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"},{"id":"e12","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e13","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e14","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-e394a853d1b4101fa69f29bc","quote":"wordt opgeheven."},{"id":"e15","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-38f684ecab8236f9d7563090","quote":"Op 1 oktober 2012 treden in werking :"}],"actor":{"text":"Employer whose manual workers' employment contracts are actually suspended for lack of work for economic reasons under art. 51 of the Act of 3 July 1978; in construction under the PC 124 regime of the royal decree of 30 July 2010.","evidenceIds":["e9","e1"]},"action":{"text":"Must communicate electronically and immediately to the RVA, in each calendar month and for each worker concerned, the first day of actual suspension of the contract under art. 51 (art. 51 § 3quater, first paragraph, in its wording in force from 1 October 2012). E21 states the same duty.","evidenceIds":["e9","e11","e1"]},"conditions":[{"text":"Guidance only (E21; not stated in the Act or the decree): the prior communication of the regime should be sent before the first-day communication.","evidenceIds":["e8"]}],"exceptions":[{"text":"Not required where, in the same calendar month, a communication for that worker was already made under art. 49 § 2, first paragraph (technical disruption), or art. 50, third paragraph (bad weather), of the Act (art. 51 § 3quater, third paragraph). E21 states the same exemption.","evidenceIds":["e10","e2"]}],"timing":[{"text":"Art. 1ter, first paragraph, of the royal decree of 14 November 2011 (wording of the royal decree of 3 February 2014, in force 23 March 2014): on the first day of actual suspension in the calendar month or on the following working day, or, where the employer knows for certain that the contract will actually be suspended, at the earliest on the fifth working day before that first day. E21 gives the same three options.","evidenceIds":["e12","e13","e3","e4","e5"]},{"text":"Guidance only (E21): 'working day' means every day except Sundays, public holidays, substitute holidays and bridge days (the archived decree does not define it); where the next working day is a Saturday the RVA accepts sending on the following Monday; the electronic application accepts the communication from the seventh calendar day before the first day.","evidenceIds":["e5","e6","e7"]},{"text":"Since 1 October 2012 this general rule applies to construction as well: on that date the current wording of § 3quater entered into force and the PC 124 royal decree of 13 March 2011 on communicating the first day of actual suspension was repealed (royal decree of 20 September 2012, arts. 6 and 7).","evidenceIds":["e11","e14","e15"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Special timing for part-time workers with fixed days (examples in the leaflet) was not recorded as a separate claim.","For Flie: this communication depends on actual first unemployment day per worker per month; a frontend reminder could help but Flie must not claim the filing was made unless confirmed by the authoritative service.","Binding texts read: art. 51 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026) and art. 1ter of the royal decree of 14 November 2011 (consolidated text updated to 20 July 2016; later amendments, if any, not archived). The decree's own consolidated version was not checked against a newer Justel update.","The second paragraph of § 3quater (the communication states whether a training plan under art. 51ter exists) carries the amendment note of the Act of 27 December 2012 with entry into force 'onbepaald' (not fixed) and is not recorded as a requirement. The PC 124 royal decree of 13 March 2011 on the communication of the first day was repealed with effect from 1 October 2012 (royal decree of 20 September 2012, arts. 6 and 7).","The wage consequence of a missing, late or premature communication (art. 51 § 7, third and fourth paragraphs) is recorded in lk-a01e8745-ac82-4101-b703-db2c69ea38d9 and lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, and art. 1ter itself in lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35; not restated here.","LR5 improvement 2026-12-16: rebuilt on the binding text after two blind Opus reviews (run-lr5-opus-w14-955a-a and -b): art. 51 § 3quater of the Act and art. 1ter of the royal decree of 14 November 2011 now lead the duty, exemption and timing; the leaflet's working-day definition, Saturday tolerance, seven-day acceptance and ordering are marked as guidance; the stale limitation that the law was not re-read is removed.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e13","e11"],"note":"Latest start of the parts: the first paragraph of art. 1ter of the royal decree of 14 November 2011 has its present wording from 23 March 2014 (royal decree of 3 February 2014, art. 3). Art. 51, § 3quater of the Act of 3 July 1978 carries a marker of 1 October 2012, and an earlier version of the monthly duty applied from then."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-51173459-3ec8-4572-ac17-b547efa129d2

- inputSha256: `565bec308a04b0703736e7584702ee0a3163d5d7defa2f761010db31b88092e9`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-1227ba34fd1e606b27a14da0 (context), rva-infoblad-e21-construction-economic/p-721501c151b1ae1bc1e0eba2 (cited), rva-infoblad-e21-construction-economic/p-542663dd427f5ca786dac4aa (cited), rva-infoblad-e21-construction-economic/p-952318851cef910f43b921f3 (context), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (cited), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51173459-3ec8-4572-ac17-b547efa129d2","kind":"threshold","title":"PC 124 economic temporary unemployment, full suspension (royal decree of 30 July 2010 art. 3, first paragraph): the full suspension of a manual worker's contract for economic reasons may not exceed four weeks; beyond it the normal wage is due (Act of 3 July 1978 art. 51, § 7)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-721501c151b1ae1bc1e0eba2","quote":"ofwel een regeling van volledige schorsing van de arbeidsovereenkomst invoeren gedurende maximum 4 weken;"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"4 weken (28 kalenderdagen) + verplichte werkweek"},{"id":"e3","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden."},{"id":"e4","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e5","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."}],"actor":{"text":"Employer of manual workers in an undertaking under PC 124 that fully suspends the employment contract for lack of work for economic reasons.","evidenceIds":["e3","e4"]},"action":{"text":"May fully suspend the contract for at most four weeks.","evidenceIds":["e3"]},"conditions":[{"text":"Scope and time: the decree applies to employers and manual workers of undertakings under PC 124 (art. 1) and is in force from 3 September 2010 (art. 6).","evidenceIds":["e4","e5"]},{"text":"The duration counted is the duration the employer states in its notice (art. 51, § 6, first paragraph, of the Act).","evidenceIds":["e6"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): restates the four-week maximum and gives it as 28 calendar days followed by a mandatory work week.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Maximum duration of full suspension: four weeks.","evidenceIds":["e3"]},{"text":"Law: beyond the duration limits set by or under art. 51, § 1, § 2, first paragraph, and § 3, first paragraph, or notified by the employer, the employer must pay the normal wage for the period that exceeds them (art. 51, § 7, second paragraph).","evidenceIds":["e7","e8"]}],"limitations":["Binding text leads: arts. 1, 3, 4 and 6 of the royal decree of 30 July 2010 for PC 124 (pc124-economic-unemployment-royal-decree-2010, Justel), adopted under art. 51, § 1, of the Act of 3 July 1978, and art. 51, §§ 6 and 7, of that Act (employment-contracts-act-1978, Justel consolidated text; section signs are damaged in the extraction, so quotations stop before them). RVA/ONEM leaflet E21 (update of 18 March 2025) is administrative guidance; it is cited only in claims labelled as guidance and never leads.","'Vier weken' is not converted into days in the decree; the reading as 28 calendar days is the leaflet's.","After four weeks a full working week of full work must precede a new period of full suspension: lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191. Partial-work durations: lk-3d28c40c-fb08-471c-a91c-e85842a4da96. Related decree record: lk-8635ea07-6f3a-409a-822e-9314a02154ac.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-d5bf8b16-64fd-4d91-8f72-00ac314d44d4 (full-suspension part) after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led although arts. 3 and 4 of the royal decree of 30 July 2010 are archived; rebuilt on art. 3 of the decree and art. 51, §§ 6-7, of the Act, with E21 labelled as guidance."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d5bf8b16-64fd-4d91-8f72-00ac314d44d4","evidenceIds":["e3"],"note":"Full-suspension maximum of the compound original, now led by art. 3, first paragraph, of the royal decree of 30 July 2010."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e5"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. The parts of art. 51 of the Employment Contracts Act of 3 July 1978 quoted here have no later marker. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643

- inputSha256: `aafe47a735c8d62cb138caa11eb58accdeb6c1260935fddedd87c9c4c6284d03`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-773d1caacfb580480dead188 (context), rva-infoblad-e21-construction-economic/p-e6b2de4d256618583b2681ed (cited), rva-infoblad-e21-construction-economic/p-0d31e2fe16e96c8bf4b2744b (context), rva-infoblad-e21-construction-economic/p-cc9f4cdbf33852efefc37292 (cited), rva-infoblad-e21-construction-economic/p-b32c028bee5ade25dd75966d (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643","kind":"deadline","title":"PC 124 economic temporary unemployment, full suspension (royal decree of 30 July 2010 art. 2, third paragraph): the notice to the manual workers must be given at the latest four working days in advance, so that the suspension can start on the fifth day; RVA E21 counts Saturday as a working day (guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-e6b2de4d256618583b2681ed","quote":"Kennisgeving van de voorziene werkloosheid aan de arbeiders;"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-cc9f4cdbf33852efefc37292","quote":"In geval van volledige schorsing, voorziet de regeling voor de bouwsector dat de kennisgeving moet gebeuren ten minste 4 werkdagen vóór de 1ste voorziene werkloosheidsdag."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-cc9f4cdbf33852efefc37292","quote":"De zaterdag wordt beschouwd als een werkdag, de zondag niet. De dag van de kennisgeving is inbegrepen in de termijn."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-cc9f4cdbf33852efefc37292","quote":"Als de aanplakking op maandag gebeurt, kan de werkloosheidsperiode ten vroegste aanvangen op vrijdag."},{"id":"e5","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift"},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."}],"actor":{"text":"Employer of manual workers in an undertaking under PC 124 that fully suspends the employment contract for lack of work for economic reasons.","evidenceIds":["e5","e7"]},"action":{"text":"Must give notice of the full suspension to the workers, by posting a notice where all manual workers of the undertaking or of a site are made unemployed collectively, or by handing a written notice to each worker concerned, at the latest four working days in advance so that the suspension can start on the fifth day.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Scope and time: the decree applies to employers and manual workers of undertakings under PC 124 (art. 1) and is in force from 3 September 2010 (art. 6).","evidenceIds":["e7","e8"]},{"text":"A new notice under the same rules is needed whenever the employer increases the originally planned number of unemployment days or moves from partial work to full suspension (art. 51, § 5, of the Act).","evidenceIds":["e9"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): lists the notice to the workers among the formalities before the unemployment starts; counts Saturday as a working day and Sunday not, includes the day of notification in the period, and gives the example that posting on Monday allows a start on Friday at the earliest.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"At the latest four working days before the suspension starts; the suspension can start on the fifth day.","evidenceIds":["e5"]}],"quantities":[{"text":"Law: an employer that does not comply with the notice formalities of art. 51, §§ 1, 2 and 5, must pay the worker the normal wage for seven days from the first day of actual suspension (art. 51, § 7, first paragraph).","evidenceIds":["e10"]}],"limitations":["Binding text leads: art. 2 (with arts. 1 and 6) of the royal decree of 30 July 2010 for PC 124 (pc124-economic-unemployment-royal-decree-2010, Justel), adopted under art. 51, § 1, of the Act of 3 July 1978, and art. 51, §§ 5 and 7, of that Act (employment-contracts-act-1978, Justel consolidated text; section signs are damaged in the extraction, so quotations stop before them). RVA/ONEM leaflet E21 (update of 18 March 2025) is administrative guidance; it is cited only in claims labelled as guidance and never leads.","The decree does not define 'werkdag'; counting Saturday as a working day and Sunday not is the RVA's reading and is not law. The leaflet's example (posting on Monday, start on Friday) agrees with the decree's wording, which counts the day of notice among the four working days.","The notice for partial work has its own period (art. 2, fourth paragraph): lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2. Related decree records: lk-742b6ea0-c85c-451b-a551-3b5b56f56587 (notice periods) and lk-a6280b58-3113-428d-9920-2a4757b43f3b (posting or written notice).","For Flie: the notice is the employer's action; Flie may help prepare it but must not record it as given unless the user confirms it.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-cc65784d-7b19-48dd-9930-6096e4fa28c7 (full-suspension part) after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led although art. 2 of the royal decree of 30 July 2010 is archived; rebuilt on the decree, with E21 labelled as guidance."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cc65784d-7b19-48dd-9930-6096e4fa28c7","evidenceIds":["e5"],"note":"Full-suspension notice period of the compound original, now led by art. 2, third paragraph, of the royal decree of 30 July 2010."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e8"],"note":"The royal decree of 30 July 2010 states its own entry into force: 3 September 2010 (art. 6). The archived text of the article shows no amendment marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-70f10500-b052-48d8-abb9-aaa47da89cef

- inputSha256: `5641e015067865dbb9f6dddfb71ad0a72395ff08abddbf5d829e199719124285`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-dca1d6ef6a9302e068dd84c8 (context), rva-infoblad-e21-construction-economic/p-ed2e092912f2bf98eebfe2cc (cited), rva-infoblad-e21-construction-economic/p-773d1caacfb580480dead188 (context), absences-resumption-royal-decree-1999/p-4fa72f977e93efe5ab921047 (context), absences-resumption-royal-decree-1999/p-135d07756544afe1390a6762 (cited), absences-resumption-royal-decree-1999/p-dd99af3c2fdd3c3d603b2cd2 (cited), absences-resumption-royal-decree-1999/p-37d6ca0304909eecca9e09b0 (context), absences-resumption-royal-decree-1999/p-f532638d1855cb4963a51dd4 (cited), absences-resumption-royal-decree-1999/p-c9a3b819f06a82ce08ea20ed (context), absences-resumption-royal-decree-1999/p-f2eb87418509e86c8f926cc8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70f10500-b052-48d8-abb9-aaa47da89cef","kind":"definition","title":"Royal decree of 3 May 1999 art. 1: the nine kinds of absence that count as reinstating full work for the full work week required after an economic suspension of manual workers reached its maximum (construction; RVA E21 practice marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ed2e092912f2bf98eebfe2cc","quote":"KB van 03.05.1999"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ed2e092912f2bf98eebfe2cc","quote":"Het gaat onder andere om feestdagen, individueel genomen vakantiedagen (inclusief overgedragen vakantiedagen ten gevolge van ziekte), dagen inhaalrust voor overuren of in het kader van de arbeidstijdvermindering en ziektedagen."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ed2e092912f2bf98eebfe2cc","quote":"Tijdelijke werkloosheid ingevolge slecht weer en een periode van collectieve sluiting van de onderneming ingevolge jaarlijkse vakantie, worden niet gelijkgesteld. Indien een van die gebeurtenissen zich voordoet in de verplichte werkweek, moet die worden verlengd met het aantal niet-gewerkte dagen ten gevolge van die gebeurtenis."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ed2e092912f2bf98eebfe2cc","quote":"voor de bouwsector kunnen de collectief vastgestelde inhaalrustdagen op het einde van het jaar gelijkgesteld worden met een werkhervatting op voorwaarde dat deze periode is opgenomen in de werkroosters vermeld in het arbeidsreglement."},{"id":"e5","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"Worden gelijkgesteld met de herinvoering van een regeling van volledige arbeid, bedoeld bij artikel 51,"},{"id":"e6","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"6, tweede lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten :"},{"id":"e7","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bedoeld bij de artikelen 26, 27, 28,"},{"id":"e8","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"29, 30, 30bis, 31 en 49 van dezelfde wet van 3 juli 1978;"},{"id":"e9","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de dagen waarop de werknemer, buiten de periode waarin de onderneming wegens jaarlijkse vakantie gesloten is, jaarlijkse vakantie neemt;"},{"id":"e10","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de dagen waarop de werknemer met behoud van loon van het werk wegblijft om een nieuwe dienstbetrekking te zoeken;"},{"id":"e11","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de periodes van schorsing van de uitvoering van de arbeidsovereenkomst wegens volledige onderbreking van de beroepsloopbaan;"},{"id":"e12","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de feestdagen, de vervangingsdagen voor een feestdag en de inhaalrust ingevolge arbeid verricht op zon- en feestdagen;"},{"id":"e13","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de inhaalrust ingevolge de overschrijdingen van de normale grenzen van de arbeidsduur;"},{"id":"e14","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de compensatierustdagen ter verkorting van de arbeidsduur genomen buiten de periode waarin de onderneming wegens deze compensatierust gesloten is;"},{"id":"e15","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de compensatierustdagen ter verkorting van de arbeidsduur genomen binnen de periode waarin de onderneming wegens deze compensatierust gesloten is, op voorwaarde dat deze periode als regelmatige onderbreking van de arbeid in de werkroosters die in de onderneming van toepassing zijn, is opgenomen;"},{"id":"e16","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de dagen van staking, op voorwaarde dat de staking niet plaatsgrijpt naar aanleiding van een rechtstreeks conflict met de werkgever."},{"id":"e17","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-f532638d1855cb4963a51dd4","quote":"Inwerkingtreding : 1 augustus 1999"},{"id":"e18","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-dd99af3c2fdd3c3d603b2cd2","quote":"Dit besluit treedt in werking de eerste dag van de tweede maand volgend op die gedurende welke het in het Belgisch Staatsblad is bekendgemaakt."}],"actor":{"text":"Employer that must reinstate full work for a full work week after an economic suspension or partial-work regime for manual workers reached its maximum duration (art. 51 § 2, first paragraph, § 3, first paragraph, and § 6, second paragraph, of the Act of 3 July 1978, to which art. 1 refers), such as a construction employer.","evidenceIds":["e5","e6","e1"]},"action":{"text":"For that work week, the absences listed in art. 1 of the royal decree of 3 May 1999 count as reinstatement of full work (a closed list of nine categories set out in the conditions). E21 refers to this decree and names some of the categories ('onder andere').","evidenceIds":["e5","e1","e2"]},"conditions":[{"text":"1°: suspension periods under arts. 26, 27, 28 (2°, 2°bis, 3°, 4° and 5° only), 29, 30, 30bis, 31 and 49 of the Act of 3 July 1978, including suspension for technical disruption (art. 49); E21's 'sickness days' fall under this item.","evidenceIds":["e7","e8","e2"]},{"text":"2°: annual holiday taken by the worker outside a period in which the undertaking is closed for annual holidays; 3°: days of paid absence to look for a new job; 4°: suspension for full career interruption.","evidenceIds":["e9","e10","e11"]},{"text":"5°: public holidays, substitute days for a public holiday and compensatory rest for work on Sundays and public holidays; 6°: compensatory rest for exceeding the normal limits of working time; 7°: compensatory rest days for working-time reduction taken outside a period in which the undertaking is closed for that rest.","evidenceIds":["e12","e13","e14"]},{"text":"8°: compensatory rest days for working-time reduction taken within a period in which the undertaking is closed for that rest, provided the period is included as a regular interruption of work in the work schedules applicable in the undertaking. E21's construction example (collectively fixed end-of-year catch-up rest days, if included in the work schedules in the work rules) is consistent with this item.","evidenceIds":["e15","e4"]},{"text":"9°: strike days, provided the strike does not arise from a direct conflict with the employer.","evidenceIds":["e16"]}],"exceptions":[{"text":"Not in the list: temporary unemployment for bad weather (art. 50 of the Act is not named in 1°) and annual holiday during a collective closure for annual holidays (2° covers only holiday outside such a closure). Guidance only (E21): these days are not assimilated and the mandatory work week is extended by the days not worked because of them; the decree itself contains no extension rule.","evidenceIds":["e8","e9","e3"]}],"timing":[{"text":"In force 1 August 1999 (art. 2: first day of the second month after publication; Justel note).","evidenceIds":["e17","e18"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Second-reader check 2026-12-08: replaced the stale limitation saying the royal decree of 3 May 1999 is not in the archive; it is archived and was read. The leaflet's assimilated and non-assimilated days agree with its art. 1 (bad-weather unemployment under art. 50 and collective annual-holiday closure are not listed there); the extension of the work week by non-assimilated days is the leaflet's statement only.","Binding text read: art. 1 of the royal decree of 3 May 1999 (absences-resumption-royal-decree-1999, Justel consolidated text; no amendment notes are shown in the archived text, later amendments not otherwise verified). The subjects of arts. 26 to 31 of the Act are not restated here; the Act has been amended since 1999 (art. 29 now holds the additional allowance of the Act of 5 November 2023), so how each reference reads today was not determined.","Scope not settled: art. 1 refers to art. 51 § 2, first paragraph (default four-week regime), § 3, first paragraph (partial work under §§ 1 and 2) and § 6, second paragraph, but not to § 1. Whether the list also applies to the work week after a full suspension under art. 3 of the PC 124 royal decree of 30 July 2010 (a § 1 regime) is not stated and stays unknown; E21 applies it to construction.","LR5 improvement 2026-12-16: after two blind Opus reviews (run-lr5-opus-w14-955a-a and -b) art. 1 of the royal decree of 3 May 1999 now leads with its full list of nine categories; the leaflet's partial list, construction example and the extension of the work week are marked as guidance; the § 1 scope question is recorded as unknown; the stale limitation that the law was not re-read is removed.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-08-01","evidenceIds":["e17","e18"],"note":"Art. 2 of the royal decree of 3 May 1999 and the Justel header: in force from 1 August 1999; the archived text shows no amendment. The points taken from RVA leaflet E21 are guidance and have no start date for the practice described. The Act of 3 July 1978 to which art. 1 refers was amended later."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7d71c726-d326-44a5-8fad-9d76ac824cdc

- inputSha256: `573089a998174bba26b7f9c90a81fb5fe949e7aa63c1d62967ba404d12120078`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-773d1caacfb580480dead188 (context), rva-infoblad-e21-construction-economic/p-e6b2de4d256618583b2681ed (cited), rva-infoblad-e21-construction-economic/p-0d31e2fe16e96c8bf4b2744b (context), rva-infoblad-e21-construction-economic/p-fecb8f4028c1505df531d50f (context), rva-infoblad-e21-construction-economic/p-fd185859e15ff5fd58f35303 (cited), rva-infoblad-e21-construction-economic/p-1e924ddeaf21baee3ecd3965 (context), rva-infoblad-e21-construction-economic/p-59b2106f0249ce776fcfeae9 (cited), rva-infoblad-e21-construction-economic/p-f43b4a38bb3c91f0bcc9c435 (cited), rva-infoblad-e21-construction-economic/p-3808b176086cf2afdbe78d35 (cited), rva-infoblad-e21-construction-economic/p-cfff9cb0f286492551278e3d (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (context), rva-communications-royal-decree-2011/p-713c6184f191a935599c90f4 (context), rva-communications-royal-decree-2011/p-7207acb34779fd684049f3ff (cited), rva-communications-royal-decree-2011/p-edad90725cd8ffb85a807f43 (context), rva-communications-royal-decree-2011/p-fee328b92d7c5a5035965fb8 (context), rva-communications-royal-decree-2011/p-b1bfffb7a7b5e088efa6abf5 (cited), rva-communications-royal-decree-2011/p-3a3dbcd594f92ad947f4fee2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d71c726-d326-44a5-8fad-9d76ac824cdc","kind":"obligation","title":"PC 124 economic temporary unemployment (Act of 3 July 1978 art. 51, § 1, third paragraph; royal decree of 14 November 2011 art. 2): the employer must communicate the posting or individual notice to the RVA electronically on the same day; RVA E21's 'within the same period', the operating-seat office and the portal or batch channel are guidance","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-e6b2de4d256618583b2681ed","quote":"Versturen van een voorafgaandelijke mededeling aan de RVA;"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-fd185859e15ff5fd58f35303","quote":"De voorafgaandelijke mededeling moet gebeuren binnen dezelfde termijn als de kennisgeving aan de werknemers."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-59b2106f0249ce776fcfeae9","quote":"De mededeling moet worden verstuurd naar het werkloosheidsbureau van de plaats waar de onderneming gevestigd is. Hiermee wordt de exploitatiezetel van de onderneming bedoeld en niet de maatschappelijke zetel."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f43b4a38bb3c91f0bcc9c435","quote":"De mededeling moet verplicht elektronisch worden verstuurd(via internet) of via een gestructureerde elektronische boodschap (via batch)."},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-3808b176086cf2afdbe78d35","quote":"Om een elektronische aangifte te kunnen verrichten, moet u toegang hebben tot de beveiligde onlinediensten van de Sociale Zekerheid."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift"},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e11","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e12","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier."},{"id":"e13","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer"},{"id":"e14","sourceId":"rva-communications-royal-decree-2011","passageId":"p-7207acb34779fd684049f3ff","quote":"Publicatie: 30 november 2011"},{"id":"e15","sourceId":"rva-communications-royal-decree-2011","passageId":"p-b1bfffb7a7b5e088efa6abf5","quote":"Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."}],"actor":{"text":"Employer of manual workers in an undertaking under PC 124 that notifies a full suspension or partial-work regime for economic reasons by posting or by individual written notice under the royal decree of 30 July 2010.","evidenceIds":["e9","e10"]},"action":{"text":"Must communicate the posting or individual notice electronically to the National Employment Office (RVA/ONEM), by completing the electronic form the RVA makes available.","evidenceIds":["e6","e12"]},"conditions":[{"text":"Scope and time: the royal decree of 30 July 2010, adopted under art. 51, § 1, applies to employers and manual workers of undertakings under PC 124 (art. 1) and is in force from 3 September 2010 (art. 6); the same-day wording of art. 51, § 1, third paragraph, applies from 1 October 2011 (Act of 4 July 2011, art. 7).","evidenceIds":["e10","e11","e8"]},{"text":"The King sets when the electronic communication may be replaced by a registered letter to the RVA unemployment office of the place where the undertaking is established; art. 3 of the royal decree of 14 November 2011 does so (exception record lk-cfa2967a-2bad-44e0-9f25-93198a7047d2).","evidenceIds":["e7"]},{"text":"The employer receives an electronic acknowledgement for each electronic communication stating its date, its content and a unique communication number (royal decree of 14 November 2011, art. 2, fourth paragraph).","evidenceIds":["e13"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): lists the prior communication to the RVA among the formalities before the unemployment starts; says it is sent to the unemployment office of the operating seat, not the registered office; that it must be sent electronically via the social-security portal or as a structured batch message; and that filing needs access to the secured online services of social security.","evidenceIds":["e1","e3","e4","e5"]}],"timing":[{"text":"On the same day as the posting or the individual notice to the workers.","evidenceIds":["e6"]},{"text":"RVA guidance (leaflet E21, not law): 'within the same period as the notice to the workers'; the Act's same-day rule is stricter and prevails.","evidenceIds":["e2"]}],"limitations":["Binding text leads: art. 51, § 1, of the Act of 3 July 1978 (employment-contracts-act-1978, Justel consolidated text; section signs and degree marks are damaged in the extraction, so quotations stop before them), which applies in PC 124 through the royal decree of 30 July 2010 adopted under that paragraph (pc124-economic-unemployment-royal-decree-2010, arts. 1, 2 and 6), and art. 2 of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel text updated to 20 July 2016). RVA/ONEM leaflet E21 (update of 18 March 2025) is administrative guidance; it is cited only in claims labelled as guidance and never leads.","Art. 2 of the royal decree of 14 November 2011 names art. 51, § 1, third paragraph, among the electronic communications it governs; the reference is not quoted because the section sign is damaged in the extraction.","Art. 51, § 7, first paragraph, attaches seven days of normal wage to non-compliance with the notice formalities of §§ 1, 2 and 5; whether a missing or late RVA communication alone triggers it is not stated expressly and is not claimed here (see the notice records lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643 and lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2, and open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 36).","The content of the communication is a separate record: lk-baae53e4-1eac-4833-81f8-6f51550debff. Portal navigation paths were not verified.","For Flie: this is an official filing on the social-security portal; Flie must not claim it was made unless positively confirmed by the authoritative service (the RVA's electronic acknowledgement).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-d27b431e-b206-4143-ad17-4e28168e7b5e (timing and channel part) after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led actor, action and timing although art. 51, § 1, of the Act is archived; rebuilt on art. 51, § 1, third paragraph, and art. 2 of the royal decree of 14 November 2011; E21's 'same period', operating-seat office and portal channel kept only as labelled guidance."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d27b431e-b206-4143-ad17-4e28168e7b5e","evidenceIds":["e6"],"note":"Same-day electronic communication of the compound original, now led by art. 51, § 1, third paragraph, of the Act of 3 July 1978."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-11-30","evidenceIds":["e14","e15","e8"],"note":"Latest start of the parts: the royal decree of 14 November 2011 entered into force on its publication (art. 6), 30 November 2011. The same-day duty in art. 51, § 1, third paragraph, of the Act of 3 July 1978 applies from 1 October 2011. Other paragraphs of the decree were amended later; the paragraphs quoted show no later marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3

- inputSha256: `10a39353bb95863f043c58e5351f4d6421f4eeb3cf1d54902d865504b81cdd4e`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-721501c151b1ae1bc1e0eba2 (context), rva-infoblad-e21-construction-economic/p-542663dd427f5ca786dac4aa (cited), rva-infoblad-e21-construction-economic/p-952318851cef910f43b921f3 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (cited), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3","kind":"financial","title":"Act of 3 July 1978 art. 51 § 7, second paragraph: normal wage for the period beyond the legal or notified duration of an economic suspension (PC 124 limits in the royal decree of 30 July 2010; RVA E21 example marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"Wordt de toegelaten maximumduur overschreden, dan moet u het normale loon betalen voor de daarna gelegen werkloosheidsdagen."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"Dat is ook het geval als u de werkloosheid laat voortduren tot na de einddatum die u hebt meegedeeld, zelfs indien de toegelaten maximumduur nog niet bereikt is."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"U voert een volledige schorsing in voor 4 weken. Indien u de werkloosheid laat voortduren, moet u loon betalen vanaf de vijfde week."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden."},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan"},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken."},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving."},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e11","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."}],"actor":{"text":"Employer in the construction joint committee (PC 124; royal decree of 30 July 2010, art. 1) applying an economic suspension or partial-work regime for manual workers under art. 51 of the Act.","evidenceIds":["e10","e4"]},"action":{"text":"Must pay the worker the normal wage for the period that exceeds the duration limits set by or under art. 51 § 1, § 2, first paragraph, and § 3, first paragraph, or notified by the employer (art. 51 § 7, second paragraph). E21 states the same for the maximum duration and the communicated end date.","evidenceIds":["e4","e5","e1","e2"]},"conditions":[{"text":"PC 124 limits set under art. 51 § 1 by the royal decree of 30 July 2010 (in force 3 September 2010): full suspension at most four weeks (art. 3); a partial-work regime of fewer than three working days a week or less than one work week in two at most three months (art. 4, first paragraph), or at most four weeks where the working week of such a regime has fewer than two working days (art. 4, third paragraph).","evidenceIds":["e6","e7","e8","e11"]},{"text":"A partial-work regime of at least three working days a week or one work week in two has no maximum; the employer sets its duration in the notice (art. 4, fourth paragraph), so the notified duration is the limit for this rule.","evidenceIds":["e9","e5"]}],"timing":[{"text":"Guidance example (E21): after a notified four-week full suspension, wage is due from the fifth week if the unemployment continues.","evidenceIds":["e3"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Binding texts read: art. 51 § 7 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026) and arts. 1, 3, 4 and 6 of the royal decree of 30 July 2010. Which amount counts as 'normal wage' for § 7, second paragraph, was not determined here. The mandatory full work week after a maximum (arts. 3 and 4, second paragraphs) is recorded in lk-8635ea07-6f3a-409a-822e-9314a02154ac and lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771.","LR5 improvement 2026-12-16: after two blind Opus reviews (run-lr5-opus-w14-955a-a and -b) art. 51 § 7, second paragraph, of the Act and arts. 3 and 4 of the royal decree of 30 July 2010 now lead; the leaflet's example is marked as guidance; the stale limitation that the law was not re-read is removed.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e11"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. The parts of art. 51 of the Employment Contracts Act of 3 July 1978 quoted here have no later marker. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-38-1967 p-e2fba2723173ccba9091b246 (context by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
§ 1bis. [4 Loopt een administratieve geldboete op gelijk aan tweemaal het bedrag van de voorlopige
kwartaalbijdrage bedoeld in [6 artikel 13bis, § 2, 1°]6, elke persoon die een attest van aansluiting bij een sociaal
Pagina 17 van 38 Copyright Belgisch S taatsblad 09-06-2026
verzekeringsfonds voor zelfstandigen vraagt om een verblijfstitel van langer dan 3 maanden te bekomen en voor
wie wordt vastgesteld door een bevoegd ambtenaar van het Rijksinstituut voor sociale verzekeringen der
zelfstandigen of door een persoon bedoeld in artikel 23bis, dat hij zich bij dat fonds heeft aangesloten zonder
een beroepsactiviteit aan te vatten.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete :
1° de natuurlijke persoon die valselijk verklaard heeft door de pleger van de inbreuk geholpen te worden, in de
zin van artikel 6;
2° de rechtspersoon die valselijk verklaard heeft dat de pleger van de inbreuk in zijn schoot een zelfstandige
beroepsactiviteit uitoefent als werkend vennoot of als mandataris.]4
[5 § 1ter. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
vennootschap die de formaliteiten betreffende de werkend vennoot voorzien in artikel 23bis/1 niet of niet correct
heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een
bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon
bedoeld in artikel 23bis.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete, elke bestuurder of zaakvoerder van
de vennootschap die de formaliteiten betreffende de werkend vennoot, waarvan sprake in het eerste lid, niet of
niet correct heeft uitgevoerd.]5
```

### royal-decree-38-1967 p-4c6c87b18309417acc0e3a2c (cited by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
[5 § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld
binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde
ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in
```

### royal-decree-38-1967 p-480d18105e50960318975559 (context by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-c287c94742d6a704410f9234 (cited by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
§ 4. De sanctie bedoeld in § 1, 2° en 3°, is niet van toepassing op de zelfstandigen die tegelijk een
vervangingsinkomen ontvangen en die ten gevolge van deze genoemde feiten tijdelijk het recht op dit
vervangingsinkomen verliezen of om die reden aan een andere administratieve of strafrechtelijke sanctie
onderworpen zijn.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 87, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 42, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-08-10/03, art. 20, 064; Inwerkingtreding : 28-08-2015>
(4)<W 2016-07-01/01, art. 14, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2025-07-18/06, art. 240, 099; Inwerkingtreding : 01-10-2025>
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-38-1967 p-ab88a441f6e72d3673616af4 (context by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
§ 2. [2 De sociaal inspecteurs en de sociaal controleurs van het Rijksinstituut]2 zien toe op de naleving van de
verplichtingen die voortvloeien uit de toepassing van dit besluit en van de stelsels bedoeld in artikel 18. Onder
meer vergewissen zij zich ervan of de zelfstandigen die gehouden zijn zich aan te sluiten bij een sociale
verzekeringskas voor zelfstandigen deze verplichting naleven.
[2 De sociaal inspecteurs en de sociaal controleurs van het Rijksinstituut oefenen dit toezicht uit
overeenkomstig de bepalingen van [3 het Sociaal Strafwetboek]3.]2
[2 ...]2
[2 ...]2
[2 ...]2
----------
(1)<W 2009-12-23/04, art. 93, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2010-04-28/01, art. 88, 055; Inwerkingtreding : 20-05-2010>
(3)<W 2016-02-29/09, art. 76, 068; Inwerkingtreding : 01-05-2016>
(4)<W 2019-05-07/07, art. 5, 083; Inwerkingtreding : 01-04-2019>
Art. 23bis/1. [1 De vennootschappen die onderworpen zijn aan de Belgische vennootschapsbelasting of de
Belgische belasting der niet-inwoners die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet
van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun werkende vennoten in te schrijven
en bij te werken in de Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de
werkend vennoot, namelijk de naam, de voornaam, het rijksregisternummer of bis-nummer van de werkend
```

### royal-decree-38-1967 p-79e03f34c9e05ef215393aee (cited by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
vennoot, alsook de begin- en einddatum van zijn activiteit als werkend vennoot in de vennootschap.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
Vóór het ogenblik waarop de werkend vennoot zijn activiteiten in de vennootschap begint als werkend vennoot
en, in geval van het einde van deze activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde,
delen de vennootschappen via elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de
Kruispuntbank van Ondernemingen.
Voor de toepassing van dit artikel dient beschouwd te worden als werkend vennoot, iedere houder van
minstens één aandeel in een vennootschap bedoeld in het eerste lid, die in België persoonlijk een reële activiteit
uitoefent binnen die vennootschap zonder dat hij, voor deze activiteit, aangegeven wordt in het stelsel van de
loontrekkenden op het ogenblik waarop deze activiteit wordt uitgeoefend.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 69, 098; Inwerkingtreding : 01-07-2024>
Art. 23bis/2. [1 De zelfstandigen die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van
27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid
der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun helpers in te schrijven en bij te werken in de
```

### royal-decree-38-1967 p-b0609055748760742e101aa4 (cited by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de helper, namelijk de
naam, de voornaam, het rijksregisternummer of bis-nummer van de helper, alsook de begin- en einddatum van
zijn activiteit als helper.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
Voor de toepassing van dit artikel dient beschouwd te worden als helper, de personen bedoeld in artikel 6, met
Pagina 30 van 38 Copyright Belgisch S taatsblad 09-06-2026
uitzondering van de personen bedoeld in de artikelen 7 en 7bis.
Vóór het ogenblik waarop de helper zijn activiteiten begint als helper en, in geval van het einde van deze
activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde, delen de zelfstandigen via
elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de Kruispuntbank van Ondernemingen.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 70, 098; Inwerkingtreding : 01-07-2024>
Art. 23bis/3.[1 Met het oog op de preventie, de vaststelling, de vervolging en de bestraffing van de inbreuken op
de wetgeving die tot haar respectieve bevoegdheid behoort, heeft het Rijksinstituut voor de sociale
verzekeringen der zelfstandigen toegang tot de gegevens bedoeld in artikel 23bis/1 en 23bis/2 van dit besluit en
```

### royal-decree-38-1967 p-d4fc40376c422faa2f6e736c (context by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
artikel III.29 van het Wetboek van economisch recht en kan het deze gegevens en informatie kruisen met andere
gegevens.
De Koning bepaalt de voorwaarden en toepassingsmodaliteiten [2 van de gegevensverwerking]2.]1
[2 Indien de vennootschap of de zelfstandige de verplichting tot mededeling van de gegevens met betrekking
tot de werkende vennoten of helpers, bedoeld in de artikelen 23bis/1 en 23bis/2, niet heeft vervuld, is het
Rijksinstituut gemachtigd om zelf over te gaan tot de inschrijving en de bijwerking van deze gegevens in de
Kruispuntbank van Ondernemingen.]2
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 71, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 144, 100; Inwerkingtreding : 11-06-2026>
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (context by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (cited by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-fd19196207bd85e22342d353 (context by lk-38b625cf-1e6e-4292-9345-5716467c54a1)

```text
Art. 79. In artikel 20 van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen, laatst gewijzigd bij de wet van 7 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1, vierde lid wordt aangevuld met d), luidende:
"d) hun aangeslotenen te sensibiliseren en te ondersteunen om hun mentaal welzijn op het werk te bevorderen.";
2° een paragraaf 2bis/1wordt ingevoegd, luidende:
" § 2bis/1. Teneinde het mentaal welzijn van hun aangeslotenen bij het uitoefenen van hun beroepsactiviteit te bevorderen, dienen een aantal diensten te worden ingevuld door de in § 1 bedoelde kassen en de in § 3 bedoelde Nationale Hulpkas.
Deze diensten omvatten:
1° sensibilisering en promotie;
2° vroege detectie en screening;
3° secundaire preventie;
4° begeleiding naar aangepaste hulp of ondersteuning;
5° opleiding van de medewerkers van hun eerstelijns-- dienstverlening.
De diensten bedoeld in het tweede lid, 1°, 4° en 5° zijn verplicht.
De Koning kan het aantal verplichte diensten uitbreiden met de diensten vermeld in het tweede lid, 2° en/of 3°.
De in het tweede lid bedoelde diensten beantwoorden aan de volgende criteria:
1° ze zijn vraaggestuurd en gedifferentieerd op basis van de noden op het terrein, rekening houdend met de verschillende beroepscategorieën en fases binnen de loopbaan van de zelfstandige;
2° ze zijn gericht op de ondersteuning van de individuele zelfstandige of ze stimuleren de interactie en uitwisseling tussen zelfstandigen op lokaal, regionaal en/of nationaal niveau;
3° ze houden rekening met de werk- en/of privé-- omgeving;
4° ze kaderen binnen een gebundelde aanpak waarbij er samenwerking is met andere actoren;
5° ze zijn kwaliteitsvol met aandacht voor toegankelijkheid, lage financiële drempels, wetenschappelijk onderbouwd karakter en efficiënt inzetten van middelen en de klanttevredenheid.
De uitvoering door de kassen van de in het tweede lid vermelde diensten wordt begeleid, opgevolgd en geëvalueerd door de dienst Externe Audit bedoeld in artikel 21, § 9, onder toezicht van het Toezichtcomité Externe Audit, bedoeld in artikel 21, § 10, overeenkomstig de bepalingen van artikel 20, § 2. De evaluatie gebeurt op basis van de in het vijfde lid vernoemde criteria.
```

### rsz-client-report-about p-1fa2e792594f28d1c9b98db0 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Inhoud
Wat?
Wie doet de melding?
Wie melden?
Wanneer?
Wie is vrijgesteld?
Hoe melden?
Hoe ziet een Limosa-1 er uit?
QR-code
Uw eigen meldingsbewijs
Als u geen melding doet
Vanaf wanneer moet een melding gebeuren?
Welke gegevens heeft u nodig?
Hoe lang blijft een Limosa-1 geldig?
De originele melding
```

### rsz-client-report-about p-b8c3069e398f709c3c694cea (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Wat?
Wanneer iemand uit het buitenland tijdelijk bij u of voor u in België komt werken, moet deze persoon u een Limosa-1 meldingsbewijs kunnen voorleggen.
U moet hiernaar vragen.
Als iemand u geen Limosa-1 kan tonen, moet u dat melden.
```

### rsz-client-report-about p-b9a39f2f928d81b2b8f180cb (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Wie doet de melding?
U moet de melding doen indien de activiteiten bij u of voor u worden uitgevoerd.
U kan de melding ook laten uitvoeren door een derde.
```

### rsz-client-report-about p-eb7d8c1167a8125b44cc9850 (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Wie melden?
Werknemers en zelfstandigen binnen bepaalde risicosectoren moeten een Limosa-1 kunnen voorleggen.
Meer info over wie u moet melden
```

### rsz-client-report-about p-cd63dc9dc4bae9bb5bf82092 (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Wanneer?
U moet naar de Limosa-1 meldingsbewijzen vragen vóór aanvang van de activiteiten in België.
Als iemand geen Limosa-1 kan voorleggen, moet u dit meteen melden.
```

### rsz-client-report-about p-f2118fa043de1507f68af22c (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Wie is vrijgesteld?
Er bestaan verschillende vrijstellingen op deze algemene verplichting. Die hangen af van de redenen van de komst naar België en de duur van het verblijf. Meer informatie over de vrijstelling vindt u op de Limosa-pagina van Working in Belgium Nieuw venster.
```

### rsz-client-report-about p-585543c02d3c242254ad06b0 (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Hoe melden?
U moet eerst een gebruikersnaam en een wachtwoord aanvragen.
Daarna kan u snel en eenvoudig een melding doen via de onlinedienst.
```

### rsz-client-report-about p-677b5347d45df1aa48182103 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Hoe ziet een Limosa-1 er uit?
Van elke aangifte ontvangt de aanvrager onmiddellijk een ontvangstbewijs Limosa-1 .pdf - Nieuw venster. De elektronische versies van deze ontvangstbewijzen moeten afgedrukt worden.
```

### rsz-client-report-about p-3767af5c3abf2bdb193647fd (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Uw eigen meldingsbewijs
Voor iedere melding die u doet, krijgt u zelf ook een specifiek Limosa-meldingsbewijs.
Dit document moet u kunnen tonen aan de inspectiediensten.
```

### rsz-client-report-about p-b36f226717bf9dac966336ef (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Als u geen melding doet
Als u het ontbreken van een Limosa-1 niet meldt, kan dit aanleiding geven tot sancties.
Meer info over Als u geen melding doet
```

### rsz-client-report-about p-0a668afd5f3ea74437e1c245 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Vanaf wanneer moet een melding gebeuren?
En wat bij activiteiten die al begonnen zijn, of bij opeenvolgende contracten?
Meer info over Inwerkingstreding en overgangsbepalingen
```

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-53f4d577d01610752fb647a8 (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Art. 141.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>
Onderafdeling 3. - Wijzigende en schorsende bepalingen.
Onderonderafdeling 1. - Wijziging van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen.
```

### programme-act-2006-12-27 p-e7119f362778e61cd9ccc021 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Art. 142. Artikel 8 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen, wordt vervangen als volgt :
" Art. 8. - De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven. ".
Onderonderafdeling 2. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten
```

### programme-act-2006-12-27 p-e2aa1f2b9222527f22a4189e (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-2609d9a6aa28741b18f1bf4b (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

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

### programme-act-2006-12-27 p-65b7ad063f5d0db8646f82b7 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Art. 156. [1 De inbreuken op de bepalingen van dit hoofdstuk en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 103, 011; Inwerkingtreding : 01-07-2011>
```

### limosa-royal-decree-2007-03-20 p-33a20ccffeca2ab946a4ff73 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Art. 7.De melding bedoeld in artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 bevat de volgende gegevens :
1° Identificatiegegevens van de aangever. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
2° Identificatiegegevens met betrekking tot de gedetacheerde werknemer of zelfstandige [1 ...]1. In het geval dat deze reeds beschikt over een identificatienummer van het Rijksregister of Identificatienummer van de Kruispuntbank bedoeld in artikel 8 van voornoemde wet van 15 januari 1990, volstaat dit nummer.
3° Identificatiegegevens met betrekking tot de werkgever van de gedetacheerde werknemer [1 ...]. [1 In het geval dat deze reeds beschikt]1 over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
----------
(1)<KB 2013-12-20/13, art. 3, 004; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-13461db86d1b0f1c0c8a5cf2 (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Art. 8. Zijn vrijgesteld van de verplichting opgelegd door artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 om via elektronische weg aan de bevoegde instelling de hierbij bedoelde werknemers of zelfstandigen te melden :
- elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt.
```

### limosa-royal-decree-2007-03-20 p-3ce913fdb589965d704d949f (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480)

```text
Art. 9.Worden, onverminderd de plichten van de officieren van gerechtelijke politie, aangewezen als ambtenaren en beambten belast met het toezicht op de uitvoering van Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 :
1° [2 ...]2
2° de [1 ...]1 inspecteurs van de Algemene directie Toezicht op de Sociale Wetten van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
3° de sociale [1 ...]1 inspecteurs van de Algemene directie Inspectie van de Rijksdienst voor Sociale Zekerheid;
4° de [1 sociale inspecteurs]1 van de Algemene directie Toezicht op het Welzijn op het Werk van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
5° de [1 sociale inspecteurs]1 van de Rijksdienst voor Arbeidsvoorziening, aangewezen overeenkomstig artikel 22 van de wet van 14 februari 1961 voor economische expansie;
6° de [1 sociale inspecteurs]1 van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen.
Als een van deze aangewezen ambtenaren feiten vaststelt die onder de bevoegdheid vallen van een andere dienst belast met het toezicht op de huidige wet, dan maakt deze ambtenaar onmiddellijk aan de bevoegde controledienst de elementen over die nodig zijn voor de vaststelling van de inbreuk.
----------
(1)<KB 2013-03-19/01, art. 4, 003; Inwerkingtreding : 01-07-2013>
(2)<KB 2017-06-22/02, art. 23, 005; Inwerkingtreding : 01-07-2017>
```

### limosa-royal-decree-2007-03-20 p-7fb2897352be7e2694df91f9 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480, lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Tekst
```

### limosa-royal-decree-2007-03-20 p-d4495f87122afadeb081cf88 (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480, lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Artikel 1.De volgende categorieën van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1;
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen (...); <KB 2007-08-31/34, art. 1, 1°, 002; Inwerkingtreding : 01-04-2007>
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 1, 2°, 002; Inwerkingtreding : 01-04-2007>
6° De werknemers die door een overheidsdienst worden tewerkgesteld;
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag;
8° De leden van een diplomatieke of consulaire zending;
9° De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar België komen om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, officiële vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;
10° De artiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België, nodig voor deze activiteiten, niet meer dan 21 dagen per kwartaal bedraagt;
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
----------
(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480, lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-ebf4260176f58a6228b75671 (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480, lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, gewijzigd bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als volgt :
" 14� de verblijfstoestand voor de vreemdelingen bedoeld in artikel 2. "
```

### programme-act-2006-12-27 p-2451785af2eaf4b45001c283 (cited by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480, lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007.
HOOFDSTUK IX. - Gezinbijslag.
Afdeling 1. - Bevestiging van koninklijke besluiten.
```

### programme-act-2006-12-27 p-577b34ffebd96c6c280f17ec (context by lk-de112538-ae54-4ca6-b5eb-a4967b4fc480, lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders en het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van 20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden bevestigd bij deze wet.
```

### rsz-client-report-who p-20cc3da9dc6f9642bc5e67f1 (cited by lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Wie valt onder de verplichte Limosa-melding?
De Limosa-meldingsplicht geldt voor alle
werknemers die tijdelijk of gedeeltelijk in België komen werken en in principe niet onderworpen zijn aan de Belgische sociale zekerheid.
zelfstandigen die tijdelijk of gedeeltelijk een zelfstandige activiteit binnen een risicosector (bouw, vlees- of schoonmaaksector) in België komen uitoefenen, maar die er niet permanent verblijven of zijn gevestigd, ongeacht of zij onderworpen zijn aan de Belgische sociale zekerheid.
```

### rsz-client-report-who p-c9103f23f00efb2d14bf2e61 (cited by lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Werknemers
Algemeen gesteld moet er een melding gedaan worden bij de tewerkstelling van werknemers die hetzij
gewoonlijk in een ander land dan België werken
zijn aangeworven in een ander land dan België
Anders gezegd: de verplichte Limosa-melding geldt voor alle werknemers die tijdelijk of gedeeltelijk in België tewerkgesteld worden door een niet-Belgische werkgever.
```

### rsz-client-report-who p-d332ea3625beaa2468586069 (context by lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Zelfstandigen
Een melding is vereist voor elke zelfstandige die tijdelijk of gedeeltelijk een zelfstandige activiteit binnen een risicosector in België komt uitoefenen, maar die er niet permanent verblijft of is gevestigd.
Bouwactiviteiten Nieuw venster
Activiteiten in de vleessector Nieuw venster
Schoonmaakactiviteiten Nieuw venster
```

### rsz-client-report-who p-f9aa7a5e22924e3db58de4f0 (context by lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Wie melden?
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (cited by lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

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

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (context by lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059)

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

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (cited by lk-019d24d0-3885-47e6-ac26-96a8a57e42d1, lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35, lk-56619d5f-c887-43d4-827d-4817ea504a58, lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9, lk-c7485b53-e114-4f85-a32a-6d1af727f898, lk-d6a44ed3-1936-40d0-b681-4ada2c11469c, lk-ddb185c0-fea7-4fde-9939-03ca5eafba81, lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-019d24d0-3885-47e6-ac26-96a8a57e42d1, lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35, lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9, lk-c7485b53-e114-4f85-a32a-6d1af727f898, lk-d6a44ed3-1936-40d0-b681-4ada2c11469c, lk-ddb185c0-fea7-4fde-9939-03ca5eafba81, lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (cited by lk-019d24d0-3885-47e6-ac26-96a8a57e42d1, lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9, lk-c7485b53-e114-4f85-a32a-6d1af727f898, lk-d6a44ed3-1936-40d0-b681-4ada2c11469c, lk-ddb185c0-fea7-4fde-9939-03ca5eafba81, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Art. 3.§ 1. De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Onverminderd de gegevens die krachtens de artikelen 49, 50 en 51 van de voornoemde wet van 3 juli 1978 moeten meegedeeld worden, moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer.
§ 2. Voor de toepassing van § 1 [1 ...]1 wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.
----------
(1)<KB 2012-09-20/23, art. 5, 002; Inwerkingtreding : 01-10-2012>
```

### rva-communications-royal-decree-2011 p-713c6184f191a935599c90f4 (context by lk-019d24d0-3885-47e6-ac26-96a8a57e42d1, lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9, lk-ddb185c0-fea7-4fde-9939-03ca5eafba81, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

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
Dossiernummer : 2011111406
Naar boven
Naar boven
```

### rva-communications-royal-decree-2011 p-7207acb34779fd684049f3ff (cited by lk-019d24d0-3885-47e6-ac26-96a8a57e42d1, lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9, lk-ddb185c0-fea7-4fde-9939-03ca5eafba81, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Titel
2011205647
14 NOVEMBER 2011. - Koninklijk besluit tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft(NOTA : Raadpleging van vroegere versies vanaf 30-11-2011 en tekstbijwerking tot 20-07-2016)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 november 2011
Nummer: 2011205647
bladzijde: 70783
Dossiernummer: 2011-11-14/06
Inwerkingtreding : 30 november 2011
Deze tekst heeft de volgende teksten gewijzigd:
2002013333 1999012345 2011200610
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### rva-communications-royal-decree-2011 p-edad90725cd8ffb85a807f43 (context by lk-019d24d0-3885-47e6-ac26-96a8a57e42d1, lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9, lk-ddb185c0-fea7-4fde-9939-03ca5eafba81, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Inhoudstafel
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (cited by lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35, lk-56619d5f-c887-43d4-827d-4817ea504a58, lk-5773e314-e4ff-483e-a247-4d7e4060ecfb, lk-d6a44ed3-1936-40d0-b681-4ada2c11469c, lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### rva-first-day-notice-royal-decree-2014-02-03 p-dba39893f0091c200714ddf2 (context by lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35)

```text
Art. 2. In artikel 1bis van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 20 september 2012, wordt het eerste lid vervangen als volgt :
« De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag. ».
```

### rva-first-day-notice-royal-decree-2014-02-03 p-e9961f4647ddb527360b0167 (cited by lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35)

```text
Art. 3. In artikel 1ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 20 september 2012, worden de volgende wijzigingen aangebracht :
1° het eerste lid wordt vervangen als volgt :
« De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag. »;
2° een lid wordt ingevoegd na het tweede lid, luidende :
« De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt. ».
```

### rva-first-day-notice-royal-decree-2014-02-03 p-e78a55482818a6a8dfe866b5 (cited by lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35)

```text
Art. 4. In hetzelfde besluit wordt een artikel 3bis ingevoegd, luidende :
« De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3. ».
```

### rva-first-day-notice-royal-decree-2014-02-03 p-cfbc13262f5023df27efac4f (context by lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 februari 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 3 juli 1978, Belgisch Staatsblad van 22 augustus 1978.
Wet van 26 maart 1999, Belgisch Staatsblad van 1 april 1999.
Wet van 22 juni 2012, Belgisch Staatsblad van 28 juni 2012.
Koninklijk besluit van 14 november 2011, Belgisch Staatsblad van 30 november 2011.
Koninklijk besluit van 20 september 2012, Belgisch Staatsblad van 4 oktober 2012.
```

### rva-first-day-notice-royal-decree-2014-02-03 p-a58f6f3ea0c46bc44dc4907e (cited by lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35)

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
Inhoudstafel van 13 maart 2014
Numac : 2014200559
2014200559
```

### rva-first-day-notice-royal-decree-2014-02-03 p-810522306311c6ccc674cd1b (context by lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 FEBRUARI 2014. - Koninklijk besluit tot wijziging van het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 49, § 2, eerste lid, ingevoegd bij de wet van 22 juni 2012, 50, derde lid, vervangen bij de wet van 4 juli 2011 en 51, § 3quater, eerste lid, ingevoegd bij de wet van 26 maart 1999 en gewijzigd bij de wet van 22 juni 2012;
Gelet op het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft;
Gelet op het advies van het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening, gegeven op 7 maart 2013;
Gelet op het advies nr. 1.878 van de Nationale Arbeidsraad, gegeven op 26 november 2013;
Gelet op advies 54.770/1 van de Raad van State, gegeven op 13 januari 2014, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (cited by lk-56619d5f-c887-43d4-827d-4817ea504a58, lk-5773e314-e4ff-483e-a247-4d7e4060ecfb)

```text
Artikel 1.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis.]1
----------
(1)<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (cited by lk-56619d5f-c887-43d4-827d-4817ea504a58, lk-5773e314-e4ff-483e-a247-4d7e4060ecfb)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-56619d5f-c887-43d4-827d-4817ea504a58, lk-5773e314-e4ff-483e-a247-4d7e4060ecfb, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (cited by lk-56619d5f-c887-43d4-827d-4817ea504a58, lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### rva-communications-royal-decree-2011 p-2f9920b1d692f59a3ec504fc (context by lk-5773e314-e4ff-483e-a247-4d7e4060ecfb)

```text
Tekst
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-5773e314-e4ff-483e-a247-4d7e4060ecfb)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (cited by lk-7693e9ee-82a9-4eac-8e5c-39d82c203ee9, lk-c7485b53-e114-4f85-a32a-6d1af727f898, lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### rva-temporary-unemployment-electronic-communication p-5a1e5dc2b3996a89d0b84e31 (cited by lk-c7485b53-e114-4f85-a32a-6d1af727f898, lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Voordelen
De elektronische mededeling biedt onder meer de volgende voordelen:
Snelle behandeling van de elektronische mededeling door de RVA.
Als de mededeling niet in orde is (bv. onvolledig), contacteert de RVA u onmiddellijk en kunt u de situatie regulariseren door een nieuwe mededeling te sturen of door de ontbrekende gegevens over te maken.
Meer rechtszekerheid. U ontvangt voor elke elektronische mededeling een elektronische bevestiging en een uniek ticketnummer waarmee u uw elektronische mededeling kunt raadplegen (via de portaalsite van de sociale zekerheid of via batch, afhankelijk van de manier waarop u de mededeling heeft gedaan).
Indien nodig, kunt u een elektronische mededeling annuleren of wijzigen.
U kunt ook een document downloaden met een samenvatting van uw mededeling.
```

### rva-temporary-unemployment-electronic-communication p-9b28b09a7b7649dae4b80ae2 (cited by lk-c7485b53-e114-4f85-a32a-6d1af727f898, lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Vervanging van de elektronische mededeling door een aangetekende brief
In de volgende drie gevallen mag u de elektronische mededeling vervangen door een aangetekende brief gericht aan het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd:
```

### rva-temporary-unemployment-electronic-communication p-6dd9e315468013acf0b11661 (cited by lk-c7485b53-e114-4f85-a32a-6d1af727f898)

```text
Eerste mededeling
U verricht voor het eerst een mededeling tijdelijke werkloosheid ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst of u verricht opnieuw een mededeling tijdelijke werkloosheid na een periode van onderbreking van 24 maanden (berekend van datum tot datum).
Bij ontvangst van uw mededeling per aangetekend schrijven zal het werkloosheidsbureau van de RVA u een brief sturen met informatie over de verplichting om de mededeling elektronisch te verrichten en over de uitzonderingen op dat principe, zodat u daaraan kunt voldoen bij een volgende mededeling.
```

### rva-temporary-unemployment-electronic-communication p-2aea03c43ccae46db27f9e11 (context by lk-c7485b53-e114-4f85-a32a-6d1af727f898)

```text
Ontbreken van de nodige informaticamiddelen
Als u kunt aantonen dat u niet over de nodige informaticamiddelen beschikt, kan de directeur van het RVA-kantoor u een vrijstelling van de elektronische mededeling toekennen.
U kunt die vrijstelling aanvragen per gewone brief gericht aan de dienst Tijdelijke Werkloosheid van het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd.
De aanvraag om vrijstelling moet de volgende verklaring op eer bevatten:
‘Ik bevestig op eer dat ik niet over de nodige informaticamiddelen beschik om een elektronische mededeling te verzenden, aangezien … (bv. ‘… ik niet over een internetverbinding beschik’). Ik vraag dan ook een vrijstelling van het elektronisch verrichten van mijn mededelingen tijdelijke werkloosheid vanaf DD.MM.JJ, en dat voor een periode van 24 maanden, berekend van datum tot datum.’
De vrijstelling wordt toegekend voor een periode van 24 maanden en kan opnieuw voor 24 maanden worden toegekend na de indiening van een nieuwe aanvraag.
```

### rva-communications-royal-decree-2011 p-c2b4a63e0c2d0bf2160597fc (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Art. 4. In artikel 3 van het koninklijk besluit van 13 maart 2011 waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, worden de woorden "geschiedt met een ter post aangetekend schrijven of bij telefaxbericht aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is en" opgeheven;
2° in het tweede lid, 1°, worden de woorden "het RSZ-nummer" vervangen door de woorden "het ondernemingsnummer";
3° in het tweede lid, 2°, worden de woorden "zoals vermeld op de sociale identiteitskaart, alsmede het postnummer van diens woonplaats" opgeheven;
4° het derde lid wordt opgeheven.
```

### socialsecurity-temporary-unemployment-application-about p-2d9eda2380390bbf5bbf14fb (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Grève
L'article 137 § 6 de l'arrêté royal portant sur la réglementation du chômage oblige l'employeur de communiquer électroniquement à l'ONEM le chômage temporaire qui est la conséquence d'une grève.
```

### socialsecurity-temporary-unemployment-application-about p-a5753c657a672bea6fa677c7 (cited by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Modifications et annulations
En cas de communication pour intempéries ou de communication du premier jour de chômage effectif pour causes économiques, une modification ou une annulation est possible jusqu’au 15ème jour du mois suivant le mois au cours duquel survient le premier jour de chômage.
Toutefois, une modification portant sur la date de début du chômage temporaire n’est pas autorisée.
Pour les autres types de chômage, une modification ou annulation est possible jusqu’au 15ème jour du mois suivant le mois au cours duquel survient le dernier jour de chômage.
```

### socialsecurity-temporary-unemployment-application-about p-b77aa3e2a1ccc5d0c6f311c6 (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Chômage temporaire
```

### rva-infosheet-e21-construction-economic-causes p-df4125aab0e21d5fca4f23e9 (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Wat indien u de mededeling niet of laattijdig verstuurd heeft?
Zie verder 'Wat indien u de mededelingen niet, voortijdig of laattijdig verstuurd heeft aan de RVA?’
```

### rva-infosheet-e21-construction-economic-causes p-01a6584d7b2c5399bc6bfdbb (cited by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Wat indien u zich vergist heeft?
Indien de werkgever zich vergist heeft en ten onrechte een mededeling van de eerste effectieve werkloosheidsdag heeft verstuurd, dan moet hij de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren. De wet voorziet dat dit moet gebeuren ten laatste de werkdag volgend op de dag die als eerste effectieve werkloosheidsdag is meegedeeld aan de RVA.
Voorbeeld: u hebt op donderdag 10.04 een mededeling verstuurd van de eerste effectieve werkloosheidsdag wegens werkgebrek vanaf dinsdag 15.04. Naar aanleiding van en onverwachte opdracht is er toch werk. U hebt tot uiterlijk woensdag 16.04 de tijd om uw mededeling van de eerste effectieve werkloosheidsdag te annuleren.
De elektronische toepassing laat toe dat de mededeling na deze datum kan geannuleerd worden. Met deze annulatie wordt evenwel geen rekening gehouden indien blijkt dat de werkgever ter kwader trouw is of de annulaties een repetitief karakter vertonen.
Stelt de werkgever de werknemers later in de maand effectief tijdelijk werkloos, dan moet hij een nieuwe mededeling van de eerste effectieve werkloosheidsdag versturen aan de RVA.
Indien u de eerste - foutieve - mededeling bent vergeten te annuleren vooraleer u een nieuwe mededeling verstuurt, dan zal de RVA u contacteren met de vraag welke mededeling moet worden geannuleerd. Indien u niet reageert, zal de RVA ervan uitgaan dat de tweede mededeling overbodig was. Omdat de eerst medegedeelde datum niet overeenstemt met de eerste werkloosheidsdag vermeld in de ASR scenario 5 (zie verder Maandelijkse elektronische aangifte - ASR scenario 5 ‘Maandelijkse aangifte van de uren tijdelijke werkloosheid of schorsing bedienden’), mag de uitbetalingsinstelling voor die maand geen uitkering betalen. U moet dan loon betalen voor alle dagen van tijdelijke werkloosheid tot aan het einde van de maand (zie verder ‘Wat gebeurt er als de mededelingen niet voortijdig of laattijdig verstuurd worden aan de RVA?’).
```

### rva-infosheet-e21-construction-economic-causes p-8a7bd96d43fa2dc0e29d245f (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Wat indien de arbeidsovereenkomst op de 1ste effectieve werkloosheidsdag omwille van een andere reden geschorst is?
Indien op de eerste effectieve werkloosheidsdag de arbeidsovereenkomst gelijktijdig ook geschorst is omwille van een andere reden (bv. als gevolg van ziekte, individuele vakantie of inhaalrust), dan wordt de mededeling ten aanzien van die arbeider als geldig beschouwd. De arbeider moet die gebeurtenis (ziekte, vakantie …) aanduiden op zijn controlekaart en hij zal voor die dagen geen werkloosheidsuitkeringen ontvangen. In dit geval stemt de door u meegedeelde eerste effectieve werkloosheidsdag dus niet overeen met de eerste dag waarvoor werkloosheidsuitkeringen worden toegekend.
```

### rva-infosheet-e21-construction-economic-causes p-a6f199ef465ac7dab5c0c951 (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Wat moet u vermelden in geval van verschillende tewerkstellingsplaatsen?
Indien er verschillende vaste tewerkstellingsplaatsen zijn, dan wordt de plaats van tewerkstelling vermeld waar de betrokken arbeider in de beschouwde maand voor het eerst tijdelijk werkloos wordt gesteld.
```

### rva-infosheet-e21-construction-economic-causes p-bdd25333dcb1e2e038f7fce3 (cited by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Wat gebeurt er na verzending van de mededeling van de 1ste effectieve werkloosheidsdag?
Van elke elektronische mededeling ontvangt u een ontvangstbericht waarin een uniek nummer staat en de inhoud van de mededeling. U hebt de mogelijkheid om de elektronische mededelingen te consulteren (via de portaalsite van de sociale zekerheid of via batch, afhankelijk van de manier van communicatie die u hebt gebruikt). Indien nodig kunt u de mededeling van de 1ste effectieve dag annuleren binnen een termijn lopend van de 5de werkdag voorafgaand aan de vermelde 1ste effectieve dag en de werkdag die erop volgt (zie hierboven ‘Wat indien u zich vergist heeft?’).
Het bevoegde werkloosheidsbureau verifieert of de mededeling conform is aan de reglementering (bv. of er een voorafgaandelijke mededeling werd verstuurd en of de termijn voor de mededeling van de 1ste effectieve dag werd nageleefd).
Indien de mededeling reglementair in orde is, wordt de inhoud ervan ingebracht in een databank die ter beschikking staat van de uitbetalingsinstellingen (HVW,SYNOVA, ACV, ABVV). Zij raadplegen die gegevens met het oog op het correct uitbetalen van uitkeringen aan de tijdelijk werklozen.
Indien de mededeling reglementair niet in orde is, wordt u daarvan op de hoogte gebracht door het werkloosheidsbureau. U kunt uw situatie dan zo snel mogelijk regulariseren door een nieuwe mededeling te versturen of door de ontbrekende gegevens over te maken. Als de mededeling niet in orde is, voorziet de wet immers in een loonsanctie (zie verder 'Wat indien u de mededelingen niet voortijdig of laattijdig verstuurd heeft aan de RVA?’).
```

### rva-infosheet-e21-construction-economic-causes p-6168bb8b8fde9df59a521ba9 (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
De elektronische aangifte - ASR scenario 2 ‘Aangifte vaststellen recht op tijdelijke werkloosheid of schorsing bedienden’
```

### rva-infosheet-e21-construction-economic-causes p-bee40374eae31705453c6eef (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Tijdelijke werkloosheid – bouwsector - werkgebrek op grond van economische oorzaken voor arbeiders
```

### rva-infosheet-e21-construction-economic-causes p-3ea5fb3808ad512fe6d6ee5b (cited by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Inhoud van deze pagina
E21
Laatste update : 18.03.2025
Snelle toegang
```

### rva-infosheet-e21-construction-economic-causes p-69c96aa6378c10ec3c0517a3 (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Waarom dit infoblad?
Om u te informeren over de te volgen procedure indien u een regeling wil invoeren van tijdelijke werkloosheid wegens werkgebrek om economische redenen voor uw arbeiders in de bouwsector.
De uitgelegde procedure is in het bijzonder gebaseerd op:
het koninklijk besluit van 30.07.2010 tot vaststelling, voor de ondernemingen die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, van de voorwaarden waaronder het gebrek aan werk wegens economische oorzaken de uitvoering van de arbeidsovereenkomst voor werklieden schorst;
```

### rva-temporary-unemployment-electronic-communication p-96d91d7f23590f907fd8068e (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Hoe doet u de elektronische mededeling aan de RVA?
De elektronische mededeling gebeurt via de portaalsite van de sociale zekerheid.
Om een elektronische mededeling te kunnen doen, moet de onderneming toegang hebben tot de beveiligde onlinediensten van de sociale zekerheid.
Als u al een toegang hebt voor de onderneming, kunt u zich aanmelden met uw elektronische identiteitskaart of uw gebruikersnaam en wachtwoord.
Als u nog niet beschikt over een toegang voor uw onderneming, moet een verantwoordelijke van uw onderneming een aanvraag voor elektronische toegang indienen.
Hebt u problemen met de toegang? Neem dan contact op met het contactcenter Eranova (tel. 02/511.51.51 of contactcenter@eranova.fgov.be).
De werkgevers en de sociaal secretariaten kunnen hun mededelingen aan de RVA niet alleen via de portaalsite van de sociale zekerheid doen, maar ook via batch (gestructureerde elektronische berichten).
De nodige info om gestructureerde berichten te versturen vindt u op de site www.socialsecurity.be.
Indien de mededeling betrekking heeft op uitzendkrachten, wordt deze altijd verstuurd door het uitzendkantoor
```

### rva-temporary-unemployment-electronic-communication p-4fc6a66836e3d7c504111b6f (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Tijdelijke werkloosheid - elektronische mededeling van de tijdelijke werkloosheid aan de RVA
```

### rva-temporary-unemployment-electronic-communication p-eafef34c59b4076e9712c491 (cited by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Inhoud van deze pagina
E53
Laatste update : 20.09.2024
Snelle toegang
```

### rva-temporary-unemployment-electronic-communication p-7a4cc34a52d574f644e79f51 (context by lk-d6a44ed3-1936-40d0-b681-4ada2c11469c)

```text
Tijdelijke werkloosheid – Elektronische mededeling aan de RVA
Mededelingen tijdelijke werkloosheid aan de RVA moeten elektronisch gebeuren1, behalve als u zich in een van de situaties bevindt waarvoor een uitzondering geldt op het principe van de verplichte elektronische mededeling (zie 'Vervanging van de elektronische mededeling door een aangetekende brief').
Wanneer u tijdelijke werkloosheid invoert, moet u een aantal formaliteiten vervullen.
Zo moet u in de volgende gevallen een mededeling sturen aan de RVA:
Voorafgaand, bij de invoering van tijdelijke werkloosheid wegens een gebrek aan werk om economische oorzaken;
De aard van de technische stoornis, bij de invoering van tijdelijke werkloosheid wegens een technische stoornis;
De aard van de overmacht, bij de invoering van tijdelijke werkloosheid wegens overmacht (behalve medische overmacht)
in geval van tijdelijke werkloosheid wegens slecht weer, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid wegens een gebrek aan werk om economische oorzaken, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid wegens een technische stoornis, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out.
1 Wet van 03.07.1978 betreffende de arbeidsovereenkomsten, gewijzigd door de programmawet van 04.07.2011, BS van 19.07.2011 en het KB van 14.11.2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft, BS 30.11.2011.
```

### rva-infoblad-e21-construction-economic p-f54da206ca9853b954ccb77b (context by lk-31cb6313-9bcf-4014-a376-e54a1fa8383d)

```text
Hebben de arbeiders recht op uitkeringen tijdelijke werkloosheid?
Werknemers die vanaf 01.07.2022 tijdelijk werkloos worden gesteld wegens economische oorzaken, hebben onmiddellijk recht op uitkeringen en moeten niet voldoen aan toelaatbaarheidsvoorwaarden. Dat betekent dat de ze, afhankelijk van hun leeftijd, tijdens een bepaalde periode (referteperiode) die de uitkeringsaanvraag onmiddellijk voorafgaat, niet een bepaald aantal arbeidsdagen in loondienst (wachttijd) moeten bewijzen.
Voor meer info, zie het infoblad werknemers T32 “Heeft u recht op uitkeringen tijdelijke werkloosheid?”
De gebruikelijke vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o. a. arbeidsgeschikt zijn, de voorwaarden voor de uitoefening van een nevenactiviteit ...).
```

### rva-infoblad-e21-construction-economic p-8e365ffeb9fcee294e3099d9 (cited by lk-31cb6313-9bcf-4014-a376-e54a1fa8383d)

```text
Wat indien u werknemers tijdelijk werkloos stelt terwijl er geen sprake is van een geldige schorsing van de uitvoering van hun arbeidsovereenkomst op grond van werkgebrek wegens economische oorzaken?
In dergelijk geval bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst.
U moet in dergelijk geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA.
U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen.
Deze werkwijze is van toepassing op de ten onrechte betaalde uitkeringen die betrekking hebben op de periode vanaf 1 juli 2022.
```

### rva-infoblad-e21-construction-economic p-f5d704cd7d3c28466829bd67 (context by lk-31cb6313-9bcf-4014-a376-e54a1fa8383d)

```text
Wat is het bedrag van de uitkering voor tijdelijke werkloosheid?
In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Voor de leerlingen beoogd in artikel 1bis van het voormelde KB van 28.11.1969, is het bedrag van de uitkeringen een forfaitair bedrag.
```

### rva-infoblad-e21-construction-economic p-1227ba34fd1e606b27a14da0 (context by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-51173459-3ec8-4572-ac17-b547efa129d2)

```text
In welk geval kunt u een beroep doen op tijdelijke werkloosheid?
U kunt een regeling van tijdelijke werkloosheid ingevolge werkgebrek invoeren indien u het bestaande arbeidsritme in uw onderneming
tijdelijk en
ingevolge economische factoren niet kunt handhaven.
```

### rva-infoblad-e21-construction-economic p-721501c151b1ae1bc1e0eba2 (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Welke arbeidsregeling kunt u invoeren?
Naargelang het werkgebrek, kunt u:
ofwel een regeling van volledige schorsing van de arbeidsovereenkomst invoeren gedurende maximum 4 weken;
ofwel een regeling van gedeeltelijke arbeid invoeren gedurende:
maximum 3 maanden, indien u minder dan 3 arbeidsdagen per week voorziet of minder dan één arbeidsweek op twee (in de elektronische mededeling wordt dit 'grote' schorsing genoemd);
langer, indien u meer arbeidsdagen voorziet (in de elektronische mededeling wordt dit 'kleine' schorsing genoemd). In dit geval voorziet de reglementering geen maximumduur, maar de regeling kan echter niet worden ingevoerd voor onbepaalde duur. Er moet steeds een einddatum worden vermeld met een maximum van 12 maanden.
```

### rva-infoblad-e21-construction-economic p-542663dd427f5ca786dac4aa (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Wat als de maximumduur van een regeling bereikt is?
Als de toegelaten maximumduur van 4 weken of van 3 maanden is bereikt zal er slechts een nieuwe regeling van 'economische werkloosheid' kunnen worden ingevoerd na een werkhervatting van een volledige week (bv. van woensdag tot en met de volgende dinsdag).
Wordt de toegelaten maximumduur overschreden, dan moet u het normale loon betalen voor de daarna gelegen werkloosheidsdagen.
Voorbeeld:
U voert een volledige schorsing in voor 4 weken. Indien u de werkloosheid laat voortduren, moet u loon betalen vanaf de vijfde week.
Dat is ook het geval als u de werkloosheid laat voortduren tot na de einddatum die u hebt meegedeeld, zelfs indien de toegelaten maximumduur nog niet bereikt is.
Regelingen
Modaliteiten
Maximumduur (+ verplichte werkweek)
Volledige schorsing
0 arbeidsdagen
4 weken (28 kalenderdagen) + verplichte werkweek
Gedeeltelijke arbeid
Grote schorsing
< 3 arbeidsdagen / week of
< 1 arbeidsweek/2 weken
(minstens 2 arbeidsdagen)
3 maanden + verplichte werkweek
Gedeeltelijke arbeid
Kleine schorsing
```

### rva-infoblad-e21-construction-economic p-952318851cef910f43b921f3 (context by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
≥ 3 arbeidsdagen / week
of
≥ 1 arbeidsweek/2 weken
12 maanden (RVA)
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

### pc124-economic-unemployment-royal-decree-2010 p-3d3e89c08df0e2067bb0d40b (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 4. Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat.
Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan.
Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken.
Wanneer de regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving.
```

### pc124-economic-unemployment-royal-decree-2010 p-7a3402840c7199f4b1e01110 (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 5. Met toepassing van artikel 51, § 1, vijfde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn.
```

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### pc124-economic-unemployment-royal-decree-2010 p-68f45fba816c17bac0bfe17e (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 6. Dit besluit treedt in werking op 3 september 2010.
```

### pc124-economic-unemployment-royal-decree-2010 p-4acfbb25dc46a4c863219571 (context by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 30 juli 2010.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3; excerpt; retrieve the complete passage with source.passages)

```text
[... 2908 characters before]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen v��r het verstrijken van de bij of krachtens � 1, � 2, eerste lid en � 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (� 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
� 7. De werkgever die zich niet gedraagt naar de bepalingen van �� 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van � 1, � 2, eerste lid, en � 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-3d28c40c-fb08-471c-a91c-e85842a4da96, lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90, lk-51173459-3ec8-4572-ac17-b547efa129d2, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### rva-infoblad-e21-construction-economic p-cc9f4cdbf33852efefc37292 (cited by lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643)

```text
Wanneer moet de kennisgeving gebeuren?
In geval van volledige schorsing, voorziet de regeling voor de bouwsector dat de kennisgeving moet gebeuren ten minste 4 werkdagen vóór de 1ste voorziene werkloosheidsdag.
De zaterdag wordt beschouwd als een werkdag, de zondag niet. De dag van de kennisgeving is inbegrepen in de termijn.
Voorbeeld:
Als de aanplakking op maandag gebeurt, kan de werkloosheidsperiode ten vroegste aanvangen op vrijdag.
In geval van gedeeltelijke arbeid, vindt de kennisgeving minstens 7 kalenderdagen vóór de 1ste voorziene werkloosheidsdag plaats, de dag van de kennisgeving en de eerst voorziene werkloosheidsdag niet inbegrepen.
Voorbeeld:
Wanneer de aanplakking op maandag gebeurt, kan de werkloosheid ten vroegste ingaan vanaf dinsdag van de volgende week.
```

### rva-infoblad-e21-construction-economic p-b32c028bee5ade25dd75966d (cited by lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643)

```text
Hoe moet de kennisgeving gebeuren?
Door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming of door een individuele kennisgeving verstuurd naar de werkloos gestelde arbeiders. De individuele kennisgeving is vooral bedoeld voor werknemers die op het ogenblik van de aanplakking in de onderneming afwezig zijn (bv. ten gevolge van ziekte of verlof), zodat ook zij tijdig op de hoogte gebracht worden van de geplande regeling van tijdelijke werkloosheid.
Zowel een elektronische collectieve kennisgeving (vb. via Intranet) als een elektronische individuele kennisgeving (vb. via sms of mail) kunnen worden gebruikt als alternatief voor respectievelijk de aanplakking of de geschreven individuele kennisgeving, op voorwaarde dat de elektronische kennisgevingen dezelfde waarborgen bieden en voldoende verstaanbaar en toegankelijk zijn.
```

### rva-infoblad-e21-construction-economic p-f14f9e3c41b72a728682eb51 (cited by lk-46324cef-6b91-4dcf-a04c-cf2e72078f71)

```text
Welke vermeldingen moet de kennisgeving bevatten?
De kennisgeving moet het volgende bevatten:
de identiteit van de werknemers die u werkloos stelt (naam, voornaam);
het aantal werkloosheidsdagen en data waarop elke werknemer werkloos zal zijn;
de begindatum en het einde van de regeling.
```

### rva-infoblad-e21-construction-economic p-fecb8f4028c1505df531d50f (context by lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
De voorafgaandelijke mededeling aan de RVA
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-46324cef-6b91-4dcf-a04c-cf2e72078f71, lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### rva-infoblad-e21-construction-economic p-317e39eb9ea6fd7012be9267 (context by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Wat als de arbeider zich vergist bij het invullen van zijn controlekaart C3.2A-bouw?
Als de arbeider doorhalingen heeft aangebracht op zijn controlekaart C3.2A-bouw, mag u hem geen nieuwe kaart afleveren.
Als de arbeider zich vergist heeft bij het invullen van zijn controlekaart, moet hij contact opnemen met het bevoegde werkloosheidsbureau (door zich persoonlijk aan te melden of via zijn uitbetalingsinstelling). In principe zijn geschrapte, doorgehaalde, met typex verbeterde, fout of dubbelzinnig ingevulde dagen op de controlekaart niet vergoedbaar. De directeur van het werkloosheidsbureau kan evenwel de dagen vergoedbaar verklaren indien de arbeider te goeder trouw is en het enkel gaat om een materiële vergissing. Het is echter aan de arbeider om het bestaan van een materiële vergissing te bewijzen.
Hij kan dat doen door bij zijn controlekaart een verklaring op eer toe te voegen. De directeur van het werkloosheidsbureau zal o.a. rekening houden met het al dan niet repetitief karakter van de aanvraag. Een aanvraag wordt beschouwd als repetitief als er in de loop van het jaar dat voorafgaat aan de nieuwe aanvraag tot afwijking al een afwijking werd toegestaan.
```

### rva-infoblad-e21-construction-economic p-879fd3386b558db11de6aacb (cited by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Welke formaliteiten moet u vervullen bij de AANVANG van de tijdelijke werkloosheid?
Deel maandelijks aan de RVA de 1ste effectieve werkloosheidsdag van de maand mee voor elke arbeider.
Verricht een elektronische aangifte (ASR scenario 2) indien de arbeider een uitkeringsaanvraag moet indienen.
Die formaliteiten worden hieronder nader toegelicht.
```

### rva-infoblad-e21-construction-economic p-0b94043747b83f4b4627daf4 (context by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Maandelijkse mededeling van de 1ste effectieve werkloosheidsdag aan de RVA
```

### rva-infoblad-e21-construction-economic p-6192ceebe48e6b2049b26f85 (cited by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Wanneer moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag gebeuren?
U moet elke maand en voor elke arbeider die tijdelijk werkloos wordt gesteld wegens werkgebrek omwille van economische redenen, aan de RVA de eerste effectieve werkloosheidsdag van de maand meedelen.
U bent vrijgesteld van die mededeling als u tijdens de betrokken kalendermaand al een mededeling hebt gedaan van een eerste effectieve dag van tijdelijke werkloosheid wegens slecht weer of technische stoornis voor de betrokken arbeider(s).
De mededeling moet worden verstuurd:
ofwel de eerste effectieve werkloosheidsdag;
ofwel de volgende (*) werkdag;
ofwel, indien u met zekerheid weet dat de arbeider werkloos zal zijn, ten vroegste de vijfde werkdag (*) die voorafgaat aan de eerste effectieve werkloosheidsdag. De elektronische toepassing aanvaardt de mededeling indien ze ten vroegste de zevende kalenderdag die voorafgaat aan de eerste effectieve werkloosheidsdag is verstuurd.
(*) Onder ‘werkdag’ worden alle dagen van de week verstaan met uitzondering van de zondagen, de feestdagen, de vervangende feestdagen en de brugdagen.
Opmerking: indien de volgende werkdag een zaterdag is, aanvaardt de RVA dat de mededeling verstuurd wordt de volgende maandag.
Voor een deeltijdse arbeider die gewoonlijk werkzaam is van maandag tot woensdag, mag de mededeling van de eerste werkloosheidsdag:
gelegen op maandag, ook worden verstuurd op de voorgaande dinsdag of op de volgende dinsdag;
gelegen op woensdag, ook worden verstuurd op de voorgaande donderdag of op de volgende donderdag.
Opgelet: Het is belangrijk dat de voorafgaandelijke mededeling wordt verstuurd vóór de mededeling van de eerste effectieve werkloosheidsdag.
Voorbeeld: als de voorafgaandelijke mededeling op donderdag wordt verstuurd voor een volledige schorsing vanaf de volgende dinsdag, dan kan de mededeling van de eerste effectieve werkloosheidsdag ten vroegste worden verstuurd op donderdag, aangezien er geen geldige mededeling bestaat voor de voorgaande periode.
```

### rva-infoblad-e21-construction-economic p-adc99e681fb677fe9434cb8e (context by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Wat met een feestdag, vervangende feestdag, brugdag?
Indien een feestdag in het weekend valt, dan wordt de volgende maandag in principe als de vervangende feestdag beschouwd.
Voorbeeld: 11.11 valt op een zaterdag. Indien de eerste effectieve werkloosheidsdag van de maand valt op vrijdag 09.11, dan moet de mededeling ten laatste worden verstuurd op dinsdag 13.11 (maandag 12.11 wordt beschouwd als de vervangende feestdag).
De elektronische toepassing houdt in eerste instantie geen rekening met vervangingsdagen. Daarom krijgt u, indien u de mededeling elektronisch verstuurt op dinsdag 13.11 een waarschuwing. U mag die boodschap negeren door op ‘volgende’ te klikken. Als de aangifte een dag later gebeurt omwille van:
een vervangende feestdag gelegen op de maandag, indien de feestdag gelegen was in het weekend, moet u geen bijkomende info vermelden;
een vervangende feestdag in een andere hypothese, moet u in de zone opmerkingen het volgende vermelden: ‘##.##.####' = vervangende feestdag voor '##.##.####’.
Hetzelfde geldt voor collectief vastgelegde brugdagen.
Voorbeeld: de feestdag van 01.11 valt op een donderdag. Vrijdag 02.11 is binnen het bedrijf een collectief vastgestelde brugdag. De eerste effectieve werkloosheidsdag valt op woensdag 31.10. U mag de mededeling ten laatste versturen op maandag 05.11. U vermeldt in de zone opmerkingen ’02.11.#### = collectieve brugdag’.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-cb0a4d615f797411e7b73f28 (context by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Art. 5. In artikel 3, § 2, van hetzelfde besluit, worden de woorden " op de mededeling bedoeld in artikel 50 van de voormelde wet van 3 juli 1978 " opgeheven.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-e394a853d1b4101fa69f29bc (cited by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Art. 6. Het koninklijk besluit van 13 maart 2011 waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald, wordt opgeheven.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-38f684ecab8236f9d7563090 (cited by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Art. 7. Op 1 oktober 2012 treden in werking :
1° Hoofdstuk 2 van Titel 4 van de programmawet van 22 juni 2012;
2° dit besluit.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-dc7a9dc33bbf7e97198f1e58 (context by lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Trapani, 20 september 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
```

### rva-infoblad-e21-construction-economic p-773d1caacfb580480dead188 (context by lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-70f10500-b052-48d8-abb9-aaa47da89cef, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Wie verricht de formaliteiten in geval van tijdelijke werkloosheid?
U of uw sociaal secretariaat, als uw mandataris.
Indien u uitzendkrachten tewerkstelt, worden bepaalde formaliteiten verricht door het uitzendkantoor.
```

### rva-infoblad-e21-construction-economic p-e6b2de4d256618583b2681ed (cited by lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Welke formaliteiten moet u vervullen VOOR de aanvang van de tijdelijke werkloosheid?
Kennisgeving van de voorziene werkloosheid aan de arbeiders;
Versturen van een voorafgaandelijke mededeling aan de RVA;
Mededeling aan de ondernemingsraad (of aan de vakbondsafgevaardigde);
Voor zover nog van toepassing is, overhandigen van een controleformulier C3.2A-bouw aan elke arbeider, vóór de aanvang van elke maand, zelfs indien u geen tijdelijke werkloosheid voorziet voor die maand.
Die formaliteiten worden hieronder nader uitgelegd.
```

### rva-infoblad-e21-construction-economic p-0d31e2fe16e96c8bf4b2744b (context by lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643, lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
De kennisgeving van de voorziene werkloosheid aan de arbeiders
```

### rva-infoblad-e21-construction-economic p-dca1d6ef6a9302e068dd84c8 (context by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

```text
In welke gevallen moet u opnieuw een verplichte werkweek invoeren?
Wanneer de regeling van volledige schorsing of gedeeltelijke arbeid de wettelijke maximumduur van 4 weken of 3 maanden bereikt, moet u gedurende een volledige werkweek opnieuw de regeling van volledige arbeid invoeren, vooraleer u een nieuwe regeling (volledige schorsing of gedeeltelijke arbeid) kunt invoeren.
Onder volledige werkweek wordt een ononderbroken periode van 7 kalenderdagen verstaan(bv. van woensdag tot en met dinsdag van de volgende week).
Als u de verplichte werkweek niet naleeft, moet u een loon betalen voor het ontbrekend aantal dagen.
```

### rva-infoblad-e21-construction-economic p-ed2e092912f2bf98eebfe2cc (cited by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

```text
Welke dagen worden gelijkgesteld met een werkhervatting voor de verplichte arbeidsweek?
Een aantal dagen wordt gelijkgesteld met een effectieve werkhervatting (KB van 03.05.1999 tot vaststelling van sommige afwezigheden die gelijkgesteld worden met de herinvoering van een regeling van volledige arbeid nadat de schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken de maximumduur heeft bereikt). Het gaat onder andere om feestdagen, individueel genomen vakantiedagen (inclusief overgedragen vakantiedagen ten gevolge van ziekte), dagen inhaalrust voor overuren of in het kader van de arbeidstijdvermindering en ziektedagen.
Tijdelijke werkloosheid ingevolge slecht weer en een periode van collectieve sluiting van de onderneming ingevolge jaarlijkse vakantie, worden niet gelijkgesteld. Indien een van die gebeurtenissen zich voordoet in de verplichte werkweek, moet die worden verlengd met het aantal niet-gewerkte dagen ten gevolge van die gebeurtenis.
Bv. van maandag tot vrijdag is een verplichte werkweek. Indien op woensdag niet gewerkt kan worden ingevolge slecht weer, kunnen de werknemers pas vanaf dinsdag van de daaropvolgende week tijdelijk werkloos worden gesteld, ook indien u tijdig de formaliteiten heeft verricht om tijdelijke werkloosheid wegens werkgebrek in te voeren vanaf maandag van de daaropvolgende week.
Een periode van collectieve sluiting wegens inhaalrust in het kader van arbeidsduurvermindering, wordt gelijkgesteld met een werkhervatting op voorwaarde dat deze periode als een regelmatige onderbreking van de arbeid is opgenomen in de werkroosters van de onderneming.
Voorbeeld: voor de bouwsector kunnen de collectief vastgestelde inhaalrustdagen op het einde van het jaar gelijkgesteld worden met een werkhervatting op voorwaarde dat deze periode is opgenomen in de werkroosters vermeld in het arbeidsreglement.
```

### absences-resumption-royal-decree-1999 p-4fa72f977e93efe5ab921047 (context by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

```text
Tekst
```

### absences-resumption-royal-decree-1999 p-135d07756544afe1390a6762 (cited by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

```text
Artikel 1. Worden gelijkgesteld met de herinvoering van een regeling van volledige arbeid, bedoeld bij artikel 51, § 2, eerste lid, § 3, eerste lid en § 6, tweede lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten :
1° de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bedoeld bij de artikelen 26, 27, 28, 2°, 2°bis, 3°, 4° en 5°, 29, 30, 30bis, 31 en 49 van dezelfde wet van 3 juli 1978;
2° de dagen waarop de werknemer, buiten de periode waarin de onderneming wegens jaarlijkse vakantie gesloten is, jaarlijkse vakantie neemt;
3° de dagen waarop de werknemer met behoud van loon van het werk wegblijft om een nieuwe dienstbetrekking te zoeken;
4° de periodes van schorsing van de uitvoering van de arbeidsovereenkomst wegens volledige onderbreking van de beroepsloopbaan;
5° de feestdagen, de vervangingsdagen voor een feestdag en de inhaalrust ingevolge arbeid verricht op zon- en feestdagen;
6° de inhaalrust ingevolge de overschrijdingen van de normale grenzen van de arbeidsduur;
7° de compensatierustdagen ter verkorting van de arbeidsduur genomen buiten de periode waarin de onderneming wegens deze compensatierust gesloten is;
8° de compensatierustdagen ter verkorting van de arbeidsduur genomen binnen de periode waarin de onderneming wegens deze compensatierust gesloten is, op voorwaarde dat deze periode als regelmatige onderbreking van de arbeid in de werkroosters die in de onderneming van toepassing zijn, is opgenomen;
9° de dagen van staking, op voorwaarde dat de staking niet plaatsgrijpt naar aanleiding van een rechtstreeks conflict met de werkgever.
```

### absences-resumption-royal-decree-1999 p-dd99af3c2fdd3c3d603b2cd2 (cited by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

```text
Art. 2. Dit besluit treedt in werking de eerste dag van de tweede maand volgend op die gedurende welke het in het Belgisch Staatsblad is bekendgemaakt.
```

### absences-resumption-royal-decree-1999 p-37d6ca0304909eecca9e09b0 (context by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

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
Dossiernummer : 1999050366
Naar boven
Naar boven
```

### absences-resumption-royal-decree-1999 p-f532638d1855cb4963a51dd4 (cited by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

```text
Titel
1999012339
3 MEI 1999. - Koninklijk besluit tot vaststelling van sommige afwezigheden die gelijkgesteld worden met de herinvoering van een regeling van volledige arbeid nadat de schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken de maximumduur heeft bereikt.
Bron: Tewerkstelling en Arbeid
Publicatie: 23 juni 1999
Nummer: 1999012339
bladzijde: 23696
Dossiernummer: 1999-05-03/66
Inwerkingtreding : 1 augustus 1999
```

### absences-resumption-royal-decree-1999 p-c9a3b819f06a82ce08ea20ed (context by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

```text
Inhoudstafel
```

### absences-resumption-royal-decree-1999 p-f2eb87418509e86c8f926cc8 (context by lk-70f10500-b052-48d8-abb9-aaa47da89cef)

```text
Art. 3. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### rva-infoblad-e21-construction-economic p-fd185859e15ff5fd58f35303 (cited by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Wanneer moet u de voorafgaandelijke mededeling doen?
De voorafgaandelijke mededeling moet gebeuren binnen dezelfde termijn als de kennisgeving aan de werknemers.
```

### rva-infoblad-e21-construction-economic p-1e924ddeaf21baee3ecd3965 (context by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Wie verstuurt de voorafgaandelijke mededeling voor de arbeiders uitzendkrachten?
Voor de uitzendkrachten worden de mededelingen tijdelijke werkloosheid verstuurd door het uitzendkantoor. Het uitzendkantoor vermeldt dan dat de mededelingen worden verstuurd voor uitzendkrachten, en vermeldt tevens de naam en het KBO-nummer van uw onderneming.
```

### rva-infoblad-e21-construction-economic p-59b2106f0249ce776fcfeae9 (cited by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Naar waar moet de vooragaandelijke mededeling verstuurd worden?
De mededeling moet worden verstuurd naar het werkloosheidsbureau van de plaats waar de onderneming gevestigd is. Hiermee wordt de exploitatiezetel van de onderneming bedoeld en niet de maatschappelijke zetel.
```

### rva-infoblad-e21-construction-economic p-f43b4a38bb3c91f0bcc9c435 (cited by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Hoe moet u de voorafgaandelijke mededeling doen?
De mededeling moet verplicht elektronisch worden verstuurd(via internet) of via een gestructureerde elektronische boodschap (via batch).
```

### rva-infoblad-e21-construction-economic p-3808b176086cf2afdbe78d35 (cited by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Via internet?
Via de portaalsite van de sociale zekerheid (www.socialsecurity.be > rubriek Onderneming > Sociale risico’s > Tijdelijke werkloosheid).
Om een elektronische aangifte te kunnen verrichten, moet u toegang hebben tot de beveiligde onlinediensten van de Sociale Zekerheid.
Indien u al over een toegang voor uw onderneming beschikt, kunt u zich aanmelden met uw elektronische identiteitskaart of uw gebruikersnaam en een wachtwoord (www.socialsecurity.be > rubriek Onderneming > aanmelden);
Indien u nog niet over een toegang voor uw onderneming beschikt, moet een verantwoordelijke van uw onderneming een elektronische aanvraag tot registratie indienen (www.socialsecurity.be > rubriek Onderneming > Accountbeheer van mijn onderneming > Registreren) en:
ofwel ze ondertekenen met zijn elektronische identiteitskaart en ze online versturen;
ofwel ze afdrukken, ondertekenen en per post opsturen.
Als u problemen heeft in verband met de toegang, kunt u het contactcenter eranova contacteren (tel. 02/511.51.51 of via het contactformulier op de portaalsite).
```

### rva-infoblad-e21-construction-economic p-cfff9cb0f286492551278e3d (context by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Via batch?
U vindt alle nodige informatie voor het versturen van een gestructureerde boodschap op de portaalsite van de sociale zekerheid (www.socialsecurity.be > rubriek Onderneming > Sociale risico’s > Tijdelijke werkloosheid > Help > Helpcentrum).
```

### rva-communications-royal-decree-2011 p-fee328b92d7c5a5035965fb8 (context by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Art. 5. Opgeheven worden :
1° het koninklijk besluit van 20 november 2002 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de elektronische wijze van mededeling betreft;
2° het koninklijk besluit van 3 mei 1999 tot uitvoering van artikel 50, derde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd bij het koninklijk besluit van 20 november 2002.
```

### rva-communications-royal-decree-2011 p-b1bfffb7a7b5e088efa6abf5 (cited by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
Voor de toepassing van artikel 3, § 1, eerste lid, 1° wordt geen rekening gehouden met de mededelingen verzonden voor de inwerkingtreding van dit besluit.
```

### rva-communications-royal-decree-2011 p-3a3dbcd594f92ad947f4fee2 (context by lk-7d71c726-d326-44a5-8fad-9d76ac824cdc)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

