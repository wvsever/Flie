# ADR 0138 — Tools, hired machines and things handed to workers

Status: accepted by the agent on 24 December 2026, for [BC72](../belgian-construction/bc72.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Off by default for things handed to workers follows the owner's rule for new records about people. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

A hired machine that stays a weekend too long costs money, and an office often does not know at which site a tool is, or what a worker who leaves still has.

## Decision

- **Tools** (`tools`, migration 0191, a register of [ADR 0137](0137-office-registers.md)) are company data: own, hired or leased, at a site or in a vehicle, never both, and **never with a person**. A move changes the line; its earlier places are kept since 25 December 2026 (amendment below).
- **Hire:** first and last day and a cost per day. The page lists what is still on hire, first end first, with the calendar days and cost so far, to print. It says that the hire company may count weekends, idle days and transport differently, and marks an end on a weekend day or public holiday. Hire facts on an own tool are refused.
- **The next inspection and the declaration of conformity** are what the office typed. Flie knows no interval. The register of inspections of [ADR 0111](0111-equipment-inspections.md) stays separate.
- **Things handed to a worker** (`worker_items`) are personal data, so they are a company choice, off by default (`workerItems`, [ADR 0045](0045-company-choices.md)). A line holds the worker, the kind, a name and number, how many, and the days given and returned. No size, value, signature or health. While the choice is off the server lists, adds and changes nothing; a line can still be removed.
- **The page for a worker who leaves** ([ADR 0095](0095-worker-leaving.md)) names what is not returned. A return can be recorded after the last day.
- **A receipt** prints what one worker still has, to sign on paper. Flie works out no deduction from a wage.
- **Administrators only**, for both; a site's supervisors read its tools since 25 December 2026, and a worker their own items since 26 December 2026 (amendments below).

## Retention, export and erasure

Under ended-record retention: a tool gone before the cutoff, unless a damage file names it; an item returned before it, or never returned by somebody whose last engagement ended before it. Items are in the worker's export and are deleted on erasure, also while the choice is off.

## Alternatives considered

Linking a tool to a worker, which would make the whole register personal data; showing workers their own list, left out at first and built on 26 December 2026 (last amendment).

## Consequences

A scan code was left out at first and built on 27 December 2026 (last amendment). A supervisor sees the tools at their site since 25 December 2026, and a worker their own items since 26 December 2026 (amendments below). An inspection can start from a tool since 25 December 2026 ([ADR 0111](0111-equipment-inspections.md)). For a specialist: whether a company needs this list of protective equipment, for which no text was found.

## Amendment: a list per place, and tools at a closed site (25 December 2026)

Accepted by the agent for [BC72](../belgian-construction/bc72.md). No migration and no new route.

- The office picks a site or vehicle, or "no site or vehicle", and prints what the register says is there, with a box to tick, the next inspection day and room for a remark. It names no person. What is ticked on paper does not change Flie.
- A tool whose site is no longer active is marked **Still at a closed site**, because it is easily forgotten and a hired one keeps costing money. Flie moves nothing and does not stop the site from being closed.

## Amendment: where a tool was (25 December 2026)

Accepted by the agent for [BC72](../belgian-construction/bc72.md). It replaces "Flie keeps no history of places" above. Migration `0273_tool_places.sql`.

- The server writes a line when the register's site or vehicle changes, with the day the office typed. A corrected day changes the last line; a new name or a refused change adds none. What was known when the migration ran is each tool's first line.
- The office opens **Where it was** on a line of the list (`GET /tools/{id}/places`). Without a typed day it shows the day the change was entered, and says so.
- It stays company data: sites and vehicles only, never a person, and it does not say who moved a tool. It is no tracking of a vehicle or worker: it changes only when the office edits the register.
- The last fifty lines per tool are kept. They go with the tool, and a line goes with the site or vehicle it names.

## Amendment: the tools at a site, for its supervisors (25 December 2026)

Accepted by the agent for [BC72](../belgian-construction/bc72.md). No migration and no personal data.

- The site page links to **Tools on this site** (`GET /worksites/{id}/tools`), for administrators and the supervisors who lead that site today. Another site is "not found".
- It shows the name, number, kind, day placed, end of hire and next inspection, with a mark as far ahead as the office's own reminder: seven days for a hire, thirty for an inspection.
- The hire company, cost per day and papers stay with the office. Tools in a vehicle or marked as gone are not listed.
- It is for reading. A supervisor who finds a difference tells the office, which keeps the register.

## Amendment: what a worker was handed, for that worker (26 December 2026)

Accepted by the agent for [BC72](../belgian-construction/bc72.md). No migration and no new data.

- A company choice, off by default (`workerOwnItems`, under what a worker's phone shows, [ADR 0045](0045-company-choices.md)). It works only while `workerItems` is on too.
- Today then shows the signed-in worker what the office recorded for them and is not back: the name, how many, the kind, the number and the day (`GET /me/worker-items`). Nobody sees a colleague's lines, and a supervisor sees none of their crew's.
- It is for reading. It asks for no confirmation and is no receipt; the signature stays on paper. A worker who sees a mistake tells the office.
- It needs a connection, and the card is hidden while there is nothing to show.

## Amendment: labels with a scan code (27 December 2026)

Accepted by the agent for [BC72](../belgian-construction/bc72.md). No migration, no new route and no personal data.

- Under **Check what is there** the office prints a label for each tool of the chosen place: its name, number and a QR code, made in the browser by the library that already makes the site codes.
- The code holds only the address of the tool in Flie (`/tools?tool=…`). It carries no owner, cost, place or person, and gives no access: the page still needs a signed-in administrator, and the server checks that on every read.
- Scanning opens the register with that tool on top, and a button to change it. It records nothing: no scan, no person and no location. Tracking who scanned what, where, was not considered further, because it would follow workers.
- A supervisor or worker who scans a label sees nothing about the tool. Somebody who is not signed in signs in first and then scans again, as with a site's code.
- A label of a tool that was removed, or of another installation, says that the tool is not in the register.
