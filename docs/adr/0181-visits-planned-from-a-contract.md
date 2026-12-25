# ADR 0181 — Visits planned from a maintenance contract

Status: accepted by the agent on 24 December 2026 for ticket [BC76](../belgian-construction/bc76.md), which the owner accepted. The details here were not put to the owner one by one. Built locally with synthetic data. Migration `0243_contract_visits.sql`.

## Context

A maintenance contract promises the customer a visit every so many months. Flie knew the contract and the plan, but not that they belong together, so a visit was easily forgotten.

## Decision

- **A contract can say how often it promises a visit** (`visitMonths`, 1 to 120, optional).
- **A visit is an ordinary shift** at the contract's site, with the contract's name as its note. It follows the plan's rules: the worker must be assigned to the site, and shifts may not overlap. It lands in the draft plan, and workers see it once the office publishes. It is moved or removed on the Plan page.
- **`contract_visits` only links** a shift to its contract, and goes with either. Removing a contract keeps the shift, because people may count on it.
- **The next visit** is the first one planned from today on. Otherwise it is the last one planned plus the interval, or the start plus the interval in the first one. Once that is over and no visit was planned from here, the page says that Flie does not know when the last visit was.
- **The Overview names a contract** whose next visit falls within 45 days, or has passed, and is not planned.
- **A visit is "planned", never "done".** Flie does not know whether it took place.
- Sending the same visit again plans it once. No visit can be planned after the contract stopped. Administrators only, while the maintenance register is on.

## Limits

- Shifts that were planned on the Plan page are not linked, and a visit that is removed and planned there again loses its link.
- Old shifts leave under the plan's keeping period and take the link with them, so with a long interval the last visit can become unknown.
- Nothing is planned by itself, and the customer is not told.

## Alternatives considered

- **A record of its own for a visit.** Rejected: the plan would not know that the worker is busy.
- **Guessing the contract from the site.** Rejected: a site can have several contracts and other work.
