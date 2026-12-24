# Sign-in and laptop layout (U1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: sign-in and laptop layout (U1), 30 November 2026** — Local only, synthetic data. The demo sign-in lists each role with what it does, worker first. On laptops the navigation shares the header row and Today, Plan, Sites, Workers and People use two columns; phones and tablets keep one column in the same order.

- **Screens checked** in Chromium at 1440 × 900, 820 × 1180 and 390 × 844 as the administrator and a worker: the administrator's Today fits in 900 pixels (it scrolled before), and the worker's Today is 981 pixels tall (1,056 before).
- **Unit test:** `sign-in.spec.ts` checks the worker first, each choice's accessible name ("Continue as …, Worker"), the role hint and the initials.
- **Bundle size:** 300.00 kB initial, at the 300 kB budget (299.59 kB before); the sign-in and connection styles load with their own pages.
- **Full check:** `npm run check` passed (exit 0) with 503 backend tests, 135 Angular tests, 2 workloads, 14 smoke checks, 18 backup rehearsal checks, 10 bootstrap checks and 106 Playwright tests, including the Axe checks on every screen.
- **Not proven:** layout on physical phones and laptops, and a screen-reader test by a person.
