# ADR 0160 — The nine points for a self-employed person, on paper only

Status: accepted by the agent on 24 December 2026, for [BC85](../belgian-construction/bc85.md). The project owner accepted that ticket the same day as a printed sheet without storing the answers ([D-39426cf3-900b-452b-8e80-32a8ef39f264](../decisions/d-39426cf3-900b-452b-8e80-32a8ef39f264.md#d-39426cf3-900b-452b-8e80-32a8ef39f264)). The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed. The texts had an AI reading, no lawyer's.

## Context

In construction the law presumes an employment contract when at least five of nine points are met. Small contractors plan a self-employed person beside their own workers for months and nobody looks at those points. Flie already holds the planned days, the vehicles and the things handed out.

## Decision

- **One page per engagement with another company**, opened from **Workers**, for administrators only. An engagement with the own company or with a temporary work agency gets no page.
- **Nothing is stored or sent.** The answers live in the open page and are gone on reload; the page says so. There is no route, no table and no migration. The page only reads what administrators can already read.
- **Four questions first.** How the person works for the other company, whether they are also the own company's employee for similar work, family, and the four sectors. *As an employee of that company* gives no sheet at all. The others show the reason instead of the nine points, the rule that allows no contrary proof first.
- **Thirteen questions for nine points.** Points a, b and c are asked for the contractor's company and for the person's own business; point g as a share of the jobs and as a freedom. *Yes* always points to employment, and every answer starts at *not known*.
- **One count per way of reading.** Five *yes* shows the presumption of employment, five *no* the opposite one, anything else neither. When answers differ between the readings, each gets its own line, and the sheet says so when their results differ.
- **Facts without a conclusion**, for at most twelve months and never before the engagement: days planned per month, vehicles and things handed out, and days planned at the same site as an own worker. The office ticks what the person rents, because Flie does not record that. Flie fills in no answer.
- **The commission's year** ends the day before the anniversary of the start. The Act does not say how the last day is counted, so this is the earlier day. The start can be changed on the page, because working together may have begun before Flie knew.
- **No verdict.** The sheet never says "false self-employed" or "safe", and always says that either presumption can be overturned.

## Consequences

- Planned days are not worked days, and the same site is not always the same crew. The sheet names both as planned.
- The next time, the office answers everything again. Storing would need a new decision of the owner.
- Tools hired by the company are not linked to a person, so only things in the list of handed-out items show.
- Dutch and French texts need a native speaker.

## Alternatives considered

- **Filling in points g, h and i from the facts.** Rejected: no text gives a number of days, and one borrowed tool was read in two ways.
- **Asking a, b and c once.** Rejected: the commission has read them in both ways, and the result can turn on it.

## Amendment: a company may choose to save the answers (28 December 2026)

Agreed by the owner on 28 December 2026 ([D-81ae49ad-f1af-4c91-84be-f6629c4a31ac](../decisions/d-81ae49ad-f1af-4c91-84be-f6629c4a31ac.md#d-81ae49ad-f1af-4c91-84be-f6629c4a31ac)). *Nothing is stored or sent* holds unless the company switches on `ninePointsAnswers`, which is off by default. [ADR 0212](0212-saved-nine-points-answers.md) says what is kept then.
