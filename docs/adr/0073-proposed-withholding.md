# ADR 0073 — Proposed withholding on a payment

Status: accepted by the agent on 2026-12-23 for the first slice of ticket [BC34](../belgian-construction-plan.md#ticket-bc34) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). It stores nothing, changes no personal-data handling, blocks nothing and moves no money. Built locally with synthetic data; nothing is deployed. Register entry: [D-b4fd9533-628f-4c26-9410-2bdeb2d332c3](../decisions-details.md#d-b4fd9533-628f-4c26-9410-2bdeb2d332c3). It replaces the "computes no amount" part of [ADR 0053](0053-advice-before-a-payment.md).

## Context

The owner decided on 5 December 2026 that Flie may suggest withholding amounts where the law gives one, as a suggestion the office confirms ([D-bf59c872-9df9-4bde-b484-8a3a0a404375](../decisions-details.md#d-bf59c872-9df9-4bde-b484-8a3a0a404375)). BC34 asks for that suggestion at the moment of payment, a file for the bank or accountant, and saved evidence per payment. Saving payments is personal data for a sole trader and waits for the owner (item 177 on [decisions awaiting the owner](../owner-decisions.md)). The suggestion and the file do not need it. (Later on 23 December 2026 the owner accepted item 177, and [payments recorded by hand](0053-advice-before-a-payment.md#as-built-23-december-2026) are built; they do not store the amounts proposed here.)

## Decision

- **Where.** On **Before a payment**, under the advice, when the check that counts reported an obligation and is not stale on the payment day. With no check, a stale one or no answer from the service, there is no amount: check first.
- **What the office fills in.** The whole invoice and this payment, both without VAT; the VAT paid with it; and which debts the official service shows. A check records only *obligation*, not which one, so the office ticks it.
- **The rates, version 1,** from the [texts read](../legal-sources.md#the-tax-withholding-recovery-code-articles-53-to-59), always on the amount paid without VAT:

| Part | Rate | Source | Limited by a certificate |
|---|---|---|---|
| RSZ | 35% | Act of 27 June 1969, art. 30bis, § 4 | Yes |
| Tax | 15% | Recovery Code, art. 55 | Yes |
| RSVZ | 15%, from 30 October 2026 | Royal decree no. 38, art. 15/1; the start is from RSVZ's page, not from a law read | No |

- **RSVZ drops out** when RSZ and tax debts are both shown. That is the administration's reading of art. 15/1, § 1, 5°, and it keeps the total at 50%.
- **A certificate** of the debt limits the RSZ or tax part. It counts for an invoice of €7,143 or more, that amount included, and for 20 days after it was issued. Reading the threshold without VAT follows the circular and RSZ's FAQ; the law does not say.
- **No amount for an advance or a credit note.** The laws ask to withhold on every payment of part of the price ("een deel of het geheel van de prijs", for example art. 30bis, § 4), so an advance appears to fall under them, but no text read says how it is treated; the page says so and refers to the accountant before paying. Credit notes are in no text read.
- **Rounding** is to the cent, half a cent up. No text read gives a rule.
- **The office confirms or changes** each amount. A changed payment gives a new proposal and drops the change. Together the amounts cannot exceed the payment without VAT.
- **A CSV file** lists each amount to pay, the proposed amount beside the confirmed one, what is left for the company, the invoice number, the moment of the check, the source and the rate version. It holds no account numbers or payment references: those come from the official service.
- **Nothing is stored or sent.** Another company starts with an empty form.

## Consequences

No migration, route or request. Rates change only with a release that adds a version and its source. BC34 also names a rate table each company records; the shipped rates with their source serve that, and the office can change every amount.

Not in this slice: saved payments and evidence per payment (item 177), supplier invoices, the BillRetainment adapter, payment files a bank can import, which debts a check showed, and earlier withholdings on the same certificate: for a second part of an invoice, the office fills in the debt that is left.

Nothing is validated by a specialist. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Waiting for the owner's answer on saved payments.** The office would keep computing by hand meanwhile.
- **Taking the parts from the recorded check.** A check has one outcome for all three; splitting it changes the server and the history.
- **Proposing the 50% cap as a rule of its own.** No law read states it; it follows from the RSVZ exclusion.

## Amendment, 23 December 2026: the withheld amounts saved with a payment

The owner accepted payments recorded by hand on 23 December 2026 (item 177) and the same day asked the agent to take over all the work that was left open there, which names saving the confirmed withholding amounts with a payment. The details below are the agent's, under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). They replace *Nothing is stored or sent* above for this step only.

- **Storage.** Migration `0113_payment_withholdings.sql` adds three amounts in euro cents to an entry of `counterparty_payments`: RSZ, tax and RSVZ. All three are empty when the office recorded nothing about withholding, which is not the same as 0, *nothing withheld*. A correction carries its own amounts. A payment that was not made has none.
- **From the proposal.** **Record this payment** on **Before a payment** opens **Payments to companies** with the day, the amount left for the company, the invoice number and the confirmed amounts filled in; the office still saves it there. The amounts travel in the page's memory, never in the address, and are used once and only for the same company. The button is absent for a later day: that payment is not made yet.
- **By hand.** The same three fields are on the payment form. One left empty beside a filled one counts as 0.
- **What is not kept:** the proposed amounts beside the confirmed ones, the rate version, the certificate and the debts the service showed. The downloaded list holds the first two.
- **Personal data.** The amounts follow the payment: administrators only, the company's own number of years, the CSV per company (three columns at the end) and early deletion. The audit still holds the revision only.
- Flie withholds, sends and pays nothing, and blocks no payment for its amounts. It does not compare the saved amounts with a proposal.

## Amendment, 27 December 2026: earlier withholdings beside a certificate

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), for the point left open under *Not in this slice*. No migration and nothing stored; the page reads payments the office can already read.

- When the office fills in the day a certificate was issued, the page adds up what the payments recorded for that company say was withheld for that debt, from that day up to the payment day. A corrected payment counts once, as corrected.
- **It is a note, never a subtraction.** A certificate can be issued after a payment of the same day, and only payments recorded in Flie are known. The office asks what is left and fills it in.
- The payments are read only once a certificate can limit an amount. When they cannot be read the page says so, and the proposal stays usable.

Evidence: [EV-c6d0c410-f169-456a-8bab-96a15b9a3a4d](../evidence/ev-c6d0c410-f169-456a-8bab-96a15b9a3a4d.md).

## Amendment, 30 December 2026: what is still to pay of an invoice

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). **Before a payment**, opened from a supplier's invoice, filled in the whole invoice as this payment, also when a part was settled or is held back ([ADR 0135](0135-supplier-invoices-to-pay.md)). The proposed withholding was then worked out on too much.

- **This payment** now starts with what is still to pay: open, without what the company holds back. The whole invoice stays beside it, because its amount decides whether a certificate can count.
- **VAT in the same proportion** as on the invoice. Without VAT, as with reverse charge, the amount is exact; otherwise it is a start, and the page asks to check both amounts.
- **The page says so** when it starts with a part, when nothing is open any more, and when it could not read what was settled. It then starts with the whole invoice, as before.
- Only payments and credit notes that somebody linked to the invoice count. The office can type any amount; nothing is blocked. No migration, no new route and nothing stored.

Evidence: [EV-64a577ec-d25d-4b3a-a23c-ef0935aa0588](../evidence/ev-64a577ec-d25d-4b3a-a23c-ef0935aa0588.md).
