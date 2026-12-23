# Daily travel per worker (BC35)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-df8ce0a5-deea-48d9-ae93-8461ae808c0c

**Daily travel per worker (BC35)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0111. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/travel-days-api.test.ts`: a mixed trip, one month at a time, a repeated request, a total already there, an audit without role or distance, refused values, a future day and refused roles. The privacy, erasure and retention tests cover the export and both deletions.
- **Screen and file:** `travel-days.spec.ts`: reading kilometres, exact sums, the note under 10 km, the CSV's lines, recording and removing.
- **Browser:** `tests/e2e/travel-days.spec.ts`: recorded, downloaded and removed, with Axe, on desktop and mobile; supervisors and workers refused.
- **Not covered:** a payroll provider's import of the file; a specialist's or a native speaker's review.
