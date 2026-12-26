# Letters still to send and a claim's expected payment (BC43, BC81)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-687b0ead-f8a5-4505-bfa0-4a89cbf8cdd6

**Letters still to send and a claim's expected payment (BC43, BC81)**

**Owner** — Engineering

**Results, 24 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Server:** `office-registers-api.test.ts` for the letters counted a week before and a month after their last day, per kind, answered ones and an archived project left out, in the weekly e-mail's counts and on the Overview.
- **Screen:** `public-events.spec.ts` for three working days across Christmas and none after a late confirmation; `public-advance-rules.spec.ts` for the claims that reach 30% and 60%, a rest carried over, VAT charged by the authority, and a claim paid before the advance; `public-advance.spec.ts` and `money-pages.spec.ts` for the lines.
- **Not covered:** a lawyer's review; a native speaker's review of the Dutch and French texts.
