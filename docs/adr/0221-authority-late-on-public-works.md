# ADR 0221 — When the authority is late on public works

Status: accepted by the agent on 30 December 2026, for [BC117](../belgian-construction/bc117.md). Built locally with synthetic data; nothing is deployed. Migrations 0325, 0326.

## Context

When the authority of a public contract orders no start, stops the works or pays late, the royal decree of 14 January 2013 gives the contractor rights with their own days and notices. Flie knew the claims and their payments ([ADR 0082](0082-public-works-contracts.md)) and showed none of these rights.

## Decision

- **One page per public contract,** **Term: days used, delay and rights**, holds this and the term ([ADR 0222](0222-days-of-the-contract-term.md)). A line on rights appears only when its case arises.
- **No start day** (art. 76): the authority has 60 days after the contract, or 75 when the documents say so for large or special works. From day 121, or 151, the end of the contract can be asked.
- **Stopped by the authority:** stops are recorded with the first day without work and the first day with work again. Damages (art. 38/12) are named only above one twentieth of the term and from ten working days or fifteen calendar days. A part payment (art. 66, § 2) is named from thirty calendar days.
- **Paid late** (art. 70): thirty days after the processing period, the works may slow down or stop, with a notice of fifteen days. Flie shows the later, safe day: the notice counts from the day after the thirty days. The office notes the day of the notice on the claim (`slow_notice_on`).
- **Letters** in Dutch, French and English, completed and sent by the office. Flie stores and sends none.
- **A supervisor** sees the days of the term on the site page, as the ticket says, and no amount, name of a site or day of the contract.
- **Advice only.** Nothing is refused, and beside the right to stop the page says to speak with a lawyer first.

## Alternatives considered

- **Storing the deadlines.** Rejected: they would go stale when a day is corrected.
- **Reading a stop from the events of [BC43](../belgian-construction/bc43.md).** Rejected: an event says what happened, not from when until when nobody worked.
- **A company setting.** Not needed: the ticket decides who sees what, and a contract without these facts shows nothing.

## Consequences

Not built: a line on the Overview or in the weekly e-mail, and contracts between private parties. Open doubts: whether the notice may be sent before the thirty days are over, whether exactly one twentieth is enough, whether the thirty days of a part payment are calendar days, and what the contract documents change. The legal texts were read in the saved sources; it is an AI reading and no lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-d07632df-e085-45f2-99de-17df4e2d04d3](../evidence/ev-d07632df-e085-45f2-99de-17df4e2d04d3.md).
