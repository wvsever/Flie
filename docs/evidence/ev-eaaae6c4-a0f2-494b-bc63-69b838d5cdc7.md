# Keeping the work rules up to date (BC108)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-eaaae6c4-a0f2-494b-bc63-69b838d5cdc7

**Keeping the work rules up to date (BC108)**

**Owner** — Engineering

**Results, 30 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **Rules:** `work-rules-text.spec.ts`: fifteen days, eight days, a remark, an exempt change and sites without a copy.
- **API:** `office-registers-api.test.ts`: order of days, one line per content and site, and the count.
- **Found in the browser:** the page asked for the calendar without a period and stayed empty; corrected, and the test now checks the exact request.
- **Browser:** `prevention-registers.spec.ts`, on phone and desktop sizes, with an accessibility check.
- **Not covered:** a lawyer's or prevention adviser's review, and a native speaker's review of the texts.
