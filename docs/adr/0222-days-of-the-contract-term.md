# ADR 0222 — Days of the contract term used

Status: accepted by the agent on 30 December 2026, for [BC97](../belgian-construction/bc97.md). Built locally with synthetic data; nothing is deployed. Migration 0325.

## Context

A public contract gives a number of working or calendar days. Somebody counted them by hand, and the request for more time was lost when it came after the end (royal decree of 14 January 2013, arts. 38/16, 46, 50, 76 and 86).

## Decision

- **The office types what the documents say:** the length and kind of days, the day of the start letter, the start day (day 1), whether Saturdays are worked, whether the term was an award criterion, extra days the authority agreed to, and the day of the last payment.
- **The browser counts.** In working days, Sundays, public holidays, Saturdays not worked, the company's calendar days off and accepted bad-weather days do not count. A day off for one site or region only is not counted as a day off.
- **Bad weather** comes from the stops recorded on site ([BC6](../belgian-construction/bc6.md)). A stop of four hours or more is proposed; the office ticks a day once the authority has accepted it. The page also shows the end if the proposed days are accepted.
- **The fine is an estimate** by the formula of art. 86, with its 5% cap and the €75 below which none is charged. The decree does not say whether the days of delay are working or calendar days, so both amounts stand there. When the term was an award criterion, the documents set the fine and Flie gives no amount.
- **Below an estimate of €30,000,** or when it is not known, the page says that the rules apply only if the documents say so.
- **One record per contract** (`public_terms`), with the accepted days and the stops as lists inside it. It goes with its contract and holds no personal data; the audit names no day.

## Alternatives considered

- **Moving the end for a stop by itself.** Rejected: the authority has to agree to more time, so the page says that a stop is not added.
- **A table per accepted day.** Rejected: the days are read and saved together, and nothing looks for one of them.

## Consequences

Not built: parts of a contract with their own term, and private contracts (the Overview and the weekly e-mail: amendments below). Planned hours include breaks, so a stop near four hours needs a look. Only the sector's holidays and rest days belong in the company calendar for this count; the page says so. The holiday period in a calendar term of up to eighty days is named, not counted. Saturdays count all or none, the earlier end. Flie uses the project's one value as the original contract amount. The legal texts were read in the saved sources; a second AI review the same day corrected it. No lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-dcfb3cd4-6f93-431d-9ffe-c23b1a4bd2a3](../evidence/ev-dcfb3cd4-6f93-431d-9ffe-c23b1a4bd2a3.md).

## Amendment: the end of the term on the Overview (30 December 2026)

Status: accepted by the agent on 30 December 2026, within [BC97](../belgian-construction/bc97.md). No migration and no personal data.

- **What.** Administrators see on the Overview which running terms end within 30 days, and which ended while no completion is noted. A request for more time is lost once the term is over, and nobody opened the page to see the day. The 30 days are the agent's choice.
- **The browser counts,** with the rules of the contract's own page. `GET /public-terms` gives the terms and the company's days off, without an amount, a payment or the authority.
- **The day is the earliest:** recorded bad weather the authority has not accepted does not move it. The page itself shows both days.
- **A line goes** when the office notes the completion or the provisional acceptance, or archives the project.
- **Not in the weekly e-mail.** The server would need its own copy of the count, with holidays, days off and accepted days; a second copy can drift from the page.

Evidence: [EV-ec64acc2-bc1a-4202-95da-26861a0913ed](../evidence/ev-ec64acc2-bc1a-4202-95da-26861a0913ed.md#ev-ec64acc2-bc1a-4202-95da-26861a0913ed).

## Amendment: the end of the term in the weekly e-mail (31 December 2026)

Status: accepted by the agent on 31 December 2026, within [BC97](../belgian-construction/bc97.md). No migration and no personal data.

- **This replaces "Not in the weekly e-mail" above.** The office does not open the Overview every day, and a request for more time is lost once the term is over.
- **The server has its own copy of the count** in `public-term-dates.ts`, only as far as needed to know whether the term ends within 30 days. The fear was that a copy drifts from the page: `public-term-dates.test.ts` compares both over many terms, so a rule changed on one side only fails there.
- **The e-mail gives a number,** never a project or a day. As on the Overview, recorded bad weather the authority has not accepted does not move the day.

Evidence: [EV-3974effe-8681-449e-8db3-bd669701e102](../evidence/ev-3974effe-8681-449e-8db3-bd669701e102.md).
