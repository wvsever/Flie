# F1 planning, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: F1 planning, 30 November 2026** — Commit `f374516308183c7555dab8d60a38b8283f0bb715`. `npm run check`: pass, with 367 backend tests (14 of them for planning), 89 Angular tests (4 of them for the schedule card and the plan page), the cost workload, 66 Playwright tests (4 of them for planning) and 14 of 14 smoke checks.

- **Rules:**
  - Back-to-back shifts are accepted and an overlapping one is refused.
  - An absence over a planned shift is refused, and so is a shift over an absence.
  - A shift at a site the worker is not assigned to gets 422; one before the worker's engagement is `no-engagement`; an end before the start gets 422.
  - Supervisors and workers get 403 for planning, and removing an unknown shift is 404.
  - A repeated shift request replays, and the same ID with other times is `mutation-reused`.
- **Publishing:**
  - Robin sees nothing before the first publish, then only his own shift (never Kim's).
  - A draft move stays invisible until the next publish, which the plan reports as unpublished.
  - Revision 2 lists the removed and the added shift.
  - A repeated publish replays, and a publish based on an older revision is `stale-revision`.
  - Each change and publish writes an audit event.
- **Browser:** an administrator plans and publishes from the **Plan** tab. Robin sees the shift on Today. While Robin's phone is offline, the shift is moved and republished; after reconnecting, Robin's card says the plan changed and lists "Cancelled" and "New". Axe found no violations, and Settings opens from the account menu. Signing out still reaches the sign-in page when the server cannot end the session: the server answers 503 `session-not-ended` and clears the cookie (API test with a trigger that refuses the write), the page says the server could not confirm it, and without a connection the member stays signed in and is told that signing out needs one (browser tests). The demo company now includes vehicles and mileage, time-off requests and payroll mappings, all made through the API: three vehicles (two assigned), 10 trips over the last week with one reasoned correction, five requests (two waiting, two approved, one refused) and two mapping versions. `node scripts/demo-data.ts --rehearse` passed in Dutch and French; the regenerated snapshot has 3,399 rows in 37 tables, and one nightly reset of it writes 20,075 rows, indexes included (`demo-snapshot.test.ts`). In a browser, the administrator saw the vehicles, the trips, the waiting requests on Plan and a payroll week that reconciled to the minute, and Dries Aerts saw his van on Today. The time card shows **Loading…** and no buttons until the day is known from the device, a waiting action or the server, so a member without a worker record no longer sees **Start work** for a moment (unit test, which fails on the old card). This was found on the live demo, where D1 refused writes after the account passed the free daily row-write limit and sign-out answered 500. An administrator's tab bar holds Today, Plan, Hours and Sites, and a **More** menu lists Workers, People, Payroll export, Vehicles, Official attendance and Settings; the browser test opens each, checks that the menu closes after navigating and on Escape, and Axe finds no violations with the menu open.
- **Layout fixes from screenshots:** the add form's feedback is shown under the form instead of at the top of a long page, and Plan has its own clipboard icon, distinct from Hours.

**CI for F1 planning** — Run 28 at `75f0d49559b7dfd9bee8f26444a6143e6b0ed169` (https://github.com/wvsever/Flie/actions/runs/46326406291) **failed** in the lost-answer test, which runs 25 to 27 had passed. **Send now** stayed disabled, so the intercepted request never settled. That showed a real gap: time actions had no send timeout, so a request that hangs on a site network would block the outbox indefinitely. Outbox sends now give up after 10 seconds and count as offline. The action stays on the device, and resending it is a replay. A unit test covers a request that never answers, and the browser test allows for the timeout. The desktop airplane-mode failure followed from the first, through the shared database.

Run 29 at `11fff317951b482bf4a5b988e287649664ed519e` (https://github.com/wvsever/Flie/actions/runs/46327620876): **success**.
