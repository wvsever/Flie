# ADR 0150 — Pollution on a site: what happened and who was told

Status: accepted by the agent on 24 December 2026 for [BC84](../belgian-construction/bc84.md), which the project owner accepted that day ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)). Migration `0203_pollution_log.sql`. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

A machine loses oil or the digger opens smelly soil. Whom to tell differs per region, and later nobody can show who was told and when. The texts are on the ticket's page.

## Decision

- **A company choice, off by default** (`pollutionLog`, [ADR 0045](0045-company-choices.md)). While it is off nothing new is recorded; what exists can still be removed.
- **An event** is caused by us or found, on a day, with a place in words, a product, litres, first measures, up to five photos, and the day of the authority's decision. **Notices** under it say which kind of party was told, the organisation, when and how. The forms ask for no name of a person.
- **Whom to tell** is shown for the site's region, and for all three while the region is not recorded:
  - Flanders, caused: at once to the mayor, or to OVAM for some land, by the operator, user or owner of the land. Whether a contractor is the "user" is unknown, so Flie says to agree with the client who reports.
  - Brussels: whoever caused it reports to Brussels Environment, the owner's side and the operator; pollution that is found goes to the owner's side and the operator, and to Brussels Environment when they cannot be identified.
  - Wallonia: whoever carries out the works tells the client, operator or guard of the land; above the legal values the operator or guard tells the supervising official and the municipal college (decree of 1 March 2018, art. 6).
- **The days of the Flemish short procedure** are advice for caused pollution only: day 30 after it happened, with "report at once, do not wait for this day", and day 180 after a decision. 4 March 2027 gives 3 April; a decision on 20 March gives 16 September. After day 30 with no authority told the page says to ask the authority, never "too late".
- **Flie tells nobody** and never says whether something must be reported.
- **Who:** administrators on every site, a supervisor on a site they supervise that day. A supervisor removes only what they recorded.
- **Offline:** events, notices and photos wait on the phone and arrive once, under ids chosen there. Changes and removals need a connection.
- **One generic log** serves this page, the signs ([ADR 0151](0151-signs-around-the-work.md)) and pumping ([ADR 0152](0152-pumping-log.md)): the same rules for roles, replays, versions, photos and audit. Audit events hold ids and versions, never what was typed.

## Retention

An event goes with its site, once the site was archived longer ago than the company's period for ended records; its photos and their files go with it. A member's records stay under the "Former member" label after erasure and are in their export.

## Alternatives considered

- **A new kind of the BC27 finding**, as the ticket suggests. Rejected: a finding belongs to a work order for ground works and asks for utility operators, while a spill can happen on any site and needs notices to several parties.
- **A date for reporting in every region.** Rejected: only the Flemish text gives a number of days.

## Consequences

A reminder on the Overview followed on 25 December 2026 ([ADR 0171](0171-open-paperwork-reminders.md)). Not built: spills into a sewer or watercourse (not read), and a quantity from which a spill counts (no text gives one). The Brussels and Walloon passages have no proposition yet. The Dutch and French texts need a native speaker's review.
