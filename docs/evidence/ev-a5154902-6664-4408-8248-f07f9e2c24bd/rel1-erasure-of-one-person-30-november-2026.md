# REL1 erasure of one person, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: REL1 erasure of one person, 30 November 2026** — `npm run check`: pass, with 414 backend tests (20 new: 5 domain rules, 15 API tests), 90 Angular tests, both workloads, 14 of 14 smoke checks, 17 of 17 rehearsal checks and 84 Playwright tests (2 new).

- **Completeness:** the test person was a synthetic former worker with a login and a record in every table that can hold personal data. After erasure, a search of every column of every table found neither the full name nor the first name.
  - The worker and member became `Former worker 1` and `Former member 1`, and the sign-in subject was removed.
  - Their session, accepted invitation, absence and photo were deleted, the photo's R2 object included.
  - The approved week, its approval, the time events and the accepted work order stayed. The CSV export showed the label.
- **Others intact:** every other user, worker, time event, timesheet and shift was byte-for-byte the same before and after.
- **Refusals:** each obligation alone refused with exactly that reason and changed nothing, the photo object included:
  - an active member;
  - a live session;
  - an engagement or assignment without an end;
  - a future shift;
  - an unaccepted work order;
  - a submitted week, and a week with time but no approved timesheet.

  A seeded active worker got all their reasons at once.
- **Confirmation and repeats:**
  - A missing, empty, wrong or non-text name got 422, and the typed name matched ignoring spaces and case.
  - A repeated erasure got 409 `already-erased`; the next person erased became `Former worker 2`.
  - Renaming the erased worker and reactivating the erased member got 409.
- **Access and audit:**
  - Supervisors and workers get 403, anonymous callers 401, an unknown worker 404 and a malformed ID 422.
  - The audit event names the administrator, the IDs and the labels, and not the old name.
- **Browser:** for a worker whose engagement had not ended, **Erase** listed "Their engagement has not ended.", Axe found no violations and the worker was unchanged.
- **CI run 39 and the sticky bars:**
  - CI run 39 at `e823581` (https://github.com/wvsever/Flie/actions/runs/46352444230) **failed** one mobile check: Axe's `target-size` rule in the new erase test.
  - Locally, forcing the DejaVu Serif font reproduced it. The test had scrolled down to the panel, so another row's **Deactivate** button sat half under the sticky top bar, and Axe counts a partly covered button as too small. Where that happens depends only on the scroll position and the fonts installed, not on the layout.
  - The Axe helper now takes the top bar and the tab bar out of the sticky and fixed positions while it scans, and puts them back afterwards. It also names the elements behind any violation.
  - With the serif font forced, the same scan passed on mobile and desktop.
- **Not proven:** erasure through the browser end to end, because the shared browser-test database has no fully settled former worker (the API tests cover it). Erasing a member without a worker record has no button yet. Free text others wrote is not rewritten.

**CI for the Axe fix** — Run 40 at `8b55b9b` (https://github.com/wvsever/Flie/actions/runs/46354695373): **success**.
