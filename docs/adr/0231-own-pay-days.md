# ADR 0231 — The company's own pay days

Status: accepted by the agent on 30 December 2026, within [BC105](../belgian-construction/bc105.md), which the project owner accepted (relayed to the agent on 30 December 2026). Built locally with synthetic data; nothing is deployed. The days rest on an AI reading of the saved texts; a second AI reading on 30 December 2026 corrected them; no lawyer checked them.

## Context

A construction company that misses a social security advance can appear as a debtor, and its business customers must then keep back 35% of its invoices. Flie checks others ([ADR 0041](0041-counterparty-withholding-checks.md)) but did not remind the company of its own days.

## Decision

- **Five lines, each off until the office switches it on**: the social security advance (by the 5th of each month; royal decree of 28 November 1969, arts. 34 and 34bis), the declaration and balance (last day of the month after the quarter; arts. 33 and 34), the stamps (the same day; agreement of 12 September 2013, art. 7, which counts the day the money reaches the fund's account, so the page says to pay earlier), and the monthly (20th) or quarterly (25th) VAT return and payment (royal decree no. 1, art. 17; VAT Code, art. 53). A line counts from the day it was switched on, so nothing older turns late.
- **Two registers** ([ADR 0137](0137-office-registers.md)), migration 0335: `pay_lines` and `pay_days`. A line's days are worked out, not stored; a row appears once somebody types an amount or a tick. The server refuses a day the line does not have.
- **A payment plan** is a row of days a month apart, up to 60 at a time; any other payment is one day.
- **A reminder 7 days ahead** and as long as a day is not ticked, on the Overview, in the weekly e-mail and beside the office year. A late day says whom to ask: the RSZ or the payroll office, the fund, the accountant, or whoever agreed the plan.
- **Flie never says that the company is a debtor**, works out no amount and pays nothing. On a weekend or public holiday it suggests paying before; it moves no day.
- **A sheet for amounts customers kept back**, made on the device from the customers' payments of BC66 ([ADR 0133](0133-customer-payments-and-reminders.md)): the invoices, the amounts, and whom to ask for the proof and for what is left: the RSZ (it pays back within three months after the quarter of the request, on conditions: royal decree of 27 December 2007, art. 25), the RSVZ for the 15% on the social side, the fund for the stamps, and the tax office.

## Personal data

None asked for. The forms ask not to type names. The sheet names customers Flie already holds, and is not stored.

## Retention

Ticked days go under ended-record retention by their day. An open day stays.

## Consequences

- At most 5,000 days.
- The rule stands in SQL and in the browser; a test compares the two for every line.
- A recognised payroll office can have other days; the page says so.

Not built: the wage tax, whose day was not found; the advance's amount (art. 34bis); and which part of a withheld amount went to the RSZ and which to the tax office, because BC66 records one amount.

## Alternatives considered

- **Lines on by default.** Many companies pay through a payroll office by direct debit; they would get reminders of nothing.
- **More lines in the office year.** That list comes back once a year; these days come monthly or per quarter.
