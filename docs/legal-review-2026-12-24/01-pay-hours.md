# Pay and working time: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Reviewed on 24 December 2026, at repository commit be1a31a1. An AI reading, not legal advice.
"Agreement" means a collective agreement of joint committee 124. `nl:`, `fr:` and `en:` mean
`frontend/src/app/i18n/messages.pages.{nl,fr,en}.ts`.
Result: 3 HIGH, 4 MEDIUM, 7 LOW findings.

## 1. What was checked

| Ticket | Rule | Result |
|---|---|---|
| BC5 | Pay at least twice a month, at most 16 days apart, not for office staff (Act of 12 April 1965, art. 9) | OK |
| BC5 | Travel allowance from 10 km, drivers of staff from the first km (156421, arts. 4 to 6) | OK |
| BC5 | Mobility day from 28,500 km since 2026; how the year is counted (198496, art. 5) | OK |
| BC5 | Registration number of the 2026 travel agreement | FAULT, 01-F8 |
| BC5 | Payroll file: minutes above 8 h, above 40 h, on Saturday, Sunday and holidays | NOT CHECKED beyond a quick look |
| BC5 | Bad-weather columns against the 2001 decree; pay days in sector agreements | NOT CHECKED |
| BC12 | Replacement days 2027 and 2028, default rule, notice by 14 December | OK |
| BC12 | Rest days of the royal decree, 2027 and 2028 | OK |
| BC12 | Rest days in 2026 | FAULT, 01-F1 |
| BC12 | Extra rest days of the agreement, 2027 | FAULT, 01-F2 |
| BC12 | Extra rest days of the agreement, 2028; from when the agreement binds | OK |
| BC12 | Building holiday: Flie sets no dates and no saved text does | OK |
| BC22 | Limits 8/40, 11/50, 12/56; 11 hours of rest; break after 6 hours; night 20:00 to 06:00 | OK |
| BC22 | Voluntary overtime, 360 hours since 1 April 2026 | OK |
| BC22 | Royal decree no. 213, art. 7: 180 and 130 hours, 1.5 hours a day, Saturday 96 hours | OK |
| BC22 | Notice under the Act of 6 April 1960 and its decree | OK |
| BC22 | Catch-up rest for Sunday (6 days) and holiday (6 weeks) work: the periods | OK |
| BC22 | Catch-up rest: what a half day is | FAULT, 01-F10 |
| BC22 | Work on sector rest days and its catch-up rest | FAULT, 01-F4 |
| BC22 | Whether the 06:00 to 19:00 sector window still has force since 1 June 2026 | UNSURE, question 6 |
| BC29 | Scope of PC 124, wood, metal, electricians, bad-weather list | OK |
| BC29 | Cleaning committee | OK on the general scope; its exclusion of building work was only partly read |
| BC29 | PC 200 agreements 192922 and 202739, and the 1974 decree | NOT CHECKED |
| BC30 | Dates of the 22 shipped agreements against the FPS register of 24 December 2026 | OK |
| BC30 | When an agreement binds (Act of 5 December 1968, arts. 19, 26, 31, 32), including the written exception | OK |
| BC30 | What lapses on 31 December 2026 | OK in the shipped list; pages out of date, 01-F11 |
| BC35 | Supplements (123049), 50% ceiling, tools, clothing, meal vouchers | OK |
| BC35 | Categories: periods, foreman +20%, only the employer decides | OK |
| BC35 | Truck drivers | FAULT, 01-F3 |
| BC35 | Crew leader's minimum | FAULT, 01-F7 |
| BC35 | Lodging and board amounts | FAULT from 1 January 2027, 01-F6 |
| BC35 | Minimum wages from 1 January 2027 | UNSURE: not published. Flie shows no hourly minimum |
| BC41 | Hours in the work rules, change procedure, 24-hour notice (Act of 8 April 1965, arts. 6, 11, 12, 14) | OK |
| BC41 | Letters and printed forms made from the work rules | NOT CHECKED |
| BC51 | Team of two without students and learners, manager counts, one third, 18%, 97% in 2027 | OK |
| BC51 | Columns of the monthly list | FAULT, 01-F5 |
| BC51 | Minimum hourly wage of EUR 17.64 for 2026 | OK; 2027 not published, 01-F13 |
| BC51 | The Antwerp judgment of 6 May 2025 that Flie cites | NOT CHECKED in full |

Languages: the numbers in 565 messages of these tickets were compared by script across NL, FR and
EN. No difference in substance. The rules in the findings were also read in all three languages.

## 2. Findings

### 01-F1 HIGH (urgent): Flie names no sector rest day in 2026, not even 28 to 31 December 2026

- Where: `frontend/src/app/shared/replacement-days.ts:185` and `:200`, used in
  `frontend/src/app/pages/calendar.ts:483-484`; texts nl:2470, fr:2495, en:2425.
- Flie says it suggests "de gepubliceerde rustdagen van de bouw". Its two lists hold only 2027 and
  2028. For 2026 it offers nothing and does not say that anything is missing.
- The texts: the royal decree of 18 May 2022, art. 5, as replaced by the royal decree of
  19 December 2025 (`pc124-rest-days-royal-decree-2025-12-19`): "hebben in 2026 recht op zes
  rustdagen": 2 January, 15 May, 21, 22, 23 and 24 December. The agreement of 28 October 2025
  (`pc124-cao-2025-10-28-rest-days-2026`) adds 28, 29, 30 and 31 December 2026 in regime A and in
  regime B alike. It is binding by the royal decree of 5 March 2026
  (`pc124-rest-days-cao-binding-2026-03-05`). The base agreement (`pc124-cao-2022-02-10-rest-days`,
  art. 3): "Het is verboden de bij artikel 1 bedoelde arbeiders gedurende de bij artikel 2
  bepaalde rustdagen tewerk te stellen", with exceptions.
- Why it matters: someone planning next week in Flie gets no warning on four forbidden days.
- Tried to disprove: the regime is no reason for silence, since both regimes list 28 to 31 December.
  The 2026 dates are in ADR 0024 line 53 and `docs/legal-sources.md:1778`, but not in the app. The
  intro does tell users to add other days themselves, which softens the fault.
- Smallest correction: add 2026-12-21 to 24 to the decree list and 2026-12-28 to 31 to the agreement
  list, each with its own 2026 source. The current source lines name the 2027-2028 texts only.
- Confidence: high.

### 01-F2 HIGH: Flie does not say that six more rest days exist in 2027

- Where: `frontend/src/app/shared/replacement-days.ts:197-202`; same texts and page as F1.
- Flie, in a code comment only: "The 2027 days depend on the company's regime (art. 3) and are not
  suggested." The user sees six decree days for 2027 and nothing about the other six.
- The text (`pc124-cao-2026-07-02-rest-days`, 200903/CO/124, art. 3): regime A, 30 and 31 March 2027;
  regime B, 4 and 5 May 2027; both, 28, 29, 30 and 31 December 2027. Regime A is the default for the
  Flemish Region and the German-speaking municipalities, regime B for the Walloon Region. Brussels
  companies choose (art. 5). Art. 7: "Het is verboden de bij artikel 1 bedoelde arbeiders gedurende
  de rustdagen bepaald bij de artikelen 3 en 6 tewerk te stellen." Exceptions: a usual peak period,
  customer service at building-material dealers without transport, and Labour Act art. 12.
- Tried to disprove: no royal decree binds it yet, but Flie's own comment says it binds the other
  employers from 1 November 2026. A search of the code and texts found no mention of regimes.
- Smallest correction: offer 28 to 31 December 2027 to everyone. Show both spring pairs with the
  region rule and let the administrator pick one.
- Confidence: high.

### 01-F3 HIGH: truck drivers may be put in too low a category

- Where: `wageCategories.hint.II-A` nl:5714, fr:5760, en:5610, and `wageCategories.hint.III`
  nl:5716, fr:5762, en:5612.
- Flie, II-A: "ook chauffeurs van voertuigen met een laadvermogen onder 18 ton (art. 7)". Its hint
  for category III does not mention drivers.
- The text (`pc124-cao-2014-06-12-worker-categories`, 123570/CO/124, art. 8): "De bestuurders van
  motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders
  van de categorie III. De bestuurders van de andere vrachtwagens worden eveneens gelijkgesteld met
  arbeiders van de categorie III als zij ten minste 3 jaren ervaring hebben."
- Why it matters: a driver under 18 tonnes with three years of experience belongs in III, not II-A.
  The minimum is EUR 21.254 instead of EUR 20.984 an hour since 1 October 2026 (FPS wage database).
- Tried to disprove: the amendments of 2019, 2020 and 2022 do not remove this sentence.
- Smallest correction: II-A, add "met minder dan drie jaar ervaring". III, add "ook chauffeurs vanaf
  18 ton, en vrachtwagenchauffeurs met minstens drie jaar ervaring".
- Confidence: high.

### 01-F4 MEDIUM: no rule shown for work on a sector rest day

- Where: nl:2461 and nl:2463, "Je kunt toch een shift plannen"; `frontend/src/app/shared/catch-up-ledger.ts`
  covers only Sunday and holiday work.
- The texts: royal decree no. 213 forbids work on its rest days with exceptions (art. 3) and gives
  catch-up rest within six weeks (art. 4). Agreement 200903, art. 8: catch-up rest "Binnen 7 maanden"
  for a peak period, "Binnen 6 weken" in the other two cases.
- Why they differ: the plan treats these days like any company day off, and the rest due is not listed.
- Smallest correction: on a day recorded as a sector rest day, say that work is forbidden except in
  the listed cases, and give the catch-up period. The ledger can follow later.
- Confidence: high on the rule, medium on the severity.

### 01-F5 MEDIUM: the team-work list lacks a required figure

- Where: `frontend/src/app/shared/team-work.ts:308-316`, one column `suspended_paid_hours`;
  nl:8669-8671 for the one-third test.
- The text (`itc-royal-decree-annex-iiiter-income-2027`, point V/3) asks for two figures: the paid
  suspended hours in which the worker "werken in onroerende staat op locatie zou hebben verricht",
  and "het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar
  waarvoor het loon wordt doorbetaald". It also asks for "de volledige identiteit".
- Why they differ: one column cannot hold both figures. Flie's one-third result uses recorded hours
  only, while the law counts paid suspended hours too (Income Tax Code, art. 275/5, § 5). A result
  near one third can therefore change. Flie does label it "geregistreerde uren".
- Smallest correction: split the column in two, and add one sentence that paid absence can change
  the one-third result.
- Confidence: high on the columns.

### 01-F6 MEDIUM: lodging and board amounts may be out of date from 1 January 2027

- Where: `allowances.kit.lodging` nl:6464, fr:6521, en:6345: EUR 16.9503 and EUR 35.4838, "bedragen
  vanaf 1 oktober 2026, elk kwartaal geïndexeerd".
- The text (`pc124-cao-binding-2015-04-10-working-conditions-123026`, art. 5): the amounts "worden bij
  het begin van elk kwartaal aangepast", unless the change stays below EUR 0.02 or EUR 0.05.
- The FPS wage database, asked for 1 January 2027 on 24 December 2026, still shows the October
  edition. The new amounts are UNKNOWN.
- Smallest correction: from 1 January 2027 say that these are the amounts of the last quarter of
  2026 and link to the database, until the new ones are read.
- Confidence: high that the date passes, UNKNOWN by how much.

### 01-F7 MEDIUM: the crew leader's higher minimum is not stated

- Where: `wageCategories.crewLeader` nl:5679, fr:5725, en:5575. The box can be ticked, but no text
  says what it means for pay. The foreman's 20% is stated.
- The text (123570, art. 14): "De ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt"
  than that of his own skill, and not below the wage of the most skilled worker in the crew,
  "verhoogd met 10%".
- Smallest correction: one sentence under the box with both rules.
- Confidence: high.

### 01-F8 LOW: wrong registration number for the 2026 travel agreement

- Where: nl:5757, fr:5804, en:5652; `backend/src/application/travel-days.ts:20`;
  `database/migrations/0127_mobility_count.sql:2`; `docs/adr/0077-wage-categories.md:54`.
- Flie says "201204/CO/124". The document says "W: 198496/CO/124" (`pc124-cao-2026-02-05-travel`).
  201204 is the size of the saved PDF in bytes (`docs/legal-sources.md:329`).
- Smallest correction: replace the number. Leave the migration if it has already run.
- Confidence: high.

### 01-F9 LOW: Flie contradicts itself on the decree for agreement 123026

- Where: `allowances.kit.note` nl:6466, fr:6523, en:6347 says the royal decree was not read.
  `payRecords.toolsSource` nl:6516 says the agreement is binding by the decree of 10 April 2015.
- The decree is saved as `pc124-cao-binding-2015-04-10-working-conditions-123026`.
- Smallest correction: drop the decree from the "not read" sentence. Confidence: high.

### 01-F10 LOW: a half day of catch-up rest has conditions

- Where: nl:313, nl:317 and nl:394: "minstens een halve dag inhaalrust".
- The text (`labour-act-1971`, art. 16, and `public-holidays-act-1974`, art. 11): the half day must
  fall before or after 13:00, and at most five hours may be worked that day.
- Smallest correction: add that clause. Confidence: high.

### 01-F11 LOW: two ticket pages are out of date

- `docs/belgian-construction/bc30.md:25` says the time-credit (181695) and invalid-workers (181719)
  agreements ended on 31 March 2026. The register shows successors 199119 and 199121, both to
  31 December 2026. The page also misses the decrees of 22 October 2026 on 199118 and 199120.
- `docs/belgian-construction/bc12.md:17` says the annex with the 2027 replacement dates is missing.
  It is saved and used.
- Smallest correction: update both pages. Confidence: high.

### 01-F12 LOW: meal vouchers, incomplete reference

- Where: `allowances.meals.already` nl:6447, fr:6504, en:6328.
- Its exceptions come from arts. 10 and 20 of agreement 199088, not only arts. 6 and 7. For companies
  that had replaced eco-cheques, the rise on 1 April 2026 is limited to EUR 1.00.
- Smallest correction: add the articles and that amount. Confidence: medium.

### 01-F13 LOW: the 2027 minimum wage for team work can be explained better

- Where: `teamWork.source` nl:8687, fr:8771, en:8539: "nog niet gepubliceerd".
- That is right today. The law gives the calculation: EUR 13.75 adapted to the smoothed health index
  of September, base 103.42 (Income Tax Code, art. 275/5, § 5).
- Smallest correction: add that EUR 17.64 is the 2026 amount and must not be used for 2027.
- Confidence: high.

### 01-F14 LOW: Flie does not know whether the 2026 travel agreement is binding

- Where: same lines as F8. The register of 24 December 2026 shows no royal decree for 198496. Its
  notice appeared on 1 April 2026, so its individual rules bind other PC 124 employers fifteen days
  later unless a written contract differs (Act of 5 December 1968, art. 26).
- Smallest correction: say that instead of "weet Flie niet". Confidence: high.

## 3. Agreements that lapse on 31 December 2026

From the FPS register of 24 December 2026:

- Rest days 172954 and 196413. Successor: 200903, to 31 December 2028.
- No successor in the register: 198497 (employment and training), 199117 (social peace), 199119 (time
  credit), 199121 (holiday pay of invalid workers), 198498 (older workers), 200905 (Constructiv
  contribution), 195667 and 181718 (risk groups), 183902 (outplacement), 183494 (adapted
  availability), 181690, 181720, 181722 and 176761 (training).
- Later ends: flexi-jobs 202768, 30 June 2027; frost and unemployment allowances 199118 and 199120,
  30 September 2027 by their own text (the register says 31 December 2027 for 199120).

Flie already says for training refunds (nl:9734, 9786, 9892) and time credit (nl:10080) that the
agreement ends on that day. Texts of other tickets were not checked.

## 4. Questions only a lawyer or authority can settle

1. Must quarterly indexing be applied to wages above the minimum? Agreement 123027, art. 6, points to
   yes. The FPS database says "worden enkel de minimumlonen geïndexeerd".
2. Team work: may the second person be a subcontractor's or agency's worker, and how much of the day
   must they work together? Flie leaves these hours out, which is the careful choice.
3. Royal decree no. 213, art. 7: on a nine-hour day, is overtime counted from hour 8 or hour 9?
4. Is rest under art. 11 of the Holidays Act due for work on the original holiday or on its replacement day?
5. Can the supplements for unhealthy and heavy work be added together? Art. 4 of 123049 speaks of the
   same "artikel", the FPS page of the same "rubriek".
6. Does the sector window of 06:00 to 19:00 still have force since the change of 1 June 2026?

## 5. Downloads

One text is in `01-downloads.json`. Still open and already listed in `docs/texts-to-download.md`:
the royal decrees on 200903, 198496, 199088, 200904 and 202768, the 2027 index notice, and any
successor of the lapsing agreements. The register now shows a decree of 17 December 2026 for 199088,
without a Gazette date. The 1963 tool lists (decision of 27 June 1963, royal decree of 5 September
1963, Gazette of 21 September 1963) are not saved, and no exact address was found.
