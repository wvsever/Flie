# ADR 0124 — Part-time workers: notice of the schedule and deviations from it, as a company choice

Status: the owner accepted the ticket on 24 December 2026; everything else here was accepted by the agent the same day ([D-5773c983-aa2f-476d-ad49-356f6653f692](../decisions/d-5773c983-aa2f-476d-ad49-356f6653f692.md#d-5773c983-aa2f-476d-ad49-356f6653f692)). Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC55](../belgian-construction/bc55.md): a part-time worker on a variable schedule must get the hours in writing some working days ahead (Work Rules Act, art. 6, § 1, 1°), and departures from a part-time schedule must be recorded (Programme Act of 22 December 1989, arts. 160 and 164). Flie already keeps the published plans and the time events; nothing said who works part-time.

## Decision

- **A company choice, off by default** (`part_time`, migration 0175). While it is off, the server records no new terms and the pages show nothing. Clearing terms always works, and switching off deletes nothing.
- **On the engagement:** a fixed or a variable schedule, the weekly hours and, for a variable one, the months of the average. Only for engagements with the company itself. No value means full-time or not recorded.
- **Notice:** seven working days by default, 3 to 30 as the work rules say, with the agreement that shortens it. Flie counts full days, Monday to Friday, without public holidays and the company's days off, between the notice and the shift: for Thursday 21 January 2027 the last day is Monday 11 January.
- **When notice was given** is read from the published plans: the first that named the shift and each that changed its hours. A move to another site at the same hours is no new notice. When older plans were deleted, the page says so.
- **Whether publishing in Flie is the notice** depends on the work rules, so it is a setting: yes, no or not known. The page prints a dated notice for signature.
- **Deviations** compare the recorded start, breaks and end, to the minute, with the plan as published before that day. An entry counts as recorded at the moment itself when it reached the server within five minutes; later entries and a reviewer's corrections are marked.
- **Printouts:** the dated notice, a file per worker and period, and an empty control form. The page says the time record *may* replace the form only if five conditions hold, and warns when time records, or the plans the deviations are read from, are kept for less than six years.
- **Administrators only.** The audit names the engagement, not the hours. The terms are in the worker's data export, cleared on erasure and deleted with the engagement.

## Consequences

No plan, publication or time record is refused, and nothing changes on a worker's screen. Flie does not judge a contract or say that the notice is valid.

Not in this slice: planned part-time patterns, extra hours and their pay, and agency workers, whose contract is with the agency.

**For a specialist:** whether Flie's time record meets art. 164, which days are working days, whether publishing in an app can be the notice, and the measures for workers without a fixed site (art. 163).
