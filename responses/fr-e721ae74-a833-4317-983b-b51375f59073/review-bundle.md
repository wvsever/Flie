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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 }
]
```

## lk-053adeb0-2f6c-441a-a732-d8dfcce23302

- inputSha256: `06d8e700179e0a29dd3568d5d16780a06f50c0c9c570716c2a8174956a705e65`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-83e3c7eb5cc3c4b521dabe11 (context), wellbeing-at-work-code-2017/p-faa609bd6e87ac040d9373a1 (cited), wellbeing-at-work-code-2017/p-335635e5d58af47e72689924 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-053adeb0-2f6c-441a-a732-d8dfcce23302","kind":"deadline","title":"Codex on well-being at work art. VI.4-13, §§ 2-3: a recognised asbestos removal company files any renewal application at the latest six months before its current recognition expires, otherwise the recognition lapses on the expiry date; a renewal is granted for at most five years, insofar as that period is fully covered by certificates; after a timely application the company may continue working after expiry until the renewal decision, unless the TWW directorate has said this is forbidden","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"Elke aanvraag tot hernieuwing van de erkenning wordt ten laatste"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"zes"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"maanden voor het verstrijken van de lopende erkenningsduur ingediend, zo niet vervalt de erkenning op de datum van verstrijking."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"De hernieuwing van de erkenning wordt verleend voor een duur van maximum vijf jaar, voor zover deze periode volledig gedekt is door een certificaat of certificaten bedoeld in artikel VI.4-4"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"niet meer gevoegd worden voor zover er zich betreffende deze stukken geen wijzigingen hebben voorgedaan."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"Indien de aanvraag tot hernieuwing van de erkenning binnen de termijn vermeld in paragraaf 2 werd ingediend, mag de onderneming haar werkzaamheden na het verstrijken van de erkenning blijven uitvoeren totdat de beslissing over de hernieuwing van de erkenning is genomen, tenzij de algemene directie TWW heeft meegedeeld dat dit verboden is."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"<KB 2025-12-19/29, art. 51, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"A recognised company under book VI title 4 chapter I that wants its recognition renewed.","evidenceIds":["e1"]},"action":{"text":"File the application for renewal of the recognition at the latest six months before the current recognition period expires. Documents referred to in art. VI.4-5, § 1 need not be attached again insofar as they have not changed.","evidenceIds":["e1","e2","e3","e5"]},"exceptions":[{"text":"If the renewal application was filed within the six-month term, the company may continue its work after the recognition expires until the renewal decision is taken, unless the TWW directorate general has informed it that this is forbidden (art. VI.4-13, § 3).","evidenceIds":["e6"]}],"timing":[{"text":"At the latest six months before expiry; if not, the recognition lapses on the expiry date.","evidenceIds":["e1","e2","e3"]},{"text":"A renewal is granted for at most five years, insofar as that period is fully covered by one or more certificates referred to in art. VI.4-4, 2°, second paragraph.","evidenceIds":["e4"]}],"quantities":[{"text":"Six months (renewal term); at most five years (renewal duration).","evidenceIds":["e2","e3","e4"]}],"limitations":["Split on 2026-12-12 from lk-9600e4d0-c017-47b9-bc73-85f56f15b096 (research package rq-088a12889ab6324717d205eaac3460c0, passages p-57086ee801c6694d84929f27, p-83e3c7eb5cc3c4b521dabe11, p-faa609bd6e87ac040d9373a1).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Arts. VI.4-12, VI.4-13 and VI.4-15 to VI.4-16 carry amendments by the royal decree of 19 December 2025 (arts. 50 to 53), in force 22 December 2025 according to the Justel notes; the archived amending decree (asbestos-codex-amendment-royal-decree-2025-12-19) was not re-read for this split.","'zes' is quoted separately because of an amendment marker; the six-month term and § 3 come from the royal decree of 19 December 2025 (in force 22 December 2025).","Related, not recorded as claims here: after a non-renewal, a new application must show that the reasons for the non-renewal have ceased to exist (art. VI.4-13, § 4, same passage); and the recognition also lapses ex officio before its expiry date if the certification body withdraws or does not renew the company's certification (art. VI.4-16, 1°, passage p-bfa6bf639d29fe79f662dfb4) or if no activity was notified and carried out within two years (art. VI.4-16, 2°, recorded in lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78).","For Flie: a subcontractor record could hold a recognition expiry date entered by the office, with a reminder, but a stored expiry date does not show that a recognition is still valid, because it can lapse earlier (art. VI.4-16) or be changed during its term. Flie must not check the FPS list automatically or present the record as verified.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9600e4d0-c017-47b9-bc73-85f56f15b096","evidenceIds":["e1"],"note":"Atomic successor: the renewal term, lapse, renewal duration and continuation during a timely renewal under art. VI.4-13, §§ 2-3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.4-13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-09cb3e22-78db-480e-9f33-f036186dc344

- inputSha256: `7fcf509286fab8536e80ae2c462558a5847ba78dc30fbc4582bc5725313111fd`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-a93b8289a9fdd8bd129daeba (context), rsz-royal-decree-1969/p-06b84144933b9151e3ec49ff (cited), rsz-royal-decree-1969/p-f18c1c947fd3f764a3caf647 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09cb3e22-78db-480e-9f33-f036186dc344","kind":"financial","title":"RSZ royal decree 1969 art. 54ter: EUR 50 plus EUR 4 per missing or changed line when RSZ drafts or corrects the declaration ex officio; a late quarterly declaration costs EUR 495.79 plus EUR 247.89 per EUR 24,789.35 of contributions above EUR 49,578.70; incomplete or incorrect means at least 5% missing six months after the quarter; the same late-filing amounts apply, after a registered-letter warning, when RSZ finds that the employer or its agent habitually files incomplete or incorrect declarations and the fault recurs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"bij gebrek aan aangifte of in geval van onvolledige of onjuiste aangifte een forfaitaire vergoeding van 50 euro verschuldigd voor de ambtshalve opmaak"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"vermeerderd met een vergoeding van 4 euro per ontbrekende tewerkstellingslijn of per tewerkstellingslijn waarvoor het in aanmerking te nemen loon is gewijzigd."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"onvolledige aangifte : een aangifte waarvoor, zes maanden na het einde van het betrokken kwartaal"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"minstens 5 % vertegenwoordigen van de totale loonmassa vermeld in de aangifte;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"is de werkgever [1 of de curator]1 een forfaitaire vergoeding van 495,79 euro verschuldigd, vermeerderd met 247,89 euro per schijf van 24.789,35 euro aan bijdragen boven 49.578,70 euro."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"Wanneer de kwartaalaangifte en de vereiste bijlagen niet binnen de termijn bedoeld in het artikel 33 of in artikel 35bis worden ingediend"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"Ingevoegd bij KB 2006-06-22/50, art. 1; Inwerkingtreding : 01-01-2006"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"ten minste 5 % vertegenwoordigt van het totaal aantal natuurlijke personen vermeld in de aangifte;"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"Dezelfde bedragen zijn van toepassing als de Rijksdienst voor sociale zekerheid vaststelt dat de werkgever of zijn mandataris"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"gewoonlijk een onvolledige of onjuiste aangifte overmaakt."},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"per aangetekende brief verwittigen en zal vervolgens de forfaitaire vergoeding toepassen voor het of de volgende kwartalen als de werkgever of zijn mandataris"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"<KB 2010-02-21/19, art. 1, 147; Inwerkingtreding : 01-04-2010>"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"(2)<KB 2018-03-18/08, art. 7, 199; Inwerkingtreding : 01-01-2016>"}],"actor":{"text":"Employer (or receiver in bankruptcy) liable for the quarterly declaration.","evidenceIds":["e1"]},"action":{"text":"Owes flat-rate indemnities for ex officio drafting or correction of the declaration, for a late declaration and, after a warning, for habitually incomplete or incorrect declarations.","evidenceIds":["e1","e2","e5","e6","e9"]},"conditions":[{"text":"Incomplete: six months after the quarter, employment lines are missing for at least 5% of the persons declared. Incorrect: six months after the quarter, wage elements of at least 5% of the declared wage mass are missing.","evidenceIds":["e3","e4","e8"]},{"text":"The art. 54ter § 2 amounts (EUR 495.79 plus EUR 247.89 per bracket) also apply when RSZ finds that the employer or its agent (or the receiver continuing the business as employer) habitually files an incomplete or incorrect declaration; RSZ warns by registered letter and then applies the indemnity for the following quarter or quarters in which the same fault recurs.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Late means not filed within the art. 33 or 35bis term; article in force since 1 January 2006.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"EUR 50 + EUR 4 per line; EUR 495.79 + EUR 247.89 per EUR 24,789.35 of contributions above EUR 49,578.70; 5% thresholds.","evidenceIds":["e1","e2","e4","e5","e8"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-06b84144933b9151e3ec49ff is art. 54ter. Art. 55 (separate proposition) allows waivers and reductions.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: shows why complete and timely payroll data matter; no rule built.","LR5 improvement 2026-12-11: the second trigger of art. 54ter § 2, last paragraph (habitually incomplete or incorrect declarations, after a registered-letter warning) added to the title, action and conditions.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-04-01","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 54ter. An earlier wording may have applied before this date. Justel also shows that the royal decree of 18 March 2018, art. 7, deleted a paragraph of § 2 with effect from 1 January 2016. Its text is not archived, so it is unknown whether it limited the late-filing indemnity before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-13632503-244f-46d4-846c-91f7e6b62084

- inputSha256: `27c6a127aa989b9267d273918ab33fef9b0b247859f2b83851858fc5e92ff171`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-6ac4f286a8ff537d8479658c (context), wellbeing-at-work-code-2017/p-2b9e774e43d89ba667ad7072 (cited), wellbeing-at-work-code-2017/p-1f85f68f60d2f08fb32ee66f (cited), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-48b9f0c4ab1b6af0a4c7288b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13632503-244f-46d4-846c-91f7e6b62084","kind":"definition","title":"Codex on well-being at work art. V.7-3: definitions for electromagnetic fields (up to 300 GHz): direct biophysical effects (thermal, non-thermal such as nerve and muscle stimulation, limb currents), indirect effects (interference with pacemakers and implants, projectile risk of ferromagnetic objects, triggering of electric detonators, fires and explosions from sparks, contact currents), exposure limit values for health and sensory effects and action levels","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9e774e43d89ba667ad7072","quote":"statische elektrische, statische magnetische en tijdsafhankelijke elektrische, magnetische en elektromagnetische velden met frequenties tot 300 GHz;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9e774e43d89ba667ad7072","quote":"interferentie met medische elektronische apparatuur en hulpmiddelen, inclusief pacemakers en andere implantaten"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9e774e43d89ba667ad7072","quote":"het in werking stellen van elektrische ontstekingen (detonators);"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9e774e43d89ba667ad7072","quote":"actieniveaus (AN): operationele niveaus die zijn vastgesteld om eenvoudiger te kunnen aantonen dat de relevante GWB in acht zijn genomen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9e774e43d89ba667ad7072","quote":"grenswaarden voor blootstelling (GWB)"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1f85f68f60d2f08fb32ee66f","quote":"<KB 2024-05-12/20, art. 105, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"Applies to employers under book V title 7.","evidenceIds":["e1"]},"action":{"text":"Use these definitions for electromagnetic fields, indirect effects, exposure limit values (GWB) and action levels (AN).","evidenceIds":["e1","e2","e3","e5","e4"]},"limitations":["Research package rq-70af57372f05eecec9ec3ac3076c5cda (wellbeing-at-work-code-2017). Assigned passages p-2b9e774e43d89ba667ad7072.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Annexes V.7-2 and V.7-3 with the numeric values were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6","e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.7-3. The definition of indirect effects (point 3) was amended in a part that this record does not quote: its danger criterion reads 'het welzijn' (well-being) only since 20 June 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-39fb0d38-5c12-4477-b459-56f132054553

- inputSha256: `424fe87fffdd57365f375ede1a2369833b8becea88b80a87b51dec52fba41778`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-979223ca757177a52820d1d2 (context), social-penal-code-2010/p-257b04d0de4d21d197c9162a (cited), social-penal-code-2010/p-814574f54593a52254b3c360 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39fb0d38-5c12-4477-b459-56f132054553","kind":"prohibition","title":"Social Penal Code, article 174/1: prohibiting work for other employers outside the schedule (level 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"Europese Unie, aan zijn werknemer verbiedt om, behoudens de wettelijk voorziene gevallen, buiten zijn"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"werkrooster te werken voor één of meerdere andere werkgevers of hem om die reden onderwerpt aan een"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"(1)<Ingevoegd bij W 2022-10-07/09, art. 39, 056; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 2 sanction for forbidding a worker, except in cases provided by law, to work for one or more other employers outside the work schedule, or subjecting the worker to unfavourable treatment for that reason.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Inserted by the Act of 7 October 2022, in force 10 November 2022.","evidenceIds":["e5"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e4"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-257b04d0de4d21d197c9162a).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance (product inference, not stated in article 174/1): Flie should offer no means to forbid a worker to work for other employers outside the schedule or to treat a worker unfavourably for doing so. The article does not regulate whether an employer asks about or records other employment; that is a separate data-minimisation choice.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-11: the Flie relevance note no longer says Flie should not ask about or record other employment, which article 174/1 does not state; the article penalises forbidding such work, except in cases provided by law, and unfavourable treatment for it. The cases provided by law are set in texts not read here and remain unknown.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e5"],"note":"Start of Art. 174/1, which the Act of 7 October 2022 (art. 39) inserted in the Social Penal Code."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3

- inputSha256: `ff826782dfd791e3abc83de635776ce9182b69d6f2f8b889a3b99e96bcb49bf7`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (context), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (cited), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 8: all vehicles and earth-moving and material-handling machines are properly designed and constructed with regard to ergonomics, kept in good repair and used correctly; their drivers and operators are specially trained; precautions prevent them from falling into excavations or water; and earth-moving and material-handling machines have a structure that protects the driver from being crushed if the machine overturns and against falling objects; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"8. a. Alle voertuigen en grondverzet- en materiaalverladingsmachines moeten :"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"2° in een goede staat van onderhoud zijn;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"3° op de juiste wijze worden gebruikt."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"8. b. De bestuurders en bedieners van voertuigen en machines voor grondverzetwerkzaamheden en"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"materiaalverlading moeten hiervoor speciaal zijn opgeleid."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"8. c. Er moeten voorzorgsmaatregelen worden getroffen om te voorkomen dat voertuigen of machines voor"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"grondverzetwerkzaamheden en materiaalverlading in uitgravingen of in het water terechtkomen."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"8. d. Evenwel moeten grondverzet- en materiaalverladingsmachines voorzien zijn van een constructie die moet"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"voorkomen dat de bestuurder, ingeval de machine omslaat, wordt verpletterd en die bescherming biedt tegen"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e11"]},"action":{"text":"Ensure all vehicles and earth-moving and material-handling machines are properly designed and constructed, taking ergonomic principles into account as far as possible, kept in good repair and used correctly (8 a); that their drivers and operators are specially trained (8 b); that precautions prevent them from falling into excavations or water (8 c); and that earth-moving and material-handling machines have a structure protecting the driver against being crushed if the machine overturns and against falling objects (8 d).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e13"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e11","e12"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-4224cb67-7f34-433c-818a-c6641a561c62, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 8 (vehicles and earth-moving and material-handling machines) only, which the original recorded as a condition of the lifting-appliance duty; item 8 a was added. The original keeps its text and history.","The content of the special training (8 b) is not set in this item; operator certificates under sector rules were not read here. Codex book IV on work equipment was not compared item by item; whether it holds specific or stricter provisions displacing this item under art. 50 is not determined here.","For Flie: an operator-training record per worker (for example excavator or forklift) could support planning; Flie can warn the office when an assigned operator has no recorded training, but must not block assignment or check-in on it.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4224cb67-7f34-433c-818a-c6641a561c62","evidenceIds":["e5","e6","e7","e10"],"note":"Atomic successor: annex III part B section II item 8 (vehicles and earth-moving and material-handling machines)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of annex III, part B, section II, and art. 50. The passage index files the annex under 'Art. 72', which is only a mechanical label."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489

- inputSha256: `2e3ef3fb7b1517e0160b911bcacd037888b6217f6e32eb924272a58dfb4f03ff`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-d8fab7e6a3a2eb27b5c68cf8 (context), social-penal-code-2010/p-7743446fb593545aa5cde4f6 (cited), social-penal-code-2010/p-85f262073730eb160a05bb39 (cited), social-penal-code-2010/p-1da6acf911b23c95178a728b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489","kind":"prohibition","title":"Social Penal Code, article 133: protecting workers against tobacco smoke (level 3, level 4 with harm)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"1° geen werkruimten en sociale voorzieningen, vrij van tabaksrook, ter beschikking stelt van zijn werknemers;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"2° het roken niet verbiedt in de werkruimten, de sociale voorzieningen, evenals in de vervoermiddelen die hij"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"voor gemeenschappelijk vervoer van en naar het werk ter beschikking stelt van het personeel;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"3° niet de nodige maatregelen neemt teneinde erover te waken dat derden die zich in de onderneming"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"5° voorziet in een rookkamer binnen de onderneming, zonder voorafgaand advies van het comité voor"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"bevinden, geïnformeerd worden over de maatregelen die hij toepast overeenkomstig voormelde wet van 22"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-85f262073730eb160a05bb39","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-85f262073730eb160a05bb39","quote":"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-85f262073730eb160a05bb39","quote":"(1)<W 2016-02-29/09, art. 26, 017; Inwerkingtreding : 01-05-2016>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 3 sanction for, among the eight listed items, not providing workers with smoke-free work rooms and welfare facilities, not prohibiting smoking there and in transport it provides for collective commuting, not taking the measures needed so that third parties present in the undertaking are informed of the measures it applies, or providing a smoking room without the prior advice of the prevention committee.","evidenceIds":["e1","e2","e3","e4","e5","e7","e6"]},"conditions":[{"text":"The infringements are level 4 when they caused damage to health or an accident at work for a worker; the court may also impose the penalties of articles 106 and 107.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Article 133 in this wording was introduced by the Act of 29 February 2016, in force 1 May 2016.","evidenceIds":["e10"]}],"limitations":["Research package rq-028dcef24a3f53846f5953bb70773305 (p-7743446fb593545aa5cde4f6). Context passages outside the package: p-85f262073730eb160a05bb39 (items 7° and 8°, level 4 and footnote). Items 4° and 6° to 8° (elements inciting to smoke, smoking-room conditions and access rules) are not reproduced.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: company vans used for collective transport to sites fall under the smoking ban; background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-05-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the only amendment footnote of Art. 133 is that of the Act of 29 February 2016 (art. 26). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5acec25c-a2d7-477d-8250-22e5d80bdad7

- inputSha256: `0fde39dd95a37530e11bc555f74f95c22e831d7cd6ab721a3db189af52d5646a`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-720d37d457b8b0831c968c54 (context), wellbeing-at-work-code-2017/p-4b108a010cc7267351f2e023 (cited), wellbeing-at-work-code-2017/p-8c33ed672907d4facd451a5e (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5acec25c-a2d7-477d-8250-22e5d80bdad7","kind":"obligation","title":"Codex on well-being at work art. V.1-1 § 1: the employer analyses the thermal environment of technological or climatic origin at the workplace, taking account of air temperature, relative humidity, air speed, thermal radiation from the sun or technology, the physical workload in watts (very light under 117 W, light 117-234 W, medium 235-360 W, heavy 361-468 W, very heavy above 468 W for continuous 8-hour work), work methods and equipment, work clothing and PPE, and their combination","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"voert de werkgever een risicoanalyse uit van de thermische omgevingsfactoren van technologische of klimatologische aard die aanwezig zijn op de arbeidsplaats"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"de luchttemperatuur, uitgedrukt in graden Celsius;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"de thermische straling veroorzaakt door de zon of door technologische omstandigheden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"Voor een continu werk van 8 uren, kan de fysieke belasting gekwalificeerd worden als zeer licht (minder dan 117 watt), licht (117 tot 234 watt), halfzwaar (235 tot 360 watt), zwaar (361 tot 468 watt) en zeer zwaar (meer dan 468 watt);"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"de eigenschappen van de werkkledij en van de PBM;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"de relatieve luchtvochtigheid, uitgedrukt in percentage;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"de luchtstroomsnelheid, uitgedrukt in meter per seconde;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"de gebruikte werkmethodes en arbeidsmiddelen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4b108a010cc7267351f2e023","quote":"de combinatie van al deze factoren."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer, including for outdoor workplaces (climatic origin).","evidenceIds":["e1"]},"action":{"text":"Carry out a risk analysis of thermal environmental factors, considering air temperature, relative humidity, air speed, thermal radiation, physical workload, methods and equipment, clothing and PPE, and their combination.","evidenceIds":["e1","e2","e6","e7","e3","e5","e8","e9"]},"quantities":[{"text":"Physical workload classes for continuous 8-hour work: very light < 117 W; light 117-234 W; medium 235-360 W; heavy 361-468 W; very heavy > 468 W.","evidenceIds":["e4"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-4b108a010cc7267351f2e023.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The rest of art. V.1-1 (seasonal changes, measuring methods set after advice and Committee agreement) lies outside the assigned passage.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.1-1, § 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66714027-7f80-4cd2-945d-b04826de9e10

- inputSha256: `da6b51aee092792484d92119ad64e932b601d24304c74fa6951f91b5a95ee177`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-e925640ef313e8be8dd1c430 (context), working-time-definitions-royal-decree-2001/p-896712f6a138c9561dd43683 (cited), working-time-definitions-royal-decree-2001/p-e7af09818e4893fb8faa9155 (context), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (cited), working-time-definitions-royal-decree-2001/p-44ecc03c887f0a7defe74706 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66714027-7f80-4cd2-945d-b04826de9e10","kind":"definition","title":"Royal decree of 10 June 2001 art. 40: unpaid absence while sitting as a social judge or counsellor in the labour courts; per the Report, unpaid absences under arts. 39 to 50 are in principle not borne by social security","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-896712f6a138c9561dd43683","quote":"Onder \" functie van rechter in sociale zaken \" wordt verstaan de afwezigheid op het werk zonder behoud van loon"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-896712f6a138c9561dd43683","quote":"gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en rechtbanken."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"Deze artikelen bevatten een aantal definities van afwezigheden zonder behoud van loon die in principe niet ten laste worden genomen door de sociale zekerheid."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"\" functie van rechter in sociale zaken \" (artikel 40)"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-896712f6a138c9561dd43683","quote":"ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 28, "},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"}],"actor":{"text":"Employers of a worker who sits as a social judge or counsellor.","evidenceIds":["e1"]},"action":{"text":"Declare as an unpaid absence the time the worker must sit as counsellor or judge in social matters in the labour courts and tribunals (suspension under art. 28, 3° of the Employment Contracts Act).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"According to the Report, this and the other unpaid absences of arts. 39 to 50 are in principle not borne by social security.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-896712f6a138c9561dd43683). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-6ee9a9d11cedd3aa16bafe17, p-ebf5eac054d4e8cd8e2d0e45, report on arts. 39 to 50).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: rare absence type; it could be one entry in a configurable absence list.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40. The other quotes from this decree come from the Report to the King, which was published with it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5

- inputSha256: `8287055b1d7ffcb5373bbad4a6df271179fe711e0f764c6592e232055b31a83f`
- dependencyDigests: `{"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a": "eb6a772fe5414d6c230ec2975a0323f6bae9cd5b62b495dab4309cd9b46dae4d", "lk-38b625cf-1e6e-4292-9345-5716467c54a1": "0512f8fc1e43994e202f97fd1ca03e08768d8e0e2d639dca61b22bd925db27ef"}`
- passages: royal-decree-38-1967/p-072f5b1e24ca60449d04edec (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5","kind":"financial","title":"Royal decree no. 38 art. 17bis § 2/1, third paragraph (in force 1 July 2024): on a repeat infringement within the year after notification of a decision imposing a KBO working-partner or helper fine (§ 1ter or § 1quater), an administrative fine of EUR 1,000 to 8,000 may be imposed","jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"A company (art. 17bis § 1ter) or self-employed person (§ 1quater) on whom a fine for the KBO working-partner or helper formalities was imposed and who commits the infringement again within the year following notification of that decision.","evidenceIds":["e1","e2"]},"action":{"text":"May be imposed an administrative fine of EUR 1,000 to 8,000 instead of the § 1ter or § 1quater range; the text gives the RSVZ official a power ('kan'), not an automatic increase.","evidenceIds":["e2"]},"conditions":[{"text":"Repetition within one year from the date of notification of the decision imposing the earlier § 1ter or § 1quater fine.","evidenceIds":["e1","e2"]}],"timing":[{"text":"One-year window running from the date of notification of the earlier fine decision.","evidenceIds":["e1"]},{"text":"Paragraph inserted by the Programme Act of 22 December 2023, art. 66, in force 1 July 2024 (Justel note).","evidenceIds":["e3"]}],"quantities":[{"text":"EUR 1,000 to 8,000 per repeat infringement.","evidenceIds":["e2"]}],"limitations":["Source: royal decree no. 38 (royal-decree-38-1967), Justel consolidation with amendments published up to 1 June 2026 (copy dated 9 June 2026), art. 17bis as amended by the Programme Act of 22 December 2023, art. 66; the enacted amending article is also archived (programme-act-2023-12-22 p-094699b71f8780533071e873, same wording). Later amendments after 1 June 2026 were not verified.","Negative scenario: a second infringement found more than a year after notification of the first decision, or before any decision was notified, falls under the ordinary § 1ter or § 1quater range. The first paragraph of § 2/1 (EUR 1,000 to 4,000 for § 1 fines) and its other paragraphs (§ 1bis and § 1quinquies) do not concern the KBO register. Whether the § 2 reduction below the minimum applies to the repeat amount is not stated in § 2, which refers to the minimum of §§ 1, 1ter and 1quater.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): successor created by splitting lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b (repeat fine), after the blind Opus initial review run-lr5-opus-w15-7785-a (SPLIT) and the atomicity note of review -b."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b","evidenceIds":["e1","e2"],"note":"Atomic successor for the repeat fine of art. 17bis § 2/1, third paragraph, from the consolidated royal decree no. 38."},{"type":"DEPENDS_ON","target":"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a","evidenceIds":["e2"],"note":"Applies on repetition after a decision imposing the § 1ter fine stated in the target."},{"type":"DEPENDS_ON","target":"lk-38b625cf-1e6e-4292-9345-5716467c54a1","evidenceIds":["e2"],"note":"Applies on repetition after a decision imposing the § 1quater fine stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 17bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6ed26500-df8b-4164-a5b5-24e739f8fb77

- inputSha256: `f095c0afb81010bc0bf9a501dc39a7bf2095037c93b768ffc2d0adfa9918ea15`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (cited), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ed26500-df8b-4164-a5b5-24e739f8fb77","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 5: falls from height are prevented physically, in particular by sturdy, high enough guardrails with at least a toe board, a handrail and an intermediate rail or equivalent; work at height is in principle done only with suitable equipment and collective protection such as guardrails, platforms and safety nets, and where the nature of the work excludes such equipment, suitable means of access and a harness or other anchored safety devices are used; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"5. a. Het vallen van een hoogte moet materieel worden voorkomen door met name stevige leuningen die hoog"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"genoeg zijn en ten minste een kantplank, een handleuning en een tussenregel of een andere gelijkwaardige"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"5. b. Werkzaamheden op een hoogte mogen in beginsel alleen worden uitgevoerd met behulp van adequate"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"uitrustingen en algemene beschermingsmiddelen zoals leuningen, platforms en vangnetten."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"Indien het gebruik van dergelijke uitrustingen is uitgesloten op grond van de aard van de werkzaamheden, dient"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"te worden voorzien in passende toegangsmiddelen en gebruik te worden gemaakt van een hangtuig of andere"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e7"]},"action":{"text":"Prevent falls from height physically, in particular with sturdy guardrails that are high enough and have at least a toe board, a handrail and an intermediate rail or an equivalent alternative (5 a); carry out work at height in principle only with suitable equipment and collective protection such as guardrails, platforms and safety nets (5 b).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e9"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e7","e8"]},{"text":"Only where the nature of the work excludes such equipment: provide suitable means of access and use a harness or other anchored safety devices (5 b).","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 5 (falls from height) only; the principle of 5 b was added. The original keeps its text and history.","Item 5 sets no height threshold or rail dimensions; the Codex annex IX.1-2 record names a fall of more than 2 m and rail heights, which were not compared with this item here.","Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e1","e2","e5"],"note":"Atomic successor: annex III part B section II item 5 (falls from height)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of annex III, part B, section II, and art. 50. The passage index files the annex under 'Art. 72', which is only a mechanical label."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda

- inputSha256: `6b14a2c1c2f4435081c35a321868690bcb5c76d6dbdc5c14069d1edfb076dde5`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0eed484c1a635131ebecc732 (context), wellbeing-at-work-code-2017/p-ae1e8c3ca12d197ca7c4ad45 (cited), wellbeing-at-work-code-2017/p-47f36fc23b1835e765ca1d44 (context), wellbeing-at-work-code-2017/p-bb5183f7320336d2c4aea9d9 (context), wellbeing-at-work-code-2017/p-f4bf29715aa989ba4ddc3dac (cited), wellbeing-at-work-code-2017/p-0c04b582ad29de4d07eb17bc (cited), wellbeing-at-work-code-2017/p-4cedee06916a7047087278aa (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda","kind":"obligation","title":"After each periodic health assessment of a worker in hyperbaric work, the occupational physician proposes to the employer the appropriate individual and collective prevention measures for each worker; the individual measures may, where appropriate, consist of a ban on hyperbaric work, and they are taken under book I, title 4, chapter V (Codex art. V.4-17)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ae1e8c3ca12d197ca7c4ad45","quote":"stelt hij aan de werkgever de gepaste individuele en collectieve preventiemaatregelen voor die ten aanzien van elke werknemer moeten worden genomen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ae1e8c3ca12d197ca7c4ad45","quote":"De individuele maatregelen kunnen, in voorkomend geval, bestaan in een verbod voor de betrokken werknemer om werkzaamheden in een hyperbare omgeving uit te voeren."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ae1e8c3ca12d197ca7c4ad45","quote":"Zij worden genomen overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk V."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ae1e8c3ca12d197ca7c4ad45","quote":"periodieke gezondheidsbeoordeling heeft verricht,"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"Deze titel is van toepassing op de activiteiten waarbij werknemers bij duikwerkzaamheden of werkzaamheden in persluchtcaissons, aan een hyperbare omgeving worden blootgesteld."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden uitgevoerd zonder ademhalingsapparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden waarbij de werknemers gebruik maken van drukbestendige duikerklokken of duikpakken of beschikken over drukbestendige kleding en niet worden blootgesteld aan een druk die groter is dan of gelijk is aan de atmosferische druk verhoogd met ten minste 100 hectopascal."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0c04b582ad29de4d07eb17bc","quote":"omgeving waarin de werknemers worden onderworpen aan een druk die groter is dan of gelijk is aan de plaatselijke atmosferische druk verhoogd met ten minste 100 hectopascal"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ae1e8c3ca12d197ca7c4ad45","quote":"<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The occupational physician (preventieadviseur-arbeidsarts) who carried out the periodic health assessment of a worker within title V.4; the employer receives the proposal.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Propose to the employer the appropriate individual and collective prevention measures to be taken for each worker.","evidenceIds":["e1"]},"conditions":[{"text":"Scope of title V.4 (art. V.4-1, V.4-2, 2°): activities in which workers are exposed to a hyperbaric environment (a pressure at least 100 hPa above local atmospheric pressure) in diving work or compressed-air caisson work. Excluded: diving without breathing apparatus, and diving with pressure-resistant diving bells, suits or clothing where the workers are not exposed to a pressure of at least atmospheric pressure plus 100 hPa.","evidenceIds":["e5","e8"]},{"text":"The individual measures may, where appropriate ('kunnen, in voorkomend geval'), consist of a ban on the worker carrying out hyperbaric work; a ban is a possibility, not an automatic consequence.","evidenceIds":["e2"]},{"text":"The measures are taken in accordance with book I, title 4, chapter V of the Codex (the occupational physician's decision on the health assessment, with its consultation and appeal procedures).","evidenceIds":["e3"]}],"exceptions":[{"text":"Excluded from title V.4 (art. V.4-1, second paragraph): diving without breathing apparatus; diving with pressure-resistant diving bells, suits or clothing where the workers are not exposed to at least atmospheric pressure plus 100 hPa.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Triggered as soon as the occupational physician has carried out the periodic health assessment ('zodra').","evidenceIds":["e4"]}],"limitations":["Research package rq-6c82e1501d9c3af1dc797c1c2f1775af (wellbeing-at-work-code-2017). Passages p-ae1e8c3ca12d197ca7c4ad45 (V.4-17, extracted in the same passage as V.4-16), p-f4bf29715aa989ba4ddc3dac (V.4-1), p-0c04b582ad29de4d07eb17bc (V.4-2).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text whose title note gives text updates to 3 June 2026 (archived copy). Amendments after that date and force on 16 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Text of arts. V.4-14 to V.4-17 as in the archived consolidation; V.4-16 and V.4-17 were amended by the royal decree of 14 May 2019 (in force 21 June 2019). No transitional provision for these articles was found in the archived text.","Book I, title 4, chapter V (arts. I.4-45 to I.4-71) was not read for this record; how a ban is decided and contested depends on it.","For Flie: a physician's decision is medical; Flie must not infer or record a ban from this record.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w13-6765-imp): split from the compound record lk-db3c5d8c-bf1c-4cc7-b857-c27ee46c9575, which two blind Opus initial reviews (run-lr5-opus-w13-6765-a and -b) found bundled rules with different actors, triggers or force status; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-db3c5d8c-bf1c-4cc7-b857-c27ee46c9575","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. V.4-17, Art. V.4-1, Art. V.4-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7809be0b-4986-464f-ac4a-bcc279b400ca

- inputSha256: `e0c5fbcfa627a17b038bb5bdca2687d19f99c18b9572c0c48eca6b73e5c63ea7`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-63533aee132916a8fcc78d00 (context), working-time-definitions-royal-decree-2001/p-3f6401a0afbb1fb4270d4e06 (cited), working-time-definitions-royal-decree-2001/p-d55ee9a89590e3a251763476 (context), working-time-definitions-royal-decree-2001/p-9bd427fcd0d3fead26eb1c77 (context), working-time-definitions-royal-decree-2001/p-8c3f8bee1a54d24470a2503d (cited), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (context), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (context), working-time-definitions-royal-decree-2001/p-515e720f7f4f9fc6d97859a3 (cited), working-time-definitions-royal-decree-2001/p-286f2589d495be5efabfd6a9 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7809be0b-4986-464f-ac4a-bcc279b400ca","kind":"definition","title":"Royal decree of 10 June 2001 art. 30: unpaid absence for incapacity for work or prophylactic leave; per the Report, guaranteed wage of the first week and the guaranteed monthly wage are borne solely by the employer","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3f6401a0afbb1fb4270d4e06","quote":"Onder \" afwezigheid zonder behoud van loon ingevolge arbeidsongeschiktheid of ingevolge profylactisch verlof \" wordt verstaan de afwezigheid op het werk zonder behoud van loon"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3f6401a0afbb1fb4270d4e06","quote":"met uitzondering van de afwezigheden bedoeld in de artikelen 24, 28, 29 en 52."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8c3f8bee1a54d24470a2503d","quote":"Een aantal van deze afwezigheden zijn uitsluitend ten laste van de werkgever : \" arbeidsongeschiktheid met gewaarborgd loon eerste week \" (artikel 25) en \" arbeidsongeschiktheid met gewaarborgd maandloon \" (artikel 27)."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8c3f8bee1a54d24470a2503d","quote":"De afwezigheden wegens arbeidsongeschiktheid zoals bepaald in de artikelen 26, 28, 29 en 30, kunnen geheel of gedeeltelijk ten laste worden genomen door de verplichte ziekte- en invaliditeitsverzekering"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8c3f8bee1a54d24470a2503d","quote":"Het is evenwel niet aangewezen deze oorzaak op te vragen aan de werkgever."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"Het betreft hier arbeidstijd - die niet ten laste valt van de werkgever en waarvoor de betrokkene een uitkering kan ontvangen ten laste van de ziekte- en invaliditeitsverzekering, de arbeidsongevallen- of beroepsziekteverzekering."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-515e720f7f4f9fc6d97859a3","quote":"<Opgeheven bij W 2016-05-16/01, art. 20, 006; Inwerkingtreding : 02-06-2016>"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8c3f8bee1a54d24470a2503d","quote":"Wat betreft de \" arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. nr. 12bis of nr. 13bis \" (artikel 28)"},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"}],"actor":{"text":"Employers declaring absences for incapacity for work.","evidenceIds":["e1"]},"action":{"text":"Declare as unpaid absence for incapacity or prophylactic leave the absence without wage during the suspension of the contract for incapacity or prophylactic leave under art. 239, § 1 of the royal decree of 3 July 1996, other than the absences of arts. 24, 28, 29 and 52.","evidenceIds":["e1","e2"]},"conditions":[{"text":"According to the Report, guaranteed wage of the first week (art. 25) and the guaranteed monthly wage (art. 27) are borne solely by the employer; the absences of arts. 26, 28, 29 and 30 can be taken over wholly or partly by health, accident or occupational-disease insurance.","evidenceIds":["e3","e4","e6"]},{"text":"In its remarks on art. 28 (incapacity with a supplement or advance under CAO no. 12bis or 13bis), the Report states that it is not advisable to ask the employer for the legal cause of the incapacity (illness, work accident, occupational disease); the remark is not made about art. 30.","evidenceIds":["e8","e5"]}],"exceptions":[{"text":"Art. 24 (waiting day), excluded from art. 30 and explained in the Report, was repealed with effect from 2 June 2016.","evidenceIds":["e7"]}],"limitations":["Research package rq-aab06618621564e72f7a608365cdb8d6 (p-8c3f8bee1a54d24470a2503d, p-6ee9a9d11cedd3aa16bafe17, report on arts. 24 to 30). Research package rq-8d33ec191640bdf194a54664130a5145 (p-3f6401a0afbb1fb4270d4e06, art. 30). Art. 24 (p-515e720f7f4f9fc6d97859a3) lies outside the packages and is cited for its repeal.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","The Report passage on the waiting day (art. 24) describes a definition repealed by the Act of 16 May 2016; no proposition is made on it.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: absence records for illness should hold no diagnosis or cause; the payroll provider determines guaranteed-wage periods. Health data handling falls under the Privacy Act art. 9 and the GDPR.","LR5 improvement 2026-12-11: the Report's remark on not asking the employer for the cause is now attributed to its discussion of art. 28, not to art. 30.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 30. Art. 24, quoted only for its repeal, was repealed from 2 June 2016. The other quotes from this decree come from the Report to the King, which was published with it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb

- inputSha256: `feb355e011857a48469bf81e1b428710c9903dc5a896cc225dfbc540627b6596`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-f5e155fedd2591854bfb6a15 (context), royal-decree-2001-01-25/p-58fc689bfb0dffd26eb4cff0 (cited), royal-decree-2001-01-25/p-ab35b7a3a88512572e56100f (cited), royal-decree-2001-01-25/p-8e8fd66aa88ff6879675d7fd (cited), royal-decree-2001-01-25/p-f2800787ef348e3616fa1e11 (context), royal-decree-2001-01-25/p-886a9a79f5a082b9ffd4d555 (context), royal-decree-2001-01-25/p-b6d49fe1bf5f9c3b0768ee3d (cited), royal-decree-2001-01-25/p-2746455fe2d39b6670b710f1 (cited), royal-decree-2001-01-25/p-8fe690d4d0eedaf156ac250f (context), royal-decree-2001-01-25/p-e6cbc79bc1407d213b786a00 (cited), royal-decree-2001-01-25/p-e0d77b090b8c33697bdc9024 (context), royal-decree-2001-01-25/p-6db986d0f7574e56e01a3e18 (context), royal-decree-2001-01-25/p-7a1aa5793a1454365788ae30 (cited), royal-decree-2001-01-25/p-2b91e3267cedb4991fa4b4d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 31 to 33 and annex I part B: the coordination journal is compulsory on section III coordinator sites (on art. 26 § 3 sites the coordinator may limit it to written notices of breaches of prevention principles); it may be combined with the site diary and its entries must be on numbered pages or recorded by technical means that make deleting them impossible; it lists parties with their intervention times, planned worker numbers and duration, contractors' countersigned remarks, shortcomings and accidents","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-58fc689bfb0dffd26eb4cff0","quote":"Art. 31. <KB 2005-01-19/31, art. 25, 004; Inwerkingtreding : 27-01-2005> Het coördinatiedagboek is verplicht"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-58fc689bfb0dffd26eb4cff0","quote":"op alle tijdelijke of mobiele bouwplaatsen bedoeld in afdeling III waarvoor een coördinator-ontwerp of een"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-58fc689bfb0dffd26eb4cff0","quote":"coördinatiedagboek beperken tot het schriftelijk in kennis stellen van de betrokkenen van hun eventuele"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-ab35b7a3a88512572e56100f","quote":"afzonderlijk document of een geheel van afzonderlijke documenten zijn; het mag ook gecombineerd worden met"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ab35b7a3a88512572e56100f","quote":"het dagboek der werken of met andere documenten die een gelijkaardige functie hebben."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8fd66aa88ff6879675d7fd","quote":"worden vermeld op genummerde bladzijden of geregistreerd aan de hand van een geschikt technologisch middel"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8fd66aa88ff6879675d7fd","quote":"derwijze dat de verwijdering van de vermelde gegevens of bemerkingen onmogelijk is."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"1° de namen en adressen van de tussenkomende partijen, het ogenblik van hun tussenkomst op de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"bouwplaats en voor ieder van hen, het voorziene aantal op de bouwplaats tewerk te stellen werknemers evenals"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"4° de opmerkingen van de aannemers, aangevuld met het visum van de betrokken partijen;"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"6° de tekortkomingen van de tussenkomende partijen ten opzichte van de algemene preventiebeginselen, de"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"8° de ongevallen."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"de voorziene duur van de werken;"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"<KB 2023-04-07/02, art. 2, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-58fc689bfb0dffd26eb4cff0","quote":"<KB 2005-01-19/31, art. 25, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-ab35b7a3a88512572e56100f","quote":"<KB 2005-01-19/31, art. 26, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8fd66aa88ff6879675d7fd","quote":"<KB 2005-01-19/31, art. 27, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-7a1aa5793a1454365788ae30","quote":"Art. N1. Bijlage I. <KB 2005-01-19/31, art. 40, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"Coordinator (design or realisation) of a section III site, who keeps the journal; contractors whose remarks are entered.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps a coordination journal on every section III site for which a coordinator must be appointed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The journal may be one document or a set of documents and may be combined with the site diary (dagboek der werken) or similar documents.","evidenceIds":["e4","e5"]},{"text":"Data and remarks are entered on numbered pages or recorded by a suitable technological means so that removing them is impossible.","evidenceIds":["e6","e7"]},{"text":"Content (annex I part B) includes the parties' names and addresses, when they intervene, the planned number of workers and the planned duration for each, decisions and events, remarks to parties, contractors' remarks countersigned by the parties concerned, shortcomings of parties, coordination-structure reports and accidents.","evidenceIds":["e8","e9","e13","e10","e11","e12"]}],"exceptions":[{"text":"On section III sites that are also art. 26 § 3 sites, the coordinator may limit the journal to notifying the parties in writing of conduct, acts, choices or omissions contrary to the general prevention principles.","evidenceIds":["e3"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Assigned passage p-58fc689bfb0dffd26eb4cff0 (art. 31); context passages p-ab35b7a3a88512572e56100f (art. 32), p-8e8fd66aa88ff6879675d7fd (art. 33), p-b6d49fe1bf5f9c3b0768ee3d and p-2746455fe2d39b6670b710f1 (annex I part B).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Retention period of the journal is not set in these articles.","For Flie: the journal is the coordinator's instrument. If Flie's site diary is offered for combined use, entries must be append-only with corrections as new entries (no deletion), which matches Flie's one-timeline and audit rules; this is a design note, not a claim that Flie's diary qualifies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e18","e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: annex I, part B, and arts. 31, 32 and 33 have it since 27 January 2005. The change of annex I on 15 April 2023 (marker 1) covers only text in part A, section III, points 7° and 8°, which this record does not quote. An earlier wording may have applied before 27 January 2005."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae

- inputSha256: `14892ff277dc0003277213d7f71c1043023fd2b02619d71935914dbcd8ac5d5b`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: social-documents-royal-decree-5-1978/p-dd17952e04340ed04357a556 (context), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (cited), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (cited), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (context), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (cited), social-documents-royal-decree-5-1978/p-509c0bca5ea367f578f531a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae","kind":"exception","title":"Royal decree No. 5 of 23 October 1978 art. 6octies (from 11 July 2022): an employer established abroad that employs one or more drivers in Belgium in road-transport sector activities (Posting Act art. 2, 5°) is exempt from drawing up and keeping the chapter II social documents","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"Bijzondere reglementering voor werkgevers die in Belgi"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"Voor de toepassing van dit hoofdstuk wordt verstaan onder"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"daadwerkelijk substanti"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in Belgi"},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"van wie de onderneming in een ander land dan Belgi"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5"},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"n of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit."},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"<W 2020-06-12/05, art. 12, 020; Inwerkingtreding : 30-07-2020>"},{"id":"e12","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>"}],"actor":{"text":"An employer within chapter IIbis of the decree (special rules for employers posting workers in Belgium): under art. 6ter, 1°, an employer whose undertaking actually carries out substantial activities in a country other than Belgium and that employs in Belgium workers who temporarily work there and usually work abroad or were recruited abroad (art. 6ter, 2°), that employs one or more drivers within the meaning of the Act of 5 March 2002 in road-transport sector activities as defined in art. 2, 5° of that Act.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Is exempt from drawing up and keeping the social documents required by or under chapter II of the decree.","evidenceIds":["e7","e8"]},"timing":[{"text":"Art. 6octies was inserted by the Act of 19 June 2022, in force 11 July 2022 according to the Justel footnote.","evidenceIds":["e9"]}],"limitations":["Split in LR5 from lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b; passages p-4eba4fa6ee3364e37106d347 (art. 6octies), p-8e68d695bc29f708a419597f (art. 6ter) and p-2721b2268f7c34ea0c131f7d (chapter IIbis heading).","Unlike art. 6quater, art. 6octies states no period and no exception for the individual account. Arts. 6quater and 6septies do not apply to these employers; that exclusion is recorded in lk-7900d094-3693-4679-955c-7bebb1d6eaf1 and lk-c4b16ab1-699a-455c-933d-455f0c233db2. The documents such an employer must keep on board and supply under the Posting Act are recorded in lk-0e943c86-732a-4cd1-ace6-502746155bef and lk-1ddc0cd9-d696-4bd4-b3ba-6458fbbfa85b. The Act of 19 June 2022 is not archived; its date comes from the Justel footnote.","Construction employers can fall under art. 2, 5° of the Posting Act when they carry out road transport for third parties within the construction joint committee (see lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10). Flie relevance: Flie should not infer which social documents a foreign employer keeps.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","LR5 improvement 2026-12-16: split from the compound record lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states the art. 6octies exemption for employers established abroad that employ drivers in road-transport activities. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b","evidenceIds":["e8"],"note":"Atomic successor: art. 6octies of royal decree No. 5 (road-transport employers of drivers)."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e6"],"note":"The exemption applies to road-transport sector activities as defined in art. 2, 5° of the Posting Act 2002, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 6octies, the heading of chapter IIbis, Art. 6ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8dcff235-8ee2-4f57-932c-2ced0eb49188

- inputSha256: `13b65b1033849eaf1db0b7aafe477a75bbd2bea8659b4bab29fca24120324113`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (context), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (cited), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8dcff235-8ee2-4f57-932c-2ced0eb49188","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 7: every lifting appliance and accessory, including components, attachments, anchorings and supports, is well designed and strong enough for its use, correctly installed and used, well maintained, regularly examined, tested and checked under the rules in force, and operated by qualified, specially trained workers; it clearly shows its maximum load and is not used for other purposes than intended; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"7. a. Ieder hefwerktuig en elk hulpstuk, met inbegrip van de bestanddelen, bevestigingspunten, verankeringen"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"1° goed zijn ontworpen en geconstrueerd en stevig genoeg zijn voor het gebruik dat ervan wordt gemaakt;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"2° op de juiste wijze worden geïnstalleerd en gebruikt;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"3° in een goede staat van onderhoud zijn;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"4° overeenkomstig de vigerende wetsvoorschriften regelmatig worden nagekeken en aan tests en controles"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"5° worden bediend door gekwalificeerde werknemers die hiervoor speciaal zijn opgeleid."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"7. b. Op elk hefwerktuig en elk hulpstuk moet het maximumlaadvermogen duidelijk zichtbaar zijn aangegeven."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"7. c. De hefwerktuigen en de hulpstukken mogen niet voor andere doeleinden worden gebruikt dan die"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e9"]},"action":{"text":"Ensure every lifting appliance and accessory, including its components, attachments, anchorings and supports, is well designed and constructed and strong enough for its use, installed and used correctly, kept in good repair, regularly examined, tested and checked in accordance with the rules in force, and operated by qualified workers specially trained for it (7 a); clearly marked with its maximum load (7 b); and not used for other purposes than those for which it is intended (7 c).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e11"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-4224cb67-7f34-433c-818a-c6641a561c62, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 7 (lifting appliances) only; items 8 and 9, which the original recorded as conditions, are lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3 and lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11. Items 7 a 1° to 3° and 7 c were added. The original keeps its text and history.","The examination intervals and the 'rules in force' referred to in 7 a 4° are set elsewhere and were not read here.","Related, more detailed Codex rules exist in other records and were not compared item by item: lifting equipment (Codex arts. IV.4-1 to IV.4-4, lk-36891c3e-f9f7-4650-8d9c-f6363331326d; arts. IV.4-15 to IV.4-17, lk-9f8746e8-4789-4ec9-bbe0-9f4e1cc83da7) and checks of work equipment (lk-f6653f1d-29de-428d-b31f-56057c575e06). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","For Flie: an equipment inspection due date per machine and an operator-training record per worker could support planning; Flie can warn the office but must not block assignment or check-in on it.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4224cb67-7f34-433c-818a-c6641a561c62","evidenceIds":["e1","e5","e6","e7"],"note":"Atomic successor: annex III part B section II item 7 (lifting appliances)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of annex III, part B, section II, and art. 50. The passage index files the annex under 'Art. 72', which is only a mechanical label."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9437832d-169e-4b56-a5b8-4f279360bf9e

- inputSha256: `d141f9f8ce7407df29624a1225dc43e64d2c6049ee467cd008e0911b00f259f8`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-0b9ae8025705010d443c2273 (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (cited), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (context), unemployment-royal-decree-1991/p-dd58af1c800a99713784ece4 (context), unemployment-royal-decree-1991/p-d7eaf4da05e9ae92efb99919 (cited), unemployment-royal-decree-1991/p-82c473858e35f16dc6c103e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9437832d-169e-4b56-a5b8-4f279360bf9e","kind":"obligation","title":"Unemployment royal decree art. 137, § 2, 2°: on the worker's request the employer hands over a work certificate ('arbeidsbewijs') on the period of employment","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"De werkgever overhandigt op verzoek van de werknemer:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"een \"arbeidsbewijs\" betreffende de tewerkstellingsperiode;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7eaf4da05e9ae92efb99919","quote":"Inwerkingtreding : 1 juni 1992"}],"actor":{"text":"The employer, when its worker asks for it.","evidenceIds":["e1"]},"action":{"text":"Hands the worker a work certificate ('arbeidsbewijs') on the period of employment.","evidenceIds":["e1","e2"]},"limitations":["Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (unemployment-royal-decree-1991, legislation; text updated to 14 October 2026); the passages have no recorded versionId. The extraction renders the section sign, the degree sign and some accented letters as U+FFFD; quotes keep the extracted text exactly and stop before those characters where possible. The model and content of the documents are set by the RVA management committee (art. 138).","The decree sets no time limit for handing over the work certificate; the date when § 2, 2° received its present wording is not shown in the consolidation (no amendment note).","The other certificates on request in § 2 (the certificate for inactivity hours of a part-time worker, 1°; the unemployment certificate for uninterrupted successive part-time contracts, 2°bis, recorded in lk-180c570b-b6be-4a57-b0b5-1c8701624d8b; the strike and lock-out certificates, 3°; the youth and senior holiday certificates, 4° and 5°) are not covered here.","Guidance, not law: the RVA employer leaflet E14 on the form C4 (source rva-infosheet-e14-c4-unemployment-certificate, last update 21 October 2025, passage p-31201817171b7fd1f1840a10) says the employer must issue a form C4 as 'arbeidsbewijs' to a worker who asks for it, whatever the reason and even while the contract still runs.","LR5 improvement 2026-12-16: split from the compound record lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c, which two blind Opus initial reviews (run-lr5-opus-w15-62e8-a and -b, package lp-62e8bd39e27ef2efab1887b6) found bundled separate employer duties of art. 137 with different triggers and timing; quotations re-checked against the archived text, and RVA guidance is kept out of the claims. The monthly temporary-unemployment certificate (§ 1, 2°, b)) is recorded in lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4 and lk-fc475247-8bca-4fc1-9851-6c55a7740ae9, and the second copy for a benefit application (§ 1, 2°, c)) in lk-7185aca2-ee13-4646-99b3-a0a22dd653ab; they are not restated here. This record: the work certificate on request.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c","evidenceIds":["e1","e2"],"note":"Atomic successor: the work certificate on request (art. 137, § 2, 2°), the original's evidence e7 and e8."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1992-06-01","evidenceIds":["e3"],"note":"Entry into force of the decree according to Justel. The archived copy shows no amendment note for the opening words of Art. 137, § 2 or for its point 2°, the parts quoted in this record; it gives no separate date for them."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9cadcb26-d791-40e3-82c3-62f6096c0b68

- inputSha256: `bb896a94b322fc97a128be6eef495438b7385c4fefcbb93c562584d43511e703`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-d4815a8e7abd01dc64bde7ef (context), work-rules-act-1965/p-31e57246bfbaa2fb6c9b5461 (cited), work-rules-act-1965/p-b9ff50085f0fa30dab25dcf8 (context), work-rules-act-1965/p-6a7a4f978232dbe7be3e3bc8 (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (cited), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (context), social-documents-royal-decree-5-1978/p-b539033fb1c01142218d726c (cited), social-documents-royal-decree-5-1978/p-aa45be5e7bc2b99f351ce4cf (cited), social-documents-royal-decree-5-1978/p-638e420579de95affb304683 (context), social-documents-royal-decree-1980/p-eec69824dbb5009ec0310eab (context), social-documents-royal-decree-1980/p-6ca1a3c2c354e1c67e6105f7 (cited), social-documents-royal-decree-1980/p-57894018f1b8f2749a9ebef5 (cited), social-documents-royal-decree-1980/p-b10bd71e4c05ee71492e0706 (cited), social-documents-royal-decree-1980/p-38c54ecee3019747ef76cacb (context), social-documents-royal-decree-5-1978/p-3279ad10bc169c6ffa105c02 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context), social-documents-royal-decree-5-1978/p-ec874f21bc42eb6baa4901f7 (context), social-documents-royal-decree-5-1978/p-e13a2ba62fd61918ac4d298c (cited), social-documents-royal-decree-5-1978/p-069be02c28ce966915df1223 (context), social-documents-royal-decree-1980/p-c6bd5646771da688815732d0 (context), social-documents-royal-decree-1980/p-8bd00c99e7c3224928aa26aa (cited), social-documents-royal-decree-1980/p-c0bdcd2d89b2875967968ffe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cadcb26-d791-40e3-82c3-62f6096c0b68","kind":"reference","title":"Work Rules Act art. 20: employers must comply with the decrees implementing the Act of 26 January 1951 on simplifying social documents (a spent reference: the Act was repealed from 1 January 1981 and its 1952 implementing decree by the royal decree of 8 August 1980)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-31e57246bfbaa2fb6c9b5461","quote":"moeten zich gedragen naar de bepalingen van de besluiten genomen ter uitvoering van de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-31e57246bfbaa2fb6c9b5461","quote":"De werkgevers, met uitzondering van de in artikel 1, tweede lid, 2"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-31e57246bfbaa2fb6c9b5461","quote":"De Koning kan het geheel of een deel van de bepalingen van de voormelde wet van 26 januari 1951 en van de uitvoeringsbesluiten ervan toepasselijk verklaren op de bij artikel 1, tweede lid,"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"met werkgevers: de personen die onder 1"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-aa45be5e7bc2b99f351ce4cf","quote":"de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953;"},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-aa45be5e7bc2b99f351ce4cf","quote":"worden opgeheven:"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-6ca1a3c2c354e1c67e6105f7","quote":"worden bewaard overeenkomstig de bepalingen van dit besluit."},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-b10bd71e4c05ee71492e0706","quote":"Het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, treedt in werking op 1 januari 1981"},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b539033fb1c01142218d726c","quote":"Hoofdstuk VI_ Slotbepalingen."},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-57894018f1b8f2749a9ebef5","quote":"het koninklijk besluit van 12 november 1952 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving opgelegd is, gewijzigd bij het koninklijk besluit van 14 oktober 1953;"},{"id":"e12","sourceId":"social-documents-royal-decree-1980","passageId":"p-57894018f1b8f2749a9ebef5","quote":"Opgeheven worden:"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-e13a2ba62fd61918ac4d298c","quote":"Inwerkingtreding : 1 januari 1981"},{"id":"e16","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"}],"actor":{"text":"Employers covered by the Work Rules Act.","evidenceIds":["e2"]},"action":{"text":"Comply with the decrees issued under the Act of 26 January 1951 on simplifying documents whose keeping is required by social legislation.","evidenceIds":["e1"]},"conditions":[{"text":"The Act of 26 January 1951 to which art. 20 refers was repealed by art. 28, 1° of royal decree no. 5 of 23 October 1978 on keeping social documents, subject to transitional provisions; the consolidated art. 20 was not updated. Social documents prescribed under the 1951 Act are to be retained (bewaard) in accordance with the royal decree of 8 August 1980 (its art. 26).","evidenceIds":["e7","e6","e8"]},{"text":"The royal decree of 12 November 1952 on simplifying social documents (as amended on 14 October 1953) was repealed by art. 27, 1°, of the royal decree of 8 August 1980; whether it was the only decree implementing the 1951 Act was not checked.","evidenceIds":["e12","e11"]}],"exceptions":[{"text":"Persons treated as employers only because they employ people who work under another's authority otherwise than under an employment contract (art. 1, second paragraph, 2°) are excluded, unless the King declares the 1951 Act and its decrees applicable to them.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"Royal decree no. 5, including its art. 28 in chapter VI (final provisions), entered into force on 1 January 1981 under art. 28 of the royal decree of 8 August 1980 (except art. 4 § 2 and chapter V sections 1 and 3 and art. 17, with other dates); the 1951 Act is therefore read as repealed from 1 January 1981, subject to any transitional provisions of the King, which were not checked.","evidenceIds":["e9","e10","e7"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-31e57246bfbaa2fb6c9b5461). Art. 1 (p-d1bcc3a4e4236332f1665a9b, outside the package) is cited to identify the excluded persons.","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026 follow-up: this article only refers onward, and to a repealed Act: royal decree no. 5 of 23 October 1978 (social-documents-royal-decree-5-1978), art. 28, 1°, repealed the Act of 26 January 1951, and the royal decree of 8 August 1980 (social-documents-royal-decree-1980) governs the social documents. Whether art. 20 must now be read as a reference to royal decree no. 5 and its decrees is not stated in a saved text; no text makes that substitution expressly. The 1951 Act is archived only as a scanned Gazette excerpt without extractable text (social-documents-simplification-act-1951-01-26-gazette-excerpt), was not read and is not needed for current duties. Whether a royal decree under the second paragraph exists was not checked.","For Flie: the social documents decrees, not this article, determine which personnel and working-time records must be kept.","LR5 improvement 2026-12-11: added the 1 January 1981 entry into force of royal decree no. 5 (royal decree of 8 August 1980, art. 28; art. 28 of royal decree no. 5 sits after the heading of chapter VI) and the repeal of the royal decree of 12 November 1952 by art. 27, 1°, of the 1980 decree, and qualified the title as a spent reference. The archived Justel texts of royal decree no. 5 and of the 1980 decree were not re-checked for amendments after their consolidation dates.","LR5 improvement 2026-12-11: corrected the statement that the 1951 Act is not archived; a scanned Gazette excerpt is archived but has no extractable passages and was not read.","LR5 improvement 2026-12-11: 'worden bewaard' in art. 26 of the royal decree of 8 August 1980 is now rendered as retained, not kept, so it is not read as a duty to keep the old documents up to date.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1981-01-01","evidenceIds":["e13","e14","e15","e16"],"note":"Start of the newest content of this record: royal decree no. 5 of 23 October 1978 and the royal decree of 8 August 1980, which repealed the 1951 Act and its 1952 decree. The archived copy shows no amendment of Art. 20 or of the quoted words of Art. 1 of the Work Rules Act, in force since 1 June 1965. The footnote of 1 January 2021 concerns an exclusion for association work in Art. 1 that this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-83e3c7eb5cc3c4b521dabe11 (context by lk-053adeb0-2f6c-441a-a732-d8dfcce23302)

```text
Art. VI.4-12.[1 � 1. De erkenning is beperkt tot de soorten technieken voor sloop- of verwijderingswerkzaamheden die in het erkenningsbesluit zijn vermeld.
� 2. Met uitzondering van de werkgevers bedoeld in artikel VI.4-2, tweede lid, worden de ondernemingen die erkend zijn voor het uitvoeren van sloop- en verwijderingswerkzaamheden overeenkomstig dit hoofdstuk, opgenomen in de lijst van erkende ondernemingen op de website van de FOD Werkgelegenheid, met vermelding van de soorten technieken waarvoor de erkenning geldt.]1
----------
(1)<KB 2025-12-19/29, art. 50, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-faa609bd6e87ac040d9373a1 (cited by lk-053adeb0-2f6c-441a-a732-d8dfcce23302)

```text
Art. VI.4-13.� 1. De eerste erkenning die wordt verleend op basis van een aanvraag tot erkenning met toepassing van de bepalingen van [1 dit hoofdstuk]1, geldt voor twee jaar.
Gedurende deze periode is de erkende onderneming verplicht :
1� ten minste ��n melding te doen, bedoeld in de artikelen VI.3-27 en VI.3-28 betreffende de uitoefening van de activiteit in het domein waarop de erkenning betrekking heeft;
2� ten minste twee onderzoeken te ondergaan uitgevoerd door de algemene directie TWW; deze onderzoeken betreffen de uitoefening van de activiteit in het domein waarop de erkenning betrekking heeft;
3� twee onderzoeken te ondergaan uitgevoerd door de geaccrediteerde certificatie-instelling.
� 2. Elke aanvraag tot hernieuwing van de erkenning wordt ten laatste [1 zes]1 maanden voor het verstrijken van de lopende erkenningsduur ingediend, zo niet vervalt de erkenning op de datum van verstrijking.
Bij de aanvraag tot hernieuwing van de erkenning moeten de stukken bedoeld in [1 artikel VI.4-5, � 1]1 niet meer gevoegd worden voor zover er zich betreffende deze stukken geen wijzigingen hebben voorgedaan.
De hernieuwing van de erkenning wordt verleend voor een duur van maximum vijf jaar, voor zover deze periode volledig gedekt is door een certificaat of certificaten bedoeld in artikel VI.4-4, 2�, tweede lid.
� 3. [1 Indien de aanvraag tot hernieuwing van de erkenning binnen de termijn vermeld in paragraaf 2 werd ingediend, mag de onderneming haar werkzaamheden na het verstrijken van de erkenning blijven uitvoeren totdat de beslissing over de hernieuwing van de erkenning is genomen, tenzij de algemene directie TWW heeft meegedeeld dat dit verboden is.]1
[1 � 4. Indien de onderneming, na niet-hernieuwing van de vorige erkenning, een nieuwe erkenningsaanvraag indient, dient zij aan te tonen dat zij de nodige maatregelen heeft getroffen om ervoor te zorgen dat de redenen die aanleiding hebben gegeven tot de niet-hernieuwing van de vorige erkenning zonder voorwerp zijn geworden.]1
----------
(1)<KB 2025-12-19/29, art. 51, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. [1 - Wijzigingen tijdens een lopende erkenning]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-335635e5d58af47e72689924 (context by lk-053adeb0-2f6c-441a-a732-d8dfcce23302)

```text
Art. VI.4-14. De erkende onderneming of werkgever deelt aan de algemene directie HUA, op eigen initiatief en onverwijld, elke beduidende wijziging mee van de gegevens bedoeld in artikel VI.4-4, die zich voordoet tijdens de duur van de erkenning.
Afdeling 5. [1 - Toezicht en sancties]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### rsz-royal-decree-1969 p-a93b8289a9fdd8bd129daeba (context by lk-09cb3e22-78db-480e-9f33-f036186dc344)

```text
Art. 54bis.<Inséré par KB 2000-07-18/40, art. 2; Inwerkingtreding : 01-10-2000> [1 De werkgever die voor een kwartaal voorschotten in de zin van artikel 34, tweede lid, verschuldigd is en die zijn verplichtingen ter zake niet nakomt, is de Rijksdienst voor Sociale Zekerheid een vaste vergoeding verschuldigd naar verhouding van de "schijf" van aangegeven bijdragen voor het betrokken kwartaal.]1 Deze sanctie wordt als volgt toegepast :
[ Bedrag van de aangegeven bijdragen Sancties
0 tot 18 592,03 EUR 123,95 EUR
18 592,04 tot 24 789,37 EUR 185,92 EUR
24 789,38 tot 37 184,04 EUR 247,89 EUR
37 184,05 tot 49 578,72 EUR 371,84 EUR
49 578,73 tot 61 973,40 EUR 495,79 EUR
61 973,41 tot 74 368,07 EUR 619,73 EUR
74 368,08 ot 99 157,42 EUR 743,68 EUR
99 157,43 tot 123 946,78 EUR 991,57 EUR
123 946,79 tot 198 314,84 EUR 1 239,47 EUR
198 314,85 tot 247 893,54 EUR 1 983,15 EUR
247 893,55 tot 495 787,06 EUR 2 478,94 EUR
495 787,07 tot 743 680,59 EUR 4 957,87 EUR
743 680,60 tot 991 574,11 EUR 7 436,81
991 574,12 tot 1 239 467,62 EUR 9 915,74 EUR
+ de 1 239 467,62 EUR 12 394,68 EUR]
<KB 2001-12-11/44, art. 1, 100; Inwerkingtreding : 01-01-2002>
----------
(1)<KB 2010-01-22/02, art. 3, 145; Inwerkingtreding : 01-01-2010>
```

### rsz-royal-decree-1969 p-06b84144933b9151e3ec49ff (cited by lk-09cb3e22-78db-480e-9f33-f036186dc344)

```text
Art. 54ter.<Ingevoegd bij KB 2006-06-22/50, art. 1; Inwerkingtreding : 01-01-2006> § 1. Onverminderd de burgerlijke sancties bedoeld in de artikelen 54 en 54bis, is de werkgever [1 of de curator]1 bij gebrek aan aangifte of in geval van onvolledige of onjuiste aangifte een forfaitaire vergoeding van 50 euro verschuldigd voor de ambtshalve opmaak door de ambtenaren bedoeld in artikel 31 van de wet of de ambtshalve rechtzetting van de kwartaalaangifte door de ambtenaren bedoeld in artikel 31 van de wet of door de binnendiensten van de Rijksdienst. Deze forfaitaire vergoeding wordt vermeerderd met een vergoeding van 4 euro per ontbrekende tewerkstellingslijn of per tewerkstellingslijn waarvoor het in aanmerking te nemen loon is gewijzigd.
Voor de toepassing van dit artikel en van artikel 55 wordt verstaan onder :
1° onvolledige aangifte : een aangifte waarvoor, zes maanden na het einde van het betrokken kwartaal, één of meerdere tewerkstellingslijnen ontbreken en waarvoor het aantal natuurlijke personen waarvoor deze tewerkstellingslijnen ontbreken ten minste 5 % vertegenwoordigt van het totaal aantal natuurlijke personen vermeld in de aangifte;
2° onjuiste aangifte : een aangifte waarvoor zes maanden na het einde van het betrokken kwartaal elementen ontbreken van het loon dat in aanmerking dient te worden genomen voor de berekening van de socialezekerheidsbijdragen, waarbij deze ontbrekende elementen van het in aanmerking te nemen loon minstens 5 % vertegenwoordigen van de totale loonmassa vermeld in de aangifte;
3° " ambtshalve " : elke opmaak of rechtzetting die niet worden uitgevoerd door, op het initiatief van of op vraag van de werkgever of zijn lasthebber [1 , of, in geval van faillissement, op het initiatief van of op vraag van de curator.]1.
§ 2. Wanneer de kwartaalaangifte en de vereiste bijlagen niet binnen de termijn bedoeld in het artikel 33 of in artikel 35bis worden ingediend bij de Rijksdienst voor sociale zekerheid, is de werkgever [1 of de curator]1 een forfaitaire vergoeding van 495,79 euro verschuldigd, vermeerderd met 247,89 euro per schijf van 24.789,35 euro aan bijdragen boven 49.578,70 euro.
[2 ...]2
Dezelfde bedragen zijn van toepassing als de Rijksdienst voor sociale zekerheid vaststelt dat de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 gewoonlijk een onvolledige of onjuiste aangifte overmaakt. Hij zal de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 per aangetekende brief verwittigen en zal vervolgens de forfaitaire vergoeding toepassen voor het of de volgende kwartalen als de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 in dezelfde fout vervalt.
----------
(1)<KB 2010-02-21/19, art. 1, 147; Inwerkingtreding : 01-04-2010>
(2)<KB 2018-03-18/08, art. 7, 199; Inwerkingtreding : 01-01-2016>
```

### rsz-royal-decree-1969 p-f18c1c947fd3f764a3caf647 (context by lk-09cb3e22-78db-480e-9f33-f036186dc344; excerpt; retrieve the complete passage with source.passages)

```text
Art. 55.§ 1. (De Rijksdienst voor maatschappelijke zekerheid mag, onder de voorwaarden bepaald door zijn beheerscomité, en goedgekeurd door de Minister van Sociale Voorzorg, afzien van de toepassing van de bijdrageopslagen en de verwijlintresten, bedoeld bij artikel 54, eerste lid, wanneer de bijdragen betaald werden vóór het einde van [5 de tweede maand die volgt op het kwartaal waarop ze betrekking hebben]5.
Onder dezelfde voorwaarden kan hij afzien van de toepassing van de vergoeding, bedoeld (bij artikel 54ter, § 2), wanneer de kwartaalaangifte en haar bijlagen ingediend werden vóór het einde van [5 de tweede maand die volgt op het kwartaal waarop ze betrekking hebben]5. (Onder dezelfde voorwaarden kan hij afzien van de vaste vergoeding, bedoeld in artikel 54bis.) <KB 2000-07-18/40, art. 3, 1°, 092; Inwerkingtreding : 01-10-2000> <KB 2006-06-22/50, art. 2, 1°, 129; Inwerkingtreding : 01-01-2006>
(Hij mag afzien van de betaling van de burgerlijke sancties bedoeld bij de voorgaande leden en bij artikel 54, vijfde lid, wanneer de werkgever [2 of de curator]2 aantoont dat hij wegens behoorlijk bewezen overmacht, onmogelijk zijn verplichtingen heeft kunnen nakomen binnen de vastgestelde termijn.)) <KB 23-01-1974, art. 1> <KB 1999-07-01/47, art. 3, 086; Inwerkingtreding : 01-01-2000>
§ 2. Wanneer de werkgever [2 of de curator]2 het bewijs levert dat de niet-betaling van de bijdragen binnen de reglementaire termijnen aan uitzonderlijke omstandigheden is toe te schrijven, kan de Rijksdienst voor maatschappelijke zekerheid het bedrag van de bijdrageopslagen (en/of de vaste vergoeding bedoeld in artikel 54bis) met ten hoogste 50 pct. en het bedrag van de nog verschuldigde verwijlintresten met ten hoogste 25 pct. verminderen. Dit kan hij nochtans enkel nadat de werkgever [2 of de curator]21 alle vervallen sociale zekerheidsbijdragen heeft betaald [1 behalve wanneer de vrij te stellen periode bijdragen betreft die vervallen in de drie eerste kwartalen 2009 en die het voorwerp uitmaken van betalingstermijnen toegestaan bij toepassing van artikel 43octies en volgende van dit besluit.]1 <KB 2000-07-18/40, art. 3, 2°, 092; Inwerkingtreding : 01-10-2000>
(Insgelijks, indien de werkgever [2 of de curator]2 het bewijs levert van uitzonderlijke omstandigheden, dat het laattijdig indienen van de aangifte of het indienen van een onvolledige of onjuiste aangifte rechtvaardigt, kan de Rijksdienst voor sociale zekerheid het bedrag van de forfaitaire vergoedingen bedoeld in artikel 54ter met ten hoogste 50 p.c. verminderen. De uitoefening van deze mogelijkheid is weliswaar onderworpen aan het indienen en voorafgaande betaling door de werkgever [2 of de curator]2 van alle vervallen sociale zekerheidsbijdragen.) <KB 2006-06-22/50, art. 2, 2°, 129; Inwerkingtreding : 01-01-2006>
[3 Insgelijks, indien de werkgever of de curator het bewijs levert van uitzonderlijke omstandigheden die het niet indienen van de aangifte of het indienen van een onvolledige of onjuiste aangifte voor één of meerdere voertuigen onderworpen aan de solidariteitsbijdrage rechtvaardigen, kan de Rijksdienst voor Sociale Zekerheid het bedrag van de forfaitaire vergoeding bedoeld in artikel 38, § 3quater, 10°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers met ten hoogste 50 p.c. verminderen. De Rijksdienst voor Sociale Zekerheid kan van deze mogelijkheid slechts gebruik maken indien de werkgever of de curator vooraf alle vervallen socialezekerheidsbijdragen heeft betaald en een aangifte daartoe heeft ingediend.]3
§ 3. [1 De vermindering met 50 pct. van het bedrag van de bijdrageopslagen en/of de vaste vergoeding bedoeld in artikel 54bis en van het bedrag van de nog verschuldigde verwijlinteresten met 25 pct., voor zover deze betrekking hebben op de bijdragen vervallen tijdens de drie eerste kwartalen 2009, kunnen door de Rijksdienst voor Sociale Zekerheid op respectievelijk 100 pct. en 50 pct. worden gebracht:]1
1° wanneer de werkgever [2 of de curator]2, ter verantwoording, het bewijs levert dat op het ogenblik dat de schuld eisbaar werd, hij een vaste en eisbare schuldvordering bezat ten opzichte van het Rijk, een provincie of provinciale openbare instelling, een gemeente, een vereniging van gemeenten, een gemeentelijke of intercommunale openbare instelling of een instelling van openbaar nut beoogd bij artikel 1 van de wet van 16 maart 1954 betreffende de controle op sommige instellingen van openbaar nut of een maatschappij beoogd bij artikel 24 van dezelfde wet, ingevoegd bij het koninklijk besluit nr. 88 van 11 november 1967;
2° wanneer zijn beheerscomité bij een met eenparigheid van stemmen getroffen gemotiveerde beslissing, aanvaardt dat zulke vermindering, wegens dwingende billijkheidsredenen (of wegens dringende redenen van nationaal of gewestelijk economisch belang) bij wijze van uitzondering, verantwoord is. <KB 5-11-1971, art. 1>
[1 Wanneer de Rijksdienst het bedrag van de verschuldigde verwijlintresten vermindert, wordt rekening gehouden met de Euribor-rentevoet 1 jaar opdat, na toepassing van de vrijstelling, de nog verschuldigde verwijlintresten altijd hoger zouden liggen dan de rentevoet.]1
[5 § 3/1. De vermindering met 50 pct. van het bedrag van de bijdrageopslagen en van de vaste vergoeding bedoeld in artikel 54bis kan door de Rijksdienst voor Sociale Zekerheid op 100 pct. worden gebracht wanneer de werkgever, die zijn bijdragen niet gewoonlijk buiten de termijnen vastgesteld bij de artikelen 34, 35bis, § 1, eerste lid, en 41, § 1, lid 3 van genoemd koninklijk besluit van 28 november 1969 betaald heeft en die door het niet-betalen binnen de vastgestelde termijn van de voor bedoeld kwartaal aangegeven bijdragen de regelmatige financiering van de sociale zekerheidsregeling niet schaadt, voor een gegeven kwartaal (K), de bijdragen die betrekking hebben op dit kwartaal (K) heeft betaald voor het einde van de derde maand die volgt op het kwartaal en die de bijdragen voor het vol
[... 1481 more characters]
```

### wellbeing-at-work-code-2017 p-6ac4f286a8ff537d8479658c (context by lk-13632503-244f-46d4-846c-91f7e6b62084)

```text
Art. V.7-2. Voor de toepassing van deze titel wordt verstaan onder:
1� blootstelling: de mate waarin elektromagnetische velden op het menselijk lichaam inwerken;
2� meting: de meting op zich, de analyse en de berekening van het resultaat.
```

### wellbeing-at-work-code-2017 p-2b9e774e43d89ba667ad7072 (cited by lk-13632503-244f-46d4-846c-91f7e6b62084)

```text
Art. V.7-3.Voor de toepassing van deze titel worden volgende natuurkundige begrippen als volgt bepaald :
1� elektromagnetische velden: statische elektrische, statische magnetische en tijdsafhankelijke elektrische, magnetische en elektromagnetische velden met frequenties tot 300 GHz;
2� directe biofysische effecten: effecten op het menselijk lichaam rechtstreeks veroorzaakt door de aanwezigheid ervan in een elektromagnetisch veld, met inbegrip van:
a) thermische effecten, zoals opwarming van weefsel door absorptie van energie van elektromagnetische velden in het weefsel;
b) niet-thermische effecten, zoals stimulering van spieren, zenuwen of zintuigen. Deze effecten kunnen een schadelijke uitwerking hebben op de mentale en fysieke gezondheid van blootgestelde werknemers. De stimulering van zintuigen kan bovendien leiden tot voorbijgaande symptomen zoals duizeligheid of fosfenen. Deze effecten kunnen tijdelijke hinder veroorzaken of de cognitie of andere hersen- of spierfuncties be�nvloeden en daardoor het vermogen van een werknemer om veilig te werken be�nvloeden waardoor veiligheidsrisico's ontstaan of kunnen ontstaan; en
c) elektrische stromen in extremiteiten;
3� indirecte effecten: effecten veroorzaakt door de aanwezigheid van een object in een elektromagnetisch veld, die een gevaar voor [1 het welzijn]1 kunnen opleveren, zoals :
a) interferentie met medische elektronische apparatuur en hulpmiddelen, inclusief pacemakers en andere implantaten of op het lichaam gedragen medische hulpmiddelen;
b) het risico op rondvliegende ferromagnetische voorwerpen in statische magnetische velden;
c) het in werking stellen van elektrische ontstekingen (detonators);
d) brand en explosies als gevolg van de ontbranding van brandbare materialen door vonken als gevolg van ge�nduceerde velden, contactstromen of vonkontladingen; en
e) contactstromen;
4� grenswaarden voor blootstelling (GWB): waarden die zijn vastgesteld op grond van biofysische en biologische bevindingen, met name op grond van breed wetenschappelijk erkende directe kortetermijn- en acute effecten, te weten thermische effecten en elektrische stimulering van weefsel;
5� GWB voor effecten op de gezondheid: GWB bij overschrijding waarvan werknemers zouden kunnen blootstaan aan effecten die schadelijk zijn voor de gezondheid, zoals opwarming of stimulering van de zenuwen en het spierweefsel;
6� GWB voor effecten op de zintuigen: GWB bij overschrijding waarvan werknemers zouden kunnen blootstaan aan voorbijgaande verstoringen van de zintuiglijke waarneming en geringe wijzigingen in de hersenfuncties;
7� actieniveaus (AN): operationele niveaus die zijn vastgesteld om eenvoudiger te kunnen aantonen dat de relevante GWB in acht zijn genomen, of, in voorkomend geval, om de in deze titel gespecificeerde geschikte beschermings- of preventiemaatregelen te nemen.
De in bijlage V.7-2 gehanteerde AN-terminologie moet als volgt worden uitgelegd :
a) voor elektrische velden hebben "laag AN" en "hoog AN" betrekking op de niveaus behorende bij de specifieke beschermings- of preventiemaatregelen welke in deze titel zijn gespecificeerd; en
b) voor magnetische velden heeft "laag AN" betrekking op de niveaus van de GWB voor effecten op de zintuigen en "hoog AN" op de GWB voor effecten op de gezondheid.
----------
```

### wellbeing-at-work-code-2017 p-1f85f68f60d2f08fb32ee66f (cited by lk-13632503-244f-46d4-846c-91f7e6b62084)

```text
(1)<KB 2024-05-12/20, art. 105, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. - Grenswaarden voor blootstelling en actieniveaus
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-13632503-244f-46d4-846c-91f7e6b62084, lk-5acec25c-a2d7-477d-8250-22e5d80bdad7, lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-13632503-244f-46d4-846c-91f7e6b62084, lk-5acec25c-a2d7-477d-8250-22e5d80bdad7, lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-13632503-244f-46d4-846c-91f7e6b62084, lk-5acec25c-a2d7-477d-8250-22e5d80bdad7, lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-48b9f0c4ab1b6af0a4c7288b (context by lk-13632503-244f-46d4-846c-91f7e6b62084)

```text
Art. V.7-4. De in deze titel vastgestelde GWB hebben enkel betrekking op de wetenschappelijk zorgvuldig vastgestelde verbanden tussen directe biofysische effecten op de korte termijn en blootstelling aan elektromagnetische velden.
```

### social-penal-code-2010 p-979223ca757177a52820d1d2 (context by lk-39fb0d38-5c12-4477-b459-56f132054553)

```text
Art. 174.
<Opgeheven bij W 2024-05-15/19, art. 90, 068; Inwerkingtreding : 01-07-2024>
Afdeling 6. [1 - Meerdere banen.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 38, 056; Inwerkingtreding : 10-11-2022>
```

### social-penal-code-2010 p-257b04d0de4d21d197c9162a (cited by lk-39fb0d38-5c12-4477-b459-56f132054553)

```text
Art. 174/1. [1 Meerdere banen
Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees
Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de
Europese Unie, aan zijn werknemer verbiedt om, behoudens de wettelijk voorziene gevallen, buiten zijn
werkrooster te werken voor één of meerdere andere werkgevers of hem om die reden onderwerpt aan een
nadelige behandeling.
Pagina 92 van 130 Copyright Belgisch S taatsblad 10-09-2026
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 39, 056; Inwerkingtreding : 10-11-2022>
Afdeling 7. [1 - Een andere vorm van werk.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 41, 056; Inwerkingtreding : 10-11-2022>
```

### social-penal-code-2010 p-814574f54593a52254b3c360 (context by lk-39fb0d38-5c12-4477-b459-56f132054553)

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

### royal-decree-2001-01-25 p-6f8baedc5746b885f4e8dd8d (cited by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
6. c. De steigers moeten door een bevoegd persoon worden geïnspecteerd :
1° voor hun ingebruikname;
2° daarna, op gezette tijden;
3° na iedere wijziging, periode van niet-gebruiken, blootstelling aan weer en wind of aardschokken, of andere
omstandigheden waardoor de stevigheid of stabiliteit ervan mogelijk is aangetast.
6. d. De ladders moeten stevig genoeg zijn en op de juiste wijze worden onderhouden.
Zij moeten op de juiste wijze worden gebruikt op de plaatsen waarvoor zij bestemd zijn.
6. e. De verrijdbare steigers moeten worden beveiligd tegen ongewilde verplaatsingen.
7. Hefwerktuigen.
7. a. Ieder hefwerktuig en elk hulpstuk, met inbegrip van de bestanddelen, bevestigingspunten, verankeringen
en steunen moeten :
1° goed zijn ontworpen en geconstrueerd en stevig genoeg zijn voor het gebruik dat ervan wordt gemaakt;
2° op de juiste wijze worden geïnstalleerd en gebruikt;
3° in een goede staat van onderhoud zijn;
4° overeenkomstig de vigerende wetsvoorschriften regelmatig worden nagekeken en aan tests en controles
worden onderworpen;
5° worden bediend door gekwalificeerde werknemers die hiervoor speciaal zijn opgeleid.
7. b. Op elk hefwerktuig en elk hulpstuk moet het maximumlaadvermogen duidelijk zichtbaar zijn aangegeven.
7. c. De hefwerktuigen en de hulpstukken mogen niet voor andere doeleinden worden gebruikt dan die
waarvoor zij bestemd zijn.
```

### royal-decree-2001-01-25 p-a11fc943d23557ba34bcecac (cited by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
8. Voertuigen en grondverzet- en materiaalverladingsmachines.
8. a. Alle voertuigen en grondverzet- en materiaalverladingsmachines moeten :
1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen
van de ergonomie;
2° in een goede staat van onderhoud zijn;
3° op de juiste wijze worden gebruikt.
8. b. De bestuurders en bedieners van voertuigen en machines voor grondverzetwerkzaamheden en
materiaalverlading moeten hiervoor speciaal zijn opgeleid.
8. c. Er moeten voorzorgsmaatregelen worden getroffen om te voorkomen dat voertuigen of machines voor
grondverzetwerkzaamheden en materiaalverlading in uitgravingen of in het water terechtkomen.
8. d. Evenwel moeten grondverzet- en materiaalverladingsmachines voorzien zijn van een constructie die moet
voorkomen dat de bestuurder, ingeval de machine omslaat, wordt verpletterd en die bescherming biedt tegen
vallende voorwerpen.
9. Installaties, machines en uitrustingen.
9. a. Installaties, machines en uitrustingen, met inbegrip van al dan niet gemotoriseerde handwerktuigen,
moeten :
1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen
van de ergonomie;
2° in een goede staat van onderhoud zijn;
3° uitsluitend worden gebruikt voor werkzaamheden waarvoor zij zijn ontworpen;
```

### royal-decree-2001-01-25 p-458f8b9a502300f9070207db (context by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3)

```text
4° worden bediend door werknemers die hiervoor speciaal zijn opgeleid.
9. b. Installaties en toestellen onder druk moeten, overeenkomstig de vigerende wetsvoorschriften, regelmatig
worden nagekeken en aan tests en controles worden onderworpen.
10. Uitgravingen, bouwputten, ondergrondse werkzaamheden, tunnels, grondverzetwerkzaamheden.
10. a. Bij een uitgraving, bouwput, ondergronds werk of tunnel moeten passende voorzorgsmaatregelen
worden genomen :
1° door middel van passende stut- of taludwerkzaamheden;
Pagina 33 van 37 Copyright Belgisch S taatsblad 18-04-2023
2° om gevaren in verband met het vallen van personen, materiaal of voorwerpen dan wel overstromingsgevaar
te voorkomen;
3° om te zorgen voor voldoende ventilatie op alle werkplekken zodat er een gezonde werkomgeving ontstaat
die niet gevaarlijk of schadelijk is voor de luchtwegen;
4° om de werknemers de gelegenheid te bieden om zich in geval van brand, overstroming of instorting in
veiligheid te brengen.
10. b. Vóór het begin van de grondverzetwerkzaamheden moeten maatregelen worden getroffen om gevaren
in verband met ondergrondse kabels en andere distributiesystemen op te sporen en tot een minimum te
beperken.
10. c. Er moeten veilige wegen naar en vanuit de uitgraving worden aangelegd.
10. d. De uitgegraven aarde, het materiaal en de voertuigen die in gebruik zijn moeten op veilige afstand van de
uitgravingen worden gehouden; in voorkomend geval moet passend hekwerk worden geplaatst.
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-36f0b898f680ba95dd56852c (context by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
6. c. Transparante of lichtdoorlatende wanden en met name volledig glazen wanden in de ruimten of in de
onmiddellijke omgeving van werkplekken en verkeersroutes, dienen duidelijk te worden gemarkeerd en van
veiligheidsmateriaal vervaardigd te zijn of goed gescheiden te zijn van deze werkplekken en verkeersroutes en
wel zodanig dat de werknemers niet met deze wanden in aanraking kunnen komen en niet gewond kunnen raken
bij verbrijzeling ervan.
7. Ramen en bovenlichten van de ruimten.
7. a. Ramen, bovenlichten en ventilatie-inrichtingen dienen door de werknemers zonder risico te kunnen worden
geopend, gesloten, geregeld en vastgezet.
In geopende stand mogen zij geen gevaar voor de werknemers opleveren.
7. b. Ramen en bovenlichten dienen zodanig te zijn ontworpen en uitgerust dat zij kunnen worden
schoongemaakt zonder gevaar voor de werknemers die dit schoonmaakwerk verrichten of voor de aanwezige
werknemers.
8. Deuren en poorten.
8. a. De lokatie, het aantal, de gebruikte materialen en de afmetingen van deuren en poorten zijn afhankelijk van
de aard en de bestemming van de ruimten.
8. b. Op doorzichtige deuren dient op ooghoogte een markering te worden aangebracht.
8. c. Klapdeuren en poorten moeten transparant zijn of van transparante kijkvensters zijn voorzien.
8. d. Wanneer de transparante of lichtdoorlatende oppervlakten van deuren en poorten niet van
veiligheidsmateriaal zijn vervaardigd en de vrees bestaat dat werknemers bij het verbrijzelen van een van deze
oppervlakten gewond kunnen raken, dienen deze oppervlakten tegen indrukken of induwen te zijn beschermd.
```

### royal-decree-2001-01-25 p-a00e75c1ec21c8c918c23483 (cited by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
9. Verkeersroutes.
Voor zover gebruik en uitrusting van de ruimten dat noodzakelijk maken om de veiligheid van de werknemers te
garanderen, dienen de verkeersroutes duidelijk te worden afgebakend.
10. Specifieke maatregelen voor roltrappen en -paden.
Roltrappen en -paden moeten veilig functioneren.
Zij dienen van de nodige veiligheidsinrichtingen te zijn voorzien.
Zij dienen met gemakkelijk herkenbare en toegankelijke noodstopvoorzieningen te zijn uitgerust.
11. Afmetingen en luchtvolume van de ruimten.
Arbeidsruimten dienen een zodanige oppervlakte en hoogte te bezitten dat de werknemers zonder gevaar voor
hun veiligheid, gezondheid of welzijn hun werk kunnen doen.
Afdeling II. - Werkplekken in de open lucht op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. Hoger of lager gesitueerde mobiele of vaste werkplekken moeten stevig en stabiel zijn, waarbij rekening
wordt gehouden met :
- het aantal werknemers dat zich op een plek bevindt;
- de maximale belasting en de verdeling daarvan;
- eventuele externe invloeden.
Indien de ondersteunende en de andere samenstellende delen van deze werkplekken zelf niet stabiel zijn, moet
men voor stabiliteit zorgen door middel van geschikte, veilige bevestigingsmiddelen ten einde een toevallige of
ongewilde verplaatsing van de gehele werkplek of delen ervan te voorkomen.
```

### royal-decree-2001-01-25 p-6edb3788e87485e275df4164 (context by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
1. b. Controle
De stabiliteit en de stevigheid moeten adequaat en vooral na een eventuele wijziging van de hoogte of van de
diepte van de werkplek worden gecontroleerd.
2. Installaties voor energiedistributie.
2. a. Op de bouwplaats aanwezige installaties voor energiedistributie, met name die welke aan externe invloeden
blootstaan, dienen regelmatig te worden gecontroleerd en onderhouden.
2. b. Installaties die al voor het begin van de werkzaamheden op de bouwplaats aanwezig waren dienen te
worden geïdentificeerd, gecontroleerd en duidelijk gekenmerkt.
2. c. Wanneer er bovengrondse elektriciteitsleidingen zijn, dienen deze zoveel mogelijk hetzij buiten de
bouwplaats om te worden geleid, hetzij spanningloos te worden gemaakt.
Indien dit niet mogelijk is, moeten er hekken of waarschuwingen worden geplaatst om voertuigen en installaties
op een afstand te houden.
Wanneer voertuigen op de bouwplaats onder elektriciteitsleidingen door moeten rijden, dienen passende
waarschuwingen en een bescherming onder deze draden te zijn aangebracht.
3. Ongunstige weersomstandigheden.
De werknemers moeten worden beschermd tegen ongunstige weersomstandigheden die hun veiligheid en
gezondheid in gevaar kunnen brengen.
4. Vallende voorwerpen.
Pagina 32 van 37 Copyright Belgisch S taatsblad 18-04-2023
De werknemers moeten, wanneer dat technisch mogelijk is, als groep met algemene middelen tegen vallende
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### social-penal-code-2010 p-d8fab7e6a3a2eb27b5c68cf8 (context by lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489)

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

### social-penal-code-2010 p-7743446fb593545aa5cde4f6 (cited by lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489)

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

### social-penal-code-2010 p-85f262073730eb160a05bb39 (cited by lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489)

```text
7° wanneer een rookkamer is toegelaten binnen de onderneming, een regeling van toegang tot deze
rookkamer tijdens de werkuren voorziet, zonder voorafgaand advies van het comité voor preventie en
bescherming op het werk;
8° wanneer een rookkamer is toegelaten binnen de onderneming, een regeling van toegang tot deze
rookkamer tijdens de werkuren voorziet die een ongelijke behandeling van de werknemers veroorzaakt.
De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een
arbeidsongeval tot gevolg hebben gehad voor een werknemer.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1
----------
(1)<W 2016-02-29/09, art. 26, 017; Inwerkingtreding : 01-05-2016>
Afdeling 3/2. [1 De melders]1
----------
(1)<W 2024-05-15/19, art. 62, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-1da6acf911b23c95178a728b (context by lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489)

```text
Art. 133/1.[2 De melders]2
[1 Onder voorbehoud van artikel 33, § 1, tweede lid, van de wet van 28 november 2022 betreffende de
bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit
in de private sector, wordt met een sanctie van niveau 4 bestraft:
1° de werkgever, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op hoofdstuk 3 van de
voormelde wet;
2° de werkgever, zijn aangestelde of zijn lasthebber, de bevoegde autoriteit of de federale coördinator die een
inbreuk heeft gepleegd op artikel 22 van de voormelde wet.]1
----------
(1)<Ingevoegd bij W 2022-11-28/02, art. 54, 059; Inwerkingtreding : 15-02-2023>
(2)<W 2024-05-15/19, art. 62, 068; Inwerkingtreding : 01-07-2024>
Afdeling 4. - Voor de toegang tot de arbeid vereiste leeftijd
```

### wellbeing-at-work-code-2017 p-720d37d457b8b0831c968c54 (context by lk-5acec25c-a2d7-477d-8250-22e5d80bdad7)

```text
Art. IV.5-18. Het gebruik van toegangs- en positioneringstechnieken met touwen gebeurt met eerbiediging van de volgende principes en voorwaarden:
1� de samenstellende delen die de werknemer toelaten om zich te verplaatsen of te positioneren, de samenstellende delen die deze werknemer beschermen tegen het vallen van op hoogte, alsook alle andere samenstellende delen die gebruikt worden bij de opbouw van het systeem stemmen overeen met deze waarvan het gebruik is opgelegd door titel 2 van boek IX;
2� het systeem omvat tenminste twee afzonderlijk verankerde lijnen, waarvan de ene dient om op of uit de werkplek te komen en als steun (werklijn), terwijl de andere als flexibele ankerlijn dient voor een valbeveiligingsmechanisme (veiligheidslijn);
3� de werknemers beschikken over en maken gebruik van een antivalharnas waardoor zij verbonden zijn met de veiligheidslijn via een beweegbaar valbeveiligingsmechanisme dat de werknemer in zijn bewegingen volgt;
4� de werklijn is voorzien van een veilig stijg- en daalmechanisme en is uitgerust met een zelfblokkerend en zelfregelend systeem van de snelheid waardoor de gebruiker, wanneer hij de controle over zijn bewegingen verliest, niet kan vallen;
5� onverminderd de bepalingen van artikel IV.2-1, hebben de verankeringspunten die bij deze techniek gebruikt worden een weerstand die ten minste gelijk is aan de verankeringspunten waarvan het gebruik is opgelegd door titel 2 van boek IX;
6� er wordt voorzien in een zitje met voetsteunen en met geschikte toebehoren, rekening houdend met de risicoanalyse en inzonderheid in functie van de duur van de werkzaamheden en de ergonomische vereisten;
7� de gereedschappen en andere hulpstukken die de werknemer moet gebruiken, zijn verbonden met het zitje van de werknemer, of indien er geen zitje aanwezig is, met het harnas of ze worden op een andere passende wijze bevestigd;
8� geen enkele werkzaamheid op hoogte waarbij toegangs- en positioneringstechnieken met touwen gebruikt worden mag toevertrouwd worden aan een afgezonderd tewerkgestelde werknemer. De aanwezigheid van een andere werknemer die in staat is snel alarm te geven en de nodige kennis heeft van de procedures voor reddingsoperaties is verplicht;
9� de betrokken werknemers ontvangen een adequate en specifieke opleiding voor de beoogde werkzaamheden, inzonderheid op het vlak van de procedures voor reddingsoperaties;
10� de opbouw van het systeem om werken uit te voeren met toegangs- en positioneringstechnieken met touwen en de uitvoering van deze werken gebeurt onder het toezicht van een bevoegd persoon die door de werkgever werd aangewezen en waarvan de ervaring en de technische kennis hem moeten toelaten het werk op de juiste wijze te programmeren en te waken over de naleving van de voorwaarden bedoeld in dit artikel.
```

### wellbeing-at-work-code-2017 p-4b108a010cc7267351f2e023 (cited by lk-5acec25c-a2d7-477d-8250-22e5d80bdad7)

```text
Art. IV.5-19. � 1. Het gebruik van een tweede lijn die uitgerust is met een valbeveiligingsmechanisme is niet verplicht tijdens de redding van personen, indien de omstandigheden dit vereisen om de plaats waar de te redden persoon zich bevindt te kunnen bereiken.
Bij de evacuatie van redder en geredde moet een tweede lijn die uitgerust is met een valbeveiligingsmechanisme worden aange-bracht.
Indien door het gebruik van een tweede lijn die uitgerust is met een valbeveiligingsmechanisme de evacuatie echter gevaarlijker wordt, is het toegelaten ��n enkele lijn te gebruiken.
� 2. Het gebruik van een tweede lijn die uitgerust is met een valbeveiligingsmechanisme is niet verplicht bij werkzaamheden op niet verticale wanden waar het gebruik van een veiligheidslijn uitgerust met een valbeveiligingsmechanisme onmogelijk is.
De werknemer die de werkzaamheid uitvoert moet beschermd worden door een andere werknemer.
� 3. Het gebruik van een tweede lijn die uitgerust is met een valbeveiligingsmechanisme is niet verplicht voor het uitvoeren van snoeiwerken, wanneer de risicoanalyse bedoeld in artikel IV.5-17, 1� bijzondere omstandigheden heeft vastgesteld waaruit blijkt dat het gebruik van een dergelijke lijn gevaarlijker is.
In dat geval moet de gebruikte techniek een gelijkwaardig beschermingsniveau voor de veiligheid van de werknemers waarborgen.
Deze werken moeten steeds uitgevoerd worden onder het toezicht van een bevoegd persoon bedoeld in artikel IV.5-18, 10�.
BOEK V. - OMGEVINGSFACTOREN EN FYSISCHE AGENTIA
TITEL 1. - THERMISCHE OMGEVINGSFACTOREN
HOOFDSTUK I. - Risicoanalyse en preventiemaatregelen
Art.V.1-1 .� 1. Overeenkomstig artikel I.2-6 voert de werkgever een risicoanalyse uit van de thermische omgevingsfactoren van technologische of klimatologische aard die aanwezig zijn op de arbeidsplaats, waarbij hij rekening houdt met de volgende factoren:
1� de luchttemperatuur, uitgedrukt in graden Celsius;
2� de relatieve luchtvochtigheid, uitgedrukt in percentage;
3� de luchtstroomsnelheid, uitgedrukt in meter per seconde;
4� de thermische straling veroorzaakt door de zon of door technologische omstandigheden;
5� de fysieke werkbelasting, ge�valueerd door de per seconde te produceren energie, nodig om een werk uit te voeren, en berekend in watt. Voor een continu werk van 8 uren, kan de fysieke belasting gekwalificeerd worden als zeer licht (minder dan 117 watt), licht (117 tot 234 watt), halfzwaar (235 tot 360 watt), zwaar (361 tot 468 watt) en zeer zwaar (meer dan 468 watt);
6� de gebruikte werkmethodes en arbeidsmiddelen;
7� de eigenschappen van de werkkledij en van de PBM;
8� de combinatie van al deze factoren.
```

### wellbeing-at-work-code-2017 p-8c33ed672907d4facd451a5e (context by lk-5acec25c-a2d7-477d-8250-22e5d80bdad7)

```text
De risicoanalyse houdt rekening met de evolutie van deze factoren tijdens de werkduur, met frequent wisselende arbeidsomstandigheden en met seizoenschommelingen.
� 2. In het kader van de risicoanalyse, evalueert de werkgever de thermische omgevingsfactoren en, indien nodig, meet hij ze.
De in toepassing van deze paragraaf gebruikte meet- en berekeningsmethodes worden bepaald, na advies van de [1 preventieadviseur-arbeidsarts]1 of de preventieadviseur-arbeidshygi�ne en na akkoord van het Comit�.
Indien er in het Comit� geen akkoord wordt bereikt, kiest de werkgever ��n van de methodes, waarvan tenminste de referenties worden gepubliceerd op de website van de [2 FOD Werkgelegenheid]2.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
```

### working-time-definitions-royal-decree-2001 p-e925640ef313e8be8dd1c430 (context by lk-66714027-7f80-4cd2-945d-b04826de9e10)

```text
Art. 39. Onder " burgerplichten zonder behoud van loon " wordt verstaan de afwezigheid op het werk zonder behoud van loon ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst wegens het vervullen van burgerplichten zoals bedoeld in het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het loon van de werklieden, de dienstboden, de bedienden en de werknemers aangeworven voor de dienst op binnenschepen, voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en die door de werkgever toegekend worden als aanvulling op de afwezigheden waarop de werknemer recht heeft krachtens voormeld koninklijk besluit.
```

### working-time-definitions-royal-decree-2001 p-896712f6a138c9561dd43683 (cited by lk-66714027-7f80-4cd2-945d-b04826de9e10)

```text
Art. 40. Onder " functie van rechter in sociale zaken " wordt verstaan de afwezigheid op het werk zonder behoud van loon ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 28, 3°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en rechtbanken.
```

### working-time-definitions-royal-decree-2001 p-e7af09818e4893fb8faa9155 (context by lk-66714027-7f80-4cd2-945d-b04826de9e10)

```text
Art. 41. Onder " syndicale opdracht " wordt verstaan de afwezigheid op het werk zonder behoud van loon wegens het vervullen van een opdracht als een door een vakorganisatie aangewezen of door werknemers verkozen afgevaardigde, ter behartiging van de belangen van de werknemers bij instanties buiten de onderneming.
```

### working-time-definitions-royal-decree-2001 p-9300d3f67fbf3c5461be9250 (context by lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Artikel 29 bepaalt wat begrepen wordt onder " arbeidsongeschiktheid met arbeidsongevallenvergoeding in toepassing van artikel 54 van de Arbeidsongevallenwet ".
```

### working-time-definitions-royal-decree-2001 p-6ee9a9d11cedd3aa16bafe17 (cited by lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Artikel 54 Arbeidsongevallenwet laat toe dat de statuten van een gemeenschappelijke kas bepalen dat de vergoedingen wegens tijdelijke arbeidsongeschiktheid voor een periode van ten hoogste 6 maanden rechtstreeks aan de getroffene worden betaald door de werkgever voor rekening van een gemeenschappelijke kas.
In dit geval moet de vergoeding ten laste van de werkgever worden gezien als een voorschot op een sociale zekerheidsuitkering die door de verzekeraar aan de werkgever terugbetaald wordt.
Aangezien de afrekening tussen de werkgever en de verzekeraar slechts na verloop van tijd gebeurt en de sector arbeidsongevallen deze informatie slechts laattijdig aan het netwerk kan aanbieden, wordt deze informatie in eerste instantie bij de werkgever opgevraagd.
" Afwezigheden zonder behoud van loon wegens arbeidsongeschiktheid of ingevolge profylactisch verlof " worden gedefinieerd in artikel 30. Het betreft hier arbeidstijd - die niet ten laste valt van de werkgever en waarvoor de betrokkene een uitkering kan ontvangen ten laste van de ziekte- en invaliditeitsverzekering, de arbeidsongevallen- of beroepsziekteverzekering.
Artikelen 31 tot 34
Deze artikelen betreffen arbeidstijd die geheel of gedeeltelijk ten laste kan worden genomen door de verplichte ziekte- en invaliditeitsverzekering of de beroepsziekteverzekering : nl. de " volledige werkverwijdering als maatregel van moederschapsbescherming " (artikel 31), " aangepaste arbeid met loonverlies " (artikel 32), " moederschapsrust " (artikel 33) en " vaderschapsverlof " (artikel 34).
Anders dan de in artikelen 25 tot 30 gedefinieerde afwezigheden betreft het hier arbeidstijd die ingevolge de wet van 22 december 1989 en de wet van 4 augustus 1996 niet meer kan beschouwd worden als zijnde " arbeidsongeschiktheid ".
Het moederschaps- en vaderschapsverlof zijn dagen die ten laste genomen worden door de sector geneeskundige verzorging en uitkeringen.
De arbeidstijd overeenstemmende met volledige werkverwijdering of aangepaste arbeid met loonverlies, betreft arbeidstijd die naargelang de situatie, door de sector geneeskundige verzorging en uitkeringen, door de sector arbeidsongevallen of door de sector beroepsziekten ten laste kan worden genomen.
De aangifte van deze arbeidstijd door de werkgever onder een tweetal codes moet de sector die deze ten laste kan nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van uitkeringen.
Wat betreft de " aangepaste arbeid met loonverlies " wordt een onderscheid gemaakt tussen deze in het kader van een maatregel van moederschapsbescherming en overige aangepaste arbeid met loonverlies.
Met uitzondering van aangepaste arbeid in het kader van moederschapsbescherming, dient de aard van het risico waaraan de betrokkene blootgesteld is, niet meegedeeld te worden aangezien het niet aangewezen is deze informatie aan de werkgever op te vragen.
In geval van moederschapsbescherming daarentegen dient de informatie wel aan de werkgever gevraagd te worden aangezien de maatregel uitgaat van de werkgever.
Artikelen 35 tot 38
De voormelde artikelen betreffen afwezigheden op het werk met behoud van loon om een andere reden dan wegens jaarlijkse vakantie, arbeidsongeschiktheid, moederschap, beëindiging van de arbeidsovereenkomst of inhaalrust.
Hieronder wordt o.a. begrepen : " kort verzuim " (artikel 35), " technische stoornis in de onderneming " (artikel 36), " dwingende redenen met behoud van loon " (artikel 37) en " sluiting van de onderneming ter bescherming van het leefmilieu " (artikel 38).
Afwezigheden om dwingende redenen met behoud van loon worden afzonderlijk gedefinieerd ten behoeve van de sector geneeskundige verzorging en uitkeringen met het oog op de verlenging van de nabevallingsrust.
Er wordt opgemerkt dat de afwezigheid om reden van " sluiting van de onderneming ter bescherming van het leefmilieu " of " technische stoornis in de onderneming " - anders dan de in artikelen 51 en 53 gedefinieerde arbeidstijd - niet ten laste kan worden genomen door de werkloosheidsverzekering.
Artikelen 39 tot 50
Deze artikelen bevatten een aantal definities van afwezigheden zonder behoud van loon die in principe niet ten laste worden genomen door de sociale zekerheid.
```

### working-time-definitions-royal-decree-2001 p-ebf5eac054d4e8cd8e2d0e45 (cited by lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Hieronder wordt o.a. begrepen : " burgerplichten zonder behoud van loon " (artikel 39), " functie van rechter in sociale zaken " (artikel 40), " syndicale opdracht " (artikel 41), " staking " (artikel 42), " lock-out " (artikel 43), " sociale promotie " (artikel 44), " militieverplichtingen " (artikel 45), " verlof om dwingende redenen zonder behoud van loon " (artikel 46), " openbaar mandaat " (artikel 47), " verlof zonder wedde " (artikel 48) en " voorlopige hechtenis " (artikel 49) en " vrijheidsberoving " (artikel 50).
Er wordt opgemerkt dat de afwezigheid om reden van " staking " of " lock-out " deze betreft welke - anders dan de in artikel 56 gedefinieerde arbeidstijd - niet ten laste wordt genomen door de werkloosheidsverzekering.
Wat betreft de definiëring van het begrip " staking " in artikel 42 is dezelfde graad van precisie behouden als in de huidige reglementering.
Wat betreft de notie " militieverplichtingen " wordt geen onderscheid gemaakt naargelang de aard van de militaire verplichting (oproeping, wederoproeping, civiele bescherming,...) aangezien de werkgever hiervan niet de authentieke bron van informatie is.
De afwezigheid op het werk om reden van verblijf in een recruterings- en selectiecentrum wordt niet begrepen onder de in artikel 45 bedoelde " militieverplichtingen ". Deze afwezigheid wordt in dit besluit gekwalificeerd als " kort verzuim " zoals gedefinieerd in artikel 35.
Artikelen 51 tot 67
Het betreft hier arbeidstijd waarvoor de werknemer een werkloosheids- of onderbrekingsuitkering kan ontvangen.
De artikelen 51 tot 60 definiëren de arbeidstijd die ten laste kan worden genomen door de werkloosheidsverzekering : nl. " tijdelijke werkloosheid ingevolge overmacht " (artikel 51), " tijdelijke werkloosheid ingevolge medische overmacht " (artikel 52), " tijdelijke werkloosheid ingevolge technische stoornis " (artikel 53), " tijdelijke werkloosheid ingevolge slecht weer " (artikel 54), " tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen " (artikel 55), " tijdelijke werkloosheid ingevolge staking of lock-out " (artikel 56), " tijdelijke werkloosheid in geval van ontslag van beschermde werknemers " (artikel 57), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens jaarlijkse vakantie " (artikel 58), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst " (artikel 59), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens inhaalrust in het kader van een arbeidsduurvermindering " (artikel 60).
De aangifte ervan moet de sector de mogelijkheid bieden een beslissing te nemen inzake de toekenning ervan.
De artikelen 61 en 62 definiëren de arbeidstijd die niet ten laste is van de werkloosheidsverzekering, maar waarvoor een onderbrekingsuitkering kan toegekend worden : " volledige beroepsloopbaanonderbreking " (artikel 61), " gedeeltelijke beroepsloopbaanonderbreking " (artikel 62).
Artikelen 64 tot 68
Deze artikelen definiëren deze arbeidstijd gedurende dewelke de werknemer ten laste is van de werkgever in geval van beëindiging van de arbeidsovereenkomst door opzegging of verbreking : nl. " opzeggingstermijn " (artikel 64), " beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord " (artikel 65), " onregelmatige beëindiging van de arbeidsovereenkomst " (artikel 66), " eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden " (artikel 67) en " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " (artikel 68).
Ofschoon een vijftal definities voorzien worden voor arbeidstijd n.a.v. beëindiging van de arbeidsovereenkomst, volstaat het dat de werkgever deze aangeeft onder twee codes.
Er wordt in de aangifte geen onderscheid gemaakt binnen de in artikelen 65, 66, 67 en 68 gedefinieerde arbeidstijd aangezien de sectoren deze op dezelfde wijze behandelen.
Er wordt opgemerkt dat de in artikel 68 bedoelde periode geacht wordt onmiddellijk in te gaan na het verstrijken van de in artikel 64 of 65 bedoelde periode.
De periodes gedekt door loon of door een vergoeding wegens onregelmatige verbreking van de arbeidsovereenkomst kunnen dus niet meer overlappen met de periode die wordt gedekt door een vergoeding aan beschermde werknemers.
```

### working-time-definitions-royal-decree-2001 p-44ecc03c887f0a7defe74706 (context by lk-66714027-7f80-4cd2-945d-b04826de9e10)

```text
Artikel 69
Dit artikel bepaalt dat de in dit besluit gedefinieerde arbeidstijdgegevens van rechtswege vervangen worden in de regelingen opgenomen in artikel 1.
De Raad van State wijst op de rechtsonzekerheid die deze bepaling kan meebrengen aangezien het niet altijd even duidelijk zal zijn welk begrip in de plaats komt van een ander.
De begrippen opgenomen in onderstaand besluit worden geacht een multifunctioneel karakter te hebben en zijn zodanig gedefinieerd dat ze inhoudelijk een minimum lading dekken.
Het is dus in principe uitgesloten dat een begrip dat gedefinieerd wordt in onderstaand koninklijk besluit, in een sectoriële regeling in meer beperkte of ruime betekenis gehanteerd wordt, tenzij in de basisreglementering een afwijking of een mogelijkheid tot afwijken van het begrippenapparaat opgenomen wordt.
De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen zijn slechts toegelaten na een met redenen omkleed advies van de Nationale Arbeidsraad en van het Algemeen Coördinatiecomité bij de Kruispuntbank, het orgaan waarin in onderling overleg tussen vertegenwoordigers van instellingen van sociale zekerheid de organisatie en de uitbouw van het netwerk wordt voorbereid en een oplossing gezocht wordt voor alle ermee verwante problemen.
De Raad van State merkt op dat de Koning in geen geval bevoegd is om af te wijken van het begrippenkader o.b.v. de respectievelijke sectoriële wettelijke machtigingen.
```

### working-time-definitions-royal-decree-2001 p-7075ec7f0a738456d2069621 (context by lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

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
Dossiernummer : 2001061057
Naar boven
Naar boven
```

### working-time-definitions-royal-decree-2001 p-8f8c9cd6ff9171d075425776 (cited by lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Titel
2001022461
10 JUNI 2001. - Koninklijk besluit tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels. (NOTA : Raadpleging van vroegere versies vanaf 31-07-2001 en tekstbijwerking tot 09-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 31 juli 2001
Nummer: 2001022461
bladzijde: 25794
Dossiernummer: 2001-06-10/57
Inwerkingtreding : 1 januari 2003 (ART. (1))
Erratum :Publicatie van 14 september 2001, nummer 2001022638, bladzijde 30818, Errata beeld van de officiële publicatie
7 gearchiveerde versies
12 uitvoeringbesluiten
```

### working-time-definitions-royal-decree-2001 p-0e66122979d603b3a634418c (context by lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (context by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5)

```text
§ 2. [5 De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een
administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §
1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5
In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer
verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het
in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct.
van het minimum van het in artikel 17bis bepaalde bedrag.
In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of
gedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen.
Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve
geldboete heeft opgelegd aan de betrokkene.
De referteperiode is de periode van [4 vijf jaar]4 voorafgaand aan de datum waarop de inbreuk gepleegd wordt
die achteraf aanleiding geeft tot de beslissing tot oplegging van een administratieve geldboete waarin de
bevoegde ambtenaar het uitstel toekent.
Het uitstel geldt voor een proefperiode van [4 vijf jaar]4. De proefperiode gaat in vanaf de datum van
kennisgeving van de beslissing tot oplegging van de administratieve geldboete.
Het uitstel wordt van rechtswege herroepen wanneer een nieuwe inbreuk wordt gepleegd binnen de
proefperiode en deze nieuwe inbreuk leidt tot een beslissing tot de oplegging van een nieuwe administratieve
geldboete.
Het uitstel wordt herroepen in dezelfde beslissing waarin een administratieve geldboete wordt opgelegd voor
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (cited by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5)

```text
de nieuwe inbreuk gepleegd gedurende de proefperiode.
De administratieve geldboete waarvan de betaling uitvoerbaar wordt door de herroeping van het uitstel, wordt
zonder beperking samengevoegd met deze die wordt opgelegd voor de nieuwe inbreuk.
In geval van beroep tegen de beslissing van de bevoegde ambtenaar hebben de arbeidsgerechten dezelfde
bevoegdheden als deze ambtenaar wat betreft het uitstel. Alle voornoemde nadere regels betreffende het uitstel
zijn van toepassing.
[5 § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging
van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro
worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag
bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000
euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het
bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.]5
Pagina 18 van 38 Copyright Belgisch S taatsblad 09-06-2026
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-c287c94742d6a704410f9234 (cited by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5)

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

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-2001-01-25 p-89f0d91d81cd087e70755f09 (cited by lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188)

```text
voorwerpen worden beschermd.
Materialen en uitrusting moeten zodanig worden geplaatst of gestapeld dat zij niet kunnen instorten,
verschuiven, omvallen of kantelen.
Zo nodig moet er op de bouwplaats in overdekte doorgangen worden voorzien of moet de toegang tot
gevaarlijke zones onmogelijk worden gemaakt.
5. Naar beneden vallen van een hoogte.
5. a. Het vallen van een hoogte moet materieel worden voorkomen door met name stevige leuningen die hoog
genoeg zijn en ten minste een kantplank, een handleuning en een tussenregel of een andere gelijkwaardige
voorziening hebben.
5. b. Werkzaamheden op een hoogte mogen in beginsel alleen worden uitgevoerd met behulp van adequate
uitrustingen en algemene beschermingsmiddelen zoals leuningen, platforms en vangnetten.
Indien het gebruik van dergelijke uitrustingen is uitgesloten op grond van de aard van de werkzaamheden, dient
te worden voorzien in passende toegangsmiddelen en gebruik te worden gemaakt van een hangtuig of andere
veiligheidsvoorzieningen met verankering.
6. Bouwsteigers en ladders.
6. a. Iedere steiger moet naar behoren zijn ontworpen, geconstrueerd en onderhouden, zodat hij niet kan
instorten of bij toeval gaan schuiven.
6. b. De platforms, doorgangen en ladders van de bouwsteiger moeten dusdanig worden geconstrueerd,
gedimensioneerd, beschermd en gebruikt dat niemand kan vallen of door vallende voorwerpen kan worden
getroffen.
```

### wellbeing-at-work-code-2017 p-0eed484c1a635131ebecc732 (context by lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Art. V.4-15. Vooraleer een werknemer effectief te werk te stellen aan werkzaamheden in een hyperbare omgeving, moet hij over een beoordeling van zijn gezondheidstoestand beschikken.
Die beoordeling omvat het gepersonaliseerd geneeskundig onderzoek bedoeld bij artikel I.4-27, � 1 en de gerichte onderzoeken bedoeld in artikel V.4-16, tweede en derde lid.
```

### wellbeing-at-work-code-2017 p-ae1e8c3ca12d197ca7c4ad45 (cited by lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Art. V.4-16.De betrokken werknemer wordt onderworpen aan een [1 ...]1 periodieke gezondheidsbeoordeling.
Die beoordeling bestaat in een algemeen klinisch onderzoek dat, naar gelang van het geval wordt aangevuld met gerichte onderzoeken met het oog op de vroegtijdige opsporing van aandoeningen die het gevolg zijn van blootstelling in een hyperbare omgeving.
Die gerichte onderzoeken omvatten :
1� een onderzoek van de ademhalingsorganen en van de longfunctie;
2� een onderzoek van de keel-, neus- en oorholten met daarbij in het bijzonder een audiometrie;
3� een bloedonderzoek;
4� een radiologisch onderzoek van de bovenste en onderste ledematen. Dit onderzoek wordt om de vijf jaar herhaald wanneer de gezondheidstoestand van de werknemer en zijn medische antecedenten dit rechtvaardigen.
----------
(1)<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>
Art.V.4-17 .Zodra de [2 preventieadviseur-arbeidsarts]2 de [1 ...]1 periodieke gezondheidsbeoordeling heeft verricht, stelt hij aan de werkgever de gepaste individuele en collectieve preventiemaatregelen voor die ten aanzien van elke werknemer moeten worden genomen.
De individuele maatregelen kunnen, in voorkomend geval, bestaan in een verbod voor de betrokken werknemer om werkzaamheden in een hyperbare omgeving uit te voeren. Zij worden genomen overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk V.
----------
(1)<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 5. - Werkhervatting
```

### wellbeing-at-work-code-2017 p-47f36fc23b1835e765ca1d44 (context by lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Art. V.4-18.De werknemer die halfzwaar of zwaar werk heeft verricht, zoals bepaald in artikel V.1-1, � 1, eerste lid, 5�, onder een relatieve overdruk van meer dan 1.200 hectopascal mag enkel met de toestemming van de [1 preventieadviseur-arbeidsarts]1 binnen een termijn van 12 uur na de uitschutting opnieuw in een hyperbare omgeving worden toegelaten of met zwaar of halfzwaar werk worden belast.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-bb5183f7320336d2c4aea9d9 (context by lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Art. V.3-30. Wanneer tijdens de duurtijd van de afwijking, hetzij de werkgever, hetzij de met het toezicht belaste ambtenaar, vaststelt dat de omstandigheden die de afwijking rechtvaardigden, ophouden te bestaan, stellen zij hiervan de leidend ambtenaar HUA, onverwijld schriftelijk in kennis.
Nadat, in voorkomend geval, de werkgever werd gehoord, wordt de verleende toelating tot afwijking opgeheven.
De werkgever wordt in kennis gesteld van de gemotiveerde beslissing tot opheffing van de afwijking.
TITEL 4. - WERKZAAMHEDEN IN EEN HYPERBARE OMGEVING
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-f4bf29715aa989ba4ddc3dac (cited by lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Art. V.4-1. Deze titel is van toepassing op de activiteiten waarbij werknemers bij duikwerkzaamheden of werkzaamheden in persluchtcaissons, aan een hyperbare omgeving worden blootgesteld.
Van het toepassingsgebied worden uitgesloten:
1� duikwerkzaamheden uitgevoerd zonder ademhalingsapparatuur;
2� duikwerkzaamheden waarbij de werknemers gebruik maken van drukbestendige duikerklokken of duikpakken of beschikken over drukbestendige kleding en niet worden blootgesteld aan een druk die groter is dan of gelijk is aan de atmosferische druk verhoogd met ten minste 100 hectopascal.
```

### wellbeing-at-work-code-2017 p-0c04b582ad29de4d07eb17bc (cited by lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Art. V.4-2. Voor de toepassing van deze titel wordt verstaan onder:
1� koninklijk besluit van 25 januari 2001: het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
2� hyperbare omgeving: omgeving waarin de werknemers worden onderworpen aan een druk die groter is dan of gelijk is aan de plaatselijke atmosferische druk verhoogd met ten minste 100 hectopascal;
3� duikwerkzaamheden: werkzaamheden die in een hyperbare omgeving door werknemers uitgerust met ademhalingsapparatuur onder een oppervlakte in een vloeistof worden uitgevoerd;
4� werkzaamheden in persluchtcaissons: werkzaamheden die verricht worden in horizontale, en verticale hyperbare caissons en die een tijdelijke of mobiele bouwplaats vormen zoals bepaald in artikel 2, � 1 van het koninklijk besluit van 25 januari 2001;
5� recompressiekamer: ruimte die bestand is tegen binnendruk en bestemd is om de werknemers onder hyperbare druk te brengen en te behouden;
6� reddingswerkzaamheden: alle duikwerkzaamheden die door werknemers van brandweer of civiele bescherming in het kader van hun wettelijke opdrachten worden uitgevoerd ongeacht of ze de redding van personen in nood tot doel hebben dan wel of ze betrekking hebben op oefeningen.
HOOFDSTUK II. - Werkzaamheden in hyperbare omgeving
Afdeling 1. - Algemene verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-4cedee06916a7047087278aa (context by lk-7766aee0-29b2-44b9-a49a-fcfc1db80bda)

```text
Art. V.4-3. Overeenkomstig de bepalingen van de artikelen I.2-6 en I.2-7, voert de werkgever een risicoanalyse uit voor elke werkzaamheid in hyperbare omgeving teneinde elk risico voor het welzijn van de werknemers te evalueren en de preventiemaatregelen te bepalen die moeten worden genomen.
```

### working-time-definitions-royal-decree-2001 p-63533aee132916a8fcc78d00 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 29. Onder " arbeidsongeschiktheid met arbeidsongevallenvergoeding in toepassing van artikel 54 van de Arbeidsongevallenwet " wordt verstaan de afwezigheid op het werk waarvoor de werkgever aan de werknemer de dagelijkse vergoedingen betaalt in toepassing van artikel 54 van de Arbeidsongevallenwet van 10 april 1971 en waarvoor de werkgever de sociale zekerheidsbijdragen zelf afhoudt.
```

### working-time-definitions-royal-decree-2001 p-3f6401a0afbb1fb4270d4e06 (cited by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 30. Onder " afwezigheid zonder behoud van loon ingevolge arbeidsongeschiktheid of ingevolge profylactisch verlof " wordt verstaan de afwezigheid op het werk zonder behoud van loon, ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst wegens arbeidsongeschiktheid of wegens profylactisch verlof, zoals bedoeld bij artikel 239, § 1, van het koninklijk besluit van 3 juli 1996 tot uitvoering van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, met uitzondering van de afwezigheden bedoeld in de artikelen 24, 28, 29 en 52.
```

### working-time-definitions-royal-decree-2001 p-d55ee9a89590e3a251763476 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 31. Onder " volledige werkverwijdering als maatregel van moederschapsbescherming" wordt verstaan de afwezigheid op het werk, zonder behoud van loon, van de zwangere of reeds bevallen werkneemster of de werkneemster die haar kind borstvoeding geeft, ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 42, § 1, eerste lid, 3°, artikel 43, § 1, tweede lid, 2°, of artikel 43bis, tweede lid, van de arbeidswet van 16 maart 1971.
```

### working-time-definitions-royal-decree-2001 p-9bd427fcd0d3fead26eb1c77 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Artikel 23
Ofschoon arbeidsrechtelijk geen onderscheid gemaakt wordt naargelang de reden van afwezigheid waarvoor het gewaarborgd dagloon verschuldigd is, worden ten behoeve van de sociale zekerheid een drietal soorten " afwezigheden gedekt door gewaarborgd dagloon " onderscheiden : " afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid " (artikel 23, 1°), " afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid " (artikel 23, 2°) en " afwezigheid eerste dag wegens slecht weer bouwbedrijf " (artikel 23, 3°).
De Raad van State merkt op dat in artikel 27 van de wet van 3 juli 1978 niet uitgegaan wordt van de hypothese arbeidsongeschiktheid. Voor de toepassing van de sociale zekerheid dient echter een onderscheid gemaakt te worden naargelang de reden waarvoor het gewaarborgd dagloon verschuldigd is.
De " afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid " wordt als dusdanig gedefinieerd aangezien het arbeidstijd betreft die ten laste kan worden genomen door de arbeidsongevallenverzekering en waarvoor een specifieke terugbetalingsregeling geldt.
Indien de arbeidsongeschiktheid het gevolg is van een arbeidsongeval of een beroepsziekte, dan heeft de betrokkene voor de dag waarop het ongeval zich voordoet recht op een vergoeding gelijk aan het normaal loon (100 %) - in tegenstelling met de dagen die daarop volgen waarvoor de betrokkene recht heeft op een vergoeding gelijk aan 90 %.
De " afwezigheid eerste dag wegens slecht weer bouwbedrijf " wordt als dusdanig gedefinieerd aangezien voor deze dagen een onvolledig loon betaald wordt. Zij worden niet in aanmerking genomen door de arbeidsongevallen- en beroepsziekteverzekering voor de berekening van het gemiddeld dag/uurloon.
In artikel 23, 2° wordt bepaald wat begrepen wordt onder " afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid ".
In het kader van de verlenging van de nabevallingsrust moet deze afwezigheid gekend zijn ten behoeve van de sector geneeskundige verzorging en uitkeringen. Het volstaat nochtans dat deze aangegeven worden samen met ander afwezigheden die voor deze doelstelling in aanmerking komen.
```

### working-time-definitions-royal-decree-2001 p-8c3f8bee1a54d24470a2503d (cited by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Artikel 24
De in artikel 24 bedoelde carensdag wordt als dusdanig gedefinieerd ten behoeve van de sector werkloosheid en de sector geneeskundige verzorging en uitkeringen.
Voor de sector geneeskundige verzorging en uitkeringen is deze dag van belang in de gevallen waar tussenkomst verleend wordt tijdens een periode van arbeidsongeschiktheid van minder dan 14 dagen, bijvoorbeeld in geval van tijdelijke werkloosheid. In dat geval dienen ziekte-uitkeringen te worden toegekend voor alle niet bezoldigde dagen met inbegrip van de carensdag, op voorwaarde dat de sector zelf de carensdag niet toepast.
Binnen de werkloosheidsreglementering moet deze dag kunnen worden onderscheiden van de andere dagen voor de berekening van de inkomensgarantie-uitkering voor deeltijdse werknemers met behoud van rechten.
Artikelen 25 tot 30
Voormelde artikelen bevatten een aantal definities van arbeidstijd overeenstemmende met afwezigheid op het werk wegens arbeidsongeschiktheid.
Een aantal van deze afwezigheden zijn uitsluitend ten laste van de werkgever : " arbeidsongeschiktheid met gewaarborgd loon eerste week " (artikel 25) en " arbeidsongeschiktheid met gewaarborgd maandloon " (artikel 27).
De afwezigheden wegens arbeidsongeschiktheid zoals bepaald in de artikelen 26, 28, 29 en 30, kunnen geheel of gedeeltelijk ten laste worden genomen door de verplichte ziekte- en invaliditeitsverzekering voor werknemers, de arbeidsongevallen- of beroepsziekteverzekering.
De in artikel 26 gedefinieerde " arbeidsongeschiktheid met gewaarborgd loon tweede week " wordt afzonderlijk gedefinieerd omdat voor deze dagen een onvolledig loon betaald wordt. Zij worden niet in aanmerking genomen door de arbeidsongevallen- en beroepsziekteverzekering voor de berekening van het gemiddeld dag/uurloon.
Bovendien worden de dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week " in aanmerking genomen voor de opening en het behoud van het recht op arbeidsongeschiktheidsuitkeringen, ofschoon het gewaarborgd loon tweede week niet aan bijdragen onderworpen is.
Wat betreft de " arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. nr. 12bis of nr. 13bis " (artikel 28) wordt in de definiëring geen onderscheid gemaakt naargelang de oorzaak van de arbeidsongeschiktheid (ziekte/ongeval van gemeen recht, arbeidsongeval, beroepsziekte).
De aangifte van deze arbeidstijd door de werkgever moet de sectoren die deze ten laste kunnen nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van arbeidsongeschiktheidsuitkeringen of inzake terugbetaling van het voorschot aan de werkgever.
Deze sectoren hebben uiteraard behoefte aan de juridische kwalificatie van de oorzaak. Het is evenwel niet aangewezen deze oorzaak op te vragen aan de werkgever. De werkgever is van de uiteindelijke kwalificatie niet op de hoogte en medisch gezien is het trouwens niet eenvoudig om te bepalen of de arbeidsongeschiktheid toe te schrijven is aan een arbeidsongeval, een beroepsziekte, een andere oorzaak of aan een combinatie van beide.
Bovendien is mogelijk dat de juridische kwalificatie in de loop van de arbeidsongeschiktheidsperiode gewijzigd wordt.
```

### working-time-definitions-royal-decree-2001 p-0a65b2d00d68638a4ec1e2ac (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 23. Onder " afwezigheid met gewaarborgd dagloon " wordt verstaan :
1° "afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
2° "afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk om een andere reden dan de in de 1° bedoelde, en waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
3° "afwezigheid eerste dag wegens slecht weer bouwbedrijf" : de afwezigheid op het werk waarvoor aan de werknemer, in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten.
```

### working-time-definitions-royal-decree-2001 p-515e720f7f4f9fc6d97859a3 (cited by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 24.
<Opgeheven bij W 2016-05-16/01, art. 20, 006; Inwerkingtreding : 02-06-2016>
```

### working-time-definitions-royal-decree-2001 p-286f2589d495be5efabfd6a9 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 25. Onder " arbeidsongeschiktheid met gewaarborgd loon eerste week " wordt verstaan de afwezigheid op het werk met behoud van het normaal loon gedurende een periode van zeven dagen in toepassing van de artikelen 52, 54, 71, 72 of 112 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### royal-decree-2001-01-25 p-f5e155fedd2591854bfb6a15 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
veiligheids- en gezondheidsplan daadwerkelijk kunnen worden toegepast, en voor zover hij de onderdelen
verduidelijkt waarvoor dat document of die prijsberekening nodig is.]1
----------
(1)<KB 2011-07-15/11, art. 159, 009; Inwerkingtreding : 01-07-2013, voor de overheidsopdrachten, de
opdrachten en de concessies voor openbare werken die vanaf die datum worden bekendgemaakt of hadden
moeten worden bekendgemaakt in het Publicatieblad van de Europese Unie of in het Bulletin der Aanbestedingen,
alsook voor de overheidsopdrachten, de opdrachten en de concessies voor openbare werken waarvoor, bij
ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het
indienen van een aanvraag tot deelneming of van een offerte.>
Onderafdeling II. - Het coördinatiedagboek.
```

### royal-decree-2001-01-25 p-58fc689bfb0dffd26eb4cff0 (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
Art. 31. <KB 2005-01-19/31, art. 25, 004; Inwerkingtreding : 27-01-2005> Het coördinatiedagboek is verplicht
op alle tijdelijke of mobiele bouwplaatsen bedoeld in afdeling III waarvoor een coördinator-ontwerp of een
coördinator-verwezenlijking moet worden aangesteld.
In afwijking van vorig lid mag de coördinator op de tijdelijke of mobiele bouwplaatsen van de afdeling III, die
tevens bouwplaatsen zijn bedoeld in artikel 26, § 3, de toepassing van de bepalingen betreffende het
coördinatiedagboek beperken tot het schriftelijk in kennis stellen van de betrokkenen van hun eventuele
gedragingen, handelingen, keuzen of nalatigheden die in strijd zijn met de algemene preventieprincipes.
```

### royal-decree-2001-01-25 p-ab35b7a3a88512572e56100f (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
Art. 32. <KB 2005-01-19/31, art. 26, 004; Inwerkingtreding : 27-01-2005> Het coördinatiedagboek mag een
afzonderlijk document of een geheel van afzonderlijke documenten zijn; het mag ook gecombineerd worden met
het dagboek der werken of met andere documenten die een gelijkaardige functie hebben.
```

### royal-decree-2001-01-25 p-8e8fd66aa88ff6879675d7fd (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
Art. 33. <KB 2005-01-19/31, art. 27, 004; Inwerkingtreding : 27-01-2005> De gegevens en de bemerkingen
worden vermeld op genummerde bladzijden of geregistreerd aan de hand van een geschikt technologisch middel
derwijze dat de verwijdering van de vermelde gegevens of bemerkingen onmogelijk is.
Onderafdeling III. - Het postinterventiedossier.
```

### royal-decree-2001-01-25 p-f2800787ef348e3616fa1e11 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
Art. 34. <KB 2005-01-19/31, art. 28, 004; Inwerkingtreding : 27-01-2005> Het postinterventiedossier is
verplicht op alle tijdelijke of mobiele bouwplaatsen waar de bepalingen van de afdelingen II, III en V op van
toepassing zijn.
```

### royal-decree-2001-01-25 p-886a9a79f5a082b9ffd4d555 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
7° de algemene modaliteiten (tijdstippen, plaatsen, frequentie) voor overleg en samenwerking op de bouwplaats
tussen de verschillende tussenkomende partijen en desgevallend de exploitanten of beheerders die een activiteit
uitoefenen op de bouwplaats zelf of in de nabijheid ervan; [1 evenals de algemene regels betreffende de verbale
en non-verbale communicatie op de bouwplaats en de algemene regels inzake het toezicht op de
tenuitvoerlegging ervan, inzonderheid, met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan deze personen, zodat deze te allen tijde begrepen
worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze personen om zich door middel van geschikte communicatiemiddelen
verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze personen
zich in een meertalige omgeving bevinden]1 en de algemene regels inzake het toezicht op de tenuitvoerlegging
ervan;
8° de algemene regels (tijdstippen, plaatsen, frequentie) voor samenwerking en overleg op de bouwplaats
tussen de werkgevers en werknemers [1 evenals algemene regels betreffende de verbale en non-verbale
communicatie op de bouwplaats, inzonderheid met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan de werknemers, zodat deze te allen tijde
begrepen worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze werknemers om zich door middel van geschikte communicatiemiddelen
verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze
```

### royal-decree-2001-01-25 p-b6d49fe1bf5f9c3b0768ee3d (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
werknemers zich in een meertalige omgeving bevinden.]1
Deel B.
Inhoud van het coördinatiedagboek gedefinieerd in artikel 3, 7°.
Het coördinatiedagboek vermeldt de volgende elementen :
1° de namen en adressen van de tussenkomende partijen, het ogenblik van hun tussenkomst op de
bouwplaats en voor ieder van hen, het voorziene aantal op de bouwplaats tewerk te stellen werknemers evenals
de voorziene duur van de werken;
2° de beslissingen, vaststellingen en gebeurtenissen die voor het ontwerp of de verwezenlijking van het
bouwwerk van belang zijn;
3° de opmerkingen gemaakt aan de tussenkomende partijen, inzonderheid deze betreffende hun eventuele
gedragingen, handelingen, keuzen of nalatigheden die in strijd zijn met de algemene preventieprincipes, en de
gevolgen die ze eraan gegeven hebben;
4° de opmerkingen van de aannemers, aangevuld met het visum van de betrokken partijen;
5° de gevolgen gegeven aan de opmerkingen van de tussenkomende partijen en van de
werknemersvertegenwoordigers die van belang zijn voor het ontwerp van het project of de verwezenlijking van
het bouwwerk;
6° de tekortkomingen van de tussenkomende partijen ten opzichte van de algemene preventiebeginselen, de
toepasselijke regels en de concrete maatregelen aangepast aan de specifieke kenmerken van de tijdelijke of
mobiele bouwplaats, of ten opzichte van het veiligheids- en gezondheidsplan;
7° de verslagen van de vergaderingen van de coördinatiestructuur bedoeld in artikel 3, 9°;
```

### royal-decree-2001-01-25 p-2746455fe2d39b6670b710f1 (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
8° de ongevallen.
Deel C.
Inhoud van het postinterventiedossier gedefinieerd in artikel 3, 8°.
Afdeling I. - Inhoud bedoeld in artikel 35.
Het postinterventiedossier bevat ten minste de volgende elementen :
1° de informatie betreffende de structurele en essentiële elementen van het bouwwerk;
2° de informatie betreffende de aard en de plaats van aantoonbare of verborgen gevaren, inzonderheid
ingewerkte nutsleidingen;
3° de plannen die werkelijk met de uitvoering en de afwerking overeenstemmen;
4° de architecturale, technische en organisatorische elementen in verband met de verwezenlijking, de
instandhouding en het onderhoud van het bouwwerk;
5° de informatie voor de uitvoerders van te voorziene latere werkzaamheden, inzonderheid de herstelling,
vervanging of ontmanteling van installaties of constructie-elementen;
6° de relevante verantwoording van de keuzen in verband met onder andere de toegepaste
Pagina 27 van 37 Copyright Belgisch S taatsblad 18-04-2023
uitvoeringsmethoden, technieken, materialen of architecturale elementen.
7° de identificatie van de gebruikte materialen.
Afdeling II. - Inhoud bedoeld in artikel 36.
Het postinterventiedossier bevat ten minste de volgende elementen :
1° de informatie betreffende de structurele en essentiële elementen van het bouwwerk;
```

### royal-decree-2001-01-25 p-8fe690d4d0eedaf156ac250f (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
2° de informatie betreffende de aard en de plaats van aantoonbare of verborgen gevaren, inzonderheid
ingewerkte nutsleidingen;
3° de plannen die werkelijk met de uitvoering en de afwerking overeenstemmen;
4° de identificatie van de gebruikte materialen.
Deel D.
Samenstelling van de coördinatiestructuur gedefinieerd in artikel 3, 9°.
De coördinatiestructuur is samengesteld uit :
1° de opdrachtgever of zijn vertegenwoordiger;
2° de coordinator-verwezenlijking;
3° de aanwezige aannemers of hun vertegenwoordigers;
4° de bouwdirectie belast met de uitvoering;
5° de bouwdirectie belast met de controle op de uitvoering;
6° een vertegenwoordiger van elk comité voor preventie en bescherming op het werk, of bij ontstentenis, van
elke syndicale afvaardiging van de op de bouwplaats aanwezige aannemers;
7° indien nodig, de preventieadviseurs van de opdrachtgever en van de op de bouwplaats aanwezige
aannemers;
8° twee vertegenwoordigers van het comité voor Preventie en Bescherming op het werk van de onderneming
van de opdrachtgever, wanneer de tijdelijke of mobiele bouwplaats gelegen is in een instelling of een site waar de
opdrachtgever personeel tewerkstelt en waarvoor hij zulk comité heeft opgericht;
9° iedere andere persoon die door de opdrachtgever wordt uitgenodigd.
```

### royal-decree-2001-01-25 p-e6cbc79bc1407d213b786a00 (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
----------
(1)<KB 2023-04-07/02, art. 2, 012; Inwerkingtreding : 15-04-2023>
Art. N2. Bijlage II. - Voorafgaande kennisgeving bedoeld in artikel 45.
1. Datum van de mededeling : ............................................
2. Volledig adres van de bouwplaats : ...................................
3. Opdrachtgever(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
4. Aard van het bouwwerk : ..............................................
5. Bouwdirectie(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
6. Coordinator(en) inzake veiligheid en gezondheid tijdens de
uitwerkingsfase van het ontwerp van het bouwwerk [naam/namen,
adres(sen) en telefoon- en faxnummer(s)] : ...........................
7. Coordinator(en) inzake veiligheid en gezondheid tijdens de
verwezenlijkingsfase van het bouwwerk [naam/namen, adres(sen)
en telefoon- en faxnummer(s)] : ......................................
8. Vermoedelijke datum van aanvang der werkzaamheden op de
bouwplaats : .........................................................
9. Vermoedelijke duur van de werkzaamheden op de bouwplaats : ...........
10. Vermoedelijk maximumaantal werknemers op de bouwplaats : ............
```

### royal-decree-2001-01-25 p-e0d77b090b8c33697bdc9024 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
11. Gepland aantal ondernemingen en zelfstandigen op de
bouwplaats : ........................................................
12. Identificatie van de reeds geselecteerde ondernemingen : ............
Art. N3. Bijlage III. - Minimumvoorschriften inzake veiligheid en gezondheid van toepassing op bouwplaatsen,
zoals bedoeld in artikel 50.
Art. 1N3. Deel A. - Algemene minimumvoorschriften voor de arbeidsplaatsen op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. De materialen, de outillage en algemeen gesproken elk element dat bij welke verplaatsing dan ook de
veiligheid en gezondheid van de werknemers in gevaar kan brengen, moeten op passende veilige wijze worden
gestabiliseerd.
1. b. De toegang tot elke oppervlakte bestaande uit materialen die onvoldoende weerstand bieden, is slechts
toegestaan indien de benodigde uitrusting of passende middelen worden geleverd om de werkzaamheden op
een veilige manier te verwezenlijken.
2. Installaties voor energiedistributie.
2. a. Deze installaties dienen zodanig te zijn ontworpen en uitgevoerd en te worden gebruikt dat zij geen brand-
of ontploffingsgevaar opleveren en dat personen op afdoende wijze worden beschermd tegen het gevaar van
elektrocutie door directe of indirecte aanraking.
2. b. Bij het ontwerp, de uitvoering en de keuze van het materiaal en de beschermingsvoorzieningen dient
rekening te worden gehouden met de aard en het vermogen van de verdeelde energie, externe invloeden en de
deskundigheid van de personen die tot delen van de installatie toegang hebben.
```

### royal-decree-2001-01-25 p-6db986d0f7574e56e01a3e18 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
§ 3. (...) <KB 2005-01-19/31, art. 39, 004; Inwerkingtreding : 27-01-2005>
Pagina 25 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-7a1aa5793a1454365788ae30 (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
Art. 72. Onze Minister van Werkgelegenheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage I. <KB 2005-01-19/31, art. 40, 004; Inwerkingtreding : 27-01-2005>
Deel A.
Inhoud van het veiligheids- en gezondheidsplan gedefinieerd in artikel 3, 6°.
Afdeling I. - Inhoud bedoeld in artikel 27, § 1.
Het veiligheids- en gezondheidsplan bevat ten minste de volgende elementen :
1° de beschrijving van het te realiseren bouwwerk vanaf het ontwerp tot de volledige verwezenlijking ervan;
2° de beschrijving van de resultaten van de risicoanalyses bedoeld in artikel 3, 6°;
3° de beschrijving van de preventiemaatregelen bedoeld in artikel 3, 6°. Deze beschrijving omvat :
a. het geheel van de preventieregels en -maatregelen, bedoeld in afdeling III van dit deel, die aangepast zijn aan
de kenmerken van het bouwwerk en voortvloeien uit de toepassing van de algemene preventieprincipes;
b. de specifieke maatregelen met betrekking tot de werkzaamheden bedoeld in artikel 26, § 1;
c. de instructies voor de tussenkomende partijen;
4° de raming van de duur van de verwezenlijking van de verschillende werken of werkfasen die tegelijkertijd of
na elkaar plaatsvinden.
5° de lijst met de namen en de adressen van alle opdrachtgevers, bouwdirecties en aannemers, vanaf het
moment dat deze personen bij de bouwplaats betrokken worden;
6° de naam en het adres van de coördinator-ontwerp;
7° de naam en het adres van de coördinator-ver-wezenlijking vanaf het moment van zijn aanstelling.
```

### royal-decree-2001-01-25 p-2b91e3267cedb4991fa4b4d7 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
De inhoud van het veiligheids- en gezondheidsplan wordt aangepast in functie van de volgende elementen :
1° in voorkomend geval, de wijzigingen in verband met de uitvoeringsmodaliteiten, overeengekomen tussen de
tussenkomende partijen, waarvan de weerslag op het welzijn bij het werk dezelfde waarborgen biedt als de
oorspronkelijk in het plan voorziene uitvoeringsmodaliteiten;
2° in voorkomend geval, de opmerkingen van de tussenkomende partijen aan wie de elementen uit het
veiligheids- en gezondheidsplan, die hen aanbelangen, zijn overgemaakt;
3° de stand van de werken;
4° het identificeren van onvoorziene risico's of onvoldoende onderkende gevaren;
5° het optreden of het vertrek van tussenkomende partijen;
6° de eventueel aan het ontwerp of de werken aangebrachte wijzigingen.
Afdeling II. - Inhoud bedoeld in artikel 27, § 2, en artikel 28.
Het veiligheids- en gezondheidsplan bevat ten minste de volgende elementen :
1° de inventarisatie van de risico's bedoeld in artikel 3, 6°;
2° de vastgestelde preventiemaatregelen bedoeld in artikel 3, 6°;
3° de lijst met de namen en de adressen van alle opdrachtgevers, bouwdirecties en aannemers, vanaf het
moment dat deze personen bij de bouwplaats betrokken worden;
4° de naam en het adres van de coördinator-ontwerp;
5° de naam en het adres van de coördinator-verwezenlijking vanaf het moment van zijn aanstelling.
De inhoud van het veiligheids- en gezondheidsplan wordt aangepast in functie van de volgende elementen :
1° in voorkomend geval, de wijzigingen in verband met de uitvoeringsmodaliteiten, overeengekomen tussen de
```

### social-documents-royal-decree-5-1978 p-dd17952e04340ed04357a556 (context by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6. Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
(Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978.) <W 2003-01-24/33, art. 3, 011; Inwerkingtreding : 01-01-2003>
```

### social-documents-royal-decree-5-1978 p-2721b2268f7c34ea0c131f7d (cited by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6bis.<L 2002-08-02/45, art. 110, 010; Inwerkingtreding : 29-08-2002> Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit :
a) het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en opgesteld overeenkomstig de bepalingen van artikel 119.4;
b) het geschrift dat de (beroepsinleverings-overeenkomst) vaststelt bedoeld in artikel 105 van de wet van... en opgesteld overeenkomstig artikel 106 van dezelfde wet. <Erratum, zie B.St. 04.10.2002, p. 45091>
(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)
[1 d) de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;]1
[2 e) de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget.]2 <W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>
----------
(1)<W 2018-03-30/32, art. 16, 017; Inwerkingtreding : 01-01-2018>
(2)<W 2019-03-17/05, art. 16, 019; Inwerkingtreding : 01-03-2019>
Hoofdstuk IIbis. <Ingevoegd bij W 2002-03-05/30, art. 9; Inwerkingtreding : 01-04-2002> Bijzondere reglementering voor werkgevers die in België werknemers [1 detacheren]1.
----------
(1)<W 2020-06-12/05, art. 12, 020; Inwerkingtreding : 30-07-2020>
```

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (cited by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6ter.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgisch grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van dit artikel tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.]1
----------
(1)<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>
```

### social-documents-royal-decree-5-1978 p-b04323817756abfdd55d3f4b (context by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007> De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit.
[1 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (context by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (cited by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### social-documents-royal-decree-5-1978 p-509c0bca5ea367f578f531a9 (context by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 7. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 7, 015; Inwerkingtreding : 01-07-2011>
```

### unemployment-royal-decree-1991 p-0b9ae8025705010d443c2273 (context by lk-9437832d-169e-4b56-a5b8-4f279360bf9e)

```text
Art. 136.De werkloze dateert en ondertekent zijn verklaringen onder de vermelding: "Ik bevestig op mijn eer dat deze aangifte echt en volledig is".
Indien hij niet kan tekenen, worden zijn verklaringen opgetekend door de gemachtigde van zijn uitbetalingsinstelling die de stukken samen met een getuige ondertekent. De werkloze zet een kruisje in de plaats van zijn handtekening.
[2 Ter uitvoering van artikel 9, tweede lid, van het Handvest bezorgt de uitbetalingsinstelling aan de werkloze die, ofwel zich persoonlijk aanmeldt voor de indiening van een uitkeringsaanvraag of voor de aangifte van een wijzigende gebeurtenis, ofwel in toepassing van artikel 138bis, § 2, stukken overmaakt door middel van een elektronische techniek, een ontvangstbewijs, in de vorm van een papieren formulier of van een elektronisch bericht, waarvan de inhoud door de Rijksdienst wordt goedgekeurd. Dit ontvangstbewijs vermeldt :
1° de stukken die hij heeft ingediend of die hij ter plaatse heeft ondertekend;
2° de toepasselijke indieningsprocedure en -termijnen;
3° de termijn waarbinnen de controlekaart en de verantwoordingsstukken ingediend moeten worden of waarbinnen de elektronische bevestiging bedoeld in artikel 71ter, § 2, moet gebeuren, ten einde de uitkering voor een beschouwde maand te bekomen.]2
De uitbetalingsinstelling moet evenwel geen ontvangstbewijs afgeven indien de aangifte geschiedt op een formulier waarvan de werkloze een dubbel ontvangt.) <KB 1999-04-30/32, art. 6, 083; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2014-08-23/08, art. 3, 234; Inwerkingtreding : 20-09-2014>
(2)<KB 2017-01-20/13, art. 1, 258; Inwerkingtreding : 08-02-2017>
```

### unemployment-royal-decree-1991 p-03f9c371ff57b0670446cdde (cited by lk-9437832d-169e-4b56-a5b8-4f279360bf9e)

```text
Art. 137.§ 1. De werkgever overhandigt uit eigen beweging:
1° (een "werkloosheidsbewijs", aan de werknemer wiens arbeidsovereenkomst, niet bedoeld in artikel 79, § 4, een einde heeft genomen, uiterlijk de laatste arbeidsdag;) <KB 1999-06-13/48, art. 5, 085; Inwerkingtreding : 01-01-2000>
2° (aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28, 1°, 49, [3 50, 51 of 77/4]3 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten of van artikel 5 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
c) in de gevallen (bedoeld in artikel 133, § 1, 4°, a), b) en c) [8 ...]8 een tweede exemplaar van het " bewijs van tijdelijke werkloosheid ", vermeldend de gegevens vereist voor de uitkeringsaanvraag;) <KB 2004-06-22/31, art. 10, 1°, 134; Inwerkingtreding : 01-01-2004> <KB 2006-09-24/46, art. 3, a), 157; Inwerkingtreding : 01-10-2006>
3° (en "prestatiestaat" aan de werknemer die het in § 2, 1° vermelde "werkloosheidsbewijs voor de inactiviteitsuren" heeft gevraagd en gerichtigd is op uitkerringen na het verstrijken van iedere maand.) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993>
4° [4 aan de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, het "bewijs van aanvang van een tewerkstelling met activeringsuitkeringen", bij de aanvang van de tewerkstelling; dit document bevat eveneens de verklaring van de werkgever bedoeld in artikel 152quater, § 7";] (Erratum, zie B.St. 30-03-2017, p. 42699);]4
5°[4 aan de werknemer bedoeld in 4°, het "activeringsvergoedingsbewijs", na het verstrijken van elke kalendermaand. Dit bewijs vervangt de controlekaart voor de toepassing van artikel 160;]4
6° [9 aan de werknemer bedoeld in artikel 71bis, § 5, een "prestatiestaat", na het verstrijken van elke kalendermaand.]9
7° (...) <KB 2004-06-22/31, art. 10, 2°, 134; Inwerkingtreding : 01-01-2004>
[5 In afwijking van het eerste lid, 1°, is de werkgever er niet toe gehouden het "werkloosheidsbewijs" te overhandigen aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen en een nieuwe arbeidsovereenkomst wordt gesloten bij dezelfde werkgever, zonder dat er een onderbreking is tussen de twee arbeidsovereenkomsten.
Voor de toepassing van het tweede lid wordt verstaan onder "ononderbroken opeenvolgende deeltijdse tewerkstellingen", een deeltijdse tewerkstelling op basis van meerdere arbeidsovereenkomsten bij dezelfde werkgever, die slechts worden onderbroken door een weekend, een feestdag of een compenserende rustdag en waarbij de factor S bedoeld in artikel 99, eerste lid, 2°, identiek is voor elk van deze arbeidsovereenkomsten.]5
§ 2. De werkgever overhandigt op verzoek van de werknemer:
1° (een "werkloosheidsbewijs voor de inactiviteitsuren", aan (...) de deeltijdse werknemer [2 ...]2 wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt en bij iedere verlaging van de overeengekomen arbeidsduur;) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993> <KB 1995-11-22/31, art. 43, 051; Inwerkingtreding : 01-01-1996>
2° een "arbeidsbewijs" betreffende de tewerkstellingsperiode;
[6 2°bis in de situatie bedoeld in § 1, tweede lid, een "werkloosheidsbewijs" aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen, wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen zoals bedoeld in § 1, derde lid.]6
3° (aan de werknemer [8 ...]8 wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
```

### unemployment-royal-decree-1991 p-fa5594792b199fce636e992f (context by lk-9437832d-169e-4b56-a5b8-4f279360bf9e)

```text
c) [8 in de gevallen bedoeld in artikel 133, § 1, 4°, a), b) en c), voor de maand waarin de werkloosheid ingevolge staking of lock-out een aanvang kent, een tweede exemplaar van het "bewijs van tijdelijke werkloosheid", vermeldend de gegevens vereist voor de uitkeringsaanvraag;]8
(4° een "bewijs van jeugdvakantie" aan de jonge werknemer bedoeld (in artikel 78bis, § 1), die aanspraak maakt op de jeugdvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de jongere in het vakantiejaar voor het eerst jeugdvakantiedagen neemt;) <KB 2001-06-13/31, art. 9, 096; Inwerkingtreding : 01-01-2001> <AR 2007-01-24/32, art. 7, 160; Inwerkingtreding : 01-01-2007>
(5° een "bewijs van seniorvakantie" aan de werknemer bedoeld in artikel 78bis, § 2, die aanspraak maakt op de seniorvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de werknemer in het vakantiejaar voor het eerst seniorvakantiedagen neemt.) <AR 2007-01-24/32, art. 6, 160; Inwerkingtreding : 01-01-2007>
§ 3. [11 ...]11
[3 Voor de leerling bedoeld in artikel 27, 2°, c, dient de werkgever de formaliteiten na te leven inzake aangifte van de tijdelijke werkloosheid, toepasbaar in geval van schorsing van de arbeidsovereenkomst.]3
(§ 4. [11 ...]11
[3 § 5. Voor de toepassing van de vorige paragrafen alsook voor de toepassing van de uitvoeringsbepalingen genomen krachtens de vorige paragrafen, wordt de leerling bedoeld in artikel 27, 2°, c, van wie de overeenkomst wordt geschorst omwille van gelijkaardige redenen als deze voorzien in deze bepalingen, gelijkgesteld met een werknemer.]3
[8 § 6. De werkgever is er toe gehouden de tijdelijke werkloosheid die het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out, mee te delen aan de Rijksdienst.
De mededeling vermeldt inzonderheid de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werknemer die werkloos is zonder loon ten gevolge van een staking of een lock-out en die overeenkomstig § 2, 3°, de werkgever verzocht heeft een controleformulier te ontvangen;
3° de eerste dag, niet gedekt door loon, waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de omschrijving en de aard van de staking of lock-out;
6° het feit of de werknemer behoort tot de stakende eenheid en tewerkgesteld is in de stakende eenheid;
7° in voorkomend geval, de omstandigheden waardoor het voor de werknemer onmogelijk is om de arbeidsovereenkomst uit te voeren.
De mededeling wordt verricht op elektronische wijze, gebruik makend van het daartoe door het beheerscomité vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling gebeurt door het invullen van een elektronisch formulier, dat beschikbaar wordt gesteld via het in het vorig lid bedoelde elektronisch adres, en waarvan de inhoud door het beheerscomité wordt vastgesteld of, vanaf het tijdstip waarop het beheerscomité deze techniek voorziet, door transmissie van de betreffende gegevens via een gegevensbestand.
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
In afwijking van het derde lid, kan de mededeling gebeuren bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
```

### unemployment-royal-decree-1991 p-dd58af1c800a99713784ece4 (context by lk-9437832d-169e-4b56-a5b8-4f279360bf9e)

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
Dossiernummer : 1991112550
Naar boven
Naar boven
```

### unemployment-royal-decree-1991 p-d7eaf4da05e9ae92efb99919 (cited by lk-9437832d-169e-4b56-a5b8-4f279360bf9e)

```text
Titel
1991013192
25 NOVEMBER 1991. - Koninklijk besluit houdende de werkloosheidsreglementering. (NOTA : Raadpleging van vroegere versies vanaf 10-06-1992 en tekstbijwerking tot 14-10-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 31 december 1991
Nummer: 1991013192
bladzijde: 29888
Dossiernummer: 1991-11-25/50
Inwerkingtreding : 1 juni 1992
Erratum :Publicatie van 13 maart 1992, nummer 1992012137, bladzijde 5356, Errata
Deze tekst heeft de volgende teksten gewijzigd:
1984012515 1984012516 1986012529 1989012036 1989012186 1963122002 1991013192
334 gearchiveerde versies
469 uitvoeringbesluiten
```

### unemployment-royal-decree-1991 p-82c473858e35f16dc6c103e9 (context by lk-9437832d-169e-4b56-a5b8-4f279360bf9e)

```text
Inhoudstafel
TITEL I. - Organisatie en werking van de Rijksdienst voor Arbeidsvoorziening en de uitbetalingsinstellingen.
HOOFDSTUK I. - De Rijksdienst voor Arbeidsvoorziening.
Afdeling 1. - Begripsomschrijvingen.
```

### work-rules-act-1965 p-d4815a8e7abd01dc64bde7ef (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 19bis. <Ingevoegd bij W 2002-12-18/55, art. 8; Inwerkingtreding : 01-07-2003> De artikelen 16 tot 19 van deze wet zijn niet van toepassing op de openbare diensten die, voor de inwerkingtreding van deze bepaling, niet onder het toepassingsgebied van deze wet vielen.
HOOFDSTUK V. _ Toezicht.
```

### work-rules-act-1965 p-31e57246bfbaa2fb6c9b5461 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 20. De werkgevers, met uitzondering van de in artikel 1, tweede lid, 2°, bedoelde personen, moeten zich gedragen naar de bepalingen van de besluiten genomen ter uitvoering van de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd.
De Koning kan het geheel of een deel van de bepalingen van de voormelde wet van 26 januari 1951 en van de uitvoeringsbesluiten ervan toepasselijk verklaren op de bij artikel 1, tweede lid, 2°, bedoelde personen.
```

### work-rules-act-1965 p-b9ff50085f0fa30dab25dcf8 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 21.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 46, 022; Inwerkingtreding : 01-07-2011>
```

### work-rules-act-1965 p-6a7a4f978232dbe7be3e3bc8 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Tekst
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-d1bcc3a4e4236332f1665a9b (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die onder 1° genoemde personen tewerkstellen.
----------
(1)<W 2018-07-18/03, art. 37, 026; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>
```

### work-rules-act-1965 p-86bb215dad2be0dd37caae26 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 2. Deze wet is niet van toepassing op:
1° (de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie); <W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>
2° de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;
4° het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;
5° de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen.
(6° werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.) <W 1999-04-07/32, art. 22, 012; Inwerkingtreding : 01-01-2000>
```

### social-documents-royal-decree-5-1978 p-b539033fb1c01142218d726c (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 27. <wijzigingsbepaling>
Hoofdstuk VI_ Slotbepalingen.
```

### social-documents-royal-decree-5-1978 p-aa45be5e7bc2b99f351ce4cf (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 28. Onverminderd de overgangsbepalingen door de Koning vast te stellen, worden opgeheven:
1° de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953;
2° de wet tot vaststelling van het statuut van het Nationaal Comité voor de huisarbeid;
3° <Opheffingsbepaling>
```

### social-documents-royal-decree-5-1978 p-638e420579de95affb304683 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 29. Dit besluit treedt in werking op een door de Koning vast te stellen datum, met uitzondering van de secties I en III van hoofdstuk V evenals van artikel 17 die in werking treden de tiende dag nadat dit besluit in het "Belgisch Staatsblad" is bekendgemaakt.
De Koning kan verschillende data vaststellen voor bepaalde categorieën van personen waarvoor dit besluit geldt.
```

### social-documents-royal-decree-1980 p-eec69824dbb5009ec0310eab (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 25.<KB 2002-11-29/36, art. 3, 008; Inwerkingtreding : 01-09-2002> De werkgever bewaart gedurende vijf jaar (het algemeen personeelsregister en het speciaal personeelsregister), de speciale personeelsregisters, de individuele rekeningen en de bijlagen ervan, de overeenkomsten voor tewerkstelling van studenten, de overeenkomsten voor tewerkstelling van huisarbeiders [1 , de overeenkomst over de mobiliteitsvergoeding met toepassing van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, de overeenkomst over het mobiliteitsbudget met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget]1 en de beroepsinlevingsovereenkomsten. <KB 2003-02-25/31, art. 8, 009; Inwerkingtreding : 01-01-2003>
----------
(1)<KB 2019-07-17/01, art. 6, 011; Inwerkingtreding : 08-08-2019>
HOOFDSTUK IV. - ALGEMENE EN SLOTBEPALINGEN.
```

### social-documents-royal-decree-1980 p-6ca1a3c2c354e1c67e6105f7 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 26. De sociale documenten voorgeschreven door de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953, worden bewaard overeenkomstig de bepalingen van dit besluit.
```

### social-documents-royal-decree-1980 p-57894018f1b8f2749a9ebef5 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 27. Opgeheven worden:
1° het koninklijk besluit van 12 november 1952 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving opgelegd is, gewijzigd bij het koninklijk besluit van 14 oktober 1953;
2° het koninklijk besluit van 15 juli 1935 gegeven in uitvoering van artikel 29 van de wet van 10 februari 1934 houdende regeling van het thuiswerk op gebied van lonen en hygiëne.
```

### social-documents-royal-decree-1980 p-b10bd71e4c05ee71492e0706 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 28. Het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, treedt in werking op 1 januari 1981, met uitzondering van artikel 4, § 2 dat op een later te bepalen datum in werking zal treden, en van de secties 1 en 3 van hoofdstuk V, evenals van artikel 17 die reeds in werking zijn getreden.
```

### social-documents-royal-decree-1980 p-38c54ecee3019747ef76cacb (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 29. Dit besluit treedt in werking op 1 januari 1981.
```

### social-documents-royal-decree-5-1978 p-3279ad10bc169c6ffa105c02 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 26. <wijzigingsbepaling>
```

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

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
Dossiernummer : 1965040801
Naar boven
Naar boven
```

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Titel
1965040816
8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen. (NOTA : Raadpleging van vroegere versies vanaf 01-09-1981 en tekstbijwerking tot 01-06-2026)
Publicatie: 5 mei 1965
Nummer: 1965040816
bladzijde: 5064
Dossiernummer: 1965-04-08/01
Inwerkingtreding : 1 juni 1965
31 gearchiveerde versies
33 uitvoeringbesluiten
```

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### social-documents-royal-decree-5-1978 p-ec874f21bc42eb6baa4901f7 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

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
Dossiernummer : 1978102301
Naar boven
Naar boven
```

### social-documents-royal-decree-5-1978 p-e13a2ba62fd61918ac4d298c (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Titel
1978102310
23 OKTOBER 1978. - Koninklijk besluit nr. 5 betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 08-07-1989 en tekstbijwerking tot 11-07-2022)
Publicatie: 2 december 1978
Nummer: 1978102310
bladzijde: 14952
Dossiernummer: 1978-10-23/01
Inwerkingtreding : 1 januari 1981
22 gearchiveerde versies
60 uitvoeringbesluiten
```

### social-documents-royal-decree-5-1978 p-069be02c28ce966915df1223 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Inhoudstafel
Hoofdstuk I_ Toepassingsgebied.
```

### social-documents-royal-decree-1980 p-c6bd5646771da688815732d0 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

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
Dossiernummer : 1980080803
Naar boven
Naar boven
```

### social-documents-royal-decree-1980 p-8bd00c99e7c3224928aa26aa (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Titel
1980080803
8 AUGUSTUS 1980. - Koninklijk besluit betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 11-02-1984 en tekstbijwerking tot 29-07-2019)
Publicatie: 27 augustus 1980
Nummer: 1980080803
bladzijde: 9863
Dossiernummer: 1980-08-08/03
Inwerkingtreding : 1 januari 1981
Erratum :Publicatie van 10 juni 1981, nummer 1981000890, bladzijde 7447
Erratum: Publicatie van 10 juni 1981, nummer 1981000922, bladzijde 7698, ERRATA
10 gearchiveerde versies
7 uitvoeringbesluiten
```

### social-documents-royal-decree-1980 p-c0bdcd2d89b2875967968ffe (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Inhoudstafel
HOOFDSTUK I. - INLEIDENDE BEPALINGEN.
```

