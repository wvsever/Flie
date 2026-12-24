# T3 first slice, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: T3 first slice, 29 November 2026** — Commit `daec634c60885a95fc4c8b03457892572f77e363`. `npm run check`: pass, with 280 backend tests (35 of them for T3), 57 Angular tests, 44 Playwright tests and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Supervisor week view | Shows the supervised site's crew. An overnight shift counts on its start day (8:30 Monday, 8:00 Tuesday, 16:30 total); time at an unsupervised site is hidden and marks the week incomplete |
| Approval rules | Approved at the reviewed revision; refused when already approved, at a stale revision after new events, with an open session, with a pending site, or for one's own time; a supervisor gets 403 for an incomplete week and 404 for a worker they cannot see |
| Export | Administrators only (supervisor 403). Exact CSV line verified. Identical after new events and after archiving the site and project and ending the engagement. A name starting with `=` is exported with a leading apostrophe |
| Reopen | Needs a reason (422 without); removes the week from the export; the reason is in the audit trail |
| Mutation check | Removing the incomplete-scope rule makes tests fail |
| Browser (Chromium, mobile and desktop) | A worker hands in the week; an administrator approves it, downloads a CSV containing it, reopens it with a reason and the CSV no longer contains it; a supervisor sees their crew without the download. axe finds no violations |

GitHub Actions CI run 12 for the first T3 slice was cancelled when run 13 replaced it. Run 13 at `90a1849495af4cdfa0385c2bfc0cfd2267da6cc6`, which includes that slice, passed (https://github.com/wvsever/Flie/actions/runs/46309450135).
