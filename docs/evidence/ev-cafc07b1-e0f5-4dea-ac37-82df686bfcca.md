# Weekend-work letters and notes from the plan (BC22)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-cafc07b1-e0f5-4dea-ac37-82df686bfcca

**Weekend-work letters and notes from the plan (BC22)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0141. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/weekend-work.test.ts` and `backend/test/worker/weekend-notices-api.test.ts`: what a letter holds, a resend stored once, removal, administrators only, audit without the address or ground, and the arrangement that covers Saturdays. `privacy-api`, `retention-records-api` and `absence-requests-api` tests: export, deletion with the plan, and the construction rest mark on the plan.
- **Deadlines:** `frontend/src/app/shared/weekend-work.spec.ts`: a crew of three planned on Saturday 16 January 2027 shows on 14 January a letter due by 15 January; the 24 hours after the start; holidays and replacement days; the suggestion after a third letter; notes on the planned week.
- **Screens:** `weekend-work.spec.ts` and `catch-up-rest.spec.ts`: the letter filled in, recorded, then printed; nothing printed when the record is refused; the work rules covering the day; construction rest listed apart.
- **Browser:** `tests/e2e/weekend-work.spec.ts`: from the plan to the recorded letter, on desktop and mobile, with Axe.
- **Not covered:** legal validation, the office that receives the letter today, and a native speaker's review of the Dutch and French.
