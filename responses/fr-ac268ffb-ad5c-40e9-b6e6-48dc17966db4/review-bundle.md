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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 }
]
```

## lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10

- inputSha256: `f0eabb0ff200aa7770b300b582fa0198c8e61c6c2ebbe7aa6c7d8e139165b64c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10","kind":"exception","title":"Flemish heritage premium via call (Government decree Article 11.2.27, derogation from Article 11.2.1): the call can also admit energy-saving measures, security works and works imposed by other rules or contributing to the aim of the call","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin."}],"actor":{"text":"Applicant for a heritage premium via call.","evidenceIds":["e1"]},"action":{"text":"Can also obtain the premium for energy-saving measures, security works, and works or services that other rules impose or that contribute to the aim stated in the call.","evidenceIds":["e1"]},"conditions":[{"text":"The call provides for it.","evidenceIds":["e1"]},{"text":"The conditions in the call are met.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.27, version 1456018 (publisher start 2022-09-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The ordinary rule of Article 11.2.1, first paragraph, limits the premium to works or services needed to preserve or upgrade heritage features and elements. No separate record of that rule was found, so no typed link is made.","Negative scenario: energy-saving measures do not qualify on this basis if the call does not provide for them.","The other rules of the call stay applicable: the heritage must be protected in its entirety (lk-32c18857-231a-4149-8575-134ddd38cf55), works or services must not start before the award (Article 11.2.27/1, lk-6993e460-eb30-48f8-a323-9f198666c7f4) and the preselection dossier must meet the conditions of Article 11.2.27/3. The derogation names Article 11.2.1, first paragraph, only.","LR5 improvement 2026-12-23: split from lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","LR5 improvement 2026-12-24: the title no longer calls this the fourth paragraph. Article 71 of the Government decree of 2 September 2022 (p-f194f58342c6316a88d3aed0) inserts \"of bijdragen aan de doelstelling, vermeld in de oproep\" in \"artikel 11.2.27, derde lid\": words that now stand in the last paragraph, the derogation. The Codex separates the sentence starting \"Enkel onroerend erfgoed\" from the text before it by a single line break only, which fits that count. In that count the derogation is the third paragraph.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59","evidenceIds":["e1"],"note":"Last paragraph of the same Article 11.2.27 (the third in the count of the legislator), which the compound record left out."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-09-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.27, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b

- inputSha256: `181b0fd0bd6df758aa563a2718546e5f9eff98256ae61e8609ce7982ca9cf0d3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2c39ca5babedd770b0edf13f (context), flemish-heritage-government-decree-2014/p-297194025d36ab07855d1f0f (cited), flemish-heritage-government-decree-2014/p-02add0d9ea5c60ac718ae954 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b","kind":"deadline","title":"Premium for archaeological pre-investigation with ground disturbance: application within 120 days of the formal notice taken of the archaeology note, or of the later note after deferred research","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-297194025d36ab07855d1f0f","versionId":"1368528","versionStart":"2019-04-01","quote":"De premie voor archeologisch vooronderzoek met ingreep in de bodem kan aangevraagd worden vanaf de aktename van de archeologienota tot 120 dagen erna."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-297194025d36ab07855d1f0f","versionId":"1368528","versionStart":"2019-04-01","quote":"Als de archeologienota uitgesteld archeologisch vooronderzoek met ingreep in de bodem als maatregel bevat omdat toepassing is gemaakt van de procedure, vermeld in artikel 5.4.12 tot en met 5.4.19 van het Onroerenderfgoeddecreet van 12 juli 2013, kan de premie pas aangevraagd worden vanaf de aktename van de nota die volgt op de uitvoering van dat uitgestelde vooronderzoek met ingreep in de bodem, tot 120 dagen erna."}],"actor":{"text":"Applicant for archaeological preliminary investigation premium","evidenceIds":["e1","e2"]},"action":{"text":"Applies for the premium within the window that starts with the formal notice taken of the archaeology note.","evidenceIds":["e1"]},"exceptions":[{"text":"Deferred research: if the archaeology note contains deferred pre-investigation with ground disturbance as a measure, because the procedure of Articles 5.4.12 to 5.4.19 of the Heritage Decree of 12 July 2013 was used, the premium can be applied for only from the formal notice taken of the note that follows the completion of that deferred research, until 120 days after it.","evidenceIds":["e2"]}],"timing":[{"text":"Ordinary case: from the formal notice taken of the archaeology note until 120 days after it.","evidenceIds":["e1"]},{"text":"Deferred research: from the formal notice taken of the later note until 120 days after it.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from archived Art. 11.10.8; version 1368528 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The projects that are excluded from this premium, and the transitional rule for notes notified before 1 January 2023, are in lk-8a636701-8aee-4a95-962b-656af14e6cf8.","Negative scenario: with deferred research, an application after the formal notice of the archaeology note but before that of the later note is too early.","LR5 improvement 2026-12-23: quotation e2 extended to the whole sentence and the condition for the later window stated (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.10.8, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5

- inputSha256: `dc5e8319a082f8b5431597c87a8a13a7a147a13901b38789a38fae74c50fd124`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bd0d60ea34323f9a86625ceb (cited), flemish-heritage-government-decree-2014/p-4da9103c9bcc56953abc13c3 (cited), flemish-heritage-government-decree-2014/p-1680c77ef0978984a66b57a0 (context), flemish-heritage-decree-2013/p-7924f883295310a084c6e444 (context), flemish-heritage-decree-2013/p-a219c3b1945528a37c6dc6bf (cited), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-government-decree-2014/p-318d73ecc59d95c4b2f64cc8 (context), flemish-heritage-decree-2013/p-ebd1e5d501dd0751c2a0bbf4 (context), flemish-heritage-decree-2013/p-594963e020bc05018a7b2659 (cited), flemish-heritage-decree-2013/p-475cb2fe3aac6d5b45b67b93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5","kind":"deadline","title":"Inventoried heritage: request of the recognised heritage municipality for missing documents within twenty days, and deemed refusal of the authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4da9103c9bcc56953abc13c3","versionId":"1455963","versionStart":"2023-01-01","quote":"De erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 4.2.6, en of de dossiergegevens een onderzoek ten gronde toelaten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4da9103c9bcc56953abc13c3","versionId":"1455963","versionStart":"2023-01-01","quote":"Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. De erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"Voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, is een voorafgaande toelating van de erkende onroerenderfgoedgemeente vereist als al de volgende voorwaarden zijn voldaan:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"1° de onroerenderfgoedgemeente heeft voor die handelingen een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, opgelegd;"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"2° voor die handelingen is geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bd0d60ea34323f9a86625ceb","versionId":"1455962","versionStart":"2023-01-01","quote":"De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"3° de inventaris van bouwkundig erfgoed;"},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"4° de inventaris van landschappelijk erfgoed."}],"actor":{"text":"The recognised heritage municipality that handles an application for authorisation for acts on inventoried property.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Can ask the applicant, in writing or through the designated digital platform, to add the missing data or documents, and sets the term for doing so. If the applicant does not add them in that term, the authorisation is deemed refused, and the municipality informs the applicant of this in writing or through the platform.","evidenceIds":["e2"]},"conditions":[{"text":"The authorisation is the one of Article 4.1.10/1, § 1, of the Heritage Decree: it concerns acts on immovable property in an established inventory of architectural heritage or landscape heritage.","evidenceIds":["e3","e6","e7","e8"]},{"text":"The recognised heritage municipality imposed an authorisation duty for those acts.","evidenceIds":["e3","e4"]},{"text":"The acts need no environmental permit, and no permit, authorisation, exemption or derogation under the Forest Decree of 13 June 1990 or the decree of 21 October 1997 on nature conservation.","evidenceIds":["e3","e5"]},{"text":"The application is incomplete, or the data in the file do not permit an assessment on the merits.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Request by the municipality: within twenty days, starting on the day after the application was filed.","evidenceIds":["e2"]},{"text":"Answer by the applicant: within the term that the municipality sets.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 4.2.7. (Codex version 1455963; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The article itself does not repeat this scope. It follows from its place in the subsection on the authorisation procedure for acts on inventoried property (Chapter 4, Section 2, Subsection 3) and from Article 4.2.6.","For protected property a separate article applies (Article 6.3.3), under which the heritage agency can also be the authority; see lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9.","Negative scenario: this record does not govern an application for acts on a protected monument.","LR5 improvement 2026-12-23: scope limited to the authorisation for inventoried property, and the second trigger and the notice of the deemed refusal added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.2.7, Art. 4.1.10/1, Art. 4.2.6, Art. 4.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a3ed4d61-1d33-4e71-8309-f839e82fd2cc

- inputSha256: `2c5c64ad969f3ab590231cc490fc3a149b1d691b7fae8aa4400dc10ab25d3729`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-96be122a3f1783eeaaccada9 (context), flemish-heritage-government-decree-2014/p-16a66fbf8fb65b92670da869 (cited), flemish-heritage-government-decree-2014/p-6b22a87927cd505a937a3d86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3ed4d61-1d33-4e71-8309-f839e82fd2cc","kind":"deadline","title":"Heritage research premium: decision of the agency within ninety days","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."}],"actor":{"text":"The heritage agency","evidenceIds":["e1"]},"action":{"text":"Examines whether the application qualifies for a research premium and takes a decision.","evidenceIds":["e1"]},"conditions":[{"text":"An application for a research premium was filed.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the agency asks for missing data or documents, the ninety-day term is suspended during the period that it sets for adding them (lk-e0689c36-3e2f-48c8-8b50-d0b94fbd7aa8).","evidenceIds":["e2"]}],"timing":[{"text":"Ninety days, starting on the day after the application is filed.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 11.3.10, first paragraph (version 1413756, publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period.","The article states no consequence if no decision is taken within ninety days. The commitment of the premium and the copy to the applicant (second paragraph) and the grounds for refusal (fourth paragraph) are not stated as rules in this record.","The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN.","Negative scenario: a heritage premium under the standard procedure has its own decision term (article 11.2.20).","LR5 improvement 2026-12-23: split from the compound record lk-754851ae-3e75-4af0-87c4-5c0cae936f48, which the Opus review claude-20261223-rv2c found to join separately amendable rules. This record states only the decision of the agency and its term (article 11.3.10, first paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-754851ae-3e75-4af0-87c4-5c0cae936f48","evidenceIds":["e1"],"note":"One-rule successor: the decision of the agency and its term (article 11.3.10, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.3.10, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801

- inputSha256: `64be3212b166f6c14f8e63e1d94fa19738d13615d0e776f92b058e7b39b4e8ac`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c917d24742eb9b9326f3d9ef (context), flemish-heritage-government-decree-2014/p-ca96182dff1cc7eb76ef971a (cited), flemish-heritage-government-decree-2014/p-bfd5b4c20648952c51a58139 (context), flemish-heritage-decree-2013/p-7924f883295310a084c6e444 (context), flemish-heritage-decree-2013/p-a219c3b1945528a37c6dc6bf (cited), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-government-decree-2014/p-318d73ecc59d95c4b2f64cc8 (context), flemish-heritage-government-decree-2014/p-bd0d60ea34323f9a86625ceb (cited), flemish-heritage-government-decree-2014/p-4da9103c9bcc56953abc13c3 (context), flemish-heritage-decree-2013/p-ebd1e5d501dd0751c2a0bbf4 (context), flemish-heritage-decree-2013/p-594963e020bc05018a7b2659 (cited), flemish-heritage-decree-2013/p-475cb2fe3aac6d5b45b67b93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801","kind":"obligation","title":"Inventoried heritage: the applicant notifies the holder of the right in rem or the user that the municipal authorisation is granted","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca96182dff1cc7eb76ef971a","versionId":"1455966","versionStart":"2023-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager in voorkomend geval de zakelijkrechthouder of de gebruiker per beveiligde zending de mededeling bezorgen die te kennen geeft dat de toelating is verleend."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"Voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, is een voorafgaande toelating van de erkende onroerenderfgoedgemeente vereist als al de volgende voorwaarden zijn voldaan:"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"1° de onroerenderfgoedgemeente heeft voor die handelingen een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, opgelegd;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"2° voor die handelingen is geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bd0d60ea34323f9a86625ceb","versionId":"1455962","versionStart":"2023-01-01","quote":"De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"3° de inventaris van bouwkundig erfgoed;"},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"4° de inventaris van landschappelijk erfgoed."}],"actor":{"text":"The applicant for a municipal authorisation for acts on inventoried property.","evidenceIds":["e1","e5"]},"action":{"text":"Where applicable, sends the holder of the right in rem or the user, by secured delivery, the notice that the authorisation has been granted.","evidenceIds":["e1"]},"conditions":[{"text":"The authorisation is the one of Article 4.1.10/1, § 1, of the Heritage Decree: it concerns acts on immovable property in an established inventory of architectural heritage or landscape heritage.","evidenceIds":["e2","e5","e6","e7"]},{"text":"The recognised heritage municipality imposed an authorisation duty for those acts.","evidenceIds":["e2","e3"]},{"text":"The acts need no environmental permit, and no permit, authorisation, exemption or derogation under the Forest Decree of 13 June 1990 or the decree of 21 October 1997 on nature conservation.","evidenceIds":["e2","e4"]},{"text":"The authorisation has been granted, explicitly or tacitly.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 4.2.10. (Codex version 1455966; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The article itself does not repeat this scope. It follows from its place in the subsection on the authorisation procedure for acts on inventoried property (Chapter 4, Section 2, Subsection 3) and from Article 4.2.6.","For protected property a different rule applies (Article 6.3.7: a ten-day notice at the site, or secured delivery to a wider group); see lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd.","The article sets no term for the notice and does not explain \"where applicable\" (\"in voorkomend geval\"). A natural reading is that the applicant is not the holder of the right or the user, but the text does not say so.","Negative scenario: this record does not require a ten-day notice at the site.","LR5 improvement 2026-12-23: scope limited to the authorisation for inventoried property (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.2.10, Art. 4.1.10/1, Art. 4.2.6, Art. 4.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a8083196-fa39-4ddb-96a2-7539c692c2e4

- inputSha256: `62b55cd9517df67d897320d1efa48ce5aacdb50b5a35d09165143d33bc81d981`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (context), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (cited), flemish-heritage-government-decree-2014/p-35bf5c0cb421b99248dfff61 (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-government-decree-2014/p-25031aee02581756effd238e (context), flemish-heritage-government-decree-2014/p-49750c41df18e486690dea3e (cited), flemish-heritage-government-decree-2014/p-7286bd402b1b79438f205a89 (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8083196-fa39-4ddb-96a2-7539c692c2e4","kind":"prohibition","title":"Protected cultural landscape construction threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c82bf749c3857115034677b","versionId":"1455975","versionStart":"2023-01-01","quote":"De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c82bf749c3857115034677b","versionId":"1455975","versionStart":"2023-01-01","quote":"1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:\n1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-49750c41df18e486690dea3e","versionId":"1303348","versionStart":"2017-01-01","quote":"Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013."}],"actor":{"text":"Person carrying out works in a protected cultural landscape","evidenceIds":["e1","e2"]},"action":{"text":"Do not start placing a qualifying structure in or on a protected cultural landscape without the standalone authorization of the agency or, where applicable, the recognized heritage municipality.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Both the minimum footprint and minimum height are met; the structure is placed in or on a protected cultural landscape.","evidenceIds":["e1","e2"]},{"text":"The standalone authorization route applies when no other permit, authorization, power, exemption or derogation listed in decree art. 6.4.4 §1 and implementing art. 6.3.1 is required.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Non-permanent and movable structures within a radius of 30 metres of a permitted or deemed-permitted building are excepted from this item.","evidenceIds":["e2"]},{"text":"A specific act expressly exempted by the list accompanying a management plan approved under decree art. 8.1.1 does not require the separate heritage authorization.","evidenceIds":["e3","e4"]},{"text":"Where another listed permit is required, the authorization application is dealt with by the integrated procedure under decree art. 6.4.4 §§2–3, rather than the standalone procedure.","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum ground area 6 m² AND minimum height 4 m; both inclusive.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 6.2.6. (Codex version 1455975; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: arts. 6.2.6(1), 6.2.2, 6.3.1 and decree 6.4.4 read together. Below one threshold or qualifying for this exception does not establish permission under other list items, the protection decision or other planning/environmental legislation. Applicable property-specific plan and permit status must be checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6

- inputSha256: `577ed615483b95afd4933e625755b0c35c61e7e97b6b22774c9c2ff5b2775de8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (context), flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (cited), flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context), flemish-heritage-government-decree-2014/p-92786868a0052424e84000c9 (context), flemish-heritage-government-decree-2014/p-85d41d0c735a9dffb9b88126 (cited), flemish-heritage-government-decree-2014/p-9a35cbd4771ae8af9758125d (context), flemish-heritage-government-decree-2014/p-3fefbd5c1433e5fbfad48055 (context), flemish-heritage-government-decree-2014/p-b5c78c37a7f6e849c665a572 (cited), flemish-heritage-government-decree-2014/p-1c8418d57d659b261990bdb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6","kind":"deadline","title":"Recognised heritage depot subsidy under a cooperation agreement (Government decree Article 10.1.22, first paragraph): the minister decides on the award and the amount by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-05a3d3bf92be270be885e6b8","versionId":"1455991","versionStart":"2023-01-01","quote":"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning en het bedrag van de subsidie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-85d41d0c735a9dffb9b88126","versionId":"1255548","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b5c78c37a7f6e849c665a572","versionId":"1361399","versionStart":"2019-01-01","quote":"De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is."}],"actor":{"text":"The minister.","evidenceIds":["e1"]},"action":{"text":"Decide on the award and the amount of the subsidy for the recognised heritage depot under a cooperation agreement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy application is admissible: filed in time and complete.","evidenceIds":["e1","e3"]}],"timing":[{"text":"By 30 April at the latest of the year in which the admissible subsidy application was filed.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.22, version 1455991 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article gives no consequence if the minister decides later or not at all; do not assume a tacit award or refusal. The notice of the decision is in lk-051e04bf-b00b-4802-880d-e3e43179a5ed.","The rules on filing and completing the application (Article 10.1.20) are not stated in this record.","Negative scenario: for an application declared inadmissible, this article requires no decision on the award.","LR5 improvement 2026-12-23: split from lk-d3702778-5526-4513-b5be-9372d30c352a (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d3702778-5526-4513-b5be-9372d30c352a","evidenceIds":["e1"],"note":"Decision of the minister; e1 repeats e1 of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.22, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf

- inputSha256: `1d3dc0625ecc53f4cfb62d1314719f92b29f741e7d17bc8aa74dce301ee9c260`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (cited), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf","kind":"financial","title":"Premium for archaeological research of human inhumation remains (Government decree Article 11.11.9, second paragraph): the right lapses for good, with recovery, after a final decision of guilt","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie."}],"actor":{"text":"Premium taker, who loses the right. Wrongly paid amounts are recovered from the premium taker; the article is in the passive voice and does not name the recovering authority. The agency decides on and pays this premium (Article 11.11.8).","evidenceIds":["e1","e3","e4"]},"action":{"text":"Loses the right to the premium for archaeological research of human inhumation remains definitively, and wrongly paid amounts are also recovered.","evidenceIds":["e1"]},"conditions":[{"text":"A final judicial or administrative decision finds the premium taker guilty of taking part in the infringement or offence.","evidenceIds":["e1"]},{"text":"The infringement or offence is one mentioned in Articles 11.2.2 and 11.2.4, § 1, of the Immovable Heritage Decree of 12 July 2013, as the first paragraph states.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.11.9, version 1456033, and Article 11.11.8, version 1456032 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period.","An accusation alone leads only to suspension of the commitment or payment (lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4).","The article gives no recovery period, interest rule or procedure. Which amounts count as wrongly paid is not defined.","A separate condition for obtaining this premium (Article 11.11.2, 2°) excludes a premium taker found guilty by a final decision in the last ten years; it is not part of this record.","Negative scenario: an accusation, or a decision that is not yet final, does not trigger the lapse.","LR5 improvement 2026-12-23: split from lk-0b160003-a110-4e16-8016-00000000c8c9 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39); \"final judicial or administrative decision\" is stated as in the text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000c8c9","evidenceIds":["e1"],"note":"Lapse and recovery part of the compound record; the quotation repeats its e2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.11.9, Art. 11.11.8, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aac37896-935b-47f2-91d8-ebbe6003658a

- inputSha256: `b81b03cc77fa3487ff2f6750483c6d3c1346af9af984131467b144e73f7e301b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aac37896-935b-47f2-91d8-ebbe6003658a","kind":"obligation","title":"Flemish heritage premium or research premium (Government decree Article 11.1.2, second paragraph, first sentence): a beneficiary for whom other public contributions are requested adds a complete overview of them to the request for payment of the balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen."}],"actor":{"text":"The beneficiary (premienemer) of a heritage premium or research premium.","evidenceIds":["e1"]},"action":{"text":"Adds a complete overview of the other public contributions to the request for payment of the balance.","evidenceIds":["e1"]},"conditions":[{"text":"Other public contributions are requested.","evidenceIds":["e1"]},{"text":"The request concerns the balance of a heritage premium or a research premium.","evidenceIds":["e1"]}],"timing":[{"text":"Together with the request for payment of the balance.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.1.2, version 1542463 (publisher start 15 April 2026, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The sentence names only the heritage premium and the research premium. Whether a premium under a multi-year premium agreement or an archaeology premium follows the same duty is not settled by this article.","The trigger is that contributions are requested, not that they are received. The article states no separate sanction for a missing overview. The cap that the overview serves is in lk-fe8546b7-f787-439d-8ec8-772d3e421692.","Other documents for the balance of a heritage premium via call are in lk-8b071841-ed87-41e4-af5a-3763dbe36266 (Article 11.2.37).","Negative scenario: if no other public contribution was requested, this sentence requires no overview.","LR5 improvement 2026-12-23: split from lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3); condition and moment of the disclosure duty made explicit.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe","evidenceIds":["e1"],"note":"Disclosure duty of the compound record; e1 repeats the first sentence of its e2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d

- inputSha256: `d3dbba5dfd20d6467ff982910e4adddadb7f7f5d0558f348ba12a888e029c6d7`
- dependencyDigests: `{"lk-b246d817-93a7-4be9-b3df-a1083740649a": "85b997a29fa5dbde2db28a5750923dbfb7e049245c33d6f17ace50c86aff4aa2"}`
- passages: flemish-heritage-government-decree-2014/p-5e530d66130fbff37ba374e3 (context), flemish-heritage-government-decree-2014/p-8ea11c1604ad00e674658a09 (cited), flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d","kind":"prohibition","title":"Flemish heritage operating subsidy (Government decree Article 10.1.50, third paragraph): no cumulation of premiums, subsidies and tax benefits based on the Immovable Heritage Decree for the same activities, works or services","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"Beneficiary of the operating subsidy of Article 10.1.44: a foundation or association with legal personality whose structural work contributes to Flemish immovable heritage policy","evidenceIds":["e1","e2"]},"action":{"text":"May not cumulate premiums, subsidies and tax benefits based on the Immovable Heritage Decree of 12 July 2013 for the same activities, works or services.","evidenceIds":["e1"]},"conditions":[{"text":"The benefits concern the same activities, works or services.","evidenceIds":["e1"]},{"text":"The benefits are based on the Immovable Heritage Decree of 12 July 2013.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.50, version 1553525, and Article 10.1.44, version 1553519 (publisher start 3 December 2026, no end date). The publisher dates are not a verified effective period. The amending decree that inserted these articles is not archived, so its entry into force and any transitional rule are UNKNOWN.","The ban has no threshold: it applies also when the joint contributions stay below 100% of the costs.","The sentence itself does not name the operating subsidy. Its scope is read from its place in the article on that subsidy; whether it also reaches combinations without an operating subsidy is not settled. Premiums have their own cumulation rule in Article 11.1.2.","The article states no specific sanction for a prohibited cumulation; the consequence was not determined.","Negative scenario: a grant of another authority that is not based on the Immovable Heritage Decree falls under the 100% cap and not under this ban.","LR5 improvement 2026-12-23: split from lk-02aac12d-12e9-43ee-8f26-25f9a8756907 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-02aac12d-12e9-43ee-8f26-25f9a8756907","evidenceIds":["e1"],"note":"Cumulation ban of the compound record; the quotation repeats its e3."},{"type":"EXCEPTION_TO","target":"lk-b246d817-93a7-4be9-b3df-a1083740649a","evidenceIds":["e1"],"note":"Limits the co-financing that the first paragraph allows up to the total and demonstrated costs."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.50, Art. 10.1.44, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0afb526-f05b-4f88-8345-008994c2bdb5

- inputSha256: `fe67ec70606feeb07694fa0f68a0ef35c3a1c31b00062334db7d9f8a75eba2ed`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-078f045e024698a1f0044d62 (context), flemish-heritage-government-decree-2014/p-e1721cecfcdfce2c634b8190 (cited), flemish-heritage-government-decree-2014/p-ad4bc4e97ba54c7fbfa8d03f (context), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-government-decree-2014/p-35bf5c0cb421b99248dfff61 (cited), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0afb526-f05b-4f88-8345-008994c2bdb5","kind":"deadline","title":"Heritage authorisation granted in first instance (Government decree Article 6.3.11): it lapses if the works have not started after two years or are interrupted for more than three consecutive years","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.6, 1°."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"Als voor de werken een premie is aangevraagd, wordt de vervaltermijn geschorst zolang de premie niet is toegekend."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35bf5c0cb421b99248dfff61","versionId":"1455976","versionStart":"2023-01-01","quote":"het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit."}],"actor":{"text":"Holder of a heritage authorisation granted in first instance by the heritage agency or by a recognised heritage municipality.","evidenceIds":["e1","e2","e4"]},"action":{"text":"The authorisation lapses if the works have not started two years after it was granted, or if they are interrupted for more than three consecutive years.","evidenceIds":["e1"]},"conditions":[{"text":"The authorisation was applied for under the separate procedure of Articles 6.3.2 to 6.3.11 and granted, expressly or tacitly, by the decision notified under Article 6.3.6, point 1.","evidenceIds":["e2","e4","e5"]}],"exceptions":[{"text":"If a premium was requested for the works, the lapse period is suspended for as long as the premium has not been granted.","evidenceIds":["e3"]}],"timing":[{"text":"The two-year period starts on the day after the date of the notification of the decision to the applicant (Article 6.3.6, point 1).","evidenceIds":["e2"]}],"quantities":[{"text":"Two years without a start; more than three consecutive years of interruption.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 6.3.11, version 1361021 (publisher start 1 January 2019, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","An authorisation granted on administrative appeal follows Article 6.3.26 (lk-b4be44ff-5fe0-43d1-a914-5244c907a717), with another starting point and no premium suspension in its text. Works that need an environmental permit or a permit under the Forest Decree or the Nature Decree follow Article 6.4.4 of the Heritage Decree; this record says nothing about the lapse of those permits.","The text does not say what happens to the suspension when the premium is refused or the request is withdrawn, or how the suspension affects the interruption period. The amending decree behind the 2019 version, with any transitional article, is not archived; whether older authorisations follow an earlier rule is UNKNOWN.","Negative scenario: an interruption of exactly three consecutive years is not \"more than three\" and does not lead to lapse under this article.","LR5 improvement 2026-12-23: split from lk-b388b265-a2f5-4add-a6f2-dd11d49f546d (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415); limited to first-instance authorisations, starting point quoted in full and the lapse stated as a legal consequence instead of a duty to track it.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b388b265-a2f5-4add-a6f2-dd11d49f546d","evidenceIds":["e1","e2","e3"],"note":"First-instance rule of the parent record; the quotations repeat its e1 to e3, with e2 completed."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.3.6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b246d817-93a7-4be9-b3df-a1083740649a

- inputSha256: `85b997a29fa5dbde2db28a5750923dbfb7e049245c33d6f17ace50c86aff4aa2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-5e530d66130fbff37ba374e3 (context), flemish-heritage-government-decree-2014/p-8ea11c1604ad00e674658a09 (cited), flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b246d817-93a7-4be9-b3df-a1083740649a","kind":"financial","title":"Flemish heritage operating subsidy (Government decree Article 10.1.50, first and second paragraphs): contributions of all authorities for the same activities are capped at 100% of the costs, and the subsidy is reduced by the excess","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"The authority side: the minister grants the operating subsidy of Article 10.1.44, and the agency informs the applicant of the reduction. The second paragraph is in the passive voice and does not name who decides on the reduction.","evidenceIds":["e2","e3"]},"action":{"text":"Reduces the operating subsidy when the joint contributions of the authorities exceed 100%, until they equal 100% of the total and accepted costs. Up to the total and demonstrated costs, other funding from other authorities for the same activities, including European funds, may stand beside the subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The beneficiary, a foundation or association with legal personality whose structural work contributes to Flemish immovable heritage policy, receives the operating subsidy of Article 10.1.44.","evidenceIds":["e3"]},{"text":"It also receives funding from other authorities, including any European funds, for the same activities.","evidenceIds":["e1"]},{"text":"It appears that the joint contributions of the authorities exceed 100%.","evidenceIds":["e2"]}],"timing":[{"text":"The agency informs the applicant of the decision to apply the reduction. The article gives no time limit for this.","evidenceIds":["e2"]}],"quantities":[{"text":"Cap: the total and demonstrated costs. Reduction: to 100% of the total and accepted costs.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.50, version 1553525, and Article 10.1.44, version 1553519 (publisher start 3 December 2026, no end date). The publisher dates are not a verified effective period. The amending decree that inserted these articles is not archived, so its entry into force and any transitional rule are UNKNOWN.","Staying below the cap does not make every combination lawful: the third paragraph excludes cumulation of benefits based on the Immovable Heritage Decree for the same activities, works or services (lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d).","The first paragraph speaks of \"demonstrated\" costs (aangetoonde kosten) and the second of \"accepted\" costs (aanvaarde kosten). The article does not explain the difference.","Negative scenario: an operating subsidy and a grant of another authority that together stay at or below the demonstrated costs lead to no reduction under this rule.","LR5 improvement 2026-12-23: split from lk-02aac12d-12e9-43ee-8f26-25f9a8756907 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39); the reduction is stated as an act of the authority side, not of the beneficiary.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-02aac12d-12e9-43ee-8f26-25f9a8756907","evidenceIds":["e1","e2"],"note":"Cap and reduction part of the compound record; the quotations repeat its e1 and e2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.50, Art. 10.1.44, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8

- inputSha256: `a66a3de7f0ee60fbc34871130ddbaae77d28c551217f97095d1b0a2767b93dcd`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6e68750678e83e6e09b72a20 (context), flemish-heritage-government-decree-2014/p-1b1c23c70f605c9738c01671 (cited), flemish-heritage-government-decree-2014/p-e28d4a398788ec2d5d37b1d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8","kind":"deadline","title":"Integrated heritage management plan reporting and maintenance log","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1b1c23c70f605c9738c01671","versionId":"1361371","versionStart":"2019-01-01","quote":"De zakelijkrechthouder, de gebruiker of hun gevolmachtigde volgt de uitvoering van het geïntegreerde beheersplan op en rapporteert daarover om de zes jaar aan het behandelende agentschap, te rekenen vanaf de datum van de goedkeuring van het geïntegreerde beheersplan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1b1c23c70f605c9738c01671","versionId":"1361371","versionStart":"2019-01-01","quote":"Het rapport bevat minstens een onderhoudslogboek."}],"actor":{"text":"Rights holder, user or authorised representative","evidenceIds":["e1","e2"]},"action":{"text":"Monitor implementation and report to the handling agency with at least a maintenance log.","evidenceIds":["e1","e2"]},"timing":[{"text":"Every six years from integrated plan approval.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 8.3.8; version 1361371 (2019-01-01T00:00:00 to ?); batch P1-015 package rq-863df514f9d08060dba2fefe8e62f0eb. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 8.3.8, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4be44ff-5fe0-43d1-a914-5244c907a717

- inputSha256: `ef19921e821064b6e2f76996345be55b7e8ca089833c4464cd309f59368af8d6`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-ad4bc4e97ba54c7fbfa8d03f (context), flemish-heritage-government-decree-2014/p-56ef9772534674be67adca13 (cited), flemish-heritage-government-decree-2014/p-f9373afb163cae12bef081ee (context), flemish-heritage-government-decree-2014/p-35bf5c0cb421b99248dfff61 (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (cited), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (context), flemish-heritage-government-decree-2014/p-e90ac51bc163a489ac056455 (context), flemish-heritage-government-decree-2014/p-804b2ba315f47e59f23c364e (cited), flemish-heritage-government-decree-2014/p-e49f7b2c659dd07ebfb18f95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4be44ff-5fe0-43d1-a914-5244c907a717","kind":"deadline","title":"Heritage authorisation granted on administrative appeal (Government decree Article 6.3.26): it lapses if the works have not started after two years or are interrupted for more than three consecutive years","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-56ef9772534674be67adca13","versionId":"1361024","versionStart":"2019-01-01","quote":"De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-56ef9772534674be67adca13","versionId":"1361024","versionStart":"2019-01-01","quote":"De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.21."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-77f01e3be6e73ec8d363d6ec","versionId":"1455977","versionStart":"2023-01-01","quote":"bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-804b2ba315f47e59f23c364e","versionId":"1361351","versionStart":"2019-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, herleeft de beslissing die in eerste aanleg genomen is."}],"actor":{"text":"Holder of a heritage authorisation granted by the minister on administrative appeal.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The authorisation lapses if the works have not started two years after it was granted, or if they are interrupted for more than three consecutive years.","evidenceIds":["e1"]},"conditions":[{"text":"The authorisation was granted by the decision on appeal that the minister notifies under Article 6.3.21.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If the minister does not decide on the appeal in time, the first-instance decision revives, so there is no authorisation granted on appeal.","evidenceIds":["e4"]}],"timing":[{"text":"The two-year period starts on the day after the date of the notification of the decision on appeal (Article 6.3.21).","evidenceIds":["e2"]}],"quantities":[{"text":"Two years without a start; more than three consecutive years of interruption.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 6.3.26, version 1361024 (publisher start 1 January 2019, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Unlike Article 6.3.11 (lk-b0afb526-f05b-4f88-8345-008994c2bdb5), this article contains no suspension while a premium request is pending. Whether the suspension of Article 6.3.11 can nevertheless apply is UNKNOWN; do not assume it.","If the minister does not decide in time, the first-instance decision revives (Article 6.3.20). The text does not say when the two-year period of a revived authorisation starts: UNKNOWN. The amending decree behind the 2019 version, with any transitional article, is not archived; whether older authorisations follow an earlier rule is UNKNOWN.","Negative scenario: an authorisation granted in first instance against which no appeal was lodged does not fall under this article.","LR5 improvement 2026-12-23: recorded as a successor of lk-b388b265-a2f5-4add-a6f2-dd11d49f546d (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415), which stated the first-instance starting point and the premium suspension for every heritage authorisation.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b388b265-a2f5-4add-a6f2-dd11d49f546d","evidenceIds":["e1","e2"],"note":"Appeal rule, which the parent record covered by speaking of every heritage authorisation without this article."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.3.21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b8da3f17-0a74-4b7f-b200-91d7041a3812

- inputSha256: `c92d32e9556ca67a9dcdc0e1a05d0bb92cf938487e9730adbd31b766cd5eab9c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-20eeee870f79c3af01914d7e (context), flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (cited), flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8da3f17-0a74-4b7f-b200-91d7041a3812","kind":"deadline","title":"Heritage depot subsidy application deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6fb5d991a06f3a0e0451095f","versionId":"1455990","versionStart":"2023-01-01","quote":"De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk 15 januari van elk jaar."}],"actor":{"text":"Heritage depot subsidy applicant","evidenceIds":["e1"]},"action":{"text":"Submit a written application to the agency by 15 January annually; it may be submitted with a recognition application.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.18. (Codex version 1455990; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.18, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bff94924-80ef-4605-b22d-4fc78d0d3c84

- inputSha256: `0f421767f93345fbb95778821b902b854ba6aed8050acff52abb86c1b39f2adb`
- dependencyDigests: `{"lk-8b071841-ed87-41e4-af5a-3763dbe36266": "d47a937b2923e17e56cca97f69fc333c4df7e051089ecac94afc397c1f9e72f0"}`
- passages: flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (context), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (cited), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-government-decree-2014/p-8d23b9ff0dd8a54073676546 (context), flemish-heritage-government-decree-2014/p-9bccc3917c0762e46b4b037d (cited), flemish-heritage-government-decree-2014/p-39eaaaddaf1b47f2618e7bf5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bff94924-80ef-4605-b22d-4fc78d0d3c84","kind":"deadline","title":"Flemish heritage government decree art. 11.2.37, fourth paragraph (version from 1 January 2023): if the request to pay the balance of a heritage premium via call is incomplete, the heritage agency may within sixty days ask for the missing data or documents and set a term; if the applicant does not add them within that term, the request is deemed refused","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9bccc3917c0762e46b4b037d","versionId":"1413752","versionStart":"2020-12-15","quote":"2° hij heeft niet conform artikel 11.2.37 verzocht om de uitbetaling van het saldo van de erfgoedpremie"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9bccc3917c0762e46b4b037d","versionId":"1413752","versionStart":"2020-12-15","quote":"In de volgende gevallen wordt een premienemer geacht afstand te doen van de erfgoedpremie via oproep:"}],"actor":{"text":"The applicant for payment, that is the premium beneficiary (premienemer); the heritage agency (agentschap) asks for what is missing.","evidenceIds":["e1","e4"]},"action":{"text":"Must add the missing data or documents within the term the agency sets; if it does not, the payment request is deemed refused.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The request to pay the balance of a heritage premium via call is incomplete or does not allow an examination on the merits.","evidenceIds":["e1","e4","e5","e6"]},{"text":"The agency has asked for the missing items in writing or through the designated digital platform and has set the term.","evidenceIds":["e1"]}],"timing":[{"text":"The agency may ask within sixty days, counted from the day after the day on which the payment request was filed.","evidenceIds":["e1"]},{"text":"The applicant answers within the term that the agency sets in its request; the article gives no minimum or maximum.","evidenceIds":["e1","e2"]},{"text":"The agency informs the applicant of the deemed refusal; the article sets no term for that notice.","evidenceIds":["e3"]}],"quantities":[{"text":"60 days for the agency to ask.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.2.37 is quoted in Codex version 1456019 (from 1 January 2023), without an end date; no future version is archived. Art. 72 of the Flemish Government decree of 2 September 2022 (archived) replaced this paragraph from 1 January 2023; the wording before that date is not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The text does not say what follows if the agency does not ask within sixty days; that the request then counts as complete must not be assumed. Whether a new payment request can be filed after a deemed refusal, within the one-year limit of art. 11.2.41, is not stated and is unknown. No appeal is mentioned in the article.","Construction relevance: documents that come from the contractor or subcontractors (site reports, product sheets, as-built certificates) can be the missing items, so a late answer by them can cost the client its premium balance; the article puts no duty on them.","The standard procedure has a parallel rule in art. 11.2.23, third paragraph, not covered here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-8b071841-ed87-41e4-af5a-3763dbe36266","evidenceIds":["e4","e1"],"note":"The request that can be incomplete is the request and dossier recorded there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.37, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3e51d94-194a-48f1-b16d-132f49b986d9

- inputSha256: `f8fd2e223445141f59cc2f7c3e1e0768cb975f8247349bcd23f563a5921be899`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c908f6d3e7f38c1ddeda3a96 (context), flemish-heritage-government-decree-2014/p-ca68509b93467a8c320c3854 (cited), flemish-heritage-government-decree-2014/p-5688819d0cb2218d1ff3f899 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context), flemish-heritage-government-decree-2014/p-f13496e837d563cc313653c0 (context), flemish-heritage-government-decree-2014/p-897e00855ef8e063928ba92d (cited), flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (context), flemish-heritage-government-decree-2014/p-dd40d7c55db7a4b52f423a4c (context), flemish-heritage-government-decree-2014/p-98ea19434678d5b17c3e9cb2 (cited), flemish-heritage-government-decree-2014/p-96fa6faea1cc1af34a4dfc46 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3e51d94-194a-48f1-b16d-132f49b986d9","kind":"obligation","title":"Flemish heritage government decree art. 11.5.2, 1° (version from 15 December 2020): where a heritage premium above 50% via call, a research premium or a multi-year agreement premium is requested, the appointment of designers and contractors must at least take account of relevant qualifications, general expertise for the project and the share of the assignment they will carry out themselves","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"Als een erfgoedpremie van meer dan 50 % volgens de procedure via oproep of een onderzoekspremie of een premie op basis van een meerjarenpremieovereenkomst aangevraagd wordt, gelden de volgende bepalingen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"1° bij de aanstelling van ontwerpers en uitvoerders wordt minstens rekening gehouden met de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"a) de relevante studie- en beroepskwalificaties;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"b) de algemene deskundigheid met betrekking tot de specifieke projectopdracht;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"c) een vermelding van het gedeelte van de opdracht dat de ontwerper of uitvoerder minstens in eigen beheer zal uitvoeren;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-897e00855ef8e063928ba92d","versionId":"1413746","versionStart":"2020-12-15","quote":"2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-98ea19434678d5b17c3e9cb2","versionId":"1413714","versionStart":"2020-12-15","quote":"De premienemer is verantwoordelijk voor het bewaken van de kwaliteit bij de uitvoering van de werken of diensten."}],"actor":{"text":"The premium beneficiary (premienemer) as client that appoints designers and contractors; the article is written in the passive and does not name the person.","evidenceIds":["e2","e6","e8"]},"action":{"text":"Takes at least these elements into account when appointing: (a) the relevant study and professional qualifications, (b) the general expertise for the specific project assignment, and (c) a statement of the part of the assignment that the designer or contractor will at least carry out itself.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"One of these is requested: a heritage premium of more than 50% under the procedure via call, a research premium, or a premium under a multi-year premium agreement.","evidenceIds":["e1"]}],"timing":[{"text":"At the appointment (aanstelling). For a premium via call, the award decision in the award file sent to the agency after the premium is granted takes account of these quality measures (art. 11.2.34, 2°).","evidenceIds":["e2","e7"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.5.2 is quoted in Codex version 1413771 (from 15 December 2020), without an end date; no future version is archived. Earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The 'more than 50%' is read as qualifying only the premium via call; the sentence can also be read as extending it to the other two premiums.","Construction relevance: the duty is the client's, but a contractor that tenders for such works must expect these elements to be asked for and assessed.","The article sets no minimum share that the contractor must carry out itself, only that the share is stated and taken into account. The consequence for the premium if the elements were not considered is not stated in this article and is unknown.","Whether and how these elements fit the selection rules of public procurement law, where the client is a contracting authority, was not examined.","Rules for subcontracting specialised works (art. 11.5.3) and for the contract clause on a subcontractor register (art. 11.5.4) are held in lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54 and lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b. The award criteria of point 2° are held in lk-f65f09fb-0177-49d6-b418-070033534d64.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c55228af-8353-42b3-85a0-8de8bf50d620

- inputSha256: `b638e901f756a75b6059465e98313c4968c89afd2955b5ce33673adc46c721c5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (cited), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c55228af-8353-42b3-85a0-8de8bf50d620","kind":"obligation","title":"Heritage premium standard procedure payment evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9c2c16004c48336cd251d0d","versionId":"1456017","versionStart":"2023-01-01","quote":"Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"After completion send a documented overview of works or services and request payment; where applicable include evidence that eligible works or services are fully paid.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.2.23. (Codex version 1456017; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.23, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c796cf69-0daa-4797-a024-622f8e498c98

- inputSha256: `570d7a043853e1fc218111b6e9c5d2d00525488883c3866a3504483fec5c80e9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2cfd0e8b0c92fd3ee7f5a1f6 (context), flemish-heritage-government-decree-2014/p-3c0796130eaae9329b26b044 (cited), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (cited), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (context), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (cited), flemish-heritage-government-decree-2014/p-e4739f06d7c97adcce7f7b7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c796cf69-0daa-4797-a024-622f8e498c98","kind":"obligation","title":"Subsidised heritage project (Government decree Article 10.3.18, second sentence): the logo \"Met steun van de Vlaamse overheid\" is placed on every publication distributed for the project","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3c0796130eaae9329b26b044","versionId":"1255596","versionStart":"2015-01-01","quote":"Op elke publicatie die in het kader van het project wordt verspreid, moet ook het logo `Met steun van de Vlaamse overheid' duidelijk en in redelijke verhouding tot de logo's van eventuele andere ondersteunende instanties worden aangebracht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6aba67d1b6b25826325e8b74","versionId":"1542462","versionStart":"2026-04-15","quote":"Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6494cb0507b74b5a1c9b1320","versionId":"1542442","versionStart":"2026-04-15","quote":"De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."}],"actor":{"text":"Beneficiary of a heritage project subsidy. This is inferred: the article is written in the passive, names no debtor and stands among the rules on project subsidies.","evidenceIds":["e1","e2"]},"action":{"text":"Place the logo \"Met steun van de Vlaamse overheid\" on every publication distributed in the context of the project, clearly and in reasonable proportion to the logos of any other supporting bodies.","evidenceIds":["e1"]},"conditions":[{"text":"The project receives a project subsidy after a call (Article 10.3.2) or a project subsidy for an exceptional, unforeseen or urgent project (Article 10.3.19, whose § 7 applies this article by analogy).","evidenceIds":["e2","e3"]},{"text":"A publication is distributed in the context of the project.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.3.18, version 1255596 (publisher start 1 January 2015, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared. Article 10.3.19 was read in version 1542462 (publisher start 15 April 2026).","The logo comes in addition (\"ook\") to the mention of support at activities: lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da. The article does not define \"publication\" (for example whether a website counts) or give a size for the logo. The article states no sanction of its own; whether a breach affects the subsidy was not determined.","Negative scenario: a publication that is not distributed in the context of the subsidised project does not need the logo under this article.","LR5 improvement 2026-12-23: split from lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415); exact logo wording, inferred actor and both kinds of project subsidy stated.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95","evidenceIds":["e1"],"note":"Logo on publications; e1 repeats e2 of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.3.19, Art. 10.3.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da

- inputSha256: `b3acca7aeadf4efcfad584655ad505949495e3d3ca9c14fe9803ca3323dc6574`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2cfd0e8b0c92fd3ee7f5a1f6 (context), flemish-heritage-government-decree-2014/p-3c0796130eaae9329b26b044 (cited), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (cited), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (context), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (cited), flemish-heritage-government-decree-2014/p-e4739f06d7c97adcce7f7b7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da","kind":"obligation","title":"Subsidised heritage project (Government decree Article 10.3.18, first sentence): the support of the Flemish authorities is clearly mentioned at every activity linked to the project","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3c0796130eaae9329b26b044","versionId":"1255596","versionStart":"2015-01-01","quote":"Bij de uitvoering van elke activiteit die aansluit bij het project, moet de steun van de Vlaamse overheid duidelijk worden vermeld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6aba67d1b6b25826325e8b74","versionId":"1542462","versionStart":"2026-04-15","quote":"Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6494cb0507b74b5a1c9b1320","versionId":"1542442","versionStart":"2026-04-15","quote":"De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."}],"actor":{"text":"Beneficiary of a heritage project subsidy. This is inferred: the article is written in the passive, names no debtor and stands among the rules on project subsidies.","evidenceIds":["e1","e2"]},"action":{"text":"Clearly mention the support of the Flemish authorities when carrying out every activity that is linked to the project.","evidenceIds":["e1"]},"conditions":[{"text":"The project receives a project subsidy after a call (Article 10.3.2) or a project subsidy for an exceptional, unforeseen or urgent project (Article 10.3.19, whose § 7 applies this article by analogy).","evidenceIds":["e2","e3"]}],"timing":[{"text":"When each activity linked to the project is carried out.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.3.18, version 1255596 (publisher start 1 January 2015, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared. Article 10.3.19 was read in version 1542462 (publisher start 15 April 2026).","The article does not prescribe a form or wording for this mention. Publications also carry a logo: lk-c796cf69-0daa-4797-a024-622f8e498c98. The article states no sanction of its own; whether a breach affects the subsidy was not determined.","Negative scenario: this sentence does not require the logo at an activity that involves no publication.","LR5 improvement 2026-12-23: split from lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415); inferred actor and both kinds of project subsidy stated.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95","evidenceIds":["e1"],"note":"Mention at activities; e1 repeats e1 of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.3.19, Art. 10.3.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (cited by lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10, lk-c55228af-8353-42b3-85a0-8de8bf50d620)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10, lk-bff94924-80ef-4605-b22d-4fc78d0d3c84, lk-c55228af-8353-42b3-85a0-8de8bf50d620)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (cited by lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10, lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-2c39ca5babedd770b0edf13f (context by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
Een premienemer dient de aanvraag van een premie voor archeologisch vooronderzoek met ingreep in de bodem in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-297194025d36ab07855d1f0f (cited by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
De premie voor archeologisch vooronderzoek met ingreep in de bodem kan aangevraagd worden vanaf de aktename van de archeologienota tot 120 dagen erna.
Als de archeologienota uitgesteld archeologisch vooronderzoek met ingreep in de bodem als maatregel bevat omdat toepassing is gemaakt van de procedure, vermeld in artikel 5.4.12 tot en met 5.4.19 van het Onroerenderfgoeddecreet van 12 juli 2013, kan de premie pas aangevraagd worden vanaf de aktename van de nota die volgt op de uitvoering van dat uitgestelde vooronderzoek met ingreep in de bodem, tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-02add0d9ea5c60ac718ae954 (context by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
Het agentschap gaat na of de aanvraag voldoet aan artikel 11.10.7. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt hiervan schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch vooronderzoek vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-bd0d60ea34323f9a86625ceb (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van de erkende onroerenderfgoedgemeente of via het daarvoor voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-4da9103c9bcc56953abc13c3 (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 4.2.6, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. De erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-1680c77ef0978984a66b57a0 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5)

```text
Het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-decree-2013 p-7924f883295310a084c6e444 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als voor de sloop of de kap van een onroerend goed dat opgenomen is in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° en 4°, van dit decreet, een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu vereist is, geeft de vergunningverlenende overheid in haar beslissing aan hoe ze rekening heeft gehouden met de impact van de aangevraagde handelingen op de erfgoedwaarden en -kenmerken van de onroerende goederen die in de voormelde inventarissen opgenomen zijn.
```

### flemish-heritage-decree-2013 p-a219c3b1945528a37c6dc6bf (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
§ 1. Voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, is een voorafgaande toelating van de erkende onroerenderfgoedgemeente vereist als al de volgende voorwaarden zijn voldaan:
1° de onroerenderfgoedgemeente heeft voor die handelingen een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, opgelegd;
2° voor die handelingen is geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
De erkende onroerenderfgoedgemeente gaat in voorkomend geval na of de aangevraagde handelingen rekening houden met de erfgoedwaarden en -kenmerken van de onroerende goederen in kwestie.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating.
Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet ook een toelatings- of meldingsplicht als vermeld in artikel 6.4.4, § 1, geldt omwille van een bescherming als monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht, gelden voor wat betreft de afbakening van het beschermde goed voor die handelingen alleen de toelatings- of meldingsplichten die voortvloeien uit de bescherming.
```

### flemish-heritage-decree-2013 p-bb84cc4a554a6b08d51e4faa (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
§ 2. Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, waarvoor de onroerenderfgoedgemeente een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, van dit decreet, heeft opgelegd, ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, gaat de vergunningverlenende overheid na of de aangevraagde handelingen rekening houden met de erfgoedwaarden en -kenmerken van het onroerend goed in kwestie.
De Vlaamse Regering bepaalt de nadere regels over de betrokkenheid van de erkende onroerenderfgoedgemeente als die niet de vergunningverlenende overheid, vermeld in paragraaf 2, eerste lid, is.
```

### flemish-heritage-government-decree-2014 p-318d73ecc59d95c4b2f64cc8 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als voor handelingen aan een beschermd monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht die zijn vrijgesteld zijn van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9°, van dit besluit ook een toelatingsplicht geldt omwille van een opname in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 is die handeling ook vrijgesteld van de toelating die voortvloeit uit de vaststelling.
```

### flemish-heritage-decree-2013 p-ebd1e5d501dd0751c2a0bbf4 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De melding van het voornemen om een archeologisch onderzoek met ingreep in de bodem uit te voeren, gemeld overeenkomstig de bepalingen die golden voor de datum van de inwerkingtreding van dit artikel, en waarbij die melding niet werd geweigerd door het agentschap of in voorkomend geval de onroerenderfgoedgemeente, wordt gelijkgesteld met een toelating om een archeologisch vooronderzoek uit te voeren met ingreep in de bodem.
```

### flemish-heritage-decree-2013 p-594963e020bc05018a7b2659 (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De Vlaamse Regering kan de volgende inventarissen geheel of gedeeltelijk vaststellen:
1° de landschapsatlas;
2° de inventaris van archeologische zones;
3° de inventaris van bouwkundig erfgoed;
4° de inventaris van landschappelijk erfgoed.
De Vlaamse Regering kan de inventarissen, vermeld in het eerste lid, 3° en 4°, alleen vaststellen als die geen betrekking hebben op het grondgebied van een erkende onroerenderfgoedgemeente.
In afwijking van het eerste lid kan een erkende onroerenderfgoedgemeente voor het eigen grondgebied de inventarissen, vermeld in het eerste lid, 3° en 4°, geheel of gedeeltelijk vaststellen en voor handelingen aan bepaalde onroerende goederen die in de voormelde inventarissen opgenomen zijn toelatingsplichten opleggen. De Vlaamse Regering bepaalt een limitatieve lijst van mogelijke toelatingsplichtige handelingen zonder dat deze betrekking mogen hebben op de wijze van landbouwexploitatie en teeltkeuze.
Als de erkenning van de onroerenderfgoedgemeente wordt ingetrokken, vervallen de toelatingsplichten, vermeld in het derde lid, vanaf de dag die volgt op de dag van de bekendmaking van de intrekking van de erkenning van de onroerenderfgoedgemeente in het Belgisch Staatsblad.
```

### flemish-heritage-decree-2013 p-475cb2fe3aac6d5b45b67b93 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De Vlaamse Regering onderwerpt de vast te stellen inventaris aan een openbaar onderzoek van zestig dagen. Dat openbaar onderzoek wordt minstens op de volgende wijzen aangekondigd:
1° door een bericht op een duidelijk zichtbare plaats in elke gemeente waar een onroerend goed ligt, dat opgenomen is in de vast te stellen inventaris;
2° door een bericht op de website van elke gemeente waar een onroerend goed ligt, dat opgenomen is in de vast te stellen inventaris;
3° door een bericht in het Belgisch Staatsblad;
4° door een berichtgeving met een breed bereik in het Vlaamse Gewest;
5° door een bericht op de website van het agentschap te publiceren.
De berichten, vermeld in het eerste lid, bevatten minstens al de volgende informatie:
1° het voorwerp van het openbaar onderzoek;
2° de begin- en einddatum van het openbaar onderzoek;
3° de wijze waarop de inventaris geraadpleegd kan worden;
4° de wijze waarop opmerkingen en bezwaren over feitelijkheden kunnen worden ingediend.
Tijdens het openbaar onderzoek:
1° kan de inventaris, vermeld in het eerste lid, geraadpleegd worden;
2° kunnen opmerkingen en bezwaren over feitelijkheden worden ingediend.
De opmerkingen en bezwaren kunnen uiterlijk de laatste dag van de termijn die is opgenomen in het bericht, ingediend worden.
Er moet geen rekening worden gehouden met opmerkingen en bezwaren die te laat zijn ingediend.
De Vlaamse Regering wint over de inventaris en over de opmerkingen en bezwaren afkomstig van het openbaar onderzoek advies in bij de Vlaamse Commissie Onroerend Erfgoed. Dat advies wordt uitgebracht binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag waarop de Vlaamse Commissie Onroerend Erfgoed de adviesvraag heeft ontvangen. Als deze termijn wordt overschreden, mag aan de adviesvereiste worden voorbijgegaan. De Vlaams Regering kan de termijn van dertig dagen één keer verlengen met dertig dagen op verzoek van de Vlaamse Commissie Onroerend Erfgoed.
De Vlaamse Regering beslist na het advies van de Vlaamse Commissie Onroerend Erfgoed over de vaststelling.
De Vlaamse Regering kan de nadere regels voor de vaststelling van de inventarissen, het openbaar onderzoek en het advies van de Vlaamse Commissie Onroerend Erfgoed bepalen.
```

### flemish-heritage-government-decree-2014 p-96be122a3f1783eeaaccada9 (context by lk-a3ed4d61-1d33-4e71-8309-f839e82fd2cc)

```text
De aanvraag van een onderzoekspremie kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen waarvoor een onderzoekspremie wordt aangevraagd. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot negentig dagen.
In voorkomend geval, stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-16a66fbf8fb65b92670da869 (cited by lk-a3ed4d61-1d33-4e71-8309-f839e82fd2cc)

```text
Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag.
In geval van akkoord wordt de onderzoekspremie vastgelegd, waarna een kopie van dit besluit schriftelijk of via het daarvoor voorziene digitale platform aan de aanvrager wordt bezorgd, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het dossier niet in aanmerking komt voor een onderzoekspremie of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan.
```

### flemish-heritage-government-decree-2014 p-6b22a87927cd505a937a3d86 (context by lk-a3ed4d61-1d33-4e71-8309-f839e82fd2cc)

```text
Een premienemer wordt geacht afstand te doen van de onderzoekspremie als hij niet, overeenkomstig artikel 11.3.12, verzoekt om de uitbetaling ervan binnen twee jaar vanaf de dag die volgt op de kennisgeving van de beslissing waarmee het agentschap de uitvoering van voorafgaand onderzoek goedkeurt.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-c917d24742eb9b9326f3d9ef (context by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing vermeld in artikel 4.2.8 binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 4.2.8, eerste lid, als volgt bekend:
1° het brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° de beslissing wordt ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-ca96182dff1cc7eb76ef971a (cited by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager in voorkomend geval de zakelijkrechthouder of de gebruiker per beveiligde zending de mededeling bezorgen die te kennen geeft dat de toelating is verleend.
```

### flemish-heritage-government-decree-2014 p-bfd5b4c20648952c51a58139 (context by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als dat opgenomen is in de voorwaarden van de toelating, meldt de aanvrager de start en het einde van de uitvoering van de werken aan het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente. De werken worden uitgevoerd overeenkomstig de voorwaarden die bepaald zijn in de toelating.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4, lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-government-decree-2014 p-35bf5c0cb421b99248dfff61 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4, lk-b0afb526-f05b-4f88-8345-008994c2bdb5, lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.5, eerste lid, als volgt bekend:
1° het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° als het gaat om een beslissing van het agentschap wordt een afschrift van die uitdrukkelijke beslissing of een kennisgeving van de stilzwijgende beslissing gelijktijdig en schriftelijk aan de gemeente bezorgd, en wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1;
3° als het gaat om een beslissing van het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-government-decree-2014 p-25031aee02581756effd238e (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De nota, opgemaakt overeenkomstig artikel 5.4.16 van het Onroerenderfgoeddecreet van 12 juli 2013, bevat, naast de gegevens, vermeld in het voormelde artikel, de volgende bijkomende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° een gegeorefereerd plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de doelstellingen en de te beantwoorden onderzoeksvragen van het archeologisch vooronderzoek;
7° de uitvoeringswijze van het archeologisch vooronderzoek;
8° de naam van de andere personen dan de erkende archeoloog die bij het archeologisch vooronderzoek betrokken zijn;
9° de resultaten van het archeologisch vooronderzoek, overeenkomstig de bepalingen daarover in de code van goede praktijk;
10° de volgende gegevens van de zakelijkrechthouder en de gebruiker van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek:
a) de naam;
b) het adres of de maatschappelijke zetel;
11° de bewaarplaats van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek;
12° plannen, kaarten, tekeningen, foto's, lijsten, formulieren en ander illustratief materiaal, noodzakelijk voor een goed begrip van de archeologienota.
```

### flemish-heritage-government-decree-2014 p-49750c41df18e486690dea3e (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort.
Als een toelating vereist is voor de uitvoering van handelingen aan of in beschermde goederen die niet uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 of artikel 8.1.3 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort, is een motivering die voortbouwt op het goedgekeurde beheersplan verplicht.
```

### flemish-heritage-government-decree-2014 p-7286bd402b1b79438f205a89 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
...
```

### flemish-heritage-government-decree-2014 p-e60c57b5c54c6146e56e8d18 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4, lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
Het beroepschrift wordt schriftelijk ingediend binnen een termijn van dertig dagen, die ingaat op de dag na de kennisgeving van de beslissing van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente over:
1° het weigeren van een toelating voor archeologisch vooronderzoek met ingreep in de bodem of het koppelen van voorwaarden daaraan;
2° het akte nemen van de archeologienota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
3° het akte nemen van de nota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
4° het weigeren van een toelating voor een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen of het koppelen van voorwaarden daaraan.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift met vermelding van de datum en het referentienummer van de bestreden beslissing.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de bewijsstukken voegen die hij nodig acht. De bewijsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4, lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4, lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-6fb5d991a06f3a0e0451095f (cited by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6, lk-b8da3f17-0a74-4b7f-b200-91d7041a3812)

```text
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk 15 januari van elk jaar.
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoeddepot, vermeld in artikel 3.4.3.
```

### flemish-heritage-government-decree-2014 p-05a3d3bf92be270be885e6b8 (cited by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6, lk-b8da3f17-0a74-4b7f-b200-91d7041a3812)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning en het bedrag van de subsidie.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-88d1ea528aeab3aa6e4a394b (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.26;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.27;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-92786868a0052424e84000c9 (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende intergemeentelijke onroerenderfgoeddienst en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-85d41d0c735a9dffb9b88126 (cited by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-9a35cbd4771ae8af9758125d (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De samenwerkingsovereenkomst heeft een looptijd van zes jaar.
De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-3fefbd5c1433e5fbfad48055 (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De subsidieaanvraag bevat minstens de volgende elementen:
1° een meerjarenbegroting waarin alle verwachte kosten en opbrengsten die betrekking hebben op de gesubsidieerde activiteiten opgenomen zijn;
2° de nodige bewijsstukken waaruit blijkt dat voldaan is aan de voorwaarden, vermeld in artikel 10.1.17.
Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website. Als de aanvrager gelijktijdig een erkenning als onroerenderfgoeddepot en een subsidie aanvraagt, voegt hij de elementen, vermeld in het eerste lid, bij het modelformulier, vermeld in artikel 3.4.3.
```

### flemish-heritage-government-decree-2014 p-b5c78c37a7f6e849c665a572 (cited by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.19, eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op da dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1c8418d57d659b261990bdb2 (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
§ 1. Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:
1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;
2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;
3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (cited by lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (cited by lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-government-decree-2014 p-1b79164b2e0f0b9cb1c61595 (context by lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf)

```text
...
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (context by lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (cited by lk-aac37896-935b-47f2-91d8-ebbe6003658a, lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-467b84663d4bffd011691638 (cited by lk-aac37896-935b-47f2-91d8-ebbe6003658a, lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten.
Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen.
Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:
1° een erfgoedpremie volgens de standaardprocedure:
2° een erfgoedpremie via oproep;
3° een onderzoekspremie;
4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;
5° een premie voor buitensporige opgravingskosten;
6° een projectsubsidie als vermeld in artikel 10.3.2;
7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;
8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;
9° een erfgoedpremie volgens de bijzondere procedure;
10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;
11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;
12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;
13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken
Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-aac37896-935b-47f2-91d8-ebbe6003658a)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-government-decree-2014 p-5e530d66130fbff37ba374e3 (context by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, engageert zich om het belang van het gebruik van het Nederlands te erkennen bij de uitvoering van de gesubsidieerde activiteiten.
```

### flemish-heritage-government-decree-2014 p-8ea11c1604ad00e674658a09 (cited by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten.
Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen.
Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (context by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
```

### flemish-heritage-government-decree-2014 p-078f045e024698a1f0044d62 (context by lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
Als een erkend onroerenderfgoeddepot ophoudt te bestaan of als een erkend onroerenderfgoeddepot zelf te kennen geeft dat het niet meer erkend wil zijn, kan het agentschap een voorstel van beslissing formuleren over de intrekking van de erkenning zonder dat het onroerenderfgoeddepot eerst wordt geschorst. De minister beslist binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het voorstel van beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-e1721cecfcdfce2c634b8190 (cited by lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden. De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.6, 1°.
Als voor de werken een premie is aangevraagd, wordt de vervaltermijn geschorst zolang de premie niet is toegekend.
```

### flemish-heritage-government-decree-2014 p-ad4bc4e97ba54c7fbfa8d03f (context by lk-b0afb526-f05b-4f88-8345-008994c2bdb5, lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de kennisgeving van de beslissing in beroep aan de aanvrager.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (cited by lk-b0afb526-f05b-4f88-8345-008994c2bdb5, lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-6e68750678e83e6e09b72a20 (context by lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8)

```text
§ 8. Als het geïntegreerd beheersplan een gebied betreft dat een natuurdomein omvat, of een gebied betreft met enerzijds natuurdomein en anderzijds één of meer openbare of private terreinen die beheerd worden ten behoeve van het natuurbehoud, dan is de goedkeuringsprocedure, vermeld in paragraaf 2 tot en met 7 van overeenkomstige toepassing, evenwel met dien verstande dat beslissingen genomen worden door het agentschap en de minister, bevoegd voor het natuurbehoud.
```

### flemish-heritage-government-decree-2014 p-1b1c23c70f605c9738c01671 (cited by lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8)

```text
De zakelijkrechthouder, de gebruiker of hun gevolmachtigde volgt de uitvoering van het geïntegreerde beheersplan op en rapporteert daarover om de zes jaar aan het behandelende agentschap, te rekenen vanaf de datum van de goedkeuring van het geïntegreerde beheersplan. Het rapport bevat minstens een onderhoudslogboek.
Te rekenen vanaf de datum van de goedkeuring van het geïntegreerde beheersplan voor een terrein van type twee, type drie of type vier, als vermeld in artikel 16ter, § 1, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, evalueert het Agentschap voor Natuur en Bos de uitvoering van het geïntegreerde beheersplan om de zes jaar, op basis van het rapport, vermeld in het eerste lid.
Als uit de evaluatie blijkt dat de beheersmaatregelen die in het goedgekeurde beheersplan zijn opgenomen, onvoldoende uitgevoerd zijn of niet geschikt zijn om de beheersdoelstellingen te halen, nemen het agentschap en het Agentschap voor Natuur en Bos daarover samen een beslissing binnen zestig dagen, te rekenen vanaf de dag na de ontvangst van het rapport.
Het behandelende agentschap brengt de zakelijkrechthouder, de gebruiker of hun gevolmachtigde schriftelijk op de hoogte van de beslissing, vermeld in het derde lid, met de vermelding van de redenen waarom en de manier waarop het beheer moet worden aangepast.
Het behandelende agentschap brengt ook de gemeente of gemeenten waarin het onroerend goed ligt en/of de intergemeentelijke onroerenderfgoeddienst of -diensten van die gemeente of gemeenten, op de hoogte van die beslissing.
```

### flemish-heritage-government-decree-2014 p-e28d4a398788ec2d5d37b1d9 (context by lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8)

```text
§ 1. Een goedgekeurd geïntegreerd beheersplan kan op gemotiveerde vraag van de zakelijkrechthouder, de gebruiker of de gevolmachtigde aangepast worden.
```

### flemish-heritage-government-decree-2014 p-56ef9772534674be67adca13 (cited by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden. De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.21.
```

### flemish-heritage-government-decree-2014 p-f9373afb163cae12bef081ee (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Als een erkende onroerenderfgoedgemeente fuseert met een of meer gemeenten, wordt de bestaande erkenning als onroerenderfgoedgemeente automatisch overgedragen naar de nieuw gevormde gemeente.
Als de nieuwe gemeente haar erkenning als onroerenderfgoedgemeente wil behouden, neemt ze overeenkomstig artikel 3.2.2 in de nieuwe meerjarenplanning op hoe ze uitwerking zal geven aan de Vlaamse beleidsprioriteiten voor het onroerenderfgoedbeleid.
Als de nieuwe gemeente haar erkenning als onroerenderfgoedgemeente niet wil behouden, vraagt ze een intrekking overeenkomstig artikel 3.2.13.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-e90ac51bc163a489ac056455 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het beroepschrift wordt schriftelijk ingediend bij de minister.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift en bevat de volgende gegevens:
1° de datum en het referentienummer van de bestreden beslissing;
2° de datum van aanplakking of de datum van ontvangst van het afschrift van de bestreden beslissing of de mededeling zoals vermeld in artikel 6.3.14.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de stavingsstukken voegen die hij nodig acht. De stavingsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-804b2ba315f47e59f23c364e (cited by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De minister beslist over het beroep binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het beroep.
In het geval het advies van de Commissie wordt ingewonnen, wordt de termijn in het eerste lid geschorst gedurende de termijn bepaald in artikel 6.3.19.
In voorkomend geval, wordt de termijn vermeld in het eerste lid geschorst gedurende de termijn bepaald in artikel 6.3.18, tweede lid waarbinnen de beroepsindiener ontbrekende gegevens of documenten moet indienen.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, herleeft de beslissing die in eerste aanleg genomen is.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-e49f7b2c659dd07ebfb18f95 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De zakelijkrechthouder of gebruiker van een beschermd goed doet onverwijld en schriftelijk melding van elk schadegeval en in voorkomend geval, van de in nood getroffen maatregelen bij de decentrale diensten van het agentschap.
Een melding bestaat minstens uit de volgende elementen:
1° een beschrijving van het schadegeval;
2° in voorkomend geval, een beschrijving van de genomen consolidatie- en beveiligingsmaatregelen waaruit blijkt dat de aangemelde handelingen tijdelijk en omkeerbaar zijn;
3° de aanwijzing van de precieze plaats van het schadegeval.
Het agentschap stelt een modelformulier ter beschikking op zijn website.
```

### flemish-heritage-government-decree-2014 p-20eeee870f79c3af01914d7e (context by lk-b8da3f17-0a74-4b7f-b200-91d7041a3812)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een onroerenderfgoeddepot voldoen aan de volgende voorwaarden:
1° het depot is erkend overeenkomstig artikel 3.4.7;
2° het depot vervult een receptieve functie van gemeentegrensoverschrijdend belang;
3° het depot voldoet aan minstens een van de volgende voorwaarden:
a) het depot beschikt over een calamiteitennetwerk;
b) het depot heeft een interdisciplinaire werking;
c) het depot heeft een specifieke thematische werking.
Als de erkenning van een onroerenderfgoeddepot gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.4.15 of 3.4.16, heeft het geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is het gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1° , van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
Als gedurende de looptijd van de samenwerkingsovereenkomst de receptieve functie van gemeentegrensoverschrijdend belang, vermeld in het eerste lid, 2°, vervalt door een fusie van de gemeente waar het erkende onroerenderfgoeddepot zich bevindt met een of meer gemeenten waarvoor het erkende onroerenderfgoeddepot een receptieve functie vervult, blijft de lopende samenwerkingsovereenkomst ongewijzigd gelden.
```

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (context by lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-8d23b9ff0dd8a54073676546 (context by lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
Bij de uitbetaling van de erfgoedpremie wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.30 zijn uitgevoerd, die door het agentschap goedgekeurd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-9bccc3917c0762e46b4b037d (cited by lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
In de volgende gevallen wordt een premienemer geacht afstand te doen van de erfgoedpremie via oproep:
1° hij heeft de werken of diensten niet uitgevoerd binnen de maximale uitvoeringstermijn vermeld in de oproep. De maximale uitvoeringstermijn gaat in op de dag na de dag van de toekenning vermeld in artikel 11.2.31;
2° hij heeft niet conform artikel 11.2.37 verzocht om de uitbetaling van het saldo van de erfgoedpremie binnen een termijn van een jaar, die ingaat op de dag na de laatste dag van de maximale uitvoeringstermijn vermeld in de oproep.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kunnen de termijnen, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn, vermeld in het eerste lid, is verstreken, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-39eaaaddaf1b47f2618e7bf5 (context by lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
...
```

### flemish-heritage-government-decree-2014 p-c908f6d3e7f38c1ddeda3a96 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
Gedurende de looptijd van een meerjarenpremieovereenkomst voor grote of langdurige werkzaamheden aan of in beschermde goederen of in erfgoedlandschappen kunnen geen andere erfgoedpremies toegekend worden voor de desbetreffende beschermde goederen of erfgoedlandschappen, of de delen ervan die het voorwerp vormen van de overeenkomst.
```

### flemish-heritage-government-decree-2014 p-ca68509b93467a8c320c3854 (cited by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
Als een erfgoedpremie van meer dan 50 % volgens de procedure via oproep of een onderzoekspremie of een premie op basis van een meerjarenpremieovereenkomst aangevraagd wordt, gelden de volgende bepalingen:
1° bij de aanstelling van ontwerpers en uitvoerders wordt minstens rekening gehouden met de volgende elementen:
a) de relevante studie- en beroepskwalificaties;
b) de algemene deskundigheid met betrekking tot de specifieke projectopdracht;
c) een vermelding van het gedeelte van de opdracht dat de ontwerper of uitvoerder minstens in eigen beheer zal uitvoeren;
2° de ontwerpopdracht houdende de opmaak van beheersplannen, de voorafgaande onderzoeken, en de werken of diensten aan beschermde goederen en erfgoedlandschappen wordt minstens gegund op basis van de volgende gunningscriteria:
a) een conceptnota, met omschrijving van de aanpak en de methodologie van de opdracht;
b) de aanpak inzake duurzaamheid;
c) de vermelding van welke diensten voor welk ereloon geleverd zullen worden;
d) als dat van toepassing is: de visie op de werfopvolging.
```

### flemish-heritage-government-decree-2014 p-5688819d0cb2218d1ff3f899 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
In de meerjarenpremieovereenkomst wordt de fasering van het overheidsengagement en de termijn van indiening van het einddossier vastgelegd.
De Vlaamse Regering kan in de meerjarenpremieovereenkomst onder andere voorwaarden opleggen met betrekking tot:
1° de indiening van premiedossiers, met het oog op de periodieke uitbetaling van voorschotten, overeenkomstig de vastgelegde fasering;
2° het maximale bedrag dat jaarlijks in aanmerking kan worden genomen voor de berekening van de premie;
3° de rapportering over de voortgang van de beheersmaatregelen, werkzaamheden of diensten;
4° de publieke toegankelijkheid tijdens en na de uitvoering van de werken of diensten;
5° de uitvoering van het beheersplan.
De minister kan de voorwaarden nader omschrijven of uitbreiden.
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-f13496e837d563cc313653c0 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
Na de controle van het einddossier legt het agentschap de definitieve bijdrage van het Vlaamse Gewest vast, overeenkomstig artikel 11.2.37 tot en met artikel 11.2.39 en gaat het over tot uitbetaling. Als op basis van deze controle blijkt dat de totale bijdrage van het Vlaamse Gewest lager ligt dan het oorspronkelijk geraamde bedrag, dan zal de bijdrage voor de laatste fase naar verhouding worden verminderd, of zullen eventueel te veel uitgekeerde bijdragen worden teruggevorderd.
De uiteindelijke bijdrage van het Vlaamse Gewest kan niet hoger liggen dan het bedrag dat bij de ondertekening van de meerjarenpremieovereenkomst werd overeengekomen.
Als de bijdrage van het Vlaamse Gewest wordt aangepast overeenkomstig dit artikel, wordt een afrekening schriftelijk of via het daarvoor voorziene digitale platform ter kennis gebracht van de premienemer.
```

### flemish-heritage-government-decree-2014 p-897e00855ef8e063928ba92d (cited by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
Na de kennisgeving van de toekenning van de erfgoedpremie via oproep dient de premienemer een gunningsdossier in bij het agentschap. Dat dossier omvat, als dat van toepassing is:
1° het bestek en de plannen waarop de inschrijvingen zijn gebaseerd, als de aanvraag, vermeld in artikel 11.2.28, is gewijzigd;
2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
3° de stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en het verslag van de brandweer.
```

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-dd40d7c55db7a4b52f423a4c (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
De samenstelling van het einddossier wordt omschreven in de meerjarenpremieovereenkomst en omvat minstens:
1° een gedetailleerd overzicht van alle uitgevoerde werken of diensten;
2° een afrekening die postgewijs gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten volledig betaald zijn.
```

### flemish-heritage-government-decree-2014 p-98ea19434678d5b17c3e9cb2 (cited by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
De premienemer is verantwoordelijk voor het bewaken van de kwaliteit bij de uitvoering van de werken of diensten.
```

### flemish-heritage-government-decree-2014 p-96fa6faea1cc1af34a4dfc46 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
In de overeenkomst, die gesloten is tussen de premienemer en de uitvoerder van de werken of diensten of voorafgaande onderzoeken, moet uitdrukkelijk worden bepaald dat de uitvoerder verplicht is een register bij te houden van de diensten, maatregelen of werkzaamheden die hij door onderaannemers laat uitvoeren.
```

### flemish-heritage-government-decree-2014 p-23f7b6b1cba91cf89d82053b (context by lk-c55228af-8353-42b3-85a0-8de8bf50d620)

```text
Er worden geen premies toegekend voor:
1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;
2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;
3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf.
In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:
1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;
2° onderwijsgebouwen;
3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;
4° onroerende goederen, in erfpacht gegeven aan Herita vzw;
5° onroerende goederen, in erfpacht gegeven aan gemeenten;
6° onroerende goederen in het domein Bokrijk;
7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen.
```

### flemish-heritage-government-decree-2014 p-2cfd0e8b0c92fd3ee7f5a1f6 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Met behoud van de toepassing van de bevoegdheden van de Inspectie van Financiën en het Rekenhof is het agentschap belast met het toezicht op de aanwending door de begunstigde van de subsidie die krachtens dit besluit wordt toegekend.
Gemachtigde personeelsleden van de Vlaamse overheid of van het Rekenhof kunnen een controle ter plaatse uitvoeren.
```

### flemish-heritage-government-decree-2014 p-3c0796130eaae9329b26b044 (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Bij de uitvoering van elke activiteit die aansluit bij het project, moet de steun van de Vlaamse overheid duidelijk worden vermeld. Op elke publicatie die in het kader van het project wordt verspreid, moet ook het logo `Met steun van de Vlaamse overheid' duidelijk en in redelijke verhouding tot de logo's van eventuele andere ondersteunende instanties worden aangebracht.
```

### flemish-heritage-government-decree-2014 p-87004910a82fcf2a1e863270 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Er kan voor cultuurgoederen alleen een erfgoedpremie worden toegekend voor het behoud en het beheer ervan en voor werkzaamheden eraan als ze integrerend deel uitmaken van een beschermd monument en uitdrukkelijk zijn opgenomen in een besluit tot definitieve bescherming of in een goedgekeurd beheersplan.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen met betrekking tot het inhoudelijke en financiële eindrapport, vermeld in het tweede en derde lid, en de documenten die daarbij zijn gevoegd. In dat verzoek bepaalt het agentschap de termijn waarin dat moet gebeuren. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie met betrekking voor de niet-verantwoorde kosten verminderd worden.
De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid.
```

### flemish-heritage-government-decree-2014 p-f711f36dd8a991feffb13f01 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen.
De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie.
```

### flemish-heritage-government-decree-2014 p-6494cb0507b74b5a1c9b1320 (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-e4739f06d7c97adcce7f7b7f (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
...
```

