# ADR 0193 — Defects reported by customers

Status: accepted by the agent on 24 December 2026 for [BC64](../belgian-construction/bc64.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed. Register entry: [D-3e4bd15e-c3ce-4e3a-a24e-e5c4961edab1](../decisions-details.md#d-3e4bd15e-c3ce-4e3a-a24e-e5c4961edab1).

## Context

The office follows complaints in Flie ([ADR 0130](0130-after-sales.md)), but types each one after a call. Customers with access already sign in to their own area ([ADR 0029](0029-customer-access.md)).

## Decision

- **A company choice, off by default** (`customerDefects`, a row of `company_choice_values`). It works only while `afterSales` is on too.
- **A report opens a complaint file** at one of the project's sites, with state *new* and payment *not decided*. There is no second inbox: the office handles it as any other file, and the Overview counts it.
- **The customer sees their own words and how far it is**: received, being worked on, done or not taken on. Never the office's text, notes or the reason of a refusal; the page tells them to ask.
- **The words are kept apart** (`customer_defect_reports`, migration 0260), because the office may rewrite the file's description.
- **At most ten open reports per customer.** A repeated request after a lost answer adds nothing twice.
- **Flie says nothing about a guarantee**, sends no message, and tells the customer to call for help at once in case of danger.

## Personal data

The report links a customer to a file and holds free text. It goes with the file, is in the customer's export, and is deleted when the customer is erased. The file then stays without the customer's name; its description may still name them, so the office corrects or removes it. The text is not encrypted, as with the file's own description.

## Limits

- Only projects the customer may see today: not an archived project, nor after their access ended. Complaints about older work still come by phone or letter.
- No photos from the customer yet, and not on the read-only link, which allows no action.
- Flie does not say whether a report here counts as the notice of a defect that a law or contract asks for. No lawyer checked it.
- The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A list of reports the office turns into files.** Rejected: a second place to look, and a report could wait there unseen.
- **Showing the customer the whole file.** Rejected: it holds the office's own notes and the names of others.
