# ADR 0217 — Who owes the Flemish energy declaration when the company builds to sell

Status: accepted by the agent on 30 December 2026, for [BC101](../belgian-construction/bc101.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed.

## Context

The energy card of a project ([ADR 0079](0079-project-certificates.md)) told every company that the client owes the energy performance declaration. For a builder that sells, and for every contract under the Breyne Act, that is wrong in Flanders: "de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan" (`flemish-energy-decree-2009`, art. 11.1.9, § 2).

## Decision

- **The card is corrected.** It says that the client usually owes the declaration, and when the company normally does. It links to a page of its own.
- **One record per project** (`project_energy_declarations`, migration 0321), for administrators: whether the company builds to sell, whether it is a new building, and days: permit, reporter appointed, start declaration, first use, end of the works, declaration, certificate given, and the three conditions of the transfer.
- **Who owes it** is worked out in the browser. A quotation marked as falling under the Breyne Act ([ADR 0087](0087-private-customer-contract-checks.md)) or "we build this to sell" gives the company; all three conditions with a day give the new owner. With two of them it stays the company. When neither is known, the page says so.
- **The last day** (art. 11.1.8): for a new building twelve months from the first use or the end of the works, whichever came first, and never later than six years after the permit; for other works six years after the permit. With one of the two days missing Flie shows the other's last day and says that it can be earlier; with none there is no day. The six years also run from a notification when there is no permit.
- **Built to sell** was meant for a later slice. It is one question and the decree treats both alike, so it is in this one.
- **No name.** The record holds no buyer and no reporter. Nothing is blocked and nothing is filed. The page is reached from the card, which is a company choice that starts off.

## Not built

The Brussels and Walloon rules on passing the duty on, the terms per phase of a project, reminders, and what an advert must state.

## Consequences

Whether a contractor on the client's own land under a Breyne contract is the declarant is not settled in the texts read; the page says "normally" and points to the reporter. This is an AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-1e38f578-8249-4605-9bc3-20cb666a5685](../evidence/ev-1e38f578-8249-4605-9bc3-20cb666a5685.md).
