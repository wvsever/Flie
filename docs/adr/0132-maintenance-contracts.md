# ADR 0132 — Maintenance contracts and their renewal

Status: accepted by the agent on 24 December 2026, for [BC76](../belgian-construction/bc76.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). It follows the maintenance register’s company choice, off by default. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

A maintenance contract with a consumer that renews by itself needs a clause in a fixed form, and from 1 May 2027 a reminder in time (Economic Law Code, art. VI.91; § 1/1 inserted by the act of 20 April 2026).

## Decision

- **Part of the maintenance register** ([ADR 0116](0116-maintenance-register.md)) and its choice `maintenanceRegister`: no second switch.
- **A contract** (`maintenance_contracts`, migration 0185) stands at a site: what it covers, number, customer, consumer or business, start, end, months of renewal, last day to object, notice after a renewal, the day the customer was reminded and the day it stopped. The last day to object is typed from the contract, never derived.
- **The reminder day**, fifteen days before the last day to object, is worked out in the browser, only for a consumer's contract of more than a month that renews by itself. It is a **duty** when that day falls on or after 1 May 2027, **not required yet** when the last day to object falls before it, and **unclear, ask your adviser** in between, because the act has no transitional rule. An unknown kind of customer or last day gives *unknown*. On a weekend day or public holiday the page advises to send it earlier; the law read moves no day.
- **Notice:** a warning when the contract asks a consumer more than two months after a renewal (§ 2). The papers never print more than two.
- **Two papers:** the reminder, and the clause in bold in a box for the front of the first page (§ 1). The way to object is left open for the office to fill in. Flie sends nothing.
- **It renewed** moves both days by the months of renewal and forgets the reminder, only after the end has passed and the office confirms it.
- **The Overview** names a contract whose next day falls within 45 days. Administrators only.

## Alternatives considered

A nightly renewal, which would record a renewal nobody confirmed; a switch of its own, for one more question on a long page.

## Consequences

A contract that stopped, or ended without renewal, goes under ended-record retention; a running one keeps its site. The customer's name is free text on the contract. Not in this slice: a customer's invoice per period, a visit planned from the contract, e-mail (all built since, see the amendments of ADRs 0173, 0181 and 0190). For a specialist: the period between, and whether a contract with an owners' association is a consumer's. The Dutch and French texts need a native speaker's review.

## Amendment: invoices per period (24 December 2026)

A contract can hold how often it is invoiced and its price, and a period starts a draft invoice ([ADR 0173](0173-invoices-started-from-a-paper.md), migration 0233).
