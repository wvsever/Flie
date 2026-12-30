# ADR 0243 — A crew that cannot work, other than for the weather

Status: accepted by the agent on 30 December 2026, for [BC113](../belgian-construction/bc113.md). Built locally with synthetic data; nothing is deployed.

## Context

A crane fails, or a strike elsewhere blocks the road. The Employment Contracts Act of 3 July 1978 then says who is paid for the day (art. 27) and, for a technical breakdown, gives seven days of normal wage and fixed days for the notices (art. 49).

## Decision

- **One page, `/payroll/no-work`, for administrators,** so a supervisor sees no wage. The office picks a breakdown or a strike elsewhere, the first day and the site. The weather opens its own page.
- **A breakdown:** the day itself is day 1. The page gives day 7, the first notice (the first working day after, Saturday counted, which gives the earlier day), the message to the works council or union delegation (the fourth day after), the list of names (the sixth day after) and the first day a suspension can start.
- **Rest first** (art. 51bis): own workers who are still owed a full day of catch-up rest are named first. Flie knows only rest for Sundays and public holidays of the last six weeks, and says so.
- **A strike:** no seven days. The page tells apart who could not reach the work and who was there, and lists what the RVA's leaflet E25 asks for. It never asks who strikes or belongs to a union, and asks the office not to type it.
- **The crew comes from the plan** of that day and site. Workers of an agency or another company stand apart, because their own employer reports.
- **Nothing is stored or sent.** No migration, no route and no company choice.

## Alternatives considered

- **Missing material as a cause.** Rejected: that probably stays the employer's risk.
- **Filling in the RVA's notice.** Rejected: its form was not read, and Flie never guesses a government form.

## Limits

An AI read the articles and the leaflet; no lawyer did. No text read says whether a breakdown at a customer's site, or of a hired crane, is one in the company: the sheet asks the payroll office. National numbers are not on the sheet. The Dutch and French texts need a native speaker's review.

Evidence: [EV-04231509-bba3-4cc7-aeeb-d2a29fb5d4cd](../evidence/ev-04231509-bba3-4cc7-aeeb-d2a29fb5d4cd.md).
