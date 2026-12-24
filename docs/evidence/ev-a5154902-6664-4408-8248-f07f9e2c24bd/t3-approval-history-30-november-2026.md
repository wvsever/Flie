# T3 approval history, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: T3 approval history, 30 November 2026** — Commit `61f33431870215483ab537efc0f46c60bd601d48`. `npm run check`: pass, with 372 backend tests (2 of them for the history), 90 Angular tests, the cost workload, 68 Playwright tests and 14 of 14 smoke checks.

- **Approvals:** Robin's week was approved, reopened, changed, approved, reopened and approved again. The history lists three approvals of 16.5, 20.5 and 20.5 hours, each with its reopen reason and the names of who approved and reopened it.
- **Immutability:** the first approval's stored snapshot was byte-for-byte unchanged at the end.
- **Replays:** a repeated approval was refused with 409 and added no row.
- **Export:** the default export gave the latest figures (1230 minutes). Naming the first approval gave its figures (990 minutes), and an approval named for another week gave 404.
- **Scope:** the supervisor of Robin's site sees the history; a worker with no time at their site is 404, a worker gets 403 and anonymous callers 401.
- **Browser:** after reopening, the administrator sees the approval history with the reason and downloads the earlier approval's CSV. Axe found no violations.

**CI for T3** — Run 31 at `e013f9a5161284a3ec1c5d96ec5ff5be5916e28b` (https://github.com/wvsever/Flie/actions/runs/46332294465): **success**.
