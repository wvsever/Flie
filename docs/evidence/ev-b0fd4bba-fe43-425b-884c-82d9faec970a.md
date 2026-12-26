# Check of the road signs, by workers (BC87)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-b0fd4bba-fe43-425b-884c-82d9faec970a

**Check of the road signs, by workers (BC87)**

**Owner** — Engineering

**Results, 26 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **Server:** `site-logs-api.test.ts`: a worker adds a round only on their own site, for a day of at most 7 days ago, once the company chose it; a repeat arrives once, also after they left the site; reading, changing, removing, photos, calls and contacts stay refused.
- **Pages:** `my-sign-rounds.spec.ts`: one tap, a remark when something is wrong, a round kept without a signal, a refusal, and nothing offered from another day.
- **Browser:** `tests/e2e/site-logs.spec.ts` on phone and desktop sizes: a round recorded offline arrives once and the supervisor reads who made it, with accessibility checks.
- **Not covered:** a native speaker's review of the Dutch and French texts.
