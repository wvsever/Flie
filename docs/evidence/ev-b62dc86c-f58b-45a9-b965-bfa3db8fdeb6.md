# Temporary contracts (BC121)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-b62dc86c-f58b-45a9-b965-bfa3db8fdeb6

**Temporary contracts (BC121)**

**Owner** — Engineering

**Results, 30 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **Source:** arts. 9 to 11quater in `employment-contracts-act-1978-recopy-2026-12` and art. 2 of `pc124-cao-2007-09-13-fixed-term-replacement-contracts` were read.
- **Second AI review, 30 December 2026:** a fresh reading against the official texts gave corrections, none serious; they are in the code, the texts and the ADR.
- **Rules:** `contract-kind-rules.spec.ts` holds the ticket's cases: a start on Monday 1 March 2027 without a signature, three and four contracts of six months, one of two months, and a contract without an end.
- **Server:** `sealed-worker-records-api.test.ts`: off by default, nothing readable in the database, administrators only, export, erasure and the nightly run. `contract-dates.test.ts` and `long-service-api.test.ts`: refused fields, another company's engagement, and the Overview's list without a person.
- **Page:** `contract-pages.spec.ts`.
- **Browser:** `contracts-closure-service.spec.ts` on phone and desktop sizes, with an accessibility check.
- **Not covered:** a payroll office's use; a lawyer's reading; a native speaker's review of the Dutch and French texts.
