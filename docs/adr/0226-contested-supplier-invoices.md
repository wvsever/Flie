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

Not built: contesting several invoices in one letter, sending it by Peppol, and reading the supplier's reply. Since 30 December 2026 the office can e-mail the letter ([ADR 0190](0190-letters-by-email.md), last amendment).

## Alternatives considered

- **Shipping a number of days.** Rejected: the law names none, so the company chooses.
- **Leaving the whole invoice out of the payments.** Rejected: what is not in dispute stays due.

Evidence: [EV-950aff28-37de-43fa-a81c-7bc649130fa0](../evidence/ev-950aff28-37de-43fa-a81c-7bc649130fa0.md). The Dutch and French texts need a native speaker's review.
