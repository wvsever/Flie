# Agency invoices in a mixed week (BC15)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-efece7be-fc5a-4278-ac25-7b241dd9aa7b

**Agency invoices in a mixed week (BC15)**

**Owner** — Engineering

**Results, 28 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **API:** `agency-invoices-api.test.ts`: with the engagement ended on Tuesday, a decision on the whole week's hours is refused and one on the agency's two days is kept.
- **Rules:** `agency-invoice-rules.spec.ts`: one agency twice in a week with the company in between, and a full week as before.
- **Browser:** `agency-invoices.spec.ts` on phone and desktop sizes, with accessibility checks.
- **Not covered:** a native speaker's review of the Dutch and French texts.
