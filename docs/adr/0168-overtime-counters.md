# ADR 0168 — Voluntary overtime and the recovery year, side by side

Status: accepted by the agent on 24 December 2026, for [BC22](../belgian-construction/bc22.md), which the project owner accepted. The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed. The texts had two AI readings, no lawyer's ([counters](../legal-review-2026-12-24/12-overtime-counters.md), [second check](../legal-review-2026-12-24/12-13-second-check.md)).

## Context

Since 1 April 2026 a worker may do 360 voluntary overtime hours a calendar year under a written agreement (Labour Act, art. 25bis). In PC 124, catch-up rest is given within a year from 1 April to 31 March, or from 1 July to 30 June for installers of heating, ventilation, air conditioning and sanitary fittings (agreement of 12 June 2014, art. 6). The **Yearly hours** page counted neither.

Recorded time does not say on which legal ground an hour above the limits was worked. A counter that pretends to know would mislead.

## Decision

- **Two cards below the yearly counts**, for administrators, worked out in the browser. Nothing is stored, paid, filed or refused, and there is no migration.
- **Hours above the limits get a date.** For each day: the time above 8 hours, or 9 where a recorded 9-hour day covers it, plus what brings the rest of the week above 40 hours. No hour counts twice. A week across New Year or 1 April is split by its days. That split is the agent's choice. The older counts of royal decree no. 213 keep putting a whole week in the year of its Thursday, so the figures can differ a little, and the page says so.
- **Voluntary overtime:** the hours above the limits on days a recorded agreement ran, beside 360. It is an estimate, which can be too high or too low. Above 360 the page says *check*, never *exceeded*. It counts from 2026, for every worker with an agreement, not only PC 124. Without an agreement the page names no hour voluntary.
- **Recovery year:** hours above the limits and catch-up rest days, given and planned, side by side for manual workers of PC 124. Flie does **not** subtract them: some hours need no rest, some rest was given for Sunday work, and the law tests an average that Flie cannot work out.
- **When does the year start?** A company choice (`recoveryYearJuly`), 1 April by default.
- **A reminder** from three months before the end of the period, when a worker has 8 hours or more above the limits. Both numbers are the agent's choice.

## Consequences

- The page reads the weeks and rest days it does not have yet: at most about a year of weeks in January, four at a time.
- A missing or wrong agreement gives a wrong estimate. If the agreements cannot be read, the page says so instead of "none".
- Open: whether 360 counts per worker or per employer; how hours under royal decree no. 213 count for the average; which year a company with mixed works has; whether the Labour Act changed after 1 June 2026, since the official site asked for a human check and the agent stopped there.
- Dutch and French texts need a native speaker.

## Alternatives considered

- **"Hours still to recover", or rest days due as hours divided by eight.** Rejected: the second reading showed that neither is an upper or a lower bound.
- **A meter for the internal limit of 143 hours.** Rejected: it needs every absence and the grounds. The page shows a reminder from 143 hours instead.
- **A page of its own.** Rejected: the same weeks are already read here.

## Amendment, 24 December 2026: a worksheet

[ADR 0182](0182-recovery-worksheet.md) adds a worksheet where the office types what Flie cannot know. The two rejected figures stay rejected as something Flie works out by itself.
