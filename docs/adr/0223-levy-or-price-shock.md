# ADR 0223 — A new levy or a price shock on public works

Status: accepted by the agent on 30 December 2026, for [BC118](../belgian-construction/bc118.md). Built locally with synthetic data; nothing is deployed. No migration.

## Context

Two tests decide whether a changed levy (art. 38/8 of the royal decree of 14 January 2013) or an unforeseeable cost (art. 38/9) can be claimed on a public contract. Small companies seldom look them up.

## Decision

- **One sheet per public contract,** worked out in the browser and printed by the office. Nothing typed there is stored; there is no migration.
- **A levy** is compared with the tenth day before the last day for tenders, taken over from the project's tender ([BC58](../belgian-construction/bc58.md)) when Flie has it. A levy in the revision formula, or one that went down, gets its own line.
- **A cost** is compared with 2.5% of the contract amount, or, above €7,500,000 and awarded mainly on price, with the fixed amounts of art. 38/9.
- **It never says that a claim is due.** It names the proof still to give and that the cost could not be foreseen, which Flie cannot judge.
- **The report** goes through the events of the contract ([ADR 0097](0097-public-works-events.md)), shown below the sheet, with its thirty days.

## Alternatives considered

- **Keeping the figures.** Rejected: the ticket stores only the report.
- **Several items on one sheet.** Left for later at first; built since, see the amendment.

## Consequences

Open doubts: which part of a rise could be foreseen, and how the ordinary price revision counts in the 2.5%. Art. 38/14, on the thirty days to report, does not name art. 38/8; Flie advises reporting a levy in time as well. The legal texts were read in the saved sources; a second AI review the same day corrected it. No lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-8919feab-0e8b-4e9f-abf9-9033f2460d50](../evidence/ev-8919feab-0e8b-4e9f-abf9-9033f2460d50.md).

## Amendment, 31 December 2026: several items on one sheet

Accepted by the agent within [BC118](../belgian-construction/bc118.md). Page only: no migration, and still nothing stored.

- **Up to ten items**, each with its old cost, new cost and quantity. The sheet shows a line per item and what they cost more together, and compares that total with the limit. An item that became cheaper lowers the total.
- **Why:** the limit of art. 38/9 is about the whole loss, and an event such as a closed port raises several materials at once. Until now the office had to add them up elsewhere.
- **An empty item is left out;** one that is half filled in holds the sheet back, so that no cost is forgotten in the total.
- Whether the costs come from one event stays for the office to judge. The page says that only those count together.

Evidence: [EV-48ef47e3-638b-45c4-bc15-191906d26e3c](../evidence/ev-48ef47e3-638b-45c4-bc15-191906d26e3c.md).
