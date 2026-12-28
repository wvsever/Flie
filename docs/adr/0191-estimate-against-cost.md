# ADR 0191 — The estimate of a job against its recorded cost

Status: accepted by the agent on 24 December 2026 for ticket [BC10](../belgian-construction/bc10.md), which the owner accepted. The details here were not put to the owner one by one. Built locally with synthetic data. No migration.

## Context

BC10 asks for the difference between the estimate and the cost of a job. Flie holds the cost price on quotation lines ([ADR 0067](0067-itemised-quotations.md)), supplier invoices linked to a project, approved receipts, purchase orders and approved hours. Nobody could see them beside each other. Flie holds no wage, and may not guess one.

## Decision

- **A page per project, Estimate and cost**, for administrators only, linked from **Sites**. `GET /projects/{id}/costs` reads what is already stored and saves nothing.
- **Bought work and goods:** the cost of material, machines and other lines on the accepted quotation, beside supplier invoices less credit notes, without VAT, and approved receipts, with VAT because a receipt holds only its total.
- **Hours:** the hours on the quotation beside the approved hours of the project. They are never turned into money or added to the other sum.
- **What is missing is said:** quotation lines without a cost price, orders that have no invoice yet, and hours that cover only a part of the project.

## Limits

- It is not a profit figure and not bookkeeping. An invoice linked to no project does not appear.
- The cost of labour stays out until a company can record its own rate, which would need its own decision.

## Amendment, 27 December 2026: all projects in one list

- **Cost of all projects**, linked from **Sites**, for administrators only. `GET /project-costs` gives the sums of every active project in one read: the accepted price, what the company invoiced less its credit notes, the estimate without labour, and the recorded cost. Nothing is stored and there is no migration.
- The project furthest above its estimate comes first. Without a cost on any accepted line outside labour the estimate is unknown, never zero, so such a project is not called too expensive.
- Supplier invoices linked to no project are counted in one line, because every project misses them.
- Price and recorded cost stand beside each other, but Flie does not subtract them: without wage cost the result would look like a profit.

Evidence: [EV-7a941836-841e-4110-bb6c-f78824215fba](../evidence/ev-7a941836-841e-4110-bb6c-f78824215fba.md).

## Amendment, 27 December 2026: the list as a file

- **Download as a spreadsheet file** makes a CSV of the same list and order on the device; the server gets no new request and nothing is stored.
- An unknown estimate stays an empty cell, never 0. The file holds no subtraction of price and cost, for the reason above.

Evidence: [EV-c81c234b-36e0-4e63-a65a-a1a697a1d120](../evidence/ev-c81c234b-36e0-4e63-a65a-a1a697a1d120.md).

## Amendment, 28 December 2026: hired machines of a project

Accepted by the agent for [BC10](../belgian-construction/bc10.md) and [BC72](../belgian-construction/bc72.md). No migration, no new route and no personal data.

- **Estimate and cost** lists the hired and leased machines that stood at the project's sites, with the days there times the cost per day, and marks what is still on hire there. It reads the register of tools and the places it keeps ([ADR 0138](0138-tools-and-items.md)).
- **It stands apart from the recorded cost.** The hire company's invoice may be linked to the project too, and Flie cannot tell, so it adds nothing up and says why.
- **Calendar days**, as on the page of the tools: from the first hire day until the machine is marked as gone, or today. The day of a move counts for the new place; without a typed day it is the day the office entered the move. A first place without a day counts from the first hire day.
- **Not counted:** days in a vehicle or at no recorded place, a machine without a first hire day, and moves older than the last fifty.
- The list of all projects did not show hire yet; see the next amendment.

Evidence: [EV-c311e84d-5dfb-4b4d-96f8-f3793ef3a9e1](../evidence/ev-c311e84d-5dfb-4b4d-96f8-f3793ef3a9e1.md).

## Amendment, 28 December 2026: hired machines in the list of all projects

Accepted by the agent on the same grounds. No migration and no new route.

- **Cost of all projects** shows per project what its hired machines cost so far, with the same days and the same cost per day as the project's own page. It stands apart from the recorded cost, and the order of the list and the note above the estimate do not count it.
- A machine without a cost per day is counted and named, and an unknown cost is never shown as zero.
- **The file** has three more columns at its end, so a sheet that reads the first nine keeps working: the machines, those without a cost per day, and the hire so far. That last cell is empty when no cost per day is known.

Evidence: [EV-11ed6f99-81cf-4115-b16b-918bdb24bd2b](../evidence/ev-11ed6f99-81cf-4115-b16b-918bdb24bd2b.md).

Evidence for the page per project: [EV-64fcc592-eda5-4c85-a63d-18672c0e1c0a](../evidence/ev-64fcc592-eda5-4c85-a63d-18672c0e1c0a.md).

## Alternatives considered

- **A wage cost from an average rate.** Rejected: it would look like a fact, and a rate per person is personal data.
- **Storing the sums.** Rejected: they would go stale and need repair.
