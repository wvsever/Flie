# ADR 0140 — A list of dangerous products on board of a van

Status: accepted by the agent on 24 December 2026, for [BC78](../belgian-construction/bc78.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

Vans carry foam, glue, fuel and gas. The road transport agreement (ADR) has limits below which part of its rules does not apply. The annex with those limits (ADR 2025, ECE/TRANS/352, 1.1.3.6.3) is not among the saved texts, and the final 2027 edition was not read. The amendments for 1 January 2027 (draft of the UN secretariat, ECE/TRANS/WP.15/274) were read on 24 December 2026.

## Decision

- **A product gains one line**, `transport_line` (migration 0193): what section 14 of its safety data sheet says about transport, as a person copied it ([ADR 0114](0114-hazardous-products.md)). Flie checks nothing in it.
- **A load** (`vehicle_loads`, a register of [ADR 0137](0137-office-registers.md)) is a product on board of a vehicle: how many packages, what each holds in litres or kilograms, and the day it was counted.
- **The printed list** names the van, each product with its transport line, the amounts and a total per unit. Litres and kilograms are never added together in this list. A later points total would add them, after multiplying each transport category (ADR 2025, 1.1.3.6.4: category 1 by 50, or by 20 for the products of its note a, category 2 by 3, category 3 by 1; at most 1,000). From 1 January 2027 note a and its factor 20 go, so every product of category 1 counts by 50; for nine UN numbers, such as chlorine (1017) and ammonia (1005), the old factor may still be used until 31 December 2030 (1.6.1.61). A missing sheet or transport line is named.
- **Flie compares nothing with a limit, never says that a load is exempt, and says that the list is not a transport document.** Who drives is not on it.
- **Administrators only.** An empty van has no list.

## Retention

A line goes with its vehicle or product, or when an administrator removes it.

## Alternatives considered

The points calculation of the transport agreement, which waits for its text; reading the sheet's PDF automatically, which could be wrong without anyone noticing.

## Consequences

A company keeps the training history of workers trained for dangerous goods at least five years (royal decree of 28 June 2009, art. 16; repealed for Brussels since 27 October 2022), which the hint at the retention period for ended records says.

Not built: totals against limits, the written instructions and equipment a van may need, and at first a driver's view (built since, see the amendment). For a specialist: the rest of these, once the 2027 text is saved.

## Amendment: for the driver of the van (26 December 2026)

Accepted by the agent for [BC78](../belgian-construction/bc78.md). No migration and no new personal data. It replaces "administrators only" above for reading.

- **Safety data sheets for today** on Today also lists what the office recorded on board of the vehicles the reader holds that day: the van, the amounts, the day they were counted and the transport line, or that it was not copied. The sheet opens like those of a site, also without a signal ([ADR 0175](0175-site-records-without-a-signal.md)).
- **The existing company choice** for sheets on the phone (`worker_product_sheets`, off by default) covers it, and its text now says so. The server checks the choice and today's vehicle for the list and for each file.
- The driver changes nothing. The card says that it is not a transport document and is compared with no limit, as the printed list does.
