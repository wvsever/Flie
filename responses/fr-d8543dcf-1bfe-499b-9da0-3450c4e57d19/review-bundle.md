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
  "seconds": 9.5,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 }
]
```

## lk-b381ba07-d1af-448c-9fe0-e15c7f169a14

- inputSha256: `14379283d61e25c72745df9af89e6b5e1fffbdc69adc30a8de165d590225ef4f`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-fd9a290e39acb66cf66f57fe (context), annual-holidays-royal-decree-1967/p-56987bf24b6df849c53404e2 (cited), annual-holidays-royal-decree-1967/p-095f7ad0064a182bc2470f9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b381ba07-d1af-448c-9fe0-e15c7f169a14","kind":"financial","title":"Royal decree 30 March 1967 art. 49: a manual worker who became white-collar in the service year: employer pays simple holiday pay less a flat 90% of the gross daily wage of the holiday month (or an actual deduction per holiday day) and double holiday pay less the gross double holiday pay the holiday fund paid","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"<KB 2023-09-28/06, art. 3, 064; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"The employer of a white-collar worker who worked as a manual worker during the holiday service year.","evidenceIds":["e1"]},"action":{"text":"Pays simple holiday pay less a flat amount of 90% of the gross daily wage of the month in which the white-collar worker takes the holiday, and double holiday pay computed under arts. 38 or 39 less the gross double holiday pay already paid by the holiday fund; both after the art. 15 withholding.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The deduction may not exceed what the employer would have owed if the work had been done as a white-collar worker in its service.","evidenceIds":["e3"]},{"text":"At the white-collar worker's request, the employer explains in detail, in an understandable overview through the most suitable channel, the calculation method applied and the settlement rules.","evidenceIds":["e6"]},{"text":"Simple holiday pay overpaid by the employer is treated as an advance in money within the meaning of art. 23 of the Act of 12 April 1965 on the protection of workers' pay.","evidenceIds":["e7"]}],"exceptions":[{"text":"The flat calculation does not affect the employer's right to apply an actual deduction per holiday day instead (art. 49, fifth paragraph).","evidenceIds":["e5"]}],"timing":[{"text":"Corrections in December of the holiday year or at the earliest at the end of the contract.","evidenceIds":["e4"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Relevant to construction when a manual worker becomes a foreman or site manager under a white-collar contract during a year. The art. 15 withholding (1%) referred to is outside this passage. The present wording replaced the earlier art. 49 by art. 3 of the royal decree of 28 September 2023, in force 1 January 2023 (Justel annotation; amending decree archived as holiday-royal-decree-2023-09-28). Flie should record the date of a change of worker category so payroll can apply this (product inference).","Second-reader check 2026-12-08: limitation corrected. Art. 49 was not inserted in 2023: art. 3 of the archived amending decree of 28 September 2023 says the article 'wordt vervangen' (is replaced). No claim changed; both deductions apply 'after the withholding of art. 15', which the action does not repeat.","LR5 improvement 2026-12-11: art. 49 (as replaced by the royal decree of 28 September 2023) read in full; its seven paragraphs are simple pay, double pay, cap, December corrections, actual per-day deduction, explanation on request and overpayment as advance. The title no longer says simple pay is reduced by what the holiday fund paid: the first paragraph sets a flat 90% of the gross daily wage of the holiday month, and only double pay is net of what the fund paid. The fifth paragraph's option of an actual deduction per holiday day was added as an exception, and the sixth and seventh paragraphs as conditions (evidence e5 to e7). The art. 15 withholding is now named in the action; its amount stays outside this passage. Which method the employer uses is its own choice; the decree states no default between them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 49. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c28773bf-b4c0-4074-908a-1e727e6f1a4c

- inputSha256: `8e55fb3bf8f4216e21449bf7dd5a35cd00e6696727a4b8f508bdd67d4ab813cd`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-135c3e974ac2e183399bf239 (context), annual-holidays-royal-decree-1967/p-46c9d4c76411604e6b0e3a45 (cited), annual-holidays-royal-decree-1967/p-8f506f21ea7fc793579fdd96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c28773bf-b4c0-4074-908a-1e727e6f1a4c","kind":"obligation","title":"Royal decree 30 March 1967 art. 5: employers transmit holiday-fund statements to the social security collection institution within the prescribed periods","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-46c9d4c76411604e6b0e3a45","quote":"De werkgevers zijn verplicht binnen de voorgeschreven termijnen, de staten die bestemd zijn voor de vakantiefondsen over te maken aan de instelling die belast is met het innen en invorderen van de sociale zekerheidsbijdragen."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-46c9d4c76411604e6b0e3a45","quote":"stuurt de inhoud van deze staten door aan de Rijksdienst voor jaarlijkse vakantie volgens de in gemeenschappelijk overleg bepaalde modaliteiten. Laatstgenoemde instelling staat in voor de verdeling onder de verschillende vakantiefondsen."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-46c9d4c76411604e6b0e3a45","quote":"<KB 1989-12-07/32, art. 1, 011; Inwerkingtreding : 01-01-1990>"}],"actor":{"text":"Employers (of manual workers, title II).","evidenceIds":["e1"]},"action":{"text":"Must transmit the statements intended for the holiday funds to the institution collecting social security contributions within the prescribed periods.","evidenceIds":["e1"]},"conditions":[{"text":"The collecting institution forwards the content to the National Annual Holiday Office (RJV), which distributes it among the holiday funds.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The 'prescribed periods' are not stated in this passage. In current practice these statements are understood to be part of the quarterly social security declaration (DmfA) to the RSZ/ONSS, but that was not verified in this archive. Flie does not file declarations; at most it supplies a payroll export from which a payroll provider prepares them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1990-01-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0

- inputSha256: `3eaeba5991594fe29a2773e9be569078a41b085533aa61061b8ca8406ac0e205`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-66e47600710f8dc80112f348 (context), annual-holidays-royal-decree-1967/p-4d53e69ddffc509797be0be9 (cited), annual-holidays-royal-decree-1967/p-e1c8a0f79c94a6128df858a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0","kind":"definition","title":"Royal decree 30 March 1967 art. 61: days assimilated to actual work for the length of a white-collar worker's holiday","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4d53e69ddffc509797be0be9","quote":"Voor de berekening van de duur van de vakantie worden met effectief gewerkte dagen gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld met effectieve dagen worden gelijkgesteld, bij toepassing van artikel 41 tot 44, alsmede de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4d53e69ddffc509797be0be9","quote":"de dagen van aanvullende vakantie bedoeld in artikelen 37undecies en 62quinquies]1 en de dagen van de jaarlijkse vakantie."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4d53e69ddffc509797be0be9","quote":"<KB 2013-08-30/31, art. 8, 051; Inwerkingtreding : 01-04-2012>"}],"actor":{"text":"White-collar workers (title III, chapter II).","evidenceIds":["e1"]},"action":{"text":"For the length of holiday, the following count as days actually worked: days assimilated for holiday pay under arts. 41 to 44, paid public holidays, supplementary holiday days and annual holiday days.","evidenceIds":["e1","e2"]},"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","The corresponding manual-worker rule is art. 36, which counts construction catch-up rest days and working-time-reduction rest days as normal work days for holiday length; it is recorded in the proposition on art. 3 (lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf), not here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-04-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 61. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f5c99bb7-c589-4512-a9a2-9de865c8881c

- inputSha256: `d5437421a165b1866bfcabd71bd62b2982da1008b339a9dc0f3935cf68b67e1e`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-7d6747837059091324eb5b5f (context), annual-holidays-royal-decree-1967/p-ac12092e720cf7628d87a75d (cited), annual-holidays-royal-decree-1967/p-d8a3df87a90e91d87bb53f14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5c99bb7-c589-4512-a9a2-9de865c8881c","kind":"financial","title":"Royal decree 30 March 1967 art. 62ter: white-collar supplementary holiday pay is deducted from later double holiday pay in the following year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"Het vakantiegeld bedoeld in artikel 62bis komt in mindering van latere uitbetalingen van vakantiegeld bedoeld in artikel 38, 2"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>"}],"actor":{"text":"The employer of a white-collar worker who took supplementary holiday.","evidenceIds":["e1"]},"action":{"text":"Deducts the supplementary holiday pay (art. 62bis) from later payments of the holiday supplement under art. 38, 2° (double holiday pay).","evidenceIds":["e1"]},"timing":[{"text":"From the holiday pay of the year following the supplementary holiday, or from departure holiday pay under art. 46 where applicable.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","Art. 62bis (amount of supplementary holiday pay) was not in the package. Implements the financing mechanism of art. 17bis of the coordinated laws."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-04-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 62ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540

- inputSha256: `2903d7274efe66123c8a6864355cccf88097963f0ce09139a1fb67edf4deef79`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-580ccf2ae5512c0da658a840 (context), annual-holidays-royal-decree-1967/p-0fb7dea9cf960da2579317a2 (cited), annual-holidays-royal-decree-1967/p-1a6b6819cf7134e8e15dd991 (context), annual-holidays-royal-decree-1967/p-2eab88619d728cb8ad2b025c (context), annual-holidays-royal-decree-1967/p-9759009819ed6f980576a331 (cited), annual-holidays-royal-decree-1967/p-91aeb853771936596915b0a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540","kind":"obligation","title":"Royal decree 30 March 1967 art. 63: who sets holiday dates and their split (joint committee, then works council, then employer with union delegation or workers, then individual agreement)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"De paritaire comit"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"s kunnen beslissingen treffen omtrent de datum van de vakantie en de eventuele verdeling ervan. De Minister van Sociale Voorzorg moet ten laatste op 31 december van het jaar dat datgene voorafgaat waarin de vakantie moet worden genomen, over deze beslissingen worden ingelicht."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"Indien het paritair comit"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"zijn beslissing op genoemde datum niet heeft meegedeeld, mag de ondernemingsraad omtrent ditzelfde object beslissingen treffen. Bij ontstentenis van ondernemingsraad of indien de ondernemingsraad geen beslissing heeft getroffen mogen de regelingen op het vlak van de onderneming getroffen worden tussen de werkgever eendeels en de syndicale afvaardiging anderdeels of bij ontstentenis van deze laatste, de werknemers."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"Indien op deze verschillende vlakken geen beslissing wordt genomen, worden de regelingen getroffen bij individueel akkoord tussen de werkgever en de werknemer."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-9759009819ed6f980576a331","quote":"Inwerkingtreding : 1 januari 1967"}],"actor":{"text":"Joint committees; failing them, the works council; failing that, the employer with the union delegation or, absent one, the workers; failing all, employer and worker individually.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"May decide the date of the holiday and its possible split (collective holiday).","evidenceIds":["e2"]},"conditions":[{"text":"The works council may decide only if the joint committee has not communicated a decision by the deadline; company-level arrangements apply where there is no works council or it has not decided.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"If no decision is taken at any of these levels, holiday dates are set by individual agreement between employer and worker.","evidenceIds":["e5"]}],"timing":[{"text":"The Minister must be informed of joint-committee decisions by 31 December of the year preceding the holiday year.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Construction context: Flie's legal-sources notes say the PC 124 decision fixing building holiday dates for 2027 was not found and an unofficial page calls the dates recommendations; whether the construction joint committee's dates bind a given company was not verified. Rules of art. 64 apply to both collective and individual arrangements. For Flie, collective holiday periods would be an administrator-configured company calendar, not a legal block (product inference)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1967-01-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 63."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e5a82fcf-b442-4590-aa33-4793d119ba12

- inputSha256: `ec3630644813e9401f6dfd3697bc45a087b39271b37f674837727894a87973aa`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-0fb7dea9cf960da2579317a2 (context), annual-holidays-royal-decree-1967/p-1a6b6819cf7134e8e15dd991 (cited), annual-holidays-royal-decree-1967/p-58dd5f4cd45ca801a01a3195 (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context), holiday-royal-decree-2023-02-08/p-3ba68999a18ed681f3c94aa4 (context), holiday-royal-decree-2023-02-08/p-8c8f35b9325a2c93726cf182 (cited), holiday-royal-decree-2023-02-08/p-11ea138eab78a56504ae4a5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5a82fcf-b442-4590-aa33-4793d119ba12","kind":"deadline","title":"Royal decree 30 March 1967 art. 64, 1°/1: holiday not taken because of illness, accident, maternity, birth, adoption, foster or prophylactic leave must be taken within 24 months after the end of the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"onverminderd de bepaling onder 1"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"moet de nog op te nemen vakantie ingevolge "},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"n der oorzaken van de schorsingen voorzien in de artikelen 16, 1"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;]2"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"(2)<KB 2023-02-08/08, art. 5, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e6","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"<KB 2023-02-08/08, art. 5, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e8","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-8c8f35b9325a2c93726cf182","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"Workers (manual or white-collar) who could not take holiday because of a suspension cause listed in arts. 16 or 41.","evidenceIds":["e2","e3"]},"action":{"text":"The remaining holiday must be taken within twenty-four months after the end of the holiday year to which it relates.","evidenceIds":["e4"]},"conditions":[{"text":"Only for the listed suspension causes (by reference to art. 16, 1° to 4°, 15°, 18°, 19°, 22°, 24° and art. 41 equivalents: work accident or occupational disease, other accident or illness, maternity rest, paternity leave, prophylactic leave, birth and adoption leave, foster-care and foster-parent leave).","evidenceIds":["e3"]}],"exceptions":[{"text":"Without prejudice to the general rule in 1° (holiday within twelve months after the service year).","evidenceIds":["e1"]}],"timing":[{"text":"Twenty-four months after the end of the holiday year to which the days relate. Inserted by the royal decree of 8 February 2023 (Justel annotation: in force 1 January 2023); under art. 9 of that decree it has effect from 1 January 2023 and applies for the first time to holiday year 2024 (holiday service year 2023), so days of holiday year 2023 are not carried over under this rule; days of holiday year 2024 must be taken by the end of 2026.","evidenceIds":["e4","e5","e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The mapping from article items to causes is based on art. 16 read in the archive and Flie's legal-sources notes on the royal decree of 8 February 2023 (separate source, not cited here); possible overlap with propositions on that source should be checked by the reviewer. For manual construction workers, payment of carried-over holiday by the holiday fund was not verified. Flie's holiday balance view would need to keep carried-over days per year of origin (product inference).","Second-reader check 2026-12-08: title corrected from 'may be taken' to 'must be taken': the text says 'moet ... worden opgenomen in de vierentwintig maanden', as the action already stated. No other change.","LR5 improvement 2026-12-11: timing now cites art. 9 of the royal decree of 8 February 2023 (e6): the 24-month carry-over first applies to holiday year 2024, holiday service year 2023, not to holiday year 2023. Related rules inserted by the same decree (art. 66, b), right kept even with collective holiday; art. 67bis, white-collar holiday pay for carried-over days by 31 December of the holiday year) are noted but not claimed here. Formal review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 64, Art. 9. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-55e520df-e7c9-4dfb-baa9-4d809f04534d

- inputSha256: `794555659d2fe6c6679e49e4130589d8331352fe0610b4655da42e463d615a10`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-84b213d8ea46f93aac0dadcf (context), annual-holidays-royal-decree-1967/p-86ae03a30f4919ad89c83615 (cited), annual-holidays-royal-decree-1967/p-34f77c9d099b8444c508206e (context), annual-holidays-royal-decree-1967/p-2eab88619d728cb8ad2b025c (context), annual-holidays-royal-decree-1967/p-9759009819ed6f980576a331 (cited), annual-holidays-royal-decree-1967/p-91aeb853771936596915b0a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55e520df-e7c9-4dfb-baa9-4d809f04534d","kind":"obligation","title":"Royal decree 30 March 1967 art. 72: employer must name its holiday fund in the work rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-86ae03a30f4919ad89c83615","quote":"De werkgever is verplicht in zijn arbeidsreglement de benaming van het vakantiefonds waarbij hij aangesloten is te vermelden."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-9759009819ed6f980576a331","quote":"Inwerkingtreding : 1 januari 1967"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Must state in its work rules (arbeidsreglement) the name of the holiday fund to which it is affiliated.","evidenceIds":["e1"]},"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","For construction employers the fund is understood to be the construction sector's special holiday fund; not verified in this archive. Flie could hold this as a company setting shown with the work rules, but the work rules themselves are outside Flie's scope (product inference)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1967-01-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-03ea1704-403a-4a01-a5a0-d98df80867da

- inputSha256: `ae5c0387e29af2b1639f51715d67c5d07d25359ac56ae96b42bc5362c8858434`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-7369491d43cda0a5e5d451d5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-315c51ec6cab8ff62f0daab3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-94209ac941dae1ea04ef90b7 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b71187adbaffdb127bcf4121 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-60b78326c55fad5a9e8590ab (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f75ff931aeaab6924f4fc05a (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-746fca20efb77037e88be0e6 (context), wellbeing-at-work-code-2017/p-d4673e9953f63912e2780462 (cited), wellbeing-at-work-code-2017/p-68cf8520ac43b9878181fc89 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03ea1704-403a-4a01-a5a0-d98df80867da","kind":"obligation","title":"In a hermetically sealed asbestos zone no worker may work more than two hours without interruption unless the occupational physician advises favourably on well-defined conditions; working time is organised on the basis of a risk analysis with breaks against physical strain, and visual and auditory contact with someone outside the zone must always be possible (Codex annex VI.3-4, point 3 and 4, replaced by royal decree of 19 December 2025, annex II)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken."},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt."},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk."},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk."},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-60b78326c55fad5a9e8590ab","quote":"2.3.20 Organisatie van de arbeidstijd Beschrijving van de maatregelen i.v.m. de organisatie van de arbeidstijd, met name in functie van de fysische belasting, schriftelijk advies van de preventieadviseur-arbeidsarts, controles. S"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4673e9953f63912e2780462","quote":"De werkgever organiseert de arbeidstijd volgens de bepalingen van bijlage VI.3-4, 3, na voorafgaand advies van het Comit"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers work in a hermetically sealed asbestos zone.","evidenceIds":["e1","e3","e9"]},"action":{"text":"Organises working time on the basis of a risk analysis of the particular conditions, lets no worker work more than two hours without interruption in the zone, and builds in breaks to avoid strain; visual contact (windows or cameras) and auditory contact with a person outside the zone are possible at all times.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"The employer organises the working time after prior advice of the Committee for prevention and protection at work (Codex art. VI.3-66).","evidenceIds":["e9"]},{"text":"Recognised companies document their working-time measures, including the occupational physician's written advice, in the technical referential kept at the head office.","evidenceIds":["e7"]}],"exceptions":[{"text":"Longer periods are allowed under well-defined conditions with the favourable advice of the prevention adviser-occupational physician.","evidenceIds":["e4"]}],"timing":[{"text":"In force from 22 December 2025.","evidenceIds":["e8"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Art. VI.3-66 is read from the archived consolidated Codex (wellbeing-at-work-code-2017); it refers to annex VI.3-4, point 3, for the rule itself.","Relevance for Flie: a time record could show continuous periods in a zone, but Flie does not track zone entries and must not add worker-screen steps by default; continuous location tracking is out of scope.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e10","e11"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 65, Art. 64, Art. VI.3-66."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3f2939f6-96f3-4e51-894a-1451b3282d8d

- inputSha256: `ffe143426f3702fab472ee9b45e4f60bc1812358e30b28ec6e8501ff8a1fde22`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "3ba1ca735b8adc94db1f04d0481f7dc485d36b8a01ec0f4a77fde7a9b273a511"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-14b82c705a9619f2b4d14511 (cited), civil-code-book-6-extracontractual-liability-2024/p-b69d524c23a6890f49b0a568 (cited), civil-code-book-6-extracontractual-liability-2024/p-c80d4a0404880fcc02827137 (cited), civil-code-book-6-extracontractual-liability-2024/p-24e83ade47b98628b706335a (cited), civil-code-book-6-extracontractual-liability-2024/p-a11c78fba16677e765ec1000 (cited), civil-code-book-6-extracontractual-liability-2024/p-d8905a30fe264c5530272ffc (context), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (context), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (cited), employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context), civil-code-book-6-extracontractual-liability-2024/p-c12be7c6df30225ad66203a0 (context), civil-code-book-6-extracontractual-liability-2024/p-85177db561baa04e1858b5e6 (cited), civil-code-book-6-extracontractual-liability-2024/p-d63b41ef1d9c9dbb31a1cc4c (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f2939f6-96f3-4e51-894a-1451b3282d8d","kind":"definition","title":"Fault-based extracontractual liability and its exclusion grounds (Civil Code arts. 6.5-6.8): everyone is liable for damage caused to another by their fault, which is a breach of a statutory rule of conduct or of the general duty of care of a prudent and reasonable person in the same circumstances, assessed among others by the requirements of good craftsmanship and good professional practice; there is no liability for fault under force majeure (impossibility to comply with the rule, unless due to one's own fault) or other listed grounds such as invincible error, acting on a command of law or authority unless manifestly unlawful, or valid consent of the injured party","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-b69d524c23a6890f49b0a568","quote":"Eenieder is aansprakelijk voor de schade die hij door zijn fout aan een ander veroorzaakt."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-c80d4a0404880fcc02827137","quote":"De fout bestaat uit de schending van een wettelijke regel die een bepaald gedrag oplegt of verbiedt of van de algemene zorgvuldigheidsnorm die geldt in het maatschappelijk verkeer."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-c80d4a0404880fcc02827137","quote":"De algemene zorgvuldigheidsnorm vereist een gedrag dat overeenkomt met dat van een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-c80d4a0404880fcc02827137","quote":"de eisen van goed vakmanschap en goede beroepspraktijken;"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-24e83ade47b98628b706335a","quote":"Er is overmacht wanneer het onmogelijk is de toepasselijke gedragsregel na te leven."},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-24e83ade47b98628b706335a","quote":"De persoon die zich in de onmogelijkheid bevindt de toepasselijke gedragsregel na te leven is niet aansprakelijk op grond van artikel 6.5, tenzij deze onmogelijkheid te wijten is aan zijn fout."},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-24e83ade47b98628b706335a","quote":"Bij de beoordeling van deze onmogelijkheid wordt rekening gehouden met het onvoorzienbare of onvermijdbare karakter van het feit dat de naleving van de regel verhindert."},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-a11c78fba16677e765ec1000","quote":"wanneer hij een onoverwinnelijke dwaling begaat, in feite of in rechte;"},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-a11c78fba16677e765ec1000","quote":"wanneer hij handelt op grond van een bevel van de wet of van de overheid, tenzij dit bevel klaarblijkelijk onwettig is;"},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-a11c78fba16677e765ec1000","quote":"wanneer de benadeelde geldig heeft toegestemd in de aantasting van belangen waarover deze kon beschikken."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e14","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-85177db561baa04e1858b5e6","quote":"Tenzij de wet of het contract anders bepaalt, belet de toepassing van een bepaling van dit boek niet de toepassing van andere bepalingen van dit boek, van andere delen van dit Wetboek of van andere wetten."},{"id":"e15","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e16","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e17","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e18","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-14b82c705a9619f2b4d14511","quote":"Tenzij de wet anders bepaalt, zijn de bepalingen van dit boek van toepassing op zowel private en publieke rechtspersonen als natuurlijke personen."},{"id":"e19","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Everyone: natural persons and private and public legal persons, including companies (art. 6.4); for employees acting in performance of their employment contract see the exception.","evidenceIds":["e1","e18"]},"action":{"text":"Liable for damage caused to another by their fault.","evidenceIds":["e1"]},"conditions":[{"text":"Fault is a breach of a statutory rule imposing or forbidding certain conduct, or of the general duty of care.","evidenceIds":["e2"]},{"text":"The general duty of care requires the conduct of a prudent and reasonable person in the same circumstances; the requirements of good craftsmanship and good professional practice may be taken into account, among other factors.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Force majeure: no liability under art. 6.5 when it is impossible to comply with the rule of conduct, unless the impossibility is due to one's own fault; its unforeseeable or unavoidable character is considered.","evidenceIds":["e5","e6","e7"]},{"text":"Other exclusion grounds include invincible error of fact or law, acting on a command of law or authority unless manifestly unlawful, and valid consent of the injured party to harm to interests it could dispose of (art. 6.8 also lists duress, necessity and self-defence).","evidenceIds":["e8","e9","e10"]},{"text":"An employee who causes damage to the employer or third parties in performing the employment contract is liable only for fraud, gross fault and light fault that occurs habitually rather than accidentally; this limit is mandatory (deviation only by a collective labour agreement declared generally binding, and only for liability towards the employer) (Employment Contracts Act 1978 art. 18, which art. 6.2 leaves applicable).","evidenceIds":["e11","e12","e13","e14"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e15","e16","e17"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passages p-24e83ade47b98628b706335a, p-a11c78fba16677e765ec1000; arts. 6.5-6.6 (p-b69d524c23a6890f49b0a568, p-c80d4a0404880fcc02827137) are neighbouring context.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (Justel Dutch text; Gazette 1 July 2024, in force 1 January 2025 per the source register). Later amendments and force on 9 December 2026 were not verified.","Art. 6.6 § 2 lists five non-exhaustive factors; only good craftsmanship is quoted. Liability of employers for employees (art. 6.14) and of legal persons for their organs (art. 6.15) was read but not assigned; see the report's open points.","For Flie: safety instructions, toolbox talks and inspection records kept per site may later show the care taken; Flie does not assess fault.","Arts. 6.9-6.11 further limit fault liability of minors (a minor under twelve is not liable; for a minor of twelve or more and for a person with a mental disorder the court may reduce or refuse compensation on equity grounds) and are not stated here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16 (Opus): two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found that the actor 'companies and their workers' overstated employees' personal liability. Actor corrected; the employee liability limit of art. 18 of the Employment Contracts Act 1978 (archived employment-contracts-act-1978, p-eb7fcbc704b29d2f528c793a; also lk-bd45fcae-a818-4a8a-9c71-895ba921368c) added as an exception; temporal scope of Book 6 (Act art. 44, facts after 1 January 2025) added; arts. 6.9-6.11 noted. Art. 18 fifth and sixth paragraphs (a whistleblowing report under the Acts of 8 December 2022 and 28 November 2022 is not fraud, gross fault or habitual light fault) are not stated."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e15"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e19","e20"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 6.5, Art. 6.6, Art. 6.7, Art. 6.8, Art. 6.2, Art. 44, Art. 6.4, Art. 18."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-16d499d2-4079-479a-91ae-ea4de0a2357f

- inputSha256: `b058ad5005778e9ccd134c1c51f6c92ec97b3325c0b6a42e854d051289925d52`
- dependencyDigests: `{}`
- passages: civil-code-book-8-evidence-2019/p-12617943993343293eab3349 (cited), civil-code-book-8-evidence-2019/p-9dd8357cd6a28774e986e303 (cited), civil-code-book-8-evidence-2019/p-da5d6f0620b82076d7217f0a (cited), civil-code-book-8-evidence-2019/p-b1eb723362e18243764bf2a4 (cited), civil-code-book-8-evidence-2019/p-6f50164dcb7ceb3e13715c05 (cited), civil-code-book-8-evidence-2019/p-b86cdc58352d17768a57a753 (context), civil-code-book-8-evidence-2019/p-43dd546d1aa7c650edafa7c6 (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16d499d2-4079-479a-91ae-ea4de0a2357f","kind":"obligation","title":"Civil Code Book 8 arts. 8.3-8.6: the party relying on facts must prove them with a reasonable degree of certainty; all parties must cooperate in producing evidence; in case of doubt the party bearing the burden loses","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-9dd8357cd6a28774e986e303","quote":"moeten feiten of rechtshandelingen worden bewezen wanneer ze aangevoerd en betwist zijn."},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-da5d6f0620b82076d7217f0a","quote":"Hij die meent een ander in rechte te kunnen aanspreken, moet de rechtshandelingen of feiten bewijzen die daaraan ten grondslag liggen."},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-da5d6f0620b82076d7217f0a","quote":"Hij die beweert bevrijd te zijn, moet de rechtshandelingen of feiten bewijzen die zijn bewering ondersteunen."},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-da5d6f0620b82076d7217f0a","quote":"Alle partijen zijn gehouden om mee te werken aan de bewijsvoering."},{"id":"e5","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-da5d6f0620b82076d7217f0a","quote":"In geval van twijfel wordt hij die de door hem beweerde rechtshandelingen of feiten moet bewijzen, in het ongelijk gesteld, tenzij de wet anders bepaalt."},{"id":"e6","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-da5d6f0620b82076d7217f0a","quote":"De rechter kan, bij een met bijzondere redenen omkleed vonnis, in het licht van uitzonderlijke omstandigheden, bepalen wie de bewijslast draagt wanneer de toepassing van de in de vorige leden opgelegde regels kennelijk onredelijk zou zijn."},{"id":"e7","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-b1eb723362e18243764bf2a4","quote":"moet het bewijs geleverd worden met een redelijke mate van zekerheid."},{"id":"e8","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-da5d6f0620b82076d7217f0a","quote":"De rechter kan slechts gebruik maken van deze mogelijkheid wanneer hij alle nuttige onderzoeksmaatregelen heeft bevolen en erover gewaakt heeft dat de partijen meewerken aan de bewijsvoering, zonder op die manier voldoende bewijs te verkrijgen."},{"id":"e9","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-6f50164dcb7ceb3e13715c05","quote":"kan hij die de bewijslast draagt van een negatief feit, genoegen nemen met het aantonen van de waarschijnlijkheid van dat feit."},{"id":"e10","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-6f50164dcb7ceb3e13715c05","quote":"Hetzelfde geldt voor positieve feiten waarvan het vanwege de aard zelf van het te bewijzen feit niet mogelijk of niet redelijk is om een zeker bewijs te verlangen."},{"id":"e11","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-12617943993343293eab3349","quote":"Behoudens de in dit boek opgenomen definities en behalve in de gevallen waarin de wet anders bepaalt, zijn alle regels van dit boek van aanvullend recht."},{"id":"e12","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"}],"actor":{"text":"Parties to civil proceedings, for example a company and a customer or worker disputing hours worked or work performed.","evidenceIds":["e2","e4"]},"action":{"text":"The claimant proves the acts or facts underlying the claim and the party claiming to be released proves the facts supporting that; all parties must cooperate in producing evidence; in case of doubt the party who must prove loses, unless the law provides otherwise.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Only facts or legal acts that are alleged and contested must be proven, with a reasonable degree of certainty unless the law provides otherwise.","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"By a specially reasoned judgment and in exceptional circumstances the judge may reallocate the burden of proof where applying the rules would be manifestly unreasonable. The judge may do so only after ordering all useful investigative measures and seeing to it that the parties cooperate, without obtaining sufficient evidence that way.","evidenceIds":["e6","e8"]},{"text":"Instead of reasonable certainty, the party bearing the burden of proving a negative fact may suffice with showing that it is probable; the same holds for positive facts whose very nature makes certain proof impossible or unreasonable to require (art. 8.6), without prejudice to all parties' duty to cooperate.","evidenceIds":["e9","e10"]},{"text":"Except for the definitions of Book 8 and where the law provides otherwise, all rules of Book 8 are supplementary law (aanvullend recht, art. 8.2), so parties may depart from them by agreement.","evidenceIds":["e11"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375.","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendments, if any, were not checked.","Special evidentiary rules in labour law (for example on working-time records or the burden of proof for overtime) may derogate and were not read.","For Flie, this is why time entries, approvals and corrections should stay attributable and traceable: the party that must prove hours or completed work loses in case of doubt.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): added the art. 8.6 exception (proof by probability for negative facts and for positive facts where certain proof cannot reasonably be required), raised by both reviews. Art. 8.2 (supplementary character of Book 8) and the art. 8.3 exemptions were not added.","LR5 improvement 2026-12-10 (package lp-8ccb31e66ff8d5701d41ad12): added art. 8.2 (the rules of Book 8 are supplementary law except its definitions and where the law provides otherwise) as an exception, and changed the title to arts. 8.3-8.6 to match the art. 8.6 exception already stated. The art. 8.3 exemptions were not added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e12"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 8.3, Art. 8.4, Art. 8.5, Art. 8.6, Art. 8.2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91

- inputSha256: `e1892ff7ae5c1858499ec23e02eb5f7570cfbc680881abc7eb9359656ccee6b0`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-5208533ad9be31af313c2377 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (cited), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91","kind":"obligation","title":"Cleaning presence registration by another automatic method must use the RSZ electronic interface and give guarantees equivalent to on-site registration","actor":{"text":"User of an alternative automatic registration method (other than a registration device at the workplace) for presence registration under the Programme Act of 26 December 2022.","evidenceIds":["e1","e2"]},"action":{"text":"Register through the RSZ-provided electronic interface, immediately and under the user's responsibility, using secured applications requiring prior RSZ or FOD BOSA identification, with data identical to arts. 9 and 10, a positive acknowledgement of receipt, the same form and coherence checks and a link to an authenticated sender.","evidenceIds":["e1","e3","e4","e5","e6"]},"conditions":[{"text":"Devices outside the workplace may be used only if they meet the same functional, technical and security requirements as the device and means of arts. 4 and 5 used at the workplace.","evidenceIds":["e2"]}],"timing":[{"text":"Registration at the moment the art. 23, 1° person begins and ends activities and rest breaks, or the art. 23, 2° and 3° person arrives at and leaves the workplace; immediate entry in the database.","evidenceIds":["e1","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Do not transpose this decree to construction sites without a separate instrument.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Whether a third-party application such as Flie could qualify as an 'other automatic registration method' depends on RSZ's interface and acceptance; this proposition does not establish that any product qualifies.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning"},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;"},{"id":"e6","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze worden gelinkt aan de identiteit van een geauthentificeerde verzender"},{"id":"e7","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa

- inputSha256: `f63ab8d22cbe5cbb50a94771797c07f3a1fa0d97139e3ea59a86eab1c369cef0`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-d766a665bd65894d18c75b62 (context), cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (cited), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa","kind":"obligation","title":"RSZ application to consult cleaning presence data and request rectification with supporting evidence","actor":{"text":"RSZ (provides the application); persons referred to in art. 23 of the Programme Act of 26 December 2022 (consult and request rectification).","evidenceIds":["e1","e3"]},"action":{"text":"RSZ provides a secured application on the social security portal through which employers (art. 23, 2°) consult their own workers' social personal data and natural persons consult their own; persons who find data inaccurate, incomplete or incorrect may request rectification from RSZ and must submit all supporting evidence.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Correction of official registrations happens through RSZ, not by the employer editing data; an internal time record correction in Flie does not change the official registration.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-487602b358727ca124d4c4dc) tells employers to ask RSZ for changes to their own staff's registrations within 30 days of the registration date with the necessary supporting evidence; workers report an error to their employer within 30 days and self-employed persons contact RSZ (passage p-bfa84f645166527572e18812). This source sets no time limit for a rectification request, and no 30-day period was found by search ('30 dagen', 'verbetering') in cleaning-attendance-royal-decree-2024; treat the 30 days as RSZ practice, not law.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c592341104ba9553ccff9876","quote":"Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om:"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c592341104ba9553ccff9876","quote":"in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c592341104ba9553ccff9876","quote":"die vaststellen dat de sociale persoonsgegevens niet op nauwkeurige, volledige of juiste wijze zijn opgeslagen, kunnen een aanvraag tot rechtzetting indienen bij de Rijksdienst voor Sociale Zekerheid."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c592341104ba9553ccff9876","quote":"zullen, ter ondersteuning van hun aanvraag, alle bewijsstukken die in aanmerking kunnen worden genomen, moeten indienen."},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-214e5dd7-0a62-413c-bd69-45d4d9930a82

- inputSha256: `103ca554c413942a1cfc2b1df1ed9f60a208a76bd8c67fd3fd63a36f736bb192`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (cited), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-214e5dd7-0a62-413c-bd69-45d4d9930a82","kind":"obligation","title":"Cleaning: contracting party must inform its co-contractor contractually of the registration means usable at the workplace","actor":{"text":"Each person referred to in art. 23, 1°, g), 2° and 3° of the Programme Act of 26 December 2022 (as referenced in art. 12).","evidenceIds":["e1"]},"action":{"text":"Inform the co-contractor, by contract, of the types of art. 5 registration means that can be used at the workplace.","evidenceIds":["e1"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","The persons in art. 23, 1°, g), 2° and 3° are defined in the Programme Act, not archived in this source; the quote starts after the reference because the extracted reference contains U+FFFD characters.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-971fc297d1ed247a2000ce8d","quote":"dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-93775fe1-ceef-4825-9d10-0a111c8e9360

- inputSha256: `7655ffafb85a4e2390d6f183aa4ee85cfe0f738adb20f692d1c1d7c9d858edd3`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (cited), cleaning-attendance-royal-decree-2024/p-347c4f7d87d464b6cf420a08 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93775fe1-ceef-4825-9d10-0a111c8e9360","kind":"deadline","title":"Royal decree of 15 May 2024 on cleaning presence registration enters into force on 1 September 2024","actor":{"text":"The royal decree of 15 May 2024 executing arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022.","evidenceIds":["e1","e3","e2"]},"action":{"text":"Enters into force on the stated date.","evidenceIds":["e1","e2"]},"timing":[{"text":"1 September 2024.","evidenceIds":["e1","e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Do not transpose this decree to construction sites without a separate instrument.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Entry into force of the decree is distinct from the entry into force of the cleaning chapter of the Programme Act itself (art. 48 of that Act); see the regulatory register and open question Q-89d39355-56ff-4e16-8cec-2414df53de89.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) says registration of the start and end of activities and rest breaks has been mandatory since 1 September 2024 for each person carrying out certain cleaning activities, matching art. 13 of this decree; it names programme-act-2022-12-26 title 4, chapter 1, arts. 22 to 48 and chapter 2, art. 49 as legal basis (passage p-bf2d5860fa9e4739d2bb0668). Current force not certified.","Contradiction (guidance against law): rsz-checkinatwork-faq-2025-10-15 (passage p-704ad14f90013fc9041292c9; RSZ FAQ of 15 October 2025) says a tolerance period ran to 30 April 2025 and that the measure 'definitively enters into force' on 1 May 2025. cleaning-attendance-royal-decree-2024 art. 13 gives 1 September 2024. A tolerance period is enforcement practice; it does not move a commencement date."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Art. 13. Dit besluit treedt in werking op 1 september 2024."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5818f45a79f5b339e9ffdf82","quote":"Uitvoering van artikel 24"},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-77b839a7-7467-4aeb-8349-afc3137451eb

- inputSha256: `1faa5acea194364e452bf7f1d2bc3ca976b208567d2c37aef058684aca412977`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-273e8ffee38d7aad92867bb5 (cited), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77b839a7-7467-4aeb-8349-afc3137451eb","kind":"obligation","title":"Cleaning registration device: online transmission, secured RSZ/BOSA channel, non-falsification; data stored temporarily in the device is not proof of registration","actor":{"text":"Registration device used for cleaning presence registration under the decree.","evidenceIds":["e1"]},"action":{"text":"Must allow online electronic transmission of the art. 9 and 10 data, communicate only through a channel secured by RSZ or FOD BOSA identification and authentication, and guarantee non-falsification and security of the collected information. Data temporarily stored in the device do not constitute proof of correct registration of start, end and rest breaks (art. 4, fifth paragraph): a rule on evidential value, not an exception to the device requirements.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The device may be connected to a geolocation system (permission, not an obligation).","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Relevant to offline design: the text says temporarily stored device data are not proof; it does not itself regulate later transmission of buffered data. Do not infer that an offline queue replayed later satisfies the obligation.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged. The art. 4 statement on buffered data moves from exceptions (it derogates from nothing) into the action; exceptions are now empty."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie."},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Beleid en Ondersteuning."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen."},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes van een bepaalde persoon."},{"id":"e6","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d

- inputSha256: `f656df434ae84fae062330e99e938d1632460386250c71a775d90d92ab8498af`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-273e8ffee38d7aad92867bb5 (context), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (cited), cleaning-attendance-royal-decree-2024/p-a4a229587f45bd0443c55ec9 (context), cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (cited), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d","kind":"definition","title":"Registration means accepted for cleaning presence registration (eID, residence card, CBSS means, L1 receipt, accepted QR document) and what the on-site device must accept","actor":{"text":"Registration means used at the workplace and the registration device used there.","evidenceIds":["e1","e6"]},"action":{"text":"The registration means identifies its holder and the workplace; the listed means are the Belgian eID, the Belgian electronic residence card, another means set by the Crossroads Bank for Social Security, the L1 (Limosa) receipt, and any QR-code document issued by a public social security institution or federal public service and accepted by RSZ; the device used at the workplace must make registration possible through one of the means in 1°, 2°, 4° and 5° (the text says 'via een van'; whether the device must support each of the means in 1°, 2°, 4° and 5°, or only the means the person holds, is not settled by the archived Dutch text) and may also allow registration through means 3°.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"conditions":[{"text":"The means must ensure identification of the holder and be sufficiently secured against forgery.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Art. 12 references to art. 5 points contain U+FFFD characters for the degree sign; quotes stop before them. Read the full art. 12 text.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged. Action: the parenthetical that the device need not accept all four means is replaced by a neutral statement of what the text leaves open."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het moet ook de identificatie van de arbeidsplaats mogelijk maken."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"de door de Belgische overheid uitgereikte elektronische identiteitskaart;"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door de Rijksdienst voor Sociale Zekerheid"},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"Ze moeten voldoende beveiligd zijn tegen vervalsing."},{"id":"e6","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-971fc297d1ed247a2000ce8d","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1"},{"id":"e7","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-971fc297d1ed247a2000ce8d","quote":"Het mag ook de registratie mogelijk maken via het in artikel 5, 3"},{"id":"e8","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 5, Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3fc53bbc-6f92-4190-b4e4-db253080890e

- inputSha256: `3f9291fd2c3fda273e65658a5253c8b0138f3f819132b3e3deea2231483a7a29`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (context), cleaning-attendance-royal-decree-2024/p-a4a229587f45bd0443c55ec9 (cited), cleaning-attendance-royal-decree-2024/p-946893e47b54672a0914c1b9 (cited), cleaning-attendance-royal-decree-2024/p-95932d6cf94cbe1ff6d35a8d (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fc53bbc-6f92-4190-b4e4-db253080890e","kind":"deadline","title":"Cleaning registration data must be transmitted and positively acknowledged when the person enters the workplace","actor":{"text":"Person registering presence for cleaning work (via the registration system under the decree).","evidenceIds":["e2"]},"action":{"text":"Registration data must have been transmitted and positively acknowledged; the RSZ database allows immediate registration and RSZ sends an acknowledgement to the device after registration if the device supports it.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"At the moment the person concerned enters the workplace.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Art. 7 (automatic form and coherence check and receipt) is cited as context from the neighbouring passage. Flie must never show success without the official positive receipt.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-a4a229587f45bd0443c55ec9","quote":"De gegevensbank maakt een onmiddellijke registratie mogelijk."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-a4a229587f45bd0443c55ec9","quote":"De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een positief ontvangstbewijs op het ogenblik dat de betrokkene de arbeidsplaats betreedt."},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-946893e47b54672a0914c1b9","quote":"Na registratie van de gegevens in de gegevensbank stuurt de Rijksdienst voor Sociale Zekerheid een ontvangstbewijs naar het registratieapparaat indien dit apparaat in die mogelijkheid voorziet."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 6, Art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220

- inputSha256: `6e7e1525c24bda40c4bc318dd58b06c8dd1b5386817fb4e6c8c75c081b5b455a`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-946893e47b54672a0914c1b9 (context), cleaning-attendance-royal-decree-2024/p-95932d6cf94cbe1ff6d35a8d (cited), cleaning-attendance-royal-decree-2024/p-55e01744a8f9f2e5db68f3ca (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220","kind":"deadline","title":"RSZ retains cleaning presence registration data at least 3 years and at most 11 years in case of fraud","actor":{"text":"Rijksdienst voor Sociale Zekerheid (RSZ).","evidenceIds":["e1"]},"action":{"text":"Retain the registration data and guarantee their stability.","evidenceIds":["e1"]},"quantities":[{"text":"At least 3 years; at most 11 years in case of fraud.","evidenceIds":["e1"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Do not transpose this decree to construction sites without a separate instrument.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","This is RSZ's own retention period for its database; it does not set a retention period for an employer's or an app's internal copy.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","Cross-check 2026-12-08: for comparison, the construction-site regime keeps a different RSZ retention: royal-decree-2014-02-11 art. 6 (passage p-63490c14082e0a2dd21008eb) guarantees retention for seven years. Not a conflict: separate regimes.","Note (Fable review 2026-12-08): two retention rules for the same RSZ cleaning database are archived without a cross-reference between them: cleaning-attendance-royal-decree-2024 art. 8 (passage p-95932d6cf94cbe1ff6d35a8d) 'minstens 3 jaar en hoogstens 11 jaar in geval van fraude', and programme-act-2022-12-26 art. 28 (passage p-36a8443e6251bdc6c9a52069) 'een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen' within the controllers' competence. How they combine is not settled by the archived texts. Both concern the government database only."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-95932d6cf94cbe1ff6d35a8d","quote":"De Rijksdienst voor Sociale Zekerheid bewaart de gegevens gedurende minstens 3 jaar en hoogstens 11 jaar in geval van fraude en staat garant voor de stabiliteit ervan."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a5c735e6-512e-4d89-8d46-95ee073a3342

- inputSha256: `c00e0cdc66f23cd47c667f9bc95567cd17d9678e9e3187b0f4b2f3a88e940852`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-95932d6cf94cbe1ff6d35a8d (context), cleaning-attendance-royal-decree-2024/p-55e01744a8f9f2e5db68f3ca (cited), cleaning-attendance-royal-decree-2024/p-d766a665bd65894d18c75b62 (cited), cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5c735e6-512e-4d89-8d46-95ee073a3342","kind":"definition","title":"Data to communicate with each cleaning presence registration (CBSS identification number or L1, enterprise number, declaration-of-works number, RSZ timestamp)","actor":{"text":"Each cleaning presence registration under the decree.","evidenceIds":["e1"]},"action":{"text":"Communicate: one of the identification numbers of art. 8 § 1 of the CBSS Act (replaceable by the L1 receipt number for posted foreign workers or self-employed subject to Limosa notification); the enterprise number of the enterprise for which the work is done (or of the self-employed person's own or helped enterprise); the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007; and the registration time, being the RSZ timestamp on receipt of a formally valid registration of the start and end of the activities on the workplace and of rest breaks (for each person of art. 23, 1° of the Programme Act of 26 December 2022) or of the arrival on and departure from the workplace (for each person of art. 23, 2° and 3° of that Act).","evidenceIds":["e1","e2","e3","e4","e5","e6","e8","e9"]},"conditions":[{"text":"Art. 10 lists the information derived from those identifiers (identity, workplace location, capacity, employer or principal details, database registration time).","evidenceIds":["e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","The legal time of registration is the RSZ timestamp, not the device or app time. The declaration-of-works reference links this regime to art. 30bis declarations; check how RSZ applies it to cleaning sites without a declaration.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged. Action: art. 9, 4° now says which events carry the RSZ timestamp for which category of person."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"Bij elke registratie dienen de volgende gegevens te worden meegedeeld:"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"Voor buitenlandse werknemers die in Belgi"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht"},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e6","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige registratie van:"},{"id":"e7","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-d766a665bd65894d18c75b62","quote":"De inlichtingen voortvloeiend uit de in artikel 9 vermelde unieke identificatienummers zijn:"},{"id":"e8","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1"},{"id":"e9","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2"},{"id":"e10","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e10"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 9, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e9e2edd6-2348-40be-80e8-20c20f4fed19

- inputSha256: `d846cb1422232b7a41077061ed910d5a644ec0d17dea88109c602e1185594445`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-bfc5ba70d9236c2d317a7fe8 (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (cited), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (context), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (cited), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9e2edd6-2348-40be-80e8-20c20f4fed19","kind":"obligation","title":"Duration of a collective agreement and written termination on pain of nullity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Opzegging geschiedt, op straffe van nietigheid, schriftelijk."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Each party to a collective agreement.","evidenceIds":["e2"]},"action":{"text":"May terminate an open-ended agreement or a fixed-term agreement with renewal clause, unless the agreement provides otherwise; termination must be in writing on pain of nullity and is deposited under art. 18.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"The agreement is concluded for a fixed term, an indefinite term, or a fixed term with renewal clause.","evidenceIds":["e1"]}],"exceptions":[{"text":"Partial termination only where the agreement expressly allows it.","evidenceIds":["e3"]},{"text":"The agreement itself may exclude or regulate termination.","evidenceIds":["e2"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Notice periods and modalities depend on each agreement (art. 16, 5°). For Flie: an agreement's end date or termination must be checked against the agreement and its deposit, not assumed.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-03-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 18, Art. 15. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### annual-holidays-royal-decree-1967 p-fd9a290e39acb66cf66f57fe (context by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14)

```text
Art. 48.[1 Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2023-09-28/06, art. 2, 064; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-56987bf24b6df849c53404e2 (cited by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14)

```text
Art. 49.[1 De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2023-09-28/06, art. 3, 064; Inwerkingtreding : 01-01-2023>
Afdeling II- Aanvullende vakantie der jeugdige bedienden.
```

### annual-holidays-royal-decree-1967 p-095f7ad0064a182bc2470f9f (context by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14)

```text
Art. 50. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-royal-decree-1967 p-135c3e974ac2e183399bf239 (context by lk-c28773bf-b4c0-4074-908a-1e727e6f1a4c)

```text
Art. 4. <KB 20-7-1970, art. 2> § 1. (Onverminderd het bepaalde in artikel 3, § 4, vijfde en zesde lid van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en in artikel 65 van de gecoördineerde wetten, worden de bijdragen bestemd voor het vakantiegeld aan de Rijksdienst voor maatschappelijke zekerheid gestort.) <KB 5-8-1971, art. 2>
§ 2. De Rijksdienst voor maatschappelijke zekerheid maakt de bijdragen bestemd voor het vakantiegeld aan de Rijksdienst voor jaarlijkse vakantie over. Deze stort aan ieder der bijzondere Vakantiefondsen het deel dat hem uit hoofde van zijn aangeslotenen toekomt.
```

### annual-holidays-royal-decree-1967 p-46c9d4c76411604e6b0e3a45 (cited by lk-c28773bf-b4c0-4074-908a-1e727e6f1a4c)

```text
Art. 5. <KB 1989-12-07/32, art. 1, 011; Inwerkingtreding : 01-01-1990> De werkgevers zijn verplicht binnen de voorgeschreven termijnen, de staten die bestemd zijn voor de vakantiefondsen over te maken aan de instelling die belast is met het innen en invorderen van de sociale zekerheidsbijdragen.
De instelling belast met het innen en invorderen van de sociale zekerheidsbijdragen stuurt de inhoud van deze staten door aan de Rijksdienst voor jaarlijkse vakantie volgens de in gemeenschappelijk overleg bepaalde modaliteiten. Laatstgenoemde instelling staat in voor de verdeling onder de verschillende vakantiefondsen.
```

### annual-holidays-royal-decree-1967 p-8f506f21ea7fc793579fdd96 (context by lk-c28773bf-b4c0-4074-908a-1e727e6f1a4c)

```text
Art. 6. (opgeheven) <KB 28-11-1969, art. 64>
Afdeling II_ Niet sociaal verzekeringsplichtigen.
```

### annual-holidays-royal-decree-1967 p-66e47600710f8dc80112f348 (context by lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0)

```text
Art. 60.<KB 9-4-1975, art.6> De vakantieduur wordt vastgesteld op twee dagen per maand arbeid of met arbeid gelijkgestelde onderbreking, in dienst van een of meer werkgevers in de loop van het vakantiedienstjaar.
[1 De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1]2.]1
----------
(1)<KB 2013-08-30/27, art. 3, 049; Inwerkingtreding : 01-01-2013>
(2)<KB 2023-02-08/08, art. 4, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-4d53e69ddffc509797be0be9 (cited by lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0)

```text
Art. 61.Voor de berekening van de duur van de vakantie worden met effectief gewerkte dagen gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld met effectieve dagen worden gelijkgesteld, bij toepassing van artikel 41 tot 44, alsmede de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar [1 , de dagen van aanvullende vakantie bedoeld in artikelen 37undecies en 62quinquies]1 en de dagen van de jaarlijkse vakantie.
----------
(1)<KB 2013-08-30/31, art. 8, 051; Inwerkingtreding : 01-04-2012>
Afdeling II- Aanvullende vakantie der jeugdige bedienden.
```

### annual-holidays-royal-decree-1967 p-e1c8a0f79c94a6128df858a2 (context by lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0)

```text
Art. 62. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK III. - [1 Aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 7, 048; Inwerkingtreding : 01-04-2012>
Afdeling 1. [1 Aanvullend vakantiegeld.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-7d6747837059091324eb5b5f (context by lk-f5c99bb7-c589-4512-a9a2-9de865c8881c)

```text
Art. 62bis. [1 Overeenkomstig de bepalingen van artikel 38, 1° betaalt de werkgever aan de werknemer op de gewone datum voor uitbetaling van het loon een bedrag gelijk aan zijn normaal loon voor de dagen aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-ac12092e720cf7628d87a75d (cited by lk-f5c99bb7-c589-4512-a9a2-9de865c8881c)

```text
Art. 62ter. [1 Het vakantiegeld bedoeld in artikel 62bis komt in mindering van latere uitbetalingen van vakantiegeld bedoeld in artikel 38, 2°.
De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-d8a3df87a90e91d87bb53f14 (context by lk-f5c99bb7-c589-4512-a9a2-9de865c8881c)

```text
Art. 62quater. [1 Voor de berekening van het bedrag van het aanvullend vakantiegeld, worden beschouwd als arbeidsdagen :
1° de dagen arbeidsonderbreking bedoeld in artikel 41 volgens de modaliteiten, bedoeld in artikelen 42 tot en met 44;
2° de jaarlijkse vakantiedagen bedoeld in artikel 3 alsook de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
Afdeling 2. [1 Duur van de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 9, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-580ccf2ae5512c0da658a840 (context by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540)

```text
Art. 62sexies. [1 Voor de berekening van de duur van de aanvullende vakantie, worden beschouwd als. dagen van normale werkelijke arbeid :
1° de dagen arbeidsonderbreking bedoeld in artikel 41, zoals bepaald in de artikelen 42 tot en met 44;
2° de jaarlijkse vakantiedagen bedoeld in artikel 3 alsook de aanvullende vakantiedagen.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 9, 048; Inwerkingtreding : 01-04-2012>
TITEL IV- GEMEENSCHAPPELIJKE BEPALINGEN.
```

### annual-holidays-royal-decree-1967 p-0fb7dea9cf960da2579317a2 (cited by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540, lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Art. 63. De paritaire comités kunnen beslissingen treffen omtrent de datum van de vakantie en de eventuele verdeling ervan. De Minister van Sociale Voorzorg moet ten laatste op 31 december van het jaar dat datgene voorafgaat waarin de vakantie moet worden genomen, over deze beslissingen worden ingelicht.
Indien het paritair comité zijn beslissing op genoemde datum niet heeft meegedeeld, mag de ondernemingsraad omtrent ditzelfde object beslissingen treffen. Bij ontstentenis van ondernemingsraad of indien de ondernemingsraad geen beslissing heeft getroffen mogen de regelingen op het vlak van de onderneming getroffen worden tussen de werkgever eendeels en de syndicale afvaardiging anderdeels of bij ontstentenis van deze laatste, de werknemers. Indien op deze verschillende vlakken geen beslissing wordt genomen, worden de regelingen getroffen bij individueel akkoord tussen de werkgever en de werknemer.
```

### annual-holidays-royal-decree-1967 p-1a6b6819cf7134e8e15dd991 (cited by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540, lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Art. 64.Navolgende regels zijn van toepassing zowel voor de collectieve maatregelen als voor de individuele akkoorden :
1° de vakantie moet worden toegekend binnen de twaalf maanden die op het einde van het vakantiedienstjaar volgen;
[2 1°/1 onverminderd de bepaling onder 1°, moet de nog op te nemen vakantie ingevolge één der oorzaken van de schorsingen voorzien in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;]2
2° wanneer het om gezinshoofden gaat, wordt de vakantie bij voorkeur toegekend tijdens de schoolvakantie;
3° een ononderbroken vakantieperiode van een week moet in elk geval worden gewaarborgd;
4° een ononderbroken periode van drie weken en van twee weken vakantie, moet tussen 1 mei en 31 oktober worden gewaarborgd respectievelijk aan de werknemers die geen 18 jaar oud zijn bij het verstrijken van het vakantiedienstjaar en aan de andere werknemers, behoudens andersluidend verzoek van de betrokkenen;
5° (met betrekking tot de vakantieperiode buiten de eerste twee of drie weken, naargelang de werknemers bij het verstrijken van het vakantiedienstjaar ten minste 18 jaar zijn of jonger, dienen de toekenningsmodaliteiten van dien aard te zijn dat de globale aan de produktie bestede tijd maximaal wordt gevrijwaard; indien mogelijk dienen deze vakantiedagen opgenomen te worden tijdens de periodes van afnemende aktiviteit, of naar aanleiding van gewestelijke, plaatselijke of andere feestdagen;) <KB 9-4-1975, art. 8>
6° (onverminderd de bepalingen bedoeld sub 3° en 4° mag de vakantie niet bij halve dagen genomen worden behoudens wat betreft :
a) de halve dagen vakantie die met een halve dag gewone inactiviteit aangevuld worden [1 of met een halve dag aanvullende vakantie]1;
[1 a/1 de halve dagen aanvullende vakantie die worden aangevuld ofwel met een halve dag gewone inactiviteit, ofwel met een halve dag gewone vakantie;]1
b) de verdeling in halve dagen van drie dagen van de vierde vakantieweek, op aanvraag van de werknemer. De werkgever mag zich echter tegen deze verdeling verzetten, indien dit van aard is om het werk in de onderneming te storen). <KB 17-7-1979, art. 7>
----------
(1)<KB 2013-08-30/31, art. 9, 051; Inwerkingtreding : 01-01-2013>
(2)<KB 2023-02-08/08, art. 5, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-2eab88619d728cb8ad2b025c (context by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540, lk-55e520df-e7c9-4dfb-baa9-4d809f04534d)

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
Dossiernummer : 1967033001
Naar boven
Naar boven
```

### annual-holidays-royal-decree-1967 p-9759009819ed6f980576a331 (cited by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540, lk-55e520df-e7c9-4dfb-baa9-4d809f04534d)

```text
Titel
1967033001
30 MAART 1967. - Koninklijk besluit tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie [van de werknemers]. (KB 1994-10-10/34, art. 1). (NOTA : Raadpleging van vroegere versies vanaf 04-04-1981 en tekstbijwerking tot 18-10-2023)
Publicatie: 6 april 1967
Nummer: 1967033001
bladzijde: 3549
Dossiernummer: 1967-03-30/01
Inwerkingtreding : 1 januari 1967
Erratum :Publicatie van 11 augustus 1967, nummer 1967033004
63 gearchiveerde versies
126 uitvoeringbesluiten
```

### annual-holidays-royal-decree-1967 p-91aeb853771936596915b0a6 (context by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540, lk-55e520df-e7c9-4dfb-baa9-4d809f04534d)

```text
Inhoudstafel
TITEL I- ALGEMENE BEPALINGEN.
```

### annual-holidays-royal-decree-1967 p-58dd5f4cd45ca801a01a3195 (context by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Art. 65. Bij ontstentenis van beslissing of van collectief akkoord omtrent de data van de vakantie en de eventuele verdeling ervan, kan de werknemer die 18 jaar oud is bij het verstrijken van het vakantiedienstjaar vragen dat de derde vakantieweek bij de eerste twee wordt gevoegd; de werkgever kan zich hiertegen evenwel verzetten, indien zulks de organisatie van het werk zou kunnen verstoren.
(De vierde week kan op dezelfde wijze bij de andere vakantieweken gevoegd worden, ongeacht de leeftijd van de werknemer.) <KB 9-4-1975, art. 9>
```

### holiday-royal-decree-2023-02-08 p-a3639e9ff974d419d9b63640 (context by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Art. 8. In artikel 68 van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 20 december 2019, wordt de bepaling onder 2° vervangen als volgt :
"2° a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;".
```

### holiday-royal-decree-2023-02-08 p-c7b4c5d1b66217eff4bef0f5 (cited by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Art. 9. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-02-08 p-543f759d35dca2aaa04ad1dd (context by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Art. 10. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### holiday-royal-decree-2023-02-08 p-3ba68999a18ed681f3c94aa4 (context by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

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
Dossiernummer : 2023020808
Naar boven
Naar boven
```

### holiday-royal-decree-2023-02-08 p-8c8f35b9325a2c93726cf182 (cited by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Titel
2023201201
8 FEBRUARI 2023. - Koninklijk besluit tot wijziging van de artikelen 3, 35, 46, 60, 64, 66 en 68 en de invoering van een artikel 67bis in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers
Bron: Sociale Zekerheid
Publicatie: 16 maart 2023
Nummer: 2023201201
bladzijde: 31819
Dossiernummer: 2023-02-08/08
Inwerkingtreding : 1 januari 2023
Deze tekst wijzigt de volgende tekst:
1967033001
```

### holiday-royal-decree-2023-02-08 p-11ea138eab78a56504ae4a5b (context by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Inhoudstafel
```

### annual-holidays-royal-decree-1967 p-84b213d8ea46f93aac0dadcf (context by lk-55e520df-e7c9-4dfb-baa9-4d809f04534d)

```text
Art. 71.Onverminderd de plichten van de officieren van gerechtelijke politie, worden de sociale inspecteurs [1 van de Administratie Toezicht op de Sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]1 belast met het toezicht over de toepassing van de geordende wetten betreffende de jaarlijkse vakantie der loonarbeiders en van de krachtens deze wetten genomen besluiten.
De ondernemingshoofden zijn verplicht op hun verzoek en ter plaatse, alle documenten inzake jaarlijkse vakantie voor te leggen waarvan het bijhouden wordt opgelegd door de wetgeving en reglementering inzake de vereenvoudiging van documenten waarvan het bijhouden wordt opgelegd door de sociale wetgeving.
----------
(1)<KB 2017-06-22/02, art. 8, 055; Inwerkingtreding : 01-07-2017>
```

### annual-holidays-royal-decree-1967 p-86ae03a30f4919ad89c83615 (cited by lk-55e520df-e7c9-4dfb-baa9-4d809f04534d)

```text
Art. 72. De werkgever is verplicht in zijn arbeidsreglement de benaming van het vakantiefonds waarbij hij aangesloten is te vermelden.
```

### annual-holidays-royal-decree-1967 p-34f77c9d099b8444c508206e (context by lk-55e520df-e7c9-4dfb-baa9-4d809f04534d)

```text
Art. 73. <KB 5-8-1971, art. 10> De inbreuken op het bepaalde in dit besluit worden bestraft overeenkomstig de bepalingen van de artikelen 54 tot 61 van de gecoördineerde wetten.
TITEL VI_ OVERGANGS- EN SLOTBEPALINGEN.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7369491d43cda0a5e5d451d5 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
1.C Gebruik van ademhalingstoestellen, zoals bedoeld in artikel VI.3-63
De ademhalingstoestellen zijn ofwel van het onafhankelijke type, ofwel werken zij met luchttoevoer, ofwel bieden zij een evenwaardige bescherming door een combinatie van overdruk met totale filtering van de lucht.
De werkgever stelt voor de ademhalingstoestellen een sluitende procedure op die garanties biedt voor de individuele en volledige bescherming van elke werknemer, alsook een onderhoudsprocedure die volledige garanties biedt voor een correct functioneren ervan tussen de onderhoudsbeurten. Deze procedures worden schriftelijk vastgesteld en gemotiveerd. Ze worden voor advies aan het Comité voorgelegd.
1.D Te volgen werkwijze bij verwijdering
1° de stofemissie binnen de werkzone wordt zoveel mogelijk beperkt. Dit betekent inzonderheid dat het materiaal grondig wordt bevochtigd vóór het verwijderd wordt. Bij het bevochtigen wordt de hoeveelheid water zo gedoseerd dat geen water vanuit de werkzone naar buiten dringt en dat er geen plassen in de werkzone blijven staan. Indien om technische redenen of veiligheidsredenen het vochtig verwijderen niet uitvoerbaar is, wordt dit omstandig in het werkplan gemotiveerd;
2° er wordt gelijke tred gehouden met het losmaken van het materiaal en het verwijderen ervan door opzuigen of verpakken zodat verder geen verontreiniging binnen de werkzone wordt veroorzaakt;
3° het asbestafval wordt verpakt in stofdichte verpakkingen. Deze worden gesloten en door manuele druk voldoende ontlucht om het risico op scheuren te voorkomen. Dit afval wordt verwijderd langs een andere weg dan die welke door de werknemers wordt gebruikt om zich in en uit de hermetische zone te begeven, en met name via een materiaalsluis met watergordijn. De verpakkingen worden vervolgens van een tweede verpakking voorzien. Die dubbele verpakking wordt hermetisch gesloten, geëtiketteerd volgens de bijlage van het koninklijk besluit van 23 oktober 2001 en volledig stofvrij en zonder beschadiging buiten de materiaalsluis opgevangen.
Alle in de werkzone gebruikt materiaal dat niet gemakkelijk ontstoft kan worden, wordt als afval beschouwd.
2. Inhoud van het werfregister, zoals bedoeld in artikel VI.3-65
Het werfregister bevat de volgende rubrieken:
1. de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
2. een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen, uitgevoerd met de techniek van de hermetisch afgesloten zone;
3. de vaststellingen gemaakt tijdens de rooktest, bedoeld in punt 1.A, 6° van deze bijlage;
4. de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
5. de verslagen van de metingen, bedoeld in punt 1.A, 11°, derde streep en punt 1.B;
6. het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
7. de overschrijdingen van één tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
8. de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
9. de naam van de bezoekers en hun functie;
10. eventuele opmerkingen van de met het toezicht belaste ambtenaren.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-315c51ec6cab8ff62f0daab3 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
3. De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66
De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden. Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken.
Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt.
Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk.
4. Contact met de plaatsen waar de werken worden uitgevoerd
Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk.
Visueel contact wordt gewaarborgd door het installeren van kijkvensters in de hermetische afsluiting of van camera's op de plaatsen waar de werken worden uitgevoerd."
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
Art. N3. Bijlage 3.
BIJLAGE III BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
"BIJLAGE VI.4-2
Technisch referentieel bedoeld in artikel VI.4-4, 3°
1. Algemene vereisten
Documenten, procedures of specifieke instructies moeten voor elk van de volgende bepalingen schriftelijk worden vastgelegd.
1.1. Normen
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-94209ac941dae1ea04ef90b7 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
1.1 De van toepassing zijnde normen. In een toegankelijke vorm. S
1.2. Informatie en opleiding voor werknemers die sloop- en verwijderingswerken uitvoeren
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.2.1 Opleidingsprogramma. De lijst van werknemers en functies die een specifieke bekwaamheid vereisen (asbestverwijderaar, werfleider, ...).
Een basisopleiding (32u voor de techniek van de couveusezak en de hermetische zone, 8u voor de techniek van de eenvoudige handelingen).
Een jaarlijkse bijscholing (8u).
Een theoretisch gedeelte.
Een praktisch gedeelte.
Een inhoud van de opleidingen die ten minste betrekking heeft op:
- de eigenschappen van asbest en de effecten van asbest op de gezondheid, met inbegrip van het synergetische effect van roken;
- de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
- de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
- de vereisten en voorschriften inzake het gezondheidstoezicht;
- de veilige werkmethoden en meettechnieken;
- het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de noodprocedures, met inbegrip van eerste hulp op de bouwplaats en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de ontsmettingsprocedures en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de reglementering inzake sloop en verwijdering van asbest of asbesthoudende materialen;
- de technieken voor sloop en verwijdering van asbest of asbesthoudende materialen en de daaraan verbonden risico's voor de veiligheid en gezondheid;
- het gebruik van technologische apparatuur en machines om het vrijkomen en de verspreiding van asbestvezels tijdens de arbeidsprocessen te beperken;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b71187adbaffdb127bcf4121 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
2.3.7 Test op luchtdichtheid Werkwijzen en controles. S
2.3.8 Onderdruk en luchtverversing Eigenschappen, onderhoud en periodieke controle van de extractoren. S
Eigenschappen, onderhoud en periodieke controle van de meetapparatuur. S
Opstellen van een rekenblad met het aëraulische overzicht. S
Controle van de onderdruk en de filterefficiëntie, alsook correctieve maatregelen, vervanging van de filters, middelen om het behoud van de onderdruk doorlopend te garanderen. S
2.3.9 Procedure voor het betreden van de zone S
2.3.10 Procedure voor het verlaten van de zone S
2.3.11 Metingen Monsternemingsstrategie (werkwijzen, plaatsen, frequentie, ...), controles. S
2.3.12 Maatregelen bij overschrijding van één tiende van de grenswaarde Beschrijving van de correctieve maatregelen. S
2.3.13 Visuele inspectie Omstandigheden, controles, ... S
2.3.14 Vrijgavemetingen Omstandigheden, controles, ... S
2.3.15 Verwijdering van de luchtdichte afsluiting S
2.3.16 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.3.16.1 Ademhalingstoestellen Eigenschappen van de ademhalingstoestellen. S
Beoordelingsrapport van de ademhalingstoestellen, met het advies van de preventieadviseur-arbeidsarts. S
Gebruiksprocedure (waaronder fit tests en fit checks) met visum van de preventieadviseur-arbeidsarts S
Onderhoudsprocedure met advies van het Comité en met visum van de preventieadviseur-arbeidsarts, controles. S
Procedure voor periodieke controle met advies van het Comité en het visum van de preventieadviseur-arbeidsarts, controles. S
2.3.17 Werkmethode Beschrijving van de algemene werkmethode. S
2.3.18 Algemene procedure voor de ontsmetting en de verwijdering van de uitrusting Ontsmetting en verwijdering van het afval uit de zone. Ontsmetting van het materiaal en de uitrusting in zone.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-60b78326c55fad5a9e8590ab (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Ontsmetting van het materiaal en de uitrusting bij onderhoud en herstelling in het bedrijf. S
2.3.19 Werfregister Beschrijving van de inhoud van het register, de bewaarmodaliteiten, de opvolging en de controle. S
2.3.20 Organisatie van de arbeidstijd Beschrijving van de maatregelen i.v.m. de organisatie van de arbeidstijd, met name in functie van de fysische belasting, schriftelijk advies van de preventieadviseur-arbeidsarts, controles. S
2.3.21 Afval Beschrijving van de werkwijzen voor de verpakking, de tijdelijke opslag en de verwijdering van het afval. S
2.3.22 Noodprocedures Beschrijving van de noodprocedures op de werf, o.a. afmetingen van de noodtoegangen, eerste hulp, beschermingsmiddelen voor hulpverleners, maatregelen om te verhinderen of te beperken dat hulpverleners en hun uitrusting besmet worden, enz... S
2.3.23 Toegangsprocedure voor bezoekers in de hermetisch afgesloten zone Beschrijving van de manier waarop de bezoekers geïnformeerd worden en waarop PBM ter beschikking worden gesteld. S
2.3.24 Controle op de afwezigheid van het asbestrisico bij het beëindigen van de activiteiten. Verantwoordelijkheden, werkwijzen en beschrijving van de te verrichten controles. S
2.3.25 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld volgens de in het document bedoeld in punt 1.4 beschreven methode. De analyse betreft alle fasen van de werf, inbegrepen de voorbereiding. C
2.3.26 Werkplan (specifiek) Het werkplan, dat telkens aan de specifieke omstandigheden van de werf in kwestie moet worden aangepast, omvat:
- de aard, opeenvolging, duur van de activiteiten;
- een schema van de lokalisatie van de ABM(3) en van de CBM;
- de collectieve bescherming (*) Afsluiting, Verwijdering of verpakking van het materiaal, Uitschakeling elektriciteitsnet, Inkomsluis, Materiaalsluis, Test luchtdichtheid, Onderdruk en verversing van de lucht, Procedure voor het betreden van de werkzone, Procedure voor het verlaten van de werkzone, Metingen, Te nemen maatregelen bij overschrijding van één tiende van de grenswaarde, Verwijdering;
- de voorafgaande schriftelijke verantwoording voor het eventueel niet naleven van de reglementaire vereisten, met name: - de afsluiting van de zone met een dubbele laag; - het uitschakelen van het elektriciteitsnet; - de luchtverversingssnelheid;
wegens gegronde technische of veiligheidsredenen die berusten op concrete, bewezen elementen, evenals de beschrijving van de preventiemaatregelen die dientengevolge genomen zullen worden.
- de PBM (*);
- de CBM (*);
- de werkmethode en de instructies voor de werknemers, aangepast aan de specifieke situatie van de werf en betrekking hebbende op alle fasen van de uitvoering van de werken;
- de specifieke noodmaatregelen voor de welbepaalde situatie;
- de procedure om bij het einde van de werkzaamheden aan te tonen dat er geen asbestrisico meer aanwezig is (*).
(*) Er kan worden gerefereerd naar procedures of overeenkomstige instructies indien de kopieën daarvan op de werf ter beschikking zijn.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f75ff931aeaab6924f4fc05a (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Elke wijziging aan de procedures moet worden gemotiveerd en omschreven C
2.3.27 Werfregister (specifiek) Het werfregister bevat de volgende rubrieken:
de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
- een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen;
- de vaststellingen gemaakt tijdens de rooktest;
- de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
- de verslagen van de metingen;
- het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
- de overschrijdingen van één tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
- de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
- de namen van de bezoekers en hun functie;
- eventuele opmerkingen van de met het toezicht belaste ambtenaren. C
(1) S: wil zeggen dat de documenten op de hoofdzetel van het bedrijf of bij zijn procuratiehouder of vertegenwoordiger in België beschikbaar moeten zijn.
(2) C: wil zeggen dat de documenten op de werf in kwestie beschikbaar moeten zijn en daarna bewaard worden op S(1) gedurende een periode van minimum 3 jaar.
(3) ABM: asbest bevattend materialen
(4) Methode van de couveuse-zak: methode om asbest en ABM(3) te verwijderen, beschreven in boek VI, titel 3, hoofdstuk X, afdeling 4.
(5) Methode van de hermetisch afgesloten zone: methode om asbest en ABM(3) te verwijderen, beschreven in boek VI, titel 3, hoofdstuk X, afdeling 5."
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest.
FILIP
Van Koningswege :
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### wellbeing-at-work-code-2017 p-746fca20efb77037e88be0e6 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-65. Tijdens de werkzaamheden houdt de werkgever die de werken uitvoert op de arbeidsplaats een werfregister bij. De inhoud is bepaald in bijlage VI.3-4, 2.
Dit werfregister wordt ter beschikking gehouden van het Comit� voor inzage.
```

### wellbeing-at-work-code-2017 p-d4673e9953f63912e2780462 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-66. De werkgever organiseert de arbeidstijd volgens de bepalingen van bijlage VI.3-4, 3, na voorafgaand advies van het Comit�.
Afdeling 6. [1 - Specifieke opleiding voor werknemers belast met het slopen en verwijderen van asbest of asbesthoudende materialen]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-68cf8520ac43b9878181fc89 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-67.[1 � 1. Alle werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, met inbegrip van werfleiders, volgen de basisopleiding bedoeld in deze afdeling vooraleer deze werkzaamheden aan te vatten.
Zij volgen eveneens een jaarlijkse bijscholing. Werknemers die de jaarlijkse bijscholing niet hebben gevolgd, mogen deze werkzaamheden niet langer uitvoeren tot zij opnieuw de basisopleiding gevolgd hebben.
� 2. Voor het verstrekken van de basisopleiding en de bijscholing doet de werkgever een beroep op een externe organisator die vermeld is op de "lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering" bedoeld in artikel VI.3-71.]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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
Dossiernummer : 2025121929
Naar boven
Naar boven
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Titel
2025009525
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 december 2025
Nummer: 2025009525
bladzijde: 98810
Dossiernummer: 2025-12-19/29
Inwerkingtreding : 22 december 2025
Deze tekst wijzigt de volgende tekst:
2017A10461
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### civil-code-book-6-extracontractual-liability-2024 p-14b82c705a9619f2b4d14511 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.4. Gelijke behandeling van rechtspersonen en natuurlijke personen
Tenzij de wet anders bepaalt, zijn de bepalingen van dit boek van toepassing op zowel private en publieke rechtspersonen als natuurlijke personen.
HOOFDSTUK 2. - Feiten die tot aansprakelijkheid leiden
Afdeling 1. - Aansprakelijkheid voor eigen daad
Onderafdeling 1. - Fout
```

### civil-code-book-6-extracontractual-liability-2024 p-b69d524c23a6890f49b0a568 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.5. Beginsel
Eenieder is aansprakelijk voor de schade die hij door zijn fout aan een ander veroorzaakt.
```

### civil-code-book-6-extracontractual-liability-2024 p-c80d4a0404880fcc02827137 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.6. Definitie
§ 1. De fout bestaat uit de schending van een wettelijke regel die een bepaald gedrag oplegt of verbiedt of van de algemene zorgvuldigheidsnorm die geldt in het maatschappelijk verkeer.
§ 2. De algemene zorgvuldigheidsnorm vereist een gedrag dat overeenkomt met dat van een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst.
Bij de toepassing ervan kan onder meer rekening gehouden worden met:
1° de redelijkerwijze voorzienbare gevolgen van het gedrag;
2° de evenredigheid van het risico dat de schade zich voordoet, haar aard en haar omvang ten opzichte van de inspanningen en maatregelen nodig om haar te vermijden;
3° de stand van de techniek en van de wetenschappelijke kennis;
4° de eisen van goed vakmanschap en goede beroepspraktijken;
5° de beginselen van goed bestuur en goede organisatie.
Onderafdeling 2. - Gronden van uitsluiting van aansprakelijkheid voor fout
```

### civil-code-book-6-extracontractual-liability-2024 p-24e83ade47b98628b706335a (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.7. Overmacht
Er is overmacht wanneer het onmogelijk is de toepasselijke gedragsregel na te leven.
De persoon die zich in de onmogelijkheid bevindt de toepasselijke gedragsregel na te leven is niet aansprakelijk op grond van artikel 6.5, tenzij deze onmogelijkheid te wijten is aan zijn fout.
Bij de beoordeling van deze onmogelijkheid wordt rekening gehouden met het onvoorzienbare of onvermijdbare karakter van het feit dat de naleving van de regel verhindert.
```

### civil-code-book-6-extracontractual-liability-2024 p-a11c78fba16677e765ec1000 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.8. Andere gronden van uitsluiting van aansprakelijkheid voor fout
De persoon die de toepasselijke gedragsregel niet naleeft, is niet aansprakelijk op grond van artikel 6.5:
1° wanneer hij een onoverwinnelijke dwaling begaat, in feite of in rechte;
2° wanneer hij ingevolge fysieke of psychische dwang onmogelijk de in de wet bepaalde gedragsregels kan naleven;
3° wanneer een noodtoestand hem ertoe brengt een belang te vrijwaren dat aan een ernstig en dreigend gevaar is blootgesteld en waarvan de waarde hoger is dan het belang dat hij prijsgeeft;
4° wanneer hij handelt op grond van een bevel van de wet of van de overheid, tenzij dit bevel klaarblijkelijk onwettig is;
5° wanneer hij handelt uit wettige verdediging doordat een verweer noodzakelijk is ingevolge een onrechtmatige aantasting van zijn fysieke integriteit of een acute dreiging hiervan en dit verweer proportioneel is aan deze aantasting of dreiging;
6° wanneer de benadeelde geldig heeft toegestemd in de aantasting van belangen waarover deze kon beschikken.
Onderafdeling 3. - Aansprakelijkheid van minderjarigen en geestesgestoorden
```

### civil-code-book-6-extracontractual-liability-2024 p-d8905a30fe264c5530272ffc (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.9. Minderjarigen van minder dan twaalf jaar
De minderjarige van minder dan twaalf jaar is niet aansprakelijk voor schade veroorzaakt door zijn fout of door een ander tot aansprakelijkheid leidend feit.
```

### employment-contracts-act-1978 p-8c81ac5a2bc15b9ad8c438b6 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 17.De werknemer is verplicht :
1� zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;
2� te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever, zijn lasthebbers of zijn aangestelden met het oog op de uitvoering van de overeenkomst;
3� [1 zowel gedurende de overeenkomst als na het be�indigen daarvan, zich ervan te onthouden:
a) een bedrijfsgeheim in de zin van artikel I.17/1, 1�, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;
b) daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;]1
4� zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid, hetzij aan die van zijn medearbeiders, van zijn werkgever, of van derden;
5� het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven.
----------
(1)<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>
```

### employment-contracts-act-1978 p-eb7fcbc704b29d2f528c793a (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 18.Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld.
Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt.
Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De werkgever kan de vergoedingen en de schadeloosstellingen die hem krachtens dit artikel verschuldigd zijn en die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
[1 Een melding of openbaarmaking, overeenkomstig de wet van 20 december 2022 betreffende de meldingskanalen en de bescherming van de melders van integriteitsschendingen in de federale overheidsinstanties en bij de ge�ntegreerde politie, vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]1
[2 Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld uit waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]2
----------
(1)<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>
(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>
```

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### civil-code-book-6-extracontractual-liability-2024 p-c12be7c6df30225ad66203a0 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.1. Aanvullend recht
De bepalingen van dit boek zijn van aanvullend recht tenzij uit de tekst of de draagwijdte ervan blijkt dat ze geheel of gedeeltelijk een karakter van dwingend recht of van openbare orde hebben.
Afdeling 2. - Samenloop
```

### civil-code-book-6-extracontractual-liability-2024 p-85177db561baa04e1858b5e6 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.2. Niet-exclusieve werking
Tenzij de wet of het contract anders bepaalt, belet de toepassing van een bepaling van dit boek niet de toepassing van andere bepalingen van dit boek, van andere delen van dit Wetboek of van andere wetten.
```

### civil-code-book-6-extracontractual-liability-2024 p-d63b41ef1d9c9dbb31a1cc4c (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.3. Buitencontractuele en contractuele aansprakelijkheid
§ 1. Tenzij de wet of het contract anders bepaalt, zijn de wettelijke bepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen medecontractanten.
Indien de benadeelde echter op grond van de buitencontractuele aansprakelijkheid schadeloosstelling voor schade veroorzaakt door de niet-nakoming van een contractuele verbintenis vordert van zijn medecontractant, kan deze medecontractant de verweermiddelen inroepen die voortvloeien uit zijn contract met de benadeelde, uit de wetgeving inzake bijzondere contracten en uit de bijzondere verjaringsregels van toepassing op het contract. Dit is niet het geval bij vorderingen tot schadeloosstelling voor schade als gevolg van een aantasting van de fysieke of psychische integriteit of van een fout begaan met het opzet schade te veroorzaken.
§ 2. Tenzij de wet of het contract anders bepaalt, zijn de wetsbepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen de benadeelde en de hulppersoon van zijn medecontractanten.
Indien de benadeelde echter op grond van de buitencontractuele aansprakelijkheid schadeloosstelling voor schade veroorzaakt door de niet-nakoming van een contractuele verbintenis vordert van een hulppersoon van zijn medecontractant, kan deze laatste dezelfde verweermiddelen inroepen als zijn opdrachtgever op grond van paragraaf 1 kan inroepen met betrekking tot de verbintenissen aan de uitvoering waarvan de hulppersoon meewerkt.
De hulppersoon kan eveneens de verweermiddelen inroepen die hij zelf in dit verband tegen zijn medecontractant kan inroepen op grond van paragraaf 1.
Afdeling 3. - Rechtspersonen
```

### civil-code-book-6-extracontractual-liability-2024 p-d81baa1f4204da378bbfefa8 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 43. De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-5c1b86978080b012ff456302 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 44. De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet.
Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-6-extracontractual-liability-2024 p-b2596cb3964db4383b81eb82 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 45. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
```

### civil-code-book-6-extracontractual-liability-2024 p-252f6a2654b7b6b762bb0ba3 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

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
Dossiernummer : 2024020718
Naar boven
Naar boven
```

### civil-code-book-6-extracontractual-liability-2024 p-6b3cd3df0a6fc1feb985525f (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Titel
2024001600
7 FEBRUARI 2024. - Wet houdende boek 6 "Buitencontractuele aansprakelijkheid" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2024
Nummer: 2024001600
bladzijde: 79393
Dossiernummer: 2024-02-07/18
Inwerkingtreding : 1 januari 2025
Deze tekst heeft de volgende teksten gewijzigd:
1935021450 1960071501 1964070106 1969021803 1976071205 1980022050 2003002035 2012021063 2014011326 2021040269 1967062604 1991009354 2019A41000 1804032153 2007000663 1987022077 1965040806 2022A32058 2002021488 1968031601 2014009316 2014011239 2019A12565 1926072350 2007007077 1867060850 1991021064 2002A21488
```

### civil-code-book-6-extracontractual-liability-2024 p-1a0a1bad4f2307dbb9de23c1 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### civil-code-book-8-evidence-2019 p-12617943993343293eab3349 (cited by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Art. 8.2. Algemene regel
Behoudens de in dit boek opgenomen definities en behalve in de gevallen waarin de wet anders bepaalt, zijn alle regels van dit boek van aanvullend recht.
Afdeling 3. Voorwerp van het bewijs
```

### civil-code-book-8-evidence-2019 p-9dd8357cd6a28774e986e303 (cited by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Art. 8.3. Algemene regel
Behalve in de gevallen waarin de wet anders bepaalt, moeten feiten of rechtshandelingen worden bewezen wanneer ze aangevoerd en betwist zijn.
Algemeen bekende feiten of ervaringsregels moeten niet bewezen worden.
Het recht, zelfs buitenlands, moet niet bewezen worden.
Afdeling 4. Bewijslast
```

### civil-code-book-8-evidence-2019 p-da5d6f0620b82076d7217f0a (cited by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Art. 8.4. Regels die de bewijslast bepalen
Hij die meent een ander in rechte te kunnen aanspreken, moet de rechtshandelingen of feiten bewijzen die daaraan ten grondslag liggen.
Hij die beweert bevrijd te zijn, moet de rechtshandelingen of feiten bewijzen die zijn bewering ondersteunen.
Alle partijen zijn gehouden om mee te werken aan de bewijsvoering.
In geval van twijfel wordt hij die de door hem beweerde rechtshandelingen of feiten moet bewijzen, in het ongelijk gesteld, tenzij de wet anders bepaalt.
De rechter kan, bij een met bijzondere redenen omkleed vonnis, in het licht van uitzonderlijke omstandigheden, bepalen wie de bewijslast draagt wanneer de toepassing van de in de vorige leden opgelegde regels kennelijk onredelijk zou zijn. De rechter kan slechts gebruik maken van deze mogelijkheid wanneer hij alle nuttige onderzoeksmaatregelen heeft bevolen en erover gewaakt heeft dat de partijen meewerken aan de bewijsvoering, zonder op die manier voldoende bewijs te verkrijgen.
Afdeling 5. Bewijsstandaard
```

### civil-code-book-8-evidence-2019 p-b1eb723362e18243764bf2a4 (cited by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Art. 8.5. Algemene regel - zeker bewijs
Behalve in de gevallen waarin de wet anders bepaalt, moet het bewijs geleverd worden met een redelijke mate van zekerheid.
```

### civil-code-book-8-evidence-2019 p-6f50164dcb7ceb3e13715c05 (cited by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Art. 8.6. Bewijs door waarschijnlijkheid
Onverminderd de verplichting tot medewerking van alle partijen aan de bewijsvoering, kan hij die de bewijslast draagt van een negatief feit, genoegen nemen met het aantonen van de waarschijnlijkheid van dat feit.
Hetzelfde geldt voor positieve feiten waarvan het vanwege de aard zelf van het te bewijzen feit niet mogelijk of niet redelijk is om een zeker bewijs te verlangen.
Afdeling 6. Wettelijke vermoedens
```

### civil-code-book-8-evidence-2019 p-b86cdc58352d17768a57a753 (context by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Art. 8.7. Werking van de wettelijke vermoedens
Het wettelijk vermoeden dat een wet met bepaalde rechtshandelingen of feiten verbindt, wijzigt het voorwerp van het bewijs of stelt, in voorkomend geval, degene ten voordele van wie het bestaat, ervan vrij het bewijs ervan te leveren.
Het wettelijk vermoeden kan weerlegd worden, behalve:
1° wanneer de wet anders bepaalt;
2° wanneer dit vermoeden tot nietigheid van een rechtshandeling leidt;
3° wanneer dit vermoeden tot de onontvankelijkheid van een vordering in rechte leidt.
Hoofdstuk 2. Toelaatbaarheid van de bewijsmiddelen
Afdeling 1. Algemene bepalingen
```

### civil-code-book-8-evidence-2019 p-43dd546d1aa7c650edafa7c6 (context by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Art. 8.1.Definities
Wordt verstaan onder:
1° geschrift: een geheel van alfabetische tekens of van enige andere verstaanbare tekens aangebracht op een drager die de mogelijkheid biedt toegang ertoe te hebben gedurende een periode die is afgestemd op het doel waarvoor de informatie kan dienen en waarbij de integriteit ervan wordt beschermd, welke ook de drager en de transmissiemogelijkheden zijn;
2° handtekening: een teken of een opeenvolging van tekens, aangebracht met de hand, elektronisch of via ieder ander procedé, waarmee een persoon zich identificeert en waaruit zijn wilsuiting blijkt;
3° elektronische handtekening: een handtekening conform artikel 3,10° tot 3,12° van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
4° onderhandse akte: een geschrift dat rechtsgevolgen beoogt, dat door de partij(en) ondertekend wordt met de bedoeling om met de inhoud ervan in te stemmen, en dat geen authentieke akte is;
5° authentieke akte: een geschrift dat in de wettelijke vorm is verleden voor een openbare of ministerieel ambtenaar die de bevoegdheid en hoedanigheid heeft om te instrumenteren;
6° ondertekend geschrift: elke onderhandse of authentieke akte;
7° begin van bewijs door geschrift: elk geschrift dat uitgaat van degene die een rechtshandeling betwist of van degene die hij vertegenwoordigt, en waardoor de aangevoerde rechtshandeling waarschijnlijk wordt gemaakt;
8° getuigenis: een verklaring afgelegd door een derde onder de voorwaarden van de artikelen 915 en volgende en 961/1 en volgende van het Gerechtelijk Wetboek;
9° feitelijk vermoeden: een bewijsmiddel waarbij de rechter het bestaan van één of meer onbekende feiten afleidt uit het voorhanden zijn van één of meer bekende feiten;
10° bekentenis: een erkenning door een persoon of door haar bijzonder gevolmachtigde vertegenwoordiger van een feit dat rechtsgevolgen tegen hem kan hebben;
11° samengestelde bekentenis: een bekentenis die gepaard gaat met verduidelijkingen of voorbehouden die van aard zijn om de rechtsgevolgen ervan teniet te doen of te beperken;
12° eed: een plechtige verklaring van een partij voor een rechter waarbij zij de waarachtigheid van haar beweringen bevestigt;
13° toelaatbaarheid: de verenigbaarheid van het bewijs met de regels in dit boek die bepalen onder welke voorwaarden een bepaald bewijsmiddel kan uitmaken van een betwist feit;
14° bewijswaarde: de mate waarin een bewijselement de rechter overtuigt;
15° wettelijke bewijswaarde: de mate waarin een bewijsmiddel volgens de wet bewijs oplevert en de rechter en de partijen door dit bewijsmiddel gebonden zijn.
Afdeling 2. Aanvullend karakter van de bewijsregels
```

### civil-code-book-8-evidence-2019 p-03bb769e7e8e017a42b50c74 (context by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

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
Dossiernummer : 2019041329
Naar boven
Naar boven
```

### civil-code-book-8-evidence-2019 p-cba0ef3347d569e175c31ff0 (cited by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Titel
2019A12168
13 APRIL 2019. - BURGERLIJK WETBOEK - BOEK 8 : " Bewijs "(NOTA : Raadpleging van vroegere versies vanaf 14-05-2019 en tekstbijwerking tot 29-03-2024)
Bron: Justitie
Publicatie: 14 mei 2019
Nummer: 2019A12168
bladzijde: 46353
Dossiernummer: 2019-04-13/29
Inwerkingtreding : 1 november 2020
1 gearchiveerde versie
1 uitvoeringbesluit
```

### civil-code-book-8-evidence-2019 p-d03cf6d4da045900a87c2d27 (context by lk-16d499d2-4079-479a-91ae-ea4de0a2357f)

```text
Inhoudstafel
Boek 8. - Bewijs
Hoofdstuk 1. Algemene bepalingen
Afdeling 1. Definities
```

### cleaning-attendance-royal-decree-2024 p-5208533ad9be31af313c2377 (context by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Tekst
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-c33a7a892909be8feb206fc3 (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Artikel 1. De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022 evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### cleaning-attendance-royal-decree-2024 p-5970ab0a19f991b3d6ce4724 (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Art. 2. De registraties uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats:
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 9 en 10;
3° ze worden uitgevoerd op het ogenblik dat:
- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;
- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.
Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 9, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender, dit wil zeggen een verzender die de procedure van authenticatie gevolgd heeft, bepaald in het kader van het gebruik van applicaties die ter beschikking worden gesteld op de portaalsite van de sociale zekerheid, opdat hij zich daarna kan authentifieren wanneer hij meldingen doet via de ter beschikking gestelde beveiligde kanalen.
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91, lk-77b839a7-7467-4aeb-8349-afc3137451eb)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### cleaning-attendance-royal-decree-2024 p-930ded451a7a0f02c3f5c921 (context by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91, lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e, lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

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
Dossiernummer : 2024051511
Naar boven
Naar boven
```

### cleaning-attendance-royal-decree-2024 p-dbf311161c031ea68e7eb3f6 (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91, lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e, lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Titel
2024200512
15 MEI 2024. - Koninklijk besluit tot uitvoering van de artikelen 24, § 1, tweede lid, 25, § 3, 31 en 37, vijfde lid van de programmawet van 26 december 2022
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 3 juni 2024
Nummer: 2024200512
bladzijde: 69792
Dossiernummer: 2024-05-15/11
Inwerkingtreding : 1 september 2024
```

### cleaning-attendance-royal-decree-2024 p-5818f45a79f5b339e9ffdf82 (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91, lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e, lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Inhoudstafel
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-d766a665bd65894d18c75b62 (cited by lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Art. 10. De inlichtingen voortvloeiend uit de in artikel 9 vermelde unieke identificatienummers zijn:
1° voor de identificatiegegevens van de natuurlijke persoon: naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats: naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de werkplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de werkplaats.
Volgende hoedanigheden worden in aanmerking genomen: werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever of gelijkgesteld;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is: het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of één van de nummers bedoeld in artikel 8, § 1 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
HOOFDSTUK III. - Uitvoering van artikel 31 van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-c592341104ba9553ccff9876 (cited by lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Art. 11. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om:
1° de in artikel 23, 2°, van de programmawet van 26 december 2022 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 23 van de programmawet van 26 december 2022 bedoelde natuurlijke personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die vaststellen dat de sociale persoonsgegevens niet op nauwkeurige, volledige of juiste wijze zijn opgeslagen, kunnen een aanvraag tot rechtzetting indienen bij de Rijksdienst voor Sociale Zekerheid.
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die hun recht tot rechtzetting uitoefenen, zullen, ter ondersteuning van hun aanvraag, alle bewijsstukken die in aanmerking kunnen worden genomen, moeten indienen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK IV. - Uitvoering van artikel 37, vijfde lid, van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (cited by lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### cleaning-attendance-royal-decree-2024 p-347c4f7d87d464b6cf420a08 (context by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 1-2
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### cleaning-attendance-royal-decree-2024 p-273e8ffee38d7aad92867bb5 (cited by lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d)

```text
Art. 4. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens bedoeld in artikelen 9 en 10 mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Beleid en Ondersteuning.
De gegevens met betrekking tot het tijdstip van de elektronische registraties kunnen worden uitgevoerd via meerdere interactieve elektronische applicaties die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes van een bepaalde persoon.
```

### cleaning-attendance-royal-decree-2024 p-598e2e53e1da91a14f50da5c (cited by lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 5. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het moet ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens.
Het betreft:
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door de Rijksdienst voor Sociale Zekerheid om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem en de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen
```

### cleaning-attendance-royal-decree-2024 p-a4a229587f45bd0443c55ec9 (cited by lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 6. De gegevensbank maakt een onmiddellijke registratie mogelijk.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een positief ontvangstbewijs op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### cleaning-attendance-royal-decree-2024 p-946893e47b54672a0914c1b9 (cited by lk-3fc53bbc-6f92-4190-b4e4-db253080890e, lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220)

```text
Art. 7. Bij ontvangst van de in de artikelen 9 en 10 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt de Rijksdienst voor Sociale Zekerheid een ontvangstbewijs naar het registratieapparaat indien dit apparaat in die mogelijkheid voorziet.
```

### cleaning-attendance-royal-decree-2024 p-95932d6cf94cbe1ff6d35a8d (cited by lk-3fc53bbc-6f92-4190-b4e4-db253080890e, lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Art. 8. De Rijksdienst voor Sociale Zekerheid bewaart de gegevens gedurende minstens 3 jaar en hoogstens 11 jaar in geval van fraude en staat garant voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-55e01744a8f9f2e5db68f3ca (cited by lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Art. 9. Bij elke registratie dienen de volgende gegevens te worden meegedeeld:
1° één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
Voor buitenlandse werknemers die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers.
Voor buitenlandse zelfstandigen die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken zelfstandige, actieve vennoot, zaakvoerder, meewerkende echtgenoot of helper het voorwerp moet zijn van de in artikel 153 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde zelfstandigen;
2° het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht of, in het geval van een zelfstandige, een actieve vennoot, een zaakvoerder, een meewerkende echtgenoot of een helper, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;
3° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
4° het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige registratie van:
- het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022;
- de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet.
De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden.
De Rijksdienst voor Sociale Zekerheid behoudt zich het recht voor andere beschikbare gegevens te raadplegen of te combineren mits dit het mogelijk maakt er rechtstreeks of onrechtstreeks krachtens dit besluit vereiste gegevens uit af te leiden.
```

### collective-agreements-act-1968 p-bfc5ba70d9236c2d317a7fe8 (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 14. De overeenkomst wordt ondertekend door de personen die ze namens hun organisatie of in eigen naam aangaan. Deze handtekeningen kunnen worden vervangen door :
1. de vermelding dat de voorzitter en de secretaris van het paritair orgaan de door de leden goedgekeurde notulen van de vergadering hebben ondertekend;
2. de handtekening van een lid van elke organisatie die vertegenwoordigd is in het paritair orgaan waarin de overeenkomst is gesloten;
3. de handtekening van degene die de partijen bij een arbeidsgeschil heeft verzoend en die bevestigt dat de partijen hun instemming met het protocol van verzoening hebben betuigd.
```

### collective-agreements-act-1968 p-70eb1d9c62e2200d41a2baf9 (cited by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 15. De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen. Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt.
Opzegging geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-7e3db4a46db79635f21cedba (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 16.In de overeenkomst moet het volgende voorkomen :
1. de benaming van de organisaties die de overeenkomst aangaan;
2. de benaming van het paritair orgaan, indien de overeenkomst in zulk orgaan wordt aangegaan;
3. de identiteit van de personen die de overeenkomst sluiten en, indien zij buiten een paritair orgaan wordt aangegaan, de hoedanigheid waarin die personen optreden en eventueel de functie die zij in hun organisatie bekleden;
4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt, tenzij deze toepassing vindt op alle werkgevers en werknemers die ressorteren onder het paritair orgaan waarin de overeenkomst is gesloten;
5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging van de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding;
6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;
7. de datum waarop de overeenkomst wordt gesloten;
8. de handtekening van de personen die overeenkomstig artikel 14 tot ondertekenen bevoegd zijn of de in dit artikel bedoelde vermelding;
[1 9. het ondernemingsnummer of de ondernemingsnummers voor overeenkomsten gesloten voor een onderneming of voor een groep van ondernemingen;
de vestigingseenheidsnummers van de entiteiten waar de overeenkomst van toepassing is, in de gevallen dat de onderneming of de ondernemingen uit meerdere zelfstandige entiteiten bestaat.]1
[2 10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven.]2
----------
(1)<W 2010-04-28/01, art. 109, 023; Inwerkingtreding : 10-05-2010>
(2)<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>
```

### collective-agreements-act-1968 p-0515610c7e946541a576bd85 (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 17. Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt.
Toetreding geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (cited by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

