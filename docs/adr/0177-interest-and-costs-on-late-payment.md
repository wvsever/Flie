# ADR 0177 — Interest and costs on a late payment

Status: accepted by the agent on 24 December 2026 for tickets [BC66](../belgian-construction-plan.md#ticket-bc66) and [BC68](../belgian-construction-plan.md#ticket-bc68), within what the owner accepted in [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5). Built locally with synthetic data. Migration `0240_interest_rates.sql`.

## Context

[ADR 0133](0133-customer-payments-and-reminders.md) shows which invoices are late and [ADR 0131](0131-held-amounts.md) which release of held money is late. Both left interest and costs out.

## Decision

- **Only when the office asks.** A button on a late invoice opens the calculation and the text of a letter. The invoice, what is open and the first reminder do not change, and nothing of the calculation is stored. The letter can go by e-mail since 26 December 2026 ([ADR 0190 amendment](0190-letters-by-email.md#amendment-the-letter-with-interest-and-costs-26-december-2026)); Flie then keeps that letter as it went.
- **Worked out in the browser**, as simple interest over 365 days a year, rounded to the cent per line. A line ends where the rate or the unpaid amount changes. The day of a payment still counts.
- **Never too much where the law leaves room.** A part payment lowers the invoice first, credit notes count from the first day, and money held back bears no interest.
- **Rates.** The published rates of 2016 to 2026 are in the code. For a later period the office types the official rate once for the company (`interest_rates`); Flie shows no total until it has, and guesses none. A typed rate never replaces a published one.
- **Businesses and public authorities:** the commercial rate from the day after the last day to pay, and €40. Another agreed rate replaces it for a business only.
- **Private persons:** nothing before a recorded first reminder and its fourteen days, and then only what the company's own terms ask. The office types those; Flie lowers them to the legal maximum and says so.
- **Nothing for a disputed invoice, an unknown kind of customer or an invoice without a last day.** The office can type that day.
- **Held money of a home under the Breyne rules:** a request that is not answered within fifteen days shows the interest at the legal rate, also in the printed request.

## How the texts are read

An AI reading; no lawyer checked it.

| Text | Reading |
| --- | --- |
| Act of 2 August 2002, arts. 5 and 6 | Interest from the day after the last day to pay, without notice, at the rate published each half year; €40 for recovery costs. A different rate does not bind a public authority |
| Economic Law Code, art. XIX.2 | A free first reminder and fourteen days come first. An SME may let interest run from the day after the reminder |
| Economic Law Code, art. XIX.4 | At most the commercial rate; compensation of at most €20 up to €150, €30 plus 10% of €150 to €500, and €65 plus 5% above €500, never more than €2,000 |
| Civil Code, art. 5.210 | A part payment goes to interest first. Flie takes it off the invoice first, which asks less |
| Royal decree of 21 October 1971, art. 3 | After fifteen days without release or reasons, interest at the legal rate |
| Note of FPS Finance on the rates (`fps-finance-legal-interest-rates-note-2026-h2`) | Source of the rates. It gives information and is not the law |

## Limits

- Not counted: compensation in terms between businesses, higher recovery costs, interest on interest.
- Whether the terms are valid, treat both sides alike and were accepted is for the office; the page says so.
- For public works the time to check a statement comes before the time to pay; the page says so and works out no day.
- Late releases under a private contract: no general rule was read, so no interest is shown.
- No rate for 2027 was published in the sources read on 24 December 2026.

## Alternatives considered

- **Adding interest to the invoice or the open amount.** Rejected: it is a claim, not a debt that the accounts hold.
- **Storing the company's terms.** Rejected for now: terms differ per contract, and a wrong default would ask too much.

## Amendment: all late invoices of a customer at once (2 January 2027)

Accepted by the agent for [BC66](../belgian-construction/bc66.md). Pages only: no migration, no new reading and no new personal data.

- **One calculation and one letter** for the late invoices that [the shared reminder](0133-customer-payments-and-reminders.md#amendment-one-letter-for-several-late-invoices-2-january-2027) covers. Each invoice is worked out by itself with the same rules: its own days, its own payments and €40. The page adds them up.
- **Only when every invoice is marked as for a business or a public authority.** A private person owes only what the terms say, after a term that runs per invoice, so the page sends the office to each invoice.
- **An agreed rate** counts for the business's invoices and never for an authority's.
- **No total while an official rate is missing.** The office types it once, as before.
- Invoices that were paid late but in full are not in it; their interest stays on the invoice itself. Not built: sending this letter by e-mail from Flie.

Evidence: [EV-785e6553-0ae0-4dc5-ac91-10537c9b2973](../evidence/ev-785e6553-0ae0-4dc5-ac91-10537c9b2973.md).
