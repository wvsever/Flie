# Payroll: BC50, BC51, BC55, supplements and own tools

[Back to the analysis of 24 December 2026](../open-items-analysis-2026-12-24.md)

One of seven subagent reports, kept as written. An AI reading, not legal advice, and not checked by a specialist. Only the points listed in the analysis were checked a second time.


Read 24 December 2026; not checked by a specialist. **F** = fact, **I** = inference, **U** = unknown. Law ids are files in `legal-sources/`.

## BC50 Sick-pay refund: BUILD NOW (S), with an optional file later

**Answers found**
- **How days count. F:** art. 6 § 1 counts from the start date: "binnen de 5 werkdagen, te tellen vanaf de begindatum ziekte" (`pc124-cao-2023-04-20-incapacity-wage-equalisation`). Whether Saturday counts: **U**, in the agreement and on the office pages read. Show a *safe day* (first day and Saturdays count) and a *latest reading* (from the next day, Monday to Friday); advise the safe day.
- **One day without a certificate. F:** the Dutch says "2 werkdagen volgend op de ziektedag"; the French says "à compter du jour de maladie". They can differ by a day; the ticket's example follows the Dutch.
- **How often. F:** the agreement says three times a year, but since 1 January 2026 the exemption is "beperkt van drie dagen tot twee dagen per kalenderjaar" ([FPS Employment](https://werk.belgie.be/nl/news/versterkt-terug-naar-werk-beleid-wat-verandert-er-vanaf-1-januari-2026)). Show two; the ticket says three.
- **Offices found:** [Patrokov](https://patrokov.be/nl/lid-worden/), [Embuild PVD Brussels–Flemish Brabant](https://embuildpvd.be/faq/), [Embuild Limburg PVD](https://embuildlimburg.be/nl/embuild-limburg-pvd), [PV Bouwunie](https://www.bouwunie.be/nl/wat-we-doen/bedrijfsondersteuning/patronale-vereveningsdienst), OPC Wallonie (site unreachable), and Constructiv's own service (art. 3 § 3). No complete official list found (**U**).
- **Who sends it. F (offices):** the employer; the social secretariat's part is the quarterly DmfA return. ORBISS offers it as a service. So a setting: "who sends it".

**Slice 1.** Page `/plan/sick-pay-refund`, beside `economic-unemployment.ts`. Inputs: first day; certificate / hospital or specialist / one day without. Shows both dates, days passed over and the office link. Checklist: joined beforehand, contributions paid (art. 11), certificate unaltered, extensions sent, confirmation received.
- A one-day notice to copy, with the fields [Embuild Antwerpen](https://embuildantwerpen.be/terugbetaling-gewaarborgd-loon/) lists (employer, worker, national number, date, first or second time). Not kept.
- A nameless calendar file for the safe day (`calendar-ical.ts`).
- Settings in `company_choices`: size class and date, office, link, who sends. A June note: change office by 30 June (art. 4).
- Reuse `isNoticeWorkingDay`, `addMonths` and `PassedDayOff` from `economic-unemployment-rules.ts`, and `belgian-holidays.ts`.

**Slice 2: NEEDS OWNER.** A list per worker (due, sent, confirmed, refunded) helps more, but is health data and reverses ADR 0024. If accepted: off by default, administrators only, no diagnosis or file, own retention.

**Tests (2027).** Certificate from Monday 1 March: safe 5 March, latest 8 March. Thursday 4 March: 9 and 11 March. One day, 3 March: 4 March, Dutch reading 5 March. Specialist from 1 March: safe 31 March. Easter Monday; "20 or more"; nothing stored.

## BC51 Team-work list: BUILD WITH LIMITS (M). The design must change

**Main finding. F:** the Antwerp Court of Appeal (6 May 2025, 2023/AR/1570) rejected software counting what the ticket calls team hours: "Het loutere feit dat verschillende werknemers gelijktijdig op een werf aanwezig zijn toont nochtans geenszins aan dat zij in ploegverband aan het werk waren." It wanted proof of a "gezamenlijke opdracht" ([judgment](https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/13891264-edb1-4544-bd4b-8db241148d56), not yet saved in the repo). Someone must confirm team and task.

**Other answers**
- **Overlap. F:** circular 2020/C/38 (not law, footnote 2): "moeten in principe alle leden van die ploeg hetzelfde uurrooster hebben". No minimum overlap found, so partial overlap is a question to the office.
- **Second person. F:** the manager, or a self-employed person with their own worker, counts (FAQ 3 and 4). A student or learner does not make the two, but may be a third (FAQ 11). A *subcontractor's* or *agency* worker as only partner: no guidance found (**U**). Flie has no student mark: ask.
- **Agency workers. F:** the agency claims, and needs the user company's statement made "na de uitvoering van de prestatie" (KB/WIB 92 art. 95 4/2, `agency-agreement-team-work-royal-decree-2024-09-16`). Flie can prepare that statement.
- **2027 wage. F:** not published; the 2027 text has only the base, €13.75. **I:** the law's formula with September 2026's smoothed index (about 137.20 on base 2013, from [Securex](https://www.securex.be/nl/lex4you/werkgever/actuele-bedragen/sectorale-bedragen/indexcijfers)) gives **about €18.24**; it reproduces 2026's €17.64. Label it an estimate.

**Build**
1. `team_work_days`: id, site, date, task (up to 200 characters), confirmed by, confirmed at; with `team_work_members`: worker, minutes. Off by default; administrators first, crew leaders in slice 2.
2. Page **Payroll export → Team work on site**. It suggests who overlapped per site and day, offers the planned or diary text as task, and takes one tap: *team on…* / *separate tasks* / *not sure*. Late confirmations show their date.
3. Month list with the annex's columns (annex IIIter V/3, `itc-royal-decree-annex-iiiter-income-2027`): identity, team hours, total hours, sites, then empty paid-suspended hours, pay, tax and hourly wage. "Together, not confirmed" is a separate column; the one-third share uses confirmed hours only.
4. Per site: declaration reference (`site_declarations`), "not required" with a reason, or "no proof recorded".
5. Printouts: month list; site file; agency statement (slice 2).

**Reuse:** `sessions()` in `backend/src/domain/time.ts`, `shared/travel-days.ts` (month CSV), `site-declarations.ts`. Approval snapshots hold only daily totals (`backend/src/domain/timesheets.ts:27`): recompute site hours from events, approved weeks only.

**Tests.** Unconfirmed hours give 0; exactly one third passes; student as only partner; week reopened after confirmation; overnight; two sites in a day.

## BC55 Part-time: BUILD NOW (M)

**Answers found**
- **Time tracking. F:** the normal way for FPS Employment: "in principe via een betrouwbaar systeem van tijdsopvolging" ([page](https://werk.belgie.be/nl/themas/arbeidsreglementering/deeltijdse-arbeid/toezicht-op-de-prestaties-van-de-deeltijdse), not law). Checked against art. 164:

  - Identity, start, end, breaks: yes (`time_events`).
  - Recorded at that moment: only live taps; flag later `time_adjustments`.
  - Consultable: worker yes; inspector file to add.
  - Kept about five years: only if set; retention has no default.
  - Union delegation: needs a printout.

  Wording: "can replace the paper form if these five points hold".
- **Mobile crews. F:** art. 163 covers only workers "noch in de lokalen van de onderneming noch op een vaste werf". **I:** crews on fixed sites follow the normal rules, so the gap is narrower than the ticket says. For others I found no decree: "ask your adviser".
- **RSZ route.** Since 2024 some registers in RSZ's database can also replace the form (art. 164, last paragraph). Whether construction's can: **U.**
- **Shorter notice.** Make it a setting copied from the work rules: 7 by default, never under 3, with the agreement's number (PC 200 included).
- **App as notice. F:** it must be written, dated, individual, and given the way the work rules say. Ask "Do your work rules name the app?"; if not, print the dated notice.

**Build.** On `engagements`: `part_time` ('no'/'fixed'/'variable'), `weekly_minutes`, `reference_months`, off unless recorded. Notes in `plan-work-rules.ts`: last notice day; published or changed late (first revision containing the shift, from `schedule_revisions.published_at`). Page **Time → Part-time deviations**: schedule against recorded times, live or added later. Printouts: dated individual notice; period file in `inspection-dossier.ts`; blank control form (the 1990 decree wants the worker's signature at each entry). Retention warning below six years: art. 167 can exceed five.

**Tests.** Shift Thursday 21 January 2027: last notice day 11 January (seven clear Monday-to-Friday days; careful reading). 12 January is late. Shift moved after notice; late cancellation (FPS: still paid); offline event tapped live, received next day; holiday in the count.

## BC35 Sector supplements: BUILD NOW (M)

**F:** agreement 123049 runs "voor een onbepaalde tijd" from 1 July 2014 (art. 8). The hours decide, not the shift's name (art. 5). Work clothing the worker cleans: €0.50 per day worked or started (`pc124-cao-2009-05-14-work-clothes-cleaning`, open-ended). Petrochemical supplement: agreement not read.

**Build.** One table, shared with the special-work thread: `supplement_days` (id, worker, date, kind, minutes or a day mark). My kinds: shift morning / afternoon / night, night, tide, own-clothes cleaning, lodging paid, meals paid, petrochemical (name only), other with the company agreement's number. Page **Payroll export → Supplements per worker**, like `travel-days.ts`, with whole-crew entry. Flie suggests night hours from recorded times; the office confirms. Month CSV with article, no amount. Payroll codes in slice 2.

**Tests.** Session 21:00–06:00 splits at 22:00; night or shift, not both (**I**); minutes above the day's worked time refused; not PC 124.

## BC35 Own tools: BUILD NOW (S)

**F:** agreement 123026, art. 3: €0.04 or €0.035 per hour really worked, by trade; only with "alle in de lijst opgenomen werktuigen"; paid 15 April and 15 October, or with final pay. Open-ended, binding by decree of 10 April 2015.

**Build.** `tool_allowances`: worker, trade group (eight), starts on, ends on, list checked on. Extend `wage-categories.ts`. A half-year list (hours worked, trade, article), a reminder before each date, and one for leavers. The rate is shown, no amount.

**Remains.** One search did not find the 1963 tool lists: print a blank checklist per trade. The office chooses the half-year boundaries, which the text lacks.

**Tests.** Trade change; leaver; incomplete list.

**Correction.** ADR 0074 says the decree for 123026 is not saved. It is: `pc124-cao-binding-2015-04-10-working-conditions-123026.pdf`.

## Personal data

New per worker: team days, part-time terms, supplements, tools. Each needs a setting (off), administrators only, data export, erasure and retention.

## Order

1. BC50 slice 1
2. BC35 tools, then supplements
3. BC55
4. BC51: most money, most risk
5. BC50 slice 2, if the owner agrees
