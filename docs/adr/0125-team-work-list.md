# ADR 0125 — Team work on site: the office confirms, Flie makes the draft list

Status: the owner accepted the ticket on 24 December 2026; everything else here was accepted by the agent the same day ([D-5773c983-aa2f-476d-ad49-356f6653f692](../decisions/d-5773c983-aa2f-476d-ad49-356f6653f692.md#d-5773c983-aa2f-476d-ad49-356f6653f692)). Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist. Accepting the ticket answers owner item 196.

## Context

[BC51](../belgian-construction/bc51.md): the wage-tax exemption for teams on site (Income Tax Code 1992, art. 275/5, § 5) asks for a list per month and worker. The ticket first proposed to count the hours colleagues were on a site together. The Antwerp Court of Appeal (6 May 2025, 2023/AR/1570) held that being there at the same time does not show team work.

## Decision

- **A company choice, off by default** (`team_work`, migration 0176). While it is off, the server refuses new confirmations; an earlier one can still be removed.
- **Flie suggests, a person confirms.** On **Payroll export → Team work on site** the page shows per day and site whose recorded hours overlapped. An administrator answers *team*, with the shared task, *separate tasks* or *not sure*. **Only confirmed hours count.** Overlap that nobody confirmed stands beside the list and never in the team hours.
- **Who makes a team:** two of the company's own workers who are not students or learners, or one of them with the manager. With a subcontractor's or an agency worker as the only partner the hours are shown as unclear and do not count.
- **Approved weeks only.** Nobody can be confirmed for more minutes than their approved time at that site that day. When a week is reopened or its time drops, the confirmation is shown as changed and stops counting until the office confirms again. A session over midnight belongs to the day it started.
- **The list:** team hours, total hours, sites and whether at least one third is reached, exactly one third included; per site the declaration-of-works reference, the recorded reason why none is needed, or "no proof recorded". The CSV leaves pay, tax, hourly wage and paid hours without work empty. The page and the file say "draft, not proof".
- **Stored:** the day, site, outcome, task, members with minutes and learner mark, who confirmed and when. No pay, tax or amount. Administrators only.
- **Export, erasure, retention:** a worker's part is in their data export and goes on erasure and with their approved time records. A day without members goes too.

## Consequences

The payroll office decides on the claim, adds the pay and files. Flie never says that the exemption applies.

Not in this slice: the statement an agency needs for its own claim, confirmation by crew leaders, and the minimum hourly wage; the amount for 2027 is not published.

**For a specialist:** how much overlap makes a team, whether a subcontractor's or agency worker can be the second person, and whether a confirmation made at the end of the month is good enough evidence.
