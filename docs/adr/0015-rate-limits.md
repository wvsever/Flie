# ADR 0015 — Rate limits

Status: proposed and implemented locally for REL1, 30 November 2026. Register entry: [D-54e06a5b-b829-4367-873b-a8af26a11876](../decisions-details.md#d-54e06a5b-b829-4367-873b-a8af26a11876). Security entry: [SEC-6b64c020-6c3e-416f-98d3-3c6bf732687c](../security-details.md#sec-6b64c020-6c3e-416f-98d3-3c6bf732687c).

## Context

ADR 0004 left the sign-in endpoints without rate limits. A script can start sign-ins, try invitation tokens or replay callbacks as fast as it likes, and each sign-in start writes a D1 row. A signed-in member, or a stolen session, can send mutations without bound and use up the company's free D1 allowance for the day. The limits must never refuse a crew's phones replaying an outage backlog. They must work on the free plan, add little to each request and stay replaceable on another host (REL2).

## Options compared

| | Cloudflare rate-limiting binding | Counter in D1 |
|---|---|---|
| Cost on the free plan | No D1 rows. Cloudflare's binding page names no price or quota and does not say which plans have it. **Unverified until staging.** | At least one row written and one read per counted request. Counting every mutation would double the writes a crew makes against the 100,000-row daily allowance. Counting sign-ins stores the client address in the company's database. |
| Accuracy | Approximate. Counts are per Cloudflare location and eventually consistent, so a burst can pass slightly more than the limit before counts meet. | Exact and global: one primary database. |
| Per request | A call to a local counter that the page calls "designed to be fast"; edge latency not measured here. | One more D1 round trip on every counted request. |
| Windows | 10 or 60 seconds only. | Any. |
| Local tests | Emulated by Miniflare with exact fixed windows aligned to the clock. | Real D1. |
| Personal data | Flie stores nothing; the key passes to the platform that already sees the address. | Address or member id stored as a counter key. |

Sources: [Rate Limiting binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/), [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/), [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), read 30 November 2026.

## Decision

- **Binding, behind a port.** The Worker uses the Cloudflare binding through the `RateLimiter` port in `backend/src/application/rate-limits.ts`. A fixed-window counter in memory implements the same port, for tests and for a single-process host; another host can bring its own.
- **The rules, in one place.** `RATE_LIMITS` holds them; `wrangler.jsonc` and the deployment template repeat them as one binding per rule, and a test checks that they agree. All windows are 60 seconds.

  | Rule | Key | Limit per minute |
  |---|---|---:|
  | Start a sign-in (`POST /auth/login`, also how an invitation is accepted) | client address | 30 |
  | Finish a sign-in (`GET /auth/callback`) | client address | 30 |
  | Preview an invitation (`POST /invitations/preview`) | client address | 10 |
  | Development sign-in (loopback only) | client address | 300 |
  | Any `POST`, `PUT`, `PATCH` or `DELETE` by a signed-in member, other than the routes above | member | 120 |

- **Generous limits.** Cloudflare advises against keys based on IP addresses because many people share one, and a crew on one mobile network or site Wi-Fi does. Before sign-in there is no other key, so the per-client limits are set for a whole crew signing in together. Reads are not limited. 120 mutations a minute is far above a phone's backlog: the 100-worker capacity run sends at most seven per member, with replays, and has no refusals with the real limits.
- **Checked first, changing nothing.** Client rules are checked right after the cross-site check and before the session is read. The member rule is checked after authentication and before the handler. A refused request touches no table.
- **The answer.** `429 Too Many Requests` with `Retry-After: 60`, a problem body with `reason: "rate-limited"` and `Cache-Control: no-store`. The app shows the message in the person's language, as it does for other errors ([frontend first](../decisions-details.md#d-4af09161-0295-485a-bbdc-c8442983d726)). A throttled phone keeps its queued taps, waits for `Retry-After` and sends them again by itself; a 429 never turns a tap into a rejected one.
- **Logs.** A refusal logs the request id and the rule name only. The address and member id are not logged.
- **Fail open.** A missing binding or a failing call lets the request through and logs the rule and the fault once per isolate. Rate limiting protects capacity; authorisation never depends on it, and a limiter fault must not stop a crew from recording time.

## Consequences

An installation needs the five bindings in its Wrangler configuration; the template has them for staging and production with different namespace ids, because environments do not inherit bindings. Counts per location mean an attacker spread over many locations or addresses gets more through, and the D1 allowance stays the last limit. A refused sign-in callback shows the problem body rather than the sign-in page; the person starts again after a minute. Whether the binding is on the free plan, and its edge latency, are checked in staging before a pilot.
