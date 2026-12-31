# ADR 0234 — The external prevention service's bill

Status: accepted by the agent on 30 December 2026. The owner accepted [BC107](../belgian-construction/bc107.md) on 30 December 2026. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

A company pays its external prevention service a fixed amount per worker per year, one twelfth per calendar month for people who came or left (Code on well-being at work, art. II.3-15, § 3). In return it has a right to visits and advice (art. II.3-16). Nobody in a small office checks the head count, and notice counts only from the month after it is given, ending on 31 December (art. II.3-13).

## Decision

- **One line per year** in the office's plain registers ([ADR 0137](0137-office-registers.md); table `prevention_service_years`, migration 0338): the rate group and rate printed on the bill, the amount billed, the invoice number, whether the company has its own adviser of level I or II, and the service's last visit.
- **Flie counts, on the device**, from the engagements it already has: who was there in all twelve months, and who in how many. The office can tick who had an examination, which makes the full amount due; that tick stays in the browser and is never stored.
- **The page puts the expected amount beside the bill** and says how far apart they are. It never says that the bill is wrong.
- **The last day to give notice** follows from the article: 30 June for the end of the same year.
- **A formal notice** (art. II.3-21) is written from what the office ticks, to print or copy. The page names the Code's rule that nothing is due when the service clearly stays in default, and to ask advice first.
- **Administrators only.** No company choice: the page stays empty until somebody types a year.
- **Deleted** by an administrator, and with ended records once the year is before the cutoff.

## Consequences

- Construction is rate group 5 (annex II.3-1), but the group follows the company's main activity, so the office types it. Flie knows no rate; the page says that at most five workers on 30 November of the year before gives a lower one (art. II.3-15, § 2).
- With an own adviser of level I or II the formal notice offers only what art. II.3-16, § 2 always covers.
- How apprentices, students and flexi-job workers count is not settled; the page says so.

Taking the amount from a supplier invoice was added on 31 December 2026, and a reminder for the next visit on 30 December 2026; see the amendments below.

## Alternatives considered

- **Storing who had an examination.** It would say something about a named worker's health.
- **Filling in the yearly rates.** They change each year and depend on the group, which Flie does not know.

Evidence: [EV-718eb6af-7c23-4a56-bfbc-b2a39f60b4b4](../evidence/ev-718eb6af-7c23-4a56-bfbc-b2a39f60b4b4.md).

## Amendment, 30 December 2026: a reminder for the next visit

Accepted by the agent. The Overview and the weekly office e-mail ([ADR 0137](0137-office-registers.md)) name the service's next visit from 60 days before the day the page works out, and as long as no later visit is recorded. The 60 days are the agent's choice; the visit days are those of arts. II.3-54 and II.3-55 of the Code.

- **Counted on the server** as 0 or 1 (`serviceVisit` in `GET /office-reminders`, `prevention-visit-due.ts`). The rule now stands twice, also in `prevention-service-rules.ts` in the browser; a test compares them for every combination of rate group, own adviser, visit and contract.
- **Silent while a fact is missing**, such as the rate group: the page asks for it.
- No migration and no new choice. The line says nothing about whether the service is in default: the visit may have taken place without being typed.

Evidence: [EV-d7182cb6-d931-4d66-a21d-ec8d99478ba6](../evidence/ev-d7182cb6-d931-4d66-a21d-ec8d99478ba6.md).

## Amendment, 31 December 2026: the amount from supplier invoices

Accepted by the agent. The form can take the billed amount and the numbers from supplier invoices already in Flie ([ADR 0080](0080-supplier-invoices.md)).

- **The office ticks the documents** of the last two years from one supplier. Flie starts with the name in the contract under Prevention documents when exactly one supplier fits, and adds up the amounts without VAT; a credit note is taken off.
- **It fills in the form and nothing more.** The year, the rate and everything typed stay. No link is stored, so deleting an invoice changes nothing here.
- **The page says to check the amount**, because an invoice can also hold extra examinations or advice, and Flie does not read its lines.
- The list is read only when somebody asks for it. No migration, no new choice, no new personal data.

Evidence: [EV-a69084b8-ec20-48fb-ab0d-b43f44c4cf49](../evidence/ev-a69084b8-ec20-48fb-ab0d-b43f44c4cf49.md).
