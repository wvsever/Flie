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
