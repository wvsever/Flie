# DASH1 dashboard, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: DASH1 dashboard, 29 November 2026** — Commit `8fb399af48d33a12ac92aa1a16cb9cd339278afe`. `npm run check`: pass, with 347 backend tests (5 of them for the dashboard), 81 Angular tests (4 of them for the overview and the week link), the cost workload, 60 Playwright tests (2 of them for the overview) and 14 of 14 smoke checks.

- **Fixture:** Robin is on a break at Harbour Lane, Kim works with the site pending, and Lee works at the yard. Robin's week is handed in, and there is one completed order per site. The administrator saw exactly those three workers, Kim's pending start, Robin's week and both orders.
- **Scope:** the Harbour Lane supervisor saw Kim and Robin and the Harbour order. Lee's ID and the yard order did not appear anywhere in the response. Workers get 403 and anonymous callers 401.
- **Edge cases:**
  - Linking Kim's pending site removes it from the list and shows the site.
  - A pending start just after a start older than seven days is still listed.
  - The suite ran at 00:02 on a Monday in Brussels, which showed that a calendar-week window dropped a start made just before midnight. The window is now a rolling seven days.
- **Browser:** a supervisor sees the overview with its as-of time, passes Axe, and opens a completed order's site from it. A worker has no overview.
- **Cost:** in the cost workload, `GET /dashboard` read 1,191 rows on average (at most 1,210) for 25 workers, about 48 rows per worker in scope. Daily reads stayed under 1.6 % of the free allowance. A company of about 100 workers would approach the 5,000-row guard, so larger crews need a cheaper query before then.
- **Time-of-day test:** the full-day time test assumed a four-hour shift fits in today, and failed shortly after local midnight. It now plays the same day in seconds when the day is younger than about four hours.

**CI for DASH1** — Run 26 at `8ec9cd176bc15cf0a269e2826210ae45c990a54a` (https://github.com/wvsever/Flie/actions/runs/46321974755): **success**.
