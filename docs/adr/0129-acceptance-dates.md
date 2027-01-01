# ADR 0129 — Acceptance and guarantee dates on every project

Status: accepted by the agent on 24 December 2026, for [BC65](../belgian-construction/bc65.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

Only homes under the Breyne Act ([BC24](../belgian-construction/bc24.md)) and public works ([ADR 0082](0082-public-works-contracts.md)) had acceptance dates. On every other project the office kept in its head when a guarantee ends.

## Decision

- **One record per project** (`project_acceptances`, migration 0182): day of the contract, one or two acceptances, provisional and final day, whether there were reservations and which, and the end of the guarantee the contract gives. Everything is optional; an empty field means *not known*. With one acceptance its day is stored as the final one.
- **A public contract keeps its own days.** The page shows them and the server refuses a second copy. For a Breyne contract the office can take over the days from its checklist with one tap.
- **The end of the guarantee is typed**, never derived: only the contract gives it.
- **Ten years, worked out in the browser as advice.** For a contract before 1 September 2027 the old Civil Code (arts. 1792 and 2270) does not say from which acceptance the ten years run, so the page shows both days and says "ask your adviser". From that day Book 7 applies: the ten years run from the final acceptance, or the only one (arts. 7.4.56 and 7.4.57), and the right lapses three months later. Without the day of the contract the page asks for it, unless the acceptance itself is older than the new law.
- **Public works count from the provisional acceptance** (royal decree of 14 January 2013, art. 84, § 2), unless the documents depart from it or the decree does not apply. For a contract from 1 September 2027 the page also shows what Book 7 gives, says that the two differ and leaves the choice to an adviser.
- **Breyne Act, art. 9:** the first day a final acceptance can fall, one year after the provisional one.
- **A warranty on the certificate checklist** ([ADR 0079](0079-project-certificates.md)) gains an optional last day.
- **The acceptance record** prints with the project's open snags, boxes for with, without and refused, and two signatures. It is not stored.
- **The Overview** names a guarantee or warranty that ends within sixty days. Administrators only.

## Alternatives considered

One start day for the ten years under the old law, which would be a guess; a field on the project itself, which would load with every project list.

## Consequences

The record goes with its archived project under ended-record retention. A company that wants the dates for ten years sets that period to at least ten years, or leaves the project unarchived. Not built: a signature on the screen, and the acceptance per phase or building. For a specialist: the start of the ten years under the old law. The Dutch and French texts need a native speaker's review.

## Amendment: records per phase and on the screen (24 December 2026)

A project now also holds acceptance records, per phase or for the whole works, from paper or signed on the screen ([ADR 0194](0194-acceptance-records.md)). The dates and the advice here did not change.

## Amendment: asking for the final acceptance (1 January 2027)

Accepted by the agent within [BC65](../belgian-construction/bc65.md). No migration and no new data.

- **The Overview and the project's page say that the final acceptance can be asked for** when the provisional one is a year old or more and no final one is recorded, as a day or as a record of the whole works that was not refused. The weekly office e-mail ([ADR 0137](0137-office-registers.md)) counts these projects.
- **A year is the agent's choice**, because it is usual; the line says that the contract decides. Under the Breyne Act it is also the earliest day.
- **Why:** money held back, a deposit or a bank guarantee often comes free only with the final acceptance, and nobody asks for it by itself.
- **Not for** an archived project, one acceptance, or a public works contract, which follows its own days ([ADR 0082](0082-public-works-contracts.md)).

Evidence: [EV-d9aa4a0c-2707-4a88-a76b-cad2f9b5f95b](../evidence/ev-d9aa4a0c-2707-4a88-a76b-cad2f9b5f95b.md).
