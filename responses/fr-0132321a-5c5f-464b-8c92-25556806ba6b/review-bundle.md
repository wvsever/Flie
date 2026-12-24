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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 }
]
```

## lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43

- inputSha256: `a281154ff21f3660812bd3479edc1f629f23511e2c3380d2890913d817843d90`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-0c283cdc0063b1fcf42f9577 (context), annual-holidays-laws-1971/p-0d221035e1c5fdc54647b372 (cited), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43","kind":"prohibition","title":"Annual holidays laws art. 2: holiday right proportional to service, acquired despite contrary agreement, and cannot be waived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-0d221035e1c5fdc54647b372","quote":"hebben recht op een jaarlijkse vakantie naar verhouding tot hun dienstprestaties"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-0d221035e1c5fdc54647b372","quote":"Het recht op vakantie is aan de werknemers verworven niettegenstaande elke strijdige overeenkomst. Het is de werknemer verboden van de vakantie waarop hij recht heeft, af te zien."},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-0d221035e1c5fdc54647b372","quote":"Dit besluit is van toepassing op de vakanties die moeten genomen worden vanaf 1983"}],"actor":{"text":"Employees covered by art. 1 of the coordinated laws, in full-time or part-time work arrangements.","evidenceIds":["e1"]},"action":{"text":"They are entitled to annual holiday in proportion to their service; the right is acquired notwithstanding any contrary agreement and the employee is prohibited from waiving holiday to which they are entitled.","evidenceIds":["e1","e2"]},"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Art. 1 (scope) and the royal decree's rules on transition between full-time and part-time work were not read for this proposition. For Flie this suggests a holiday request flow must not offer a 'waive holiday' or 'sell holiday' option; that is a product inference, not part of the text."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1983-01-01","evidenceIds":["e4"],"note":"Start of the wording of the first paragraph of Art. 2, inserted by royal decree no. 4 of 15 February 1982, which applies to holidays to be taken from 1983. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-372be03f-e5c3-4e21-ae38-c7298ab860b0

- inputSha256: `c1022608a8317a352a4c536084765c1d0deb86c630b6d98f2ecd88a62dd1aefa`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-82b9c1a9382390ce2f57f661 (context), holiday-royal-decree-2023-09-28/p-0404465a7ac9a9661b7e265c (cited), holiday-royal-decree-2023-09-28/p-bd6827b9b3b661ca8f3fab1f (cited), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-6820c2ee390f9b19f28d8d95 (context), holiday-royal-decree-2023-09-28/p-bd1f6f19fab35994cfa9c27f (cited), holiday-royal-decree-2023-09-28/p-9b4ebe04115c3db58f1b9e17 (cited), holiday-royal-decree-2023-09-28/p-26112325693922c2284629b5 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-372be03f-e5c3-4e21-ae38-c7298ab860b0","kind":"financial","title":"White-collar holiday taken with a new employer: paid with a flat deduction of 90% of the gross daily wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie."},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt."},{"id":"e4","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt."},{"id":"e5","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever"},{"id":"e6","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e7","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd1f6f19fab35994cfa9c27f","quote":"aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is."},{"id":"e8","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-9b4ebe04115c3db58f1b9e17","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e9","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"Employer of a white-collar worker or white-collar apprentice who takes holiday days earned with a previous employer, on the basis of a holiday certificate (vakantieattest).","evidenceIds":["e3"]},"action":{"text":"Pays single holiday pay for those days minus a flat amount of 90% of the gross daily wage of the month in which the holiday is taken; the departure holiday pay of the former employer is an advance for that holiday.","evidenceIds":["e1","e2","e4","e7","e8"]},"conditions":[{"text":"The worker hands the holiday certificates to the employer at the time the earlier-earned days are taken.","evidenceIds":["e3"]}],"exceptions":[{"text":"The employer keeps the right to apply an actual deduction per holiday day instead.","evidenceIds":["e6"]},{"text":"The deductions may not exceed the holiday pay this employer would owe for the work done with other employers during the holiday service year, had it been done in its service.","evidenceIds":["e5"]}],"timing":[{"text":"Effect from 1 January 2023, first for holiday year 2024 / holiday service year 2023.","evidenceIds":["e9"]}],"quantities":[{"text":"Flat deduction: 90% of the gross daily wage of the month of the holiday.","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","Double holiday pay is paid at the main holiday after deducting double holiday pay already paid under art. 46, § 1 (art. 48, third paragraph); its computation under arts. 38 and 39 is not in this source.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e9"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-89086708-f962-42dd-ad41-f5640f4891e1

- inputSha256: `0140730e1da10040052d6ca01a7501955a2eb74fc4f7a6f59438024b986a8344`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-0404465a7ac9a9661b7e265c (cited), holiday-royal-decree-2023-09-28/p-bd6827b9b3b661ca8f3fab1f (cited), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-82b9c1a9382390ce2f57f661 (context), holiday-royal-decree-2023-09-28/p-455d52c16fc22e8f99cfd63a (context), holiday-royal-decree-2023-09-28/p-6820c2ee390f9b19f28d8d95 (cited), holiday-royal-decree-2023-09-28/p-bd1f6f19fab35994cfa9c27f (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89086708-f962-42dd-ad41-f5640f4891e1","kind":"deadline","title":"White-collar departure holiday pay: final correction in December or at the end of the contract, reported on the payslip","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e4","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen"},{"id":"e5","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-6820c2ee390f9b19f28d8d95","quote":"Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst."},{"id":"e7","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"Employer of a white-collar worker who took holiday under a holiday certificate from a previous employer.","evidenceIds":["e1"]},"action":{"text":"Makes any corrections arising from the difference between the 10% single holiday pay paid during the holiday year, the days earned with the previous employer and the single holiday pay actually owed, net of what the previous employer already paid; informs the worker of the amount withheld or paid through the payslip.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Single holiday pay overpaid by the employer is treated as a cash advance under art. 23 of the Wage Protection Act.","evidenceIds":["e3"]}],"timing":[{"text":"In the month of December of the holiday year or, at the earliest, at the end of the employment contract (the report: the December pay settlement).","evidenceIds":["e1","e4","e5"]}],"quantities":[{"text":"Reference rate: single holiday pay of 10%.","evidenceIds":["e1"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a05aabf4-fae8-46f0-bb33-38899d9405c4

- inputSha256: `47d314359b4ca69e42f2b1a8c7e7eb60d3560aba45c31ff608fdd12093b69608`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-02-08/p-0f4fde06ab12dc2d087da695 (context), holiday-royal-decree-2023-02-08/p-e7792b33dde848ab2afa314a (cited), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-d4edf0dc2274eff73ac02eb7 (context), holiday-royal-decree-2023-02-08/p-51c37268078c24d8468082ce (cited), holiday-royal-decree-2023-02-08/p-e1aabfb8ddcf874cdce62ad4 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a05aabf4-fae8-46f0-bb33-38899d9405c4","kind":"financial","title":"White-collar workers unable to take carried-over holiday: employer pays the holiday pay by 31 December of the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-e7792b33dde848ab2afa314a","quote":"De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1"},{"id":"e2","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-e7792b33dde848ab2afa314a","quote":"De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid."},{"id":"e3","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-51c37268078c24d8468082ce","quote":"Dit artikel is alleen van toepassing op de bedienden."},{"id":"e4","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-51c37268078c24d8468082ce","quote":"Het gaat om een voorafbetaling van het normale loon voor de overgedragen vakantie die betrekking heeft op de vakantiedagen die niet konden worden opgenomen op 31 december van het vakantiejaar."},{"id":"e6","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"Employer of a white-collar worker (bediende) who, at the end of the holiday year, cannot take holiday for a cause in art. 64, 1°/1.","evidenceIds":["e1","e3"]},"action":{"text":"Pays the holiday pay for the days still to be taken within the 24 months, as set in art. 67, second paragraph (new art. 67bis of the 1967 decree).","evidenceIds":["e2"]},"conditions":[{"text":"Applies only to white-collar workers; the report calls it an advance payment of normal pay for the carried-over days not taken by 31 December of the holiday year.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest on 31 December of the holiday year.","evidenceIds":["e2"]}],"limitations":["Research package rq-4fa218e75c4acd237960e3bd9cd1664d; reading of the royal decree of 8 February 2023 (Gazette 16 March 2023, numac 2023201201) as published on Justel, an amending decree of the royal decree of 30 March 1967 on annual holidays; not a consolidated text of the 1967 decree.","Art. 9 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments of the amended articles and their current consolidated wording were not checked; current applicability is unverified.","The causes are given only by reference to arts. 16 and 41 of the 1967 decree (blue-collar and white-collar assimilated days); those lists are not in this source. The causes named in English below come from the report to the King and must be matched to the numbered points in the consolidated 1967 decree before use.","Art. 67, second paragraph of the 1967 decree (how the amount is computed) is not in this source. Construction manual workers (PC 124) are blue-collar; this article does not concern them per its own wording.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"First day of holiday year 2024. The amending royal decree of 8 February 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b381ba07-d1af-448c-9fe0-e15c7f169a14

- inputSha256: `2547460bb99edc74930d45c2ea1da85226945b8d91ac1c56ad70ad4c876d8f20`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-fd9a290e39acb66cf66f57fe (context), annual-holidays-royal-decree-1967/p-56987bf24b6df849c53404e2 (cited), annual-holidays-royal-decree-1967/p-095f7ad0064a182bc2470f9f (context), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b381ba07-d1af-448c-9fe0-e15c7f169a14","kind":"financial","title":"Royal decree 30 March 1967 art. 49: a manual worker who became white-collar in the service year: employer pays simple holiday pay less a flat 90% of the gross daily wage of the holiday month (or an actual deduction per holiday day) and double holiday pay less the gross double holiday pay the holiday fund paid","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e9","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"The employer of a white-collar worker who worked as a manual worker during the holiday service year.","evidenceIds":["e1"]},"action":{"text":"Pays simple holiday pay less a flat amount of 90% of the gross daily wage of the month in which the white-collar worker takes the holiday, and double holiday pay computed under arts. 38 or 39 less the gross double holiday pay already paid by the holiday fund; both after the art. 15 withholding.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The deduction may not exceed what the employer would have owed if the work had been done as a white-collar worker in its service.","evidenceIds":["e3"]},{"text":"At the white-collar worker's request, the employer explains in detail, in an understandable overview through the most suitable channel, the calculation method applied and the settlement rules.","evidenceIds":["e6"]},{"text":"Simple holiday pay overpaid by the employer is treated as an advance in money within the meaning of art. 23 of the Act of 12 April 1965 on the protection of workers' pay.","evidenceIds":["e7"]}],"exceptions":[{"text":"The flat calculation does not affect the employer's right to apply an actual deduction per holiday day instead (art. 49, fifth paragraph).","evidenceIds":["e5"]}],"timing":[{"text":"Corrections in December of the holiday year or at the earliest at the end of the contract.","evidenceIds":["e4"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Relevant to construction when a manual worker becomes a foreman or site manager under a white-collar contract during a year. The art. 15 withholding (1%) referred to is outside this passage. The present wording replaced the earlier art. 49 by art. 3 of the royal decree of 28 September 2023, in force 1 January 2023 (Justel annotation; amending decree archived as holiday-royal-decree-2023-09-28). Flie should record the date of a change of worker category so payroll can apply this (product inference).","Second-reader check 2026-12-08: limitation corrected. Art. 49 was not inserted in 2023: art. 3 of the archived amending decree of 28 September 2023 says the article 'wordt vervangen' (is replaced). No claim changed; both deductions apply 'after the withholding of art. 15', which the action does not repeat.","LR5 improvement 2026-12-11: art. 49 (as replaced by the royal decree of 28 September 2023) read in full; its seven paragraphs are simple pay, double pay, cap, December corrections, actual per-day deduction, explanation on request and overpayment as advance. The title no longer says simple pay is reduced by what the holiday fund paid: the first paragraph sets a flat 90% of the gross daily wage of the holiday month, and only double pay is net of what the fund paid. The fifth paragraph's option of an actual deduction per holiday day was added as an exception, and the sixth and seventh paragraphs as conditions (evidence e5 to e7). The art. 15 withholding is now named in the action; its amount stays outside this passage. Which method the employer uses is its own choice; the decree states no default between them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e9"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bd45fcae-a818-4a8a-9c71-895ba921368c

- inputSha256: `1e674a7083488956fedc4583abb9f893440d08fd2f829a955958b2041e66a2c6`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (context), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (cited), employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd45fcae-a818-4a8a-9c71-895ba921368c","kind":"exception","title":"Employee liability limited to fraud, serious fault and habitual light fault; deductions from pay only per the Wage Protection Act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Op straffe van nietigheid mag niet worden afgeweken"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>"}],"actor":{"text":"Employee causing damage to the employer or third parties in performing the contract.","evidenceIds":["e1"]},"action":{"text":"Is liable only for fraud and serious fault, and for light fault only if habitual rather than accidental.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Damages agreed after the facts or set by a court may be deducted from wages only under art. 23 of the Act of 12 April 1965.","evidenceIds":["e4"]}],"exceptions":[{"text":"No derogation on pain of nullity, except towards the employer by generally binding collective agreement; protected whistleblower reports are never such fault.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: do not automate deductions for damage (e.g. vehicle or tool damage) from time or mileage data.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-15","evidenceIds":["e7","e8"],"note":"Start of the whistleblower exception for the private sector (Art. 18, last paragraph), the latest part of the wording in this record. The similar paragraph for federal public bodies and the integrated police applies from 2 January 2023; the liability limits themselves are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8

- inputSha256: `59c8cef73a4a38516b2a558b30289688b1ca3c0525631b2d7c63b1f628cae60b`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-0404465a7ac9a9661b7e265c (context), holiday-royal-decree-2023-09-28/p-bd6827b9b3b661ca8f3fab1f (cited), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (cited), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-9b4ebe04115c3db58f1b9e17 (context), holiday-royal-decree-2023-09-28/p-26112325693922c2284629b5 (cited), holiday-royal-decree-2023-09-28/p-ea508dfe678e3cd1c68b9b26 (context), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8","kind":"obligation","title":"White-collar holiday pay offsetting: employer gives a detailed overview of the calculation on request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-c63f90f97839e0e02b7b7316","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-26112325693922c2284629b5","quote":"via het meest geschikte kanaal (elektronisch of op papier)"},{"id":"e5","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"Employer applying the offsetting of arts. 48 or 49 of the 1967 decree to a white-collar worker.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the worker in detail, in a comprehensible overview, of the calculation method applied and the offsetting rules.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On the worker's request, through the most suitable channel (the report: electronic or paper).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728

- inputSha256: `30519c7c1311f1271b3911e16c89fe7bc5d692109f3925f75fc0fd1bd58567f7`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-e72a9447833bca47e7aa0279 (context), annual-holidays-royal-decree-1967/p-c38cbd5dfab7430dd23601f9 (cited), annual-holidays-royal-decree-1967/p-e97480c933a72d5f696f1967 (cited), annual-holidays-royal-decree-1967/p-70a7ce9f545d6f1cfdfd9b95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728","kind":"deadline","title":"Royal decree 30 March 1967 art. 21, para. 2: employer keeps supporting documents for civic duties, public mandate, social judge, union mission, social promotion and lock-out until 31 December of the fourth year after the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"De stukken tot staving worden ambtshalve aan het bevoegde vakantiefonds toegezonden in geval van :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"De stukken tot staving van de andere bij artikel 16 bedoelde dagen arbeidsonderbreking ten gevolge van :"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"het vervullen van burgerplichten zonder behoud van loon;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"de deelneming aan cursussen, stages of studiedagen gewijd aan sociale promotie;"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"een lock-out;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e97480c933a72d5f696f1967","quote":"worden door de werkgever bewaard tot 31 december van het vierde jaar dat volgt op het jaar waarin de vakantie moet verleend worden; de werkgever bezorgt de stukken aan de vakantiefondsen zo zij het vragen."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e97480c933a72d5f696f1967","quote":"(5)<KB 2019-12-20/31, art. 4, 058; Inwerkingtreding : 01-01-2020>"}],"actor":{"text":"The employer of a manual worker.","evidenceIds":["e6"]},"action":{"text":"Keeps the supporting documents for the listed interruption days and sends them to the holiday funds on request.","evidenceIds":["e6"]},"conditions":[{"text":"Applies to days of interruption for civic duties without pay, a public mandate, serving as social-court judge, a union mission, social-promotion courses, internships or study days, and a lock-out.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"For work accidents, occupational disease, maternity and paternity, illness, military duty, strike-related unemployment and other listed causes, the supporting documents are sent ex officio to the holiday fund by the insurer, Fedris, the employer, the authority or the union, as listed in para. 1.","evidenceIds":["e1"]}],"timing":[{"text":"Until 31 December of the fourth year following the year in which the holiday must be granted.","evidenceIds":["e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Para. 2 begins in one passage and ends in the next; the list items 2° to 4° are not quoted but are read in the source. This sets a document-retention period for the employer, relevant to Flie's retention design for absence evidence (REG privacy and retention), but Flie's retention rules were not compared here. Whether the documents are now replaced by electronic declarations was not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e8"],"note":"Latest start date that the Justel consolidation shows for the causes listed in Art. 21, para. 1, to which the exception in this record refers. The retention duty of para. 2 itself has applied in this wording since 1 January 2003."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5a82fcf-b442-4590-aa33-4793d119ba12

- inputSha256: `867b34e51884323f8128a9bce539e4ae48012420f04eb4ccfcc20186dff29004`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-0fb7dea9cf960da2579317a2 (context), annual-holidays-royal-decree-1967/p-1a6b6819cf7134e8e15dd991 (cited), annual-holidays-royal-decree-1967/p-58dd5f4cd45ca801a01a3195 (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5a82fcf-b442-4590-aa33-4793d119ba12","kind":"deadline","title":"Royal decree 30 March 1967 art. 64, 1°/1: holiday not taken because of illness, accident, maternity, birth, adoption, foster or prophylactic leave must be taken within 24 months after the end of the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"onverminderd de bepaling onder 1"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"moet de nog op te nemen vakantie ingevolge "},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"n der oorzaken van de schorsingen voorzien in de artikelen 16, 1"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;]2"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"(2)<KB 2023-02-08/08, art. 5, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e6","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"Workers (manual or white-collar) who could not take holiday because of a suspension cause listed in arts. 16 or 41.","evidenceIds":["e2","e3"]},"action":{"text":"The remaining holiday must be taken within twenty-four months after the end of the holiday year to which it relates.","evidenceIds":["e4"]},"conditions":[{"text":"Only for the listed suspension causes (by reference to art. 16, 1° to 4°, 15°, 18°, 19°, 22°, 24° and art. 41 equivalents: work accident or occupational disease, other accident or illness, maternity rest, paternity leave, prophylactic leave, birth and adoption leave, foster-care and foster-parent leave).","evidenceIds":["e3"]}],"exceptions":[{"text":"Without prejudice to the general rule in 1° (holiday within twelve months after the service year).","evidenceIds":["e1"]}],"timing":[{"text":"Twenty-four months after the end of the holiday year to which the days relate. Inserted by the royal decree of 8 February 2023 (Justel annotation: in force 1 January 2023); under art. 9 of that decree it has effect from 1 January 2023 and applies for the first time to holiday year 2024 (holiday service year 2023), so days of holiday year 2023 are not carried over under this rule; days of holiday year 2024 must be taken by the end of 2026.","evidenceIds":["e4","e5","e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The mapping from article items to causes is based on art. 16 read in the archive and Flie's legal-sources notes on the royal decree of 8 February 2023 (separate source, not cited here); possible overlap with propositions on that source should be checked by the reviewer. For manual construction workers, payment of carried-over holiday by the holiday fund was not verified. Flie's holiday balance view would need to keep carried-over days per year of origin (product inference).","Second-reader check 2026-12-08: title corrected from 'may be taken' to 'must be taken': the text says 'moet ... worden opgenomen in de vierentwintig maanden', as the action already stated. No other change.","LR5 improvement 2026-12-11: timing now cites art. 9 of the royal decree of 8 February 2023 (e6): the 24-month carry-over first applies to holiday year 2024, holiday service year 2023, not to holiday year 2023. Related rules inserted by the same decree (art. 66, b), right kept even with collective holiday; art. 67bis, white-collar holiday pay for carried-over days by 31 December of the holiday year) are noted but not claimed here. Formal review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"First day of holiday year 2024. The amending royal decree of 8 February 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207

- inputSha256: `d20fe21f5080f22be0530393b749866e642a26fa397f24c69db329ac5ebb8f17`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-02-08/p-bbabe9bb750ae5f5a3afea98 (context), holiday-royal-decree-2023-02-08/p-1aa2abd54b719ffb28e93e40 (cited), holiday-royal-decree-2023-02-08/p-0f4fde06ab12dc2d087da695 (cited), holiday-royal-decree-2023-02-08/p-e7792b33dde848ab2afa314a (context), holiday-royal-decree-2023-02-08/p-0bcef85e0d9be6b78bd7e6e3 (context), holiday-royal-decree-2023-02-08/p-c7f5498825f7d8b505997501 (cited), holiday-royal-decree-2023-02-08/p-b1927fe4aad9b750dc8dff03 (context), holiday-royal-decree-2023-02-08/p-e7d0cea1885509385b273f1d (context), holiday-royal-decree-2023-02-08/p-886dfd97b29824576ad18c24 (cited), holiday-royal-decree-2023-02-08/p-d4edf0dc2274eff73ac02eb7 (cited), holiday-royal-decree-2023-02-08/p-51c37268078c24d8468082ce (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207","kind":"deadline","title":"Holiday not taken because of illness, accident, maternity and listed leave: taken within 24 months after the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-1aa2abd54b719ffb28e93e40","quote":"worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben"},{"id":"e2","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-0f4fde06ab12dc2d087da695","quote":"behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de twaalf maanden die op het einde van het vakantiedienstjaar volgen"},{"id":"e3","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-0f4fde06ab12dc2d087da695","quote":"behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de vierentwintig maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben"},{"id":"e4","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7f5498825f7d8b505997501","quote":"zijn vakantie opnemen tot bij het verstrijken van de 24 maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben."},{"id":"e5","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-886dfd97b29824576ad18c24","quote":"de vakantie moet worden toegekend binnen de twaalf maanden die volgen op het einde van het vakantiedienstjaar."},{"id":"e6","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-d4edf0dc2274eff73ac02eb7","quote":"moet worden toegekend binnen de 24 maanden die op het einde van het vakantiejaar volgen."},{"id":"e7","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"Employee (blue-collar or white-collar) who could not take holiday because of one of the suspension causes listed in new art. 64, 1°/1 and art. 66, b) of the 1967 decree; per the report to the King: accident at work, occupational disease, ordinary illness or accident, maternity rest, paternity or birth leave, prophylactic leave, adoption leave, foster-care leave or foster-parent leave.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Keeps the right to the remaining holiday days, even under collective holiday, and takes them within the 24 months following the end of the holiday year to which the days relate.","evidenceIds":["e1","e3","e6"]},"exceptions":[{"text":"For the other causes listed in art. 66, a) (arts. 16, 5° to 10°, 12° and 16°, and 41, 5° to 10°, 12° and 14°), the right lasts only until 12 months after the end of the holiday service year; the report says this general 12-month principle of art. 64, 1° stays.","evidenceIds":["e2","e5"]}],"timing":[{"text":"24 months after the end of the holiday year (not the holiday service year). Effect from 1 January 2023, first for holiday year 2024 / holiday service year 2023.","evidenceIds":["e1","e4","e7"]}],"quantities":[{"text":"24 months for the listed causes; 12 months after the end of the holiday service year otherwise.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-4fa218e75c4acd237960e3bd9cd1664d; reading of the royal decree of 8 February 2023 (Gazette 16 March 2023, numac 2023201201) as published on Justel, an amending decree of the royal decree of 30 March 1967 on annual holidays; not a consolidated text of the 1967 decree.","Art. 9 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments of the amended articles and their current consolidated wording were not checked; current applicability is unverified.","The causes are given only by reference to arts. 16 and 41 of the 1967 decree (blue-collar and white-collar assimilated days); those lists are not in this source. The causes named in English below come from the report to the King and must be matched to the numbered points in the consolidated 1967 decree before use.","How the carried-over days are paid to blue-collar workers (paid by the holiday fund, not the employer) is not in this decree's assigned passages and was not verified.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"First day of holiday year 2024. The amending royal decree of 8 February 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41

- inputSha256: `92d37dd2d501597e14fcf42eb2e0d18758d564701eb7074c143e4e3b28b34199`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), annual-holidays-royal-decree-1967/p-fd9a290e39acb66cf66f57fe (cited), annual-holidays-royal-decree-1967/p-56987bf24b6df849c53404e2 (context), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41","kind":"financial","title":"Royal decree 30 March 1967 art. 48: new employer pays a white-collar worker's holiday taken on a previous employer's certificate, deducting 90% of the gross daily wage, with December correction","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965"},{"id":"e8","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"A white-collar worker taking holiday earned with a previous employer, and the employer employing them at that time.","evidenceIds":["e1","e2"]},"action":{"text":"The worker hands over the holiday certificates; the employer pays simple holiday pay with a flat deduction of 90% of the gross daily wage of the month of the holiday, and explains the calculation on request.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"The employer may instead apply an actual deduction per holiday day.","evidenceIds":["e4"]}],"timing":[{"text":"Corrections in December of the holiday year or at the earliest at the end of the contract; overpaid simple holiday pay is treated as a cash advance under the Wage Protection Act, art. 23.","evidenceIds":["e3","e6"]}],"quantities":[{"text":"Flat deduction of 90% of the gross daily wage.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","The present wording replaced the earlier art. 48 by art. 2 of the royal decree of 28 September 2023, in force 1 January 2023 (Justel annotation; amending decree archived as holiday-royal-decree-2023-09-28). Double holiday pay rules in the third paragraph and the cap in the fifth not summarised.","Second-reader check 2026-12-08: limitation corrected. Art. 48 was not inserted in 2023: art. 2 of the archived amending decree of 28 September 2023 says the article 'wordt vervangen' (is replaced). No claim changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e8"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56

- inputSha256: `93c6bbc89a05e5d44537e6b399b8a17ccc963ffd94e163679731422c217a2c11`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (cited), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56","kind":"obligation","title":"Royal decree of 27 December 2007, article 23: paying social security withholdings (30bis/30ter, § 4) to the NSSO","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"1969 ingehouden sommen moeten, gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer,"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"overschrijvingsformulier moeten, naast de naam, het ondernemingsnummer en in voorkomend geval het adres\nvan de aannemer of onderaannemer ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de\ndatum, [1 de referentie]1 en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur worden"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"Het in [1 de artikelen 30bis, § 4, zesde lid, en 30ter, § 4, zesde lid,]1, bedoelde attest is geldig gedurende twintig\ndagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"eerste lid bedoelde storting, aan de Rijksdienst alle nodige inlichtingen voor de aanrekening van die storting, en"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"Wanneer de storting wordt gedaan door een kredietinstelling of een andere derde moet bovendien melding\nworden gemaakt van de naam en het adres van de persoon die gehouden is de storting te doen"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-043dc82d3e2cb88de31fdf2c","quote":"(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>"}],"actor":{"text":"Principal, contractor or subcontractor that withheld sums under articles 30bis, § 4, or 30ter, § 4, of the Act of 27 June 1969.","evidenceIds":["e1","e4"]},"action":{"text":"Pays the withheld sums to the State account of the National Social Security Office, stating on the transfer the (sub)contractor's name, enterprise number and where applicable address, the words 'Art. 30bis' or '30ter' as the case may be, and the invoice date, reference and amount excluding VAT; where applicable sends the NSSO all information needed to allocate the payment.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Where a credit institution or other third party makes the payment, the name and address (and where applicable enterprise number) of the person obliged to pay must also be stated.","evidenceIds":["e5"]}],"timing":[{"text":"Simultaneously with the payment to the contractor or subcontractor; the 30bis/30ter, § 4, sixth paragraph, certificate is valid for twenty days after issue by the NSSO.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Certificate validity: twenty days after issue.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","The 'State account' wording results from an amendment by royal decree 2026-02-04/02 recorded with entry into force on 15 December 2025; the account details and the NSSO's prescribed electronic channel are not in this text.","The withholding percentages and thresholds themselves are in articles 30bis and 30ter of the Act of 27 June 1969, not in this decree; the NSSO may ask for further information or documents (article 23, last paragraph). Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 4 (p-07a31f6a647d23be01194a45, Justel text updated to 02.07.2026) sets 35 percent of the amount owed excluding VAT, limited to the debts, a certificate route from invoices of 7,143 euro (an amount the King may adjust) and leaves the certificate validity to the King, which art. 23, second paragraph, of this decree fixes at twenty days. Arts. 24 and 25 of this decree (p-a54ee50b6b3feac572865b74, p-c239040729e2b95b2c9be4ce) have the NSSO allocate the payment within ten working days and refund unused amounts on request within three months. Current force not certified.","Cross-check 2026-12-09 (RSZ notice and web page, not law; rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5): the account and channel that this decree does not give are in RSZ guidance: account 'Retenue Sociale Inhoudingen', IBAN BE76 6790 0001 9295, BIC GEBABEBB, paid at the same moment as the invoice with the structured communication produced by CheckInhoudingsplicht or the BillRetainment 'paymentPreparations' operation. RSZ practice thus replaces the free-text mentions of art. 23 ('Art. 30bis', invoice date, reference and amount) by a structured communication tied to a prepared payment; no archived text amends art. 23 to say so.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): SUPERSEDES edge added to lk-49633d77-569c-4937-a61a-472a4634161d (art. 23 as first published, applied until 31 August 2013). Claims unchanged; the earlier formal review bound only the previous digest and is re-recorded after review."],"relationships":[{"type":"SUPERSEDES","target":"lk-49633d77-569c-4937-a61a-472a4634161d","evidenceIds":["e4","e5"],"note":"Replaces the 2007 third paragraph of art. 23 (separate letter with the signed RSZ form, works identification number, stage of works and invoice copy, lk-49633d77-569c-4937-a61a-472a4634161d) with the current third paragraph (all information needed to allocate the payment), replaced by the royal decree of 17 July 2013, art. 4, in force 1 September 2013; the third-party payer paragraph continues. Claims of this record unchanged; only the relationship is added."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e7"],"note":"Start of the wording that names the State account of the National Social Security Office (Art. 23, second amendment). An earlier wording applied before this date; other parts quoted here date from 1 September 2013."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-41b4413e-b2e0-4eb6-988c-dd250bb86702

- inputSha256: `0e44aa7f0fbdb7d2374dad8c0bdf2713085076ad67d6dfd2c4fbe2fa8007c632`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-91c08314f3d6bf195d33da22 (context), employment-contracts-act-1978/p-8def1398d6ac545da0060126 (cited), employment-contracts-act-1978/p-c58bedfbb236ee45cc052851 (context), employment-contracts-act-1978/p-0ccaa28238a67ee0cf50909a (context), employment-contracts-act-1978/p-d98cca7e5a7e61bf7682dd8d (cited), employment-contracts-act-1978/p-cc76265c08c8e65ebb78476e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-41b4413e-b2e0-4eb6-988c-dd250bb86702","kind":"deadline","title":"Homeworker unfit for work: inform the employer immediately and deliver a medical certificate within two working days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8def1398d6ac545da0060126","quote":"1� onmiddellijk zijn werkgever op de hoogte brengen van zijn arbeidsongeschiktheid :"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8def1398d6ac545da0060126","quote":"2� binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8def1398d6ac545da0060126","quote":"Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8def1398d6ac545da0060126","quote":"dan kan aan de werknemer het recht worden ontzegd op de in de artikelen 52, 54, 55, 70, 71, 73, 119.10 en 119.12 bedoeld loon voor de dagen van ongeschiktheid die de dag van het overhandigen of het sturen van het getuigschrift voorafgaan."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8def1398d6ac545da0060126","quote":"bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d98cca7e5a7e61bf7682dd8d","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-d98cca7e5a7e61bf7682dd8d","quote":"<W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>"}],"actor":{"text":"Homeworker unfit for work due to illness or accident.","evidenceIds":["e1"]},"action":{"text":"Informs the employer immediately and sends or hands over a medical certificate within two working days of the start of incapacity.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Force majeure; a collective agreement or work rules may set another term.","evidenceIds":["e3","e5"]},{"text":"Arts. 119.3 to 119.12, including this article, do not apply to employees covered by the National Labour Council collective agreement on telework (art. 119.1, § 2).","evidenceIds":["e6"]}],"timing":[{"text":"Certificate within 2 working days from the day of incapacity.","evidenceIds":["e2"]}],"quantities":[{"text":"Late certificate: the guaranteed wage may be refused for days before delivery.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 119.9 derogates from art. 31 § 2 (the general rule for other workers), which was not read; do not apply this two-day rule to ordinary workers without reading art. 31.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (force majeure). No claim text changed.","Review 2026-12-10 (Opus, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns sickness notice and guaranteed wage of homeworkers, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Added the telework exclusion of art. 119.1, § 2, with its quote, because it limits who this article reaches."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-28","evidenceIds":["e8"],"note":"Start of the telework exclusion in Art. 119.1, para. 2, the latest part of the wording in this record. The notification rule of Art. 119.9 itself has applied since 1 March 1997."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6af8e1f7-8908-4678-b95e-58f87c46774c

- inputSha256: `b4b08b1804e714df6f3b6f2404139a4fff0e61bd8b86ea7a58909d4d409f9f1b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-5815f2d66ed8eac7a44c2d60 (context), employment-contracts-act-1978/p-9efa8135abb33a8382b5e1d2 (cited), employment-contracts-act-1978/p-e68d434329c55715117cddff (context), employment-contracts-act-1978/p-0ccaa28238a67ee0cf50909a (context), employment-contracts-act-1978/p-d98cca7e5a7e61bf7682dd8d (cited), employment-contracts-act-1978/p-cc76265c08c8e65ebb78476e (context), employment-contracts-act-1978/p-707930b12637094b0c35025e (context), employment-contracts-act-1978/p-c56d7d309b4ccd82796cb624 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-6af8e1f7-8908-4678-b95e-58f87c46774c","kind":"financial","title":"Homework cost allowance: flat 10% of wage absent a contractual term or collective agreement","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-9efa8135abb33a8382b5e1d2","quote":"is een forfaitair bedrag van 10 % van het loon verschuldigd als vergoeding van de kosten die aan de huisarbeid verbonden zijn, tenzij de werknemer met verantwoordingsstukken aantoont dat de werkelijke kosten hoger zijn dan 10 % van het \" loon \"."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d98cca7e5a7e61bf7682dd8d","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c56d7d309b4ccd82796cb624","quote":"de vergoeding van de kosten die verbonden zijn aan de huisarbeid;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-9efa8135abb33a8382b5e1d2","quote":"bij ontstentenis van een collectieve arbeidsovereenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-d98cca7e5a7e61bf7682dd8d","quote":"<W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>"}],"actor":{"text":"Employer of a homeworker.","evidenceIds":["e1"]},"action":{"text":"Owes a flat cost allowance of 10% of the wage when the contract does not set the cost reimbursement and no collective agreement regulates it.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"Higher actual costs if the worker proves them with supporting documents.","evidenceIds":["e1"]},{"text":"Arts. 119.3 to 119.12, including this article, do not apply to employees covered by the National Labour Council collective agreement on telework (art. 119.1, § 2).","evidenceIds":["e2"]}],"quantities":[{"text":"10% of wage.","evidenceIds":["e1"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 119.6. Does not cover telework allowances under the NLC telework agreement or tax rules.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Opus, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns the cost allowance owed to homeworkers, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Added the telework exclusion of art. 119.1, § 2, with its quote, because it limits who this article reaches. Also quoted art. 119.4, § 2, 4° (the written homework contract states the cost reimbursement) and the collective-agreement condition of art. 119.6."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-28","evidenceIds":["e7"],"note":"Start of the telework exclusion in Art. 119.1, para. 2, the latest part of the wording in this record. The allowance rule of Art. 119.6 itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9747ec07-467f-4889-8ef5-66d5a5dcd787

- inputSha256: `4996c00de5bf3d87ba427759789f6025ebbcee1508847375d0b49ca8a3f2cf45`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (context), pc124-cao-2019-09-30-travel/p-222b8229f807b0af64a20df2 (cited), pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (cited), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (context), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (cited), pc124-cao-2019-09-30-travel/p-8dbfdef2d688257b87aea9eb (context), pc124-cao-2023-06-26-travel/p-8a6f3caa73d093cb06cb5991 (context), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (cited), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9747ec07-467f-4889-8ef5-66d5a5dcd787","kind":"financial","title":"PC 124 travel CAO 2019 art. 4: travel-cost reimbursement from the first kilometre under scale A (train) or B (other means), combined modes calculated separately","actor":{"text":"PC 124 employer reimbursing blue-collar workers' travel costs.","evidenceIds":["e1"]},"action":{"text":"Reimburses travel costs from the first kilometre: scale A gives the weekly amount per train-card distance for train travellers; scale B gives the weekly amount for the actual total daily distance for other means of transport.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"When several means of transport are used, the contribution is calculated separately for the train part (scale A) and the other part (scale B) and added up.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"A worker travelling by bicycle receives a bicycle allowance instead of the travel-cost reimbursement of art. 4 and the mobility allowance (art. 6, in the 2019 wording and as replaced from 1 September 2023 and 1 October 2026, which keep this substitution).","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Scales A and B are adapted at each change in railway tariffs; each new scale is deposited at the FPS Employment registry after agreement of the signatory parties.","evidenceIds":["e6"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","The scale amounts are in separately deposited scale documents (archived scale sources pc124-barema-a-2026-02-01 and pc124-barema-b-2026-02-01 were not read for this proposition).","LR5 improvement 2026-12-11: added the bicycle allowance (art. 6) as an exception to the art. 4 reimbursement.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre."},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"totale afstand die per dag wordt afgelegd. réellement parcourue par jour."},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais"},{"id":"e16","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e16"],"note":"Start of the latest wording that this record quotes: the bicycle allowance of Art. 6 as replaced by Art. 4 of the agreement of 5 February 2026, which Art. 6, second paragraph, of that agreement defers to this date. The reimbursement rule of Art. 4 itself has applied since 1 December 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-afca372f-c806-48f4-b32d-699b4b24d3fd

- inputSha256: `db58b484087aad9bb10f0529109859a3e4a7d99546eb50c0210b3e2db3e6481b`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afca372f-c806-48f4-b32d-699b4b24d3fd","kind":"exception","title":"Labour Act art. 20bis: annualised \"small flexibility\" through the work rules or a collective agreement (±2 h a day up to 9 h, ±5 h a week up to 45 h)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Deze overschrijding kan enkel toegestaan worden door een in het paritair comit"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"Employer whose work rules or collective agreement introduce a variable schedule under art. 20bis, and its employees.","evidenceIds":["e1"]},"action":{"text":"May exceed the limits of art. 19, provided the work rules or agreement state at least the average weekly working time and the hours to be worked over a reference period of a calendar year (or another fixed period of twelve consecutive months), and the permitted deviations from the daily and weekly limits.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Daily deviation at most two hours, daily working time at most nine hours; weekly deviation at most five hours, weekly working time at most 45 hours.","evidenceIds":["e3","e4"]},{"text":"Public holidays and periods of suspension of the employment contract count as working time for the annual calculation.","evidenceIds":["e5"]}],"exceptions":[{"text":"The annual number of hours may be exceeded by up to 65 hours per calendar year when arts. 25 and 26, § 1, 3° apply, only by a collective agreement concluded in the joint committee when additional hiring is not possible.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Reference period: one calendar year or another fixed period of twelve consecutive months; it cannot be departed from.","evidenceIds":["e2"]}],"quantities":[{"text":"±2 h/day, max 9 h/day; ±5 h/week, max 45 h/week; +65 h per calendar year in the § 4 case.","evidenceIds":["e3","e4","e6"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","The new schedules must also be adapted in the work rules (art. 6, 1° of the Act of 8 April 1965); that procedure is not analysed here.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: Art. 20bis as amended by the Act of 5 March 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### annual-holidays-laws-1971 p-0c283cdc0063b1fcf42f9577 (context by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

```text
Artikel 1. Deze gecoördineerde wetten zijn toepasselijk op de personen die onderworpen zijn aan de sociale zekerheidsregelingen voor :
1° werknemers;
2° (opgeheven) <W 2002-12-24/31, art. 154, 023; Inwerkingtreding : 01-01-2003>
3° zeelieden ter koopvaardij.
Zij zijn evenwel niet toepasselijk op :
1° de handarbeiders die onttrokken zijn aan de regeling voor de jaarlijkse vakantie van de werknemers krachtens de bepalingen van het artikel 2, § 1, 2° en 4°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° de categorieën van personen die met een andere wettelijke jaarlijkse vakantieregeling begunstigd zijn.
```

### annual-holidays-laws-1971 p-0d221035e1c5fdc54647b372 (cited by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

```text
Art. 2. (De werknemers bedoeld in artikel 1, zowel zij die in het stelsel van voltijdse arbeid als zij die in het stelsel van deeltijdse arbeid tewerkgesteld zijn, hebben recht op een jaarlijkse vakantie naar verhouding tot hun dienstprestaties.
De Koning bepaalt wat in de zin van deze wetten moet worden verstaan onder overgang van het ene arbeidsstelsel naar het andere.) <KBN4 1982-02-15/02,Art.1, 003> (Nota : artikel 3 van KBN4 1982-02-15/02 bepaalt : "Dit besluit is van toepassing op de vakanties die moeten genomen worden vanaf 1983")
Het recht op vakantie is aan de werknemers verworven niettegenstaande elke strijdige overeenkomst. Het is de werknemer verboden van de vakantie waarop hij recht heeft, af te zien.
```

### annual-holidays-laws-1971 p-79149387101701d4544feb11 (context by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

```text
Art. 2bis. <ingevoegd bij KB 2001-06-10/58, art. 11; Inwerkingtreding : 01-01-2003> Voor de toepassing van deze gecoördineerde wetten en de uitvoeringsbesluiten ervan gelden de definities van de arbeidstijdgegevens zoals vastgesteld bij koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
```

### holiday-royal-decree-2023-09-28 p-82b9c1a9382390ce2f57f661 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Tekst
```

### holiday-royal-decree-2023-09-28 p-0404465a7ac9a9661b7e265c (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Artikel 1. Artikel 46, § 2, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, laatst gewijzigd bij het koninklijk besluit van 8 februari 2023, wordt aangevuld met de bepaling onder 9°, luidende:
"9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.".
```

### holiday-royal-decree-2023-09-28 p-bd6827b9b3b661ca8f3fab1f (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Art. 2. Artikel 48 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-c63f90f97839e0e02b7b7316 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 3. Artikel 49 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-6820c2ee390f9b19f28d8d95 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan artikel 9, § 1, tweede lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 46, 48 en 49 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doel om uitvoering te geven aan de vraag om het voorgenoemd koninklijk besluit in overeenstemming te brengen met de bepalingen van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
De huidige praktijk, waarbij het enkel vakantiegeld in één keer en volledig wordt afgetrokken op het ogenblik dat de bediende zijn hoofdvakantie neemt, is immers niet in overeenstemming met de voorgenoemde wet van 12 wet 1965.
De sociale partners hebben zich over deze problematiek gebogen en in het advies nr. 2.242 van 28 september 2021 van de Nationale Arbeidsraad (NAR) er zich toe verbonden om tot een voorstel van oplossing te komen.
In zijn advies nr. 2.297 van 1 juni 2022 heeft de NAR de problematiek geanalyseerd en een voorstel van oplossing uitgewerkt. Deze nieuwe oplossing tot verrekening van het vertrekvakantiegeld van de vorige werkgever(s) en het vakantiegeld bij de overgang van arbeider naar bediende, voorziet twee fasen: een eerste fase waarin de vakantierechten worden bepaald op het ogenblik van de opname van de vakantiedagen en een tweede fase waarin in december een eindverrekening wordt gemaakt van het vertrekvakantiegeld voor het enkel vakantiegeld.
In de eerste fase betaalt de werkgever, op het ogenblik dat de bediende zijn op basis van een vakantieattest verworven vakantiedagen opneemt, die dagen met aftrek van een forfaitair bedrag van het bruto dagloon voor de maand waarin de bediende zijn vakantiedagen opneemt.
Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst. In deze tweede fase worden eventueel correcties aangebracht die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10% dat tijdens het jaar bij de nieuwe werkgever werd betaald, de bij de vroegere werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of door het vakantiefonds betaalde enkel vertrekvakantiegeld werd afgetrokken.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de bovengenoemde wet van 12 april 1965.
De door de sociale partners ontwikkelde oplossing is in overeenstemming met artikel 23 van de bovengenoemde wet van 12 april 1965. Dit artikel bepaalt op limitatieve wijze de gevallen waarin de werkgever eenzijdig bepaalde sommen op het loon van de werknemer in mindering mag brengen. Op het loon van de werknemer mogen onder meer in mindering worden gebracht: de voorschotten in geld verstrekt door de werkgever waarvan het totaal van de inhoudingen niet meer dan één vijfde mag bedragen van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
De voorgestelde regeling doet ook geen afbreuk aan het feit dat een effectieve verrekening per opgenomen vakantiedag mogelijk is.
De sociale partners hechten ook veel belang aan het transparant informeren en communiceren van de vakantierechten van de bedienden aan zowel de werkgevers als aan de werknemers.
Het vakantieattest zal dan ook zo worden aangevuld zodat dit sociaal document op een begrijpelijke manier vermeldt dat het vertrekvakantiegeld een vooruitbetaling is voor bij een andere werkgever op te nemen vakantie en dat de op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen bij de nieuwe werkgever zullen betaald worden, met aftrek van een forfaitair bedrag van 90% van het bruto dagloon van de bediende voor de maand waarin hij zijn vakantiedagen opneemt.
ARTIKELSGEWIJZE BESPREKING
```

### holiday-royal-decree-2023-09-28 p-bd1f6f19fab35994cfa9c27f (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Artikel 1
In dit artikel wordt artikel 46, § 2, van het voorgenoemd koninklijk besluit van 30 maart 1967 aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of de vakantiekas betaalde enkel vakantiegeld werd afgetrokken.
De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van de ingehouden en uitbetaalde bedragen.
```

### holiday-royal-decree-2023-09-28 p-9b4ebe04115c3db58f1b9e17 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Artikel 2
In dit artikel wordt het artikel 48 van hetzelfde koninklijk besluit vervangen waarbij wordt bepaald hoe de verrekening van het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld zal gebeuren bij de opname van de vakantiedagen bij de nieuwe werkgever.
Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verdiende vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van de artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. Hierbij moet de voorgenoemde wet van 12 april 1965 worden nageleefd en er mag niet meer dan een vijfde van het salaris worden ingehouden.
Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan.
De bediende zal ervan op de hoogte worden gehouden of in december eventueel correcties aangebracht moeten worden.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal (elektronisch of op papier) in een begrijpelijk overzicht uitvoerig in kennis van de berekeningswijze en de verrekeningsregels.
```

### holiday-royal-decree-2023-09-28 p-26112325693922c2284629b5 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Artikel 3
In dit artikel wordt het artikel 49 van hetzelfde koninklijk besluit vervangen waarbij wordt bepaald hoe de verrekening van het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld zal gebeuren bij de opname van de vakantiedagen bij de nieuwe werkgever als de bediende in de loop van het vakantiedienstjaar werd tewerkgesteld als arbeider.
Bij de indiensttreding van de bediende of bij zijn eerste vakantieaanvraag informeert de nieuwe werkgever de bediende via het meest geschikte kanaal over de berekeningswijze en de verrekeningsregels.
De bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken na de afhouding voorzien bij artikel 15 te hebben gedaan.
Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan.
De werkgever brengt de bediende als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal (elektronisch of op papier) in een begrijpelijk overzicht uitvoerig in kennis van de berekeningswijze en de verrekeningsregels.
```

### holiday-royal-decree-2023-09-28 p-bfcf92a98e2e2a957f464807 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-09-28 p-ccb139501b9d650fe25c7ac1 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### holiday-royal-decree-2023-09-28 p-455d52c16fc22e8f99cfd63a (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van werknemers, gecoördineerd op 28 juni 1971, artikel 9, § 1, tweede lid, laatstelijk gewijzigd bij de wet van 25 april 2014;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op de adviezen van de Nationale Arbeidsraad nr. 2.242 en nr. 2.297, respectievelijk gegeven op 28 september 2021 en op 1 juni 2022;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 7 juli 2023;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, 20 juli 2023;
Gelet op de adviesaanvraag binnen de 30 dagen die op 25 juli 2023 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2 van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-02-08 p-0f4fde06ab12dc2d087da695 (cited by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4, lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 6. Artikel 66 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 10 juni 2001, wordt vervangen als volgt :
"Art. 66. Onverminderd de bepalingen van artikel 68, 2°, de werknemer, die in de onmogelijkheid verkeert zijn vakantie te nemen om één der redenen vermeld:
a) in de artikelen 16, 5° tot en met 10°, 12° en 16°, en 41, 5° tot en met 10°, 12° en 14°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de twaalf maanden die op het einde van het vakantiedienstjaar volgen;
b) in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de vierentwintig maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben;".
```

### holiday-royal-decree-2023-02-08 p-e7792b33dde848ab2afa314a (cited by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4, lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 7. In hetzelfde besluit, wordt een artikel 67bis ingevoegd, luidende :
"Art. 67bis. De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1°/1.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.".
```

### holiday-royal-decree-2023-02-08 p-a3639e9ff974d419d9b63640 (context by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4, lk-e5a82fcf-b442-4590-aa33-4793d119ba12, lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 8. In artikel 68 van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 20 december 2019, wordt de bepaling onder 2° vervangen als volgt :
"2° a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;".
```

### holiday-royal-decree-2023-02-08 p-d4edf0dc2274eff73ac02eb7 (cited by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4, lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Artikel 6
In dit artikel wordt artikel 66 van hetzelfde besluit vervangen zodat de niet-opgenomen vakantie omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof, bedoeld in voorgenoemde wet van 3 juli 1978, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 moet worden toegekend binnen de 24 maanden die op het einde van het vakantiejaar volgen.
```

### holiday-royal-decree-2023-02-08 p-51c37268078c24d8468082ce (cited by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4, lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Artikel 7
Het nieuwe in te voeren artikel 67bis voorziet in een voorafbetaling van de nog op te nemen vakantiedagen wanneer de werknemer in de onmogelijkheid verkeert om zijn vakantiedagen in het vakantiejaar op te nemen in de gevallen voorzien bij artikel 64, 1°/1. Dit artikel is alleen van toepassing op de bedienden.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de 24 maanden op te nemen vakantiedagen en het vakantiegeld met betrekking tot de nog op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.
Het gaat om een voorafbetaling van het normale loon voor de overgedragen vakantie die betrekking heeft op de vakantiedagen die niet konden worden opgenomen op 31 december van het vakantiejaar.
```

### holiday-royal-decree-2023-02-08 p-e1aabfb8ddcf874cdce62ad4 (context by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Artikel 8
Dit artikel actualiseert artikel 68, 2°, a) en b), van hetzelfde besluit zodat de dagen van arbeidsonderbreking omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 niet als jaarlijkse vakantiedagen mogen worden aangerekend, ook niet als deze oorzaken zich voordoen tijdens de vakantie.
```

### holiday-royal-decree-2023-02-08 p-c7b4c5d1b66217eff4bef0f5 (cited by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4, lk-e5a82fcf-b442-4590-aa33-4793d119ba12, lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 9. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-02-08 p-543f759d35dca2aaa04ad1dd (context by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4, lk-e5a82fcf-b442-4590-aa33-4793d119ba12, lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 10. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### annual-holidays-royal-decree-1967 p-fd9a290e39acb66cf66f57fe (cited by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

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

### annual-holidays-royal-decree-1967 p-56987bf24b6df849c53404e2 (cited by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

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

### employment-contracts-act-1978 p-8c81ac5a2bc15b9ad8c438b6 (context by lk-bd45fcae-a818-4a8a-9c71-895ba921368c)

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

### employment-contracts-act-1978 p-eb7fcbc704b29d2f528c793a (cited by lk-bd45fcae-a818-4a8a-9c71-895ba921368c)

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

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-bd45fcae-a818-4a8a-9c71-895ba921368c)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### holiday-royal-decree-2023-09-28 p-ea508dfe678e3cd1c68b9b26 (context by lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Artikel 4
Dit artikel bepaalt de datum van inwerkingtreding.
```

### annual-holidays-royal-decree-1967 p-e72a9447833bca47e7aa0279 (context by lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728)

```text
Art. 20.<KB 2004-06-22/31, art. 3, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De juistheid van het aantal dagen van arbeidsonderbreking wordt bevestigd :
1° door de verzekeringsinstelling of door de werkgever al naar gelang een verzekeringscontract aangegaan werd of niet voor de in artikel 16, 1°, bedoelde arbeidsonderbrekingen;
2° door de verzekeringsinstelling of door de werkgever naargelang de arbeider een schadeloosstelling geniet of niet krachtens een bepaling van de wetgeving op de sociale zekerheid, voor de in artikel 16, 2°, 3°, 4°, 15°, 16° (, 18° [3 , 19°, [4 23° en 24°]4]3) bedoelde arbeidsonderbrekingen; <KB 2006-02-14/39, art. 3, 041; Inwerkingtreding : 25-07-2004>
3° voor de arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid, en desnoods door het gemeentebestuur;
4° door het secretariaat of de griffie van het organisme, de instelling, het rechtscollege of de betrokken vakvereniging voor de in artikel 16, 6° tot 11°, bedoelde arbeidsonderbrekingen;
5° (door de werkgever, voor de in artikel 16, 12° en 14° bedoelde arbeidsonderbrekingen.
De bevestiging wat artikel 16, 14° betreft, bedoeld in het eerste lid, geschiedt overeenkomstig het bepaalde bij artikel 21, § 3. De Rijksdienst voor jaarlijkse vakantie evenals de Bijzondere vakantiefondsen verifiëren en beoordelen op een zelfstandige manier de overeenstemming van de aangifte van deze dagen arbeidsonderbreking met de uit onderhavig besluit voortvloeiende regels;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
6° door de Rijksdienst voor arbeidsvoorziening voor de arbeidsonderbrekingen bedoeld bij artikel 16, 13°.
[1 7° voor de in artikel 16, 20° bedoelde arbeidsonderbrekingen, door de werkgever (voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002);
8° voor de in artikel 16, 21°, bedoelde arbeidsonderbrekingen, door de Rijksdienst voor arbeidsvoorziening (voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis);]1
[2 9° door de Rijksdienst voor Arbeidsvoorziening of door de werkgever naar gelang de werknemer een uitkering geniet of niet, voor de in artikel 16, 22°, bedoelde arbeidsonderbrekingen.]2
----------
(1)<KB 2009-12-30/06, art. 4, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 7, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 3, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2019-12-20/31, art. 3, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-c38cbd5dfab7430dd23601f9 (cited by lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728)

```text
Art. 21.<KB 2004-06-22/31, art. 4, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> § 1. De stukken tot staving worden ambtshalve aan het bevoegde vakantiefonds toegezonden in geval van :
1° arbeidsongeval, door de verzekeringsinstelling of door de werkgever, al naargelang er een verzekering is of niet;
2° beroepsziekte, door [4 Fedris]4;
3° moederschapsrust of vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971, door de verzekeringsinstelling of door de werkgever, al naargelang er al dan niet onderwerping is;
4° ongevallen of ziekten niet bedoeld bij § 1, 1° en 2°, door de verzekeringsinstelling of door de werkgever, al naargelang er al dan niet onderwerping is;
5° arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid en, bij ontstentenis, door het gemeentebestuur;
6° arbeidsonderbreking bedoeld bij artikel 16, 13°, door de uitbetalingsinstelling;
7° arbeidsonderbrekingen bedoeld bij artikel 16, 15° [3 , 16° en 23]3, door de verzekeringsinstelling of door de werkgever, al naargelang er al dan niet onderwerping is;
8° staking, door het secretariaat van de interprofessionele syndicale organisatie die haar instemming met de staking heeft betuigd of deze heeft gesteund;
9° arbeidsonderbrekingen bedoeld bij artikel 16, 18° (en 19°), door de verzekeringsinstelling of door de werkgever, al naargelang er al dan niet onderwerping is. <KB 2006-02-14/39, art. 4, 041; Inwerkingtreding : 25-07-2004>
[1 10° arbeidsonderbrekingen bedoeld in artikel 16, 20°, door de werkgever voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002;
11° arbeidsonderbrekingen bedoeld in artikel 16, 21°, door de Rijksdienst voor arbeidsvoorziening voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 12° arbeidsonderbrekingen bedoeld bij artikel [5 16,22° en 24°]5, door de uitbetalingsinstelling of door de werkgever naar gelang de werknemer een uitkering geniet of niet;]2
§ 2. De stukken tot staving van de andere bij artikel 16 bedoelde dagen arbeidsonderbreking ten gevolge van :
1° het vervullen van burgerplichten zonder behoud van loon;
2° het vervullen van een openbaar mandaat;
3° de uitoefening van de functie van rechter in sociale zaken;
4° het vervullen van een syndicale opdracht;
5° de deelneming aan cursussen, stages of studiedagen gewijd aan sociale promotie;
6° een lock-out;
```

### annual-holidays-royal-decree-1967 p-e97480c933a72d5f696f1967 (cited by lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728)

```text
worden door de werkgever bewaard tot 31 december van het vierde jaar dat volgt op het jaar waarin de vakantie moet verleend worden; de werkgever bezorgt de stukken aan de vakantiefondsen zo zij het vragen.
§ 3. Behoudens de door de Minister van Sociale Zaken, na advies van het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie toegestane afwijking, vermelden de werkgevers op de kwartaalstaat, naast het aangegeven cijfer van de gelijkgestelde dagen ook de reden van de afwezigheid op het werk.
----------
(1)<KB 2009-12-30/06, art. 5, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 8, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 4, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2018-09-06/13, art. 40, 057; Inwerkingtreding : 01-01-2017>
(5)<KB 2019-12-20/31, art. 4, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-70a7ce9f545d6f1cfdfd9b95 (context by lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728)

```text
Art. 22. Het vakantiegeld wordt uitgekeerd door toedoen van het vakantiefonds waarbij de werkgever is aangesloten voor het betrokken vakantiedienstjaar.
```

### annual-holidays-royal-decree-1967 p-0fb7dea9cf960da2579317a2 (context by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Art. 63. De paritaire comités kunnen beslissingen treffen omtrent de datum van de vakantie en de eventuele verdeling ervan. De Minister van Sociale Voorzorg moet ten laatste op 31 december van het jaar dat datgene voorafgaat waarin de vakantie moet worden genomen, over deze beslissingen worden ingelicht.
Indien het paritair comité zijn beslissing op genoemde datum niet heeft meegedeeld, mag de ondernemingsraad omtrent ditzelfde object beslissingen treffen. Bij ontstentenis van ondernemingsraad of indien de ondernemingsraad geen beslissing heeft getroffen mogen de regelingen op het vlak van de onderneming getroffen worden tussen de werkgever eendeels en de syndicale afvaardiging anderdeels of bij ontstentenis van deze laatste, de werknemers. Indien op deze verschillende vlakken geen beslissing wordt genomen, worden de regelingen getroffen bij individueel akkoord tussen de werkgever en de werknemer.
```

### annual-holidays-royal-decree-1967 p-1a6b6819cf7134e8e15dd991 (cited by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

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

### annual-holidays-royal-decree-1967 p-58dd5f4cd45ca801a01a3195 (context by lk-e5a82fcf-b442-4590-aa33-4793d119ba12)

```text
Art. 65. Bij ontstentenis van beslissing of van collectief akkoord omtrent de data van de vakantie en de eventuele verdeling ervan, kan de werknemer die 18 jaar oud is bij het verstrijken van het vakantiedienstjaar vragen dat de derde vakantieweek bij de eerste twee wordt gevoegd; de werkgever kan zich hiertegen evenwel verzetten, indien zulks de organisatie van het werk zou kunnen verstoren.
(De vierde week kan op dezelfde wijze bij de andere vakantieweken gevoegd worden, ongeacht de leeftijd van de werknemer.) <KB 9-4-1975, art. 9>
```

### holiday-royal-decree-2023-02-08 p-bbabe9bb750ae5f5a3afea98 (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 4. In artikel 60 van hetzelfde besluit wordt het tweede lid, ingevoegd bij het koninklijk besluit van 30 augustus 2013, aangevuld met de woorden ", behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1.".
```

### holiday-royal-decree-2023-02-08 p-1aa2abd54b719ffb28e93e40 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 5. In artikel 64 van hetzelfde besluit, laatstelijk gewijzigd bij het koninklijk besluit van 30 augustus 2013, wordt de bepaling onder 1°/1 ingevoegd, luidende :
"1°/1 onverminderd de bepaling onder 1°, moet de nog op te nemen vakantie ingevolge één der oorzaken van de schorsingen voorzien in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;".
```

### holiday-royal-decree-2023-02-08 p-0bcef85e0d9be6b78bd7e6e3 (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, de artikelen 8 en 16;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op het advies van de Nationale Arbeidsraad nr. 2.268, gegeven op 21 december 2021;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 11 oktober 2022;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, d.d. 29 november 2022;
Gelet op het advies nr. 72.655/1 van de Raad van State, gegeven op 29 december 2022 in toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-02-08 p-c7f5498825f7d8b505997501 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Verslag aan de Koning
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan de artikelen 8 en 16 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 3, 35, 46, 60, 64, 66 en 68 en de invoering van het artikel 67bis van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doelstelling de Belgische wetgeving aan te passen aan de Europese rechtspraak en aan de richtlijn 2003/88/EG van 4 november 2003 betreffende de aspecten van de organisatie en de arbeidstijd, in het bijzonder aan artikel 7 die de lidstaten de verplichting oplegt om de nodige maatregelen te treffen opdat aan alle werknemers jaarlijks een vakantie met behoud van loon van ten minste vier weken wordt toegekend. Het recht op het jaarlijks verlof moet de werknemer in staat stellen om uit te rusten van de uitvoering van de hem door zijn arbeidsovereenkomst opgelegde taken, en om over een periode van ontspanning en vrije tijd te beschikken.
Daarnaast moet de werknemer, bij een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een adoptieverlof, een profylactisch verlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 zijn vakantie opnemen tot bij het verstrijken van de 24 maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben.
Tot slot mogen de dagen van arbeidsonderbreking omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 niet als jaarlijkse vakantiedagen worden aangerekend, ook niet als deze oorzaken zich voordoen tijdens de vakantie.
Met betrekking tot de opmerking in punt 8 van het advies nr. 72.655/1 van de Raad van State over het verschil in behandeling voor wat de volledige werkverwijdering van moederschapsbescherming betreft, kan het volgende worden opgemerkt.
Voor een volledige werkverwijdering als maatregel van moederschapsbescherming blijft de huidige maatregel, waarbij de opname van de vakantie mogelijk blijft tot 12 maanden na het einde van het vakantiedienstjaar, van kracht. De sociale partners hebben in hun advies nr. 2268 van 21 december 2021 gesteld dat deze schorsingsgrond op zich geen beletsel vormt voor de theoretische uitoefening van het recht op vakantie, en dit om redenen die verband houden met de arbeidsorganisatie. Indien de verwijderde werkneemster echter aan de hand van een medisch getuigschrift dat aan de werkgever wordt overgemaakt, bewijst dat zij haar vakantie om gezondheidsredenen onmogelijk kan opnemen tijdens de periode van werkverwijdering, dan moet zij in aanmerking kunnen komen voor een overdracht van 24 maanden.
Het besluit werd aangepast aan de bemerkingen geformuleerd door de Raad van State in zijn advies nr. 72.655/1 van 29 december 2022.
Artikelsgewijze bespreking
```

### holiday-royal-decree-2023-02-08 p-b1927fe4aad9b750dc8dff03 (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Artikel 1
In dit artikel wordt artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers aangevuld zodat, voor wat de toepassing van de artikelen betreffende de overdracht van vakantie betreft, de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet blijven bestaan.
```

### holiday-royal-decree-2023-02-08 p-e7d0cea1885509385b273f1d (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Artikel 4
In dit artikel wordt artikel 60, tweede lid, van hetzelfde besluit aangevuld, zodat in geval van de niet-opgenomen vakantie omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof, bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 de wettelijke vakantie de vier weken mogen worden overschreden.
In de limitatief opgesomde gevallen, is de overdracht van de vakantie na 31 december van het vakantiejaar verplicht.
```

### holiday-royal-decree-2023-02-08 p-886dfd97b29824576ad18c24 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Artikel 5
In dit artikel wordt een 1°/1 in het artikel 64 van hetzelfde besluit ingevoegd zodat de niet-opgenomen vakantie omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof, bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 moet worden toegekend binnen de 24 maanden die op het einde van het vakantiejaar volgen.
1/1° doet geen afbreuk aan de toepassing van het huidige 1°, dat het principe vermeldt, namelijk dat bij het ontbreken van één van de oorzaken zoals bedoeld in 1/1°, de vakantie moet worden toegekend binnen de twaalf maanden die volgen op het einde van het vakantiedienstjaar.
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56)

```text
Art. 23.De overeenkomstig [1 de artikelen 30bis, § 4, en 30ter, § 4,]1 van de in artikel 1 vermelde wet van 27 juni
1969 ingehouden sommen moeten, gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer,
op [2 de Staatsrekening ]2van de Rijksdienst voor Sociale Zekerheid gestort worden. Op het stortings- of
overschrijvingsformulier moeten, naast de naam, het ondernemingsnummer en in voorkomend geval het adres
van de aannemer of onderaannemer ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de
datum, [1 de referentie]1 en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur worden
vermeld waarop de storting betrekking heeft.
Het in [1 de artikelen 30bis, § 4, zesde lid, en 30ter, § 4, zesde lid,]1, bedoelde attest is geldig gedurende twintig
dagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid.
[1 In voorkomend geval bezorgt de opdrachtgever, de aannemer of de onderaannemer, gelijktijdig met de in het
Pagina 5 van 9 Copyright Belgisch S taatsblad 18-02-2026
eerste lid bedoelde storting, aan de Rijksdienst alle nodige inlichtingen voor de aanrekening van die storting, en
dit onverminderd de inlichtingen waarover de Rijksdienst moet kunnen beschikken om de betalingen van
inhoudingen toe te wijzen.]1
Wanneer de storting wordt gedaan door een kredietinstelling of een andere derde moet bovendien melding
worden gemaakt van de naam en het adres van de persoon die gehouden is de storting te doen en in
voorkomend geval het ondernemingsnummer van diens onderneming.
De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit
moet blijken dat het bepaalde in [1 de voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 correct werd toegepast.
----------
```

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (cited by lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-a54ee50b6b3feac572865b74 (context by lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56)

```text
Art. 24.De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan van de gestorte inhouding, bedoeld in[1 de
voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 op basis van de inlichtingen verstrekt door de opdrachtgever,
aannemer of onderaannemer overeenkomstig artikel 23. Die aanrekening geschiedt op de schulden tot en met
het kwartaal dat voorafgaat aan dat waarin de bedragen worden gestort.
De aanrekening bedoeld bij het eerste lid wordt, binnen de tien werkdagen volgend op de ontvangst door de
Rijksdienst [1 van de inlichtingen bedoeld bij artikel 23, derde lid]1, uitgevoerd en aan de betrokken aannemer of
onderaannemer medegedeeld.
De aanrekening aan iedere aannemer of onderaannemer wordt geboekt op de datum waarop [2 de
Staatsrekening]2 van de Rijksdienst gecrediteerd is.
----------
(1)<KB 2013-07-17/22, art. 5, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 4, 012; Inwerkingtreding : 15-12-2025>
```

### employment-contracts-act-1978 p-91c08314f3d6bf195d33da22 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.8. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 27, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de arbeidsgeschikte werknemer, die forfaitair wordt betaald, die de arbeid niet kan beginnen of de arbeid, waaraan hij bezig was, niet kan voortzetten, om een reden die onafhankelijk is van zijn wil.
```

### employment-contracts-act-1978 p-8def1398d6ac545da0060126 (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.9. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 31, � 2, eerste en tweede lid, moet de huisarbeider, bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht :
1� onmiddellijk zijn werkgever op de hoogte brengen van zijn arbeidsongeschiktheid :
2� binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen. Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken. Wordt het getuigschrift na de voorgeschreven termijn overgelegd, dan kan aan de werknemer het recht worden ontzegd op de in de artikelen 52, 54, 55, 70, 71, 73, 119.10 en 119.12 bedoeld loon voor de dagen van ongeschiktheid die de dag van het overhandigen of het sturen van het getuigschrift voorafgaan.
```

### employment-contracts-act-1978 p-c58bedfbb236ee45cc052851 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.10.<Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> [1 ...]1 [1 ...]1
[1 ...]1 In afwijking van artikel 56, heeft de huisarbeider die niet forfaitair betaald wordt, gedurende de periodes en de verloven die in de bepalingen van de artikelen 51, 52, 54 en 55 vastgesteld zijn, recht op een dagelijks forfaitair loon gelijk aan 1/7e van zijn normaal wekelijks loon behalve indien de uitvoering van de arbeidsovereenkomst al geschorst is of indien de werknemer op een ander loon recht heeft.
Het loon wordt berekend overeenkomstig de wetgeving inzake de feestdagen.
Na advies van het bevoegd paritair orgaan kan de Koning een andere berekeningswijze van het normaal loon bepalen.
----------
(1)<W 2013-12-26/08, art. 63, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-0ccaa28238a67ee0cf50909a (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-6af8e1f7-8908-4678-b95e-58f87c46774c)

```text
Art. 118. (oude artikel 119) Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode be�indigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld.
TITEL VI. _ DE OVEREENKOMST VOOR TEWERKSTELLING VAN HUISARBEIDERS <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-d98cca7e5a7e61bf7682dd8d (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-6af8e1f7-8908-4678-b95e-58f87c46774c)

```text
Art. 119.1. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> (� 1.) Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan. Naargelang het geval betreft het een arbeidsovereenkomst voor werklieden of een arbeidsovereenkomst voor bedienden, zoals geregeld door deze wet. <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
(� 2. De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is.
De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk.) <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978 p-cc76265c08c8e65ebb78476e (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-6af8e1f7-8908-4678-b95e-58f87c46774c)

```text
Art. 119.2. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> � 1. Voor zover er in deze titel (of in de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, � 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, � 2, tweede lid,) niet wordt van afgeweken, zijn op de overeenkomst voor tewerkstelling van huisarbeiders, naargelang het geval, de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing. <W 2006-07-20/39, art. 242, 062; Inwerkingtreding : 28-07-2006>
� 2. (Wanneer in het kader van eenzelfde overeenkomst slechts een gedeelte van de prestaties van een werknemer onder de toepassing van deze titel valt, dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, � 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, � 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht, terwijl de andere prestaties onder de toepassing vallen van de bepalingen betreffende de arbeidsovereenkomsten voor werklieden of bedienden. Op deze overeenkomst zijn, naargelang het geval, de bepalingen van de artikelen 119.4 en 119.5 van toepassing.) <W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978 p-5815f2d66ed8eac7a44c2d60 (context by lk-6af8e1f7-8908-4678-b95e-58f87c46774c)

```text
Art. 119.5. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> Zo er geen geschrift is overeenkomstig de bepalingen van artikel 119.4, met uitzondering van � 2, 4�, kan de huisarbeider op elk ogenblik aan de arbeidsovereenkomst een einde stellen zonder naleving van een opzeggingstermijn of -vergoeding.
```

### employment-contracts-act-1978 p-9efa8135abb33a8382b5e1d2 (cited by lk-6af8e1f7-8908-4678-b95e-58f87c46774c)

```text
Art. 119.6. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> Bij ontstentenis van de in artikel 119.4, � 2, 4�, bedoelde vermelding en bij ontstentenis van een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s die deze aangelegenheid regelt, is een forfaitair bedrag van 10 % van het loon verschuldigd als vergoeding van de kosten die aan de huisarbeid verbonden zijn, tenzij de werknemer met verantwoordingsstukken aantoont dat de werkelijke kosten hoger zijn dan 10 % van het " loon ".
```

### employment-contracts-act-1978 p-e68d434329c55715117cddff (context by lk-6af8e1f7-8908-4678-b95e-58f87c46774c)

```text
Art. 119.7. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> De artikelen 49 en 50 zijn niet van toepassing op de overeenkomst voor tewerkstelling van huisarbeiders.
```

### employment-contracts-act-1978 p-707930b12637094b0c35025e (context by lk-6af8e1f7-8908-4678-b95e-58f87c46774c)

```text
Art. 119.3. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 20 is de werkgever ten aanzien van de huisarbeider verplicht om :
1� zo de omstandigheden dit vereisen en behoudens strijdige bepaling, de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2� het loon te betalen op de overeengekomen wijze, tijd en plaats.
```

### employment-contracts-act-1978 p-c56d7d309b4ccd82796cb624 (cited by lk-6af8e1f7-8908-4678-b95e-58f87c46774c)

```text
Art. 119.4. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> � 1. De overeenkomst voor tewerkstelling van huisarbeiders moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
� 2. Dit geschrift moet vermelden :
1� wat de werkgever betreft : de naam, de voornamen en de hoofdverblijfplaats of de firmanaam en de maatschappelijke zetel en, in voorkomend geval, de benaming waaronder de werkgever zich tot het publiek richt;
2� wat de werknemer betreft : de naam, de voornamen en de hoofdverblijfplaats;
3� het overeengekomen loon of, ingeval dit niet kan vastgesteld worden, de wijze en de grondslag voor de berekening van het loon;
4� de vergoeding van de kosten die verbonden zijn aan de huisarbeid;
5� de plaats of de plaatsen die de huisarbeider gekozen heeft om zijn werk te verrichten;
6� een beknopte beschrijving van het overeengekomen werk;
7� de overeengekomen arbeidsregeling en/of werkrooster en/of het overeengekomen minimale volume van de prestaties;
8� het bevoegd paritair comit�.
� 3. De Koning kan, op voorstel van het bevoegd paritair orgaan, de bovengenoemde vermeldingen wijzigen en vervolledigen.
```

### pc124-cao-2019-09-30-travel p-3ee22c1f441bc55334569a5b (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de
de werkgever wordt bepaald op basis van het l'employeur est calculé sur la base du nombre réel
aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités
de modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance
verplaatsingen met de trein geldt als werkelijk réellement parcourue sera toujours égale au
afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train
vermeld op de treinkaart of op de website van de ou sur le site web de la SNCB (distance à consulter
NMBS (afstand te raadplegen via de module "welk via le module "Quel titre de transport me convient
biljet of abonnement past bij mij?" onder "Biljetten le mieux?" sous "Billets & abonnements" sur
en abonnementen" op www.belgiantrain.be). www.belgiantrain.be ).
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de
ondernemingsniveau of bij betwisting wordt het l'entreprise ou en cas de contestation, le nombre
aantal te vergoeden kilometers bepaald met de kilomètres à indemniser est alors déterminé à
toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,
beschikbaar op het internet disponible sur internet
(https://www.google.be/maps). Bij het gebruik van (https://www.google.be/maps). Lors de l'usage de
deze routeplanner moet rekening gehouden ce calculateur d'itinéraires, il y a lieu de tenir
worden met het reëel afgelegde traject. compte du trajet réellement parcouru.
```

### pc124-cao-2019-09-30-travel p-222b8229f807b0af64a20df2 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein Pour les ouvriers qui se déplacent en train, le
verplaatsten is het bedrag van de terugbetaling van montant du remboursement des frais de
de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce
bepaalt het wekelijks verschuldigd bedrag per barème détermine le montant hebdomadaire dû
afstand in kilometer, zoals vermeld op de treinkaart pour la distance en kilomètres mentionnée sur la
of op de website van de NMBS. carte-train ou sur le site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du
bedrag van de terugbetaling van de reiskosten remboursement des frais de déplacement est
opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le
wekelijks verschuldigd bedrag voor de werkelijke montant hebdomadaire dû pour la distance totale
totale afstand die per dag wordt afgelegd. réellement parcourue par jour.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 2
Bij elke wIJziging van de tarieven van het A chaque modification des tarifs des chemins de
spoorwegvervoer wordt het bedrag van de fer, le montant du remboursement des frais de
terugbetaling van de reiskosten vermeld in de déplacement mentionné dans les barèmes A et B
barema's A en B aangepast. De nieuwe barema's est adapté. Les nouveaux barèmes feront à
maken telkens het voorwerp uit van een document chaque fois l'objet d'un document qui, après accord
```

### pc124-cao-2019-09-30-travel p-fc1636ff40310e1a9f2150de (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé
van deze cao, wordt neergelegd op de griffie van au greffe de l'administration des relations
de administratie van de collectieve collectives de travail du Service Public Fédéral
arbeidsbetrekkingen van de Federale Emploi, Travail et Concertation sociale.
Overheidsdienst Werkgelegenheid, Arbeid en
SociaalOverleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, transport (train, autobus, véhicule personnel, etc.)
autobus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden calculée séparément pour le trajet pour lequel
voor het traject dat de arbeider per trein aflegt l'ouvrier utilise le train (barème A) et pour le trajet
(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
```

### pc124-cao-2019-09-30-travel p-4819a2ab68bd4209906f1bc3 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale
afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,
bedraagt, is de mobiliteitsvergoeding verschuldigd l'indemnité de mobilité est due pour tous les
voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus.
```

### pc124-cao-2019-09-30-travel p-4a910bceff0f4254eb4fbd28 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel
niet voldoet aan de voorwaarden bepaald in et qui ne répond pas aux conditions fixées au
paragraaf 4, ontvangt de mobiliteitsvergoeding paragraphe 4, reçoit l'indemnité "passager",
passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 4
```

### pc124-cao-2019-09-30-travel p-50b5ec290cac86673e76c17a (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. De fietsvergoeding bedraagt de cette CCT. L'indemnité de déplacement à
€ 0,24 per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,24 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-8dbfdef2d688257b87aea9eb (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 7. De patronale tussenkomst wordt, voor Article 7. L'intervention patronale est scindée pour
wat betreft zijn berekeningswijze, in twee delen sa comptabilisation en deux parties. La première
gesplitst. Het eerste deel betreft de normale concerne le déplacement normal courant entre le
verplaatsing tussen de woonplaats en de sociale domicile et le siège social ou l'endroit de prise en
zetel of de opstapplaats. Het tweede deel betreft charge. La deuxième concerne le déplacement
de ex-sedentaire verplaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2023-06-26-travel p-8a6f3caa73d093cb06cb5991 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
104 tot 129 km € 0,1110 104 à 129 km € 0,1110
130 tot 155 km € 0,1162 130 à 155 km € 0,1162
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 1
156 tot 207 km € 0,1209 156 à 207 km € 0,1209
208 tot 259 km € 0,1236 208 à 259 km € 0,1236
260 km en meer € 0,1261 260 km et plus € 0,1261
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 4. Artikel 6 van de voormelde cao van 30 Article 4. L'article 6 de la la CCT précitée du
september 2019 betreffende de tegemoetkoming 30 septembre 2019 relative à l'intervention dans
in de reiskosten, wordt vervangen door de les frais de déplacement, est remplacé par la
volgende bepaling: disposition suivante:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. Het bedrag van de fietsvergoeding de cette CCT. Le montant de l'indemnité de
per werkelijk afgemegde kilometer is gelijk aan het déplacement à bicyclette par kilomètre
bedrag per kilometer bepaald overeenkomstig effectivement parcouru est égale au montant par
```

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
artikel 6 van de cao nr. 164 betreffende de kilomètre fixé conformément à l'article 6 de la CCT
tegemoetkoming van de werkgever voor de n° 164, conclu par le Conseil national du Travaille
verplaatsingen per fiets van de werknemer tussen 24 janvier 2023, concernant l'intervention de
zijn woonplaats en zijn plaats van tewerkstelling, l'employeur pour les déplacements effectués à
gesloten op 24 januari 2023 in de Nationale vélo par le travailleur entre son domicile et son lieu
Arbeidsraad." de travail."
ArtikelS. Artikell0, le lid van de voormelde cao Article 5. L'article 10, alinéa 1 de la la CCT précitée
van 30 september 2019 betreffende de du 30 septembre 2019 relative à l'intervention
tegemoetkoming in de reiskosten, wordt dans les frais de déplacement, est remplacé par la
vervangen door de volgende bepaling: disposition suivante:
"De arbeider die op jaarbasis (januari-december) "L'ouvrier qui sur base annuelle (janvier-
een mobiliteitsvergoeding ontvangt voor in totaal décembre) reçoit une indemnité de mobilité pour
30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling mobilité », à prendre en accord avec l'employeur."
akkoord met de werkgever."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-afca372f-c806-48f4-b32d-699b4b24d3fd; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door 
[... 1826 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

