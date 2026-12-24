# ADR 0178 — Matching a bank file with open invoices

Status: accepted by the agent on 24 December 2026 for ticket [BC66](../belgian-construction-plan.md#ticket-bc66), within what the owner accepted in [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5). Built locally with synthetic data. No migration.

## Context

The office types each customer payment by hand ([ADR 0133](0133-customer-payments-and-reminders.md)), while the bank already gives the same facts in a file.

## Decision

- **The file is read on the device and never sent.** It is gone when the page closes. Account numbers in it are not read out or shown.
- **Two formats:** CODA version 2, read after Febelfin's standard 2.7, and the ISO 20022 statement camt.053. Accounts in euro only.
- **A damaged file is refused as a whole.** The totals at the end of a CODA file must agree with its movements.
- **Only booked money that came in** is listed. Money the bank turned back or has not booked is counted and left out.
- **Flie proposes, a person records.** An invoice is filled in when the message names its number, or when the amount and the name are both the same for one invoice only. The rest of the open invoices can be picked, and a payment can be split over up to ten.
- **What is stored** is an ordinary payment entry: a day and an amount. No name, message or account number of the payer.
- **Never twice.** The id of the entry comes from the payment in the file, so opening the same file again shows what is recorded, and the server refuses a second one. A payment typed by hand with the same amount within a week is pointed out.
- **Administrators only**, and only while the company follows payments by customers.

## Limits

- The same payment read from a CODA and from a camt.053 file, or from a file in which the bank changed its reference, has another id. The hint about a payment typed by hand then still shows.
- Not read: CSV exports, camt.052 and camt.054, card details, and money that went out.
- The layouts were tested with invented files, not with a file of a real bank. The camt.053 reading was not checked against the official schema.

## Alternatives considered

- **Recording a sure match without asking.** Rejected: a customer can name the wrong invoice.
- **Reading the account over a bank connection.** Rejected: it needs a licensed provider, costs money and would hold bank credentials.
- **Recognising a customer by account number.** Rejected: it means storing account numbers.
