# ADR 0140 — A list of dangerous products on board of a van

Status: accepted by the agent on 24 December 2026, for [BC78](../belgian-construction/bc78.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

Vans carry foam, glue, fuel and gas. The road transport agreement (ADR) has limits below which part of its rules does not apply. The annex with those limits is not among the saved texts, and the 2027 table was not read.

## Decision

- **A product gains one line**, `transport_line` (migration 0193): what section 14 of its safety data sheet says about transport, as a person copied it ([ADR 0114](0114-hazardous-products.md)). Flie checks nothing in it.
- **A load** (`vehicle_loads`, a register of [ADR 0137](0137-office-registers.md)) is a product on board of a vehicle: how many packages, what each holds in litres or kilograms, and the day it was counted.
- **The printed list** names the van, each product with its transport line, the amounts and a total per unit. Litres and kilograms are never added together. A missing sheet or transport line is named.
- **Flie compares nothing with a limit, never says that a load is exempt, and says that the list is not a transport document.** Who drives is not on it.
- **Administrators only.** An empty van has no list.

## Retention

A line goes with its vehicle or product, or when an administrator removes it.

## Alternatives considered

The points calculation of the transport agreement, which waits for its text; reading the sheet's PDF automatically, which could be wrong without anyone noticing.

## Consequences

Not built: totals against limits, the written instructions and equipment a van may need, and a driver's view. For a specialist: all of these, once the 2027 text is saved.
