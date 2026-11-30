# ADR 0015 — Rate limits

Status: accepted for ticket REL1, 30 November 2026. Register entry: [D-6d167fc0-ac93-458d-a59f-2bd8b13147d6](../decisions-details.md#d-6d167fc0-ac93-458d-a59f-2bd8b13147d6).

## Context

Flie had no rate limits. A runaway phone, a buggy script or someone probing the sign-in could send requests without end, filling D1 with sign-in flows and audit rows and using up the free daily allowances that a small company may depend on. The limits must never refuse normal use: a crew signing in at the start of a shift from one site network, or a phone sending a fortnight of offline taps when it reconnects. Sign-in uses the company's OpenID Connect provider, so there are no passwords to guess, and invitation tokens carry 256 bits, so guessing them is not the threat; volume is.

## Options

| | Cloudflare rate-limiting binding | Counter in D1 |
|---|---|---|
| Cost per request | No D1 rows; a call to a service in the same location | One row written and read per counted request, against the free daily allowance of 100,000 writes |
| Accuracy | Counted separately in each Cloudflare location, and eventually consistent | Exact across locations, as D1 has one primary |
| Window | 10 or 60 seconds, fixed in the configuration | Any |
| Latency | Small, local | A D1 round trip to the primary on every counted request |
| Other hosts | Cloudflare only | Any SQLite host |

The binding's limits per location are enough here: a client's requests normally land in one location, and the aim is to stop runaway volume, not to count exactly. A D1 counter would spend the same allowances the limits protect. Cloudflare's documentation does not say in one place whether the binding is free on every plan; the operator checks this before production, as the operator checklist says.

## Decision

- **Two limits, both a 60-second window.** Sign-in steps (`/auth/login`, `/auth/callback`, `/invitations/preview` and the development sign-in) are limited to 600 per client address, which allows a crew of 100 to sign in twice each from one network, each sign-in counting its start and its callback. Changes (any method other than GET or HEAD) by a signed-in member are limited to 300 per member, far above a phone's offline backlog. Reads are not limited. Changes without a session are refused by the handlers anyway and are not counted.
- **Behind a port.** `RateLimiter` in `backend/src/worker/rate-limit.ts` has two implementations: the Cloudflare binding (`AUTH_RATE_LIMIT` and `MUTATION_RATE_LIMIT` in `infrastructure/wrangler.example.jsonc`), and a fixed-window counter in the Worker instance's memory, used when the bindings are absent, as in local development, the browser tests and other hosts. The memory counter is a backstop: each instance counts on its own, and its memory is bounded.
- **Refusal.** A refused request gets `429` with `Retry-After: 60` and the reason `rate-limited`, before its handler runs, so it changes nothing. The client address is read from `CF-Connecting-IP` and only passed to the limiter; it is never logged or stored.
- **Phones keep their work.** The offline outbox and the photo queue treat `429` like a lost connection: the action or photo stays on the phone and is sent again later. It is never shown as refused. The outbox also reads `Retry-After` and sends its queue again by itself once the wait has passed (60 seconds when the header is missing, at most 5 minutes), and Today says that the phone was asked to slow down; added on 30 November 2026.

## Consequences

The capacity workload counts the burst and the outage backlog against these limits, with no refusals. The limits are not adjustable from the app; a company with an unusually large crew behind one address raises `LIMITS` and the template together, and a test keeps the two in step. Per-location counting means a client spread over many locations could exceed a limit by that factor. Not done: limits per route beyond these two, and alerts when limits are hit.
