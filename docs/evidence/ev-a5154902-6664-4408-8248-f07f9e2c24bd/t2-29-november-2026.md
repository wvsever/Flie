# T2, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: T2, 29 November 2026** — Commit `97b02d9df15100c0150fa865dbcf6bd29cb095ad`. `npm run check`: pass, with 245 backend tests, 52 Angular tests (12 of them for T2), 40 Playwright tests (8 of them for T2) and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Airplane mode (Chromium, mobile and desktop, real IndexedDB and service worker) | Opens offline for the remembered member with today's site; **Start work** shows "Working" and one waiting action at once; closing and reopening the app offline keeps it; reconnecting sends it and the server has exactly one new event |
| Response lost after the server committed | The action stays waiting while the server already has the event; **Send now** replays it and the server still has exactly one event |
| Signing out with a waiting action, then another member | A warning appears; the other member sees no waiting action; back as the first member, it is sent |
| Outbox unit tests | Stored before sending; stops on network failure and resends the identical body; a refused action becomes rejected while later ones continue; an expired session keeps actions; actions survive a restart and other accounts' actions stay hidden |
| Regressions found while testing | Same-millisecond actions re-ordered after a failure; a success hiding an earlier rejection; a brief fallback to the stale state after confirmation. All fixed, with tests |

**CI on GitHub for T1 and T2** — Push runs on `main`, all **success**: run 9 at `2d29ba35bced3fde00684e81b3fe6ad9afe1adff` (T1 core, https://github.com/wvsever/Flie/actions/runs/46306822347), run 10 at `ae5df36f7552730dd95d025cf25f3d6397045c2c` (T2, https://github.com/wvsever/Flie/actions/runs/46308062799) and run 11 at `6ece90b46cd1a45a967d521fadc3423669f9aaa2` (open questions, https://github.com/wvsever/Flie/actions/runs/46308339042).
