# ADR 0133 — What customers paid, and the reminder of a late invoice

Status: the owner accepted ticket [BC66](../belgian-construction-plan.md#ticket-bc66) on 24 December 2026, with the other fourteen of BC64 to BC78, under [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5). The details here were accepted by the agent on 2026-12-24 and have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0186_invoice_payments.sql`.

## Context

Flie issues invoices ([ADR 0068](0068-invoices.md)) and did not know which were paid. A private customer's payments are personal data. For a debt of a consumer, art. XIX.2 of the Economic Law Code allows costs only after a first, free reminder and a term of at least fourteen calendar days.

## Decision

- **A company choice, off by default** (`customerPayments`): **Settings → Company choices → Payments by customers** ([ADR 0045](0045-company-choices.md)). While it is off nothing is listed or added; an entry can still be removed and the period keeps running.
- **Four kinds of entry per issued invoice:** a payment, a part the customer paid to RSZ or the tax service, a refund, and a reminder that was sent. An entry is never changed: it is removed and recorded again. The withheld part counts as paid.
- **What is open** is the invoice, less its issued credit notes, payments and withheld parts, plus refunds. The browser works it out and groups the invoices: not due, 1 to 30, 31 to 60 and more than 60 days late, without a due day, disputed, paid too much, paid. The due day itself is not late.
- **The office chooses the kind of customer** (private person, business, public authority). Until it does, the reminder follows the rules for a private person.
- **A disputed invoice gets no reminder**, and does not count as late on the Overview.
- **The reminder is a text to print or copy.** It names the seller and its number, the invoice, what is open and the last day to pay, and says that it is free, with no interest and no costs. A later reminder sent while the first term still runs keeps that term's last day. The office can type what its terms claim after the term (the penalty clause); the letter then states it, as art. XIX.2, § 3, 1° asks, and Flie does not keep it. Flie sends nothing; the office records that it was sent.
- **Administrators only.** Anyone else gets 404, as for the invoices. Audit events hold the kind of entry, never an amount or a day.
- **Kept as long as payments to subcontractors** (`payment_years`), counted from the invoice and its last entry. The invoice stays.

## How the texts are read

Not checked by a specialist.

| Text | Reading |
| --- | --- |
| Economic Law Code, art. XIX.2 (`economic-law-code-2013`, `p-4af995514d12ed5891750bbc`) | At least fourteen calendar days that begin on the third working day after posting, or the day after sending electronically. The first and the last day are both in the term: it ends thirteen days after it began |
| The same Code, art. XIX.2, § 3 | A first reminder also states the amount of the penalty clause, the creditor and its number, what the debt is for, its due day and the term. Without the amount it is not complete where a penalty clause applies; whether § 3 asks all of it without such a clause is for a lawyer |
| The same Code, art. I.1, 9° | Working days are all days but Sundays and public holidays, so a Saturday counts. A term in working days that ends on a Saturday moves to the next working day |
| Act of 2 August 2002, art. 4, § 1 | Between businesses 30 days from the day after receipt when nothing was agreed, and at most 60 by agreement. The page says so where an invoice has no due day; it works out no day, because the day of receipt is not known |

A letter posted on Wednesday 23 December 2026 gives a term from 28 December to 10 January. The text of the reminder always uses the later, postal term.

## Not in this slice

Working out interest and costs (art. XIX.4; the law on late payment between businesses), reading a bank file, sending the reminder, and asking a customer for proof of what they withheld. The weekly office e-mail counts late invoices since 26 December 2026 ([ADR 0137](0137-office-registers.md)). The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A second number of years.** Rejected: one more setting for the same kind of record.
- **"Paid" as a tick.** Rejected: it cannot hold a part payment, a withheld part or a refund.
- **Proposing costs after the term.** Rejected: whether the contract allows them, and how much, is not something Flie can know.

## Amendment: interest, costs and the bank file (24 December 2026)

The office can work out interest and costs on a late invoice, with a letter ([ADR 0177](0177-interest-and-costs-on-late-payment.md)); the first reminder still asks neither. Payments can be recorded from a bank file read on the device ([ADR 0178](0178-matching-a-bank-file.md)).

## Amendment: by e-mail (24 December 2026)

An administrator can e-mail the reminder from the same page, as a company choice that is off by default ([ADR 0190](0190-letters-by-email.md)). It is then recorded on the invoice by itself, and its text gives the term that starts the day after sending.

## Amendment: a customer who paid too much (30 December 2026)

Accepted by the agent. The list of payments had a group for invoices that were paid too much, for example when a credit note came after the payment, but nothing pointed to it. The company could keep a customer's money without noticing.

- **A line on the Overview and a count in the weekly office e-mail** ([ADR 0137](0137-office-registers.md)): how many invoices were paid too much, without a customer or an amount. They disappear once the refund is recorded.
- **Every such invoice counts,** also when the difference is a few cents or the customer disputes something. Whether and when the money goes back is for the office; Flie asserts no legal term.
- **Only while the company follows payments,** and as long as it keeps them. No migration and no new company choice.
- **The refund** can be read from the bank's file ([ADR 0178](0178-matching-a-bank-file.md#amendment-money-that-went-back-to-a-customer-30-december-2026)).

Evidence: [EV-e2a60d25-c07d-47bb-b07d-4894f47fbeb5](../evidence/ev-e2a60d25-c07d-47bb-b07d-4894f47fbeb5.md).

## Amendment: one letter for several late invoices (2 January 2027)

Accepted by the agent. A customer with several late invoices got a letter per invoice. Pages only: no migration, no new reading and no new personal data.

- **The page of payments lists customers with two or more late invoices.** A company number names the customer; without one, only the same name and address do. Disputed invoices, money held back and invoices without a due day stay out, as they do for a reminder of their own.
- **The letter keeps what a first reminder must say** (Economic Law Code, art. XIX.2, § 3) for every invoice: the work, its day, its due day, what was paid and what is left. It then gives the total. It asks no interest and no costs.
- **One last day for the whole letter:** the latest that any invoice in it gives. Nobody gets less time than with a reminder of their own, and some get more.
- **An invoice whose kind of customer is unknown** makes the letter follow the rules for a private person, and the page says so.
- **After sending, one button records the reminder of today on every invoice** that has none of today yet. When one fails, pressing again adds only what is missing.
- Sending this letter by e-mail from Flie followed the same day ([ADR 0190](0190-letters-by-email.md#amendment-one-e-mail-about-several-late-invoices-2-january-2027)). Interest for several invoices of a business or an authority followed too ([ADR 0177](0177-interest-and-costs-on-late-payment.md#amendment-all-late-invoices-of-a-customer-at-once-2-january-2027)). An AI reading; no lawyer checked it.

Evidence: [EV-d71a6881-d372-4282-8676-d46dc77621bd](../evidence/ev-d71a6881-d372-4282-8676-d46dc77621bd.md).
