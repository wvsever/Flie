# Subcontractors for a public site's supervisor, and the recognition reminder (BC31)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-5e2ec53e-d679-41a4-aacd-fffaa6c37aef

**Subcontractors for a public site's supervisor, and the recognition reminder (BC31)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Access and content:** `backend/test/worker/recognitions-api.test.ts` (names, levels and recorded or not, nothing else) and `public-contracts-api.test.ts` (another site is not found, a worker is refused).
- **Screens:** `site-public-contract.spec.ts` (levels against the category's limit) and `recognition-reminder.spec.ts`; `tests/e2e/recognitions.spec.ts` for the reminder, on desktop and mobile with Axe.
- Not covered: a specialist's review and a native speaker's review of the Dutch and French texts.
