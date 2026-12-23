# Rate limits (REL1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: rate limits (REL1), 30 November 2026** — [ADR 0015](../../adr/0015-rate-limits.md). Local workerd, synthetic data; no Cloudflare account, so the binding itself was not exercised.

- **Backend tests** (`rate-limit.test.ts`, 8 tests):
  - **Memory counter:** 3 of a limit of 3 allowed and the 4th refused. It was still refused 1 ms before the window ended and allowed when the new one began. Keys and kinds counted separately. 1,000 keys with room for 100 left at most 100 in memory.
  - **Which requests count:** sign-in start, callback, invitation preview and the development sign-in by address, with `unknown` when the address is missing. Changes count by member; reads and changes without a session do not.
  - **Template:** the limits in `infrastructure/wrangler.example.jsonc` match the code in both environments.
  - **Sign-in:** the 4th sign-in from one address in a window got 429 with `Retry-After: 60` and reason `rate-limited`, and no session cookie. Another address still signed in.
  - **Changes:** a start and two replays used up a member's limit of 3. The stop that followed got 429 and was not recorded. A read and another member's change were not refused. After the window, the same stop was recorded.
- **Capacity workload:** the burst (100 workers starting in one minute) and the outage backlog (500 changes with replays) ran against the production limits in one memory counter, with no refusals. Rows read and written were unchanged.
- **Deployment template:** rendered for staging with synthetic values. `wrangler deploy --dry-run` listed `AUTH_RATE_LIMIT (600 requests/60s)` and `MUTATION_RATE_LIMIT (300 requests/60s)`.
- **Phones:** an outbox test and a photo-queue test show a 429 leaving the action or photo waiting on the phone, not refused. The message exists in English, Dutch and French.
- **Resend after the wait** (added later on 30 November 2026): an outbox test answers `429` with `Retry-After: 30`. Both queued taps stay pending, nothing is sent for 29 s, and both are sent at 30 s without a tap or reconnect. An API test reads the wait from the header. Today's notice that the phone was asked to slow down exists in English, Dutch and French. Frontend tests: 112 passed.
- **Full check:** `npm run check` passed with 458 backend tests, 110 Angular tests, 14 smoke checks, 17 backup rehearsal checks, 10 bootstrap checks and 100 Playwright tests. The initial bundle is 298.35 kB.
- **Not proven:** Cloudflare's binding in a real account, including its terms on each plan, counting per location, and behaviour under real traffic.
