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
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0

- inputSha256: `3eaeba5991594fe29a2773e9be569078a41b085533aa61061b8ca8406ac0e205`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-66e47600710f8dc80112f348 (context), annual-holidays-royal-decree-1967/p-4d53e69ddffc509797be0be9 (cited), annual-holidays-royal-decree-1967/p-e1c8a0f79c94a6128df858a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0","kind":"definition","title":"Royal decree 30 March 1967 art. 61: days assimilated to actual work for the length of a white-collar worker's holiday","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4d53e69ddffc509797be0be9","quote":"Voor de berekening van de duur van de vakantie worden met effectief gewerkte dagen gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld met effectieve dagen worden gelijkgesteld, bij toepassing van artikel 41 tot 44, alsmede de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4d53e69ddffc509797be0be9","quote":"de dagen van aanvullende vakantie bedoeld in artikelen 37undecies en 62quinquies]1 en de dagen van de jaarlijkse vakantie."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4d53e69ddffc509797be0be9","quote":"<KB 2013-08-30/31, art. 8, 051; Inwerkingtreding : 01-04-2012>"}],"actor":{"text":"White-collar workers (title III, chapter II).","evidenceIds":["e1"]},"action":{"text":"For the length of holiday, the following count as days actually worked: days assimilated for holiday pay under arts. 41 to 44, paid public holidays, supplementary holiday days and annual holiday days.","evidenceIds":["e1","e2"]},"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","The corresponding manual-worker rule is art. 36, which counts construction catch-up rest days and working-time-reduction rest days as normal work days for holiday length; it is recorded in the proposition on art. 3 (lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf), not here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-04-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 61. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540

- inputSha256: `2903d7274efe66123c8a6864355cccf88097963f0ce09139a1fb67edf4deef79`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-580ccf2ae5512c0da658a840 (context), annual-holidays-royal-decree-1967/p-0fb7dea9cf960da2579317a2 (cited), annual-holidays-royal-decree-1967/p-1a6b6819cf7134e8e15dd991 (context), annual-holidays-royal-decree-1967/p-2eab88619d728cb8ad2b025c (context), annual-holidays-royal-decree-1967/p-9759009819ed6f980576a331 (cited), annual-holidays-royal-decree-1967/p-91aeb853771936596915b0a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540","kind":"obligation","title":"Royal decree 30 March 1967 art. 63: who sets holiday dates and their split (joint committee, then works council, then employer with union delegation or workers, then individual agreement)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"De paritaire comit"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"s kunnen beslissingen treffen omtrent de datum van de vakantie en de eventuele verdeling ervan. De Minister van Sociale Voorzorg moet ten laatste op 31 december van het jaar dat datgene voorafgaat waarin de vakantie moet worden genomen, over deze beslissingen worden ingelicht."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"Indien het paritair comit"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"zijn beslissing op genoemde datum niet heeft meegedeeld, mag de ondernemingsraad omtrent ditzelfde object beslissingen treffen. Bij ontstentenis van ondernemingsraad of indien de ondernemingsraad geen beslissing heeft getroffen mogen de regelingen op het vlak van de onderneming getroffen worden tussen de werkgever eendeels en de syndicale afvaardiging anderdeels of bij ontstentenis van deze laatste, de werknemers."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0fb7dea9cf960da2579317a2","quote":"Indien op deze verschillende vlakken geen beslissing wordt genomen, worden de regelingen getroffen bij individueel akkoord tussen de werkgever en de werknemer."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-9759009819ed6f980576a331","quote":"Inwerkingtreding : 1 januari 1967"}],"actor":{"text":"Joint committees; failing them, the works council; failing that, the employer with the union delegation or, absent one, the workers; failing all, employer and worker individually.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"May decide the date of the holiday and its possible split (collective holiday).","evidenceIds":["e2"]},"conditions":[{"text":"The works council may decide only if the joint committee has not communicated a decision by the deadline; company-level arrangements apply where there is no works council or it has not decided.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"If no decision is taken at any of these levels, holiday dates are set by individual agreement between employer and worker.","evidenceIds":["e5"]}],"timing":[{"text":"The Minister must be informed of joint-committee decisions by 31 December of the year preceding the holiday year.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Construction context: Flie's legal-sources notes say the PC 124 decision fixing building holiday dates for 2027 was not found and an unofficial page calls the dates recommendations; whether the construction joint committee's dates bind a given company was not verified. Rules of art. 64 apply to both collective and individual arrangements. For Flie, collective holiday periods would be an administrator-configured company calendar, not a legal block (product inference)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1967-01-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 63."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f

- inputSha256: `f494d9f3165b153272acdd65f8c4290aad3415e424f6c67f67a92108b15fa7c5`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context), annual-holidays-royal-decree-1967/p-b91f1a86835650338c6caeba (cited), annual-holidays-royal-decree-1967/p-03cfc7f53187f9f1dea30a03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f","kind":"financial","title":"Royal decree 30 March 1967 art. 38bis: for white-collar holiday pay, remuneration that is not a social security contribution base is disregarded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"evenals de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"<KB 2009-12-30/06, art. 6, 044; Inwerkingtreding : 01-07-2009>"}],"actor":{"text":"Employers computing white-collar holiday pay under title III, section I.","evidenceIds":["e1"]},"action":{"text":"Exclude from the holiday-pay calculation the part of remuneration not used as the base for social security contributions (art. 38, paras. 2 or 3, of the act of 29 June 1981), and the crisis working-time wage supplement.","evidenceIds":["e1","e2","e3"]},"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","White-collar only. Art. 38 of the Act of 29 June 1981 (archived as social-security-principles-act-1981) was read on 9 December 2026 (see the follow-up below); which remuneration parts fall outside the contribution base was not settled.","Follow-up 2026-12-09: the Act of 29 June 1981 is archived as `social-security-principles-act-1981` (Justel consolidated) and art. 38 was read now. Art. 38, §§ 2 and 3, set the workers' and employers' contribution rates; § 1 says contributions are calculated on the full wage of art. 23, except that the contributions of § 3, 1° to 3°, and § 3bis are not due on the part of the base wage above a quarterly ceiling the King sets. Art. 38 itself does not list which remuneration parts are outside the contribution base; that depends on art. 23 and its implementing rules, which were not analysed. Consistent with the claims; claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 38bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf

- inputSha256: `50470cc6bb926b8e6f840baf7853d6f306e521773d6362338598e032a48f6f85`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-6cd4e6139391e95c7e14a58e (context), annual-holidays-royal-decree-1967/p-13448e5963882ccc56dcd0a6 (cited), annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (context), annual-holidays-royal-decree-1967/p-23da641cab9149f5d3e9fb50 (context), annual-holidays-royal-decree-1967/p-a3947e53321173d3d4dc5a2c (cited), annual-holidays-royal-decree-1967/p-2dea5fa6fff1957683c97cf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf","kind":"definition","title":"Royal decree 30 March 1967 art. 3: legal holiday length is pro rata to days actually worked plus assimilated days in the holiday service year (the preceding calendar year)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"laat de overdracht van vakantie de definities van de begrippen \"vakantiedienstjaar\" en \"vakantiejaar\" onverlet."},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"<KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>"}],"actor":{"text":"Employees subject to the annual holidays rules (general provisions, title I).","evidenceIds":["e1"]},"action":{"text":"The length of legal holiday is set pro rata to the number of days actually worked in the holiday service year and the days of interruption assimilated to normal actual work days in that year.","evidenceIds":["e1"]},"conditions":[{"text":"Holiday service year means the calendar year preceding the year in which holiday must be granted; carry-over of holiday does not change the definitions of holiday service year and holiday year.","evidenceIds":["e2","e3"]},{"text":"Art. 36 (manual workers, legislation, as amended with effect from 1 January 2003): for the length of holiday, normal work days include the interruption days that count for holiday pay under arts. 16 to 19, other paid absences on which holiday contributions are due, legal and collectively agreed holiday days, supplementary holiday, construction catch-up rest days and working-time-reduction rest days.","evidenceIds":["e4","e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The day-count table converting worked and assimilated days into legal holiday days is in art. 35 (not in this package). Art. 36, read on 2026-12-08, counts construction catch-up rest days and working-time-reduction rest days as normal work days for holiday length (see conditions). For Flie, a worker's current-year holiday entitlement is based on the previous calendar year and cannot be derived from current-year attendance alone."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 36. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11

- inputSha256: `892f70141212c772304da2c8133fe18f8176745844294ef892f3541d1d7ecbaf`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-c896042ce189fc3f784bbadd (context), annual-holidays-royal-decree-1967/p-60178956327fef8678741b68 (cited), annual-holidays-royal-decree-1967/p-e7f62625578fea8ae7a1b4e5 (cited), annual-holidays-royal-decree-1967/p-b563d7be23efc5f483a5a830 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11","kind":"threshold","title":"Royal decree 30 March 1967 art. 18: limits on how long work-interruption days stay assimilated for manual workers (twelve months for illness or non-work accident; relapse within 14 days continues the earlier period)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"De duur van de gelijkstelling wordt beperkt :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"tot de periode van tijdelijke algehele ongeschiktheid;"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"tot de eerste twaalf maanden der periode van tijdelijke gedeeltelijke ongeschiktheid volgend op een tijdelijke algehele ongeschiktheid op voorwaarde dat het erkende percentage van tijdelijke gedeeltelijke ongeschiktheid minstens 66 pct. weze"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"bij ziekte niet bedoeld sub 1"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":": tot de eerste twaalf maanden van de arbeidsonderbreking."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"Elke nieuwe arbeidsonderbreking welke zich wegens ziekte voordoet na een werkhervatting waarvan de duur geen veertien dagen bereikt wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"komen niet in aanmerking voor de toepassing van de beperking van de duur der gelijkstellingen waarvan sprake in onderhavig artikel."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e7f62625578fea8ae7a1b4e5","quote":"<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>"}],"actor":{"text":"Manual workers whose work is interrupted for causes listed in art. 16.","evidenceIds":["e1"]},"action":{"text":"Assimilation of interruption days is limited in duration per cause.","evidenceIds":["e1"]},"conditions":[{"text":"Work accident or occupational disease: the period of temporary total incapacity, plus the first twelve months of subsequent temporary partial incapacity if recognised at 66% or more (the 66% condition does not apply in certain return-to-work cases).","evidenceIds":["e2","e3"]},{"text":"Illness or accident not related to work: the first twelve months of the interruption.","evidenceIds":["e4","e5"]},{"text":"A new interruption for illness (and likewise for accident) after a resumption of less than fourteen days is treated as a continuation of the earlier interruption.","evidenceIds":["e6"]}],"exceptions":[{"text":"Interruption days that under art. 17 are regarded as normal actual work days are not subject to these limits.","evidenceIds":["e7"]}],"quantities":[{"text":"Twelve months; 66% partial incapacity; resumption shorter than fourteen days.","evidenceIds":["e3","e5","e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Items 4° to 14° (maternity and paternity, military service, home workers, breastfeeding, adoption, crisis measures, foster care) set further limits not summarised here. Art. 17 was not read. For Flie, the 14-day relapse rule matters if Flie ever summarises sickness periods for payroll; Flie should pass dated absence records rather than compute assimilation (product inference)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 18. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f5c99bb7-c589-4512-a9a2-9de865c8881c

- inputSha256: `d5437421a165b1866bfcabd71bd62b2982da1008b339a9dc0f3935cf68b67e1e`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-7d6747837059091324eb5b5f (context), annual-holidays-royal-decree-1967/p-ac12092e720cf7628d87a75d (cited), annual-holidays-royal-decree-1967/p-d8a3df87a90e91d87bb53f14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5c99bb7-c589-4512-a9a2-9de865c8881c","kind":"financial","title":"Royal decree 30 March 1967 art. 62ter: white-collar supplementary holiday pay is deducted from later double holiday pay in the following year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"Het vakantiegeld bedoeld in artikel 62bis komt in mindering van latere uitbetalingen van vakantiegeld bedoeld in artikel 38, 2"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>"}],"actor":{"text":"The employer of a white-collar worker who took supplementary holiday.","evidenceIds":["e1"]},"action":{"text":"Deducts the supplementary holiday pay (art. 62bis) from later payments of the holiday supplement under art. 38, 2° (double holiday pay).","evidenceIds":["e1"]},"timing":[{"text":"From the holiday pay of the year following the supplementary holiday, or from departure holiday pay under art. 46 where applicable.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","Art. 62bis (amount of supplementary holiday pay) was not in the package. Implements the financing mechanism of art. 17bis of the coordinated laws."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-04-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 62ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54

- inputSha256: `a756975dce5babc3c787cb756a938b0f0d9f3567b8a2bf95f68ed644f02e3868`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-e5672cab91f1014977e01cf8 (context), annual-holidays-royal-decree-1967/p-f3f42e3e4a06e79e0f13e73f (cited), annual-holidays-royal-decree-1967/p-713efade2b2108166422b111 (cited), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context), annual-holidays-royal-decree-1967/p-13448e5963882ccc56dcd0a6 (context), annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (cited), annual-holidays-royal-decree-1967/p-9b5b3a3f2ffee5294af38ca8 (context), annual-holidays-royal-decree-1967/p-ac81728172f63823068fcd1c (context), annual-holidays-royal-decree-1967/p-0da397854cb62fbaab4e2f97 (cited), annual-holidays-royal-decree-1967/p-ce43c2d256dfac7a6f19a66a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54","kind":"threshold","title":"Royal decree 30 March 1967 arts. 37undecies and 37duodecies: a manual worker's supplementary holiday length follows the art. 35 table, less the ordinary holiday days of art. 3; art. 16 interruption days and annual and supplementary holiday days count as work days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-f3f42e3e4a06e79e0f13e73f","quote":"De duur van de aanvullende vakantie van een werknemer wordt bepaald overeenkomstig artikel 35, verminderd met de vakantiedagen bedoeld in artikel 3."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-713efade2b2108166422b111","quote":"Voor de berekening van de duur van de aanvullende vakantie worden als arbeidsdagen beschouwd :"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-713efade2b2108166422b111","quote":"de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-713efade2b2108166422b111","quote":"de vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-f3f42e3e4a06e79e0f13e73f","quote":"(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0da397854cb62fbaab4e2f97","quote":"HOOFDSTUK V. [1 Aanvullende vakantie]1"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-f3f42e3e4a06e79e0f13e73f","quote":"<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"<Ingevoegd bij KB 2012-06-19/03, art. 1, 048; Inwerkingtreding : 01-04-2012>"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0da397854cb62fbaab4e2f97","quote":"<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>"}],"actor":{"text":"A manual worker entitled to supplementary holiday under art. 3bis (title II, chapter V).","evidenceIds":["e7","e6"]},"action":{"text":"The supplementary holiday length is determined according to the art. 35 table, reduced by the ordinary holiday days of art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"For that calculation, interruption days under art. 16 (on the terms of arts. 17 to 21) and annual holiday days of art. 35 and supplementary holiday days count as work days.","evidenceIds":["e2","e3","e4"]},{"text":"Supplementary holiday is available only once the ordinary art. 3 holiday days are used up (art. 3bis, see lk-d903f986-3746-4669-bc38-cacc8d055bae).","evidenceIds":["e6"]}],"timing":[{"text":"Inserted by the royal decree of 19 June 2012, in force 1 April 2012 according to the Justel annotation.","evidenceIds":["e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date and the authentic Gazette publication were not verified.","Which days are counted (those of the current year's activity or another period) is not stated in these two articles; art. 3bis (run-up period of three months in the same calendar year) and art. 17bis of the annual holidays laws (lk-cf94bf78, one week per three months of activity) suggest the current-year activity, but that is the agent's reading and was not verified against RJV guidance.","The amount of supplementary holiday pay is in a separate proposition (lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92). The art. 35 table and its conversion are in lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef.","For Flie: the length is set by the holiday fund on the worker's request; Flie can record supplementary holiday as an absence type requested by the worker, but must not compute an official balance (product inference).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-04-01","evidenceIds":["e8","e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 37undecies, Art. 37duodecies, Art. 3bis, Art. 37quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-03ea1704-403a-4a01-a5a0-d98df80867da

- inputSha256: `ae5c0387e29af2b1639f51715d67c5d07d25359ac56ae96b42bc5362c8858434`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-7369491d43cda0a5e5d451d5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-315c51ec6cab8ff62f0daab3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-94209ac941dae1ea04ef90b7 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b71187adbaffdb127bcf4121 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-60b78326c55fad5a9e8590ab (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f75ff931aeaab6924f4fc05a (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-746fca20efb77037e88be0e6 (context), wellbeing-at-work-code-2017/p-d4673e9953f63912e2780462 (cited), wellbeing-at-work-code-2017/p-68cf8520ac43b9878181fc89 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03ea1704-403a-4a01-a5a0-d98df80867da","kind":"obligation","title":"In a hermetically sealed asbestos zone no worker may work more than two hours without interruption unless the occupational physician advises favourably on well-defined conditions; working time is organised on the basis of a risk analysis with breaks against physical strain, and visual and auditory contact with someone outside the zone must always be possible (Codex annex VI.3-4, point 3 and 4, replaced by royal decree of 19 December 2025, annex II)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken."},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt."},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk."},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk."},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-60b78326c55fad5a9e8590ab","quote":"2.3.20 Organisatie van de arbeidstijd Beschrijving van de maatregelen i.v.m. de organisatie van de arbeidstijd, met name in functie van de fysische belasting, schriftelijk advies van de preventieadviseur-arbeidsarts, controles. S"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4673e9953f63912e2780462","quote":"De werkgever organiseert de arbeidstijd volgens de bepalingen van bijlage VI.3-4, 3, na voorafgaand advies van het Comit"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers work in a hermetically sealed asbestos zone.","evidenceIds":["e1","e3","e9"]},"action":{"text":"Organises working time on the basis of a risk analysis of the particular conditions, lets no worker work more than two hours without interruption in the zone, and builds in breaks to avoid strain; visual contact (windows or cameras) and auditory contact with a person outside the zone are possible at all times.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"The employer organises the working time after prior advice of the Committee for prevention and protection at work (Codex art. VI.3-66).","evidenceIds":["e9"]},{"text":"Recognised companies document their working-time measures, including the occupational physician's written advice, in the technical referential kept at the head office.","evidenceIds":["e7"]}],"exceptions":[{"text":"Longer periods are allowed under well-defined conditions with the favourable advice of the prevention adviser-occupational physician.","evidenceIds":["e4"]}],"timing":[{"text":"In force from 22 December 2025.","evidenceIds":["e8"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Art. VI.3-66 is read from the archived consolidated Codex (wellbeing-at-work-code-2017); it refers to annex VI.3-4, point 3, for the rule itself.","Relevance for Flie: a time record could show continuous periods in a zone, but Flie does not track zone entries and must not add worker-screen steps by default; continuous location tracking is out of scope.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e10","e11"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 65, Art. 64, Art. VI.3-66."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962

- inputSha256: `4185a67cf58ccc04aefd3aa06fdcf3b3ca2621d7a58dbe3273c58b00bd3f1137`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-05128d434c4b56545bff9048 (context), chamber-55-3697-016/p-7d91a0aaa46810d50b33aed0 (cited), chamber-55-3697-016/p-9fea8fbb79ea1ef2422f98c7 (cited), chamber-55-3697-016/p-70b51cb0a05059211c7bbc4d (cited), chamber-55-3697-016/p-ee222d321a21945b8e8a4988 (cited), chamber-55-3697-016/p-b7f68764a6cb12630203d8d9 (context), social-security-principles-act-1981/p-9d2485f5ca3b0b705ec05ed7 (context), social-security-principles-act-1981/p-11bd264b6be8df23a357693f (cited), social-security-principles-act-1981/p-be836d663a4f0f15d405a434 (cited), social-security-principles-act-1981/p-314ac3c57ec1927ffae9b5a3 (context), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), social-security-principles-act-1981/p-42d67396e8f055f754387a38 (cited), social-security-principles-act-1981/p-257daa01d24597abbcc89922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962","kind":"financial","title":"Bill: wider trigger and higher rates for the employer activation contribution","actor":{"text":"Employer to which the Act of 5 December 1968 on collective agreements and joint committees applies (and autonomous public companies under the Act of 21 March 1991), for its workers who, with the same employer during a full quarter, provide no performance or less than one third of the weekly working time of full-time workers of the same category (art. 38, § 3septdecies, first paragraph, Act of 29 June 1981, as amended by the bill).","evidenceIds":["e1","e2","e9","e11"]},"action":{"text":"Bill text (adopted as art. 92 of the Programme Act of 22 December 2023) amends art. 38, § 3septdecies: it widens the activation contribution to workers dispensed for more than two thirds of their performance (trigger: less than one third of full-time working time), raises the percentages from 20, 15 and 10 pct. to 50, 45 and 40 pct., replaces in the fifth paragraph the condition of a training of at least 15 days by the worker's obligation to follow, during the first four quarters, a 60-hour outplacement worth one twelfth of the prior calendar year's annual remuneration (minimum EUR 1,800, maximum EUR 5,500), on which the 40 pct. rate reduction now depends, and repeals the ninth, tenth and eleventh paragraphs. In the consolidated text the employer owes a special activation contribution of 50 pct. (dispensed before age 60), 45 pct. (after 60 and before 62) or 40 pct. (after 62) of the gross quarterly wage, with a minimum of EUR 300 or EUR 225.60.","evidenceIds":["e2","e3","e4","e5","e6","e7","e9","e14","e15","e17","e18","e19","e20","e24"]},"conditions":[{"text":"Worker provides no performance, or less than one third of the weekly working time of full-time workers of the same category in the company, during a full quarter with the same employer.","evidenceIds":["e1","e2","e11"]},{"text":"The applicable percentage depends on the worker's age at the moment the employer dispenses him from more than 2/3 of his performance.","evidenceIds":["e3","e14"]},{"text":"The employer must prove to the Directorate-General of Supervision of Social Laws (FPS Employment) that the worker actually followed the outplacement or the training referred to in the preceding paragraphs.","evidenceIds":["e23"]}],"exceptions":[{"text":"Not owed for statutory full suspensions of the performance of the employment contract, nor for dispensation from performance during the notice period under art. 37 of the Act of 3 July 1978.","evidenceIds":["e10"]},{"text":"Not owed for workers who entered a mechanism of full dispensation from performance before 28 September 2017, nor for workers who enter it under a fixed-term collective agreement concluded and deposited before 28 September 2017 (or, for public companies, an arrangement concluded in the joint committee before that date).","evidenceIds":["e12","e13"]},{"text":"Rate reduction, not an exemption: if during the dispensation the worker had the obligation to follow, during the first four quarters, the 60-hour outplacement meeting the quality criteria of art. 11/4 of the Act of 5 September 2001, the contribution percentage is reduced by 40 pct. during those four quarters.","evidenceIds":["e5","e19","e20"]},{"text":"Exemption: the employer is exempted from the contribution if, during the first four quarters of dispensation, the worker actually and compulsorily followed a training organised by the employer costing at least 20 pct. of the gross annual wage to which he was entitled before the dispensation.","evidenceIds":["e21"]}],"timing":[{"text":"Chapter enters into force on 1 January 2024.","evidenceIds":["e8"]},{"text":"The outplacement-based reduction applies during the four quarters concerned; the training exemption looks at the first four quarters of dispensation.","evidenceIds":["e20","e21"]}],"quantities":[{"text":"Rates 50, 45 and 40 pct. replacing 20, 15 and 10 pct.","evidenceIds":["e3","e4"]},{"text":"Consolidated base and bands: 50 pct. of the gross quarterly wage (minimum EUR 300) when dispensed before 55, between 55 and 58 or between 58 and 60; 45 pct. (minimum EUR 225.60) between 60 and 62; 40 pct. (minimum EUR 225.60) after 62.","evidenceIds":["e15","e25","e16","e17","e18"]},{"text":"Outplacement of 60 hours valued at one twelfth of annual remuneration, minimum EUR 1,800, maximum EUR 5,500.","evidenceIds":["e5","e6","e7","e19"]},{"text":"Reduction of the contribution percentage by 40 pct.","evidenceIds":["e20"]},{"text":"Training cost of at least 20 pct. of the gross annual wage.","evidenceIds":["e21"]},{"text":"Surcharge: the activation contributions are increased by 25 pct. when the employer owes one for at least 10 pct. of its workers.","evidenceIds":["e22"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary document DOC 55 3697/016 (draft Programme Act, text adopted by the committees, 18 December 2023): preparatory work, not law; article numbers differ from the adopted act. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 92 (p-d97c3d6c20d33364dec067cd) amends art. 38, § 3septdecies, with the bill's wording (one-third trigger, 50/45/40 pct., 60-hour outplacement, EUR 1,800 to 5,500), and art. 93 (p-d8f1763bcb9bd823c77b0ab5) sets entry into force on 1 January 2024. Current force not certified.","Base text: the consolidated Justel text of the Act of 29 June 1981 is archived as social-security-principles-act-1981; art. 38, § 3septdecies, is read at p-11bd264b6be8df23a357693f and p-be836d663a4f0f15d405a434, with footnote 57 (W 2023-12-22/06, art. 92, in force 1 January 2024), footnote 54 (W 2022-12-26/01, art. 170, in force 9 January 2023, the 25 pct. surcharge) and footnote 40 (W 2017-12-25/01, art. 66, in force 1 January 2018, insertion of the paragraph) in p-42d67396e8f055f754387a38 and p-9ff1001e8a92d80c756ea288. The text does not say which band applies at exactly age 55, 58, 60 or 62 ('na de leeftijd van' versus 'vooraleer de leeftijd ... te hebben bereikt'); that boundary stays unknown. Current force not certified.","Marginal to Flie: a payroll/social-security contribution for workers dispensed from work, not an attendance or site duty.","Correction (Fable review 2026-12-08): the claim says the bill replaces the training condition with a 60-hour outplacement; the cited text replaces it in the fifth paragraph only, and in the eighth paragraph replaces 'de voornoemde opleiding' by 'de outplacementbegeleiding of de opleiding bedoeld in de vorige leden', so training is still referred to as an alternative and is not shown to be removed (`chamber-55-3697-016` `p-9fea8fbb79ea1ef2422f98c7`). The bill also amends only the words of the fourth paragraph's percentages; the consolidated base text (see the LR5 improvement line below) shows they are percentages of the gross quarterly wage by age band.","LR5 improvement 2026-12-11: the earlier limitation said the base text of art. 38, § 3septdecies, was not archived, and the exceptions entry left the effect of the outplacement or training condition unknown. Both reviews of package lp-c91254dc91aaa260640dd71b found the base text archived; the actor, action, conditions, exceptions, timing and quantities now state, from social-security-principles-act-1981 (p-11bd264b6be8df23a357693f, p-be836d663a4f0f15d405a434), the employers concerned, the base (gross quarterly wage), the age bands and minimums, the suspension, notice and pre-28 September 2017 exclusions, that the 60-hour outplacement only reduces the percentage by 40 pct. for four quarters (it does not exempt), the training exemption (cost at least 20 pct. of gross annual wage), the employer's proof duty and the 25 pct. surcharge, and the bill's repeal of paragraphs 9 to 11 (chamber-55-3697-016 p-70b51cb0a05059211c7bbc4d).","LR5 improvement 2026-12-11 (modality): the action no longer says the bill imposes an obligation to follow an outplacement; in the base text the worker's 'verplichting ... een outplacementbegeleiding te volgen' is the condition of the 40 pct. rate reduction (p-be836d663a4f0f15d405a434). Whether and when an employer must offer outplacement under other law is outside this proposition."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-7d91a0aaa46810d50b33aed0","quote":"du même employeur, durant un trimestre complet, ne"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-7d91a0aaa46810d50b33aed0","quote":"que des prestations équivalentes à un tiers de la durée"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-7d91a0aaa46810d50b33aed0","quote":"remplacés par les mots “pour plus de 2/3 de ses pres-"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-7d91a0aaa46810d50b33aed0","quote":"“50 p.c.” , les mots “15 p.c.” sont remplacés par les"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-9fea8fbb79ea1ef2422f98c7","quote":"professionnel de 60 heures correspondant à la valeur"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-9fea8fbb79ea1ef2422f98c7","quote":"d’un douzième de la rémunération annuelle de l’année"},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-9fea8fbb79ea1ef2422f98c7","quote":"valeur minimale de 1.800 euros et une valeur maximale"},{"id":"e8","sourceId":"chamber-55-3697-016","passageId":"p-ee222d321a21945b8e8a4988","quote":"Le présent chapitre entre en vigueur le 1er janvier 2024."},{"id":"e9","sourceId":"social-security-principles-act-1981","passageId":"p-11bd264b6be8df23a357693f","quote":"De werkgevers waarop de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten"},{"id":"e10","sourceId":"social-security-principles-act-1981","passageId":"p-11bd264b6be8df23a357693f","quote":"met uitzondering van de wettelijke volledige schorsingen van de uitvoering van de arbeidsovereenkomst, en in het geval van vrijstelling van prestaties tijdens de periode van opzegging als bedoeld in artikel 37 van de wet van 3 juli 1978"},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-11bd264b6be8df23a357693f","quote":"bij dezelfde werkgever tijdens een volledig kwartaal geen enkele prestatie leveren of prestaties leveren die overeenkomen met minder dan een derde van de wekelijkse arbeidstijd van de voltijdse werknemers van dezelfde categorie in het bedrijf"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"De bijdrage is niet verschuldigd voor de werknemers die in een mechanisme van volledige vrijstelling van prestaties gestapt zijn voor 28 september 2017."},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"Deze is evenmin verschuldigd voor de werknemers die in een mechanisme van volledige vrijstelling van prestaties stappen in toepassing van een collectieve arbeidsovereenkomst van bepaalde duur afgesloten en neergelegd"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"Het percentage van de toepasselijke bijdrage wordt bepaald in functie van de leeftijd van de werknemer op het ogenblik waarop zijn werkgever hem [57 voor meer dan 2/3 van zijn prestaties]57 vrijstelt"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"vooraleer de leeftijd van 55 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57 van het brutokwartaalloon, met een minimum van 300 euro;"},{"id":"e16","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"na de leeftijd van 58 jaar en vooraleer de leeftijd van 60 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57 van het brutokwartaalloon, met een minimum van 300 euro;"},{"id":"e17","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"na de leeftijd van 60 jaar en vooraleer de leeftijd van 62 jaar te hebben bereikt, bedraagt de bijdrage [57 45 pct.]57 van het brutokwartaalloon, met een minimum van 225,60 euro;"},{"id":"e18","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"na de leeftijd van 62 jaar, bedraagt de bijdrage [57 40 pct.]57 van het brutokwartaalloon, met een minimum van 225,60 euro."},{"id":"e19","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"de verplichting had om gedurende de vier eerste kwartalen een outplacementbegeleiding te volgen van 60 uur"},{"id":"e20","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"het bijdragepercentage verminderd met 40 pct. gedurende de betreffende vier kwartalen."},{"id":"e21","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"De werkgever wordt vrijgesteld van de bijdrage bedoeld in het eerste en vierde lid, indien de werknemer gedurende de eerste vier kwartalen van vrijstelling van prestaties daadwerkelijk een opleiding georganiseerd door zijn werkgever, verplicht heeft gevolgd, waarvan de kostprijs tenminste 20 pct. bedraagt van het brutojaarloon waarop hij voor de vrijstelling van prestaties recht had."},{"id":"e22","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"worden verhoogd met 25 pct wanneer de werkgever, conform deze paragraaf, een bijzondere activeringsbijdrage voor minstens 10 pct van zijn werknemers verschuldigd is."},{"id":"e23","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"De werkgever moet het bewijs leveren aan de Algemene Directie van het Toezicht op de Sociale Wetten"},{"id":"e24","sourceId":"chamber-55-3697-016","passageId":"p-70b51cb0a05059211c7bbc4d","quote":"het negende, tiende en elfde lid worden opgeheven."},{"id":"e25","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"na de leeftijd van 55 jaar en vooraleer de leeftijd van 58 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57."},{"id":"e26","sourceId":"social-security-principles-act-1981","passageId":"p-42d67396e8f055f754387a38","quote":"<W 2023-12-22/06, art. 92, 149; Inwerkingtreding : 01-01-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e26"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 38. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3f2939f6-96f3-4e51-894a-1451b3282d8d

- inputSha256: `ffe143426f3702fab472ee9b45e4f60bc1812358e30b28ec6e8501ff8a1fde22`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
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

## lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220

- inputSha256: `6e7e1525c24bda40c4bc318dd58b06c8dd1b5386817fb4e6c8c75c081b5b455a`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-946893e47b54672a0914c1b9 (context), cleaning-attendance-royal-decree-2024/p-95932d6cf94cbe1ff6d35a8d (cited), cleaning-attendance-royal-decree-2024/p-55e01744a8f9f2e5db68f3ca (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220","kind":"deadline","title":"RSZ retains cleaning presence registration data at least 3 years and at most 11 years in case of fraud","actor":{"text":"Rijksdienst voor Sociale Zekerheid (RSZ).","evidenceIds":["e1"]},"action":{"text":"Retain the registration data and guarantee their stability.","evidenceIds":["e1"]},"quantities":[{"text":"At least 3 years; at most 11 years in case of fraud.","evidenceIds":["e1"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Do not transpose this decree to construction sites without a separate instrument.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","This is RSZ's own retention period for its database; it does not set a retention period for an employer's or an app's internal copy.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","Cross-check 2026-12-08: for comparison, the construction-site regime keeps a different RSZ retention: royal-decree-2014-02-11 art. 6 (passage p-63490c14082e0a2dd21008eb) guarantees retention for seven years. Not a conflict: separate regimes.","Note (Fable review 2026-12-08): two retention rules for the same RSZ cleaning database are archived without a cross-reference between them: cleaning-attendance-royal-decree-2024 art. 8 (passage p-95932d6cf94cbe1ff6d35a8d) 'minstens 3 jaar en hoogstens 11 jaar in geval van fraude', and programme-act-2022-12-26 art. 28 (passage p-36a8443e6251bdc6c9a52069) 'een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen' within the controllers' competence. How they combine is not settled by the archived texts. Both concern the government database only."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-95932d6cf94cbe1ff6d35a8d","quote":"De Rijksdienst voor Sociale Zekerheid bewaart de gegevens gedurende minstens 3 jaar en hoogstens 11 jaar in geval van fraude en staat garant voor de stabiliteit ervan."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-214e5dd7-0a62-413c-bd69-45d4d9930a82

- inputSha256: `103ca554c413942a1cfc2b1df1ed9f60a208a76bd8c67fd3fd63a36f736bb192`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (cited), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-214e5dd7-0a62-413c-bd69-45d4d9930a82","kind":"obligation","title":"Cleaning: contracting party must inform its co-contractor contractually of the registration means usable at the workplace","actor":{"text":"Each person referred to in art. 23, 1°, g), 2° and 3° of the Programme Act of 26 December 2022 (as referenced in art. 12).","evidenceIds":["e1"]},"action":{"text":"Inform the co-contractor, by contract, of the types of art. 5 registration means that can be used at the workplace.","evidenceIds":["e1"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","The persons in art. 23, 1°, g), 2° and 3° are defined in the Programme Act, not archived in this source; the quote starts after the reference because the extracted reference contains U+FFFD characters.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-971fc297d1ed247a2000ce8d","quote":"dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa

- inputSha256: `f63ab8d22cbe5cbb50a94771797c07f3a1fa0d97139e3ea59a86eab1c369cef0`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-d766a665bd65894d18c75b62 (context), cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (cited), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa","kind":"obligation","title":"RSZ application to consult cleaning presence data and request rectification with supporting evidence","actor":{"text":"RSZ (provides the application); persons referred to in art. 23 of the Programme Act of 26 December 2022 (consult and request rectification).","evidenceIds":["e1","e3"]},"action":{"text":"RSZ provides a secured application on the social security portal through which employers (art. 23, 2°) consult their own workers' social personal data and natural persons consult their own; persons who find data inaccurate, incomplete or incorrect may request rectification from RSZ and must submit all supporting evidence.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Correction of official registrations happens through RSZ, not by the employer editing data; an internal time record correction in Flie does not change the official registration.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-487602b358727ca124d4c4dc) tells employers to ask RSZ for changes to their own staff's registrations within 30 days of the registration date with the necessary supporting evidence; workers report an error to their employer within 30 days and self-employed persons contact RSZ (passage p-bfa84f645166527572e18812). This source sets no time limit for a rectification request, and no 30-day period was found by search ('30 dagen', 'verbetering') in cleaning-attendance-royal-decree-2024; treat the 30 days as RSZ practice, not law.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c592341104ba9553ccff9876","quote":"Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om:"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c592341104ba9553ccff9876","quote":"in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c592341104ba9553ccff9876","quote":"die vaststellen dat de sociale persoonsgegevens niet op nauwkeurige, volledige of juiste wijze zijn opgeslagen, kunnen een aanvraag tot rechtzetting indienen bij de Rijksdienst voor Sociale Zekerheid."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c592341104ba9553ccff9876","quote":"zullen, ter ondersteuning van hun aanvraag, alle bewijsstukken die in aanmerking kunnen worden genomen, moeten indienen."},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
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

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### annual-holidays-royal-decree-1967 p-580ccf2ae5512c0da658a840 (context by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540)

```text
Art. 62sexies. [1 Voor de berekening van de duur van de aanvullende vakantie, worden beschouwd als. dagen van normale werkelijke arbeid :
1° de dagen arbeidsonderbreking bedoeld in artikel 41, zoals bepaald in de artikelen 42 tot en met 44;
2° de jaarlijkse vakantiedagen bedoeld in artikel 3 alsook de aanvullende vakantiedagen.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 9, 048; Inwerkingtreding : 01-04-2012>
TITEL IV- GEMEENSCHAPPELIJKE BEPALINGEN.
```

### annual-holidays-royal-decree-1967 p-0fb7dea9cf960da2579317a2 (cited by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540)

```text
Art. 63. De paritaire comités kunnen beslissingen treffen omtrent de datum van de vakantie en de eventuele verdeling ervan. De Minister van Sociale Voorzorg moet ten laatste op 31 december van het jaar dat datgene voorafgaat waarin de vakantie moet worden genomen, over deze beslissingen worden ingelicht.
Indien het paritair comité zijn beslissing op genoemde datum niet heeft meegedeeld, mag de ondernemingsraad omtrent ditzelfde object beslissingen treffen. Bij ontstentenis van ondernemingsraad of indien de ondernemingsraad geen beslissing heeft getroffen mogen de regelingen op het vlak van de onderneming getroffen worden tussen de werkgever eendeels en de syndicale afvaardiging anderdeels of bij ontstentenis van deze laatste, de werknemers. Indien op deze verschillende vlakken geen beslissing wordt genomen, worden de regelingen getroffen bij individueel akkoord tussen de werkgever en de werknemer.
```

### annual-holidays-royal-decree-1967 p-1a6b6819cf7134e8e15dd991 (context by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540)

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

### annual-holidays-royal-decree-1967 p-2eab88619d728cb8ad2b025c (context by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540)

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

### annual-holidays-royal-decree-1967 p-9759009819ed6f980576a331 (cited by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540)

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

### annual-holidays-royal-decree-1967 p-91aeb853771936596915b0a6 (context by lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540)

```text
Inhoudstafel
TITEL I- ALGEMENE BEPALINGEN.
```

### annual-holidays-royal-decree-1967 p-4be42df2de7fbf5dae671720 (context by lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f, lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 38. De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt : <KB 1995-05-15/48, art. 4, 019; Inwerkingtreding : 10-12-1995>
1° de normale bezoldiging in overeenkomst met de vakantiedagen;
2° per maand in de loop van het vakantiedienstjaar gepresteerde of daarmede gelijkgestelde dienst, een toeslag die gelijk is aan (1/12 van 92 pct.) van de brutowedde der maand waarin de vakantie ingaat. <KB 2001-06-13/32, art. 4, 032; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-royal-decree-1967 p-b91f1a86835650338c6caeba (cited by lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f)

```text
Art. 38bis.<ingevoegd bij KB 2003-02-18/35, art. 1 ; Inwerkingtreding : 16-03-2003> Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld [1 evenals de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur]1.
----------
(1)<KB 2009-12-30/06, art. 6, 044; Inwerkingtreding : 01-07-2009>
```

### annual-holidays-royal-decree-1967 p-03cfc7f53187f9f1dea30a03 (context by lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f)

```text
Art. 39.De bedienden wier wedde geheel veranderlijk is (provisies, premiën, percenten, kortingen, enz.) hebben per vakantiedag, recht op een vakantiegeld dat gelijk is aan het dagelijks gemiddelde der brutobezoldigingen die verdiend werden gedurende elk der twaalf maanden die de maand waarin de vakantie genomen wordt voorafgaan of in voorkomend geval gedurende het gedeelte van die twaalf maanden dat zij in dienst geweest zijn, eventueel verhoogd met een fictieve wedde voor met effectief gewerkte dagen gelijkgestelde dagen van arbeidsonderbreking.
(Het maximum aantal (dagen) per maand, de met effectieve arbeid gelijkgestelde dagen inbegrepen, wordt vastgesteld op vijfentwintig voor de bedienden die tewerkgesteld zijn in het arbeidsstelsel van zes dagen per week, en op een breuk van vijfentwintig, in verhouding tot het arbeidsstelsel voor de bedienden die tewerkgesteld zijn in een arbeidsstelsel van minder dan zes dagen per week. Voor elke tewerkstelling gedurende een maandgedeelte, wordt rekening gehouden met het aantal (dagen normale werkelijke arbeid) alsook met de dagen van arbeidsonderbreking die met (dagen normale werkelijke arbeid) zijn gelijkgesteld, zonder dat het vastgestelde maximum aantal arbeidsdagen per maand kan worden overschreden.) <KB 1990-03-14/34, art. 1, 012; Inwerkingtreding : 20-05-1990>
De in artikel 38, 2°, bedoelde toeslag, waarop de bedienden bovendien recht hebben, wordt berekend op basis van de gemiddelde maandwedde van dezelfde bezoldigingen.
Ingeval de vakantie gespreid wordt, is de in aanmerking te nemen periode van twaalf maanden die welke de maand voorafgaat waarin de bediende zijn hoofdvakantie neemt.
[1 Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van artikel 38 toegepast en voor het veranderlijk gedeelte de bepalingen van de vorige alinea's van dit artikel onder voorbehoud van andere beschikkingen die bij sectorale collectieve overeenkomst worden getroffen.]1
(Worden eveneens in aanmerking genomen als een veranderlijke wedde in de zin van het eerste lid, de veranderlijke premies waarvan de toekenning gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt, ongeacht de periodiciteit of het ogenblik van de betaling van deze premies.) <KB 1999-04-28/33, art. 1, 030; Inwerkingtreding : 01-12-1998>
----------
(1)<KB 2022-04-24/04, art. 1, 059; Inwerkingtreding : 19-05-2022>
```

### annual-holidays-royal-decree-1967 p-6cd4e6139391e95c7e14a58e (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 2. Onverminderd bijzondere bepalingen die ten aanzien van afzonderlijke bedrijfstakken kunnen genomen worden, wordt de vakantie toegekend en het er bijhorend vakantiegeld uitgekeerd volgens de modaliteiten zoals vastgesteld in dit besluit.
```

### annual-holidays-royal-decree-1967 p-13448e5963882ccc56dcd0a6 (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf, lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 3.De duur van de (wettelijke vakantie) wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking. <KB 2001-06-10/60, art. 10, 034; Inwerkingtreding : 01-01-2003>
Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend. [1 Wat de toepassing betreft van de artikelen betreffende de overdracht van vakantie, laat de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet.]1
----------
(1)<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-cf326c25c4ce9f8c0c8da0e1 (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf, lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 3bis.[3 § 1.]3 [1 De werknemers bedoeld in artikel 17bis van de gecoördineerde wetten genieten van aanvullende vakantie, op voorwaarde :
1° dat een activiteit in dienst van een of meerdere werkgevers wordt aangevat of hervat.
[2 Onder "aanvatten van een activiteit" moet worden verstaan, de situatie van een werknemer die voor het eerst wordt tewerkgesteld bij een of meerdere werkgevers in het algemeen werknemersstelsel, en dat tot wanneer de werknemer 4 weken vakantie heeft kunnen genieten, in verhouding tot zijn arbeidsstelsel op het tijdstip waarop hij zijn vakantiedagen opneemt. De aanvatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze aanvatting heeft plaatsgevonden.]2
Onder " hervatten van een activiteit " moet worden verstaan, iedere activiteit van een werknemer die, vóór het hervatten van de activiteit, bedoeld was in :
- artikel 27, 1°, a) van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
- artikel 100 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994 en de uitvoeringsbesluiten ervan, voor de dagen arbeidsonderbreking die niet gelijkgesteld zijn met dagen normale werkelijke arbeid;
- in de gevallen, voorzien in artikel 46, § 1;
- de schorsing van de uitvoering van de arbeidsovereenkomst in artikel 48 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels heeft genomen;
[4 - artikel 2 van het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan.]4
[2 De hervatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze hervatting heeft plaatsgevonden.]2
2° dat ze werkelijke arbeidsprestaties hebben verricht of een met arbeid gelijkgestelde onderbreking hebben gehad tijdens ten minste drie maanden al dan niet doorlopend gedurende eenzelfde kalenderjaar, bij een of meerdere werkgevers. Deze periode wordt " aanloopperiode " genoemd;
3° dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt.]1
[3 § 2. Wordt beschouwd als een werknemer die een activiteit hervat in de zin van de eerste paragraaf, 1° :
a) de deeltijdse werknemer die overschakelt naar een voltijds arbeidsstelsel tijdens het vakantiejaar;
b) de deeltijdse werknemer die, tijdens het vakantiejaar, zijn arbeidsstelsel verhoogt met ten minste 20 % van een voltijds arbeidsstelsel ten opzichte van het gemiddelde van zijn arbeidsstelsel(s) tijdens het vakantiedienstjaar. Deze regel geldt voor de toegang tot het stelsel van de aanvullende vakantie van de werknemers voor wie de berekening van de duur van de vakantie ten opzichte van zijn arbeidsstelsel tijdens het vakantiedienstjaar leidt tot een tekort van ten minste vier dagen vakantie om aanspraak te kunnen maken op vier weken vakantie.]3
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 1, 048; Inwerkingtreding : 01-04-2012>
(2)<KB 2013-08-30/27, art. 1, 049; Inwerkingtreding : 01-01-2013>
(3)<KB 2013-08-30/27, art. 2, 049; Inwerkingtreding : 01-01-2013>
(4)<KB 2013-08-30/30, art. 1, 050; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-23da641cab9149f5d3e9fb50 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
van 39 tot 47 3
van 20 tot 38 2
van 10 tot 19 1
van 0 tot 9 0
]1
Het totaal aantal normale werkelijke arbeidsdagen en gelijkgestelde dagen, bedoeld in artikel 36, wordt bepaald door de som van de dagen in elke tewerkstellingssituatie tijdens het vakantiedienstjaar, en omgezet in het standaardarbeidsstelsel van vijf dagen per week, vermenigvuldigd met de tewerkstellingsbreuk van de werknemer, volgens volgende formule :
A x 5/R x Q/S
*A : totaal aantal dagen omschreven in artikel 36 voor de in overweging genomen tewerkstellingssituatie;
*R : gemiddeld aantal dagen per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*Q : gemiddeld aantal uren per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*S : gemiddeld aantal uren per week waarin de voltijdse maatman van de werknemer geacht wordt te werken.
De resultaten van de verschillende tewerkstellingssituaties van een vakantiedienstjaar, uitgedrukt in dagen met twee decimalen, worden opgeteld.
Indien een werknemer tijdens éénzelfde vakantiedienstjaar volgens verschillende arbeidsstelsels tewerkgesteld werd, dan wordt enkel het eindresultaat afgerond. In zo'n geval zal er geen rekening gehouden worden met kleinere decimalen dan vijftig. In geval van decimalen, hoger dan of gelijk aan vijftig, zullen ze op basis van de hogere eenheid afgerond worden.
§ 2. De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1.]2.
----------
(1)<KB 2012-06-19/03, art. 2, 048; Inwerkingtreding : onbepaald , dat in werking treedt vanaf het vakantiedienstjaar 2012 - vakantiejaar 2013, wat betreft de vakantie bedoeld in artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers>
(2)<KB 2023-02-08/08, art. 2, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-a3947e53321173d3d4dc5a2c (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 36. <KB 2003-03-12/42, art. 8, 034; Inwerkingtreding : 01-01-2003> Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19, de andere dagen afwezigheid waarvoor een loon verschuldigd is dat in aanmerking genomen wordt voor de berekening van de bijdragen voor de wettelijke vakantie en de dagen wettelijke vakantie, vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de bijkomende vakantie (, de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering). <KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>
Afdeling II- Aanvullende vakantie der jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-2dea5fa6fff1957683c97cf1 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 37. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK IV. - <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> Inzameling van de informatiegegevens.
```

### annual-holidays-royal-decree-1967 p-c896042ce189fc3f784bbadd (context by lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11)

```text
Art. 17. <KB 2001-06-10/60, art. 13, 034; Inwerkingtreding : 01-01-2003> De in artikel 16 opgesomde dagen van arbeidsonderbreking worden, voor de berekening van het bedrag van het vakantiegeld, niet als gelijkgestelde doch als dagen normale werkelijke arbeid behandeld, zo de werkgever verplicht is hun bezoldiging aan te geven voor de berekening van de bijdragen.
```

### annual-holidays-royal-decree-1967 p-60178956327fef8678741b68 (cited by lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11)

```text
Art. 18.<KB 2004-06-22/31, art. 2, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De duur van de gelijkstelling wordt beperkt :
1° bij arbeidsongeval of beroepsziekte die aanleiding geven tot schadeloosstelling :
a) tot de periode van tijdelijke algehele ongeschiktheid;
b) tot de eerste twaalf maanden der periode van tijdelijke gedeeltelijke ongeschiktheid volgend op een tijdelijke algehele ongeschiktheid op voorwaarde dat het erkende percentage van tijdelijke gedeeltelijke ongeschiktheid minstens 66 pct. weze [5 in geval van toepassing van artikel 34 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970 voor wat betreft de beroepsziekten en van artikel 23 van de Arbeidsongevallenwet van 10 april 1971 voor wat betreft de arbeidsongevallen is de voorwaarde van het percentage van tijdelijke gedeeltelijke ongeschiktheid van 66 % niet van toepassing]5;
2° bij ongeval niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ongeval voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
3° bij ziekte niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ziekte voordoet na een werkhervatting waarvan de duur geen veertien dagen bereikt wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
4° bij moederschapsrust of vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 39 van de arbeidswet van 16 maart 1971;
5° in het geval voorzien bij artikel 16, 5° : tot de laatste twaalf maanden van de arbeidsonderbreking. Wat echter de werknemers betreft wier normale diensttijd minder dan twaalf maanden beloopt en die, wegens tuchtredenen, voor een langere termijn onder de wapens worden gehouden, wordt de gelijkstelling beperkt tot de periode die de terugzending naar hun haardstede voorafgaat en die overeenstemt met de normale duur van hun diensttijd;
6° voor de huisarbeiders, in geval van economische werkloosheid, zoals voorzien in artikel 16, 14° : tot de periode waarbij aan de voorwaarden gesteld door artikel 75 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering is voldaan;
7° in geval van borstvoeding zoals voorzien bij artikel 16, 16° : tot de periode waarover de gerechtigde die borstvoeding geeft kan aanspraak maken op de moederschapsuitkering, bedoeld in artikel 219bis, tweede lid van het koninklijk besluit van 3 juli 1996 tot uitvoering van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
8° in geval van vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...) : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30, § 2 (...), van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4; <KB 2006-02-14/39, art. 2, 1°, 041; Inwerkingtreding : 25-07-2004>
(9° in geval van adoptieverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30ter, § 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4.) <KB 2006-02-14/39, art. 2, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 10° in geval van tijdelijke aanpassing van de crisisarbeidsduur : tot de periodes voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
11° in geval van tijdelijke crisismaatregelen voor de aanpassing van het arbeidsvolume : tot de periodes bedoeld bij artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 12° in geval van verlof voor pleegzorg bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30quater van de voormelde wet van 3 juli 1978;]2
[3 13° in geval van borstvoedingspauze zoals voorzien bij artikel 16, 23° : tot de periode voorzien in artikel 6 van de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad, die een recht op borstvoedingspauzes invoert;]3
[6 14° in geval van pleegouderverlof bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30sexies van de voormelde wet van 3 juli 1978.]6
De in artikel 16 opgesomde dagen van arbeidsonderbreking die, overeenkomstig artikel 17, als dagen normale werkelijke arbeid aangezien worden, komen niet in aanmerking voor de toepassing van de beperking van de duur der gelijkstellingen waarvan sprake in onderhavig artikel.
```

### annual-holidays-royal-decree-1967 p-e7f62625578fea8ae7a1b4e5 (cited by lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11)

```text
----------
(1)<KB 2009-12-30/06, art. 3, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 6, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 2, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 2, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>
(6)<KB 2019-12-20/31, art. 2, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b563d7be23efc5f483a5a830 (context by lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11)

```text
Art. 19. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003> § 1.Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :
a) verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat.
De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid of door de Pool der zeelieden ter koopvaardij uitgekeerde wachtgelden genieten.
In de bij artikel 16, 5° bedoelde gevallen, tewerkgesteld zijn onder de binding van een arbeidsovereenkomst of een leercontract tenminste één dag gedurende de periode van 30 dagen voorafgaand aan de gelijkstelbare periode.
b) niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode, en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
(NOTA : Voor de wijziging gebracht door artikel 1 van KB 2003-01-22/35, Inwerkingtreding : 01-01-2002 en deze is voor het eerst van toepassing voor het vakantiedienstjaar 2002, vakantiejaar 2003, zie versie 033 van archiefverwerking)
(Lid 2 opgeheven) <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
§ 2. De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten.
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

### annual-holidays-royal-decree-1967 p-e5672cab91f1014977e01cf8 (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37decies. [1 Artikelen 22, 23, § 3 en § 4, 24, 33 en 34 zijn van toepassing op aanvullende vakantie.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
Afdeling 2. [1 Duur van de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-f3f42e3e4a06e79e0f13e73f (cited by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37undecies. [1 De duur van de aanvullende vakantie van een werknemer wordt bepaald overeenkomstig artikel 35, verminderd met de vakantiedagen bedoeld in artikel 3.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-713efade2b2108166422b111 (cited by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37duodecies. [1 Voor de berekening van de duur van de aanvullende vakantie worden als arbeidsdagen beschouwd :
1° de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;
2° de vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
TITEL III- BEDIENDEN EN LEERLING-BEDIENDEN. <KB 1995-05-15/48, art. 3, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I- Vakantiegeld.
Afdeling I- Gewone vakantie.
```

### annual-holidays-royal-decree-1967 p-9b5b3a3f2ffee5294af38ca8 (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 3ter. [1 In geval van beroepsziekte en arbeidsongeval wordt, voor de berekening van de vakantieduur en het bedrag van het vakantiegeld, rekening gehouden met de niet-gepresteerde daggedeelten.
In geval van ziekte en ongeval, andere dan deze voorzien in het eerste lid, wordt voor de berekening van de vakantieduur en het bedrag van het vakantiegeld rekening gehouden met de niet-gepresteerde daggedeelten in geval van toepassing van artikel 100, § 2, eerste lid van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994.]1
----------
(1)<Ingevoegd bij KB 2018-06-07/05, art. 1, 056; Inwerkingtreding : 01-01-2018>
TITEL II_ ARBEIDERS EN LEERLING-ARBEIDERS. <KB 1995-05-15/48, art. 1, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I_ Bijdragen.
Afdeling I_ Sociaal verzekeringsplichtigen.
```

### annual-holidays-royal-decree-1967 p-ac81728172f63823068fcd1c (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37ter. <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> De informatiegegevens bedoeld bij artikel 37bis, verkregen bij het Rijksregister van de natuurlijke personen en opgetekend op een identificatiefiche toegevoegd aan het persoonlijk dossier of de individuele rekening van een werknemer, hebben bewijskracht tot bewijs van het tegendeel.
Deze identificatiefiche mag gedateerd en ondertekend worden om de herkomst van deze informatiegegevens en de datum van hun bewijskracht te waarmerken.
Wanneer het bevoegd orgaan van de Rijksdienst voor jaarlijkse vakantie of van het bijzonder vakantiefonds beslist om van deze mogelijkheid gebruik te maken, wijst het de personeelsleden aan die gemachtigd zijn tot het aanbrengen van deze waarmerking.
Wanneer het bewijs van het tegendeel, bedoeld in het eerste lid, aanvaard wordt door de Rijksdienst voor jaarlijkse vakantie of het betrokken bijzonder vakantiefonds, delen deze de inhoud van het aldus aanvaarde informatiegegeven, ten titel van inlichting, mee aan het Rijksregister en voegen er de bewijsstukken bij.
```

### annual-holidays-royal-decree-1967 p-0da397854cb62fbaab4e2f97 (cited by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37quater. <Ingevoegd bij KB 1992-12-17/41, art. 4, 015; Inwerkingtreding : 01-10-1993> In alle gevallen waarin overeenkomstig dit besluit het toezenden van stukken of het doen van betalingen op de hoofdverblijfplaats gebeuren, moet gebruik worden gemaakt van het informatiegegeven betreffende de hoofdverblijfplaats bedoeld bij artikel 3, eerste lid, 5°, van de hogergenoemde wet van 8 augustus 1983.
Van deze verplichting kan evenwel afgeweken worden op schriftelijk verzoek van de betrokkene, gericht, naargelang van het geval, aan de Rijksdienst voor jaarlijkse vakantie of aan het betrokken bijzonder vakantiefonds.
HOOFDSTUK V. [1 Aanvullende vakantie]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 4, 048; Inwerkingtreding : 01-04-2012>
Afdeling 1. - [1 Aanvullend vakantiegeld.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-ce43c2d256dfac7a6f19a66a (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37quinquies. [1 Het bedrag van het aanvullend vakantiegeld van de werknemer is gelijk aan 7,69 pct. van de lonen van de periode die recht geeft op aanvullende vakantie gevraagd door de werknemer, eventueel vermeerderd met een fictief loon voor de met dagen normale werkelijke arbeid gelijkgestelde inactiviteitsdagen.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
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

### chamber-55-3697-016 p-05128d434c4b56545bff9048 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 91 Art. 91
Le présent chapitre entre en vigueur le 1er janvier Dit hoofdstuk treedt in werking op 1 januari 2024 en
2024 et s’applique aux réductions du temps de travail geldt voor de arbeidsduurverminderingen ingevoerd
introduites à partir du 1er novembre 2023. vanaf 1 november 2023.
CHAPITRE 3 HOOFDSTUK 3
Cotisation d’activation Activeringsbijdrage
```

### chamber-55-3697-016 p-7d91a0aaa46810d50b33aed0 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 92 Art. 92
À l’article 38, § 3septdecies, de la loi du 29 juin 1981 In artikel 38, § 3septdecies, van de wet van 29 juni
établissant les principes généraux de la sécurité sociale 1981 houdende de algemene beginselen van de sociale
des travailleurs salariés, inséré par la loi du 25 décembre zekerheid voor werknemers, ingevoegd bij de wet van
2017, et modifié en dernier lieu par la loi du 26 décembre 25 december 2017, en laatst gewijzigd bij de wet van
2022, les modifications suivantes sont apportées: 26 december 2022, worden de volgende wijzigingen
aangebracht:
a) à l’alinéa 1er, les mots “qui ne fournissent aucune a) in het eerste lid, worden de woorden “geen enkele
prestation durant un trimestre complet auprès du même prestatie leveren tijdens een volledig kwartaal bij dezelfde
employeur” sont remplacés par les mots “qui, auprès werkgever” vervangen door de woorden “bij dezelfde
du même employeur, durant un trimestre complet, ne werkgever tijdens een volledig kwartaal geen enkele
fournissent aucune prestation ou qui fournissent moins prestatie leveren of prestaties leveren die overeenkomen
que des prestations équivalentes à un tiers de la durée met minder dan een derde van de wekelijkse arbeidstijd
hebdomadaire de travail des travailleurs à temps plein van de voltijdse werknemers van dezelfde categorie in
de la même catégorie dans l’entreprise”; het bedrijf”;
b) à l’alinéa 4, les mots “de toute prestation” sont b) in het vierde lid, worden de woorden “van elke
remplacés par les mots “pour plus de 2/3 de ses pres- prestatie” vervangen door de woorden “voor meer dan
tations”, les mots “20 p.c.” sont remplacés par les mots 2/3 van zijn prestaties”, worden de woorden “20 pct.”
“50 p.c.” , les mots “15 p.c.” sont remplacés par les telkens vervangen door de woorden “50 pct.”, worden
mots “45 p.c.” et les mots “10 p.c.” sont remplacés par de woorden “15 pct.” vervangen door de woorden “45
```

### chamber-55-3697-016 p-9fea8fbb79ea1ef2422f98c7 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
les mots “40 p.c.”; pct.” en worden de woorden “10 pct.” vervangen door
de woorden “40 pct.”;
c) à l’alinéa 5, les mots “a eu l’obligation de suivre c) in het vijfde lid, worden de woorden “de verplichting
une formation organisée par son employeur d’au moins had om een opleiding te volgen die georganiseerd wordt
15 jours sur une période de quatre trimestres consécutifs” door zijn werkgever voor tenminste 15 dagen gedurende
sont remplacés par les mots “a eu l’obligation de suivre, een periode van vier opeenvolgende kwartalen” vervan-
pendant les quatre premiers trimestres, un reclassement gen door de woorden “de verplichting had om gedurende
professionnel de 60 heures correspondant à la valeur de vier eerste kwartalen een outplacementbegeleiding
d’un douzième de la rémunération annuelle de l’année te volgen van 60 uur overeenkomend met de waarde
civile qui précède la dispense de prestations, avec une van een twaalfde van de jaarlijkse bezoldiging voor het
valeur minimale de 1.800 euros et une valeur maximale kalenderjaar voorafgaand aan de vrijstelling van presta-
de 5.500 euros, et qui répond aux critères de qualité ties en met een minimumwaarde van 1.800 euro en een
visés à l’article 11/4 de la loi du 5 septembre 2001 visant maximumwaarde van 5.500 euro, en die beantwoordt
à améliorer le taux d’emploi des travailleurs”; aan de kwaliteitscriteria, bepaald in artikel 11/4 van de
wet van 5 september 2001 tot verbetering van de werk-
gelegenheidsgraad van de werknemers”;
d) à l’alinéa 8, les mots “la formation précitée” sont d) in het achtste lid, worden de woorden “de voor-
remplacés par les mots “le reclassement professionnel noemde opleiding” vervangen door de woorden “de
ou la formation visés aux alinéas précédents”; outplacementbegeleiding of de opleiding bedoeld in
de vorige leden”;
```

### chamber-55-3697-016 p-70b51cb0a05059211c7bbc4d (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
66 DOC 55 3697/016
e) les alinéas 9, 10 et 11 sont abrogés. e) het negende, tiende en elfde lid worden opgeheven.
```

### chamber-55-3697-016 p-ee222d321a21945b8e8a4988 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 93 Art. 93
Le présent chapitre entre en vigueur le 1er janvier 2024. Dit hoofdstuk treedt in werking op 1 januari 2024.
CHAPITRE 4 HOOFDSTUK 4
Prêt sans intérêt du Fonds Renteloze lening vanwege het Fonds
d’indemnisation des travailleurs licenciés tot vergoeding van de in geval van sluiting
en cas de fermeture d’entreprises van ondernemingen ontslagen werknemers
```

### chamber-55-3697-016 p-b7f68764a6cb12630203d8d9 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 94 Art. 94
Les dispositions suivantes ont pour objectif de garan- De hierna volgende bepalingen hebben als doel om
tir que l’Office national des vacances annuelles peut te garanderen dat de Rijksdienst voor jaarlijkse vakantie
continuer à remplir ses missions. zijn opdrachten kan blijven vervullen.
```

### social-security-principles-act-1981 p-9d2485f5ca3b0b705ec05ed7 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
6° pensioendoelstelling : het basisbedrag vermenigvuldigd met de loopbaanbreuk die rekening houdt met de reeds gepresteerde loopbaan als werknemer en zelfstandige.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de term "loopbaanjaar" definiëren.
C. De pensioeninstellingen delen aan de vzw SIGeDIS de gegevens mee op basis waarvan de inningsgrondslag voor de bijzondere bijdrage kan worden vastgesteld krachtens artikel 5 van het koninklijk besluit van 25 april 2007 tot uitvoering van artikel 306 van de programmawet (I) van 27 december 2006, uiterlijk op 31 augustus van elk bijdragejaar.
Opdat de pensioeninstellingen de hiervoor vermelde gegevens aan de vzw SIGeDIS zouden kunnen meedelen, bezorgen de inrichters aan de pensioeninstellingen, uiterlijk op 28 februari van elk bijdragejaar de lijst met de werknemers die waren aangesloten bij de pensioentoezegging tijdens het jaar dat aan het bijdragejaar voorafgaat, de identificatienummers van de sociale zekerheid (INSZ) van de werknemers, evenals het ondernemingsnummer van de Kruispuntbank van ondernemingen (KBO) van de inrichter.
De referentiebedragen voor de bepaling van het basisbedrag en van het wettelijk pensioen worden voor elk bijdragejaar vastgesteld door de bevoegde pensioendiensten en door hen ten laatste op 31 augustus van elk bijdragejaar meegedeeld aan de vzw SIGeDIS.
De gegevens betreffende het aantal reeds gepresteerde loopbaanjaren en de verworven reserves of de reserves worden voor elk bijdragejaar vastgesteld door de vzw SIGeDIS.
De vzw SIGeDIS deelt, uiterlijk op 31 oktober van elk bijdragejaar, aan de inrichters de nodige gegevens mee voor de berekening en betaling van de bijzondere bijdrage.
De vzw SIGeDIS stelt de gegevens die ze ontvangt ter beschikking van de inningsinstellingen op basis van de instructies die deze haar geven.
D. Deze bijzondere bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, in het bijzonder wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd bij betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instellingen belast met de inning en de invordering van de bijdragen.
E. Deze bijzondere bijdrage wordt geïnd door de bevoegde inningsinstelling.
F. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels van de inning en de invordering van deze bijzondere bijdrage bepalen.
G. De opbrengst van de bijdrage wordt door de inningsinstelling gestort aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]42
[21 § 3quaterdecies. [52 ...]52]21
[10 § 3quindecies.
De werkgever is een bijzondere compenserende bijdrage verschuldigd op de verbrekingsvergoeding van de werknemer, zoals bedoeld in artikel 19, § 2, 2°, a) en d), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders [29 ...]29. Enkel dit deel van de vergoeding wordt bedoeld dat is opgebouwd op basis van de geleverde prestaties vanaf 1 januari 2014.
Deze bijdrage bedraagt 1 % op de voormelde verbrekingsvergoeding ten laste van de werkgever voor werknemers met een jaarloon tussen [51 50.166 euro en 61.436 euro]51.
Ze bedraagt 2 % op de voormelde verbrekingsvergoeding ten laste van de werkgever voor werknemers met een jaarloon tussen [51 61.437 euro en 72.706 euro]51.
Ze bedraagt 3 % op de voormelde verbrekingsvergoeding ten laste van de werkgever voor werknemers met een jaarloon hoger dan [51 72.706 euro]51.
Het jaarloon wordt berekend op basis van de loon- en prestatiegegevens van het laatste kwartaal waarin prestaties werden aangegeven volgens de volgende formule :
Voor voltijdse werknemers :
```

### social-security-principles-act-1981 p-11bd264b6be8df23a357693f (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
(A/B)*260
Voor deeltijdse werknemers :
((A/C)*D/5)*260
Waarbij :
A = bedrag van het loon
B = aantal dagen
C = aantal uren
D = aantal uren van de maatpersoon/week.
Voor werknemers voor wie het vakantiegeld wordt uitbetaald door een vakantiekas wordt A vermenigvuldigd met 1,08.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat moet worden verstaan onder loon, dagen en uren, rekening houdend met de codificatie die wordt gebruikt door de instelling bevoegd voor de inning van de socialezekerheidsbijdragen [51 ; Hij kan op dezelfde manier de bedragen van de jaarlonen opgenomen in deze paragraaf aanpassen, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van Sluiting van Ondernemingen ontslagen werknemers (FSO)]51.
Deze bijzondere bijdrage wordt geïnd door de bevoegde inningsinstelling. De opbrengst van deze bijdrage is bestemd voor het Fonds voor sluiting van ondernemingen.
Deze bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, inzonderheid wat betreft de termijn inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling, belast met de inning en invordering van de bijdragen.]10
[30 § 3sexdecies.
De werkgever is een bijzondere bijdrage van [58 28 %]58 verschuldigd op het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken en op het flexivakantiegeld als bedoeld in artikel 3,6°, van dezelfde wet.
De bijzondere bijdrage als bedoeld in het eerste lid wordt door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft [58 ...]58 de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid zijn van toepassing.
[58 Wat betreft de aangifte met verantwoording van de bijdragen gelden de termijnen bepaald in artikel 21/1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]58
De opbrengst van de bijzondere bijdragen bedoeld in het eerste lid wordt overgemaakt aan de RSZ-Globaal Beheer als bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]30
[40 § 3septdecies.
De werkgevers waarop de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités van toepassing is, en de autonome overheidsbedrijven bedoeld in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven zijn onder de hierna vermelde voorwaarden een bijzondere activeringsbijdrage verschuldigd, die bestemd is voor het Globaal Beheer, voor hun werknemers die [57 bij dezelfde werkgever tijdens een volledig kwartaal geen enkele prestatie leveren of prestaties leveren die overeenkomen met minder dan een derde van de wekelijkse arbeidstijd van de voltijdse werknemers van dezelfde categorie in het bedrijf]57, met uitzondering van de wettelijke volledige schorsingen van de uitvoering van de arbeidsovereenkomst, en in het geval van vrijstelling van prestaties tijdens de periode van opzegging als bedoeld in artikel 37 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### social-security-principles-act-1981 p-be836d663a4f0f15d405a434 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962; excerpt; retrieve the complete passage with source.passages)

```text
De bijdrage is niet verschuldigd voor de werknemers die in een mechanisme van volledige vrijstelling van prestaties gestapt zijn voor 28 september 2017.
Deze is evenmin verschuldigd voor de werknemers die in een mechanisme van volledige vrijstelling van prestaties stappen in toepassing van een collectieve arbeidsovereenkomst van bepaalde duur afgesloten en neergelegd op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg vóór 28 september 2017, of in het geval van de overheidsbedrijven in toepassing van een regeling afgesloten in het paritair comité in de zin van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven vóór 28 september 2017.
Het percentage van de toepasselijke bijdrage wordt bepaald in functie van de leeftijd van de werknemer op het ogenblik waarop zijn werkgever hem [57 voor meer dan 2/3 van zijn prestaties]57 vrijstelt, en deze wordt als volgt berekend :
- voor de werknemers die van prestaties vrijgesteld zijn vooraleer de leeftijd van 55 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57 van het brutokwartaalloon, met een minimum van 300 euro;
- voor de werknemers die van prestaties vrijgesteld zijn na de leeftijd van 55 jaar en vooraleer de leeftijd van 58 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57. van het brutokwartaalloon, met een minimum van 300 euro;
- voor de werknemers die van prestaties vrijgesteld zijn na de leeftijd van 58 jaar en vooraleer de leeftijd van 60 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57 van het brutokwartaalloon, met een minimum van 300 euro;
- voor de werknemers die van prestaties vrijgesteld zijn na de leeftijd van 60 jaar en vooraleer de leeftijd van 62 jaar te hebben bereikt, bedraagt de bijdrage [57 45 pct.]57 van het brutokwartaalloon, met een minimum van 225,60 euro;
- voor de werknemers die van prestaties vrijgesteld zijn na de leeftijd van 62 jaar, bedraagt de bijdrage [57 40 pct.]57 van het brutokwartaalloon, met een minimum van 225,60 euro.
In afwijking van het voorgaande lid, wordt, indien de werknemer gedurende de periode van vrijstelling van prestaties [57 de verplichting had om gedurende de vier eerste kwartalen een outplacementbegeleiding te volgen van 60 uur overeenkomend met de waarde van een twaalfde van de jaarlijkse bezoldiging voor het kalenderjaar voorafgaand aan de vrijstelling van prestaties en met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro, en die beantwoordt aan de kwaliteitscriteria, bepaald in artikel 11/4 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers]57, het bijdragepercentage verminderd met 40 pct. gedurende de betreffende vier kwartalen.
De werkgever wordt vrijgesteld van de bijdrage bedoeld in het eerste en vierde lid, indien de werknemer gedurende de eerste vier kwartalen van vrijstelling van prestaties daadwerkelijk een opleiding georganiseerd door zijn werkgever, verplicht heeft gevolgd, waarvan de kostprijs tenminste 20 pct. bedraagt van het brutojaarloon waarop hij voor de vrijstelling van prestaties recht had.
Alle opleidingen worden in aanmerking genomen zoals bedoeld in de artikelen 9, a) en b), en 17 van de wet van 5 maart 2017 betreffende werkbaar en wendbaar werk, evenals de initiële beroepsopleiding.
De werkgever moet het bewijs leveren aan de Algemene Directie van het Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg dat de betreffende werknemer [57 de outplacementbegeleiding of de opleiding bedoeld in de vorige leden]57 daadwerkelijk heeft gevolgd. Een maal per jaar stelt deze dienst de Rijksdienst voor Sociale Zekerheid hiervan in kennis overeenkomstig de modaliteiten te bepalen door de betrokken administraties.
[57 ...]57
[54 De bijzondere activeringsbijdragen bedoeld in deze paragraaf, worden verhoogd met 25 pct wanneer de werkgever, conform deze paragraaf, een bijzondere activeringsbijdrage voor minstens 10 pct van zijn werknemers verschuldigd is.]54
De bepalingen van de algemene regeling van de sociale zekerheid der werknemers als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en in de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.]40
[41 § 3octdecies.
Op het bedrag van de mobiliteitsvergoeding, toegekend overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, is de werkgever een solidariteitsbijdrage verschuldigd.
Het bedrag van deze bijdrage is gelijk aan het bedrag van de solidariteitsbijdrage verschuldigd voor het voertuig, met toepassing van § 3quater,[44 dat de werknemer ter beschikking heeft of waarop de werknemer volgens het bedrijfswagenbeleid bij de werkgever aanspraak kan maken, voor de maand onmiddellijk voorafgaand aan de maand waarin de mobiliteitsvergoeding wordt toegekend]44, en dit voor de volledige duur dat de mobiliteitsvergoeding wordt toegekend met toepassing van de wet van 30 maart 2018 betreffende de invoering va
[... 578 characters after]
```

### social-security-principles-act-1981 p-314ac3c57ec1927ffae9b5a3 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
[43 § 3novodecies.
Op het saldo van het mobiliteitsbudget dat, overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, ter beschikking wordt gesteld van de werknemer en wordt uitbetaald in geld, is de werknemer een bijzondere bijdrage verschuldigd van 38,07 pct.
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.]43
[46 § 3vicies.[56 ...]56]46
[53 § 3vicies semel. A. Vanaf 1 januari 2023 wordt een responsabiliseringsbijdrage ingesteld wanneer uitzendkrachten te vaak worden aangeworven via opeenvolgende contracten voor uitzendarbeid van zeer korte duur.
Deze responsabiliseringsbijdrage is niet van toepassing op uitzendkrachten die een rustpensioen of overlevingspensioen genieten, op een flexi-job en op gelegenheidswerknemers bij een gebruiker die behoort tot het paritaire comité voor de landbouw (PC 144), voor het tuinbouwbedrijf (PC 145) en voor het hotelbedrijf (PC 302).
B. Voor de toepassing van de huidige bepaling wordt verstaan onder:
1° de wet van 24 juli 1987: de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° opeenvolgende contracten voor uitzendarbeid van zeer korte duur: de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen;
3° gebruiker: de persoon bij wie een uitzendkracht in de zin van artikel 7, eerste lid, 3°, van de wet van 24 juli 1987 ter beschikking wordt gesteld in het kader van een contract voor uitzendarbeid zoals bedoeld in artikel 7, eerste lid, 2°, van de wet van 24 juli 1987;
4° uitzendbureau: het uitzendbureau bedoeld in artikel 7, eerste lid, 1°, van de wet van 24 juli 1987.
C. De responsabiliseringsbijdrage wordt per periode van zes maanden berekend op basis van de frequentie van de opeenvolgende contracten voor uitzendarbeid van zeer korte duur tussen dezelfde uitzendkracht en hetzelfde uitzendbureau voor tewerkstelling bij dezelfde gebruiker. Het bedrag van de responsabiliseringsbijdrage wordt als volgt vastgesteld:
- 10 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 40 maar kleiner dan of gelijk aan 59 opeenvolgende dagcontracten voor uitzendarbeid;
- 15 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 60 maar kleiner dan of gelijk aan 79 opeenvolgende dagcontracten voor uitzendarbeid;
- 30 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 80 maar kleiner dan of gelijk aan 99 opeenvolgende dagcontracten voor uitzendarbeid;
- 40 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 100 opeenvolgende dagcontracten voor uitzendarbeid.
D. De berekeningsperioden lopen van 1 januari tot en met 30 juni van het kalenderjaar, en van 1 juli tot en met 31 december van hetzelfde kalenderjaar.
E. De Rijksdienst voor Sociale Zekerheid stelt het bedrag van de responsabiliseringsbijdrage vast en int deze bij de gebruikers.
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-42d67396e8f055f754387a38 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
(54)<W 2022-12-26/01, art. 170, 145; Inwerkingtreding : 09-01-2023>
(55)<W 2023-05-24/01, art. 2, 147; Inwerkingtreding : 01-05-2023>
(56)<W 2023-11-05/04, art. 1, 148; Inwerkingtreding : 03-12-2023>
(57)<W 2023-12-22/06, art. 92, 149; Inwerkingtreding : 01-01-2024>
(58)<W 2023-12-22/06, art. 181, 149; Inwerkingtreding : 01-01-2024>
(59)<W 2024-05-15/19, art. 142, 151; Inwerkingtreding : 01-04-2025>
(60)<W 2025-07-18/06, art. 81, 152; Inwerkingtreding : 01-07-2025>
(61)<W 2025-12-18/06, art. 146, 153; Inwerkingtreding : 01-07-2025>
(62)<W 2026-05-30/01, art. 73, 154; Inwerkingtreding : 01-06-2026>
(63)<W 2026-05-30/01, art. 109, 154; Inwerkingtreding : 01-07-2026>
```

### social-security-principles-act-1981 p-257daa01d24597abbcc89922 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 38bis. (Opgeheven) <W 1992-06-26/30, art. 14, 023; Inwerkingtreding : 01-07-1992>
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

### cleaning-attendance-royal-decree-2024 p-946893e47b54672a0914c1b9 (cited by lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 7. Bij ontvangst van de in de artikelen 9 en 10 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt de Rijksdienst voor Sociale Zekerheid een ontvangstbewijs naar het registratieapparaat indien dit apparaat in die mogelijkheid voorziet.
```

### cleaning-attendance-royal-decree-2024 p-95932d6cf94cbe1ff6d35a8d (cited by lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 8. De Rijksdienst voor Sociale Zekerheid bewaart de gegevens gedurende minstens 3 jaar en hoogstens 11 jaar in geval van fraude en staat garant voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-55e01744a8f9f2e5db68f3ca (context by lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220)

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

### cleaning-attendance-royal-decree-2024 p-930ded451a7a0f02c3f5c921 (context by lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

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

### cleaning-attendance-royal-decree-2024 p-dbf311161c031ea68e7eb3f6 (cited by lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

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

### cleaning-attendance-royal-decree-2024 p-5818f45a79f5b339e9ffdf82 (context by lk-18eb0da5-0bed-40c7-bf5d-0eec2917f220, lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Inhoudstafel
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-c592341104ba9553ccff9876 (cited by lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d)

```text
Art. 11. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om:
1° de in artikel 23, 2°, van de programmawet van 26 december 2022 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 23 van de programmawet van 26 december 2022 bedoelde natuurlijke personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die vaststellen dat de sociale persoonsgegevens niet op nauwkeurige, volledige of juiste wijze zijn opgeslagen, kunnen een aanvraag tot rechtzetting indienen bij de Rijksdienst voor Sociale Zekerheid.
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die hun recht tot rechtzetting uitoefenen, zullen, ter ondersteuning van hun aanvraag, alle bewijsstukken die in aanmerking kunnen worden genomen, moeten indienen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK IV. - Uitvoering van artikel 37, vijfde lid, van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (cited by lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (context by lk-214e5dd7-0a62-413c-bd69-45d4d9930a82, lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-d766a665bd65894d18c75b62 (context by lk-2d4c65ed-750d-49fe-bc61-5cb40f2d9efa)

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

### cleaning-attendance-royal-decree-2024 p-273e8ffee38d7aad92867bb5 (context by lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d)

```text
Art. 4. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens bedoeld in artikelen 9 en 10 mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Beleid en Ondersteuning.
De gegevens met betrekking tot het tijdstip van de elektronische registraties kunnen worden uitgevoerd via meerdere interactieve elektronische applicaties die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes van een bepaalde persoon.
```

### cleaning-attendance-royal-decree-2024 p-598e2e53e1da91a14f50da5c (cited by lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d, lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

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

