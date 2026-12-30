# ADR 0241 — Long service: extra leave and the bonus

Status: accepted by the agent on 30 December 2026. The owner accepted BC94 to BC126 that day in the project that writes the tickets, as reported from there (items 202 and 203 of the [owner checklist](../owner-decisions.md)), and said on 28 December 2026 that a choice of the company becomes a company setting. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

A manual worker under joint committee 124 gets extra paid leave from 15, 25 and 30 years of service, and a bonus once after 25 and once after 35 years ([BC126](../belgian-construction/bc126.md)). Nobody looks at a start day for fifteen years.

## Decision

- **One company choice, off by default** (`longService`, a row of `company_choice_values`). Administrators only.
- **One record per engagement with the company itself**, encrypted in `sealed_worker_records` (register `long-service`, room made by migration 0320, [ADR 0153](0153-encrypted-personal-records.md)): the day from which the years count, as the office confirms it, and the years whose extra days were added to the leave figure. Until then Flie counts from the engagement's first day and says that it has to be confirmed. An earlier contract is named, never added.
- **A list per year, `/plan/long-service`**, for engagements recorded as manual work ([ADR 0050](0050-joint-committee-per-staff-group.md)); an unanswered one stands there with "only if this is a manual worker". With another committee than 124 there is no list. Whoever left before the day is not on it.
- **Leave:** one day from 15 years, two from 25, three from 30 (agreement of 26 June 2023, 181714/CO/124, art. 3).
- **Bonus:** €500 gross at 25 and €700 at 35 years, by the next pay day (agreement of 14 May 2009, 93291/CO/124, arts. 2 and 3), if the worker worked at least one day in the year before. The server looks for one recorded start of work in that year. Without one the page says "ask payroll about the bonus".
- **One press adds the extra days to the leave figure** ([ADR 0142](0142-leave-balances.md)), only with a confirmed day and a typed figure. One database step changes the figure and notes the year in the record, so pressing twice adds nothing.
- **A line in the office year** ([ADR 0137](0137-office-registers.md)) with how many people reach a number of years, and one on the Overview 30 days ahead (`GET /contract-dates/due`), neither with a name.
- **Deleted** by an administrator, with the engagement, and on erasure with the audit events. In the worker's data export.

## Consequences

- Removing a record does not take back days that were added; the office corrects the leave figure by hand.
- 29 February becomes 1 March in a year without one. That is Flie's choice; no text was found.
- A company with a better scheme keeps it, and the two are not added up (art. 4); the page says so.
- A Worker rolled back to the previous version ignores these records and still deletes them.

Not built: a line in the weekly e-mail, tax and social security on the bonus, and office staff.

**Unknown:** whether earlier contracts, agency work or a takeover count as uninterrupted service, and whether the amounts of 2009 still hold: no later agreement was found among the saved texts.

## Alternatives considered

- **Counting earlier contracts by itself.** The agreements do not say what interrupts service.
- **Adding the days without a press.** The company may have a better scheme, and the figure is the office's.
