# Installer notices and written requests in the weekly office e-mail (BC56, BC91)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-446c14eb-fab2-4c6a-ae98-18bee2ebe1e0

**Installer notices and written requests in the weekly office e-mail (BC56, BC91)**

**Owner** — Engineering

**Results, 27 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **API test, notices:** `office-dates-api.test.ts` compares the count with the browser's rule (`installer-notices-rules.ts`) for every kind of device, six days of installation, told, not told and changed since, five places and four days.
- **API test, requests:** the same file covers open, answered and already given requests, a missing key, another key and the choice switched off, and that a certificate of a sick worker is not counted.
- **Workload test:** the nightly run stays under its number of database calls.
- **Not covered:** native-language review of the Dutch and French texts.
