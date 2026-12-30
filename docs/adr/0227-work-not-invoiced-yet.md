# ADR 0227 — Finished work not invoiced yet

Status: accepted by the agent on 30 December 2026, within [BC96](../belgian-construction/bc96.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review, not a lawyer's.

## Context

Hours, material, work orders and extra work are recorded in Flie, and an invoice can take them over, but nothing says which finished work was never billed. An invoice must be made by the 15th of the month after the taxable event (royal decree no. 1, art. 4). Another day applies when the VAT becomes due at another moment or for successive statements (art. 4, § 1, second paragraph, and § 3), and a customer who owes the VAT itself makes a document by the 15th when the invoice has not come (art. 9). The page names both.

An AI review of 30 December 2026 checked these rules against the official texts and corrected them ([report](../legal-review-2026-12-24/24-purchases-invoices.md)); no lawyer did.

## Decision

- **A list, worked out on request:** per project, what is recorded and not on an issued invoice: approved hours per week, booked material, accepted work orders, approved extras, ended maintenance periods, and the rest of the contract value; and orders delivered without a supplier invoice. A draft invoice does not bill yet, so its lines are shown as on a draft.
- **No worker.** Hours are totals per project and week. A week shared by projects is listed with each and marked.
- **"Work date", not "taxable event".** Flie shows the month in which the work was recorded and the 15th of the next one. Whether something was finished or delivered for VAT stays the bookkeeper's question. Hours carry the Monday of their week, so a week across two months can show a day that is a month early, never late; the page says so. Extras and the rest of a contract have no day.
- **"Will not be invoiced"** (table `uninvoiced_dismissals`, migration 0331): per project and kind of work, with a reason and optionally up to a day. It stays visible and can be undone; the audit leaves out the reason.
- **Bounds:** 366 days back. The Overview and the weekly e-mail count projects over the last three whole months, and only once the company issued an invoice in Flie: a company that invoices elsewhere gets no reminder.
- **Administrators only.** No company choice and no new kind of personal data.

## Consequences

- A Worker rolled back to the previous version ignores the table and the two indexes.
- **Not read:** the royal decree of 18 December 2026 changing royal decree no. 1 (numac 2026009630). Its text could not be downloaded; the next attempt is planned for January 2027. The 15th must be compared with it before a release.

Not built: a subcontractor's work received without an invoice. The link opens the invoices page with the project chosen; the draft then takes several lines at once (amendment below).

## Alternatives considered

- **Marking each hour or line as invoiced.** Rejected: an extra step for every line, forgotten at the first busy month.
- **Counting unfinished projects.** Rejected: a percentage of progress is not recorded, so Flie would guess.

Evidence: [EV-16bc886a-55c3-406f-989e-87de600905dd](../evidence/ev-16bc886a-55c3-406f-989e-87de600905dd.md). The Dutch and French texts need a native speaker's review.

## Amendment: several lines at once (30 December 2026)

Status: accepted by the agent on 30 December 2026, within [BC96](../belgian-construction/bc96.md). No migration, no new personal data and no change on the server.

- **What.** A draft invoice with more than one unbilled week, material or accepted work order shows **Add several at once**. The office types hours per week with one hourly rate, and a price per material and per work order. An empty field adds nothing.
- **No price proposed.** Flie holds no selling price for hours or material, so it asks for it.
- **Nothing filled in beforehand.** An approved week holds all hours of that worker, also those on another project, and the list above leaves out work marked "will not be invoiced" while the draft still offers it. **Fill in all hours left** is a button for that reason, and the page says to lower a shared week.
- **One line at a time.** Each line goes through the existing request with its own checks and audit event. Adding stops at the first refusal; the lines before it stay on the draft.
- **Rejected:** one request for all lines. It would need its own rules for a partial refusal, for the few lines a draft has.

Evidence: [EV-3c8b026f-4398-4be0-9903-cb7df4c603d1](../evidence/ev-3c8b026f-4398-4be0-9903-cb7df4c603d1.md#ev-3c8b026f-4398-4be0-9903-cb7df4c603d1).
