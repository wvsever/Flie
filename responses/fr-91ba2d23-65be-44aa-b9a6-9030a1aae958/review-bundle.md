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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 7c92ce6b4e06196b4b61c3fdfe7051285bd480de"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 7c92ce6b4e06196b4b61c3fdfe7051285bd480de"
 }
]
```

## lk-05eeba3d-7f20-4ad9-8703-a5d491127a00

- inputSha256: `a2e963061187e79c2ff243a685338e7e634e790ba51bc7400244434dbf4d30cb`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (context), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (cited), pc124-cao-2025-10-28-rest-days-2026/p-614668f932fd2b12c3858033 (cited), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (cited), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (context), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-05eeba3d-7f20-4ad9-8703-a5d491127a00","kind":"deadline","title":"PC 124 rest days 2026: opting for the other regime by 1 December 2025 (written agreement with the union delegation) or, without a delegation, by an employer decision before 1 December 2025 posted before 15 December 2025, notified to Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-07eb2cd67a2076f555a9aba0","quote":"\"Artikel 2/1. Wanneer voor de rustdagen voor"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"gekozen worden voor de toepassing van het"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"andere regime mits toepassing van de volgende"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"• Indien er een syndicale afvaardiging"},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"samen in een schriftelijk akkoord met de"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"syndicale afvaardiging beslist tegen"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"1 december 2025;"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"• Is er geen syndicale afvaardiging, dan moet"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"wenst toe te passen, daartoe een beslissing"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"nemen voor 1 december 2025 en een bericht"},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"met deze beslissing aanplakken in de"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"lokalen van de onderneming voor 15"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"Il De werkgever stelt Constructiv in kennis van"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"modaliteiten bepaald door het"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"Il Bij gebrek aan akkoord of beslissing om het"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"voormelde data, is het regime zoals bepaald"},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e20","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."}],"actor":{"text":"PC 124 employer whose establishment units fall under regime A or B for the 2026 rest days by region (art. 2/1); establishment units in the Brussels region follow art. 2/2 instead, which is not covered here.","evidenceIds":["e1","e2"]},"action":{"text":"May opt at company level for the other regime, following the prescribed procedure and notifying Constructiv.","evidenceIds":["e2","e3","e13","e14"]},"conditions":[{"text":"With a union delegation: decision taken jointly in a written agreement with the delegation by 1 December 2025.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Without a union delegation: the employer takes a decision before 1 December 2025 and posts a notice of it in the company premises before 15 December 2025.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The employer informs Constructiv of the agreement or decision according to the modalities of the Constructiv management committee.","evidenceIds":["e13","e14"]}],"exceptions":[{"text":"Without a timely agreement or decision, the regime of art. 2 (by region of the establishment unit) applies.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Deadlines: 1 December 2025 (agreement or decision) and 15 December 2025 (posting where there is no union delegation).","evidenceIds":["e7","e10","e12"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e17","e18","e19"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-614668f932fd2b12c3858033, p-59b4db834bf4e76cc18fd38e); art. 2/1 starts on the preceding passage p-07eb2cd67a2076f555a9aba0 (context).","The deadlines are in the past relative to research date (8 December 2026); this matters for reconstructing which regime a company applied in 2026. The Constructiv notification modalities were not read.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Reading note: with a union delegation the Dutch text says 'tegen 1 december 2025' (by 1 December), without a delegation 'voor 1 december 2025' (before 1 December); whether the date itself is inside the first deadline is not stated beyond the wording. Art. 2/1 applies by region under art. 2; Brussels establishment units follow art. 2/2 (decision before 15 December 2025), not read here. The amending agreement enters into force on 1 January 2026 (art. 7) while its deadlines lie in December 2025; what binds a non-signatory employer for a December 2025 step was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e20"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e20"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-178827a3-c5fd-4003-8461-f63459daa570

- inputSha256: `6687a8ddbb11ecbbc627e55fc7f6f3b97466d500a4041576f0ce00c27c3faac9`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-be7941f28631eaec1b8d4ceb (context), pc124-cao-2026-07-02-rest-days/p-5d019273b4502c41c5e01d68 (cited), pc124-cao-2026-07-02-rest-days/p-4d0dd4d632b9d618a503e4f4 (cited), pc124-cao-2026-07-02-rest-days/p-28ca13532709006a4eee1ff3 (context), pc124-cao-2026-07-02-rest-days/p-3bd71be70e2db8797a71390b (context), pc124-cao-2026-07-02-rest-days/p-cbe1b8ae40c4ec86349a2d3b (cited), pc124-cao-2026-07-02-rest-days/p-e8be9542b1ff959dc7b5a215 (cited), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (cited), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-178827a3-c5fd-4003-8461-f63459daa570","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 arts. 13 and 16-18): Constructiv recovers EUR 60 per paid rest day from the employer when a worker had at least 50 days of economic unemployment in the calendar year; with several employers only from those with excessive use (ratio of at least 0.2185)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"gedurende tenminste 50 dagen tijdelijk ont été mis en chômage temporaire pour"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"terugvordering bij de werkgever is de débute. Pour la récupération auprès de"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"referteperiode het kalenderjaar waarvoor de l'employeur, la période de référence est"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"Artikel 16. Indien de arbeider tijdens de Article 16. Si l'ouvrier a été mis en chômage"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"referteperiode ten minste 50 dagen économique pendant au moins 50 jours au"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"vordert Constructiv bij de werkgevers een récupère auprès des employeurs un montant"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"forfaitair bedrag van €60 terug voor elke rustdag forfaitaire de € 60 pour chaque jour de repos qui"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"waarvoor de arbeider de vergoeding heeft a donné lieu à l'octroi de l'indemnité visée par"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e8be9542b1ff959dc7b5a215","quote":"referteperiode bij slechts één werkgever was référence, l'ouvrier a été occupé chez un seul"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e8be9542b1ff959dc7b5a215","quote":"forfaitaire bedrag van € 60 teruggevorderd voor récupéré auprès de cet employeur pour chaque"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"overmatig gebruik van economische une utilisation excessive du chômage"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"is aan 0,2185: égal ou supérieur à 0,2185 :"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"Aantal dagen eco bijWG Nombre de jours eco chez EMPL"},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos"},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf."},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer of a blue-collar worker who had at least 50 days of economic temporary unemployment during the reference period (the calendar year for which the rest days are granted) and received the rest-day allowance.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Constructiv recovers from the employer a flat amount for each rest day for which the worker received the allowance of arts. 9 and 13.","evidenceIds":["e7","e8","e9"]},"conditions":[{"text":"If the worker had only one employer in the reference period, the EUR 60 is recovered from that employer for each compensated rest day.","evidenceIds":["e10","e11"]},{"text":"If the worker had several employers, recovery is made only from the employer(s) with excessive use of economic unemployment for that worker: (economic unemployment days at the employer) / (DmfA days at the employer - holiday days - rest days) is at least 0.2185.","evidenceIds":["e12","e13","e14","e15","e16","e17"]},{"text":"Amount recovered from such an employer: number of compensated days x EUR 60 x (economic unemployment days at the employer / economic unemployment days in the reference period).","evidenceIds":["e18","e19"]}],"timing":[{"text":"Reference period for the recovery: the calendar year for which the rest days are granted. Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e3","e4","e20","e21"]}],"quantities":[{"text":"EUR 60 per compensated rest day; threshold 50 days of economic unemployment; excessive-use ratio 0.2185.","evidenceIds":["e6","e8","e15"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-5d019273b4502c41c5e01d68 (art. 13), p-cbe1b8ae40c4ec86349a2d3b (art. 16) and p-8e796c9308e33012be9f24c4 (art. 18). p-4d0dd4d632b9d618a503e4f4 (art. 14, 1°) and p-e8be9542b1ff959dc7b5a215 (art. 17) are context.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Both formulas are printed as fractions spread over several extracted lines (pages 9-10); checked visually on the rendered pages of the archived PDF on 8 December 2026: excessive use when economic-unemployment days at the employer / (DmfA days at the employer - holiday days - rest days) is at least 0.2185; amount recovered = compensated days x EUR 60 x economic-unemployment days at the employer / economic-unemployment days in the reference period. The 2022 equivalent is lk-2b169cbb (arts. 12-14 of the CAO of 10 February 2022).","This recovery is separate from Constructiv's recovery of supplementary unemployment allowances above 24 days (CAO of 5 February 2026, lk-a3d5adf2).","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: an employer's cost of economic temporary unemployment includes a possible EUR 60 per compensated rest day per worker once the worker reaches 50 economic-unemployment days in the year; a dashboard could warn the office as the count approaches 50, without blocking.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The reference period for 2028 is complete only when the agreement expires on 31 December 2028. The end date does not by itself cancel the recovery for the 2028 rest days; the agreement has no express clause on its settlement afterwards."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e22"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e22"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-29269499-1037-493c-b75c-c7bc59e7001d

- inputSha256: `c8589a62c862e093a56e410ff7ae3f6bfdc91ccaebb4d9e01410858208951e59`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-ef14e3b6199bdd0c02ca804d (context), pc124-cao-2026-07-02-rest-days/p-e72824f537129fe39b9fc29e (cited), pc124-cao-2026-07-02-rest-days/p-78edadedb095c624f30e634f (context), pc124-cao-2026-07-02-rest-days/p-25252bcb01422057352db9cf (context), pc124-cao-2026-07-02-rest-days/p-b3b396287e57d17a4bd18b3c (cited), pc124-cao-2026-07-02-rest-days/p-34b77234063af1953e621857 (cited), pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (context), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-153ebf54326a9a1a58166e7b (cited), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-29269499-1037-493c-b75c-c7bc59e7001d","kind":"deadline","title":"PC 124 rest days 2027 in Brussels (CAO 2 July 2026 art. 5): regime A or B set by written union agreement by 1 December 2026 or, without a delegation or agreement, by employer decision before 15 December 2026 posted before that date, notified to Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e72824f537129fe39b9fc29e","quote":"gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"Artikel 5. Wanneer voor de rustdagen voor 2027 Article 5. Lorsque le régime applicable pour les"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"het toepasselijke regime op ondernemingsvlak jours de repos de 2027 doit être déterminé au"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"1 december 2026; 2026;"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"• Is ergeen syndicale afvaardiging of bij gebrek • S'il n'y a pas de délégation syndicale ou à"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"beslist de werkgever voor15 december 2026 syndicale, l'employeur décide avant le 15"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"de lokalen van de onderneming aangeplakt décision est affiché dans les locaux de"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"voor de voormelde datum; l'entreprise avant la date susmentionnée ;"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-34b77234063af1953e621857","quote":"statuten van Constructiv."},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"eveneens van toepassing op de uitzendkrachten"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"tewerkgesteld bij een onderneming bedoeld in"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"het 1e lid, en op het uitzendkantoor dat hen ter"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer with workers employed in establishment units in the Brussels-Capital Region, for which art. 3 leaves the 2027 regime to be determined at company level. The agreement also applies to agency workers placed with a PC 124 undertaking and to the agency that places them (art. 1, third paragraph); art. 5 does not say how the company-level choice is made for them.","evidenceIds":["e1","e2","e3","e13","e14","e15"]},"action":{"text":"Determines whether regime A or regime B applies to the 2027 rest days and informs Constructiv of the agreement or decision.","evidenceIds":["e3","e11","e12"]},"conditions":[{"text":"If there is a union delegation, the regime is decided jointly in a written agreement with the delegation by 1 December 2026.","evidenceIds":["e4","e5","e6"]},{"text":"If there is no union delegation, or no agreement with the delegation, the employer decides before 15 December 2026 and a notice of the decision is posted in the premises of the undertaking before that date.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"Written union agreement by 1 December 2026; otherwise employer decision and posted notice before 15 December 2026.","evidenceIds":["e6","e8","e10"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-b3b396287e57d17a4bd18b3c (art. 5); p-e72824f537129fe39b9fc29e (art. 3, Brussels paragraph) is also assigned; p-34b77234063af1953e621857 (end of art. 5) is context.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Unlike art. 4, art. 5 does not say which regime applies if the Brussels employer takes no decision at all; the text gives no default (the same gap was noted for 2026 in lk-5c39045c). Checked again on 8 December 2026: this is a gap in one text, not a conflict between legal sources; with no default in the text, the regime of a Brussels unit without a decision is unknown and only the company's administrator can record the regime the company applies. Constructiv's guidance on the point was not searched. The Constructiv notification rules were not read.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: for Brussels establishment units the 2027 regime is a mandatory administrator input; if it is missing, Flie must show it as unknown rather than default to A or B.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed.","LR5 improvement 2026-12-11: the actor now records that agreement 200903 also applies to agency workers placed with a PC 124 undertaking and to the placing agency (art. 1, third paragraph, p-153ebf54326a9a1a58166e7b).","The rule concerns only the choice of regime for the 2027 rest days. Its decision dates (1 and 15 December 2026) have passed on the verification date of 24 December 2026; it now serves to establish which regime applies in 2027."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e16"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e16"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e

- inputSha256: `470e47c3f44652869070dc8d824989b629246bccc38f55a7a507fe33d0d6fb79`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-f854690b11cdc318644b4258 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-58548d8a3c1da3597d744b29 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-dbdc65da98e08760d0f47616 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2011-10-13-conditions/p-705c981d18f753746ea9484c (context), pc124-cao-2011-10-13-conditions/p-77e5f9924055f31629285aa5 (cited), pc124-cao-2011-10-13-conditions/p-4ed7de896f59f7ed5b6f92ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 17; expired): employer bears travel costs between work sites and the extra travel time is paid as working time, except a first or last trip after loading a van, where 'this time' does not exceed 5 minutes (antecedent unclear)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"wanneer de werkgever de arbeider opdraagt zich van de werk- of bouwplaats naar een andere dergelijke plaats te begeven, eerstgenoemde de reiskosten voor zijn rekening nemen."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"De bijkomende tijd voor deze verplaatsingen vereist, wordt vergoed ais werkelijke arbeidstijd."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"Het voorgaande lid is echter niet van toepassing op de eerste verplaatsing van de exploitatiezetel naar de bouwplaats"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"indien deze tijd niet langer duurt dan 5 minuten."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"Onverminderd de bepalingen van artikel 30"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-466a897a879c0182a404f445","quote":"heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e16","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-77e5f9924055f31629285aa5","quote":"pour autant que cette opération ne dure pas plus de"}],"actor":{"text":"PC 124 employer who instructs a worker to move from one workplace or site to another.","evidenceIds":["e1"]},"action":{"text":"Bears the travel costs, and the additional time needed for these trips is paid as actual working time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Without prejudice to art. 30 (commuting contributions).","evidenceIds":["e5"]}],"exceptions":[{"text":"The working-time rule does not apply to the first trip from the operating seat to the site (or the last trip back) preceded (or followed) by loading (or unloading) a van with materials or equipment at the operating seat, 'indien deze tijd niet langer duurt dan 5 minuten'; whether 'deze tijd' (this time) means the loading or unloading time or the time of the first or last trip itself is not settled by the archived Dutch text and stays unknown. Supporting context only: the identically worded art. 17 of the open-ended PC 124 agreement of 13 October 2011 (106851/CO/124, bilingual deposited text) reads in French 'pour autant que cette opération ne dure pas plus de 5 minutes', which refers the 5 minutes to the loading or unloading operation; that is not the French text of this agreement (106850/CO/124), which is not archived. Under art. 36 this exception only takes effect once a royal decree under art. 19 of the Labour Act of 16 March 1971 is adopted at the joint committee's request.","evidenceIds":["e3","e4","e6","e16"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e7","e8"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"quantities":[{"text":"'This time' of at most 5 minutes (loading or unloading time, or the trip time; the antecedent is unclear).","evidenceIds":["e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-f854690b11cdc318644b4258 (art. 17); p-466a897a879c0182a404f445 (art. 36) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Whether the royal decree required by art. 36 was adopted was not verified. The 2011 equivalent is lk-aca396ce.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the exception and quantity no longer state as fact that the 5-minute limit concerns the loading time. Art. 17, third paragraph ends 'indien deze tijd niet langer duurt dan 5 minuten' (e4); 'deze tijd' can refer to the loading or unloading time or to the first or last trip, and only the Dutch text is archived, so the antecedent is recorded as unknown. The French version was not read.","LR5 improvement 2026-12-11: added the binding-status timing entry (e9, e10, e11, e12, e13, e14, e15) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9).","LR5 improvement 2026-12-11: the French text of the identical art. 17 of the companion open-ended agreement 106851/CO/124 (pc124-cao-2011-10-13-conditions, p-77e5f9924055f31629285aa5, quoted in e16) says 'cette opération', i.e. the loading or unloading, and was added to the exception as supporting context for the loading-time reading. The antecedent in this agreement's Dutch text stays formally unknown because the French text of 106850/CO/124 itself was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e8"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-5710f24c-c262-4165-be7d-16643ad09367

- inputSha256: `e7da92ec46d03c3ce2e8804c1c24bdc5bcf1b74f44f9f37d9aa36a145a1bcfa4`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (context), pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (cited), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5710f24c-c262-4165-be7d-16643ad09367","kind":"prohibition","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 7): employing workers on the collective rest days is prohibited, except in periods of intense activity, customer service at building-materials traders (not transport) and cases where Sunday work is allowed","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"Artikel 7. Het is verboden de bij artikel 1 Article 7. Il est interdit d'occuper des ouvriers"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"bepaald bij de artikelen 3 en 6 tewerk te stellen. prévus par les articles 3 et 6."},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"uitzondering van het vervoer; construction, à l'exclusion du transport ;"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"toegestaan bij artikel 12 van de Arbeidswet dimanche en vertu de l'article 12 de la loi du"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer (and user undertaking of agency workers) with blue-collar workers covered by art. 1.","evidenceIds":["e1"]},"action":{"text":"Must not employ the workers on the rest days fixed in arts. 3 (2027) and 6 (2028). Workers employed on these days under one of the exceptions are entitled to compensatory rest under art. 8 (a consequence of the exceptions, not a further exception; recorded in lk-98628534-b3b9-40be-a772-20a71cb5b72d).","evidenceIds":["e1","e2","e8"]},"exceptions":[{"text":"Workers may be employed on these days when the undertaking usually has a period of intense activity at the time the rest days are granted (1°).","evidenceIds":["e3","e4"]},{"text":"Workers in charge of customer service at traders in building materials, excluding transport (2°).","evidenceIds":["e5","e6"]},{"text":"In the cases where Sunday work is allowed under art. 12 of the Labour Act of 16 March 1971 (3°).","evidenceIds":["e7"]}],"timing":[{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-dbaf41ad8bc31479443fefae (art. 7); p-a94bf975356e4547e441caec (art. 8) is assigned and covered by its own proposition.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Art. 12 of the Labour Act of 16 March 1971 is archived as labour-act-1971 (Justel consolidated text updated to 1 June 2026) and lists the situations that qualify (see the follow-up below); the royal decrees taken under art. 13 of that Act were not read. 'Period of intense activity' is not defined in the agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: planning or time entries on a CAO rest day for a PC 124 blue-collar worker should be flagged for the office to confirm one of the three exceptions and to schedule compensatory rest; Flie must not block the entry on its own.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09: the Labour Act is archived as labour-act-1971 and arts. 11 to 13 were read. Art. 12 (p-cb2041321b97f068b281ac6e) confirms that Sunday work is allowed in listed cases, in so far as normal operation does not allow the work on another day of the week: 1° supervision of the premises; 2° cleaning, repair and maintenance needed for the regular continuation of the business, and work outside production needed for the regular resumption the next day; 3° work to deal with an accident that has happened or threatens; 4° urgent work on machines or equipment and work required by an unforeseen necessity; 5° work to prevent deterioration of raw materials or products. The agreement's exception 3° refers to art. 12 only; art. 13 (undertakings or works designated by the King) is a separate ground that the proposition does not rely on. Current force not certified.","LR5 improvement 2026-12-11: the compensatory rest of art. 8 (passage p-a94bf975356e4547e441caec, 'tewerkgesteld, hebben recht op inhaalrust') was removed from the exceptions, since it is a consequence of work under one of the three derogations 1° to 3° and not a fourth ground for work on a rest day; it is recorded in its own proposition (lk-98628534-b3b9-40be-a772-20a71cb5b72d).","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e11"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-577ae462-a20c-410c-817e-be20f4f4774e

- inputSha256: `b375119d246ab3409215e86c7b7c90bab78a738e91e02da7feb2db201656c6f2`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (cited), pc124-cao-2026-07-02-rest-days/p-e2a944e169d37944f68e92c7 (cited), pc124-cao-2026-07-02-rest-days/p-7bf155de1d511babb4a9e538 (cited), pc124-cao-2026-07-02-rest-days/p-540370a5781371c6cb256050 (context), pc124-cao-2026-07-02-rest-days/p-810de7150d9e4e2934dbbe79 (cited), pc124-cao-2026-07-02-rest-days/p-1b77037521bf22e20af40105 (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-577ae462-a20c-410c-817e-be20f4f4774e","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 9 §§ 1-3): rest days suspend the contract and give a daily flat allowance (unemployment benefit plus Constructiv supplement) paid by Constructiv; workers dismissed within 60 days before the main period keep it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"op datum van de rustdag door een arbeids­ employeur visé à l'article 1er."},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"werkloos is bij het begin van de hoofdperiode. principale."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"2027 en op 27 december 2028 in 2028. décembre 2028 en 2028."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-810de7150d9e4e2934dbbe79","quote":"rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 blue-collar worker who, on the date of a collective rest day, is bound by an employment contract to a PC 124 employer; by derogation also a worker dismissed (other than for serious cause) by such an employer within 60 days before the start of the main period and still fully unemployed at its start.","evidenceIds":["e5","e6","e8","e9","e10"]},"action":{"text":"Receives for each rest day a daily flat allowance equal to the unemployment benefit plus Constructiv's supplementary unemployment allowance; the rest day suspends performance of the contract. The allowance is borne by Constructiv and paid through the signatory organisations and the employers' office (Patronale Dienst) of Constructiv, not by the employer.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For a dismissed worker the allowance covers the rest days from the first rest day of the main period up to and including the last rest day granted for the calendar year in which the contract ended.","evidenceIds":["e6","e7","e11"]}],"exceptions":[{"text":"No § 3 entitlement after dismissal for serious cause (dringende redenen).","evidenceIds":["e8"]}],"timing":[{"text":"The main period begins on 24 December 2027 for 2027 and on 27 December 2028 for 2028.","evidenceIds":["e12","e13"]},{"text":"For 2027 rest days that differ between regimes A and B, Constructiv's management committee sets the rules for special cases such as a change of employer and for agency workers (art. 9 § 5).","evidenceIds":["e14"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"60 days before the start of the main period (dismissal window).","evidenceIds":["e9"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-7bf155de1d511babb4a9e538 (art. 9 § 3). Art. 9 §§ 1, 2 and 5 (p-4ac674d93e127c7d50961746, p-e2a944e169d37944f68e92c7, p-810de7150d9e4e2934dbbe79) are context passages.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Workers with at least 75 days of economic unemployment in the reference period receive a pro rata amount instead (arts. 13-15, separate proposition). The amounts of the unemployment benefit and of Constructiv's supplement are not in this agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: collective rest days are not paid by the employer as wages; payroll exports should record them as rest days (DmfA code 12 per art. 14, 2°) rather than worked or paid-leave days. Flie should not compute the allowance.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e17"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e17"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-5c39045c-33e8-425e-9bf5-6930d5531c70

- inputSha256: `1c0e5c12aedd5aa27d373947907955340317ac8a84f604bc765fad5ec5155c3f`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-614668f932fd2b12c3858033 (context), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (cited), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (cited), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (context), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (cited), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (context), pc124-cao-2025-10-28-rest-days-2026/p-efab1d46acad19e07d9efa8c (context), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5c39045c-33e8-425e-9bf5-6930d5531c70","kind":"deadline","title":"PC 124 rest days 2026 in Brussels: regime chosen by written union agreement by 1 December 2025 or employer decision posted before 15 December 2025","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"\"Artikel 2/2. Wanneer voor de rustdagen voor"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"2026 het toepasselijke regime op"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"ondernemingsvlak moet bepaald worden,"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"III Indien er een syndicale afvaardiging"},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"samen in een schriftelijk akkoord met de"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"1 december 2025;"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"III Is er geen syndicale afvaardiging of bij gebrek"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"aan akkoord met de syndicale afvaardiging,"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"beslist de werkgever voor 15 december 2025"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"en een bericht met deze beslissing wordt in"},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"de lokalen van de onderneming aangeplakt"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"ID De werkgever stelt Constructiv in kennis van"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"gelegen in het Brussels Gewest, van de"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique\neveneens van toepassing op de uitzendkrachten également aux intérimaires occupés par une\ntewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er et aux agences\nhet 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.\nbeschikking stelt."},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des\nbedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités\nConstructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels\nqu'en cas de changement d'employeur, ainsi\nde bijzondere gevallen, zoals bij wijziging van\nque pour les intérimaires.\"\nwerkgever, en voor de uitzendkrachten.\""},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."}],"actor":{"text":"PC 124 employer with establishment units in the Brussels-Capital Region (regime to be determined at company level). The amending agreement also applies to agency workers placed with such an undertaking and to the agency that places them (art. 1); for the allowance for the 2026 rest days that differ between regimes A and B, the Constructiv management committee sets the application rules for special cases, including agency workers (art. 5, § 5 of the 2022 agreement, added by art. 6).","evidenceIds":["e1","e2","e3","e13","e17","e18"]},"action":{"text":"Determines whether regime A or B applies to the 2026 rest days and informs Constructiv of the agreement or decision.","evidenceIds":["e1","e2","e3","e12"]},"conditions":[{"text":"With a union delegation: joint written agreement with the delegation by 1 December 2025.","evidenceIds":["e4","e5","e6"]},{"text":"Without a union delegation, or failing agreement with it: the employer decides before 15 December 2025 and posts a notice of the decision in the company premises before that date.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Deadlines: 1 December 2025 (union agreement); 15 December 2025 (employer decision and posting).","evidenceIds":["e6","e9"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e14","e15","e16"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-59b4db834bf4e76cc18fd38e, p-88fe8ae9543b0cd815d1dcf4).","The text gives no default regime for a Brussels employer that fails to decide, unlike the opt-out article 2/1 of the same agreement, under which the regime of art. 2 applies 'Bij gebrek aan akkoord of beslissing' (see lk-05eeba3d). This is a gap in one text, not a conflict between legal sources; the 2027 agreement repeats it (lk-29269499). Constructiv's guidance on the point was not searched. The gap is recorded in the open-question register as Q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c: absent a legal instrument the default is unknown, and the company's administrator records the regime it applies as its own unvalidated value.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-11: added the coverage of agency workers and the placing agency (art. 1) to the actor and linked open question Q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The deadlines of December 2025 fall before the start of the amending agreement on 1 January 2026 and have passed; the rule now serves to establish which regime an employer applied in 2026."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e19"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e19"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-61cb3c93-7f69-46b9-811f-b511e31d9d87

- inputSha256: `6ada615a5921872d8f44b5ea82fbd1c9f9f92327bd224d7bc63222f1d054ee69`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-7bf155de1d511babb4a9e538 (context), pc124-cao-2026-07-02-rest-days/p-540370a5781371c6cb256050 (cited), pc124-cao-2026-07-02-rest-days/p-810de7150d9e4e2934dbbe79 (context), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (context), pc124-cao-2026-07-02-rest-days/p-e2a944e169d37944f68e92c7 (cited), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-61cb3c93-7f69-46b9-811f-b511e31d9d87","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 9 § 4): pro rata rest-day allowance for workers whose fixed-term contract of at least 3 months ended and who are involuntarily fully unemployed during the rest days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"§ 4. Deze vergoeding wordt pro rata temporis § 4. Cette indemnité est octroyée pro rata"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"toegekend aan de arbeiders die verbonden zijn temporis aux ouvriers qui ont été liés par un"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"geweest voor een bepaalde tijd van minstens 3 contrat de travail à durée déterminée d'au moins"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"maanden en in volledige onvrijwillige 3 mois et qui sont en chômage involontaire"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"werkloosheid zijn tijdens de periode van de complet au moment de la période des jours de"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 blue-collar worker who was bound by a fixed-term employment contract of at least 3 months and is involuntarily fully unemployed during the period of the rest days.","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Receives the rest-day allowance of art. 9 (borne by Constructiv) pro rata temporis.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Contract for a fixed term of at least 3 months; full involuntary unemployment at the time of the rest-day period.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Fixed-term contract of at least 3 months; allowance pro rata temporis (the pro rata method is not specified in § 4).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-540370a5781371c6cb256050 (art. 9 § 4); p-e2a944e169d37944f68e92c7 (§ 2) is context.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","§ 4 does not say how the pro rata share is computed or that the contract must have ended before the rest days; the second point is an inference from 'involuntarily fully unemployed'. Constructiv's management committee sets rules for special cases (§ 5).","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: relevant only to explain former fixed-term workers' entitlement; Flie does not compute or pay it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e9"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07

- inputSha256: `03177070e818c5b54804b7a7ad24dbc9b63ed140a68dce67cc1d2dea9b8504ac`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-7c4916a697ae1524159d220e (context), pc124-cao-2023-06-26-training-employment/p-4896ce0289f032161d25194e (cited), pc124-cao-2023-06-26-training-employment/p-ce8d444012dc6704ab7a7acd (cited), pc124-cao-2023-06-26-training-employment/p-1674c477262a19cf2ed8a9d4 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-445f55e2ce3e3b5f034c665d (context), employment-contracts-act-1978/p-46aa00c0ca055ed8df1ce0d9 (cited), employment-contracts-act-1978/p-ce2dd41a05b3df89c035d6bb (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (cited), work-transparency-directive-transposition-act-2022-10-07/p-79b24d63b2aa0329459d6b05 (context), pc124-cao-2022-05-12-basic-safety/p-0fa0685116ca1e8053f0f133 (context), pc124-cao-2022-05-12-basic-safety/p-ad9afc4f96ab8250a964f87c (cited), pc124-cao-2022-05-12-basic-safety/p-a6fae2eced797018dbc5cbf3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07","kind":"obligation","title":"PC 124: worker repays employer-paid competence certificate or VCA attestation cost on leaving within one year (CAO 26 June 2023 art. 59; limit by art. 22bis Employment Contracts Act unresolved)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"Artikel59. Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-ce8d444012dc6704ab7a7acd","quote":"Artikel 60. Op het ogenblik dat de arbeider een"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-46aa00c0ca055ed8df1ce0d9","quote":"Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e21","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e22","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e23","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-b81dc7cad52b4da4f61a9c44","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding"},{"id":"e24","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"bouwplaatsen waar een veiligheidscoördinator"},{"id":"e25","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"arbeidsovereenkomst een basisopleiding VCA of"}],"actor":{"text":"PC 124 worker for whom the employer paid the cost of obtaining a certificate of acquired competences or a VCA attestation.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must, under art. 59 of the generally binding CAO, repay that cost to the employer. Whether this full repayment can be enforced where the mandatory training-clause rules of art. 22bis of the Employment Contracts Act are not met is unknown (see exceptions); it is a possible claim for the company to check with its advisor, not a computed amount owed or a deduction.","evidenceIds":["e4","e10","e11"]},"conditions":[{"text":"The worker voluntarily leaves the company, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Possible limit, not settled by the archived texts: art. 22bis of the Employment Contracts Act of 3 July 1978 defines a training clause (scholingsbeding) as the worker's undertaking to repay part of employer-paid training costs if he leaves before the agreed period, and requires, on pain of nullity, an individual written clause made at the latest when the training starts, only in an open-ended contract, with repayment capped degressively at 80/50/20 % of the cost and never above 30 % of annual pay (§ 4 also deems the clause non-existent below an indexed pay threshold, for training required by law and for training under 80 hours or below a value threshold). Clauses contrary to that Act are void insofar as they increase the worker's obligations (art. 6), and mandatory statute ranks above a generally binding sectoral CAO (art. 51 of the Act of 5 December 1968). Art. 59 requires repayment of the whole cost without those conditions. Whether art. 59 is a training clause within art. 22bis, and so whether the repayment is enforceable in full, limited or not at all, is unknown. Art. 60 of the same CAO separately allows a training clause under art. 22bis to be added to the contract when the worker follows training.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e8"]},{"text":"Mandatory training must be free for the worker. Under art. 21 of the Act of 7 October 2022 the employer must offer free of charge the training that the worker needs for the work he was hired for and that the employer must provide under a statutory rule or a collective agreement. Art. 22bis § 9 of the Employment Contracts Act, added by art. 22 of the same Act, excludes such training from a training clause. The basic safety agreement of 12 May 2022 (art. 4) requires basic VCA training or an equivalent on sites where a safety coordinator is mandatory. Where the training behind the certificate or attestation falls under art. 21, art. 59 may therefore not support repayment of its cost. Whether the cost of the VCA examination or attestation itself counts as part of that training is not settled by the archived texts.","evidenceIds":["e22","e23","e24","e25"]}],"timing":[{"text":"Repayment window: the year following the date the certificate or attestation was obtained; agreement period from 1 January 2023, originally to 31 December 2024 and extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e5","e9"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. Index label \"Art. 48 § 2\" is mechanical; the passage contains the end of art. 58 (Constructiv evaluation report, institutional) and art. 59.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 (181689/CO/124); it is not legislation. The CAO of 26 June 2023 was declared generally binding by royal decree of 12 August 2024 (archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, Gazette 27 August 2024, art. 1), whose annexed text reproduces art. 59 unchanged; the three extension agreements are also generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Whether the employer may set off this amount against final pay is governed by the Wage Protection Act of 12 April 1965 (art. 23 limits on deductions), which was not checked; Flie should at most flag the repayment, not deduct automatically.","LR5 improvement 2026-12-15: corrected the CURRENCY note: the royal decree of 12 August 2024 declaring the CAO generally binding is archived and was read (art. 1 and annexed art. 59); evidence e10-e11 added.","LR5 improvement 2026-12-15: replaced the art. 60 'exception' (not an exception) with the unresolved relation between art. 59 and the mandatory conditions of art. 22bis of the Employment Contracts Act (with arts. 6 of that Act and 51 of the Act of 5 December 1968), qualified the action and title accordingly; evidence e12-e19 added. The relation was not analysed against case law or doctrine, which were not archived. This possible conflict between sources is not yet recorded in the open-question register; it should be recorded there with both readings (art. 59 enforceable in full; art. 59 limited or void under art. 22bis) and the company decides the reading it applies with its advisor. Flie should at most flag a possible repayment, never compute an amount owed or deduct it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For a certificate or attestation obtained in 2026 the one-year window runs into 2027, after the agreement ends on 31 December 2026. The archived texts do not settle the effect on windows still open then. Art. 23 of the Act of 5 December 1968 keeps an individual contract that a collective agreement tacitly changed unaltered when that agreement ends, unless the agreement says otherwise (p-03e4b22bcc9d54648c854b1d); its effect here was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e20"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e21"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05

- inputSha256: `05148c0f19240c145367fb7a37ef96e01f5f2fc281046edd5c6bc434d3941e9e`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0b9219f38e369a079b7d443f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05","kind":"deadline","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 15; expired): pay before the end of the pay day; on dismissal wages settled at the end of the notice or within four days, with the bad-weather and loyalty stamp cards","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De uitbetaling van het loon aan de arbeiders geschiedt normaal voor het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"moet hem eveneens zijn \"weerverletkaart\" en zijn \"getrouwheidskaart\" voorzien van de nodige zegels, overhandigd worden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of blue-collar workers under the 2009-2010 agreement.","evidenceIds":["e1"]},"action":{"text":"Normally pays wages before the end of the working day on which pay is due under the work rules; on dismissal, settles the wages due at the end of the notice period or at the latest within four days after it, and hands over the bad-weather and loyalty stamp cards with the required stamps.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Without prejudice to the Act of 12 April 1965 on the protection of wages.","evidenceIds":["e4"]}],"timing":[{"text":"Final wages at the end of the notice period or within four days after it; the stamp cards within the periods set by the relevant agreement.","evidenceIds":["e2","e3"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e6"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-0b9219f38e369a079b7d443f (art. 15, last paragraphs).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-c6ec76a3. The periods for handing over the stamp cards are in a separate agreement that was not read. The paper stamp cards were later replaced by other Constructiv procedures (not verified here).","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the binding-status timing entry (e7, e8, e9, e10, e11, e12, e13) and qualified 'made generally binding' in the source limitation, in the same wording as lk-2a2135ab. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-2a2135ab and lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e6"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e6"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef

- inputSha256: `dc7056ef0f8136c7b0944ab480f9eadd2899f2fe6b70e16b138e993e56a60fa0`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-ae6897cb1eee89d4cde37bbf (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-5447b9a1501850c1f4d35b94 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e7d89355588ceffcccb2da26 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef","kind":"threshold","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 10; expired): operators of listed civil-engineering machines of at least 50 PK (metric horsepower) paid the category IV wage after two years of practice (one year after recognised training)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"- torenkranen met een minimumcapaciteit van 50 ton/meter;"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"- dieseldumpers;"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of workers operating the civil-engineering machines listed in art. 10 (for example diesel dumpers, tower cranes of at least 50 t/m, hydraulic excavators). The rule is placed under point a) of art. 10, on shell-construction firms (ruwbouwondernemingen), and is introduced by 'evenwel' after the one-in-five ratio of that point; whether it is limited to shell-construction firms is not settled by the text.","evidenceIds":["e2","e3","e5","e6","e7"]},"action":{"text":"Pays these operators at least the wage of category IV (the category of workers whose competence is clearly higher than category III) when the machine develops at least 50 PK (metric horsepower) and the operator has at least two years of practice.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The practice period is reduced to one year for workers who successfully followed vocational or accelerated training courses in centres for civil-engineering machine operators recognised by the construction vocational training fund.","evidenceIds":["e4"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e8","e9"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"At least 50 PK (metric horsepower); two years of practice, or one year after recognised training.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-5447b9a1501850c1f4d35b94 (art. 10, first part of the machine list); the list continues in p-e7d89355588ceffcccb2da26 (context, not quoted).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-d8834d9f. The full machine list and the name of the training fund are partly in the next passage and were read, not quoted.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the former condition that category IV generally covers workers whose competence is clearly higher than category III and that in shell-construction firms the share of category IV workers may exceed one in five (e1, e2) was removed from conditions (the category IV definition, e1, now supports the action): it is context for art. 10, not a prerequisite of the machine-operator rule. The actor now states that the rule sits under point a) (shell-construction firms) without deciding whether it is limited to them; '50 PK' is now rendered as metric horsepower instead of 'hp'.","LR5 improvement 2026-12-11: added the binding-status timing entry (e10, e11, e12, e13, e14, e15, e16) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e9"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d

- inputSha256: `ad20864f0fad82c05a3aaf8a4e556a6b4168e3d9ac4881a2e75faa16c65c258e`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-34b77234063af1953e621857 (context), pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (cited), pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (cited), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-153ebf54326a9a1a58166e7b (cited), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d","kind":"obligation","title":"PC 124 rest days 2028 (CAO 2 July 2026 art. 6): one national set of six rest days on 31 October, 2 and 3 November and 27, 28 and 29 December 2028","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Artikel 6. Voor 2028 moeten de rustdagen Article 6. Pour 2028, les jours de repos visés à"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Dinsdag 31 oktober 2028; Le mardi 31 octobre 2028 ;"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Donderdag 2 november 2028; Le jeudi 2 novembre 2028 ;"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Vrijdag 3 november 2028; Le vendredi 3 novembre 2028 ;"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Woensdag 27 december 2028; Le mercredi 27 décembre 2028 ;"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Donderdag 28 december 2028; Le jeudi 28 décembre 2028 ;"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Vrijdag 29 december 2028. Le vendredi 29 décembre 2028."},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"In afwijking van dit verbod mogen de arbeiders"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"van intense activiteit kennen op het ogenblik"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"2° Wanneer zij belast zijn met de klantendienst"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"uitzondering van het vervoer;"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"toegestaan bij artikel 12 van de Arbeidswet"},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"tewerkgesteld, hebben recht op inhaalrust. Deze"}],"actor":{"text":"Employers and blue-collar workers under Joint Committee 124 (and agency workers placed with them, art. 1).","evidenceIds":["e8"]},"action":{"text":"Take the 6 rest days of art. 2 for 2028 on the fixed dates listed in art. 6; unlike 2027, the text sets a single list without regimes A and B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Art. 7, second paragraph: workers may be employed on these days where the undertaking usually has a period of intense activity at the time of the rest days, for customer service at building-materials traders (not transport), and where art. 12 of the Labour Act of 16 March 1971 allows work on Sunday. They then have a right to compensatory rest under art. 8 (see lk-5710f24c-c262-4165-be7d-16643ad09367 and lk-98628534-b3b9-40be-a772-20a71cb5b72d).","evidenceIds":["e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"Rest days 2028: Tuesday 31 October, Thursday 2 November, Friday 3 November, Wednesday 27 December, Thursday 28 December and Friday 29 December 2028.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-484d43d3114f13e8a1ad6189 (art. 6) and p-df0c2846f757a89324db3862 (art. 19); p-153ebf54326a9a1a58166e7b (art. 1) is also assigned.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The royal decree no. 213 rest days for 2028 (royal decree of 4 October 2026, archived as pc124-rest-days-royal-decree-2026-10-04: 4-7 January, 26 May and 30 October 2028) are separate and covered by batch P1-042. Art. 12 (not assigned) suspends the employer's notice period from 27 to 29 December 2028.","The absence of regimes for 2028 is read from art. 6 and from art. 9 § 5, which refers only to 2027 rest days that differ between regimes A and B.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: a company calendar for 2028 can use one national list of CAO rest days for all PC 124 blue-collar workers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e11"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-88086299-df3e-4dad-bac4-7b5dd048826b

- inputSha256: `593e3e4bfc36e692a7b09e0de4e80aa39f8e3a42f60f2823000b29cbb1aaa4de`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-44f849a4699c3a027341e84f (context), pc124-cao-2023-06-26-training-employment/p-8753e065b64a9ad6903795aa (cited), pc124-cao-2023-06-26-training-employment/p-39e341f6ed237686f61fb2bb (cited), pc124-cao-2023-06-26-training-employment/p-a0cf04c5a4c5e83d7d9be0f2 (context), pc124-cao-2023-06-26-training-employment/p-f7fc84102933a3948a1111c5 (cited), pc124-cao-2023-06-26-training-employment/p-c35714797f77995720b5c52e (context), pc124-cao-2023-06-26-training-employment/p-1674c477262a19cf2ed8a9d4 (context), pc124-cao-2023-06-26-training-employment/p-d57322cd80af73a590db0f59 (cited), pc124-cao-2023-06-26-training-employment/p-555e421c80be5b00d277b00b (cited), pc124-cao-2023-06-26-training-employment/p-d1d1d62079cd7d9b69906056 (cited), pc124-cao-2023-06-26-training-employment/p-780f33dd47da25458de9aefa (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88086299-df3e-4dad-bac4-7b5dd048826b","kind":"exception","title":"PC 124: sectoral weekday-training and paid-educational-leave benefits not cumulable with sectoral employment or training premiums (CAO 26 June 2023 art. 62 § 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8753e065b64a9ad6903795aa","quote":"tussenkomst in de kosten van de weekdagopleiding"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-39e341f6ed237686f61fb2bb","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur."},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-f7fc84102933a3948a1111c5","quote":"Artikel 39. § 1. Onder voorbehoud van"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d57322cd80af73a590db0f59","quote":"arbeidsovereenkomst regelt de toekenning van te-"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d1d1d62079cd7d9b69906056","quote":"§ 3. De bij artikels 38 en 39 van deze overeenkomst"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d1d1d62079cd7d9b69906056","quote":"bedoelde voordelen mogen niet worden"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d1d1d62079cd7d9b69906056","quote":"gecumuleerd met de premies die werden"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d1d1d62079cd7d9b69906056","quote":"vastgesteld bij de bij § 1 bedoelde collectieve ar-"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e11","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-555e421c80be5b00d277b00b","quote":"§ 2. Voor de opleidingsdagen die worden georgani-"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-555e421c80be5b00d277b00b","quote":"opleidingsregelingen hebben de arbeiders geen"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-555e421c80be5b00d277b00b","quote":"recht op de premies voorzien in de bij § 1 bedoelde"}],"actor":{"text":"PC 124 employer using the sectoral weekday-training intervention (art. 38) or the paid-educational-leave recognition and reimbursement-subrogation scheme (art. 39).","evidenceIds":["e1","e3"]},"action":{"text":"May not combine those art. 38/39 benefits with the employment or training premiums set by the separate CAO referred to in art. 62 § 1.","evidenceIds":["e4","e5","e6","e7","e8"]},"conditions":[{"text":"Art. 38 benefit: flat sectoral intervention, EUR 25 per training hour actually followed when the paid-educational-leave minimum duration is not reached.","evidenceIds":["e1","e2"]},{"text":"Separate rule of art. 62 § 2 for workers: for training days organised under the schemes of chapter 2 of Title III, workers have no right to the premiums of the agreement referred to in § 1.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"Agreement period from 1 January 2023; fixed-term parts originally to 31 December 2024, extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e9"]}],"quantities":[{"text":"EUR 25 per effectively followed training hour (art. 38 § 2), within Constructiv budget limits.","evidenceIds":["e2"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. Art. 62 § 1 does not name the separate CAO on employment or training premiums. The CAO of 26 June 2023 on the training premium (181720/CO/124, archived as pc124-cao-2023-06-26-training-premium) sets such training premiums; other agreements with employment premiums were not checked.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The agreement was declared generally binding by the royal decree of 12 August 2024 (Official Gazette of 27 August 2024, archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, art. 1). Under art. 32 of the Act of 5 December 1968 a binding decree never reaches back more than one year before its publication, so on that wording general binding effect starts on 27 August 2023; before that date the agreement bound the parties named in art. 19 of that Act. The three extension agreements are generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Relevant only if Flie tracks training subsidies; it creates no payroll obligation.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7

- inputSha256: `006b87a1713f1f8e6cbe28eaa9c2b7499d1b7a19a8c4a5aba5164b874a5bfd9c`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0b9219f38e369a079b7d443f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 15; expired): equal pay for male and female workers doing the same work, same piece-rate standard and same time wage for the same function","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer under the 2009-2010 agreement.","evidenceIds":["e1"]},"action":{"text":"Ensures equal pay for male and female workers doing the same work.","evidenceIds":["e1"]},"conditions":[{"text":"Equal pay means that piece-rate pay for equal work is set on the same standard and that time-rate pay is the same for the same function.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e4","e5"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-0b9219f38e369a079b7d443f (art. 15, equal-pay paragraphs).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The clause refers to art. 141 of the EC Treaty of 25 March 1957 (now art. 157 TFEU); general equal-pay law applies independently of this expired agreement. The 2011 equivalent is lk-e66b3a26.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Whether the agreement reached other PC 124 employers for 2009-2010 on another basis, for example art. 26 of the Act of 5 December 1968, was not analysed and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e5"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e5"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-95942fdc-06ba-48f3-825e-056b16107724

- inputSha256: `b6a5bc988e786d3a0f988985361ee5e82a09edf507432fdf99c21b3f146515b2`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (context), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (cited), pc124-cao-2023-06-26-training-employment/p-e87364401f58e911993b397b (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95942fdc-06ba-48f3-825e-056b16107724","kind":"reference","title":"PC 124 training CAO 2023 art. 26: sector entrants without construction training must be able to follow a phased safety training developed by Constructiv","actor":{"text":"Blue-collar workers entering the construction sector without construction training.","evidenceIds":["e1","e2"]},"action":{"text":"Must be able to follow a safety training whose content is adapted to the function and the company and can be completed in phases; Constructiv develops these trainings.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The agreement was declared generally binding by the royal decree of 12 August 2024 (Official Gazette of 27 August 2024, archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, art. 1). Under art. 32 of the Act of 5 December 1968 a binding decree never reaches back more than one year before its publication, so on that wording general binding effect starts on 27 August 2023; before that date the agreement bound the parties named in art. 19 of that Act. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made generally binding by the archived royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Wording gives the worker an opportunity, not a stated employer duty; relation with the basic safety training deadline for sector entrants (CAO 12 May 2022 art. 8 as amended) not analysed.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Reading note: Dutch 'dienen een veiligheidsopleiding te kunnen volgen' and French 'doivent pouvoir suivre' state an opportunity with no named debtor. The Dutch 'voorziet in een gefaseerde invulling' is firmer than the French 'prévoir la possibilité d'être complété de manière échelonnée'; the record follows the French reading. 'Blue-collar' rests on the French 'ouvriers entrant dans le secteur' and the agreement's scope rather than on the Dutch 'sectorintreders' alone. What applies from 1 January 2027 is unknown and should be rechecked once a 2027 agreement is archived."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"Artikel 26. De sectorintreders zonder Article 26. Les ouvriers entrant dans le secteur"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"bouwopleiding dienen een veiligheidsopleiding te sans formation en construction doivent pouvoir"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"zijn aan de aard van de functie en van het bedrijf en ci doit être adapté à la nature de la fonction et de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"opleidingen worden ontwikkeld door Constructiv. de manière échelonnée. Ces formations sont"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-98628534-b3b9-40be-a772-20a71cb5b72d

- inputSha256: `338f93ecd7f555aa24e750ef70a553e131c19f9b9d4427989235a2def92e921b`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (context), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (cited), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (context), pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (cited), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-98628534-b3b9-40be-a772-20a71cb5b72d","kind":"deadline","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 8, corrected 24 November 2026): compensatory rest within 7 months (intense activity) or 6 weeks (customer service, Sunday-work cases); untaken days stated on the C4 at termination","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"Artikel 8. De arbeiders die gedurende de Article 8. Les ouvriers occupés au travail"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°."},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés."},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"(...)\". door \"artikel 7,(...)\"."},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer of a blue-collar worker who worked on a collective rest day of art. 3 or 6 under one of the exceptions of art. 7.","evidenceIds":["e1","e2"]},"action":{"text":"Grants the worker compensatory rest days; on termination of the employment contract, states the number of compensatory rest days not granted on the unemployment certificate C4.","evidenceIds":["e2","e7","e8","e9"]},"conditions":[{"text":"By the erratum of 24 November 2026, the references in art. 8, 1° and 2° are to art. 7, second paragraph (the exceptions), not art. 3 or the misprinted article in the extracted text.","evidenceIds":["e4","e6","e10","e11"]}],"timing":[{"text":"Within 7 months following the day worked, when the work was done because of a usual period of intense activity (art. 7, second paragraph, 1°).","evidenceIds":["e3","e4"]},{"text":"Within 6 weeks following the day worked, when the work was done in customer service at building-materials traders or in Sunday-work cases (art. 7, second paragraph, 2° and 3°).","evidenceIds":["e5","e6"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e12","e13"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-a94bf975356e4547e441caec (art. 8, first part), p-4b8091147951353753ffdd62 (end of art. 8; the index labels it 'Art. 3') and p-ee08ed2f68b95b4bcaf935f1 (erratum).","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The extracted Dutch line for 1° reads 'artikel9' and the French 'article @' (OCR damage); the extracted 2° reads 'artikel 3'. The erratum states that the reference in 1° and 2° must read 'artikel 7'. The proposition follows the erratum; check the original PDF.","Whether compensatory rest is paid, and by whom, is not stated in art. 8; the allowance in art. 9 attaches to the rest days themselves.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: a day worked on a collective rest day creates a compensatory-rest balance with a deadline (7 months or 6 weeks from the day worked) and must be reported at contract end (C4); Flie can show the deadline and balance but the C4 is filed by the employer or its social secretariat.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For work on the rest days of December 2028 the 7-month and 6-week periods end in 2029, after the agreement has expired on 31 December 2028. The agreement has no express clause on this. Its end date concerns the rest days it covers and does not by itself cancel compensatory rest already earned."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e14"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd

- inputSha256: `32867d8041dc02a02eddb19a07bf63b1fe9c02e2976f66620c5a21afdcba89eb`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-e72824f537129fe39b9fc29e (context), pc124-cao-2026-07-02-rest-days/p-78edadedb095c624f30e634f (cited), pc124-cao-2026-07-02-rest-days/p-25252bcb01422057352db9cf (cited), pc124-cao-2026-07-02-rest-days/p-b3b396287e57d17a4bd18b3c (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd","kind":"deadline","title":"PC 124 rest days 2027 (CAO 2 July 2026 art. 4): opting for the other regime by written union agreement by 1 December 2026 or, without a union delegation, by employer decision before 1 December 2026 posted before 15 December 2026, notified to Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"Artikel 4. Wanneer voor de rustdagen voor 2027 Article 4. Lorsque pour les jours de repos pour"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"op ondernemingsvlak gekozen worden voor de travail, il est possible, au niveau de l'entreprise,"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"toepassing van het andere regime mits d'opter pour l'application de l'autre régime"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"1 december 2026; 2026;"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"nemen voor 1 december 2026 en een bericht décembre 2026 et afficher un avis reprenant"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2026."},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-25252bcb01422057352db9cf","quote":"modaliteiten bepaald door het Comité de gestion visé à l'article 21 des"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-25252bcb01422057352db9cf","quote":"• Bij gebrek aan akkoord of beslissing om het • A défaut d'accord ou de décision d'appliquer"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-25252bcb01422057352db9cf","quote":"in artikel 3 van deze collectieve arbeids­ cette convention collective de travail est"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer whose workers fall under regime A or regime B for the 2027 rest days by the location of their establishment unit (art. 3).","evidenceIds":["e1"]},"action":{"text":"May choose at company level to apply the other regime for the 2027 rest days, following the prescribed procedure, and informs Constructiv of the agreement or decision.","evidenceIds":["e2","e3","e10"]},"conditions":[{"text":"If there is a union delegation in the undertaking, the choice is made jointly in a written agreement with the union delegation by 1 December 2026.","evidenceIds":["e4","e5","e6"]},{"text":"If there is no union delegation, the employer who wishes to apply the other regime takes a decision before 1 December 2026 and posts a notice of that decision in the premises of the undertaking before 15 December 2026.","evidenceIds":["e7","e8","e9"]},{"text":"The employer informs Constructiv of the agreement or decision under the rules set by the management committee referred to in art. 21 of Constructiv's statutes.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Without an agreement or decision within these deadlines, the regime determined by art. 3 (location of the establishment unit) applies.","evidenceIds":["e12","e13"]}],"timing":[{"text":"Deadlines: written union agreement by 1 December 2026; employer decision before 1 December 2026 and posting before 15 December 2026. The agreement enters into force on 1 November 2026.","evidenceIds":["e6","e8","e9","e14"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-78edadedb095c624f30e634f (art. 4, first part); p-25252bcb01422057352db9cf (rest of art. 4) is a context passage.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The Dutch text says the union agreement is reached 'tegen 1 december 2026' and the employer decision 'voor 1 december 2026'; the French says 'pour le 1er décembre 2026' and 'avant le 1er décembre 2026'. Whether 'by' includes 1 December was not resolved. The Constructiv management committee's notification rules were not read.","Applies only to the 2027 rest days; there are no regimes in 2028 (art. 6). The 2026 equivalent is lk-05eeba3d.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: the regime actually applied in 2027 per establishment unit is a company fact the administrator must record (with the date of the agreement or posted decision); Flie cannot infer it and must not notify Constructiv itself.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed.","The rule concerns only the choice of regime for the 2027 rest days. Its decision dates (1 and 15 December 2026) have passed on the verification date of 24 December 2026; it now serves to establish which regime applies in 2027."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e15"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e15"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426

- inputSha256: `a11a464ade82b7143169929db5254d5b68c7a94c582c844edfe5759c7d2f7063`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (context), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (cited), pc124-cao-2026-07-02-rest-days/p-153ebf54326a9a1a58166e7b (cited), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (cited), pc124-cao-2026-07-02-rest-days/p-765ef5c26c137eee7503429b (cited), pc124-cao-2026-07-02-rest-days/p-16b28aaf460b2aeeee17c393 (cited), pc124-cao-2026-07-02-rest-days/p-ef14e3b6199bdd0c02ca804d (cited), pc124-cao-2026-07-02-rest-days/p-e72824f537129fe39b9fc29e (cited), pc124-cao-2026-07-02-rest-days/p-78edadedb095c624f30e634f (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426","kind":"obligation","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 arts. 1-3): six collective rest days per year besides the royal decree no. 213 days; 2027 dates by regime A (Flanders, German-speaking municipalities) or B (Wallonia), Brussels decided at company level","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-3083ccfa31ebbd64494e812b","quote":"Arbeidsduurvermindering Réduction de la durée du travail"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-050ea9750804db43f089030d","quote":"Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-050ea9750804db43f089030d","quote":"koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028."},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Artikel 3. Voor 2027 moeten de rustdagen Article 3. Pour 2027, les jours de repos visés à"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 30 maart 2027; Le mardi 30 mars 2027;"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Woensdag 31 maart 2027; Le mercredi 31 mars 2027;"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 4 mei 2027; Le mardi 4 mai 2027 ;"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Woensdag 5 mei 2027; Le mercredi 5 mai 2027;"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Vrijdag 31 december 2027. Le vendredi 31 décembre 2027."},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises"},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à"},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"afwijking bepaald op ondernemingsvlak"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e72824f537129fe39b9fc29e","quote":"gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des"},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e72824f537129fe39b9fc29e","quote":"toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e23","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"Employers of undertakings under Joint Committee 124 (construction) and the blue-collar workers they employ; also temporary agency workers placed with such an undertaking and the agency that places them.","evidenceIds":["e2","e3"]},"action":{"text":"Grant 6 collective rest days for each of the years 2027 and 2028 as working-time reduction, in addition to the rest days fixed under art. 2 of royal decree no. 213 of 26 September 1983; in 2027 the days must be taken on the dates of regime A or regime B.","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Regime A applies to workers employed in establishment units in the Flemish Region and in the municipalities of the German-speaking Community; regime B to workers employed in establishment units in the Walloon Region (except the German-speaking municipalities); in both cases unless a company-level derogation under art. 4 applies.","evidenceIds":["e15","e16","e17","e18"]},{"text":"For workers employed in establishment units in the Brussels-Capital Region the applicable regime (A or B) is determined at company level under art. 5.","evidenceIds":["e19","e20"]}],"timing":[{"text":"2027 regime A: Tuesday 30 and Wednesday 31 March 2027 and 28, 29, 30 and 31 December 2027. 2027 regime B: Tuesday 4 and Wednesday 5 May 2027 and 28, 29, 30 and 31 December 2027.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"The agreement is in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e21","e22"]}],"quantities":[{"text":"6 rest days per calendar year in 2027 and in 2028.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages cited: p-3083ccfa31ebbd64494e812b (title), p-153ebf54326a9a1a58166e7b (art. 1), p-16b28aaf460b2aeeee17c393, p-ef14e3b6199bdd0c02ca804d and p-e72824f537129fe39b9fc29e (art. 3), p-df0c2846f757a89324db3862 (art. 19). Art. 2 (p-050ea9750804db43f089030d, p-765ef5c26c137eee7503429b) is a context passage; the index splits it and labels the second half 'Art. 1'.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The 6 rest days of royal decree no. 213 for 2027 and 2028 are fixed separately by the royal decree of 4 October 2026 (archived as pc124-rest-days-royal-decree-2026-10-04; for example 2-5 and 12 November and 24 December 2027); they are covered by batch P1-042 and are not part of this proposition. Together a PC 124 worker would have 12 collective rest days per year, but that total is an inference, not a statement in either text.","Regime B dates in December 2027 are 28-31 December like regime A; the intermediate lines for 29 and 30 December were read but not all quoted.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: the 2027 rest-day calendar depends on the region of the establishment unit where the worker is employed (not the site), with a company-level choice for Brussels and an opt-out under art. 4; the Brussels regime and any art. 4 choice must be an administrator setting, never guessed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed.","The dates for 2028 are fixed by art. 6 and have their own record, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d: 31 October, 2 and 3 November and 27, 28 and 29 December 2028."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e23"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e23"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-e15ee799-de6a-4478-8180-d32db1a8cf9e

- inputSha256: `e66cdfbddff2763187ad1730753527bdc16048b7c9f5326a4002eaba51042a3b`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (cited), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (cited), pc124-cao-2023-06-26-training-employment/p-5681b932c8176face94b4ec8 (context), pc124-cao-2023-06-26-training-employment/p-78a71a83cdbefd7dd0a3fb1a (context), pc124-cao-2023-06-26-training-employment/p-b1f6ab38ed1a1124151de6cd (cited), pc124-cao-2023-06-26-training-employment/p-d87d4aada5ae01d33d9bd49d (context), pc124-cao-2023-06-26-training-employment/p-d31e7c07ee34d06eeeadc61c (cited), pc124-cao-2023-06-26-training-employment/p-2a293d3b0c9d6abdd33584d2 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e15ee799-de6a-4478-8180-d32db1a8cf9e","kind":"obligation","title":"PC 124 mentor scheme: employer pays the normal wage for in-company training hours (CAO 26 June 2023 art. 54 § 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"arbeider wordt toevertrouwd aan een geschoolde"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-b1f6ab38ed1a1124151de6cd","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-3c7b8a0ff32d6c0975115112","quote":"aantal moet een minimum van 80 uur bereiken over"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"§ 3. Voor de uren bedrijfsinterne opleiding heeft de"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"arbeider recht op de betaling, door de werkgever,"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"van zijn normale loon."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"actor":{"text":"PC 124 employer whose worker follows an in-company training track supervised by a master-mentor (a qualified worker of the company) under the 2023 training and employment CAO.","evidenceIds":["e1","e4"]},"action":{"text":"Pays the worker his normal wage for the hours of in-company training.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"The mentoring track runs for 12 months from the date of the annex to the employment contract and the training programme must contain at least 80 hours of in-company training when given by a master-mentor.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Agreement period originally 1 January 2023 to 31 December 2024 for the fixed-term parts; extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e7"]}],"quantities":[{"text":"Normal wage for every in-company training hour; minimum 80 training hours over the 12-month track.","evidenceIds":["e3","e6"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. The index labels passage p-d31e7c07ee34d06eeeadc61c as \"Art. 48 § 3\"; the text is art. 54 § 3 (section on the master-mentor track) followed by art. 55.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The agreement was declared generally binding by the royal decree of 12 August 2024 (Official Gazette of 27 August 2024, archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, art. 1). Under art. 32 of the Act of 5 December 1968 a binding decree never reaches back more than one year before its publication, so on that wording general binding effect starts on 27 August 2023; before that date the agreement bound the parties named in art. 19 of that Act. The three extension agreements are generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","For Flie, in-company training hours would need to be recorded as paid working hours; the definition of 'normal wage' (Act of 4 January 1974 / royal decree of 18 April 1974 method) was not checked.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","A track that starts in 2026 runs for 12 months and so continues after 31 December 2026, when the agreement ends. The archived text has no clause on such tracks. Art. 23 of the Act of 5 December 1968 keeps an individual contract that a collective agreement tacitly changed unaltered when that agreement ends, unless the agreement says otherwise (p-03e4b22bcc9d54648c854b1d); whether the wage duty continues on that basis for the rest of the track was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-e503c5de-074e-4fa2-ba5c-3e01308b232d

- inputSha256: `4e3172d86d02205c8f088252b4cf9a686cb6b68b5a45dd7dcc4a70aa127b3d6a`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-be7941f28631eaec1b8d4ceb (context), pc124-cao-2026-07-02-rest-days/p-5d019273b4502c41c5e01d68 (cited), pc124-cao-2026-07-02-rest-days/p-4d0dd4d632b9d618a503e4f4 (cited), pc124-cao-2026-07-02-rest-days/p-28ca13532709006a4eee1ff3 (cited), pc124-cao-2026-07-02-rest-days/p-cc21ec9d2c481c6a4295132d (cited), pc124-cao-2026-07-02-rest-days/p-3bd71be70e2db8797a71390b (context), pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (cited), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e503c5de-074e-4fa2-ba5c-3e01308b232d","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 arts. 13-15): pro rata daily rest-day allowance (scale amount x days worked / 229, at least the code 59 benefit) for workers with at least 75 days of economic temporary unemployment in the reference period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"1° Specifieke regels voor de berekening van de 1° Des règles spécifiques de calcul de"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"gedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"wegens economische oorzaken; des causes économiques pendant au moins"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"van de vergoeding is de referteperiode, de prorata de l'indemnité, la période de"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"periode van 4 kwartalen die voorafgaat aan référence est la période de 4 trimestres qui"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"2° Gepresteerde dagen: alle dagen die 2° Jours prestés : l'ensemble des jours"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"verminderd met de rustdagen (code 12), de des jours de repos (code 12), des jours de"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"vakantiedagen (codes 2 en 3) en de dagen vacances (codes 2 et 3) et des jours de"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"economische werkloosheid (code 71); chômage économique (code 71);"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-28ca13532709006a4eee1ff3","quote":"toegekend aan de arbeider die minder dan barèmes de Constructiv à l'ouvrier qui a"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-28ca13532709006a4eee1ff3","quote":"5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-28ca13532709006a4eee1ff3","quote":"bepaald bij artikel l+l). selon la formule prévue par l'article 1+."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"Artikel 15. Als de arbeider tijdens de Article 15. Si l'ouvrier a été mis en chômage"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"Baremiek dagbedrag x-------------------------------------------------------- Montant journalier barémique x -----------------------------------------------"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"229 229"},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas"},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"gezinslast - code 59, dat geldig is op 1 oktober charge de famille - code 59, valable au 1er"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"Gepresteerde dagen in referteperiode Jours prestés dans période de réf."},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"- A l'article 14, point 5, la référence à l'\"article 11\" - In artikel 14, punt 5 moet volgens de verwij­"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e23","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 blue-collar worker placed in temporary unemployment for lack of work for economic reasons for at least 75 days during the reference period.","evidenceIds":["e3","e4","e14"]},"action":{"text":"Receives, by derogation from art. 9, a pro rata daily amount for the rest days instead of the scale daily amount (baremiek dagbedrag) that Constructiv grants to workers with fewer than 75 days of economic unemployment.","evidenceIds":["e1","e2","e11","e12"]},"conditions":[{"text":"Formula: scale daily amount x (days worked in the reference period / 229).","evidenceIds":["e15","e16","e19"]},{"text":"Reference period for the pro rata calculation: the 4 quarters preceding the quarter in which the main period of the rest days begins.","evidenceIds":["e5","e6"]},{"text":"Days worked: all days declared in the DmfA minus rest days (code 12), holiday days (codes 2 and 3) and economic unemployment days (code 71).","evidenceIds":["e7","e8","e9","e10"]},{"text":"By the erratum of 24 November 2026 the definition in art. 14, 5° refers to the formula of art. 15 (the extracted text reads 'artikel l+l)').","evidenceIds":["e12","e13","e20"]}],"timing":[{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e21","e22"]}],"quantities":[{"text":"Threshold of 75 days of economic unemployment; divisor 229; floor equal to the unemployment benefit of a worker with family burden (code 59) valid on 1 October of the year in which the main period begins.","evidenceIds":["e3","e16","e17","e18"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-5d019273b4502c41c5e01d68 (art. 13), p-28ca13532709006a4eee1ff3 (art. 14, 4°-5°) and p-cc21ec9d2c481c6a4295132d (art. 15). p-4d0dd4d632b9d618a503e4f4 (art. 14, 1°-3°) is context; the erratum p-ee08ed2f68b95b4bcaf935f1 is assigned.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The formula is printed as a fraction over several extracted lines (numerator 'Gepresteerde dagen in referteperiode', multiplier 'Baremiek dagbedrag', denominator 229); checked visually on the rendered pages of the archived PDF on 8 December 2026 (printed page 8): scale daily amount x days worked in the reference period / 229, at least the code 59 benefit. The second sentence of art. 15 (minimum equal to that amount if the result is lower) was read but only its start is quoted. In art. 14, 5° the typed '11' is struck through and '15' handwritten in both columns, matching the erratum; the extracted 'l+l)' is that correction.","The scale daily amounts of Constructiv and the code 59 benefit amount are not in this agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: counts of DmfA economic-unemployment days (code 71) per worker and reference period affect the rest-day allowance; Flie may display them but must not compute the allowance.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e23"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e23"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8

- inputSha256: `626379fa29c1db2b360565b346c00d2e5b39b88856842bf2bef7285f505e276b`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-5d704fe8263ff675637d7fb4 (context), pc124-cao-2022-02-10-rest-days/p-2375316693f78a34e5bc6ca8 (cited), pc124-cao-2022-02-10-rest-days/p-2d17c0202df2d31c22141bae (cited), pc124-cao-2022-02-10-rest-days/p-fb1097c0c76ef58b59118a57 (cited), pc124-cao-2022-02-10-rest-days/p-8b26ccb2af59379de39b8cf6 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited), collective-agreements-act-1968/p-e64f2b303cd1218bcf6c32ec (context), collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (cited), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (context), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8","kind":"deadline","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 art. 4): compensatory rest within 7 months or 6 weeks; untaken days on the C4 at termination","actor":{"text":"PC 124 employer whose workers worked on an art. 2 rest day under an art. 3 exception.","evidenceIds":["e1"]},"action":{"text":"Grants compensatory rest days.","evidenceIds":["e1","e2"]},"conditions":[{"text":"When the employment contract ends, the employer states the number of compensatory rest days not granted on the unemployment certificate C4.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Within 7 months after the day worked for the intense-activity exception (art. 3, second paragraph, 1°).","evidenceIds":["e3","e4"]},{"text":"Within 6 weeks after the day worked for the customer-service and Sunday-work exceptions (2° and 3°).","evidenceIds":["e5","e6"]},{"text":"For a rest day worked up to 31 December 2026 these periods can end in 2027 (for work on 31 December 2026: 31 July 2027 or 11 February 2027). The end of the agreement on 31 December 2026 concerns the rest days it covers and does not cancel compensatory rest already earned: the agreement has no such clause, and under art. 23 of the Act of 5 December 1968 an individual contract that a collective agreement tacitly changed stays unaltered when that agreement ends, unless the agreement says otherwise. Art. 8 of the agreement of 2 July 2026 covers only the rest days of its own arts. 3 and 6 (2027 and 2028).","evidenceIds":["e3","e4","e5","e6","e9","e10","e11"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer fixes rest days; compensatory rest for rest days worked up to 31 December 2026 remains to be granted within the periods of art. 4 (see timing).","Whether untaken compensatory days must also be paid at termination is not stated in the passage.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2375316693f78a34e5bc6ca8","quote":"artikel 2 bedoelde rustdagen worden tewerkgesteld, les jours de repos visés à l'article 2 ont droit au"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2375316693f78a34e5bc6ca8","quote":"hebben recht op inhaalrust. Deze inhaalrustdagen repos compensatoire. Ces jours de repos"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2375316693f78a34e5bc6ca8","quote":"1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2d17c0202df2d31c22141bae","quote":"artikel 3, tweede lid, 1°; de l'article 3, alinéa 2, 1° ;"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2d17c0202df2d31c22141bae","quote":"2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au cours"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-fb1097c0c76ef58b59118a57","quote":"artikel 3, tweede lid, 2° en 3°. de l'article 3, alinéa 2, 2° et 3°."},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-fb1097c0c76ef58b59118a57","quote":"Bij beëindiging van de arbeidsovereenkomst, moet Lorsque le contrat de travail prend fin, l'employeur"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-fb1097c0c76ef58b59118a57","quote":"inhaalrustdagen vermelden op het bewijs van complet C4 le nombre de jours de repos"},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-03e4b22bcc9d54648c854b1d","quote":"blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"rustdagen bepaald bij de artikelen 3 en 6 worden"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026. This end concerns the rest days covered. Compensatory rest already earned is still to be granted in 2027 within the periods of art. 4."},"verifiedOn":"2026-12-24"}}
```

## lk-f32cc4e9-5fef-489f-9931-1da7e29b12db

- inputSha256: `0d70d3b6ff3208b561175fc729c3fbc24fafa04dd99bd7fd83ba909ad38566d0`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0b9219f38e369a079b7d443f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0ee397963296cfa96de9154a (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ad80bbaaa8d9f9541bf86455 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f32cc4e9-5fef-489f-9931-1da7e29b12db","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 15; expired): wage increases from the set dates, index adjustments from the next pay period, increases added to higher actual wages, no duty to match a previous employer's wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven data."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ad80bbaaa8d9f9541bf86455","quote":"Gegeven te Trapani, 20 september 2012."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ad80bbaaa8d9f9541bf86455","quote":"Collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."}],"actor":{"text":"PC 124 employer paying blue-collar workers under the 2009-2010 agreement.","evidenceIds":["e3"]},"action":{"text":"Applies wage increases from the dates in art. 4; where it pays wages above the minimums, adds the agreed increases, including quarterly health-index adjustments, to all wages actually paid when the change takes effect.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Paying the art. 4 minimum wages fulfils the employer's obligations; granting higher wages is for the employer alone, subject to the add-on rule.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"A new employer need not pay the higher wage a worker earned with a previous employer and may hire at the art. 4 amounts.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Where pay periods do not start on the first day of the month, index-linked adjustments take effect from the first pay period after the change.","evidenceIds":["e2"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e8","e9"]},{"text":"Binding decree and its time limits: the royal decree of 20 September 2012 making the agreement of 13 October 2011 (working conditions 2009-2010) generally binding appears in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, and under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires; the agreement is fixed-term and ended on 31 December 2010 (art. 35).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-0b9219f38e369a079b7d443f (art. 15, paragraphs 1-6); the payment-timing and equal-pay paragraphs of the same passage have separate propositions.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-350a901b. The 2009 minimum wages of art. 4 (for example category I EUR 12.197/h from 1 January 2009, p-84c5a5a3a45687a4ec160e66) and the index mechanism of art. 14 are context, not proposed.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: on the reading of arts. 32 and 33 of the Act of 5 December 1968, the binding decree published on 16 October 2012 could not take effect before 16 October 2011, after the agreement's term (1 January 2009 to 31 December 2010) had ended, so general binding force for 2009-2010 is doubtful; limitation 1's 'made generally binding' must be read with that limit. Whether and on what basis the agreement bound employers in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e9"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6

- inputSha256: `13b3292864fa9ece850544f9bd5c3b46bcd56bc3d2202cc4267e57fba4ccfc0e`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-efab1d46acad19e07d9efa8c (context), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (cited), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (cited), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (cited), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (context), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (context), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (cited), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6","kind":"obligation","title":"PC 124 collective rest days 2026: regime A (Flanders and German-speaking municipalities) and regime B (Wallonia) dates, Brussels decided at company level","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"eveneens van toepassing op de uitzendkrachten"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"het 1e lid, en op het uitzendkantoor dat hen ter"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"mer: 172954/CO/124) te wijzigen wat betreft de"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"rustdagen voor 2026."},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Dinsdag 7 april2026;"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 8 april2026;"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Maandag 28 december 2026;"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Dinsdag 29 december 2026;"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 30 december 2026;"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Donderdag 31 december 2026."},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 29 april2026;"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Donderdag 30 april2026;"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Maandag 28 december 2026;"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Woensdag 30 december 2026;"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"vestigingseenheden, gelegen in het Vlaamse"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"Gewest en in de gemeenten die behoren tot de"},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"Het regime B is van toepassing op de arbeiders,"},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"vestigingseenheden, gelegen in het Waalse"},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"Gewest (met uitzondering van de gemeenten die"},{"id":"e20","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"gelegen in het Brussels Gewest, van de"},{"id":"e21","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"toepasselijke regime (A of B) bepaald op"},{"id":"e22","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"\"§ 5. Voor de toekenning van de vergoeding van"},{"id":"e23","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werkgever, en voor de uitzendkrachten.\""},{"id":"e24","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e25","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e26","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e27","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."}],"actor":{"text":"PC 124 employers and their workers, including agency workers placed with a PC 124 undertaking and the temporary-work agency.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the 2026 rest days (working-time reduction) of the regime that applies to the worker's establishment unit.","evidenceIds":["e3","e4","e15","e17"]},"conditions":[{"text":"Regime A applies to workers in establishment units in the Flemish Region and in municipalities of the German-speaking Community, unless the company opted for the other regime under art. 2/1.","evidenceIds":["e15","e16"]},{"text":"Regime B applies to workers in establishment units in the Walloon Region (excluding German-speaking municipalities), unless the company opted otherwise under art. 2/1.","evidenceIds":["e17","e18","e19"]},{"text":"For establishment units in the Brussels-Capital Region, the regime (A or B) is determined at company level under art. 2/2.","evidenceIds":["e20","e21"]},{"text":"The Constructiv management committee sets the modalities for the rest-day compensation in special cases such as change of employer and for agency workers (new art. 5 § 5).","evidenceIds":["e22","e23"]}],"timing":[{"text":"Regime A: Tuesday 7 April, Wednesday 8 April, Monday 28, Tuesday 29, Wednesday 30 and Thursday 31 December 2026.","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"Regime B: Wednesday 29 April, Thursday 30 April, Monday 28, Tuesday 29, Wednesday 30 and Thursday 31 December 2026.","evidenceIds":["e11","e12","e13","e8","e14","e10"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e24","e25","e26"]}],"quantities":[{"text":"Six CAO rest days in 2026 under each regime; four December days are common to both. These six come on top of the rest days fixed by royal decree (see limitations).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-dad0d0d609ca2e400bb7eab3, p-055670c3c6fffe4e4de0a93b, p-727c9d178eacf98d951a0113, p-88fe8ae9543b0cd815d1dcf4).","The bullet glyphs are OCR noise (\"El\", \"•\", \"CD\", \"Il\"); dates were read in both Dutch and French columns and match. 31 December 2026 appears in both regimes.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","These six CAO rest days are additional to the rest days fixed under art. 2 of royal decree no. 213 of 26 September 1983 (art. 2 of the CAO of 10 February 2022: \"Onverminderd het aantal rustdagen vastgesteld in toepassing van artikel 2 van het koninklijk besluit nr. 213\"). For 2026 the royal decree of 19 December 2025 (archived as pc124-rest-days-royal-decree-2025-12-19) fixes six further rest days for all PC 124 workers regardless of regime: Friday 2 January, Friday 15 May and Monday 21 to Thursday 24 December 2026. A 2026 calendar therefore needs both sets (12 days).","Payment of rest days (via Constructiv or the employer) and the ban on employing workers on rest days with its exceptions (art. 3) are governed by the 2022 CAO, not read here. For Flie, these dates are candidates for a sector calendar of non-working days per establishment region.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e27"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e27"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2025-10-28-rest-days-2026 p-727c9d178eacf98d951a0113 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
afwijking bepaald op ondernemingsvlak au niveau de l'entreprise conformément à
overeenkomstig artikel 2/1 van deze collectieve l'article 2/1 de cette convention collective de
arbeidsovereenkomst. travail.
Het regime B is van toepassing op de arbeiders, Le régime B s'applique aux ouvriers visés à
bedoeld in artikel1, die tewerkgesteld zijn in de l'article 'l " qui sont occupés dans les unités
vestigingseenheden, gelegen in het Waalse d'établissement situées dans la Région
Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à
behoren tot de Duitstalige Gemeenschap), van l'exception des communes relevant de la
de ondernemingen bedoeld in artikel 1, Communauté germanophone), sauf dérogation
behoudens afwijking bepaald op ondernemings- déterminée au niveau de l'entreprise
vlak overeenkomstig artikel 2/1 van deze conformément à l'article 2/1 de cette
collectieve arbeidsovereenkomst. convention collective de travail.
Voor de arbeiders, bedoeld in artikel 1, die Pour les ouvriers visés à l'article 1er qui sont
tewerkgesteld zijn in de vestigingseenheden, occupés dans les unités d'établissement
gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des
ondernemingen bedoeld in artikel 1, wordt het entreprises visées à l'article 1er, le régime
toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de
ondernemingsvlak overeenkomstig artikel 2/2 l'entreprise conformément à l'article 2/2 de
van deze collectieve overeenkomst." cette convention collective de travail."
CAO wllzlging rustdagen 2026 - 28.10.2025 - CCT modification jours de repos 2026 - 2
```

### pc124-cao-2025-10-28-rest-days-2026 p-07eb2cd67a2076f555a9aba0 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Artil<el 4. In de voormelde collectieve Article 4. Dans la convention collective de
arbeidsovereenkomst van 10 februari 2022 travail précitée du 10 février 2022, est inséré un
wordt een artiket 2/1 ingevoegd dat als volgt article 2/1 libellé comme suit:
luidt:
"Artikel 2/1. Wanneer voor de rustdagen voor "Article 2/1. Lorsque pour les jours de repos
2026 regime A of B van toepassing is volgens pour 2026, le régime A ou B est applicable selon
```

### pc124-cao-2025-10-28-rest-days-2026 p-614668f932fd2b12c3858033 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

```text
artikel 2 van deze collectieve arbeids- l'article 2 de cette convention collective de
overeenkomst, kan op ondernemingsvlak travail, il est possible, au niveau de l'entreprise,
gekozen worden voor de toepassing van het d'opter pour l'application de l'autre régime
andere regime mits toepassing van de volgende moyennant le respect des modalités suivantes:
modaliteiten:
• Indien er een syndicale afvaardiging • S'il Y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2025; 2025 ;
• Is er geen syndicale afvaardiging, dan moet • S'il n'y a pas de délégation syndicale,
de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre
wenst toe te passen, daartoe een beslissing régime, doit prendre une décision avant le 1er
nemen voor 1 december 2025 en een bericht décembre 2025 et afficher un avis reprenant
met deze beslissing aanplakken in de cette décision dans les locaux de
lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2025.
december 2025;
Il De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing om het andere l'accord ou de la décision d'appliquer l'autre
regime toe te passen, volgens de régime, selon les modalités fixées par le
```

### pc124-cao-2025-10-28-rest-days-2026 p-59b4db834bf4e76cc18fd38e (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
modaliteiten bepaald door het Comité de gestion visé à l'article 21 des
Beheerscomité bedoeld in artikel 21 van de statuts de Constructiv ;
statuten van Constructiv;
Il Bij gebrek aan akkoord of beslissing om het • A défaut d'accord ou de décision d'appliquer
andere regime toe te passen tegen de l'autre régime dans les délais précités, le
voormelde data, is het regime zoals bepaald régime tel que déterminé à l'article 2 de
in artikel 2 van deze collectieve arbeids- cette convention collective de travail est
overeenkomst van toepassing." d'application."
Artil<el 5. In de voormelde collectieve Article 5. Dans la convention collective de
arbeidsovereenkomst van 10 februari 2022 travail précitée du 10 février 2022, est inséré un
wordt een artikel 2/2 ingevoegd dat als volgt article 2/2 libellé comme suit:
luidt:
"Artikel 2/2. Wanneer voor de rustdagen voor "Article 2/2. Lorsque le régime applicable pour
2026 het toepasselijke regime op les jours de repos de 2026 doit être déterminé au
ondernemingsvlak moet bepaald worden, niveau de l'entreprise, cela se fait selon les
gebeurt dit mits toepassing van de volgende modalités suivantes:
modaliteiten:
CAO wijziging rustdagen 2026 - 28.10.2025 - CCT modification jours de repos 2026 - 3
III Indien er een syndicale afvaardiging III S'il Y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
```

### pc124-cao-2025-10-28-rest-days-2026 p-88fe8ae9543b0cd815d1dcf4 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2025; 2025 ;
III Is er geen syndicale afvaardiging of bij gebrek III S'il n'y a pas de délégation syndicale ou à
aan akkoord met de syndicale afvaardiging, défaut d'accord avec la délégation
beslist de werkgever voor 15 december 2025 syndicale, l'employeur décide avant le 15
en een bericht met deze beslissing wordt in décembre 2025 et un avis reprenant cette
de lokalen van de onderneming aangeplakt décision est affiché dans les locaux de
voor de voormelde datum; l'entreprise avant la date susmentionnée:
ID De werkgever stelt Constructiv in kennis van ID L'employeur informe Constructiv de
het akkoord of de beslissing, volgens de l'accord ou de la décision selon les
modaliteiten bepaald door het modalités fixées par le Comité de gestion
Beheerscomité bedoeld in artikel 21 van de visé à l'article 21 des statuts de
statuten van Constructiv." Constructiv."
Artil<el 6. In artikel 5 van de voormelde Article 6. A l'article 5 de la convention collective
collectieve arbeidsovereenkomst van 10 de travail précitée du 10 février 2022, est ajouté
februari 2022, wordt een § 5 toegevoegd die als un § 5 libellé comme suit:
volgt luidt:
"§ 5. Voor de toekenning van de vergoeding van "§ 5. Pour l'octroi de l'indemnité des jours de
de rustdagen in 2026 die verschillend zijn in het repos en 2026 qui diffèrent selon le régime A et
```

### pc124-cao-2025-10-28-rest-days-2026 p-0219c10de99ece440716d7c0 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des
bedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités
Constructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels
qu'en cas de changement d'employeur, ainsi
de bijzondere gevallen, zoals bij wijziging van
que pour les intérimaires."
werkgever, en voor de uitzendkrachten."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
Artil<el7 Deze collectieve arbeidsovereenkomst Article 7. Cette convention collective de travail
is gesloten voor een bepaalde duur. Ze treedt in est conclue pour une durée déterminée. Elle
werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31
te zijn op 31 december 2026. décembre 2026.
CAO wijziging rustdagen 2026 - 28.1 0.2025 - CCT modification jours de repos 2026 - 4
```

### pc124-cao-2026-07-02-rest-days p-be7941f28631eaec1b8d4ceb (context by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 12. De opzeggingstermijn betekend door Article 12. Le préavis notifié par l'employeur est
de werkgever wordt geschorst tijdens de suspendu pendant les jours de repos octroyés
rustdagen die krachtens deze collectieve en vertu de cette convention collective de travail
arbeidsovereenkomst en het voormeld et de l'arrêté royal n° 213 précité :
koninklijk besluit nr. 213 worden toegekend:
In de periode van 24 december 2027 tot en Dans la période allant du 24 décembre 2027
met 7 januari 2028; jusqu'au 7 janvier 2028 ;
In de periode van 27 december 2028 tot en Dans la période allant du 27 décembre 2028
met 29 december 2028. jusqu'au 29 décembre 2028.
Hoofdstuk 4 — Strijd tegen de sociale Chapitre 4 — Lutte contre la fraude sociale
fraude
```

### pc124-cao-2026-07-02-rest-days p-5d019273b4502c41c5e01d68 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce
hoofdstuk: chapitre fixe :
1° Specifieke regels voor de berekening van de 1° Des règles spécifiques de calcul de
dagelijkse forfaitaire vergoeding voor de l'indemnité forfaitaire quotidienne pour les
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 6
arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de
gedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage
werkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant
wegens economische oorzaken; des causes économiques pendant au moins
75 jours ;
2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant
forfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les
arbeiders tijdens de referteperiode ouvriers, pendant la période de référence,
gedurende tenminste 50 dagen tijdelijk ont été mis en chômage temporaire pour
werkloos werden gesteld bij gebrek aan werk manque de travail résultant des causes
wegens economische oorzaken. économiques pendant au moins 50 jours.
Afdeling 1 — Definities Section 1 - Définitions
```

### pc124-cao-2026-07-02-rest-days p-4d0dd4d632b9d618a503e4f4 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 14. Voor de toepassing van dit hoofdstuk Article 14. Pour l'application de ce chapitre, on
wordt verstaan onder: entend par:
1° Referteperiode: voor de pro rata berekening 1° Période de référence: pour le calcul au
van de vergoeding is de referteperiode, de prorata de l'indemnité, la période de
periode van 4 kwartalen die voorafgaat aan référence est la période de 4 trimestres qui
het kwartaal waarin de hoofdperiode van de précède le trimestre au cours duquel la
rustdagen een aanvang neemt. Voor de période principale des jours de repos
terugvordering bij de werkgever is de débute. Pour la récupération auprès de
referteperiode het kalenderjaar waarvoor de l'employeur, la période de référence est
rustdagen zijn toegekend; l'année calendrier pour laquelle les jours de
repos sont octroyés ;
2° Gepresteerde dagen: alle dagen die 2° Jours prestés : l'ensemble des jours
aangegeven zijn via de DmfA-aangifte déclarés via la déclaration DmfA diminué
verminderd met de rustdagen (code 12), de des jours de repos (code 12), des jours de
vakantiedagen (codes 2 en 3) en de dagen vacances (codes 2 et 3) et des jours de
economische werkloosheid (code 71); chômage économique (code 71);
3° Dagen economische werkloosheid: de 3° Jours de chômage économique: les jours
dagen die zijn aangegeven via de DmfA- qui sont déclarés via la déclaration DmfA
aangifte onder code 71; sous le code 71 ;
4° Baremiek dagbedrag: het dagbedrag dat 4° Montant journalier barémique : le montant
```

### pc124-cao-2026-07-02-rest-days p-28ca13532709006a4eee1ff3 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
volgens de barema's van Constructiv wordt journalier octroyé conformément aux
toegekend aan de arbeider die minder dan barèmes de Constructiv à l'ouvrier qui a
75 dagen economische werkloosheid kende connu moins de 75 jours de chômage
in de referteperiode; économique au cours de la période de
référence ;
5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant
rustdagen berekend volgens de formule journalier pour les jours de repos calculé
bepaald bij artikel l+l). selon la formule prévue par l'article 1+.
IG
Afdeling 2 — Berekeningsformule van de Section 2 — Formule de calcul de l'indemnité
vergoeding voor de rustdagen pour les jours de repos
```

### pc124-cao-2026-07-02-rest-days p-3bd71be70e2db8797a71390b (context by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
een forfaitair bedrag bij de werkgevers montant forfaitaire auprès des employeurs
```

### pc124-cao-2026-07-02-rest-days p-cbe1b8ae40c4ec86349a2d3b (cited by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
Artikel 16. Indien de arbeider tijdens de Article 16. Si l'ouvrier a été mis en chômage
referteperiode ten minste 50 dagen économique pendant au moins 50 jours au
economische werkloosheid heeft gekend, cours de la période de référence, Constructiv
vordert Constructiv bij de werkgevers een récupère auprès des employeurs un montant
forfaitair bedrag van €60 terug voor elke rustdag forfaitaire de € 60 pour chaque jour de repos qui
waarvoor de arbeider de vergoeding heeft a donné lieu à l'octroi de l'indemnité visée par
ontvangen bedoeld bij de artikelen 9 en 13 van les articles 9 et 13 de cette convention collective
deze collectieve arbeidsovereenkomst. de travail.
```

### pc124-cao-2026-07-02-rest-days p-e8be9542b1ff959dc7b5a215 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
Artikel 17. Indien de arbeider in de Article 17. Si au cours de la période de
referteperiode bij slechts één werkgever was référence, l'ouvrier a été occupé chez un seul
tewerkgesteld, wordt bij deze werkgever het employeur, le montant forfaitaire de € 60 est
forfaitaire bedrag van € 60 teruggevorderd voor récupéré auprès de cet employeur pour chaque
elke vergoede rustdag. jour de repos qui a donné lieu à l'octroi d'une
indemnité.
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-5710f24c-c262-4165-be7d-16643ad09367, lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-61cb3c93-7f69-46b9-811f-b511e31d9d87, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 18. Indien de arbeider in de Article 18. Si au cours de la période de
referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs
tewerkgesteld, wordt er enkel overgegaan tot employeurs, la récupération se fait uniquement
terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu
overmatig gebruik van economische une utilisation excessive du chômage
werkloosheid geweest is voor de betrokken économique pour l'ouvrier concerné dans la
arbeider in de referteperiode. période de référence.
Er is een overmatig gebruik van economische Il y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent
resultaat van de volgende formule groter of gelijk lorsque le résultat de la formule suivante est
is aan 0,2185: égal ou supérieur à 0,2185 :
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 8
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :
berekend:
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal vergoede dagen € 60 x---------------------- —------------------------------ Nombre de jours indemnisés € 60 x —------- ---------------------- ------------- ----- —
Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-5710f24c-c262-4165-be7d-16643ad09367, lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-61cb3c93-7f69-46b9-811f-b511e31d9d87, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-cao-2026-07-02-rest-days p-ef14e3b6199bdd0c02ca804d (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région
Gewest en in de gemeenten die behoren tot de Flamande et dans les communes relevant de la
Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises
visées à l'article 1er, sauf dérogation déterminée
ondernemingen bedoeld in artikel 1, behoudens
au niveau de l'entreprise conformément à
afwijking bepaald op ondernemingsvlak
l'article 4 de cette convention collective de
overeenkomstig artikel 4 van deze collectieve
travail.
arbeidsovereenkomst.
Het regime B is van toepassing op de arbeiders, Le régime B s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
vestigingseenheden, gelegen in het Waalse d'établissement situées dans la Région
Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à
behoren tot de Duitstalige Gemeenschap), van l'exception des communes relevant de la
Communauté germanophone), sauf dérogation
de ondernemingen bedoeld in artikel 1,
déterminée au niveau de l'entreprise
behoudens afwijking bepaald op ondernemings­
```

### pc124-cao-2026-07-02-rest-days p-e72824f537129fe39b9fc29e (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
conformément à l'article 4 de cette convention
vlak overeenkomstig artikel 4 van deze
collective de travail.
collectieve arbeidsovereenkomst.
Voor de arbeiders, bedoeld in artikel 1, die Pour les ouvriers visés à l'article 1er qui sont
tewerkgesteld zijn in de vestigingseenheden, occupés dans les unités d'établissement
gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des
ondernemingen bedoeld in artikel 1, wordt het entreprises visées à l'article 1er, le régime
toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de
l'entreprise conformément à l'article 5 de cette
ondernemingsvlak overeenkomstig artikel 5 van
convention collective de travail.
deze collectieve arbeidsovereenkomst.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 2
```

### pc124-cao-2026-07-02-rest-days p-78edadedb095c624f30e634f (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 4. Wanneer voor de rustdagen voor 2027 Article 4. Lorsque pour les jours de repos pour
regime A of B van toepassing is volgens artikel 3 2027, le régime A ou B est applicable selon
van deze collectieve arbeidsovereenkomst, kan l'article 3 de cette convention collective de
op ondernemingsvlak gekozen worden voor de travail, il est possible, au niveau de l'entreprise,
toepassing van het andere regime mits d'opter pour l'application de l'autre régime
toepassing van de volgende modaliteiten: moyennant le respect des modalités suivantes :
• Indien er een syndicale afvaardiging • S'il y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2026; 2026;
• Is er geen syndicale afvaardiging, dan moet • S'il n'y a pas de délégation syndicale,
de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre
wenst toe te passen, daartoe een beslissing régime, doit prendre une décision avant le 1er
nemen voor 1 december 2026 en een bericht décembre 2026 et afficher un avis reprenant
met deze beslissing aanplakken in de cette décision dans les locaux de
lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2026.
december 2026;
• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing om het andere l'accord ou de la décision d'appliquer l'autre
```

### pc124-cao-2026-07-02-rest-days p-25252bcb01422057352db9cf (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd)

```text
regime toe te passen, volgens de régime, selon les modalités fixées par le
modaliteiten bepaald door het Comité de gestion visé à l'article 21 des
Beheerscomité bedoeld in artikel 21 van de statuts de Constructiv ;
statuten van Constructiv;
• Bij gebrek aan akkoord of beslissing om het • A défaut d'accord ou de décision d'appliquer
andere regime toe te passen tegen de l'autre régime dans les délais précités, le
voormelde data, is het regime zoals bepaald régime tel que déterminé à l'article 3 de
in artikel 3 van deze collectieve arbeids­ cette convention collective de travail est
overeenkomst van toepassing. d'application.
```

### pc124-cao-2026-07-02-rest-days p-b3b396287e57d17a4bd18b3c (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd)

```text
Artikel 5. Wanneer voor de rustdagen voor 2027 Article 5. Lorsque le régime applicable pour les
het toepasselijke regime op ondernemingsvlak jours de repos de 2027 doit être déterminé au
moet bepaald worden, gebeurt dit mits niveau de l'entreprise, cela se fait selon les
toepassing van de volgende modaliteiten: modalités suivantes :
• Indien er een syndicale afvaardiging • S'il y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2026; 2026;
• Is ergeen syndicale afvaardiging of bij gebrek • S'il n'y a pas de délégation syndicale ou à
aan akkoord met de syndicale afvaardiging, défaut d'accord avec la délégation
beslist de werkgever voor15 december 2026 syndicale, l'employeur décide avant le 15
en een bericht met deze beslissing wordt in décembre 2026 et un avis reprenant cette
de lokalen van de onderneming aangeplakt décision est affiché dans les locaux de
voor de voormelde datum; l'entreprise avant la date susmentionnée ;
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 3
• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing, volgens de l'accord ou de la décision selon les
modaliteiten bepaald door het modalités fixées par le Comité de gestion
Beheerscomité bedoeld in artikel 21 van de visé à l'article 21 des statuts de Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-34b77234063af1953e621857 (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d)

```text
statuten van Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-484d43d3114f13e8a1ad6189 (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-5710f24c-c262-4165-be7d-16643ad09367, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d)

```text
Artikel 6. Voor 2028 moeten de rustdagen Article 6. Pour 2028, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
Dinsdag 31 oktober 2028; Le mardi 31 octobre 2028 ;
Donderdag 2 november 2028; Le jeudi 2 novembre 2028 ;
Vrijdag 3 november 2028; Le vendredi 3 novembre 2028 ;
Woensdag 27 december 2028; Le mercredi 27 décembre 2028 ;
Donderdag 28 december 2028; Le jeudi 28 décembre 2028 ;
Vrijdag 29 december 2028. Le vendredi 29 décembre 2028.
```

### pc124-cao-2026-07-02-rest-days p-3083ccfa31ebbd64494e812b (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
N°: 200903/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 2juli 2026 2 juillet 2026
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1-Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2026-07-02-rest-days p-153ebf54326a9a1a58166e7b (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder: entend par:
Arbeiders: de arbeiders en arbeidsters; Ouvriers : les ouvriers et les ouvrières ;
Constructiv: het fonds voor Constructiv: le fonds de sécurité
bestaanszekerheid opgericht voor de sector d'existence institué pour le secteur de la
van het bouwbedrijf (PC 124). construction (CP 124).
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2026-07-02-rest-days p-050ea9750804db43f089030d (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la
betreffende de arbeidsduur in de durée du travail dans les entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren, hebben de bij Construction, les ouvriers visés à l'article 1er ont
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7fcfddc7158fbbb91009d65b (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 16. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie artikelen 5 tot 13);
b) de leeftijd van de jonge arbeiders (zie artikel 18).
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-f854690b11cdc318644b4258 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Art. 17. Onverminderd de bepalingen van artikel 30, moet, wanneer de werkgever de arbeider opdraagt zich van de werk- of bouwplaats naar een andere dergelijke plaats te begeven, eerstgenoemde de reiskosten voor zijn rekening nemen.
De bijkomende tijd voor deze verplaatsingen vereist, wordt vergoed ais werkelijke arbeidstijd.
Het voorgaande lid is echter niet van toepassing op de eerste verplaatsing van de exploitatiezetel naar de bouwplaats (of de laatste verplaatsing van de bouwplaats naar de exploitatiezetel) indien deze verplaatsing voorafgegaan (gevolgd) wordt door het laden (of lossen) van een bestelwagen op de exploitatiezetel van materiaal en/of rnaterieel nodig vbor de uitvoering van het werk, indien deze tijd niet langer duurt dan 5 minuten.
HOOFDSTUK VIII. - Beloning van jonge arbeiders
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-58548d8a3c1da3597d744b29 (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Art. 18. Het loon van de arbeiders onderworpen aan de deeltijdse leerplicht wordt vastgesteld bij een afzonderlijke collectieve arbeidsovereenkomst.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-dbdc65da98e08760d0f47616 (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Art. 37. 1° Gedurende een periode die verstrijkt op 31 december 2010, ontzeggen de ondertekenende partijen zich iedere actie buiten het paritair comité teneinde de overeengekomen bepalingen te wijzigen. Zij gaan de verbintenis aan alles in het werk te stellen om te zorgen voor de veralgemening en de strikte naleving ervan.
Tenslotte gaan de partijen de verbintenis aan geen bijzondere regelingen te treffen buiten het paritair comité die een streek of één der beroepen aanbelangen uit de bouwnijverheid welke afhangen van het Paritair Comité voor het bouwbedrijf.
2° Tijdens de duur van de periode waarvan sprake in 1°, zijn de partijen nochtans gemachtigd in het paritair comité een kwestie voor te leggen waarvan het onderzoek wenselijk wordt geoordeeld, zelfs indien het een wijziging betreft aan één der clausules van de van kracht zijnde collectieve arbeidsovereenkomst of een nieuwe bepaling.
Na uitspraak van het paritair comité zullen de partijen zich neerleggen bij de beslissing en de aangegane verbintenis niet trachten te wijzigen door middel van stappen en acties gevoerd buiten het paritair comité.
3° Ten vroegste zes maanden vóór de datum waarop de onder 1° bedoelde periode verstrijkt moeten de partijen hun voorstellen tot gedeeltelijke of totale herziening indienen door een omstandige mededeling, gericht aan de voorzitter van het paritair comité.
4° De partijen zijn het eens over het principe dat de voorstellen waarvan sprake in 30 moeten ingediend en onderzocht worden op geordende wijze.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 1 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 februari 2009)
Afstand in km Dagelijkse
verplaatsing Mobiliteits-
vergoeding Afstand in km Dagelijkse
verplaatsing Mobiliteits-
vergoeding
Treinkaart per week Dagbedrag Treinkaart per week Dagbedrag
Distance en km Déplacement
quotidien Indemnité
de mobilité Distance en km Déplacement
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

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
Inhoudstafel van 16 oktober 2012
Numac : 2012012039
2012012039
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010 (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-cao-2011-10-13-conditions p-705c981d18f753746ea9484c (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Artikel 16. De lonen worden bepaald naar gelang Article 16. Les salaires sont fixés suivant:
van:
a) de beroepsbekwaamheid van de arbeiders (zie ar- a) la qualification professionnelle des ouvriers (voir
tikelen 5 tot 13); les articles 5 à 13);
b) de leeftijd van de jonge arbeiders (zie artikel 18). b) l'âge des jeunes ouvriers (voir article 18).
```

### pc124-cao-2011-10-13-conditions p-77e5f9924055f31629285aa5 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Artikel 17. Onverminderd de bepalingen van artikel Article 17. Sans préjudice des dispositions de l'arti-
30, moet, wanneer de werkgever de arbeider op- cle 30, lorsque l'employeur exige de l'ouvrier qu'il se
draagt zich van de werk- of bouwplaats naar een an- rende de l'atelier ou du chantier à un autre lieu de
dere dergelijke plaats te begeven, eerstgenoemde de travail, le premier nommé supporte les frais de dépla-
reiskosten voor zijn rekening nemen. cement.
De bijkomende tijd voor deze verplaatsingen vereist, Le supplément de temps requis pour ces déplace-
wordt vergoed ais werkelijke arbeidstijd. ments est rémunéré comme temps de travail effectif.
Het voorgaande lid is echter niet van toepassing op L'alinéa précédent n'est toutefois pas d'application
de eerste verplaatsing van de exploitatiezetel naar de pour le premier déplacement du siège d'exploitation
bouwplaats (of de laatste verplaatsing van de bouw- vers le chantier (ou le dernier déplacement du chan-
plaats naar de exploitatiezetel) indien deze verplaat- tier vers le siège d'exploitation) si ce déplacement est
sing voorafgegaan (gevolgd) wordt door het laden (of précédé (suivi) du chargement (déchargement), dans
lossen) van een bestelwagen op de exploitatiezetel une camionnette au siège d'exploitation, du matériel
van materiaal en/of materieel nodig voor de uitvoe- et/ou matériaux nécessaires à l'exécution du travail,
ring van het werk, indien deze tijd niet langer duurt pour autant que cette opération ne dure pas plus de
dan 5 minuten. 5 minutes.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 12
Hoofdstuk 8— Beloning van jonge arbeiders Chapitre 8— Rémunération des jeunes
ouvriers
```

### pc124-cao-2011-10-13-conditions p-4ed7de896f59f7ed5b6f92ac (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Artikel 18. Flet loon van de arbeiders onderworpen Article 18. Le salaire des ouvriers soumis à
aan de deeltijdse leerplicht wordt vastgesteld bij een l'obligation scolaire partielle est fixé par une
afzonderlijke collectieve arbeidsovereenkomst. convention collective de travail distincte.
```

### pc124-cao-2026-07-02-rest-days p-dbaf41ad8bc31479443fefae (cited by lk-5710f24c-c262-4165-be7d-16643ad09367, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Artikel 7. Het is verboden de bij artikel 1 Article 7. Il est interdit d'occuper des ouvriers
bedoelde arbeiders gedurende de rustdagen visés à l'article 1er pendant les jours de repos
bepaald bij de artikelen 3 en 6 tewerk te stellen. prévus par les articles 3 et 6.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden peuvent être occupés pendant ces jours de
tewerkgesteld: repos :
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils
tewerkgesteld zijn, gewoonlijk een periode sont occupés connaissent habituellement
van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de
van de toekenning van de rustdagen; l'octroi des jours de repos ;
2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la
bij handelaars in bouwmaterialen, met clientèle des négociants en matériaux de
uitzondering van het vervoer; construction, à l'exclusion du transport ;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet dimanche en vertu de l'article 12 de la loi du
van 16 maart 1971. 16 mars 1971 sur le travail.
```

### pc124-cao-2026-07-02-rest-days p-a94bf975356e4547e441caec (cited by lk-5710f24c-c262-4165-be7d-16643ad09367, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Artikel 8. De arbeiders die gedurende de Article 8. Les ouvriers occupés au travail
rustdagen bepaald bij de artikelen 3 en 6 worden pendant les jours de repos prévus aux articles 3
tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours
inhaalrustdagen moeten worden toegekend: de repos compensatoire doivent être octroyés :
1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours
waarop arbeid werd verricht, in het geval de duquel il a été travaillé, dans le cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en
artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;
7 1
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 4
2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au
arbeid werd verricht, in het geval de cours duquel il a été travaillé, dans les cas
tewerkstelling is gebeurd in toepassing van où l'occupation au travail s'est faite en
```

### pc124-cao-2026-07-02-rest-days p-4b8091147951353753ffdd62 (cited by lk-5710f24c-c262-4165-be7d-16643ad09367, lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,
moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de
inhaalrustdagen vermelden op het bewijs van chômage complet C4 le nombre de jours de
volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2026-07-02-rest-days p-4ac674d93e127c7d50961746 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-61cb3c93-7f69-46b9-811f-b511e31d9d87, lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
Artikel 9. § 1. De rustdagen bepaald bij de Article 9. § 1. Les jours de repos visés aux
artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat
arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité
dagelijkse forfaitaire vergoeding die gelijk is aan forfaitaire quotidienne égale à l'allocation de
de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation
aanvullende werkloosheidsuitkering die door complémentaire de chômage octroyée par
Constructiv wordt toegekend. Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-e2a944e169d37944f68e92c7 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-61cb3c93-7f69-46b9-811f-b511e31d9d87)

```text
§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv
Constructiv en wordt betaald door de et est payée par les organisations signataires de
organisaties die deze collectieve arbeids­ cette convention collective de travail et par
overeenkomst ondertekenen en door de l'Office patronal visé à l'article 12 des statuts de
Patronale Dienst bedoeld bij artikel 12 van de Constructiv, aux ouvriers qui, à la date du jour de
statuten van Constructiv, aan de arbeiders die repos, sont liés par un contrat de travail à un
op datum van de rustdag door een arbeids­ employeur visé à l'article 1er.
overeenkomst gebonden zijn aan een bij artikel 1
bedoelde werkgever.
```

### pc124-cao-2026-07-02-rest-days p-7bf155de1d511babb4a9e538 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-61cb3c93-7f69-46b9-811f-b511e31d9d87)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une
op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se
zich situeren buiten de duurtijd van zijn situent en dehors de la durée de son contrat de
arbeidsovereenkomst, op voorwaarde dat hij travail, à condition qu'il ait été licencié, sauf
ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à
redenen, door een werkgever bedoeld bij l'article 1er dans les 60 jours précédant le début
artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en
begin van de hoofdperiode en dat hij nogvolledig chômage complet au début de la période
werkloos is bij het begin van de hoofdperiode. principale.
Het recht op een vergoeding in toepassing van Le droit à une indemnité en application de
vorig lid geldt vanaf de eerste rustdag van de l'alinéa précédent vaut à partir du premier jour
hoofdperiode tot en met de laatste rustdag de repos de la période principale jusqu'au
toegekend voor het kalenderjaar waarin de dernier jour de repos, inclus, octroyé pour
arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris
fin.
De hoofdperiode bedoeld in deze paragraaf La période principale visée par ce paragraphe
neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27
2027 en op 27 december 2028 in 2028. décembre 2028 en 2028.
```

### pc124-cao-2026-07-02-rest-days p-540370a5781371c6cb256050 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-61cb3c93-7f69-46b9-811f-b511e31d9d87)

```text
§ 4. Deze vergoeding wordt pro rata temporis § 4. Cette indemnité est octroyée pro rata
toegekend aan de arbeiders die verbonden zijn temporis aux ouvriers qui ont été liés par un
geweest voor een bepaalde tijd van minstens 3 contrat de travail à durée déterminée d'au moins
maanden en in volledige onvrijwillige 3 mois et qui sont en chômage involontaire
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 5
werkloosheid zijn tijdens de periode van de complet au moment de la période des jours de
rustdagen. repos.
```

### pc124-cao-2026-07-02-rest-days p-810de7150d9e4e2934dbbe79 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-61cb3c93-7f69-46b9-811f-b511e31d9d87)

```text
§ 5. Voordetoekenning van de vergoeding van de § 5. Pour l'octroi de l'indemnité des jours de
rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et
regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des
bedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités
Constructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels
qu'en cas de changement d'employeur, ainsi
de bijzondere gevallen, zoals bij wijziging van
que pour les intérimaires.
werkgever, en voor de uitzendkrachten.
Hoofdstuk 3 - Bijzondere bepalingen Chapitre 3 - Dispositions particulières
```

### pc124-cao-2026-07-02-rest-days p-1b77037521bf22e20af40105 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 10. De Patronale Dienst bedoeld bij Article 10. L'Office patronal visé à l'article 12
```

### pc124-cao-2025-10-28-rest-days-2026 p-055670c3c6fffe4e4de0a93b (cited by lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Regime A: Régime A :
• Dinsdag 7 april2026; • Le mardi 7 avril 2026 ;
El Woensdag 8 april2026; El Le mercredi 8 avril 2026 ;
El Maandag 28 december 2026; El Le lundi 28 décembre 2026 ;
El Dinsdag 29 december 2026; El Le mardi 29 décembre 2026;
El Woensdag 30 december 2026; • Le mercredi 30 décembre 2026 ;
El Donderdag 31 december 2026. CD Le jeudi 31 décembre 2026.
Regime B: Régime B:
El Woensdag 29 april2026; Il Le mercredi 29 avril 2026 ;
• Donderdag 30 april2026; CD Le jeudi 30 avril 2026 ;
• Maandag 28 december 2026; Il Le lundi 28 décembre 2026 ;
El Dinsdag 29 december 2026; Il Le mardi 29 décembre 2026 ;
• Woensdag 30 december 2026; CD Le mercredi 30 décembre 2026 ;
El Donderdag 31 december 2026. • Le jeudi 31 décembre 2026.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région
Gewest en in de gemeenten die behoren tot de Flamande et dans les communes relevant de la
Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises
ondernemingen bedoeld in artikel 1, behoudens visées à l'article 1er, sauf dérogation déterminée
```

### pc124-cao-2025-10-28-rest-days-2026 p-efab1d46acad19e07d9efa8c (context by lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Neerlegging-Dépôt: 06/11/2025
Regist.-Enregistr.: 17/11/2025
W: 196413/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CoLLectieve arbeidsovereenkomst Convention collective de travail
van 28 oktober 2025 du 28 octobre 2025
Wijziging van de coLlectieve Modification de Laconvention
arbeidsovereenkomst van collective de travail du 10 février
10 februari 2022 betreffende de 2022 relative à Laréduction de La
arbeidsduurvermindering durée du travaiL üours de repos
(rustdagen 2026) 2026)
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el Deze collectieve arbeidsovereen-
1. Article 1 er. Cette convention collective de travail
kornst is van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren en op de Construction et aux ouvriers qu'ils occupent.
arbeiders die zij tewerkstellen.
Onder arbeiders wordt verstaan de arbeiders en Par ouvriers, on entend les ouvriers et les
```

### pc124-cao-2025-10-28-rest-days-2026 p-dad0d0d609ca2e400bb7eab3 (cited by lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
de arbeidsters. ouvrières.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés par une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Artil<el2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention collective
overeenkomst van 10 februari 2022 betreffende de travail du 10 février 2022 relative à la
de arbeidsduurvermindering (registratienum- réduction de la durée du travail (numéro
mer: 172954/CO/124) te wijzigen wat betreft de d'enregistrement: 172954/CO/124) pour ce qui
rustdagen voor 2026. concerne les jours de repos pour 2026.
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions de modification
Artil<el3. Artikel 2, laatste lid van de voormelde Article 3. L'article 2, dernier alinéa, de la
collectieve arbeidsovereenkomst van 10 convention collective de travail précitée du 10
februari 2022 betreffende de arbeidsduur- février 2022 relative à réduction de la durée de
vermindering, wordtvervangen doordevolgende travail, est remplacé par la disposition suivante:
bepaling:
CAO wijziging rustdagen 2026 - 28.1 0.2025 - CCT modification jours de repos 2026 - 1
"Voor 2026: "Pour2026:
```

### pc124-cao-2023-06-26-training-employment p-7c4916a697ae1524159d220e (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. Werkgevers die nog betalingen verschuldigd § 2. Les employeurs qui sont débiteurs envers
zijn aan Constructiv, met inbegrip van het stelsel Constructiv, en ce compris le régime des timbres
van de getrouwheids- en weerverletzegels, worden fidélité et intempéries, sont exclus de l'application
uitgesloten van de toepassing van deze sectorale de ce système sectoriel. Le Comité de gestion
regeling. Het in artikel 23 van de statuten van prévu à l'article 23 des statuts de Constructiv
Constructiv bedoelde Beheerscomité staat de autorise le paiement de l'intervention sectorielle
betaling van de sectorale tussenkomst toe aan aux employeurs qui, devenus débiteurs envers
werkgevers die, nadat ze bedragen verschuldigd Constructiv, ont régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
Hoofdstuk 6. Gemeenschappelijke Chapitre 6. Dispositions communes
bepalingen
Artikel57. Constructiv is belast met de organisatie Article 57. Constructiv est chargé de
van en de controle op de toepassing van de door l'organisation et du contrôle de l'application des
deze titel georganiseerde opleidingsstelsels. régimes de formation organisés par ce titre.
Artikel58. Het Beheerscomité bedoeld in artikel 23 Article 58. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivantes:
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
```

### pc124-cao-2023-06-26-training-employment p-4896ce0289f032161d25194e (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
tijdscategorieën aan de opleidingen; salariales et de toutes les catégories d'âge aux
formations;
• de VCA-opleidingen; • les formations VCA;
• een actieprogramma voor het volgende jaar. • un programme d'action pour l'année suivante.
Artikel59. Indien de werkgever de kosten heeft Article 59. Si, à l'occasion de l'obtention d'un
betaald voor het behalen van een certificaat van certificat de compétences acquises ou d'une
verworven competenties of VCA-attest, dient de attestation VCA, le coût de ce certificat ou de cette
arbeider deze kosten terug te betalen indien hij attestation a été pris en charge par l'employeur,
tijdens het jaar na het behalen van het certificaat of l'ouvrier est tenu de rembourser ce coût si, dans
attest de onderneming vrijwillig verlaat of ontslagen l'année à compter à partir de l'obtention de ce
wordt wegens dringende redenen. certificat ou de cette attestation, il quitte
volontairement l'entreprise ou est licencié pour
motif grave.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 21
```

### pc124-cao-2023-06-26-training-employment p-ce8d444012dc6704ab7a7acd (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 60. Op het ogenblik dat de arbeider een Article 60. Au moment où l'ouvrier suit une
opleiding volgt, kan een scholingsbeding bij de formation, une clause d'écolage peut être ajoutée
arbeidsovereenkomst worden gevoegd overeen- au contrat de travail conformément à l'article 22bis
komstig artikel 22bis in de wet op de dans la loi du 3 juillet 1978 sur les contrats de
arbeidsovereenkomsten van 3 juli 1978. travail.
Titel IV - Aanvullende stelsels en Titre IV. Régimes et mesures
maatregelen ter bevordering van de complémentaires de promotion de
tewerkstelling l'emploi
Hoofdstuk 1. Ontwikkeling van specifieke Chapitre 1er• Développement de
opleidingsprogramma's programmes spécifiques de formation
Afdeling 1. De opleiding van ongeschoolde Section 1. Formation des travailleurs non quali-
arbeiders fiés
```

### pc124-cao-2023-06-26-training-employment p-1674c477262a19cf2ed8a9d4 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 61. Constructiv stelt specifieke Article 61. Constructiv établit des modules
opleidingsmodules op die afgestemd zijn op de spécifiques de formation adaptés aux ouvriers des
arbeiders van de in artikel 1 bedoelde entreprises visées à l'article 1er qui ne disposent
ondernemingen die geen enkele d'aucune qualification professionnelle.
beroepsbekwaamheid hebben.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv spreekt zich uit over de statuts de Constructiv se prononce sur la nature et
aard en de duur van deze bij lid 1 bedoelde la durée des modules spécifiques visées à
specifieke modules. l'alinéa 1er.
Afdeling 2. De tewerkstellings- of opleidings- Section 2. Les primes à l'emploi ou à la forma-
premies tion
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 60. Op het ogenblik dat de arbeider een opleiding volgt, kan Art. 60. Au moment où l’ouvrier suit une formation, une clause
een scholingsbeding bij de arbeidsovereenkomst worden gevoegd d’écolage peut être ajoutée au contrat de travail conformément à
overeenkomstig artikel 22bis in de wet op de arbeidsovereenkomsten l’article 22bis dans la loi du 3 juillet 1978 sur les contrats de travail.
van 3 juli 1978.
TITEL IV. — Aanvullende stelsels en maatregelen ter bevordering TITRE IV. — Régimes et mesures complémentaires de promotion
van de tewerkstelling de l’emploi
HOOFDSTUK I. — Ontwikkeling van specifieke opleidingsprogramma’s CHAPITRE Ier. — Développement de programmes spécifiques de formation
Afdeling 1. — De opleiding van ongeschoolde arbeiders Section 1re. — Formation des travailleurs non qualifiés
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> � 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comit� en algemeen verbindend verklaard door de Koning kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
� 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
� 3. Het geschrift moet het volgende bevatten :
1� een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2� de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3� de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4� het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
� 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
� 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
� 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
� 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 � 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 � 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-445f55e2ce3e3b5f034c665d (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 5bis. <Ingevoegd bij W 1993-06-10/32, art. 13, 029; Inwerkingtreding : 10-07-1993> Bijkomende dienstprestaties die in uitvoering van een aannemingsovereenkomst worden uitgevoerd, worden geacht te zijn uitgevoerd op basis van een arbeidsovereenkomst zonder dat het bewijs van het tegendeel kan worden geleverd, wanneer diegene die de diensten uitvoert en diegene voor wie hij die uitvoert, verbonden zijn door een arbeidsovereenkomst voor het uitvoeren van gelijkaardige prestaties.
```

### employment-contracts-act-1978 p-46aa00c0ca055ed8df1ce0d9 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 6. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren.
```

### employment-contracts-act-1978 p-ce2dd41a05b3df89c035d6bb (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 7. De arbeidsovereenkomst wordt gesloten hetzij voor een bepaalde tijd of voor een duidelijk omschreven werk, hetzij voor onbepaalde tijd.
Zij kan nooit voor het leven worden gesloten.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### work-transparency-directive-transposition-act-2022-10-07 p-79b24d63b2aa0329459d6b05 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 23. De werknemer met tenminste zes maanden anciënniteit bij dezelfde werkgever kan op schriftelijke of elektronische wijze verzoeken om een vorm van werk met meer voorspelbare en zekere arbeidsvoorwaarden. In zijn verzoek verduidelijkt de werknemer op precieze wijze de vorm van werk met meer voorspelbare en zekere arbeidsvoorwaarden die hij beoogt.
Onder anciënniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
In geval van opeenvolgende arbeidsovereenkomsten van bepaalde tijd of vervangingsovereenkomsten bij dezelfde werkgever, worden de periodes van onderbreking tussen twee arbeidsovereenkomsten, die niet toe te schrijven zijn aan de werknemer, geneutraliseerd voor de berekening van de termijn van zes maanden bedoeld in het eerste lid.
De werkgever kan de opeenvolging van de arbeidsovereenkomsten van bepaalde tijd of vervangingsovereenkomsten niet wederrechtelijk onderbreken met het oog op het vertragen van de verwerving van de anciënniteit van zes maanden. Voor de toepassing van deze bepaling wordt onder het wederrechtelijk onderbreken verstaan, de onderbreking die de werkgever tussen de arbeidsovereenkomsten bedoeld in het derde lid inlast met als enige doel om de opbouw van de anciënniteit van zes maanden te vertragen.
Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht gelijkgesteld met de werkgever.
Bij zijn aanvraag moet de werknemer vermelden dat hij zich steunt op dit artikel.
De werkgever moet het verzoek, bedoeld in het eerste lid, gemotiveerd beantwoorden op schriftelijke of elektronische wijze binnen een termijn van een maand te rekenen vanaf de datum van ontvangst van het verzoek.
In afwijking van het zevende lid beschikken de werkgevers die minder dan twintig werknemers tewerkstellen over een termijn van twee maanden vanaf de datum van ontvangst van het verzoek om de werknemer te antwoorden.
Het verzoek bedoeld in het eerste lid kan slechts eenmaal per periode van twaalf maanden door de werknemer worden verricht.
De werknemer kan slechts gebruik maken van het recht bedoeld in het eerste lid voor het doel waarvoor het is ingesteld. Hij moet zich onthouden van elk wederrechtelijk gebruik ervan.
Afdeling 5. - Maximale duur van de proeftijden
```

### pc124-cao-2022-05-12-basic-safety p-0fa0685116ca1e8053f0f133 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
veiligheidscoördinator verplicht is sécurité est obligatoire
```

### pc124-cao-2022-05-12-basic-safety p-ad9afc4f96ab8250a964f87c (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 4. Overeenkomstig de bepalingen die staan Article 4. Conformément aux dispositions prévues
in de Codex Welzijn op het werk en het koninklijk par le Code du bien-être au travail et l'arrêté royal
besluit van 25 januari 2001 betreffende de tijdelijke du 25 janvier 2001 sur les chantiers temporaires et
en mobiele bouwplaatsen moeten op mobile, sur les chantiers où un coordinateur de
bouwplaatsen waar een veiligheidscoördinator sécurité est obligatoire, les ouvriers des
verplicht is alle arbeiders van de bedrijven bedoeld entreprises visées à l'article 1er de cette convention
bij artikel 1 van deze collectieve collective doivent avoir suivi une formation de base
arbeidsovereenkomst een basisopleiding VCA of VCA ou une formation équivalente répondant aux
een gelijkwaardige opleiding gevolgd hebben die conditions fixées par l'article 3 de cette convention
voldoet aan de voorwaarden gesteld bij artikel 3 dans un centre de formation agréé par le Comité
van deze overeenkomst in een opleidingscentrum de gestion visé à l'article 23 des statuts de
dat erkend is door het Beheerscomité bedoeld bij Constructiv.
```

### pc124-cao-2022-05-12-basic-safety p-a6fae2eced797018dbc5cbf3 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 23 van de statuten van Constructiv.
Afdeling 3. Andere bouwplaatsen waarvoor een Section 3. Autres chantiers pour lesquels un
veiligheidscoördinator nÎet verplicht is coordinateur de sécurité n'est pas obligatoire
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-27500b15bb47e5557b584b78 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 14. De in artikel 4 opgenomen nninimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers van juli en augustus gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met liet feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK VI. - Verschillende modaliteiten
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-0b9219f38e369a079b7d443f (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 15. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven data.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal voor het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de Europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK VII. - Vaststelling van de lonen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ae6897cb1eee89d4cde37bbf (context by lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef)

```text
Art. 9. Categorie III
Tot de categorie Ill behoren de arbeiders die hun vak grondig kennen, welke kennis slechts verworven wordt dankzij een ernstige leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit vak sedert tenminste drie jaar met een normale vaardigheid en een normaal rendement uitoefenen.
Dit driejarig tijdvak kan naar het oordeel van de werkgever worden verminderd :
- voor de arbeiders die in het bezit zijn van een einddiploma, uitgereikt door een vakschool;
- voor de afbrekers en verwijderaars van asbest of van asbesthoudende materialen.
Voor zover aan bovenvermelde eisen is voldaan, worden onder meer volgende taken en beroepen door arbeiders van de categorie III uitgeoefend :
- Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen; bestuurders van een voertuig met grindzuiger; betonpolijstersspecialisten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten; bestuurders van stampen trilmachines voor wegenwerken; bouwbeeldhouwers; behangers; cementeerders; gidsen van de bedienaar van grondwerkrriachines; gipsvormers en kartonneerders; glazenmakers voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidingen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van verluchtingsinstallaties; monteerders van thermische isolatie; mozaïekbewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafonneerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; steigermakers; schilders; steenhouwers van witte of blauwe steen; tegelleggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor galerijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende zager-bereider van stenen volgens plan;
- Werken in samengeperste lucht : sasmeester (voor het versassen van personeel); aangestelden voor de erektor; ringplaatsers; duikers;
- Allerlei : boorders (putten); kraanmannen; machinisten van mechanische werktuigen; machinisten van locomotieven; mecaniciens voor het onderhoud; monteerders van pylonen; peilers; plaatsers van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III. De bestuurders van de andere vrachtwagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-5447b9a1501850c1f4d35b94 (cited by lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef)

```text
Art. 10. Categorie IV
Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III.
Hun aantal ten opzichte van het totaal der arbeiders kan variëren naar gelang van de beschouwde beroepen, onder meer :
a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één jaar teruggebracht voor arbeiders die in centra voor bestuurders van machines van burgerlijke bouwkunde erkend door het "Fonds voor Vakopleiding voor het bouwbedrijf", met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asfaltgietmachines met doseerinrichting en silo's;
- drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dieseldumpers;
- emmergraafmachines op rupsbanden, diesel of elektrisch;
- portaalkranen;
- torenkranen met een minimumcapaciteit van 50 ton/meter;
- wegenschaafmachines voor koolwaterstofverhardingen;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
- nivelleermachines met dieselmotor;
- lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch, diesel of dieselelektrisch;
- lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;
- grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- duwtractoren op luchtbanden;
- dieselwalsrollen (type "driewieler" of "tandem") met gladde loopvlakken, motorisch aangedreven trilwalsen met gladde loopvlakken;
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e7d89355588ceffcccb2da26 (context by lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef)

```text
- trekkers op rupsbanden uitgerust met hydraulisch bediende angledozer of bulldozer, diesel, met handbediende of automatische overbrenging;
- trilafwerkmachines met effenaar voor betonwegen;
- trilafwerkmachines voor koolwaterstofverhardingen, met of zonder toevoerband, met of zonder laadtrechter;
- trilafwerkmachines voor cementbetonwegen.
Worden eveneens beschouwd ais arbeiders van de categorie IV :
- polyvalente arbeiders;
- ovenmetsers;
- de bestuurders van kranen op luchtbanden waarvan de luchtbanden noodzakelijk zijn voor de uitvoering van de werken op de bouwplaats;
- de werkhuismecaniciens werkzaam in het werkhuis of die herstellingen uitvoeren op de bouwplaats;
- de mecaniciens die voertuigen kunnen onderhou-den en herstellen, de lassers, de elektriciens die tewerkgesteld zijn in de reparatieen onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-installateurs die tewerkgesteld worden door de ruwbouwondernemingen die meewerken aan de inrichting en het onderhoud van bouwplaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde voorwaarden;
- de bedienaars van teersproeimachines op vrachtwagen voor bestrijking;
b) in de dakbedekkingsondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op drie tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten;
c) in de ondernemingen voor het plaatsen van sanitaire installaties, gasverwarmingsinstallaties, de ondernemingen van looden zinkbewerking, kan het aantal arbeiders van de categorie IV, de verhouding van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de beroepsbekwaamheid van deze laatsten;
d) in de tegelzettersondernemingen, al de zogenaamde "tegelplaatsers-plaatsers van gleiswerk";
e) in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) in de ondernemingen voor stukadoors-, cernenten voegwerk en in die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde arbeiders "stukadoorsafschrijvers van lijstwerk" en "similistukadoors" genaamd.
Onder "afschrijver van lijstwerk" wordt verstaan : de arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren en hiertoe al het nodige te doen;
g) in de ondernemingen voor afbraak en/of verwijdering van asbest of van asbesthoudende materialen : de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
```

### pc124-cao-2023-06-26-training-employment p-44f849a4699c3a027341e84f (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 37. De arbeider die betrokken is bij de Article 37. L'ouvrier concerné par l'application du
toepassing van de regeling van de régime de la formation en semaine a droit, à
weekdagopleiding heeft, ten laste van zijn charge de l'employeur, au paiement de sa
werkgever, recht op de betaling van zijn normale rémunération normale pour les heures de
loon voor de uren opleiding die in toepassing van formation dispensées en application de ce régime.
deze regelingen worden verstrekt.
Afdeling 7. Sectorale tussenkomst in de kosten Section 7. Intervention sectorielle dans les
van weekdagopleidingen coats de la formation en semaine
```

### pc124-cao-2023-06-26-training-employment p-8753e065b64a9ad6903795aa (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 38. § 1. Binnen de grenzen van de Article 38. § 1er. Dans les limites des disponibilités
beschikbare middelen en mits de in deze afdeling budgétaires et moyennant le respect des
vastgestelde voorwaarden worden nageleefd, kent conditions fixées dans cette section, Constructiv
Constructiv aan de bij artikel 1 bedoelde octroie aux entreprises visées à l'article 1er une
ondernemingen een forfaitaire sectorale intervention sectorielle forfaitaire dans la formation
tussenkomst in de kosten van de weekdagopleiding en semaine. Cette intervention couvre
toe. Deze tussenkomst dekt de tussenkomst in de l'intervention dans le coût salarial ainsi que
loonkosten en de tussenkomst in de l'intervention dans les frais de formation.
opleidingskosten.
```

### pc124-cao-2023-06-26-training-employment p-39e341f6ed237686f61fb2bb (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 2. Als het aantalopleidingsuren gevolgd per § 2. Lorsque le nombre d'heures de formation
werknemer en per jaar dat begint op 1 september suivies par travailleur et par année débutant le t=
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar niet de minimumduur bereikt van de civile suivante n'atteint pas la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling 6 van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de la loi de
22 januari 1985 houdende sociale bepalingen, is de redressement du 22 janvier 1985 contenant des
forfaitaire sectorale tussenkomst bedoeld bij § 1 dispositions sociales, l'intervention sectorielle
gelijk aan € 25 per effectief gevolgd opleidingsuur. forfaitaire visée au §1er est égale à 25,00 € par
heure de formation effectivement suivie.
```

### pc124-cao-2023-06-26-training-employment p-a0cf04c5a4c5e83d7d9be0f2 (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 3. Het in artikel 23 van de statuten van Constructiv § 3. Le Comité de gestion prévu à l'article 23 des
bedoelde Beheerscomité legt de betalings- statuts de Constructiv arrête les modalités et délai
modaliteiten en -termijn voor de sectorale du paiement de l'intervention sectorielle. Les
tussenkomst vast. Werkgevers die nog betalingen employeurs qui sont débiteurs envers Constructiv,
aan Constructiv verschuldigd zijn, met inbegrip van en ce compris le régime des timbres fidélité et
het stelsel van de getrouwheids- en intempéries, sont exclus de l'intervention
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 13
weerverletzegels, worden uitgesloten uit de sectorielle. Le Comité de gestion prévu à l'article
sectorale tussenkomst. Het in artikel 23 van de 23 des statuts de Constructiv autorise le paiement
statuten van Constructiv bedoelde Beheerscomité de l'intervention sectorielle aux employeurs qui,
staat de betaling van de sectorale tussenkomst toe devenus débiteurs envers Constructiv, ont
aan werkgevers die, nadat ze bedragen régularisé leur situation.
verschuldigd waren aan Constructiv, hun situatie
geregulariseerd hebben.
```

### pc124-cao-2023-06-26-training-employment p-f7fc84102933a3948a1111c5 (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 39. § 1. Onder voorbehoud van Article 39. § 1er. Sous réserve de ratification par la
bekrachtiging door het Paritair Comité voor het Commission paritaire de la construction,
Bouwbedrijf erkent Constructiv de opleidingen die Constructiv procède à la reconnaissance des
worden georganiseerd in uitvoering van dit formations organisées en exécution de ce chapitre
hoofdstuk met het oog op de toepassing van de en vue de l'application du régime du congé-
regeling betaald educatief verlof georganiseerd éducation payé organisé par la section 6 du
door afdeling 6 van hoofdstuk 4 van de herstelwet chapitre 4 de la loi de redressement du 22 janvier
van 22 januari 1985 houdende sociale bepalingen. 1985 contenant des dispositions sociales.
```

### pc124-cao-2023-06-26-training-employment p-c35714797f77995720b5c52e (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 2. Een sectoraal stelsel van "terugbetaling- § 2. Un système sectoriel de "remboursement-
indeplaatsstelling" wordt in werking gesteld in het subrogation" est mis en œuvre dans le cadre de
kader van de toepassing van de bij paragraaf 1 l'application des régimes visés au § 1er. Les
bepaalde regelingen. Werkgevers die nog employeurs qui sont débiteurs envers Constructiv,
betalingen aan Constructiv verschuldigd zijn, met en ce compris le régime des timbres fidélité et
inbegrip van het stelsel van de getrouwheids- en intempéries, sont exclus de l'application de ce
weerverletzegels, worden uitgesloten uit de système sectoriel. Le Comité de gestion prévu à
toepassing van deze sectorale regeling. Het in l'article 23 des statuts de Constructiv autorise le
```

### pc124-cao-2023-06-26-training-employment p-d57322cd80af73a590db0f59 (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 62. § 1. Een afzonderlijke collectieve Article 62. § 1er• Une convention collective de tra-
arbeidsovereenkomst regelt de toekenning van te- vail distincte réglemente l'octroi de primes à
werkstellings- of opleidingspremies aan de werkge- l'emploi ou à la formation aux employeurs de la
vers van de bouwen aan hun arbeiders. construction et à leurs ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-555e421c80be5b00d277b00b (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 2. Voor de opleidingsdagen die worden georgani- § 2. Pour les journées de formation organisées en
seerd bij toepassing van de bij hoofdstuk 2 van titel application des régimes de formation définis par le
III van deze overeenkomst bepaalde Chapitre 2 du Titre III de cette convention, les
opleidingsregelingen hebben de arbeiders geen ouvriers n'ont pas droit à l'octroi des primes
recht op de premies voorzien in de bij § 1 bedoelde déterminées par la convention collective de travail
collectieve arbeidsovereenkomst. visée au § 1er.
```

### pc124-cao-2023-06-26-training-employment p-d1d1d62079cd7d9b69906056 (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 3. De bij artikels 38 en 39 van deze overeenkomst § 3. Les avantages visés aux articles 38 et 39 de
bedoelde voordelen mogen niet worden cette convention ne peuvent pas être cumulés
gecumuleerd met de premies die werden avec les primes déterminées par la convention
vastgesteld bij de bij § 1 bedoelde collectieve ar- collective de travail visée au § 1er.
beidsovereenkomst.
Hoofdstuk 2. De initiatieven ten voordele Chapitre 2. Les actions en faveur de
van de specifieke risicogroepen groupes à risques spécifiques
Afdeling 1 :Veortzettingvan Ge~inspanningen Section1;Poursuitedesefforts
```

### pc124-cao-2023-06-26-training-employment p-780f33dd47da25458de9aefa (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 63. De inspanningen ten voordele van de Article 63. Les efforts en faveur des "groupes à
"risicogroepen bouw" die worden geleverd in risques construction", entrepris en application des
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 22
toepassing van de opeenvolgende conventions successives relatives à l'insertion
overeenkomsten over de duurzame durable, la réinsertion et la formation
beroepsintegratie, herintegratie en opleiding van professionnelle des groupes à risques, seront
risicogroepen, worden voortgezet gedurende de poursuivis durant la période d'application de cette
toepassingsperiode van deze overeenkomst. convention.
De in lid 1 bedoelde inspanningen hebben hoofdza- Les efforts vises à l'alinéa 1er portent
kelijk betrekking op de inschakeling van onge- principalement sur l'insertion des jeunes peu ou
schoolde of laaggeschoolde jongeren, op de oplei- non qualifiés, sur la formation des travailleurs peu
ding van laaggeschoolde arbeiders en op de qualifiés et sur le développement d'actions de
ontwikkeling van gezamenlijke initiatieven met het partenariat avec les réseaux d'enseignement.
onderwijs.
Een collectieve arbeidsovereenkomst over de Une convention collective de travail relative à l'in-
integratie, herintegratie en opleiding van risico- sertion, la réinsertion et la formation profession-
groepen omschrijft nader de inhoud van de in de nelle des groupes à risques précise le contenu des
vorige leden bedoelde inspanningen. efforts, visés aux alinéas précédents.
```

### pc124-cao-2023-06-26-training-employment p-177ed527e5742e84cee5e772 (context by lk-95942fdc-06ba-48f3-825e-056b16107724)

```text
Artikel 25. De arbeiders die geen 5 jaar anciënniteit Article 25. Les ouvriers qui n'ont pas 5 ans
in de sector hebben, kunnen een d'ancienneté dans le secteur peuvent bénéficier
veiligheidsopleiding van minimaal 16 uur volgen. d'une formation en matière de sécurité d'une durée
Deze opleiding wordt verdeeld in 8 uur theoretische minimale de 16 heures. Cette formation se répartit
veiligheidsopleiding en 8 uur veiligheidsopleiding en 8 heures de formation théorique à la sécurité et
die specifiek gericht is op het beroep dat de en 8 heures de formation à la sécurité spécifique
arbeider in de onderneming uitoefent. au métier que l'ouvrier exerce dans l'entreprise
Een specifieke collectieve arbeidsovereenkomst Les modalités d'application et de dispense
regelt de toepassing en de eventuele vrijstelling van éventuelle font l'objet d'une convention collective
de regels. de travail spécifique.
```

### pc124-cao-2023-06-26-training-employment p-25e088715bef206eaaddba10 (cited by lk-95942fdc-06ba-48f3-825e-056b16107724)

```text
Artikel 26. De sectorintreders zonder Article 26. Les ouvriers entrant dans le secteur
bouwopleiding dienen een veiligheidsopleiding te sans formation en construction doivent pouvoir
kunnen volgen. De inhoud ervan dient aangepast te suivre une formation sécurité. Le contenu de celle-
zijn aan de aard van de functie en van het bedrijf en ci doit être adapté à la nature de la fonction et de
voorziet in een gefaseerde invulling. Deze l'entreprise et prévoir la posslbillté d'être complété
opleidingen worden ontwikkeld door Constructiv. de manière échelonnée. Ces formations sont
développées par Constructiv.
Afdeling 3. Specifieke bepalingen voor digitale Section 3. Dispositions spécifiques aux
opleidingen formations digitales
Artikel27. Onder digitale opleiding in de zin van Article 27. Par formation digitale au sens de cette
deze collectieve arbeidsovereenkomst wordt convention collective de travail, on entend tout ou
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 10
verstaan de gehele of gedeeltelijke opleiding in partie d'une formation en lien avec l'exercice de la
verband met de uitoefening van het beroep of op profession ou en matière de sécurité destinée aux
het gebied van de veiligheid die bestemd is voor de ouvriers des entreprises visées à l'article 1er de
arbeiders van de in artikelivan deze cette convention, qui repose sur l'utilisation d'outils
overeenkomst bedoelde ondernemingen, die digitaux et qui permet aux apprenants de se former
gebaseerd is op het gebruik van digitale autrement, tant en présentiel qu'en distanciel.
hulpmiddelen en die de lerenden in staat stelt om
op een andere manier, zowel in een opleidings-
```

### pc124-cao-2023-06-26-training-employment p-e87364401f58e911993b397b (context by lk-95942fdc-06ba-48f3-825e-056b16107724)

```text
centrum als van thuis uit, een opleiding te volgen.
Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de
opleidingscentrum dat voldoet aan de voorwaarden formation répondant aux conditions fixées dans
van deze collectieve arbeidsovereenkomst of in de cette convention collective ou dans les locaux de
lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de
de opleiding te vrijwaren, mag het aantal qualité, le nombre de participants ne peut
deelnemers niet meer dan 20 bedragen. dépasser 20 personnes.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-95942fdc-06ba-48f3-825e-056b16107724)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-95942fdc-06ba-48f3-825e-056b16107724)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-95942fdc-06ba-48f3-825e-056b16107724)

```text
Art. 3. De huidige overeenkomst heeft ook tot doel de geldigheidsduur van de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectorale outplacement (registratienummer : 183902/CO/124) nogmaals te verlengen tot 31 december 2026 en te wijzigen naar aanleiding van de opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers door artikel 165 van de programmawet van 26 december 2022.
HOOFDSTUK II. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-cao-2026-07-02-rest-days p-ee08ed2f68b95b4bcaf935f1 (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n° 200903/CO/124 CAO nr. 200903/CO/124
du 02/07/2026 van 02/07/2026
Correction dans les deux langues : Verbetering in beide talen :
- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­
ticle 3, (...)" doit être remplacé par "article 7, zing naar "artikel 3,(...)" worden vervangen
(...)". door "artikel 7,(...)".
- A l'article 14, point 5, la référence à l'"article 11" - In artikel 14, punt 5 moet volgens de verwij­
doit être remplacé par "article 15". zing naar "artikel 11" worden vervangen door
"artikel 15".
Décision du Beslissing van
24NOV.2026
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
```

### pc124-cao-2026-07-02-rest-days p-765ef5c26c137eee7503429b (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la
rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028.
```

### pc124-cao-2026-07-02-rest-days p-16b28aaf460b2aeeee17c393 (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 3. Voor 2027 moeten de rustdagen Article 3. Pour 2027, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 1
Regime A: RégimeA:
Dinsdag 30 maart 2027; Le mardi 30 mars 2027;
Woensdag 31 maart 2027; Le mercredi 31 mars 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027;
Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Regime B: Régime B :
Dinsdag 4 mei 2027; Le mardi 4 mai 2027 ;
Woensdag 5 mei 2027; Le mercredi 5 mai 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027 ;
- Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
```

### pc124-cao-2023-06-26-training-employment p-3c7b8a0ff32d6c0975115112 (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre
opleidingsuren in de onderneming bepaald in het d'heures de formation en entreprise est déterminé
opleidingsprogramma bedoeld bij artikel53. Dit dans le programme de formation visé à l'article 53.
aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80
de duur bedoeld bij § 1 als de opleiding wordt heures sur la durée prévue au § 1er lorsque la
gegeven door een meester-mentor in het kader van formation est assurée par un maître-mentor dans
een begeleidingstraject georganiseerd le cadre d'un trajet d'accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk 5. conformément aux dispositions de ce chapitre 5.
Afdeling 2. De meester-mentor Section 2. Le maÎtre-mentor
```

### pc124-cao-2023-06-26-training-employment p-fe705578bd3ff753e5f654f9 (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 47. § 1. De verantwoordelijkheid voor de Article 47. § 1er. La responsabilité de
begeleiding, de opvolging en de opleiding van de l'encadrement, du suivi et de la formation de
arbeider wordt toevertrouwd aan een geschoolde l'ouvrier est confiée à un ouvrier qualifié de
arbeider van de onderneming die als meester- l'entreprise qui agit en qualité de maître-mentor de
mentor van de in artikel 45 van deze overeenkomst l'ouvrier visé à l'article 45 de cette convention.
bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi
erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement
duur van 8 uur hebben gevolgd of een d'une durée minimale de 8 heures reconnue par
ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de
hebben. compétences ou encore un diplôme pédagogique.
```

### pc124-cao-2023-06-26-training-employment p-5681b932c8176face94b4ec8 (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1er de cette
bedoelde werkgever, die voldoet aan de convention, qui satisfait aux conditions
voorwaarden, bepaald in paragraaf 1, kan de déterminées par le § 1er, peut exercer la fonction
functie van meester-mentor op zich nemen ingeval: de maître-mentor dans les cas où:
• de onderneming geen geschoolde arbeider • l'entreprise ne compte pas d'ouvrier qualifié
heeft die voldoet aan de voorwaarden van § 1 of satisfaisant aux conditions du § 1er ou désireux
die de functie van meester-mentor op zich wenst d'exercer la fonction de maître-mentor;
te nemen;
• de jonge arbeider de eerste werknemer van de • le jeune ouvrier est le premier travailleur
onderneming is. occupé dans l'entreprise.
```

### pc124-cao-2023-06-26-training-employment p-78a71a83cdbefd7dd0a3fb1a (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 45. Dit begeleidingstraject is, met Article 45. Ce trajet d'accompagnement est
instemming van de partijen, van toepassing op de applicable, moyennant accord des parties, aux
werkgevers bedoeld bij artikel 1 en op de arbeiders employeurs visés à l'article 1er et aux ouvriers qui
die bij het bedrijf komen werken of die, op verzoek intègrent l'entreprise ou qui, à la demande de
van de werkgever, van beroep veranderen of van l'employeur, changent de métier ou dont le métier
wie het beroep evolueert of die wensen door te évolue ou qui souhaitent évoluer vers une plus
groeien naar een betere beheersing van hun grande maîtrise de leur métier.
beroep.
```

### pc124-cao-2023-06-26-training-employment p-b1f6ab38ed1a1124151de6cd (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 46. § 1. Het begeleidingstraject is van Article 46. § 1er• Le trajet d'accompagnement se
toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours
aanvangt bij de datum van het afsluiten van de à la date de la conclusion de l'annexe au contrat
bijlage bij de door artikel49 van deze overeenkomst de travail visée à l'article 49 de cette convention.
bedoelde arbeidsovereenkomst.
```

### pc124-cao-2023-06-26-training-employment p-d87d4aada5ae01d33d9bd49d (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. Voor het deel van het opleidingsprogrammadat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d31e7c07ee34d06eeeadc61c (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Afdeiing 6. Financiële tussenkomsten Section 6. Interventions financières
Artikel55. Binnen de grenzen van de beschikbare Article 55. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1.000,00 euro per meester- d'une prime d'un montant annuel de 1.000,00 € par
mentor die een bedrijfsinterne opleiding op zich un maître-mentor qui a assuré une formation
heeft genomen. Deze premie wordt ten vroegste interne en entreprise. Cette prime est payée, au
betaald in de loop van de 13de maand volgend op plus tôt dans le courant du 13ème mois qui suit la
het afsluiten van de bij artikel 49 van deze conclusion de l'annexe visée à l'article 49 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
26 juni 2023 over duurzame beroepsintegratie, cet du 26 juin 2023 relative à l'insertion durable,
herintegratie en opleiding van risicogroepen réinsertion et formation professionnelle des
bepaalde premie van € 1.000,00. groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 20
```

### pc124-cao-2023-06-26-training-employment p-2a293d3b0c9d6abdd33584d2 (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
mentorperiode overeengekomen in de bij artikel 49 d'accompagnement convenue dans l'annexe visée
van deze overeenkomst bedoelde bijlage. à l'article 49 de cette convention.
Artikel56. § 1. Onverminderd de tussenkomsten Article 56. § 1er• Sans préjudice des interventions
bedoeld in de artikelen 38 en 39 van deze prévues aux articles 38 et 39 de cette convention,
overeenkomst, en binnen de grenzen van de dans les limites des disponibilités budgétaires,
beschikbare middelen, betaalt Constructiv aan de Constructiv paie à l'employeur un montant
werkgever een forfaitair bedrag van € 25,00 per forfaitaire de 25,00 € par heure de formation
effectief gevolgd opleidingsuur. Voor de effectivement suivie. Pour les heures de formation
opleidingsuren in de onderneming die in en entreprise qui peuvent bénéficier d'une
aanmerking kunnen komen voor een tussenkomst intervention des autorités régionales ou
van de gewestelijke of gemeenschapsoverheden communautaires, le système sectoriel de
wordt de sectorale regeling van "terugbetaling- "remboursement-subrogation" prévu par l'article
indeplaatsstelling" bepaald bij artikel 39, § 2 in 39, § 2 de cette convention est mis en œuvre dans
werking gesteld in het kader van de toepassing van le cadre de l'application de ce chapitre 5.
dit hoofdstuk 5.
```

### pc124-cao-2026-07-02-rest-days p-cc21ec9d2c481c6a4295132d (cited by lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 15. Als de arbeider tijdens de Article 15. Si l'ouvrier a été mis en chômage
referteperiode minstens 75 dagen economisch économique pendant au moins 75 jours au
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 7
werkloos werd gesteld, wordt hetdagbedragvan cours de la période de référence, le montant
de rustdagen pro rata berekend volgens de journalier des jours de repos est calculé au
volgende formule: prorata selon la formule suivante :
Gepresteerde dagen in referteperiode Jours prestés dans période de réf.
Baremiek dagbedrag x-------------------------------------------------------- Montant journalier barémique x -----------------------------------------------
229 229
Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas
bedrag van de werkloosheidsvergoeding die être inférieur au montant de l'indemnité de
wordt toegekend aan een werknemer met chômage qui est octroyée à un travailleur avec
gezinslast - code 59, dat geldig is op 1 oktober charge de famille - code 59, valable au 1er
van het jaar waarin de hoofdperiode van de octobre de l'année au cours de laquelle débute
rustdagen een aanvang neemt. Indien het la période principale des jours de repos. Si le
resultaat van de voormelde berekening kleiner is résultat du calcul précité est inférieur à ce
dan dit minimumbedrag, wordt een pro rata montant minimum, un montant journalier au
dagbedrag toegekend gelijk aan dit prorata égal à ce montant minimum est octroyé.
minimumbedrag.
Afdeling 3 - Terugvorderingsmodaliteiten van Section 3 - Modalités de récupération d'un
```

### pc124-cao-2022-02-10-rest-days p-5d704fe8263ff675637d7fb4 (context by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Artikel 4. De arbeiders die gedurende de bij Article 4. Les ouvriers occupés au travail pendant
```

### pc124-cao-2022-02-10-rest-days p-2375316693f78a34e5bc6ca8 (cited by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
artikel 2 bedoelde rustdagen worden tewerkgesteld, les jours de repos visés à l'article 2 ont droit au
hebben recht op inhaalrust. Deze inhaalrustdagen repos compensatoire. Ces jours de repos
moeten worden toegekend: compensatoire doivent être octroyés:
1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours
waarop arbeid werd verricht, in het geval de duquel il a été travaillé, dans le cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en application
```

### pc124-cao-2022-02-10-rest-days p-2d17c0202df2d31c22141bae (cited by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
artikel 3, tweede lid, 1°; de l'article 3, alinéa 2, 1° ;
2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au cours
arbeid werd verricht, in het geval de duquel il a été travaillé, dans les cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en application
```

### pc124-cao-2022-02-10-rest-days p-fb1097c0c76ef58b59118a57 (cited by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
artikel 3, tweede lid, 2° en 3°. de l'article 3, alinéa 2, 2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, moet Lorsque le contrat de travail prend fin, l'employeur
de werkgever het aantal niet-toegekende doit mentionner sur le certificat de chômage
inhaalrustdagen vermelden op het bewijs van complet C4 le nombre de jours de repos
volledige werkloosheid C4. compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2022-02-10-rest-days p-8b26ccb2af59379de39b8cf6 (context by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Artikel 5. § 1. De in artikel 2 bedoelde rustdagen Article 5. § 1. Les jours de repos visés à l'article 2
schorsen de uitvoering van de suspendent l'exécution du contrat de travail et
arbeidsovereenkomst en geven recht op een donnent droit à une indemnité forfaitaire
dagelijkse forfaitaire vergoeding die gelijk is aan de quotidienne égale à l'allocation de chômage,
werkloosheidsuitkering, vermeerderd met de augmentée de l'allocation complémentaire de
aanvullende werkloosheidsuitkering die door chômage octroyée par Constructiv.
Constructiv wordt toegekend.
```

### pc124-cao-2022-02-10-rest-days p-a30b534b88d30c600c4ab9a5 (context by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Artikel 14. Indien de arbeider in de referteperiode Article 14. Si au cours de la période de référence,
bij meerdere werkgevers was tewerkgesteld, wordt l'ouvrier a été occupé chez plusieurs employeurs, la
er enkelovergegaan tot terugvordering bij die récupération se fait uniquement chez le(s)
werkgever(s) bij wie er een overmatig gebruik van employeur(s) chez le(s)quel(s) il y a eu une
economische werkloosheid geweest is voor de utilisation excessive du chômage économique pour
betrokken arbeider in de referteperiode. l'ouvrier concerné dans la période de référence.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 6
Er is een overmatig gebruik van economische II Y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent lorsque
resultaat van de volgende formule groter of gelijk is le résultat de la formule suivante est égal ou
aan 0,2185: supérieur à 0,2185 :
Aantal dagen eeo bij WG Nombre de jours eeo chez EMPL
Aantal dagen DmfA bij WG - vakantiedagen - rustdagen Nombre de jours Dmfa EMPL - jours vacances - jours repos
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit:
berekend:
Aantal dagen eeo bij WG Nombre de jours eeo chez EMPL
Aantal vergoede dagen € 60 x ---------- Nombre de jours indemnisés € 60 x ----------
Aantal dagen eeo in referteperiode Nombre de jours eeo dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
ArtikeliS. Deze cao wordt gesloten voor een Article 15. Cette CCT est conclue pour une durée
```

### pc124-cao-2022-02-10-rest-days p-3fa9430cf8d5eb6e09a6ade9 (cited by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023
2023 en verstrijkt op 31 december 2026. et expire le 31 décembre 2026.
cao Arbeidsduurverrnindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travail 2023-2026 - 7
```

### collective-agreements-act-1968 p-e64f2b303cd1218bcf6c32ec (context by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Art. 22. Wanneer een door een overeenkomst gebonden organisatie ontbonden wordt, blijven de ingevolge die overeenkomst geregelde individuele betrekkingen tussen werkgever en werknemer van toepassing op de leden van die organisatie, totdat een wijziging in de overeenkomst wordt aangebracht die een aanmerkelijke verandering in die betrekkingen tot gevolg heeft.
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (cited by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-0ee397963296cfa96de9154a (context by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ad80bbaaa8d9f9541bf86455 (cited by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Trapani, 20 september 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 oktober 2011
Arbeidsvoorwaarden 2009-2010
(Overeenkomst geregistreerd op 14 november 2011 onder het nummer 106850/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

