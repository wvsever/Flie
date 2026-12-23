# Materials booked on work orders (E1, first slice), 2 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: materials booked on work orders (E1, first slice), 2 December 2026** — [ADR 0026](../../adr/0026-materials-ledger.md), accepted, migration `0033`. Local only, synthetic data.

`npm run check` passed with exit 0 in 15 minutes 38 seconds, on the third run. The first failed in `npm run smoke`, also on unchanged main: the local dev server closed an idle kept-alive connection during the 13-second migration step and the script reused it, so `scripts/smoke-local.ts` then retried a GET once on a closed connection. The retry was replaced on 2 December 2026 by a fix for the cause; see [local smoke reliability](../ev-41b8f7cb-dff3-413e-a2d6-f4b6822d9aa8.md). The second failed one browser check: the **All bookings** summary was under 24 px at 320 CSS pixels with the French labels, and now has a 24 px minimum height.

- backend: 773 tests in workerd, and 21 on Node.js;
- Angular: 274 tests;
- workload: 2;
- first download: 299.98 kB raw, 80.89 kB with Brotli;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 46 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 10;
- Playwright: 130.

After merging main's phone layout changes, `npm run check` passed again with exit 0 in 15 minutes 48 seconds: the same backend, Angular, workload, smoke and rehearsal counts, a first download of 299.73 kB raw and 80.91 kB with Brotli, 10 demo browser tests and 132 Playwright tests.

At the owner's request the two material limits became installation settings, `MATERIAL_ROWS_PER_ORDER` (default 40) and `MATERIAL_ROWS_PER_NIGHT` (default 12), and the capacity workload now also checks that a full working day plus the heaviest night stays under a tenth of the free daily rows read, rows written and requests. `npm run check` then passed every stage (775 backend tests in workerd, 21 on Node.js, 274 Angular, workload 2, first download 299.73 kB, smoke 14/14, backup 18/18, bootstrap 10/10, Node host 15/15, demo browser tests 10) except one Playwright test of 132: the desktop vehicles test got a 409 while the phone run shared its data, the known flaky case. Run alone it passed on both, and `npm run e2e` again passed 132 of 132. A configured limit of 3 refused the fourth booking, `0` fell back to 40, and a configured 5 then 7 rows a night deleted exactly that many.

| Check | Actual result |
|---|---|
| Ledger | The assigned worker booked 2.5 bags on an order in progress (201); the same request again was 200 with the same row, and another body under that id was 409 `mutation-reused`. Booking did not change the order's version, so the completion that followed was version + 1. A draft and an accepted order were 409 `not-bookable`; a completed order took the supervisor's booking. |
| Reversals | A reversal carried the item and unit with −2,500 thousandths; reversing it again was 409 `already-reversed`, reversing the reversal 409 `not-reversible`, and the worker undoing the supervisor's row 403. The supervisor undid it; the rows summed to zero. An unknown row was 422. |
| Access | A worker on another site got 404 on listing, booking and reversing; a supervisor got 404 for an order at a site they do not supervise; no session got 401. |
| Validation | A blank or 81-character item, quantity 0, 1.5 or above 1,000,000,000 thousandths, an unknown unit and a malformed id were 422. Inner spaces in an item were collapsed. The 41st row was 409 `too-many-materials`. |
| Retention | An old accepted order with 26 rows lost 12 a night, reversals first, then the last 2, and was deleted on the following night with every row's audit event; an old order not accepted kept all 26. With the worst case seeded (5 orders of 40 rows with audit events), the nightly run peaked at 4,940 rows read of the 5,000 guard (4,839 without material), in 95 nights. |
| Privacy | A person's export has a `materials` section; erasure is refused while they have material on an order not yet accepted. |
| Screens | Angular tests cover totals net of reversals, the worker's booking waiting offline in the outbox, a refusal with **Discard**, input checks before sending, a reviewer booking and undoing online, and Dutch and French. The browser test books 2,5 bags, books 1 more offline, sees it sent on reconnect (3.5 bags), and has the supervisor undo one; axe passes on both. |
| Demo | The snapshot has 7 material rows on 4 orders, one of them a duplicate booking undone by the worker; the self-check passes. |
