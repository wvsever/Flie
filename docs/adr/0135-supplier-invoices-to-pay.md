# ADR 0135 — Supplier invoices to pay, and what settled them

Status: the owner accepted ticket [BC70](../belgian-construction-plan.md#ticket-bc70) on 24 December 2026, with the other fourteen of BC64 to BC78, under [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5). The details here were accepted by the agent on 2026-12-24 and have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0188_supplier_invoice_settlements.sql`.

## Context

Supplier invoices ([ADR 0080](0080-supplier-invoices.md)), payments and withholding checks ([ADR 0053](0053-advice-before-a-payment.md)) were recorded side by side, without a link, so the office could not see what was still open this week.

## Decision

- **A link settles an invoice, in whole or in part.** It names exactly one of: a payment recorded in Flie, a credit note from the same company, or a day of payment for one that is not recorded in Flie.
- **One payment can settle several invoices.** What it can settle is what was paid and withheld together. The server refuses a link to another company, or for more than the invoice, payment or credit note still has, and checks again while writing.
- **A payment corrected to zero settles nothing:** the invoice opens again and the page says why.
- **The browser proposes, a person links.** A payment that names the invoice's number comes first, then one of the same amount.
- **The list goes by due day:** overdue, this week (today and the next seven days), later, without a due day. Beside each invoice stand the advice of the latest withholding check for a payment today, and whether it was approved against its order ([ADR 0086](0086-purchases-and-deliveries.md)). Neither blocks anything.
- **Flie pays nothing**, prepares no transfer and never says that a payment may be made.
- **Administrators only.** A link goes with its invoice or its payment, whichever goes first. It is not a company choice, because it stores no new personal data.

## Not in this slice

A payment file for the bank (added the same day, see below), a link made from the payment screen (added on 26 December 2026, see below), and an e-mailed reminder (counted in the weekly office e-mail since 26 December 2026, [ADR 0137](0137-office-registers.md)).

## Alternatives considered

- **Linking by itself when the number matches.** Rejected: a reference is typed by hand and one payment often covers more than one document.
- **A tick "paid" on the invoice.** Rejected: it hides part payments and credit notes.

## Amendment: a payment file (24 December 2026)

The browser can make a file with transfers for the bank, and the server remembers which invoices went into it ([ADR 0179](0179-payment-file-for-the-bank.md), migration 0241). Flie still pays nothing and never says that a payment may be made.

## Amendment: linking from the payments page (26 December 2026)

Accepted by the agent. The page with the payments to a company ([ADR 0053](0053-advice-before-a-payment.md)) now shows under each payment which supplier invoices it settled and what of it no invoice names. With something left and an open invoice of the same company, the office links one there: first the invoice whose number the payment's reference names, then one of exactly that amount, then by due day. It uses the same request and the same refusals as the list of invoices to pay, where a link is undone. If the invoices cannot be read, the payments stay as they were. No migration and no new data. Evidence: [EV-c3325cae-3cff-4277-87e7-0ac0aa6ab6f0](../evidence/ev-c3325cae-3cff-4277-87e7-0ac0aa6ab6f0.md).

## Amendment: an invoice that looks like a worker's receipt (27 December 2026)

Accepted by the agent, for the matching of receipts with purchases that [BC14](../belgian-construction/bc14.md) left open. A worker pays for something on site and hands in the receipt; the supplier's invoice for the same purchase also reaches the office, which then pays it a second time.

- **A note on the invoices to pay and in the payment file:** the day and amount of the receipt, and the day it was paid back. Never the worker's name.
- **What counts as alike:** the same amount with VAT and the same number or the same day; or the same number and supplier when the amount differs. Numbers and names are compared without spaces, signs and capitals. An amount alone says too little.
- **Compared:** receipts that wait or were approved ([ADR 0037](0037-expense-receipts.md)), from 60 days before the oldest invoice still open, with invoices still open. A receipt often has no number, because typing it is optional, so a missing note proves nothing.
- **Nothing follows from it.** The office decides. When it is the same purchase, it records the invoice as paid on that day, or doesn't pay the receipt back.
- **Administrators only,** who see both lists already. No migration, no new record and no company choice.

Evidence: [EV-d45bd359-97b0-43d3-a0f6-dd42ca65c1c9](../evidence/ev-d45bd359-97b0-43d3-a0f6-dd42ca65c1c9.md).

## Amendment: the same note where receipts are paid back (27 December 2026)

Accepted by the agent. The note above helps only while the invoice is still open. When the company paid the invoice first, the office could still pay the worker back for the same purchase. The list of receipts to pay back ([ADR 0037](0037-expense-receipts.md)) now names each supplier invoice that looks like a receipt: supplier, number, day and amount with VAT.

- **The same comparison** as above, with every approved receipt still to pay back and with invoices from 60 days before the oldest of them, **paid or not**. Credit notes are left out.
- **Nothing follows from it.** The box stays ticked. When it is the same purchase and the company paid it, the office marks that no repayment is needed.
- **Administrators only,** who see both lists already. No migration, no new record and no company choice.

Evidence: [EV-f08cac65-fa19-4f2e-9862-3ad5f9fd1676](../evidence/ev-f08cac65-fa19-4f2e-9862-3ad5f9fd1676.md).

## Amendment: a credit note still to set off (27 December 2026)

Accepted by the agent. A credit note could settle an invoice, but only somebody who opened the list of sources saw that one was waiting. The office could pay the whole invoice while the supplier still owed it money.

- **A note beside each open invoice,** on the invoices to pay and in the payment file: the number of the same company's credit note and what of it is still to set off. With several invoices of that supplier, each shows it.
- **Nothing follows from it.** The amount in the payment file stays what is open. Whether the credit note belongs to this invoice is for the office, which links it as before.
- **Also corrected:** the payment file asked for the name and account number before the company's own details had arrived, and those then replaced what somebody had typed. The form now waits for them.
- **Administrators only,** who see both already. No migration, no new record and no company choice.

Evidence: [EV-60412d91-f045-4372-81ef-73e744222a33](../evidence/ev-60412d91-f045-4372-81ef-73e744222a33.md).

## Amendment: money the company holds back (30 December 2026)

Accepted by the agent. The office could note that it holds money back from a subcontractor on an invoice ([ADR 0131](0131-held-amounts.md)), but the list of invoices to pay and the payment file still proposed the whole open amount. Money meant as security could be paid out by oversight.

- **What is open does not change.** The invoice still asks it, and the accounts must agree with the invoice, as for customers ([ADR 0172](0172-links-between-papers.md)). Beside it stands what is held back until a release.
- **What is asked now** is the open amount without the held money. The totals per due day, the amount proposed under "Paid" and the amount proposed in the payment file ([ADR 0179](0179-payment-file-for-the-bank.md)) follow it. The office can type more, up to what is open: Flie blocks nothing.
- **Once only held money is left,** the invoice moves to a group of its own and is no longer overdue. It then proposes the held amount, for the day it is released.
- **The Overview and the weekly e-mail** count an invoice only when it asks more than what is held, as they do for customers' invoices.
- **"Before a payment"** starts with the same amount since the [amendment of ADR 0073](0073-proposed-withholding.md#amendment-30-december-2026-what-is-still-to-pay-of-an-invoice) of the same day.
- **Not checked:** whether money may be held back, and for how long. That is for the contract.
- **Administrators only,** who see both lists already. No migration, no new record and no company choice.

Evidence: [EV-6fbcc811-848e-4695-b4b3-ec385ecb5f8c](../evidence/ev-6fbcc811-848e-4695-b4b3-ec385ecb5f8c.md).

## Amendment: a credit note the supplier paid back (30 December 2026)

Accepted by the agent. A supplier's credit note could only be set off against an invoice. When the supplier paid the money back instead, nothing could close it: Flie kept asking to set it off, and the office could deduct the same amount a second time.

- **"Paid back" on a credit note,** on the list of invoices to pay: the day and the amount. It may be a part; what is left can still be set off. Set-offs and refunds together never exceed the credit note.
- **Stored as the link that a typed day already was,** with the credit note itself as the settled document. No migration. It is undone, deleted and kept as long as every other link.
- **Only a day.** A payment recorded in Flie goes to a supplier, so it cannot say that money came back.
- **By hand,** or from the bank's file since the [amendment of ADR 0178](0178-matching-a-bank-file.md#amendment-money-a-supplier-paid-back-30-december-2026) of the same day.
- **Administrators only,** who see both already. No new personal data and no company choice.

Evidence: [EV-cf23dafc-1a32-4b03-a648-f9c5ff6dc10c](../evidence/ev-cf23dafc-1a32-4b03-a648-f9c5ff6dc10c.md).
