# ADR 0249 — Own equipment in another EU country

Status: accepted by the agent on 30 December 2026, within [BC122](../belgian-construction/bc122.md), which the owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal texts were read by an AI, not by a lawyer.

## Context

A company that takes its own machines to a job in another EU country records what left, its value and its return for VAT (royal decree no. 1, arts. 23 and 24). Since 2026 this may stand in the accounts (art. 27 as replaced on 17 December 2025), but somebody must still have the facts.

## Decision

- **A numbered list for administrators** (table `equipment_abroad`, migration 0352, an office register of [ADR 0137](0137-office-registers.md)): number, day, country, recipient, VAT number there, goods, serial number, quantity, value, transport document, day and quantity back, and why something did not come back. No company choice: nothing shows until a tool stands abroad or somebody adds a line.
- **Started from the tools.** An own tool ([BC72](../belgian-construction/bc72.md)) placed at a site in another EU country asks for a line; Flie fills in what it knows and the office adds the value, which is remembered per tool. A site in Belgium asks nothing. A site outside the EU says "customs, not this list".
- **Closed** when everything came back or a reason is given. A tool placed elsewhere since asks whether it came back. Less back than left needs a reason.
- **Almost 24 months** gives a note to ask the accountant, because the limit holds for one kind of temporary use only (art. 23, 4°).
- **Supervisors** see the items at their site on the site's tool page, without values.
- **A CSV file** for the accountant. Flie declares nothing and works out no VAT.
- **Kept** at least ten years after the line closed, whatever shorter period the company chose for ended records; an open line is never deleted by itself. An administrator can remove a line typed by mistake.

## Consequences

- Flie does not say whether hand tools of small value belong on the list, nor when goods become a taxed transfer: the accountant decides.
- Numbers are not used twice at the same time; a removed line leaves a gap that the accountant can see.

Not built: the rules of the other country, and goods sent away for work on them as a kind of their own.

Evidence: [EV-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba](../evidence/ev-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba.md).
