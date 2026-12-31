# ADR 0248 — Tachographs and drivers' cards

Status: accepted by the agent on 30 December 2026, within [BC119](../belgian-construction/bc119.md), which the owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal texts were read by an AI, not by a lawyer.

## Context

A lorry's tachograph is downloaded every two months, a driver's card every 21 days, and the tachograph is inspected every two years (royal decree of 17 October 2016, arts. 27 and 34). Offices count these days by hand.

## Decision

- **Per vehicle one question**: must its tachograph be used? The page names the limits (3.5 tonnes with trailer; since July 2026 2.5 tonnes for transport abroad) and the conditions of the two exceptions a contractor meets (Regulation (EC) No 561/2006, arts. 2 and 3), but the answer is the company's own. With yes, the days last downloaded and inspected (table `vehicle_tachographs`, migration 0351) give the next ones. With no, no day is shown or stored. No company choice: it is company data, and nothing shows until somebody answers.
- **Drivers' cards are a company choice, `driverCards`, off by default.** Per engagement of the company's own crew: the day the card ends and the day it was last downloaded, encrypted in `sealed_worker_records` (register `driver-card`, room made by migration 0320). No card number, driving time or place. Administrators only. A record goes with its engagement, when the worker is erased, or when an administrator removes it.
- **Reminders** on the Overview: vehicles with a download due within 7 days or an inspection within 30, or without a recorded inspection, and for administrators the number of cards with a download due within 7 days or an end within 60. Supervisors see the vehicles, never the cards.
- **Archiving a vehicle** whose tachograph was not downloaded that day asks for it first (art. 34); the office can go on. The page says that lending, letting and an inspector's request ask it too, and that a card is downloaded before it goes back for renewal or replacement. **A worker who leaves** ([BC53](../belgian-construction/bc53.md)) shows "download the card" when it was not downloaded since the last day.
- **Nothing blocks a trip**, and Flie never holds the driving data. The page reminds that the company keeps the files for five years (art. 35).

## Consequences

- An inspection after a repair is recorded by the office; Flie does not know of repairs.
- The number of days ahead is Flie's own choice, not a rule.

Not built: a decision by Flie whether a vehicle needs a tachograph, and agency workers' cards; the page says to agree with the agency.

A second AI review of 30 December 2026 compared the rules with the official texts; what it found is corrected here. It was no lawyer's review.

Evidence: [EV-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba](../evidence/ev-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba.md).

## Amendment, 31 December 2026: in the weekly office e-mail

Accepted by the agent. The weekly office e-mail ([ADR 0137](0137-office-registers.md)) counts what the Overview counts: vehicles in use with a tachograph to look at and, while `driverCards` is on and the installation has its key, drivers' cards to look at. Numbers only, never a vehicle or a driver. The rules stand in `tachograph-dates.ts` for the nightly run; a test compares them with the browser's. Evidence: [EV-cf5dfef4-9d36-4e76-885f-fda02b8e33bc](../evidence/ev-cf5dfef4-9d36-4e76-885f-fda02b8e33bc.md).
