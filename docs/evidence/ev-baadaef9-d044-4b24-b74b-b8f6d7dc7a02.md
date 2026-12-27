# Pumping jobs without a meter reading on the Overview (BC88)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-baadaef9-d044-4b24-b74b-b8f6d7dc7a02

**Pumping jobs without a meter reading on the Overview (BC88)**

**Owner** — Engineering

**Results, 26 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **API test:** `site-logs-api.test.ts` covers the company choice, administrators, the site's own supervisor, workers refused, the last reading, and jobs left out because they stopped, did not start, or lie on a Brussels or archived site.
- **Page tests:** `site-logs.spec.ts` covers a reading asked today and this week, five named jobs with the others counted, and nothing when every reading is there.
- **Browser test:** `tests/e2e/site-logs.spec.ts` shows the line, follows it to the site, adds a reading and sees the line go, with an accessibility check.
- **Not covered:** two meters on one job, where one reading takes the line away. No lawyer read the rule.
