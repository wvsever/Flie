# F2 retention and storage budget, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: F2 retention and storage budget, 30 November 2026** — Commit `39d5c308f59bde8c2de959eb96d1be91e736a6db`. `npm run check`: pass, with 370 backend tests (3 of them for retention and the budget), 90 Angular tests, the cost workload, 68 Playwright tests (2 of them for photo settings) and 14 of 14 smoke checks.

- **Policy:**
  - The defaults are 730 days and 8 GiB until saved, and usage counts all photos.
  - Saving needs the version read (an old version gets 409), and values outside 30–3650 days or below 100 MB get 422.
  - Supervisors and workers get 403.
- **Budget:** with a 100 MB budget filled to two photos short, two uploads succeed and the third is refused with `storage-budget`.
- **Retention:** the scheduled handler deleted a 31-day-old photo of an accepted order with a 30-day period, object and record, with one audit event. It kept a 29-day-old one and a 400-day-old photo of a completed but not yet accepted order. A second run deleted nothing more.
- **Cost:** the nightly run read 3 rows when nothing had expired.
- **Bundle:** moving the 41 page-only error messages out of the core catalogue keeps the initial bundle at 297.27 kB.
- **Lost-answer test:**
  - A logged run showed that, with Playwright's `route.fetch()`, the page's request sometimes completed normally without being intercepted.
  - The test now blocks the phone's own sends, posts the phone's exact stored request itself, and checks that the resend is a replay that records nothing new.
  - It passed 30 of 30 runs (5 repetitions of the offline file on both projects).

**CI for F2 retention** — Run 30 at `394b83bb25c9c0edb6ac17d3b8c8517b25d8b854` (https://github.com/wvsever/Flie/actions/runs/46330599731): **success**, the first run with the rewritten lost-answer test.
