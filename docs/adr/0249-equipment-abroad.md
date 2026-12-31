# ADR 0249 — Own equipment in another EU country

Status: accepted by the agent on 30 December 2026, within [BC122](../belgian-construction/bc122.md), which the owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal texts were read by an AI, not by a lawyer.

## Context

A company that takes its own machines to a job in another EU country records what left, its value and its return for VAT (royal decree no. 1, arts. 23 and 24). Since 2026 this may stand in the accounts (art. 27 as replaced on 17 December 2025), but somebody must still have the facts.

## Decision

- **A numbered list for administrators** (table `equipment_abroad`, migration 0352, an office register of [ADR 0137](0137-office-registers.md)): number, day, country, recipient, VAT number there, goods, serial number, quantity, value, transport document, day and quantity back, why something does not come back, and the day and number of the invoices about it (art. 24, 11°). Northern Ireland (`XI`) counts as a member state for goods. No company choice: nothing shows until a tool stands abroad or somebody adds a line.
- **Started from the tools.** An own tool ([BC72](../belgian-construction/bc72.md)) placed at a site in another EU country asks for a line; Flie fills in what it knows and the office adds the value, which is remembered per tool. A site in Belgium asks nothing. A site outside the EU says "customs, not this list", except for Northern Ireland, whose line the office adds by hand.
- **Closed** when everything came back or a reason is given. A tool placed elsewhere since asks whether it came back. With less back than left and no reason the line stays open and says how many are still there.
- **Almost 24 months** gives a note to ask the accountant, because the limit holds for one kind of temporary use only (art. 23, 4°).
- **Supervisors** see the items at their site on the site's tool page, without values.
- **A CSV file** for the accountant. Flie declares nothing and works out no VAT.
- **Not the register itself.** Since 10 January 2026 the accountant enters these facts in the accounts (art. 27). A changed or removed line leaves no trace on this list, so the page calls it a help for the accounts.
- **Kept** at least ten years after the line closed (the day of return, or the last change when a reason closed it without one), whatever shorter period the company chose for ended records; an open line is never deleted by itself. An administrator can remove a line typed by mistake.

## Consequences

- Flie does not say whether hand tools of small value belong on the list, nor when goods become a taxed transfer: the accountant decides. The same holds for the company's own lorries and vans.
- A royal decree of 18 December 2026 (NUMAC 2026009630) may change arts. 23 to 29; its text was not read.
- Numbers are not used twice at the same time; a removed line leaves a gap that the accountant can see.

Not built: the rules of the other country, and goods sent away for work on them as a kind of their own.

A second AI review of 30 December 2026 compared the rules with the official texts; what it found is corrected here. It was no lawyer's review.

Evidence: [EV-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba](../evidence/ev-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba.md).

## Amendment, 31 December 2026: several returns on one line

Accepted by the agent within [BC122](../belgian-construction/bc122.md).

- **"It came back" can be pressed again** while a part is still abroad. The form then asks the day and number of this return and shows the earlier ones above it; an administrator can take out one typed by mistake.
- **Stored** in one new column, `earlier_returns` (migration 0354), as `2027-02-10: 2; 2027-02-20: 1`. `returned_on` stays the last day and `returned_quantity` all that came back so far, so the rules for an open line, the ten years and the previous Worker keep working. The server refuses days in the wrong order and parts that add up to more than came back.
- **The file for the accountant** gets the earlier parts as its last column.
- **A supervisor** now sees how many are still at the site. After a part came back, the page said that the whole line was back.
- A line split over two numbers before this stays as it is.

Rejected: a table of returns. The list is a plain office register, and a line has a few returns at most. The column holds about 25.

Evidence: [EV-c7a43d6a-c4d2-48f2-b9b4-66527d127619](../evidence/ev-c7a43d6a-c4d2-48f2-b9b4-66527d127619.md).
