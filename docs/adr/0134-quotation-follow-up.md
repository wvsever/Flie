# ADR 0134 — Following up a quotation without an answer

Status: the owner accepted ticket [BC69](../belgian-construction-plan.md#ticket-bc69) on 24 December 2026, with the other fourteen of BC64 to BC78, under [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5). The details here were accepted by the agent on 2026-12-24 and have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0187_quotation_follow_ups.sql`.

## Context

A quotation that was sent ([ADR 0067](0067-itemised-quotations.md)) waited without a day to ask again, and nobody could see why others were lost.

## Decision

- **Three facts per version:** the last day the price holds, the day to ask again, and, once refused, a reason from a list: price, timing, another contractor, postponed, cancelled, no answer, something else. There is no free text, so nothing about a person is typed.
- **They belong to one version.** An amended quotation starts without them, as its price and day are new.
- **The list** has each quotation's newest version while it waits or was refused: to ask about today, price no longer holds, waiting, refused with a count per reason. An accepted quotation leaves it by itself.
- **The last day still counts.** A passed day changes nothing on the quotation: it can still be accepted.
- **A question to copy** names the quotation and the day it was sent. Flie sends nothing.
- **Administrators only**, on every route. It is not a company choice, because it stores no new personal data.

## Not in this slice

An automatic message, the validity on the printed quotation, and a day filled in from a company default.

## Alternatives considered

- **Refusing an answer after the last day.** Rejected: whether a late answer binds is for the company and its customer.
- **Free text for the reason.** Rejected: it invites notes about a customer and cannot be counted.

## Amendment: on the printed quotation (24 December 2026)

The customer's copy shows the last day of the price when one was recorded ([ADR 0172](0172-links-between-papers.md)).

## Amendment: by e-mail (24 December 2026)

An administrator can e-mail the question from the same page, as a company choice that is off by default ([ADR 0190](0190-letters-by-email.md)).

## Amendment: how long a price holds, and amounts lost (25 December 2026)

Accepted by the agent for [BC69](../belgian-construction/bc69.md). No migration and no new route.

- Three buttons fill in the last day of the price as 30, 60 or 90 days after the day of sending, which is not counted. The office still saves it. Flie fills in nothing by itself, and no saved text sets a period.
- The count per reason also shows the amounts of those quotations, including VAT, with each quotation's newest version only.

## Amendment: a period the company chooses (27 December 2026)

Accepted by the agent for [BC69](../belgian-construction/bc69.md). No migration and no new route.

- A company choice (`quotationValidDays`, 0 to 365) says how many days a price holds. 0 is the default and fills in nothing, so the statement above that Flie fills in nothing by itself now holds only until a company chooses a period.
- Sending a version stores its last day in the same batch: the day of sending in the company's time zone, not counted, plus the days chosen. Quotations sent earlier stay as they are.
- A day the office saved before sending stays, and so does one it clears or changes afterwards.
- The number is the company's own. No saved legal text sets a period, and the last day still changes nothing on the quotation.
