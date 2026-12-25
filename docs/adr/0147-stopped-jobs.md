# ADR 0147 — A job the customer stops, on one sheet

Status: the owner accepted ticket [BC93](../belgian-construction-plan.md#ticket-bc93) on 24 December 2026, with BC79 to BC84 and BC86 to BC92. The details here were chosen by the agent on 2026-12-24 and have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0200_project_stops.sql`.

## Context

A customer who cancels a signed job must, under the law, compensate the contractor's costs, work and lost profit. The figures sit in the quotation, time sheets, material notes, orders and invoices.

## Decision

- **One record per project:** why it stopped, the day, how the customer told it, the contract's day, whether the price was fixed, the share carried out per accepted quotation line, what was bought and whether it can be returned, and what was received.
- **One page gathers the rest:** approved hours as a total, material and deliveries, later shifts, open orders, accepted lines and what was invoiced. Flie cancels no shift and no order.
- **A sheet in two versions.** The company's shows the margin per line, the customer's does not. Work done, goods that cannot be returned and the planned margin of what was not carried out are separate lines, so nothing counts twice. Received money is deducted. A line without a cost says "margin not known" and is not counted.
- **No sheet** after a withdrawal within 14 days, a serious failure, another reason, for a public contract, without the contract's day, or under the old article when the price was not fixed. The page says why.
- **The contract's day decides the article:** from 1 September 2027 the new one, before it the old one.
- **Who sees it:** administrators everything. A supervisor of one of the project's sites sees hours, material without amounts and the later shifts there.
- **Kept with the project** and deleted with it. Always on: it holds no personal data beyond the project.

## How the texts are read

Not checked by a specialist.

| Text | Reading |
| --- | --- |
| Old Civil Code, art. 1794 (`civil-code-1804-contracts-part`, `p-46ab9af1fdce6c2362742aab`) | For fixed-price work: costs, work and what could have been earned |
| Civil Code, art. 7.4.32 (`civil-code-book-7-2026`, `p-ae64abdc88dd8844422050b8`) | Losses, work done and, unless custom differs, lost profit |
| Law of 22 July 2026, art. 49 (`civil-code-book-7-act-2026`, `p-9b050d20d4c883a5b70e6267`) | Contracts before 1 September 2027 keep the old rule, unless the parties agree otherwise |

## Limits

- A clause in the contract may set another sum, and can be unfair towards a consumer. Flie does not judge it.
- What must be deducted for work the crew then does elsewhere is not worked out.
- Hours are read back at most 371 days; the page says so when the job is longer.
- The demo company has no stopped job.

## Alternatives considered

- **Working out the share done from hours.** Rejected: hours are not progress; the office types it.
- **Making an invoice from the sheet.** Rejected for now: the amount is negotiated first.

## Amendment: an invoice from the sheet (24 December 2026)

The sheet can start one draft invoice ([ADR 0173](0173-invoices-started-from-a-paper.md), migration 0233).
