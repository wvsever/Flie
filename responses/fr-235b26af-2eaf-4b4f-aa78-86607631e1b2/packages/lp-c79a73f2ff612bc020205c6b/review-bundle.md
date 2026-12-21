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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 04697adac06f54e6a978fbfbd8a817cbcf96a259"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 04697adac06f54e6a978fbfbd8a817cbcf96a259"
 }
]
```

## lk-200e6aa6-6207-4c0b-81c9-f712880c39dc

- inputSha256: `9c94dc4f22e3501533908595be0c6326c0753fa9a22aa191ea481c09b9b60269`
- dependencyDigests: `{}`
- passages: klip-delegation-decree-2014/p-8879b82f31bdca30659dc886 (cited), klip-delegation-decree-2014/p-6bbb3682fb737d549841ac50 (cited), klip-delegation-decree-2014/p-7d5cd054ce432e69f17e95b3 (context), klip-amendment-decree-2014-01-17/p-bea4ff0cfef6249324cc4df3 (context), klip-amendment-decree-2014-01-17/p-0e11d027dbcbdd76896ee526 (cited), klip-amendment-decree-2014-01-17/p-1b96f3a95dd53294d54c5f8f (cited), klip-amendment-decree-2014-01-17/p-109fc6d41dadaf29ef9b0ed9 (context), klip-amendment-decree-2014-01-17/p-ab9a8a2c2f9c0a34f8dbf1f1 (cited), klip-amendment-decree-2014-01-17/p-cc6ce89586378b3f9328ae2f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-200e6aa6-6207-4c0b-81c9-f712880c39dc","kind":"amendment","title":"KLIP delegation decree of 6 June 2014, art. 2: the decree of 17 January 2014 amending the KLIP decree of 14 March 2008 on how a plan request is handled enters into force on 1 January 2016 (including its art. 4: a fee of EUR 10 per plan request), except its art. 3, 3° (the PMKL is set and introduced after approval by the Flemish Government), which enters into force on the date this government decree enters into force","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"klip-delegation-decree-2014","passageId":"p-6bbb3682fb737d549841ac50","versionId":"1252735","versionStart":"2014-10-16","quote":"Het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, treedt in werking op 1 januari 2016"},{"id":"e2","sourceId":"klip-delegation-decree-2014","passageId":"p-6bbb3682fb737d549841ac50","versionId":"1252735","versionStart":"2014-10-16","quote":"met uitzondering van artikel 3, 3°, dat in werking treedt op datum van inwerkingtreding van dit besluit."},{"id":"e3","sourceId":"klip-delegation-decree-2014","passageId":"p-8879b82f31bdca30659dc886","versionId":"1252733","quote":"Gelet op het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, artikel 13;"},{"id":"e4","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-0e11d027dbcbdd76896ee526","versionId":"1232225","versionStart":"2016-01-01","quote":"3° in het eerste lid, 4°, worden de woorden \"de invoering ervan in het KLIP\" vervangen door de zinsnede \"een PMKL, het vaststellen en invoeren ervan na goedkeuring door de Vlaamse Regering, het onderhoud en het gebruik ervan in het KLIP;\";"},{"id":"e5","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-ab9a8a2c2f9c0a34f8dbf1f1","versionId":"1232235","versionStart":"2016-01-01","quote":"De Vlaamse Regering bepaalt voor elk artikel van dit decreet, of voor onderdelen ervan, de datum van inwerkingtreding."},{"id":"e6","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-1b96f3a95dd53294d54c5f8f","versionId":"1232226","versionStart":"2016-01-01","quote":"« § 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het AGIV."},{"id":"e7","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-1b96f3a95dd53294d54c5f8f","versionId":"1232226","versionStart":"2016-01-01","quote":"De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren"}],"actor":{"text":"The Flemish Government, setting the entry into force of the KLIP amendment decree of 17 January 2014 on the basis of that decree's art. 13, which lets it set the date for each article or part of an article.","evidenceIds":["e3","e5"]},"action":{"text":"Puts the decree of 17 January 2014 amending the KLIP decree (handling of a plan request) into force.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 3, 3° of the amending decree enters into force on the date this government decree itself enters into force, not on 1 January 2016. Art. 3, 3° amends art. 4, first subparagraph, 4° of the KLIP decree so that the agency's task covers a PMKL, set and introduced after approval by the Flemish Government, its maintenance and its use in KLIP.","evidenceIds":["e2","e4"]}],"timing":[{"text":"1 January 2016 for the amending decree, except art. 3, 3°.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"From 1 January 2016, art. 4 of the amending decree replaces art. 5, first subparagraph, of the KLIP decree with a § 1: a fee of EUR 10 per plan request submitted through KLIP, owed to the AGIV, which the Flemish Government may adjust or diversify.","evidenceIds":["e1","e6","e7"]}],"limitations":["Source: Flemish Government decree of 6 June 2014 (delegation for approving IMKL and PMKL and entry into force of the KLIP amendment of 17 January 2014) as archived from Codex Vlaanderen open data; Codex dates its arts. 2 and 3 (version 1252735 for art. 2) from 16 October 2014. That date is publisher metadata: the copy holds no entry-into-force article of the government decree itself, and its Gazette publication (numac 2014036672) is not archived, so the commencement date of art. 3, 3° of the amending decree (16 October 2014 on the Codex reading) is not verified.","Follow-up 10 December 2026: the amending decree of 17 January 2014 is now archived (klip-amendment-decree-2014-01-17, Codex, Gazette 10 February 2014) and was read: art. 3, 3° (PMKL) and art. 4 (EUR 10 fee) are quoted above; art. 13 is the delegation the government decree uses. Codex dates every article of the amending decree, art. 3 included, from 1 January 2016 and does not show the earlier date that art. 2 of the government decree gives art. 3, 3°; that is a consolidation simplification, not a second legal reading, and it changes no Flie behaviour, so it is recorded here only. The register (REG-21d350fa) records the KLIP decree's art. 8 in its version from 1 January 2016, consistent with this commencement.","The EUR 10 is the decree's base amount: the fee decree of 8 September 2017 (klip-fee-decree-2017, art. 1) diversified it to EUR 5 for a zone of at most 200 m² from 1 January 2018, and art. 3/1 indexes the amounts from 1 February 2026 (proposition lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad). The AGIV named in art. 4 is now 'het agentschap' in the current KLIP decree.","Historical commencement provision: it fixes a past date and creates no current duty by itself.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385

- inputSha256: `3571a2325e2c6952e28945255c15bbe7ca5175be7ea1284b2ba6d5c718bf9134`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (context), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (cited), ghent-works-execution-police-regulation/p-5a4213e33637a3077b4ba3ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385","kind":"prohibition","title":"Ghent police regulation on the execution of works, art. 7 (wording after the 2023 amendment): throwing away or leaving waste or material from the works on the public road or letting it into drainage is prohibited; uncontaminated dewatering water is preferably returned into the soil, otherwise discharged into surface water, an artificial rainwater drain or a rainwater pipe, and into the public sewer only when best available techniques allow no other way; the contractor sprays demolition works and rubble against dust and cleans the public road without delay when the works or site transport soil it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter\nte laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem\ngebracht worden. Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-\nverontreinigd bemalingswater geloosd worden in een oppervlaktewater, een\nkunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater. Het lozen\nin de openbare riolering is slechts toegestaan wanneer het conform de beste\nbeschikbare technieken niet mogelijk is zich op een andere manier van het water\nte ontdoen."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen\nvan stof te vermijden.\nAls de openbare weg door de werken of door vervoer van of naar de bouwwerf\nbevuild wordt, moet de aannemer hem onverwijld schoonmaken."}],"actor":{"text":"The contractor (aannemer) and anyone handling waste or dewatering water from works in Ghent.","evidenceIds":["e1","e3"]},"action":{"text":"Does not throw away or leave waste or material from the works on the public road or let it enter drainage; returns uncontaminated dewatering water preferably to the soil; sprays demolition works and rubble against dust; cleans the public road without delay when soiled by the works or site transport.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"If returning uncontaminated dewatering water to the soil is not reasonably possible, it is discharged into surface water, an artificial rainwater drain or a rainwater pipe.","evidenceIds":["e2"]}],"exceptions":[{"text":"Discharge into the public sewer only when, under best available techniques, no other way of disposing of the water is possible.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","The dewatering-water order resembles but does not match the cascade of VLAREM II art. 5.53.6.1.3, § 1 (version from 8 April 2025, read for this review): that cascade puts limiting the extracted volume first and useful use second, then discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, and the public sewer last, while the municipal text starts with returning the water into the soil and names neither limiting the volume nor useful use. VLAREM II (see also art. 6.2.2.1.2, § 5) sets the regional conditions; the municipal text does not replace a permit or notification. Which amendment introduced the dewatering paragraph is not shown in the copy."]}
```

## lk-3429a2d5-47c0-4e63-b348-be7c61595bf6

- inputSha256: `156f8ad08d59156291406081bb1b3caf6d9a760f0107d2d8ae960e0720605fef`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-ffed25ab68a9f5388834b10b (context), ghent-works-execution-police-regulation/p-7c625551aba8685cd5784181 (cited), ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3429a2d5-47c0-4e63-b348-be7c61595bf6","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 10: works on the public road and works with a private occupation of the public road need a prior permit from the mayor under the police regulation on private occupation, which may set conditions to minimise hindrance; utility companies get a global annual permit for small or permanent maintenance works, but whoever the client or executor, a separate permit is needed for works lasting more than 5 calendar days; utility companies indemnify the city contractually against third-party claims; for works with major traffic hindrance the mayor may, after consulting the applicant, impose execution wholly or partly outside normal working hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"De werken op de openbare weg, alsook de werken die gepaard gaan met een\nprivatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een\nvoorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het\npolitiereglement op de privatieve inname van de openbare weg of het openbaar\ndomein."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot\neen minimum te beperken, zowel voor de weggebruikers als voor de omwonenden."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in\nopdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale\njaarvergunning afgeleverd.\nOngeacht de opdrachtgever of uitvoerder moet een afzonderlijke\nvergunning aangevraagd worden wanneer de werken meer dan 5\nkalenderdagen duren."},{"id":"e4","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren\ntegen aanspraken van derden."},{"id":"e5","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met\nbelangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel\nof gedeeltelijk buiten de normale werkuren opleggen."}],"actor":{"text":"Whoever carries out works on the public road or works with a private occupation of it, whatever the client or executor.","evidenceIds":["e1","e3"]},"action":{"text":"Obtains a prior permit from the mayor, as provided in the police regulation on private occupation of the public road or public domain, and complies with its conditions to minimise hindrance for road users and residents.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For works with major traffic hindrance the mayor may, after consulting the applicant, impose execution wholly or partly outside normal working hours.","evidenceIds":["e5"]}],"exceptions":[{"text":"For small works or permanent maintenance works by or for utility companies a global annual permit is issued as to duration and extent; utility companies contractually indemnify the city against third-party claims.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"A separate permit is needed when the works last more than 5 calendar days.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","The NINF regulation's chapter III (annual authorisation) refers to this article; whether that chapter is in force is not in the copies (see the NINF propositions)."]}
```

## lk-41ca6362-be21-4ebb-8095-ec77bf59330f

- inputSha256: `cdcb8e062e64c6b48065b489ee023a40d249651d541e1e0849d49e8a5e2b1d21`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-9b20ee0dcda098dd574b6aa3 (context), ghent-works-execution-police-regulation/p-7a1c9145092248e7bbdc5826 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-41ca6362-be21-4ebb-8095-ec77bf59330f","kind":"exception","title":"Ghent police regulation on the execution of works, art. 13: the regulation does not apply in the port area as defined under the Flemish Port Decree of 2 March 1999, except in its residential streets","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7a1c9145092248e7bbdc5826","quote":"Dit reglement is niet van toepassing in het Havengebied zoals omschreven krachtens\nhet Havendecreet van 2 maart 1999 van het Vlaamse Gewest houdende het beleid\nen het beheer van zeehavens, behalve in de woonstraten ervan"}],"actor":{"text":"Works carried out in the Ghent port area.","evidenceIds":["e1"]},"action":{"text":"Are outside the scope of the regulation.","evidenceIds":["e1"]},"exceptions":[{"text":"The regulation does apply in the residential streets of the port area.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","The boundary of the port area and which streets are residential streets are not in the copy.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan."]}
```

## lk-4befe027-2b1c-434e-aac1-d95bf3acf874

- inputSha256: `e0d8cb48bdfac232ca0bae55fce45b09fc039e8d2515b53a8079ffa6cbe0ebfe`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-27d96df0f92d568c1216d5fe (context), ghent-works-execution-police-regulation/p-3612cafe1d032664333c1a42 (cited), ghent-works-execution-police-regulation/p-9e22508a80e4cb80c521558d (context), ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (cited), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4befe027-2b1c-434e-aac1-d95bf3acf874","kind":"obligation","title":"Ghent police regulation on the execution of works, arts. 4 and 6: excavations are shored to prevent movement of the road or underground pipes and to prevent accidents; works that may spread dust or waste onto surrounding properties or the public road start only after impermeable screens are in place, save an exception granted by the mayor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-3612cafe1d032664333c1a42","quote":"De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse\nleidingen te beletten en om ongevallen te voorkomen."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dc6905821748d417dd27e29b","quote":"Behoudens uitzondering toegestaan door de burgemeester, mogen de werken\ndie stof of afval op de omringende eigendommen of op de openbare weg kunnen\nverspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare\nschermen."}],"actor":{"text":"Whoever carries out excavations or dust- or waste-producing works.","evidenceIds":["e1","e2"]},"action":{"text":"Shores excavations to prevent movement in the road or underground pipes and accidents; places impermeable screens before starting works that may spread dust or waste onto surrounding properties or the public road.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The screen requirement yields to an exception granted by the mayor.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan."]}
```

## lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15

- inputSha256: `e04b94bed49e449ce79211f0544a4ec9186efbbd720b961e4e9ee5fa7ade5d93`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-83bbcc458605bcf5a8a50d8e (context), ghent-works-execution-police-regulation/p-4882cf8abb994123fc980afb (cited), ghent-works-execution-police-regulation/p-db1cc38212a8dc9c781a43f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 1: all possible precautions are taken so that passers-by and neighbours are not injured, soiled or hindered, traffic safety is not endangered and the public road is not damaged or soiled; for new buildings and major renovations a hoarding at least 2.40 m high is erected, if possible sloping outward at 45° at the top, with doors that do not open outward, have locks and are closed every day at the end of the working day","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-4882cf8abb994123fc980afb","quote":"Alle mogelijke voorzorgen dienen te worden genomen om te beletten dat\nvoorbijgangers en omwonenden worden gewond, bevuild of gehinderd of dat\nhet gemak en de veiligheid van het verkeer in het gedrang wordt gebracht en\nde openbare weg wordt beschadigd en/of bevuild."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-4882cf8abb994123fc980afb","quote":"Bij nieuwbouw en belangrijke verbouwingswerken moet een afsluiting van tenminste\n2m40 hoog opgericht worden, zo mogelijk bovenaan naar buiten hellend in een hoek\nvan 45°. De deuren aangebracht in de afsluiting mogen niet naar buiten opengaan;\nze moeten voorzien zijn van sloten en worden iedere dag gesloten bij het beëindigen\nvan de werkdag."}],"actor":{"text":"Whoever carries out works in Ghent (the regulation names no specific actor in art. 1).","evidenceIds":["e1"]},"action":{"text":"Takes all possible precautions to prevent passers-by and neighbours being injured, soiled or hindered, traffic convenience and safety being endangered and the public road being damaged or soiled.","evidenceIds":["e1"]},"conditions":[{"text":"For new buildings and major renovation works: a hoarding of at least 2.40 m high, sloping outward at 45° at the top where possible; its doors do not open outward, have locks and are closed every day at the end of the working day.","evidenceIds":["e2"]}],"quantities":[{"text":"Hoarding height at least 2.40 m; top slope 45°.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","What counts as 'belangrijke verbouwingswerken' is not defined."]}
```

## lk-aee653a9-f834-468a-9715-51efc863e3ad

- inputSha256: `d63a59b9b44abb32bcd5418b03cc5d29c4cdc8b7d64d02164444535205702980`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (cited), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2026/p-cf2ce98eeec874c041a78cad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aee653a9-f834-468a-9715-51efc863e3ad","kind":"obligation","title":"Ghent public-domain works occupation tax 2026, art. 3: the tax is computed from the duration and area of the occupation, the parking strip taken and traffic-flow hindrance; successive overlapping occupations at the same location count as one site; start, end and area are presumed to be those in the site permit unless proven otherwise; a later start counts only from a request to change the permit start made before the permitted start, an earlier end only from a request to stop the permit made after the occupation fully ended, and the permit's number of calendar days counts only if the start and end were notified in writing to the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het\nopenbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De\nopeenvolgende overlappende inname van het openbaar domein door eenzelfde of\nverschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de\noppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan\nde bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van\nde vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening\nworden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige\nbeëindiging van de inname, om de vergunning vroegtijdig stop te zetten."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden\ngehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname\naan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.\nDeze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de\nvergunningsvoorwaarden."},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar\nde bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar\nde bovenliggende meter."},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e8","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-8df0d2472e57c4da48909bc8","quote":"Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan\nwordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het\nproces-verbaal staat vermeld."}],"actor":{"text":"The City of Ghent assessing the tax on occupation of the public domain for works, and the taxpayer whose site occupation is assessed.","evidenceIds":["e1"]},"action":{"text":"The tax is calculated on the duration and area of the occupation, the parking strip taken and traffic-flow hindrance; successive overlapping occupations by the same or different contractors at the same location or address count as one site.","evidenceIds":["e1"]},"conditions":[{"text":"Start, end and area are presumed, unless the contrary is proven, to match the site permit(s); a larger area than permitted is taxed on the area in the official report.","evidenceIds":["e2","e8"]},{"text":"A later start is taken into account only from a request to the competent administration, before the permitted start, to change the permit start date; an earlier end only from a request, after the occupation has fully ended, to stop the permit early.","evidenceIds":["e3"]},{"text":"The number of calendar days on the permit is taken into account only on condition of written notification of the start and end of the occupation to the Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte, as further set in the permit conditions.","evidenceIds":["e4"]}],"timing":[{"text":"The copy states validity from 1 February 2026 to 31 December 2026 and no validity from 1 January 2027.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Areas in square metres are rounded up to the next square metre and lengths in running metres to the next metre.","evidenceIds":["e5"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","The taxpayer in 2026 is the 'bouwheer' (art. 5, not in this batch's passages); a contractor applying as 'bouwheer' is irrefutably the taxpayer, and all listed persons are jointly liable. Whether the contractor or the client sends the start and end notices is not stated in art. 3; the permit conditions govern the notice.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."]}
```

## lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4

- inputSha256: `f9506fc8cfe934f0b796c581909d8d6b538a4a4734b7b816702a97cda5fedde5`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context), ghent-works-execution-police-regulation/p-b0d7ccd56f66e0517b189624 (cited), ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (cited), ghent-works-execution-police-regulation/p-f51b6c262851184bc1201a51 (cited), ghent-works-execution-police-regulation/p-6a816a381324403efd3963fd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 11, §§ 1-3: an occupation of the public road for works may in no way serve as parking space for passenger cars; the road may not be occupied earlier than one working day before the works begin (save a justified exception by the mayor) and the occupation ends immediately after the works and at the latest on the permit's expiry date; where less than 1.20 m of free passage remains on the pavement, an obstacle-free, wheelchair-accessible emergency pavement of 1.20 m is laid, save exceptional deviations by the mayor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-b0d7ccd56f66e0517b189624","quote":"§1.De privatieve ingebruikneming van de openbare weg voor het uitvoeren\nvan werken mag op geen enkele manier dienen als parkeerruimte voor\npersonenvoertuigen."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor\nde aanvang van de werken. In behoorlijk verantwoorde omstandigheden kan de\nburgemeester hierop een uitzondering toestaan.\nNa de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning\ndient de inname onmiddellijk op te houden."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-f51b6c262851184bc1201a51","quote":"§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer\naanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden\naangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor\nrolstoelgebruikers. In uitzonderlijke gevallen kan de burgemeester afwijkingen\ntoestaan."}],"actor":{"text":"The holder of an occupation of the public road for works.","evidenceIds":["e1","e2"]},"action":{"text":"Does not use the occupation as parking space for passenger cars; occupies the road no earlier than one working day before the works and ends the occupation immediately after the works; lays an obstacle-free emergency pavement where the pavement occupation leaves less than 1.20 m free passage.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The mayor may allow an earlier occupation in duly justified circumstances, and deviations from the emergency pavement in exceptional cases.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Occupation at the earliest one working day before the works start; it ends after the works and at the latest on the permit's expiry date.","evidenceIds":["e2"]}],"quantities":[{"text":"Minimum free pedestrian passage of 1.20 m, wheelchair-accessible.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan."]}
```

## lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1

- inputSha256: `cdab1aa04b67a54346a712769de2584c44dc371e4c40f8c7a4e7800c6c7b1648`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-a1ac1150208b36affc4d181a (context), ghent-works-execution-police-regulation/p-9b20ee0dcda098dd574b6aa3 (cited), ghent-works-execution-police-regulation/p-7a1c9145092248e7bbdc5826 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1","kind":"financial","title":"Ghent police regulation on the execution of works, art. 12: every breach of arts. 1-11 or of the mayor's decisions under the regulation is sanctioned with an administrative fine of at most €120 for adults and €60 for minors unless a law provides otherwise, and road surfaces, pavements, gullies, plantings, hydrants, cable boxes and the like damaged by the works are repaired or renewed ex officio at the cost of the person concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-9b20ee0dcda098dd574b6aa3","quote":"Elke inbreuk op artikelen 1. t.e.m. 11 van dit reglement of op de besluiten krachtens\ndit reglement genomen door de burgemeester zal met een maximale\nadministratieve geldboete van 120 euro worden gesanctioneerd voor meerderjarige\novertreders, en een maximale administratieve geldboete van 60 euro voor\nminderjarige overtreders tenzij een wet hieromtrent andere bepalingen voorziet.\nWegdek, trottoirs, rioolkolken, beplantingen, hydranten, kabelkasten, e.d. die ten\ngevolge van de werken werden beschadigd, zullen ambtshalve en op kosten van\nde betrokkene hersteld of vernieuwd worden."}],"actor":{"text":"Offenders against arts. 1-11 or the mayor's decisions under the regulation; the person concerned by damage from the works.","evidenceIds":["e1"]},"action":{"text":"Faces an administrative fine; damaged public infrastructure is repaired or renewed ex officio at the cost of the person concerned.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless a law provides otherwise.","evidenceIds":["e1"]}],"quantities":[{"text":"Administrative fine of at most €120 for adult offenders and €60 for minors.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan."]}
```

## lk-f0402c2e-533e-4109-a2af-d1e3b6380764

- inputSha256: `64231d4f009e28b3ba1699915c5d6ec054d00cf715cc34dc50902989d1c2a80a`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-ef8fcde9a420c56d31868d46 (context), ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (cited), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0402c2e-533e-4109-a2af-d1e3b6380764","kind":"obligation","title":"Ghent general conditions for public-space occupations (not law), 2.3-2.4: the applicant is responsible for all damage due to the occupation and pays its repair, reporting damage to the Dienst Wegen, Bruggen en Waterlopen for repair; ground anchors in the road and soiling or damage of paving are not allowed, and street furniture and signs are not moved on one's own initiative; special incidents or changes are reported immediately to the Afdeling Innames Publieke Ruimte, and costs of the city's intervention when the holder fails to correct signalling are charged to the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-62075e0ea8740e95b256eb31","quote":"> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en\ndraagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld\naan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );\n> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn\nniet toegelaten;\n> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief\nworden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,"},{"id":"e2","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"indien goedgekeurd in bijhorende vergunning."},{"id":"e3","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen\nnoodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of\nzijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het\ngemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,\nzijn alle daaruit voortvloeiende kosten ten laste van deze laatste;\n> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst\nWegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte."}],"actor":{"text":"The applicant and holder of a Ghent occupation permit.","evidenceIds":["e1"]},"action":{"text":"Bears responsibility and the repair costs for any damage due to the occupation and reports any damage to the Dienst Wegen, Bruggen en Waterlopen for repair ('voor herstel gemeld'); reports special incidents or changes immediately to the Afdeling Innames Publieke Ruimte.","evidenceIds":["e1","e3"]},"conditions":[{"text":"No ground anchors in the public road, no soiling or damage to the paving; bicycle racks, anchored street furniture and traffic signs are not moved or removed on one's own initiative but by the city services if approved in the permit.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"If the holder fails to make required signalling corrections, the mayor or delegate may impose them, and all costs of an ex officio intervention are borne by the holder.","evidenceIds":["e3"]}],"timing":[{"text":"Special incidents and changes are reported immediately; no term is set for reporting damage.","evidenceIds":["e1","e3"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### klip-delegation-decree-2014 p-8879b82f31bdca30659dc886 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse Regering,
Gelet op het KLIP-decreet van 14 maart 2008, artikel 4, gewijzigd bij het decreet van 17 januari 2014;
Gelet op het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, artikel 13;
Gelet op het advies van de Inspectie van Financiën, gegeven op 3 april 2014;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 22 april 2014;
Gelet op advies 56.260/1 van de Raad van State, gegeven op 27 mei 2014, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de minister-president van de Vlaamse Regering;
Na beraadslaging,
Besluit :
```

### klip-delegation-decree-2014 p-6bbb3682fb737d549841ac50 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
Het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, treedt in werking op 1 januari 2016, met uitzondering van artikel 3, 3°, dat in werking treedt op datum van inwerkingtreding van dit besluit.
```

### klip-delegation-decree-2014 p-7d5cd054ce432e69f17e95b3 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### klip-amendment-decree-2014-01-17 p-bea4ff0cfef6249324cc4df3 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
Aan artikel 2, § 1, van het KLIP-decreet van 14 maart 2008 wordt een punt 15° toegevoegd, dat luidt als volgt :
« 15° presentatiemodel Kabels en Leidingen, hierna PMKL te noemen : het geheel van visualisatieafspraken met als doel de wijze van voorstelling van IMKL-conforme informatie over kabels en leidingen van KLB's te standaardiseren zodat die informatie via het KLIP op uniforme wijze aan de planaanvragers meegedeeld kan worden. ».
```

### klip-amendment-decree-2014-01-17 p-0e11d027dbcbdd76896ee526 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 4 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, worden de woorden "het beheer en de dienstverlening" vervangen door de woorden "het beheer, de dienstverlening en het vaststellen van de gebruiksvoorwaarden";
2° aan het eerste lid, 3°, wordt de zinsnede ", van de informatie die door de KLB via het KLIP in IMKL aan het AGIV wordt meegedeeld en van de informatie die door het AGIV in PMKL via het KLIP aan de planaanvrager ter beschikking wordt gesteld, gedurende een periode van tien jaar vanaf de dag na de planaanvraag" toegevoegd;
3° in het eerste lid, 4°, worden de woorden "de invoering ervan in het KLIP" vervangen door de zinsnede "een PMKL, het vaststellen en invoeren ervan na goedkeuring door de Vlaamse Regering, het onderhoud en het gebruik ervan in het KLIP;";
4° aan het eerste lid worden een punt 5° en een punt 6° toegevoegd, die luiden als volgt :
« 5° het innen van de retributies, verschuldigd aan het AGIV voor het gebruik van het KLIP;
6° alle andere taken die rechtstreeks of onrechtstreeks kunnen bijdragen tot de verwezenlijking van de taken, vermeld in punt 1° tot en met 5°, en het doel, vermeld in artikel 3. »;
5° in het tweede lid wordt de zinsnede "4°" vervangen door de zinsnede "5°".
```

### klip-amendment-decree-2014-01-17 p-1b96f3a95dd53294d54c5f8f (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 5 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° het bestaande eerste lid, dat paragraaf 1 wordt, wordt vervangen door wat volgt :
« § 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het AGIV.
De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren, een regeling vaststellen voor de gevallen waarin de retributie niet of te laat betaald wordt, en de nadere regels en praktische voorwaarden voor de inning van de retributie vaststellen. »;
2° in het bestaande tweede lid, dat paragraaf 2 wordt, worden de woorden "bepalen voor het" vervangen door de woorden "vaststellen voor het bepalen en".
```

### klip-amendment-decree-2014-01-17 p-109fc6d41dadaf29ef9b0ed9 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 20 van hetzelfde decreet worden tussen het woord "verlenen" en de woorden "van de verplichtingen" de woorden "van een of meer" ingevoegd.
```

### klip-amendment-decree-2014-01-17 p-ab9a8a2c2f9c0a34f8dbf1f1 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse Regering bepaalt voor elk artikel van dit decreet, of voor onderdelen ervan, de datum van inwerkingtreding.
```

### klip-amendment-decree-2014-01-17 p-cc6ce89586378b3f9328ae2f (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 8 van hetzelfde decreet, gewijzigd bij het decreet van 10 december 2010, worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden "en uiterlijk twintig werkdagen voor de aanvang van de grondwerken" opgeheven;
2° het tweede lid wordt opgeheven.
```

### ghent-works-execution-police-regulation p-dc6905821748d417dd27e29b (cited by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, lk-4befe027-2b1c-434e-aac1-d95bf3acf874)

```text
Artikel 6
Behoudens uitzondering toegestaan door de burgemeester, mogen de werken
die stof of afval op de omringende eigendommen of op de openbare weg kunnen
verspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare
schermen.
```

### ghent-works-execution-police-regulation p-c38a2411c7e029c8201065fe (cited by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, lk-4befe027-2b1c-434e-aac1-d95bf3acf874)

```text
Artikel 7
Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter
te laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen.
Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem
gebracht worden. Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-
verontreinigd bemalingswater geloosd worden in een oppervlaktewater, een
kunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater. Het lozen
in de openbare riolering is slechts toegestaan wanneer het conform de beste
beschikbare technieken niet mogelijk is zich op een andere manier van het water
te ontdoen.
De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen
van stof te vermijden.
Als de openbare weg door de werken of door vervoer van of naar de bouwwerf
bevuild wordt, moet de aannemer hem onverwijld schoonmaken.
```

### ghent-works-execution-police-regulation p-5a4213e33637a3077b4ba3ef (context by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385)

```text
Artikel 8
De hydranten, kabels, leidingen, riolen, riooldeksels en dergelijke die zich op of
onder de in gebruik genomen oppervlakte bevinden moeten ingeval van defect
onmiddellijk bereikbaar zijn voor de betrokken diensten. Indien die diensten zelf
de plaats vrij moeten maken of indien er omwille van het niet nakomen van dit
voorschrift grotere schade aangericht wordt, zullen alle daaruit voortvloeiende
kosten aangerekend worden.
De straatnaamborden, pictogrammen, enz. ... die niet meer zichtbaar zouden zijn,
moeten zonder beschadiging verplaatst en op de omheining bevestigd worden.
Op het einde van de werken zullen zij door het stadsbestuur op kosten van de
belanghebbende teruggeplaatst worden.
```

### ghent-works-execution-police-regulation p-ffed25ab68a9f5388834b10b (context by lk-3429a2d5-47c0-4e63-b348-be7c61595bf6)

```text
Artikel 9
Op de afsluitingen moet goed leesbaar door de uitvoerder van de werken een bord
worden aangebracht met zijn naam, adres en telefoonnummer. Bij gebrek aan
afsluiting dienen de gegevens elders op de werf goed leesbaar aangebracht te
worden.
```

### ghent-works-execution-police-regulation p-7c625551aba8685cd5784181 (cited by lk-3429a2d5-47c0-4e63-b348-be7c61595bf6)

```text
Artikel 10
De werken op de openbare weg, alsook de werken die gepaard gaan met een
privatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een
voorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het
politiereglement op de privatieve inname van de openbare weg of het openbaar
domein.
In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot
een minimum te beperken, zowel voor de weggebruikers als voor de omwonenden.
Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in
opdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale
jaarvergunning afgeleverd.
Ongeacht de opdrachtgever of uitvoerder moet een afzonderlijke
vergunning aangevraagd worden wanneer de werken meer dan 5
kalenderdagen duren.
De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren
tegen aanspraken van derden.
Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met
belangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel
of gedeeltelijk buiten de normale werkuren opleggen.
```

### ghent-works-execution-police-regulation p-0f7ed3412bf88e27e3623301 (context by lk-3429a2d5-47c0-4e63-b348-be7c61595bf6, lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
Artikel 11
```

### ghent-works-execution-police-regulation p-9b20ee0dcda098dd574b6aa3 (cited by lk-41ca6362-be21-4ebb-8095-ec77bf59330f, lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1)

```text
Artikel 12
Elke inbreuk op artikelen 1. t.e.m. 11 van dit reglement of op de besluiten krachtens
dit reglement genomen door de burgemeester zal met een maximale
administratieve geldboete van 120 euro worden gesanctioneerd voor meerderjarige
overtreders, en een maximale administratieve geldboete van 60 euro voor
minderjarige overtreders tenzij een wet hieromtrent andere bepalingen voorziet.
Wegdek, trottoirs, rioolkolken, beplantingen, hydranten, kabelkasten, e.d. die ten
gevolge van de werken werden beschadigd, zullen ambtshalve en op kosten van
de betrokkene hersteld of vernieuwd worden.
```

### ghent-works-execution-police-regulation p-7a1c9145092248e7bbdc5826 (cited by lk-41ca6362-be21-4ebb-8095-ec77bf59330f, lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1)

```text
Artikel 13
Dit reglement is niet van toepassing in het Havengebied zoals omschreven krachtens
het Havendecreet van 2 maart 1999 van het Vlaamse Gewest houdende het beleid
en het beheer van zeehavens, behalve in de woonstraten ervan
```

### ghent-works-execution-police-regulation p-27d96df0f92d568c1216d5fe (context by lk-4befe027-2b1c-434e-aac1-d95bf3acf874)

```text
Artikel 3
De werken worden begonnen onmiddellijk na het uitvoeren van de
voorgeschreven veiligheidsmaatregelen. Ze worden - behoudens overmacht -
zonder onderbreking voortgezet ten einde binnen de kortst mogelijke termijn
beëindigd te zijn.
```

### ghent-works-execution-police-regulation p-3612cafe1d032664333c1a42 (cited by lk-4befe027-2b1c-434e-aac1-d95bf3acf874)

```text
Artikel 4
De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse
leidingen te beletten en om ongevallen te voorkomen.
```

### ghent-works-execution-police-regulation p-9e22508a80e4cb80c521558d (context by lk-4befe027-2b1c-434e-aac1-d95bf3acf874)

```text
Artikel 5
Onverminderd de bewerkingen nodig voor hun plaatsing, moeten de materialen
derwijze op de bouwwerf aangevoerd worden dat ze met een minimum van stof
en lawaai kunnen worden verwerkt.
Het is verboden om bouwmaterialen op de bouwwerven te leveren tussen 22 uur en
6 uur, behalve met toelating van de burgemeester.
```

### ghent-works-execution-police-regulation p-83bbcc458605bcf5a8a50d8e (context by lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15)

```text
Politiereglement betreffende de uitvoering van werken
Goedgekeurd in de gemeenteraad van 3 december 1991
Gewijzigd in de gemeenteraad van 21 maart 2005, 24 november 2014, 20 februari
2017, 27 juni 2023
Bekendgemaakt op 13 december 1991, 27 maart 2005, 1 december 2014,
23 februari 2017, 29 juni 2023
```

### ghent-works-execution-police-regulation p-4882cf8abb994123fc980afb (cited by lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15)

```text
Artikel 1
Alle mogelijke voorzorgen dienen te worden genomen om te beletten dat
voorbijgangers en omwonenden worden gewond, bevuild of gehinderd of dat
het gemak en de veiligheid van het verkeer in het gedrang wordt gebracht en
de openbare weg wordt beschadigd en/of bevuild.
Bij nieuwbouw en belangrijke verbouwingswerken moet een afsluiting van tenminste
2m40 hoog opgericht worden, zo mogelijk bovenaan naar buiten hellend in een hoek
van 45°. De deuren aangebracht in de afsluiting mogen niet naar buiten opengaan;
ze moeten voorzien zijn van sloten en worden iedere dag gesloten bij het beëindigen
van de werkdag.
```

### ghent-works-execution-police-regulation p-db1cc38212a8dc9c781a43f0 (context by lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15)

```text
Artikel 2
Behoudens overmacht, is de uitvoerder van de werken verplicht de burgemeester of
zijn gevolmachtigde over de aard van de werken in te lichten minstens 14 dagen vóór
het begin van de werken.
Bij overmacht dient de burgemeester of zijn gevolmachtigde nog dezelfde
dag ingelicht te worden.
```

### ghent-public-domain-works-tax-2026 p-4af6eb5cdb8ee82af408bb3c (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
```

### ghent-public-domain-works-tax-2026 p-3e07410383b2dc4ba49bb2f4 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 3. Berekeningsgrondslag
De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het
openbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De
opeenvolgende overlappende inname van het openbaar domein door eenzelfde of
verschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf.
Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de
oppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd.
Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar
de bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar
de bovenliggende meter.
Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan
de bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van
de vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening
worden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige
beëindiging van de inname, om de vergunning vroegtijdig stop te zetten.
Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden
gehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname
aan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.
Deze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de
vergunningsvoorwaarden.
```

### ghent-public-domain-works-tax-2026 p-8df0d2472e57c4da48909bc8 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan
wordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het
proces-verbaal staat vermeld.
Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in
aanmerking genomen die in het betreffend proces-verbaal staat vermeld.
```

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027
Goedgekeurd in de gemeenteraad van 17 december 2025
Gewijzigd door de gemeenteraad van 27 januari 2026
Bekendgemaakt op 18 december 2025, 29 januari 2026
Geldig van 1 februari 2026 tot en met 31 december 2026
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2026 tot en met 2031 een belasting op de inname van het
openbaar domein voor het uitvoeren van werken.
Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om het openbaar domein in gebruik te
nemen.
```

### ghent-public-domain-works-tax-2026 p-cf2ce98eeec874c041a78cad (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 4. Tarief
De tarieven zijn als volgt:
2026 2027 2028 2029 2030 2031
BASISTARIEVEN
t/m 15m² (€/dag) 1,68 1,72 1,75 1,75 1,79 1,86
>15m²-100m² (€/m²/dag) 0,28 0,29 0,29 0,30 0,31 0,31
>100m²-300m² (€/m²/dag) 0,42 0,43 0,44 0,45 0,46 0,47
>300m² (€/m²/dag) 0,56 0,58 0,59 0,60 0,61 0,62
TOESLAGEN
Ingenomen parkeerstrook
(€/m/dag) 0,63 0,64 0,66 0,67 0,68 0,70
Doorstroomhinder (€/dag) 90,00 92,00 94,00 96,00 98,00 100,00
Minimumbelasting
(€/werf/aanslagjaar) 51,00 52,00 53,00 54,00 55,00 56,00
Maximumbelasting
(€/werf/1e aanslagjaar) 89.000 91.500 92.500 94.500 96.500 98.500
Maximumbelasting
(€/werf/2de aanslagjaar) 133.000 135.500 138.500 141.000 144.000 147.000
Maximumbelasting
(€/werf/3de en volgende
```

### ghent-works-execution-police-regulation p-b0d7ccd56f66e0517b189624 (cited by lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
§1.De privatieve ingebruikneming van de openbare weg voor het uitvoeren
van werken mag op geen enkele manier dienen als parkeerruimte voor
personenvoertuigen.
```

### ghent-works-execution-police-regulation p-dec8d94ab1a7880a1ef0ed76 (cited by lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor
de aanvang van de werken. In behoorlijk verantwoorde omstandigheden kan de
burgemeester hierop een uitzondering toestaan.
Na de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning
dient de inname onmiddellijk op te houden.
```

### ghent-works-execution-police-regulation p-f51b6c262851184bc1201a51 (cited by lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer
aanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden
aangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor
rolstoelgebruikers. In uitzonderlijke gevallen kan de burgemeester afwijkingen
toestaan.
```

### ghent-works-execution-police-regulation p-6a816a381324403efd3963fd (context by lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
§4.Onverminderd het algemeen reglement op de politie van het wegverkeer en
de bepalingen betreffende het signaleren van werken en verkeersbelemmeringen
op de openbare weg, moet bij de vergunningsaanvraag een beschrijving
opgegeven worden met betrekking tot de verkeerssignalisatie.
```

### ghent-works-execution-police-regulation p-a1ac1150208b36affc4d181a (context by lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1)

```text
§6.Voor het voeren van publiciteit op werfafsluitingen, steigers of ander
materiaal dat gebruikt wordt bij het uitvoeren van werken, is een afzonderlijke
vergunning vereist.
```

### ghent-public-space-occupation-general-conditions p-ef8fcde9a420c56d31868d46 (context by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
belasting. Als een reglementair geparkeerd voertuig wordt getakeld dat hinder veroorzaakt voor
de uitvoering van de activiteiten waarvoor een vergunning tot private ingebruikneming van de
openbare weg werd afgeleverd dan moet de belasting betaald worden door de houder van de
vergunning.
2.2. Algemene verkeersveiligheid
> ongeacht de opdrachtgever of de uitvoerder kan de burgemeester, bij werken met belangrijke
verkeershinder na overleg met de aanvrager, de uitvoering geheel of gedeeltelijk buiten de
normale werkuren opleggen;
> toegangswegen tot woningen mogen niet gevaarlijk zijn. Putten en gevaarlijke plaatsen worden
gesignaleerd, ook ’s nachts, conform wettelijke bepalingen;
> de houder van het besluit zal zorgen dat alle woningen steeds bereikbaar zijn voor de
hulpdiensten;
> indien door de inname de toegang tot een erf van een andere eigenaar wordt gehinderd, dient
de aanvrager in het bezit te zijn van een schriftelijk onderling akkoord;
> alle verlichting dient te functioneren vanaf het invallen van de duisternis tot zonsopgang en bij
mist, sneeuwval en hevige regen en telkens wanneer de zichtbaarheid minder dan 200 meter
bedraagt. Er wordt terdege aandacht besteed aan het functioneren van de
signalisatieverlichting;
> wanneer geen verlichting is voorgeschreven en wanneer het tijdens de dag niet meer mogelijk is
te zien tot op een afstand van ongeveer 200m, moet het werk gestaakt worden en het normale
```

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (cited by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (cited by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

