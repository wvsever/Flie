# ADR 0244 — A statement of hours with the pay slip

Status: accepted by the agent on 30 December 2026, for [BC125](../belgian-construction/bc125.md). Built locally with synthetic data; nothing is deployed.

## Context

The royal decree of 18 January 1984 asks an employer with unequal working weeks to give each worker, with every final payment, the hours of the period and the balance at its start and end. The approved hours are in Flie. Payroll offices may make the paper already.

## Decision

- **A company choice, `hoursStatement`, off by default** ([ADR 0045](0045-company-choices.md)). While it is off the pages show only that, and the server gives no hours.
- **`/payroll/hours-statement`, for administrators:** a period of at most 35 days, for one worker or for all own workers, one page each. **`/my-hours`, for a worker,** from a card on Today: only their own record, which the server takes from the signed-in person.
- **The server gives facts, the browser counts.** `GET /payroll/hours-statement` and `GET /me/hours-statement` give approved hours per day since the recovery year began, weeks that wait, days off by kind (never the reason somebody typed) and the normal week. Nothing new is stored, so there is no migration.
- **Balance:** hours worked plus credited days off, less the normal hours, from the first recorded day in the recovery year. The normal hours are the recorded normal week, else the work rules, else 40 a week, spread evenly over Monday to Friday or the fewer days the work rules name. The highest point is taken at the end of each week.
- **Days off:** a holiday, leave, economic unemployment or a day without work because of the weather counts for its normal hours. Catch-up rest counts as not worked. A working day without hours or a reason counts as not worked and is named to check.
- **No balance** while a counted week waits for approval, the period is not over, or the worker is recorded as part-time, because Flie does not know the normal days then.
- **Catch-up rest due and given** are lines to fill in by hand: Flie does not know every ground for that rest.

## Alternatives considered

- **Storing each statement.** Rejected: the company must keep its copies, but the hours are already kept once, and an approval can be reopened.
- **Showing it always.** Rejected: a company with equal weeks has no use for it, and payroll may make it already.

## Limits

An AI read the decree; no lawyer did. Whether the sector's overtime scheme falls under it is open. Catch-up rest for Sunday or urgent work may count as working time (Labour Act of 16 March 1971, art. 26bis, § 3); the page says to ask. Work on a public holiday adds nothing beyond its hours. Days with an agency are left out. The Dutch and French texts need a native speaker's review.

Evidence: [EV-0a1dda49-2e9a-4d70-bd2b-80294bb2fb79](../evidence/ev-0a1dda49-2e9a-4d70-bd2b-80294bb2fb79.md).
