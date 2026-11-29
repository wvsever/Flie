# ADR 0005 — Worksite access and effective dates

Status: accepted for ticket I2, 29 November 2026. Register entry: [D-42a8fef2-14e6-4182-bbe6-178d8460bc87](../decisions-details.md#d-42a8fef2-14e6-4182-bbe6-178d8460bc87).

## Context

I2 adds the records that decide who works where: employing organisations, workers, engagements, projects, worksites and assignments. Supervisors need their own sites and crews but nothing else. Workers need their own site for today and a way to pick another site. Subcontractors' workers often have no login. History must survive when people leave or sites close.

## Decision

- **Separate records.** A *member* (users table) is an account. A *worker* is a person on site, optionally linked to one member. An *employer* is the company or a subcontractor. An *engagement* is a dated link between a worker and an employer, at most one per worker per day, so time always resolves to one employer. Engagements convey no access by themselves. A *project* groups *worksites*, which are physical places. Authority declaration identifiers stay separate and arrive with BE2.
- **Local dates, inclusive ranges.** Effective dates are calendar dates (`YYYY-MM-DD`) in the company's time zone. A null end date is open-ended. "Today" is computed on the server from the company time zone, never sent by the client.
- **Ending, not deleting.** Engagements and assignments end by setting a last day, which can only move earlier. Workers are deactivated, and projects and worksites are archived. Nothing in these tables is deleted, so approved history keeps resolving to the same worker, employer and site.
- **Effective assignment.** An assignment counts on a date only if its range covers that date, the worker is active, and the worker has an engagement on that date. Ending an engagement therefore removes site access from the next day without rewriting any assignment.
- **Supervisor scope.** A supervisor reads only the worksites where their linked worker has an effective assignment with site role `supervisor` today, and those sites' crews. Any other site ID, existing or not, answers 404, so identifiers reveal nothing. Supervisors cannot change sites or assignments; administrators do.
- **Worker view.** `GET /me/day` returns the member's own effective assignments today at sites that are open for work, with label and address. `GET /site-labels` lists every open site's ID, label and, when set, its coordinates, for choosing another site and for ranking sites by distance on the device (T1). Coordinates are therefore visible to every member; administrators should pin a site entrance or site office, not a private home. Addresses and crews stay access-controlled.
- **Open for work.** A site is offered for new work and new assignments only when it and its project are active. Archived sites remain readable by administrators.

## Consequences

Two workers from different employers can share one site, and a worker without a login can be assigned and later linked to a member. Supervisor scope follows today's assignments, so a change takes effect the next time the supervisor's request is evaluated. Lists are capped (1,000 records, 90 IDs per lookup) and need pagination before installations grow beyond that. Whether archived records appear in approved exports can only be tested when exports exist (T3).
