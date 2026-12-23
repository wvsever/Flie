# Customer access, read-only link and customer privacy (BC18), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: customer access, read-only link and customer privacy (BC18), 3 December 2026** — Local only, synthetic data. The [second slice](../../adr/0029-customer-access.md#second-slice-the-read-only-link-3-december-2026) (migration 0039) and the [amendment on ending access, export and erasure](../../adr/0029-customer-access.md#amendment-ending-access-export-and-erasure-accepted-3-december-2026) (migration 0040, accepted by the owner on 3 December 2026). `npm run check` on both merged: pass in 366.9 s, with 905 backend tests in the Workers pool and 21 on the Node.js host, 365 frontend tests, 150 browser tests, 11 demo browser tests, and the first download at 299.80 kB of the 300 kB budget.

| Check | Actual result |
|---|---|
| Making, listing and revoking a link as a supervisor or employee | Pass: 403 |
| Opening a link with an unknown, revoked or expired token, or for an archived project | Pass: 404 `link-unusable`, not counted |
| A link's answer | Pass: the project's confirmed, done and cancelled visits only; no flags, address or worker data; never another project's visits |
| The token in the audit trail or a repeated answer | Pass: never; shown once |
| Browser: a link opened in a fresh context, then revoked; axe on the three pages | Pass |
| Nightly deactivation of a customer with no access left, twice; a grant made meanwhile | Pass: deactivated once, sessions and invitations revoked; the grant wins |
| Export and erasure of a customer by a supervisor, employee, anonymous visitor or a customer | Pass: refused |
| After erasure, the name, email, note and identity subject in any column of any table; another customer's rows | Pass: none; unchanged |
| Retention of old customers, access rows, visits and links over archived sites and projects, run twice | Pass: deleted in order; the foreign-key check is empty |
