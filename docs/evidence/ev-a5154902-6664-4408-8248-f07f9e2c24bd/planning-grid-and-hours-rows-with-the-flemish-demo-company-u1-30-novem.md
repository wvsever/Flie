# Planning grid and hours rows with the Flemish demo company (U1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: planning grid and hours rows with the Flemish demo company (U1), 30 November 2026** — Local only. `npm run demo:data -- --reset --language nl`: 12 people on 5 sites, 120 planned shifts, 65 approved weeks, 7 waiting, 12 work orders; 4 of 4 checks passed. Each page was opened as the administrator, a supervisor and a worker at 1440 × 900, 820 × 1180 and 390 × 844, with Axe (WCAG 2.2 AA) on every page.

| Page, laptop | Before | After |
|---|---:|---:|
| Planning | 5,197 px | 1,476 px |
| Hours to review (administrator) | 3,426 px | 1,515 px |
| Today (supervisor) | 1,998 px | 1,531 px |

- **Found and fixed:** the plan grid widened the tablet page by 70 pixels until its card was allowed to shrink. No page now scrolls sideways, and Axe found no violations.
- **Expected:** the administrator's Today asks for their working time and gets 409 `no-worker`, because that account is not linked to a worker record; the page says so, but the browser logs the response.
- **Unit tests:** the grid's rows, planned hours and the **+** shortcut (`plan.spec.ts`), and the shortened plan on Today (`my-schedule.spec.ts`).
- **Bundle size:** 299.88 kB initial; the new styles load with their pages.
- **Full check:** `npm run check` passed (exit 0) with 526 backend tests, 137 Angular tests, 2 workloads, 14 smoke checks, 18 backup rehearsal checks, 10 bootstrap checks and 106 Playwright tests. A first run failed the plan browser test twice: the grid showed two remove buttons with the same name (one shift per browser project on different days), and on a phone the planned day was not on screen. Remove buttons now name the date, and a phone shows the day of a new entry.
- **Not proven:** a crew much larger than 12 on the grid, and use on physical devices.
