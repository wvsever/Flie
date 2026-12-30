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

- **What the notices hold** follows art. 49 and the RVA's leaflet E27: also the start and expected end of the suspension, and only when the stop may last longer than seven days. The page names the cost of a late notice (six days of wage) and of a refusal (the whole stop).
- **For a strike** the wage of who could not reach the work depends on a sudden strike: the ministry's example is one that breaks out suddenly. The page also says that the RVA asks whether workers belong to the unit on strike and pays only those outside it, as a group and never by name.

## Alternatives considered

- **Missing material as a cause.** Rejected: that probably stays the employer's risk.
- **Filling in the RVA's notice.** Rejected: its form was not read, and Flie never guesses a government form.

## Limits

An AI read the articles and the leaflets and a second AI review corrected the page the same day; no lawyer did. The RVA says that a breakdown must happen inside the company and that a power cut from the grid does not count. Whether one at a customer's site, or of a hired crane, does is open: the sheet says to ask the RVA. Leaflet E27 and the ministry's page on the guaranteed daily wage were read online and are not in `legal-sources/`. Social security numbers are not on the sheet. The Dutch and French texts need a native speaker's review.

Evidence: [EV-04231509-bba3-4cc7-aeeb-d2a29fb5d4cd](../evidence/ev-04231509-bba3-4cc7-aeeb-d2a29fb5d4cd.md).
