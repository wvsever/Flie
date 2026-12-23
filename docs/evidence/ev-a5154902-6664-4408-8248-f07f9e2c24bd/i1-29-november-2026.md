# I1, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: I1, 29 November 2026** — Commit `9e997b797c15d4aad34603b7b77e41eb2f0c3a09`, local Miniflare D1, synthetic users, no real provider. `npm run check`: pass. This is partial evidence: worker and site records do not exist yet, and nobody independent has reviewed it ([K-c10c76e9-c253-47b7-9d2f-68aba232a887](../../risks-details.md#k-c10c76e9-c253-47b7-9d2f-68aba232a887)).

| Check | Actual result |
|---|---|
| Role matrix (anonymous, worker, supervisor, administrator × 7 administrative operations) | Pass: 401, 403, 403, 200/201 as expected, all as JSON problems |
| Deactivated member's existing session, and a write replayed by a deactivated administrator | Refused on the next request; the company record was unchanged |
| Session issued before demotion | Administrative read refused (403) |
| Forged, malformed and expired cookies; sign-out | Refused; sign-out ends the server session |
| CSRF: `Sec-Fetch-Site` cross-site, same-site or none, and a foreign `Origin` | 403 |
| Development sign-in without the flag, or on a non-loopback host | 404 |
| OIDC against a synthetic provider: wrong audience, wrong issuer, wrong nonce, reused state, expired attempt, unknown identity, deactivated identity, invitation reused | Each refused; no member created |
| Tokens at rest | Database holds only SHA-256 hashes of session and invitation tokens |
| Mutation checks | Removing the nonce check, granting supervisors the member list, leaving sessions alive after deactivation, or disabling the CSRF guard each makes tests fail |
| Browser (Chromium, mobile and desktop) | A worker cannot open People (403 from the API); deactivation signs the member out elsewhere; axe WCAG 2.2 AA finds no violations on sign-in, Today, People or Settings |
