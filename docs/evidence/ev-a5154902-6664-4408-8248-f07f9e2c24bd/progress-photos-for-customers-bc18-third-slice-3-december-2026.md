# Progress photos for customers (BC18, third slice), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: progress photos for customers (BC18, third slice), 3 December 2026** — Local only, synthetic data. [Third slice](../../adr/0029-customer-access.md#third-slice-progress-photos), migration 0042. `backend/test/worker/shared-photos-api.test.ts` and `tests/e2e/customers.spec.ts`. `npm run check` after merging `main`: pass in 410.1 s, with 923 backend tests in the Workers pool and 21 on the Node.js host, 378 frontend tests, 154 browser tests, 11 demo browser tests, and the first download at 299.86 kB of the 300 kB budget.

| Check | Actual result |
|---|---|
| Sharing or unsharing as a supervisor or employee | Pass: 403 |
| Sharing a photo of another order or project, a reserved photo, on a site without a project or an archived project | Pass: 404, 404, 409, 409 |
| A customer's photo list | Pass: only their project's shared photos, newest first, three fields; no uploader, title or description; 404 for others |
| Link photos: token only in the body, GET refused, revoked, expired and unshared | Pass: 405 for GET; 404 `link-unusable`; not counted as openings |
| Moving a site to another project | Pass: its shares are hidden from both projects' customers |
| Share rows with photo retention, work-order retention and uploader erasure; an archived project | Pass: deleted in the same batch; the project goes once no share names it |
| Browser: an administrator shares a photo; the customer and the link show it; the token is never in a request URL; axe; unsharing removes it | Pass |
