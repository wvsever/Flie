# ADR 0064 — Economic unemployment in PC 124: notice days, limits and the monthly message (BC42)

Status: **proposed** by the agent on 7 December 2026 for ticket [BC42](../belgian-construction-plan.md#ticket-bc42), which the project owner accepted on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). **Nothing is built on it.** The agent does not accept it itself under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6) for two reasons: the owner recorded that BC42's "build waits for its gate: the royal decree of 20 September 2012 is not saved", and that decree is still not saved, so building now would reverse a recorded owner decision (point 4); and the ticket records new facts about named workers (economic-unemployment days, notice dates, an RVA receipt number, the INSZ for administrators), which point 3 and the precedents of [D-3387ca1a-0698-488e-9ad2-d585cd0c9594](../decisions-details.md#d-3387ca1a-0698-488e-9ad2-d585cd0c9594) and [D-6692a7ea-d837-4084-8454-11fe8ab6c14e](../decisions-details.md#d-6692a7ea-d837-4084-8454-11fe8ab6c14e) keep for the owner. It waits for the owner as [owner checklist item 179](../owner-decisions.md#4-older-designs-still-marked-proposed). Feature: [FEAT-a1516e63-78cc-4544-812f-ec2415516e8e](../feature-details.md#feat-a1516e63-78cc-4544-812f-ec2415516e8e). Not legal advice; not yet reviewed by Fable against the saved texts ([D-d511adb2-9424-490a-a640-d6a153b274d6](../decisions-details.md#d-d511adb2-9424-490a-a640-d6a153b274d6)).

## Context

A PC 124 employer who stops work for economic reasons must give its manual workers written notice in advance, keep each period within a maximum and report the first actual day of each calendar month to the RVA. Flie plans who works where and when ([ADR 0011](0011-shift-planning.md)), knows the company's days off ([ADR 0033](0033-company-calendar.md)) and already shows working-time advice in the browser ([ADR 0044](0044-working-time-advice.md)), but it has no way to say "no work, economic reasons", so the office counts notice days and weeks by hand.

What the saved texts settle ([unemployment decrees, read 6 December 2026](../legal-sources.md#unemployment-decrees-read-6-december-2026)):

- **Royal decree of 30 July 2010** (`pc124-economic-unemployment-royal-decree-2010`; Justel consolidated text, numac 2010203718, in force 3 September 2010, no later amendment shown; blue-collar workers of PC 124 companies, art. 1). Art. 2: notice by a posting when all manual workers of the company or of a site stop, otherwise a written notice to each worker, sent by post to one who is absent with justification. Full suspension: notice "ten laatste vier werkdagen op voorhand, opdat de schorsing de vijfde dag kan beginnen lopen". Partial work: notice "ten minste zeven dagen vooraf, de dag van de aanplakking niet inbegrepen". Art. 3: full suspension at most four weeks, then a full working week before a new period. Art. 4: partial work of fewer than three days a week or less than one week in two at most three months, then a full working week; less than one week in two needs at least two working days in the worked week, otherwise at most four weeks; at least three days a week or one week in two has no maximum. Art. 5: the notice gives the start date, the end date and the days of unemployment.
- **Royal decree of 14 November 2011, art. 1ter** (`rva-communications-royal-decree-2011`, text to 20 July 2016): the RVA communication of economic unemployment is made on the first day of actual suspension or the working day after, or at the earliest the fifth working day before; arts. 2 and 3: electronically, with a receipt and "een uniek mededelingsnummer".
- **Employment Contracts Act, art. 51, §§ 1, 3quater and 7** (`employment-contracts-act-1978`): seven days of normal wage for a missing notice and normal wage beyond the maximum durations.
- **Agreement 199120/CO/124, arts. 12 and 15** (a deposited text, no binding decree in the copy): Constructiv reclaims allowances from the employer above 24 economic days per service year (1 October to 30 September), with extra amounts for days 36 to 44 and 45 to 60.

What they do not settle, and which the owner's gate names:

- **Which 2011 text governs the RVA message.** The royal decree of 13 March 2011 (`pc124-economic-unemployment-notice-royal-decree-2011-03-13`) gives the PC 124 timing ("ordinary activity day", including the day before when the employer is certain) and four items, among them the worker's home postcode; Justel shows it repealed by the royal decree of 20 September 2012, art. 6, which is not saved.
- **The RVA application's fields**: not published in any saved text (owner items 105 and 157).
- **How the four weeks count across rest days and public holidays**, and whether a public holiday or a Saturday is a *werkdag* for the notice: the decree does not define *werkdag*.
- **The control-card rules for economic days, and the amount of normal wage under art. 51, § 7**: not saved (items 105, 173).

## Options

1. **Wait for the gate, build nothing** (the owner's recorded decision).
2. **Part A only: a notice helper in the browser that stores nothing and names nobody**, built on the 2010 decree alone. It does not depend on the 2011 question, which concerns only the RVA message, and holds no personal data.
3. **Part A and Part B: the full ticket**, with the day kind on the plan, per-worker counts, the notice record, the RVA checklist and the receipt number.

The agent recommends that the owner lifts the gate for Part A now and keeps Part B behind it.

## Proposed decision

### Part A — notice helper, nothing stored (no gate on its rules, no personal data)

- **A page, Economic unemployment.** A lazily loaded office route, `/plan/economic-unemployment`, for supervisors and administrators, linked from the Plan page's header (no new tab, More entry or shell code, so the first download does not grow). Workers do not see it; their screens do not change.
- **What the office chooses.** Full suspension or partial work; the first and last day; for partial work, the days of unemployment (weekday pattern or picked days); posting (all manual workers of the company or of one site) or a letter per worker. Nothing is sent to the server; the page reads only the company calendar it already reads for the Plan page.
- **Worked out in the browser** (`economic-unemployment-rules.ts`, pure functions with unit tests):
  - *Last notice day, full suspension:* the fourth working day before the first day, counting back from the day before it, so that the suspension starts on the fifth day. Working days are Monday to Friday minus the company's recorded public holidays, collective rest days and building holidays. A suspension from Monday 11 January 2027 gives Tuesday 5 January 2027.
  - *Last notice day, partial work:* the eighth calendar day before the first day (seven days in between, the posting day not counted). A regime from Monday 11 January 2027 gives Sunday 3 January 2027, shown as "at the latest on Sunday 3 January; in practice the working day before".
  - *Unknown, shown as such:* when a Saturday, a public holiday or a company closure falls in the four days, the page shows the earlier day as "the careful day" and says that the decree does not define *werkdag*; it never claims the later day is safe.
  - *Today past the last notice day:* "the notice day has passed for this start day; the suspension may start at the earliest on …", with the first start day a notice today would allow. Advice only; nothing is refused.
  - *Limits:* full suspension over four weeks from its first day shows "above the four-week limit; a full working week is needed before a new period" from the first day of the fifth week. Partial work is classed by art. 4 from the pattern (no maximum, three months, or four weeks when the worked week has fewer than two working days), with "above the limit" past it. Consecutive periods the office enters on the page are added up only within the page; how rest days and holidays count is shown as not settled.
  - *The RVA message:* "report the first actual day of each calendar month to the RVA on that day or the next working day, or at the earliest the fifth working day before" (art. 1ter of the 2011 decree as saved to 2016), with the dates for each month the period touches, a note that the PC 124 decree of 13 March 2011 uses "ordinary activity day" and that which text governs today is not settled, and the four items listed with blanks: no field is filled from Flie and nothing is kept.
- **The printable notice.** A print view (the browser's print, as the payroll file and site diary do) with the company name, "economic unemployment, PC 124, royal decree of 30 July 2010, art. 2", the start date, the end date and the days of unemployment (art. 5), the place for a site address or a worker's name left blank to write in, and a line "prepared with Flie; check it with your social secretariat". In English, Dutch and French.
- **No storage, no migration, no API change.** Part A needs no migration.

### Part B — on the plan, per worker (behind the gate and the owner's personal-data decision)

- **The day kind.** An absence kind `economic_unemployment` ("no work, economic reasons") on the existing absences of the plan ([ADR 0011](0011-shift-planning.md)), set for a worker, a crew or a site's crew by supervisors for their sites and by administrators; the server checks the role and the assignments as for any absence. Workers see "no work" as today, with no new field.
- **The notice record.** Table `economic_unemployment_notices` (a new migration, numbered when it is built): an id chosen by the browser, the kind (full or partial), the first and last day, the form (posting for a site or the company, or a letter per worker), the day the notice was given, and the RVA's unique communication number with its date, typed by the office. Created, corrected and removed with an audit event in the same batch; replayed ids answer the stored value; a reused id with other fields is `409 mutation-reused`. Notice and receipt dates are what the office states; Flie never claims a notice was given or a message received.
- **Counts per worker** in the browser from the plan: consecutive weeks against four, months against three, the full working week before a new period, and economic days planned in Flie per service year against 24, 36, 45 and 60, labelled "days planned in Flie; Constructiv counts all employers and accepted frost periods".
- **The RVA checklist**, filled from what Flie holds: the employer, the worker's name, the INSZ only for administrators from the restricted table ([ADR 0019](0019-official-identifiers.md)), the first day that month and the site address; the home postcode left for the office to type, not stored.
- **Who is a PC 124 manual worker** depends on BC29's per-engagement mark ([ADR 0050's proposed amendment](0050-joint-committee-per-staff-group.md#proposed-amendment-manual-or-not-per-engagement-6-december-2026), owner item 178). Until it is decided, Part B words its notes "if this worker is a PC 124 manual worker" whenever the company's manual-worker committee ([ADR 0050](0050-joint-committee-per-staff-group.md)) is 124 or not recorded.
- **Personal data.** The day kind follows the plan's retention ([ADR 0012](0012-record-retention.md)); the notice records and receipt numbers go into each named worker's data export, are kept with the plan's retention period and are deleted or neutralised on erasure, which the privacy inventory then lists.

## Acceptance criteria (Part A, if the owner lifts the gate for it)

- Full suspension from a Monday: the page shows the previous Tuesday as the last notice day; with a public holiday on the Wednesday before, it shows the Monday as the careful day and says why.
- Partial work from a Monday: the page shows the Sunday eight days before, with the working day before it as the practical day.
- Today after the last notice day: "the notice day has passed for this start day" and the earliest allowed start; nothing is refused.
- A full suspension of five weeks shows "above the four-week limit" in the fifth week.
- The print view holds the three dates of art. 5 and no worker's name, INSZ or address.
- A worker cannot open the page (the route is not in a worker's menu and the guard sends them to Today); the Plan page publishes exactly as before.
- All texts in English, Dutch and French; the page passes the accessibility gate at 320 CSS pixels; the first download does not grow.
- Unit tests for every rule above; a browser test for the page and the print view; the demo guide shows how to try it.

## Deferred, in every option

- Any message to the RVA, any eBox or Constructiv call: Flie sends nothing.
- Control-card rules for economic days and the amount of normal wage under art. 51, § 7.
- White-collar workers (another regime) and companies outside PC 124.
- A worker's own view of economic days: the ticket keeps their screen as it is.

## Consequences

- With Part A the office gets the notice days, the limit notes and a printable notice without Flie storing anything; Part B can follow once the gate is met and the owner accepts the personal-data handling.
- Every date the page shows rests on the saved texts named above; the open points stay visible as unknown in the page itself.

## Alternatives considered

- **Building all of BC42 now, accepted by the agent.** It would reverse the owner's recorded gate and add a new category of employment data about named workers, which the owner's rule keeps for the owner.
- **Treating Saturday as a working day.** Many PC 124 notes use a six-day count (the Constructiv allowances do), but the plan is Monday to Friday and the decree does not define *werkdag*; showing the earlier day as the careful one covers both readings without guessing.
- **Filling the RVA's four items from the 13 March 2011 decree.** That text is shown as repealed; using its items as Flie's checklist would treat an unsettled text as binding.
