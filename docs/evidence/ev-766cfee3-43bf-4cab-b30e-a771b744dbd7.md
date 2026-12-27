# Work handed over in the weekly office e-mail, and the Walloon parking disc (BC45, BC64, BC65, BC68, BC76)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-766cfee3-43bf-4cab-b30e-a771b744dbd7

**Work handed over in the weekly office e-mail, and the Walloon parking disc (BC45, BC64, BC65, BC68, BC76)**

**Owner** — Engineering

**Results, 27 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **Rule test:** `handover-dates.test.ts` compares the server's counts with the browser's rules: held amounts over rule, acceptance days, releases and end days, and maintenance contracts over kind of customer, end, renewal, objection, reminder and visits.
- **API test:** `office-dates-api.test.ts` covers the four counts, that no customer, project or amount is named, that a request to release a deposit removes its count, and that registers the company switched off are not counted.
- **Page test:** `vehicles.spec.ts` covers the parking disc line on a lorry and not on a van.
- **Fixed after the first hosted run:** a browser test of the invoices page timed out there. The company details could be typed before the saved ones arrived, and saving then did nothing. With a late answer the test failed the same way locally; it passes now that the form waits for the saved details, and the test keeps the late answer.
- **Not covered:** native-language review of the Dutch and French texts, and a lawyer's check of the parking disc rule.
