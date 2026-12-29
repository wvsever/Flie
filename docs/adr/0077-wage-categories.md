# ADR 0077 — Wage categories in the payroll file

Status: accepted by the project owner on 23 December 2026, who chose to record each manual worker's wage category and daily travel for the payroll export ([D-9fc9849c-d9fa-4585-934b-ae6dfa26d495](../decisions-details.md#d-9fc9849c-d9fa-4585-934b-ae6dfa26d495)). This ADR covers the wage category, and its amendment daily travel. Built locally with synthetic data; nothing is deployed.

## Context

[BC35](../belgian-construction-plan.md#ticket-bc35) asks for the facts a PC 124 payroll office needs. The sector sets a minimum wage per category, and the employer decides each worker's category (agreement of 12 June 2014 on worker categories, 123570/CO/124, art. 12). Flie recorded neither.

## Decision

- **A category per worker, from a date** (`wage_categories`, migration 0129): I, I A, II, II A, III or IV (arts. 4 to 9), foreman (*meestergast*, art. 13), or none stated. A crew leader (*ploegbaas*, art. 14) is a mark beside a category, because a crew leader keeps one of their own. Each value counts until the worker's next one. A mistake is removed and recorded again.
- **Administrators only**, on **Payroll export → Wage categories per worker** (`/payroll/wage-categories`), lazily loaded. The worker sees it in their data export, not on a screen.
- **The payroll file repeats it.** Two columns, `wage_category` and `crew_leader`, come last on every line, so earlier columns keep their place. They follow the line's day, so a change within a week shows on the right days.
- **A missing category never holds the file back.** The export names the workers marked as PC 124 blue-collar ([ADR 0039](0039-safety-qualifications.md)) who have none on some day of the file.
- **Flie suggests no category.** The page repeats, shortened, what each article covers, including the terms after which a starter moves up.
- **No minimum wage is shown.** The amounts change every quarter. The only saved copy of the current ones is a database page, which is not a recorded instrument with its effective date, so the condition of [D-bf59c872-9df9-4bde-b484-8a3a0a404375](../decisions-details.md#d-bf59c872-9df9-4bde-b484-8a3a0a404375) is not met. The page says so and links to the federal employment service.
- **Privacy.** The audit names the worker and the date, not the category. The values are in the person's data export (`wageCategories`), and are deleted on erasure and when a former worker is deleted under the ended-record period.

## Consequences

A payroll office that reads the file by position sees two more columns at the end. A file built again for an earlier week uses the categories as recorded now.

The nightly clean-up now also deletes a former worker's overtime and Saturday agreements ([ADR 0044](0044-working-time-advice.md)). Before, such an agreement stopped the deletion of that worker with a database error.

Not in this slice: daily travel (see the amendment), sector allowances, dated minimum wages, a reminder when a starter's term ends (dates shown since, see the last amendment), and the change of category as an adjustment after a week was exported. Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A field on the engagement.** An engagement can last years while the category changes; a dated value keeps the history.
- **Suggesting a category from the trade.** The employer alone decides it, and the articles depend on skill and experience Flie does not know.
- **Columns only when a category is recorded.** The file's shape would then change from week to week.

## Amendment, 23 December 2026: daily travel

Accepted by the owner with the wage category ([D-9fc9849c-d9fa-4585-934b-ae6dfa26d495](../decisions-details.md#d-9fc9849c-d9fa-4585-934b-ae6dfa26d495)): the role and the day's total kilometres, never a location. Built locally with synthetic data.

The travel agreement of 30 September 2019 (156421/CO/124) pays by means of travel and by the kilometres really travelled that day (arts. 3 to 6), and asks for a written monthly detail per day (art. 9).

- **A total per worker, day and role** (`travel_days`, migration 0111), in tenths of a kilometre up to 2,000 km. Each role is one rule of the agreement: train (art. 5, § 2), own transport and passenger (§ 3), driving alone at the employer's request (§ 4), driving staff (§ 5), driving a company vehicle otherwise without staff (§ 6) and bicycle (art. 6). A mixed trip has one total per role, because art. 4 calculates the train apart from the rest.
- **Administrators only**, on **Payroll export → Daily travel per worker** (`/payroll/travel-days`), lazily loaded, one month at a time. A future day is refused, because only kilometres really travelled count. A mistake is removed and recorded again.
- **A file of its own.** The month downloads as a CSV: one line per worker, day and role, with the article and the day's total. The payroll file has a line per day *and kind of hours*, so a day with two kinds would have counted the kilometres twice.
- **One note, no amount.** A day under 10 km says that the mobility allowance starts at 10 km a day (art. 5, § 1). A day on which someone drove staff or cycled gets no such note, because § 5 and art. 6 set their own rule. Flie shows no rate and works out no allowance.
- **Kilometres are typed, never taken from a trip or a location.** A vehicle trip ([ADR 0021](0021-vehicles-and-mileage.md)) says what a vehicle drove, not what a passenger is owed.
- **Privacy.** The audit names the worker and the date, not the role or the distance. The days are in the person's data export (`travelDays`), deleted on erasure, and deleted with the approved time records of their week ([ADR 0012](0012-record-retention.md)).

Not built at the time: the 28,500 km a year that gives a mobility day (built since, see the next amendment). Still not built: the two parts of art. 7, rates and allowances, entry by a crew leader (a supervisor can since 29 December 2026, see the last amendment), entry for a whole crew at once (built since, see the amendment of 25 December 2026), and a check against vehicle trips.

Alternatives considered: columns in the payroll file (kilometres counted twice); one role per day (a train and bus trip could not be recorded).

## Amendment, 23 December 2026: the year's kilometres

Answers item 37: the owner made the count a company setting ([D-4a2d0403-edbe-44a6-8e69-02d820db58e1](../decisions-details.md#d-4a2d0403-edbe-44a6-8e69-02d820db58e1)). Built locally with synthetic data.

The travel agreement of 5 February 2026 (198496/CO/124, `pc124-cao-2026-02-05-travel`), art. 5, in force since 1 January 2026, gives a mobility day to a worker who receives a mobility allowance for 28,500 km or more in a calendar year, taken in agreement with the employer. Under art. 10 of the 2019 agreement the day is taken by 31 March of the next year.

- **Off until an administrator switches it on** under **Settings → Company choices** (`mobility_count`, migration 0127, [ADR 0045](0045-company-choices.md)). Off, nothing is added up and the travel page looks as before.
- **On, the travel page shows each worker's total for the year of the month shown**, against 28,500 km. From that total on, a line says that by these kilometres the worker has a right to a mobility day, and until when.
- **What counts.** A day driving staff counts from the first kilometre (art. 5, § 5). Any other day counts when its kilometres, without the bicycle, reach 10 (§ 1); below that, only a part driving staff counts. The bicycle has its own allowance (art. 6) and never counts. This is Flie's reading of "kilometres with a mobility allowance".
- **From 2026 only.** The earlier thresholds, 43,000 km and 30,000 km from 1 September 2023, are not applied.
- **Nothing new is stored about a worker.** The total is worked out on request, for administrators only.

**Limits, shown on the page:** only days recorded in Flie and still kept are counted, so a total can be too low. The register of the federal labour service of 24 December 2026 shows no royal decree making the 2026 agreement generally binding; since its notice of 1 April 2026 it binds the other PC 124 employers from 16 April 2026, unless a written individual contract departs from it (Act of 5 December 1968, art. 26). No specialist has validated the count.

Not built: planning or recording the mobility day itself, and its pay. A worker can read their own total since 26 December 2026 (see that amendment).

## Amendment: supplements and own tools (24 December 2026)

[ADR 0118](0118-pay-records-per-worker.md) records hours with a sector supplement and own tools per worker, as company choices. They are a separate file; the columns of the payroll file do not change.

## Amendment, 24 December 2026: dates for a worker who is starting out

Accepted by the agent; nothing new is stored. Built locally with synthetic data.

The page already repeated the terms of the categories agreement; it now works out the dates per active worker from the categories recorded:

- **Category I since the first record:** assess by nine months after that day at the latest (art. 4).
- **Category I A as the first record:** at least category II from six months, and II A by 24 months at the latest (art. 5, with the amendments of 2019 and 2020 for individual training). Once category II is recorded, only the last date stays.
- **Nothing** for someone who came to I A from I, because that follows from an assessment, or for any other history.

**Limits, shown on the page:** each line starts with "if this worker is starting out", because Flie does not know who is. The dates count from the first category recorded, so an earlier hiring date makes them earlier. The separate assessments for asbestos work (art. 6 as amended in 2022) are named, not worked out. Flie suggests no category and sends no reminder.

## Amendment, 25 December 2026: the same day for a whole crew

Accepted by the agent; no migration, no new route and nothing new is stored. It holds for daily travel and for the hours with a supplement of [ADR 0118](0118-pay-records-per-worker.md).

- After choosing a worker, the office can tick others of the crew for whom the same day holds. Nobody is ticked beforehand and Flie proposes no crew: a plan does not say who really travelled together or did the work.
- The browser sends one request per person, so each has an own record and audit event, and can be corrected alone.
- Somebody who already has such an entry that day keeps it; the page names them. Another failure stops the row, and the page says for whom it was recorded. Trying again adds only who is missing.
- The ticks stay for the next day.

## Amendment, 26 December 2026: a reminder of those dates

The Overview now names the dates of the 24 December amendment to administrators, which replaces "sends no reminder" there ([ADR 0171](0171-open-paperwork-reminders.md#amendment-26-december-2026-supervisors-receipts-to-pay-back-and-starters)).

## Amendment, 26 December 2026: a worker reads their own travel

Accepted by the agent; no migration and nothing new is stored. Built locally with synthetic data.

- **A company choice, off by default** (`workerOwnTravel`, under what a worker's phone shows, [ADR 0045](0045-company-choices.md)). Today then shows the signed-in worker the days the office recorded for them this month and last month, with the role, the kilometres and each month's total (`GET /me/travel`).
- **The year's total** towards the mobility day appears only while the company counts it (`mobilityCount`), for the current year, with the same count and threshold as the office's page. In January the total of the year before is with the office only.
- **For reading.** A worker who misses a day tells the office. It does not replace the written monthly detail of art. 9 of the 2019 agreement, because Flie shows no rate or amount.
- Nobody sees a colleague's kilometres, and supervisors see none of their crew's. The card needs a connection.

Since 27 December 2026 the weekly office e-mail counts those dates too ([ADR 0137](0137-office-registers.md#amendment-27-december-2026-starters-and-toilets-in-the-weekly-e-mail)).

## Amendment, 29 December 2026: daily travel recorded from the site

Accepted by the agent under the owner's words of 28 December 2026 that such choices are the company's. The supervisor often knows who was in the van and how far it drove; until now the office typed it over. No migration.

- **A company choice, off by default** (`siteTravelEntry`, [ADR 0045](0045-company-choices.md)).
- **Who and when, as for the hours with a supplement** ([ADR 0118](0118-pay-records-per-worker.md#amendment-29-december-2026-recorded-from-the-site)): a supervisor of the site today and on that day, from today up to six days back, for a worker planned there that day. An archived site is refused. Both now share one check (`site-crew-entry.ts`).
- **Never their own travel.** It counts towards pay, so the office records it.
- **The same record** in the same table, with one total per worker, day and way of travelling. A second one is refused, which tells the supervisor that a total is already there, but not how much.
- **Nothing is read back, changed or removed**, and no address or route is asked. The page repeats only what was just sent. The office corrects.
- **The office sees who recorded a line**, from the audit event `travel-day.reported`. After that event's period the line no longer says it.
- **A connection is needed**; nothing is kept on the phone. The same content sent again after a lost answer counts once.

Rejected: filling in the kilometres from the vehicle's trips, because a trip does not say who sat in the van. Evidence: [EV-3ef66260-2540-4c9f-b66d-547f5f34148c](../evidence/ev-3ef66260-2540-4c9f-b66d-547f5f34148c.md).

**A change after a week was exported** (left out above): since 29 December 2026 the payroll page lists marked weeks of which the category or daily travel changed afterwards, see the amendment of [ADR 0199](0199-weeks-given-to-payroll.md).
