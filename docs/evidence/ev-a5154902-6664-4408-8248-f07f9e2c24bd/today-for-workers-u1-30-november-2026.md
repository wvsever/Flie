# Today for workers (U1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: Today for workers (U1), 30 November 2026** — Local only, the Flemish demo company, three workers on a 390 × 664 phone screen. **Start work** or **Stop work** now ends 365 to 401 pixels from the top (about 600 before), and the page is 1,364 to 1,654 pixels tall (1,509 to 1,759 before). Axe found no violations. The first full check failed one browser test that had been changed for the new layout: in the shared test database another test gives Robin a second site, so Today rightly keeps the site card; the test now looks at the whole page. Writing it also showed that a worker who starts without a site would lose sight of the planned site, so the working-time card now says **Planned today** in that case. `npm run check` then passed (exit 0) with 584 backend tests, 163 Angular tests, 2 workloads, the first-download check at 296.27 kB, 14 smoke checks, 18 backup rehearsal checks, 10 bootstrap checks, the demo rehearsal and 118 Playwright tests. Not proven: use by workers on site.

**CI for site search** — Run 46 at `1f8781f` (https://github.com/wvsever/Flie/actions/runs/46374962077): **success**.
