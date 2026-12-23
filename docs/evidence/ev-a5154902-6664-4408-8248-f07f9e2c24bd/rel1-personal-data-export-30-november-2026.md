# REL1 personal data export, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: REL1 personal data export, 30 November 2026** — Commit `5f188a737c7698a7f457ff4ff076adb109a709b1`. `npm run check`: pass, with 375 backend tests (3 of them for the export), 90 Angular tests, the cost workload, 14 of 14 smoke checks, 17 of 17 rehearsal checks and 70 Playwright tests (2 of them for the export).

- **Completeness:** with Robin given a record in every table that can hold personal data, all 15 sections were non-empty.
- **Exclusion:**
  - Kim's worker ID and Kim's shift note did not appear in Robin's export.
  - The export contained no session token hashes and no identity-provider subject.
  - Photos were listed with a download path that keeps the usual access checks.
- **Lookup:** looking Robin up by member ID gave the same subject. Kim, a worker without a login, had an empty member section.
- **Audit and access:** each export wrote one `privacy.export` audit event. Supervisors and workers get 403, anonymous callers 401, an unknown worker 404, and a request without an ID 422.
- **Browser:** the administrator's link on Workers downloads the JSON, and Axe found no violations.

**CI for the privacy export** — Run 33 at `ec0ed49587d2ec037040aeeb75fb3bc15d9455e7` (https://github.com/wvsever/Flie/actions/runs/46335609930): **success**.
