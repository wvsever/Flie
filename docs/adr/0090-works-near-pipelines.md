# ADR 0090 — Works near a transport pipeline or a gas pipe (BC27)

Status: accepted by the agent on 23 December 2026 for ticket [BC27](../belgian-construction-plan.md#ticket-bc27) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it deploys nothing, spends nothing, files nothing, touches no credential, sign-in or personal data, and turns no rule into a block. Built locally; nothing is deployed. Register entry: [D-75489898-6fb7-4381-b1e6-c61d8d14176a](../decisions-details.md#d-75489898-6fb7-4381-b1e6-c61d8d14176a). This is an AI reading of the saved texts, not legal advice, and no specialist has validated it.

## Context

[ADR 0066](0066-ground-works-and-utility-plans.md) deferred the records for works near a transport pipeline and the gas checklist until each had an ADR. The owner accepted the pipeline steps on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). On 23 December 2026 the owner asked that the open questions of six tickets, BC27's note on utility plans among them, become settings the company's administrator decides.

What the saved texts say:

- **Transport pipelines, the whole country.** Royal decree of 21 September 1988 (`pipelines-works-royal-decree-1988`). The operators answer within fifteen working days of the notice, and the contractor confirms the start by phone at least three working days before it (art. 4). In the protected zone, fifteen metres on either side (art. 1, 6°), work starts only after every operator answered and a findings document is signed by contractor and operator, which can be consulted on site at all times (art. 5). Urgent repairs (art. 5/1) and works for a pipeline or network operator (arts. 6 to 6/4) follow other steps. The decree does not define a working day.
- **Gas distribution, Flanders.** Flemish government decree of 29 May 2026, chapter 8 (`flemish-natural-gas-distribution-safety-decree-2026-05-29`, arts. 37 to 57), in force since 26 July 2026: duties for whoever works near a distribution pipe.

The pipeline decree is federal, so [D-9adaa761-e128-4acb-9d71-4ce982a5802a](../decisions-details.md#d-9adaa761-e128-4acb-9d71-4ce982a5802a), which asks for an owner-accepted ADR per *regional* rule, does not apply to it. The gas lines are text without a rule: Flie derives nothing from them.

## Decision

- **Six optional fields on the office's ground-works record** (migration 0124): *within 15 metres of a transport pipeline*, with the days the operators were notified, all of them answered, the start was confirmed by phone and the findings document was signed; and *near a natural gas distribution pipe*, offered on sites in Flanders or with no region recorded. No day may lie in the future, and an answer cannot precede its notice. An older app that leaves the fields out changes nothing.
- **Two worked-out dates on the form:** the end of the operators' fifteen working days, and the last day to confirm by phone. Flie leaves out Saturdays, Sundays and the ten statutory public holidays, and the form says the decree defines no working day. The company's own days off do not count as days off here.
- **One line per order on the ready-to-start check.** On the planned day it names what has no day recorded: the answers, the phone confirmation, the findings document. The phone confirmation also shows from its last day on, so that the office can still call in time. The answer of `GET /ready-check` says only whether each day is recorded, for orders up to fourteen days ahead in the caller's scope.
- **The crew reads what applies on site** on the order's ground-works page, which Today links to, and only where the office ticked it. Nothing to tick, nothing recorded.
- **A company choice for the note on utility plans** ([ADR 0045](0045-company-choices.md)): *show* or *leave out* the ready-to-start note of [ADR 0069](0069-ground-works-gap-and-walloon-notice.md). It stays on by default because it already showed. It covers both the note and the question about a site with no region. It does not touch the pipeline line.
- Flie contacts no operator or reporting point, never says that work may start, and blocks nothing ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).

## Consequences

- The office sees the decree's dates without counting them, and has the recorded days if a pipeline is damaged.
- An order that falls under the exceptions still shows the line; its text says that other steps apply to them.
- No new personal data. The fields go with their work order under the existing retention.

## Alternatives considered

- **A checklist the crew ticks near gas.** It would record who ticked what, for no duty the text sets.
- **A line on Today itself.** Today carries only what every worker needs; the link is already there on marked orders.
- **Counting with the company calendar.** The decree does not mention it, and an extra day off would move the last day to call.
- **The note off by default.** The owner had accepted it, and it is in use.

## Deferred

- The help text on suspending a KLIP registration, plan validity, penalty wording and the Walloon countdown, for the reasons in ADR 0066 and ADR 0069.
