# I2, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: I2, 29 November 2026** — Commit `a170ed50e9b2673add704e546669565594edf556`, local Miniflare D1 with the synthetic seed. `npm run check`: pass, with 200 backend tests (61 of them for I2), 40 Angular tests, 26 Playwright tests and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Role matrix for 12 site and worker administration operations | Anonymous 401, worker 403, supervisor 403, administrator 200/201 |
| Supervisor scope | Lists only the site they supervise. An unassigned site, its crew, an archived site and an unknown ID each answer 404. Changing a supervised site answers 403 |
| Ending the supervisor's engagement | Site access disappears (empty list, 404 on the crew), and the assignment row is unchanged |
| Worker | Sees only their own day and site labels without addresses. Site records, crews and the worker list answer 403 |
| Ending an assignment, deactivating the worker or archiving the site | Each removes the site from the worker's day |
| Archiving a site or project | Removed from labels and new assignments (409 `site-archived` or `project-archived`); still readable by administrators |
| Assignment and engagement rules | Overlap, missing engagement, invalid range or date, unknown worker or role, overlapping engagement, a later end, and linking a member twice are each refused |
| Mutation checks | Removing the per-site scope check, the engagement requirement in supervisor scope, or the archived-site filter makes tests fail |
| Browser (Chromium, mobile and desktop) | A supervisor sees one site and its crew; an unassigned site URL shows "not found"; an administrator creates a site and assigns a worker, who then sees it on Today; a subcontractor worker is added without a login. axe finds no violations on these screens |

GitHub Actions CI run 6 on `main` at merge commit `36a7303cfcd1b0ad4a355a68341dc87f8d6bd6c8`, which includes I2, was triggered by a push: **success** in about 2 minutes 20 seconds (https://github.com/wvsever/Flie/actions/runs/46305022713).
