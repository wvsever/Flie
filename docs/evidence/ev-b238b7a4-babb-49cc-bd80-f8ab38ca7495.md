# Sick-pay refund dates, part-time schedules and team-work lists (BC50, BC55, BC51)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-b238b7a4-babb-49cc-bd80-f8ab38ca7495

**Sick-pay refund dates, part-time schedules and team-work lists (BC50, BC55, BC51)**

**Owner** — Engineering

**Results, 24 December 2026** — Local only, synthetic data, migrations 0174 to 0176. Hosted CI for the pull request is the authoritative result.

- **Refund dates:** `sick-pay-refund-rules.spec.ts` and `sick-pay-refund.spec.ts`: both readings, Easter Monday, a specialist's month, one day without a certificate and the size class; `tests/e2e/sick-pay-refund.spec.ts`: no request carries what was typed, and it is gone after leaving the page.
- **Part-time:** `backend/test/domain/part-time.test.ts`, `backend/test/worker/part-time-api.test.ts` and the page's specs: the last notice day, late and changed shifts, live and later entries, the choice switched off, and refused roles.
- **Team work:** `backend/test/domain/team-work.test.ts`, `backend/test/worker/team-work-api.test.ts` and the page's specs: unconfirmed hours count for nothing, exactly one third passes, a learner as only partner, a reopened week, and more minutes than worked refused.
- **Personal data:** the privacy, erasure and retention tests cover both new records.
- **Browser:** `tests/e2e/part-time-team-work.spec.ts` on desktop and mobile with Axe. The switched-on answers are stubs there; the backend tests cover the real ones.
- **Not covered:** a specialist's review, a native speaker's review of the Dutch and French texts, and a payroll office's use of the draft list.
