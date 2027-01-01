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
- Not read: camt.052 and camt.054, and card details. Money that went out is read since 30 December 2026; see the last amendment.
- The layouts were tested with invented files, not with a file of a real bank. The camt.053 reading was not checked against the official schema.

## Alternatives considered

- **Recording a sure match without asking.** Rejected: a customer can name the wrong invoice.
- **Reading the account over a bank connection.** Rejected: it needs a licensed provider, costs money and would hold bank credentials.
- **Recognising a customer by account number.** Rejected: it means storing account numbers.

## Amendment: CSV exports (24 December 2026)

The page also reads a CSV export. No official layout was found: each bank names and orders its columns in its own way, and the exact columns of the Belgian banks could not be confirmed. Flie therefore claims to know no bank's file.

- **The office confirms the columns.** Flie proposes the day, the amount, the payer, one or two messages, the currency and the status from Dutch, French and English column names. The page shows the first payments as they would be read. The list of payments appears only after the office confirms.
- **Refused, not guessed.** A day is read with the day first or the year first; any other form stops the file. The decimal mark must follow from the whole column: "1.250" alone is refused. A row with more fields than names stops the file, because a separator inside a text moves the columns.
- **Money that went out** is recognised by a negative amount. A column without any negative amount gets a warning, because some banks write the direction in another column.
- **Left out:** payments that the bank refused or has not made yet, when the file says so. An amount in another currency than euro stops the file; without a currency column the page says that it reads euro.
- **Account numbers** are taken out of every text that is shown, whichever column they stand in.
- **The id of a payment** is a digest of its day, amount, payer and message, because a CSV file holds no reference that every bank gives. The digest is stored with a recorded payment. It cannot be read back, but somebody who already has all four facts could check a guess. The same payment read from a CODA file has another id; the hint about a payment typed by hand then shows.
- Nothing is stored about the columns: they are proposed again for each file.

Tested with invented files only.

## Amendment: money that went out (30 December 2026)

Accepted by the agent for ticket [BC70](../belgian-construction/bc70.md). After a payment file ([ADR 0179](0179-payment-file-for-the-bank.md)) or a transfer, the office marked each supplier invoice as paid by hand, although the bank's statement holds the same facts. A page beside **Supplier invoices to pay** now reads the debits of the same three kinds of file.

- **The same reader and the same rules** as for money that came in: on the device only, whole files or nothing, no account numbers, and a person confirms each part. In a CSV file money that went out is negative, or stands in a column of its own.
- **A number alone is not enough.** Two suppliers can use the same invoice number, so an invoice is filled in only when its number comes with its supplier's name or its amount, or when name and amount are both the same for one invoice.
- **One debit for a whole payment file** is recognised by the total of that file, within ten days of the day it asked for. Its invoices are then proposed one after the other, with the amounts of the file, up to forty.
- **What is stored** is an ordinary link of [ADR 0135](0135-supplier-invoices-to-pay.md): a day and an amount. When a payment to that company is recorded in Flie within a week, with enough left, the link goes to that payment and the page says so, so nothing counts twice.
- **What went to RSZ or the tax service** has another receiver; the office chooses that invoice itself, and the page says so.
- **Flie does not say that a payment was allowed,** and still pays nothing.
- **Administrators only.** No migration, no new route on the server, no new personal data and no company choice.

Limits: a transfer that comes back later is a credit, so the page does not notice it; the office removes the link under **Supplier invoices to pay**. A supplier's name must be the same, apart from capitals, accents and signs. Tested with invented files only.

Evidence: [EV-4ec0e152-780a-44f1-b948-b535a9559fc3](../evidence/ev-4ec0e152-780a-44f1-b948-b535a9559fc3.md).

## Amendment: money a supplier paid back (30 December 2026)

Accepted by the agent for tickets [BC66](../belgian-construction/bc66.md) and [BC70](../belgian-construction/bc70.md). A supplier's refund comes in on the same account as customers' payments. The page for money that came in did not know it, so the office had to record it elsewhere by hand.

- **One list for money that came in:** next to the customers' open invoices it holds suppliers' open credit notes. The page says when a payment would close a credit note, and stores it as a refund ([ADR 0135](0135-supplier-invoices-to-pay.md)).
- **A supplier's number alone is not enough,** as for money that went out: it is filled in only with the supplier's name or the amount beside it. For the company's own invoices the number is enough, because the company gives it once.
- **The two pages link to each other,** because one statement holds both directions.
- **Only while the company follows customers' payments** ([ADR 0133](0133-customer-payments-and-reminders.md)), as the page itself. Without that choice the office records a refund on the list of invoices to pay.
- **Administrators only.** No migration, no new route on the server, no new personal data and no company choice.

Evidence: [EV-671a867a-e8da-4cf7-be18-a6ad6e61ac31](../evidence/ev-671a867a-e8da-4cf7-be18-a6ad6e61ac31.md).

## Amendment: money that went back to a customer (30 December 2026)

Accepted by the agent for ticket [BC66](../belgian-construction/bc66.md). The page for money that went out knew only suppliers, so a refund to a customer had to be typed by hand.

- **Next to the suppliers' invoices** the page holds the company's own invoices on which a customer paid too much. The page says so before the office records the refund, which becomes an ordinary refund entry of [ADR 0133](0133-customer-payments-and-reminders.md).
- **The number alone is not enough here either:** a supplier can use the same number. The customer's name or the exact amount has to be there too.
- **Only while the company follows customers' payments.** Without that choice the page shows suppliers only, as before.
- **Administrators only.** No migration, no new route on the server, no new personal data and no company choice.

Evidence: [EV-e2a60d25-c07d-47bb-b07d-4894f47fbeb5](../evidence/ev-e2a60d25-c07d-47bb-b07d-4894f47fbeb5.md).

## Amendment: receipts paid back to a worker (30 December 2026)

Accepted by the agent for ticket [BC14](../belgian-construction/bc14.md). A repayment of expense receipts leaves the same account as payments to suppliers, but the office had to type its day by hand on another page.

- **Beside the invoices** the page for money that went out holds each person's approved receipts that are still to pay back: all of them together, and each one alone. The match is the amount and the person's name, never a number.
- **Whole receipts only.** A receipt is paid back or it is not ([ADR 0037](0037-expense-receipts.md)), so another amount than their total is not recorded; the page says to tick the right receipts under **Expense receipts**. A payment from before one of the expenses is refused as there.
- **The day only.** The confirmed repayment is stored as the ordinary day of repayment, without a link to the bank's payment. While the page is open it shows the payment as recorded. When the file is read again later, the page says that somebody may have recorded it already, from what each person got back per day in the last 100 days (`repaid` in `GET /expense-receipts/repayment`).
- **Administrators only,** who saw these names and amounts already. No migration, no new personal data and no company choice. The bank's file still never leaves the device.

The transfer for some of a person's receipts followed in the last amendment below. Not built: one transfer for wages and receipts together, and two repayments to one person on one day, which are not recognised when the file is read again.

Evidence: [EV-755feef2-d6c1-4249-aa24-976aeaef2fc1](../evidence/ev-755feef2-d6c1-4249-aa24-976aeaef2fc1.md).

## Amendment: a transfer for some of a worker's receipts (1 January 2027)

Accepted by the agent for ticket [BC14](../belgian-construction/bc14.md). A repayment often leaves out a receipt that came in later. The page then knew only all receipts or one, and the office had to add up and tick them elsewhere.

- **Flie looks for receipts that add up** to what is left of the payment: two or more of the person the bank names, and none from after the payment. They are named by their days.
- **Filled in only when one set fits,** and no other invoice or receipt does by name and amount. Two or three sets are offered without a choice made. With more sets, or with more than sixteen open receipts of that person, a fit says nothing and none is offered.
- **Stored as before:** the day of repayment of exactly these receipts, once an administrator confirms. No migration, no new route, no new personal data and no company choice.

Evidence: [EV-4a4b57ff-836e-47f7-9394-ec15509a082f](../evidence/ev-4a4b57ff-836e-47f7-9394-ec15509a082f.md).
