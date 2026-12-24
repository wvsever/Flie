# T1 core, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: T1 core, 29 November 2026** — Commit `79781ce790fbb3be3a5440056bf3fde742b6e4ea`, local Miniflare D1 with the synthetic seed. `npm run check`: pass, with 245 backend tests (45 of them for T1), 48 Angular tests, 32 Playwright tests and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Replay of the same mutation ID and payload | 200 with the original event and `replayed: true`; one row stored |
| Same ID with a different payload, or from another worker | 409 `mutation-reused`; the response does not contain the other worker's identifier |
| Two devices starting at the same moment | One 201 and one 409; one row stored |
| Invalid transitions, earlier-than-last, more than 5 minutes ahead, more than 7 days late | 409 with `invalid-transition`, `out-of-order`, `in-the-future`, `too-old` |
| Deactivated member replaying a start; member without a worker; inactive worker; ended engagement | 401; 409 `no-worker`, `worker-inactive`, `not-engaged` |
| Starting at an archived site; linking a site to another worker's start | 422; 404 with no correction stored |
| Site pending, then linked | The start event's time and site are unchanged in D1; a `time_corrections` row and an audit event are added; a second link is refused (`already-linked`) |
| Overnight and DST (domain tests) | 8 h across midnight; 3 h for 01:00–05:00 local on 28 March 2027 and 5 h on 25 October 2026 in Brussels; local midnight correct on both DST days |
| Regression found while testing | Resume after a break was refused because the state was rebuilt from the last event alone; fixed, and a test was added |
| Mutation checks | Removing the own-event check on site links, or the payload comparison on replays, makes tests fail |
| Browser (Chromium, mobile and desktop) | Start, break, resume and stop; the state survives a reload; start with the site pending then link it, with the start time unchanged; an administrator without a worker sees no **Start work**. A retry after an offline failure resends the identical request (Angular test). axe finds no violations |
