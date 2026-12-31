# ADR 0214 — Work away from home: days with board and lodging, encrypted, as a company choice

Status: accepted by the agent on 29 December 2026, under the owner's "I want everything" for the pay records of [BC35](../belgian-construction/bc35.md) ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)) and the owner's words of 28 December 2026 that such choices are the company's. It builds the board and lodging that [ADR 0118](0118-pay-records-per-worker.md) left open. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

When a site is so far from home that a worker cannot go back every day, the employer gives board and lodging, or pays an amount for them per working day (saved text of PC 124's conditions, `pc124-conditions-cao-2011-binding-2012-09-20-a`, arts. 31 and 32). The federal wage database shows both amounts for the current quarter (`pc124-minimum-wages-2026`). Flie already showed the rule and the amounts, but nowhere to note the days, so the payroll office heard them by phone.

## Decision

- **One company choice, off by default** (`awayStays`, a row of `company_choice_values`). Administrators only.
- **One line per stay**, in `sealed_worker_records` (register `away-stay`, migration 0317, [ADR 0153](0153-encrypted-personal-records.md)): the worker, the first and last day, the number of working days, and for lodging and for meals whether the company **provided** it or **pays** the amount. Neither answer has a default: only the office knows.
- **Within one month and not after today**, because the payroll office gets one file per month and only days that passed can be paid. Two lines of a worker never share a day.
- **Beside each line**, how many of its days have approved time and how many wait, from the weeks Flie already holds, and a note when the worker was not the company's own on one of its days. Advice only: nothing is refused for it.
- **A CSV file per month**, built on the device, with the days to pay for lodging and for meals. No amount: it changes every quarter, and Flie would have to be right every time.
- **Never recorded:** an address, the site, who shared a room, or a price.
- **Deleted** by an administrator, on erasure with the audit events, and with ended records counted from the end of the year. In the worker's data export. The audit names neither the worker nor the days.

## Consequences

- Flie does not say whether a site is too far. The text gives no distance.
- The payroll file does not repeat these days; the month has a file of its own.
- A Worker rolled back to the previous version ignores these lines and still deletes them.

Not built: a supervisor or the worker noting the days, a column in the payroll file, and a line among what changed after a week was given to payroll. The check against the daily travel of the same days: see the amendment.

**Unknown:** the saved conditions date from 2011; whether a later agreement changed the words of arts. 31 and 32 was not checked against its own text.

## Alternatives considered

- **A line per day.** Five lines for one week away, with the same answer each time.
- **Working it out from the distance to the site.** The rule depends on whether going home is possible, which no distance settles.
- **Storing it readable, like the daily travel.** It says where somebody slept or did not; the owner asked for encryption of new personal data.

## Amendment, 31 December 2026: daily travel on the same days

Somebody who sleeps near the site does not travel from home and back on the days in between. When the office or a supervisor records daily travel for them all the same, the payroll office could pay both.

- **A note beside the stay** names the days between its first and last day on which [daily travel](0077-wage-categories.md) is recorded too, with a link to that page. The first and the last day are left out: the worker travels out and home then.
- **Advice only.** Nothing is refused or left out of a file, because the kilometres can be right: a drive from the lodging to the site, or a weekend at home. The saved conditions (arts. 31 and 32) say nothing on travel during a stay, and the page claims no rule.
- **Nothing new is stored or sent.** The page reads the month's daily travel, which administrators already see, and compares on the device. The encrypted lines are not repeated on the travel page.
- Accepted by the agent. No migration and no new route.

Evidence: [EV-62f449ea-e5aa-4f5b-9a74-f42227191110](../evidence/ev-62f449ea-e5aa-4f5b-9a74-f42227191110.md).
