# ADR 0173 — Invoices started from a contract period or a stop sheet

Status: accepted by the agent on 24 December 2026 for tickets [BC76](../belgian-construction-plan.md#ticket-bc76) and [BC93](../belgian-construction-plan.md#ticket-bc93), within what the owner accepted in [D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8), [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5) and [D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4). Built locally with synthetic data. Migration `0233_invoice_origins.sql`.

## Context

A maintenance contract is invoiced every month, quarter or year, and a period is easily forgotten or invoiced twice. The settlement sheet of a stopped job already holds the lines that the final invoice repeats.

## Decision

- **A contract can say how often it is invoiced and at what price per period**, without VAT. The page then lists the last twelve periods that began and the next one, each with its invoice or a button.
- **The button makes a draft, never an issued invoice.** It is for the project of the contract's site. The office picks the VAT rate, checks and issues it in the usual way ([ADR 0068](0068-invoices.md)).
- **One invoice per period and per stopped job.** `invoice_origins` keeps what a draft was started from. The server refuses a second one while the first exists, also when two people press at once. A discarded draft or an invoice credited in full frees the period.
- **The stop sheet becomes lines** for the customer: work done, material and what else the office put on the sheet, less what was invoiced before. Work done keeps the rate of the quotation; goods and lost profit get the rate the office picks.
- **No VAT rate is chosen by Flie.** The Court of Justice held on 28 November 2024 ([C-622/23, rhtb](https://publications.europa.eu/resource/celex/62023CJ0622), read on 24 December 2026) that the amount contractually due after a customer ends a contract for services that the supplier had begun and was ready to complete is payment for a service, so VAT applies. The page says so and advises to ask the accountant. No position of the Belgian tax authority was found. This is an AI review; no lawyer checked it.
- **Administrators only**, as all invoices. The audit names the kind of origin, never an amount or a name.

## Limits

- A last period that is shorter keeps the full price; the page asks to check it.
- Nothing is invoiced by itself and nobody is reminded of a period.
- A removed contract takes the link with it; the invoice stays.
- The invoice of a stopped job deducts what was invoiced, not what was received. A sheet with more than 200 lines cannot become an invoice.

## Alternatives considered

- **Making the drafts at night.** Rejected: an invoice nobody asked for, and calls the nightly run does not have.
- **Recognising the invoice by its text.** Rejected: the office may change the text.
