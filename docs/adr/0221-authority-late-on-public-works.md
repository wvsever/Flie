# ADR 0221 — When the authority is late on public works

Status: accepted by the agent on 30 December 2026, for [BC117](../belgian-construction/bc117.md). Built locally with synthetic data; nothing is deployed. Migrations 0325, 0326.

## Context

When the authority of a public contract orders no start, stops the works or pays late, the royal decree of 14 January 2013 gives the contractor rights with their own days and notices. Flie knew the claims and their payments ([ADR 0082](0082-public-works-contracts.md)) and showed none of these rights.

## Decision

- **One page per public contract,** **Term: days used, delay and rights**, holds this and the term ([ADR 0222](0222-days-of-the-contract-term.md)). A line on rights appears only when its case arises.
- **No start day** (art. 76): the authority has 60 days after the contract, or 75 from class 6 of the recognitions, by the project's value, and below it when the documents name special techniques or materials. From day 121, or 151, the end of the contract can be asked; after a weekend or holiday from the day after the next working day. Without a value Flie counts 120 days and says so. It also says that the period may not hold for a contract awarded in winter that waits for the good season.
- **Stopped by the authority:** stops are recorded with the first day without work and the first day with work again. Damages (art. 38/12) are named only above one twentieth of the term and from ten working days or fifteen calendar days. A part payment (art. 66, § 2) is named from thirty calendar days.
- **Paid late** (art. 70): thirty days after the processing period, the works may slow down or stop, with a notice of fifteen days. Flie shows the later, safe day: the notice counts from the day after the thirty days. The office notes the day of the notice on the claim (`slow_notice_on`).
- **Letters** in Dutch, French and English, completed and sent by the office. Flie stores and sends none.
- **Figures lapse.** Beside a stop, a late payment and a levy the page names the ninety days after the record of provisional acceptance in which the figures must be sent (art. 38/16). Every stop shows its own thirty days to report.
- **A notice** names only claims past the thirty days without an earlier notice, and the first day that is safe for all of them.
- **A supervisor** sees the days of the term on the site page, as the ticket says, and no amount, name of a site or day of the contract.
- **Advice only.** Nothing is refused, and beside the right to stop the page says to speak with a lawyer first.

## Alternatives considered

- **Storing the deadlines.** Rejected: they would go stale when a day is corrected.
- **Reading a stop from the events of [BC43](../belgian-construction/bc43.md).** Rejected: an event says what happened, not from when until when nobody worked.
- **A company setting.** Not needed: the ticket decides who sees what, and a contract without these facts shows nothing.

## Consequences

Not built: contracts between private parties (the Overview and the weekly e-mail: amendments below). Open doubts: whether the notice may be sent before the thirty days are over, whether exactly one twentieth is enough, whether the weekend rule also saves a period that ends a right, and what the contract documents change. The legal texts were read in the saved sources; a second AI review the same day corrected it. No lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-d07632df-e085-45f2-99de-17df4e2d04d3](../evidence/ev-d07632df-e085-45f2-99de-17df4e2d04d3.md).

## Amendment, 30 December 2026: a late authority on the Overview

Accepted by the agent. Administrators see on the Overview, with a link to the contract's page:

- **A claim not paid by the end of its processing period,** with the first such day. A claim whose period waits for the company's own invoice is left out, and so is a public undertaking.
- **A stop to report,** in the last two weeks of its thirty days (art. 38/14). The two weeks are the agent's choice. After the last day the line goes away, because Flie does not know whether the stop was reported.
- **No order to start,** from the day the end of the contract can be asked, until a start day or letter is typed.

`GET /public-terms` gives the days under `waiting`, without the amount of a claim; the browser counts with the rules of the page. Completed works ask only about claims. No migration and no new choice.

Evidence: [EV-0e0888e4-56f9-45dd-9f9a-7c666f126863](../evidence/ev-0e0888e4-56f9-45dd-9f9a-7c666f126863.md).

## Amendment, 31 December 2026: a late authority in the weekly e-mail

Accepted by the agent. The weekly office e-mail counts the lines the Overview shows about an authority, at most one of each kind per contract. No project or amount is named. The nightly run has no browser, so the rules that decide whether a line shows stand a second time in `public-term-dates.ts`; `public-term-dates.test.ts` compares the two, as [ADR 0116](0116-maintenance-register.md) did for maintenance. No migration.

Evidence: [EV-3974effe-8681-449e-8db3-bd669701e102](../evidence/ev-3974effe-8681-449e-8db3-bd669701e102.md).
