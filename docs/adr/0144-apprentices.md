# ADR 0144 — Apprentices and young workers: a mentor, school days and notes beside the plan

Status: the owner accepted the ticket on 24 December 2026 ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions/d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)); everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC75](../belgian-construction/bc75.md): an apprentice is planned on a school day, or on a site without the mentor, because the office keeps that in its head. The Labour Act of 16 March 1971 also gives workers under eighteen shorter days and more rest (arts. 31 to 34ter). These records are often about minors.

## Decision

- **A company choice, off by default** (`apprentices`). Administrators only.
- **What the notes need, no more** (`apprentices`, migration 0197): the worker, apprentice, student or young worker, the mentor, the first and last day of the agreement, the weekly school days and, only while it is ahead, the eighteenth birthday. No date of birth, school, result, parent, allowance or medical fact.
- **The birthday goes** once it has passed: a passed one is not stored, and the nightly run clears it.
- **Notes beside the plan**, worked out in the browser: a shift just outside the agreement, on a school day, for an apprentice without a mentor, or while the mentor is not on the same site at the same time. For a minor also: over 8 hours a day or 40 a week, on Sunday, on a public holiday, on a Saturday (the Monday after must then be free, art. 32), before 6:00 or after 20:00, and less than 12 hours of rest.
- **Breaks:** a shift in the plan holds none, so the rest that art. 34 gives a minor is taken off before the hours are compared: half an hour above 4.5 hours and one hour above 6.
- **Advice only.** The plan publishes either way. The notes do not know the exceptions in the Act.
- **The page** says 60 days ahead that an agreement ends, and what the texts read say on dangerous work and on mentors in Flanders.
- **Kept** as long as ended records, on the company's own period; deleted on erasure. When a mentor is erased, the link to the mentor goes. The worker's data export holds the record; the mentor's holds the kind and the days, never the apprentice.

## Consequences

Supervisors do not see the notes, since the plan page is the office's. Flie does not check whether a mentor meets the conditions.

**Unknown:** whether the French-language recognition rules changed since the official guide of 3 May 2017, the only text read. The page names its main conditions and sends the reader to IFAPME or efp.

**For a specialist:** the exceptions for minors that construction uses, and whether a company must inform parents about these records.
