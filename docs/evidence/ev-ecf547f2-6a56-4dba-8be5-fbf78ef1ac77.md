# A letter to claim for late site power (BC112)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-ecf547f2-6a56-4dba-8be5-fbf78ef1ac77

**A letter to claim for late site power (BC112)**

**Owner** — Engineering

**Results, 31 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **Rules:** `site-power-rules.spec.ts`: the claim is offered until its last day and only in Flanders, the 60 days after it, and a letter with the number it must name and without an amount.
- **Page:** `street-power-vehicles.spec.ts`: administrators only, and the note before and after the 60 days.
- **Browser:** `tests/e2e/street-power-vehicles.spec.ts`, phone and desktop: the letter on a late connection, gone once the claim is recorded; no accessibility violations found by axe.
- **Not covered:** printing on paper; a lawyer's reading; a native speaker's review of the letter and the Dutch and French texts.
