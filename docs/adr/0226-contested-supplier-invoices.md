# ADR 0226 — Contesting a supplier's invoice

Status: accepted by the agent on 30 December 2026, within [BC124](../belgian-construction/bc124.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review, not a lawyer's.

## Context

Flie shows when a supplier invoices more than arrived ([ADR 0086](0086-purchases-and-deliveries.md)), but not what the company answered. Between companies, silence on an invoice can count as proof (Civil Code, art. 8.11, § 4). That article names no number of days. Another rule names one month: contesting a reverse-charge invoice that is wrong because the customer files no periodic VAT returns (royal decree no. 1, art. 20). The page says so.

An AI review of 30 December 2026 checked these rules against the official texts and corrected them ([report](../legal-review-2026-12-24/24-purchases-invoices.md)); no lawyer did.

## Decision

- **One answer per invoice** (table `supplier_invoice_answers`, migration 0330): nothing to object, or contested with the amount in dispute, VAT included, and the letter.
- **A draft answers nothing.** Only a day on which the letter was sent makes it an answer. Later a person notes that it was solved.
- **The letter is prefilled** in the browser from the order, the quantities that arrived and the prices; a person changes and sends it. It is kept, because it is the proof.
- **What is in dispute is not asked for payment.** It stays out of what Flie proposes to pay, the payment file and the count of invoices due, until it is solved, the invoice is approved, or a credit note set off after the contest reduces it. The rest of the invoice stays payable.
- **A company choice, off by default:** `invoiceAnswerDays` (days without an answer after which the Overview names an invoice). Flie calls no day too late.
- **Administrators only.** No new kind of personal data.

## Consequences

- A Worker rolled back to the previous version ignores the answers and asks the whole invoice again.
- Recording a payment of a contested invoice stays possible: nothing is blocked.

Several invoices in one letter came on 31 December 2026, see the amendment below. Not built: sending it by Peppol, and reading the supplier's reply. Since 30 December 2026 the office can e-mail the letter ([ADR 0190](0190-letters-by-email.md), last amendment).

## Alternatives considered

- **Shipping a number of days.** Rejected: the law names none, so the company chooses.
- **Leaving the whole invoice out of the payments.** Rejected: what is not in dispute stays due.

Evidence: [EV-950aff28-37de-43fa-a81c-7bc649130fa0](../evidence/ev-950aff28-37de-43fa-a81c-7bc649130fa0.md). The Dutch and French texts need a native speaker's review.

## Amendment, 31 December 2026: several invoices in one letter

Accepted by the agent within [BC124](../belgian-construction/bc124.md). Page only: no migration.

- **On the letter's page** the office ticks other open invoices of the same supplier (same company number). Approved invoices and invoices with something in dispute are not offered, and one whose letter was already sent is refused, because that letter is the proof.
- **Each invoice keeps its own answer**: its own amount in dispute, and the same letter and day. So the payments, the reminder and the list work as before. The letter is stored once per invoice.
- **Every ticked invoice must be named** in the letter by its number, or the page does not save.
- **By e-mail** the server dates the invoice the letter was sent from; the page then dates the others. When the page is closed in between, the others stay drafts, which the list still shows.
- The page saves the others first and this invoice last, so it says "saved" only when all are.

Rejected: a letter as a record of its own that points to invoices. It needs a migration and a second rule for what is in dispute, for the same result.

Evidence: [EV-1deeac52-b9a3-4861-8685-8ae7fe62a465](../evidence/ev-1deeac52-b9a3-4861-8685-8ae7fe62a465.md).
