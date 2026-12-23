# F1 work orders, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: F1 work orders, 29 November 2026** — Commit `9b14b49e288b9dc70f0ba089fce5352598142c76`. `npm run check`: pass, with 342 backend tests (50 of them for work orders), 75 Angular tests (7 of them for work orders), the cost workload, 58 Playwright tests (4 of them for work orders) and 14 of 14 smoke checks.

- **Transitions:** every state and action pair has a test, and accepted is final.
- **Access:**
  - A second worker on another site gets 404 for Robin's order and for starting it.
  - The supervisor of Harbour Lane gets 404 for a yard order and the yard's list, and cannot accept yard work.
  - A worker gets 403 for a site list.
  - Only the assigned worker may start, and only administrators may create or assign.
  - A supervisor assigned to their own order cannot accept it (`self-acceptance`); an administrator can.
  - A worker whose record was deactivated is refused (`worker-inactive`).
  - Only workers assigned to the site on the planned date can be assigned.
- **Conflicts and replays:**
  - A change from an older version is refused with `stale-version` and leaves the newer state.
  - A repeated mutation ID returns `replayed: true` without a second change.
  - The same ID for another action, or a create ID with other fields, is `mutation-reused`.
  - Each change writes one history row and one audit event.
- **Browser:** an administrator creates and assigns, Robin starts and completes with a note on Today, and the supervisor sees the note and accepts. Axe found no violations. Two administrator screens show the stale case: the second gets "changed this work order" and the latest assignee.
- **Bundle:** the initial bundle is 303.72 kB raw, 81.60 kB estimated transfer, under the 305 kB warning budget. Splitting the messages is the next task.

**CI for F1** — Run 22 on `main` at `4bed7ba305ddc1aa8c9324a985a6a45290afb99c` (https://github.com/wvsever/Flie/actions/runs/46317380263): **success**.

**CI for the message split** — Run 23 on `main` at `c96069fcf161de64e30cb49c07febf7b002e8f66` (https://github.com/wvsever/Flie/actions/runs/46318573896) **failed** in two offline browser tests that pass locally (30 of 30 with `CI=1`):

- The lost-answer test intercepted every time-event request. A retry made while its route was still active could hang in the handler and keep **Send now** disabled. It now intercepts only the first request.
- The airplane-mode test waited 5 seconds for **Start work** after the first reload under the service worker. That render can now wait for the page messages while the worker is still caching, so it waits up to 15 seconds.

The application behaviour checked by both tests is unchanged.

Run 24 at `bda3aa332fe1d640b012a3f3a234c28d21eba6fb` (https://github.com/wvsever/Flie/actions/runs/46319590158) **failed** the same way. **Send now** stayed disabled because the intercepted request itself never finished: aborting it after `route.fetch()` left the browser's request hanging on the runner. The desktop airplane-mode failure followed from it, because the shared database still had Sam working. The test now answers the intercepted request with a bare 504, as the service worker does without a network. The server still records the action, the phone gets no usable answer, and the resend is still recorded only once (24 of 24 local runs with `CI=1`).

Run 25 at `cc62c3bef3c881a794c973760aec8f25331a8e8d` (https://github.com/wvsever/Flie/actions/runs/46320312987): **success**.
