# ADR 0166 — Renovation premium facts on a quotation line

Status: accepted by the agent on 24 December 2026 for ticket [BC17](../belgian-construction-plan.md#ticket-bc17) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within what the owner accepted in [D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776). Built locally with synthetic data. Migration `0221_quotation_line_premium.sql`. Register entry: [D-da9f9b4c-06c2-449b-b009-3e1e046b3999](../decisions-details.md#d-da9f9b4c-06c2-449b-b009-3e1e046b3999).

## Context

The premium sheet of [ADR 0088](0088-renovation-premium-sheet.md) asks for the brand, type, thickness and Rd value of what was placed. The office often knows these when it writes the quotation and had to type them again on the invoice.

## Decision

- **Optional facts per quotation line**, behind a closed heading: a premium category and the product facts of that category. They are not on the customer's copy.
- **Only what a quotation can know.** Costs, dates, the photo and certificate numbers are refused there: they belong to the invoice and the works, and a certificate can name a person.
- **They follow the quotation.** A new version copies them, and they freeze with the version that is sent. A request that leaves them out keeps them.
- **The premium sheet starts from them.** When a sheet was never saved, a line that bills such a quotation line gets its category and facts, and the page asks to compare them with what was placed. Nothing is stored before the office saves. On a saved sheet a button per line takes them over, and keeps what was typed beside them.
- **The area is the area billed** when the line is in square metres; otherwise the quoted one.
- **The region decides.** A category the site's region does not know is not taken over.

The rules and texts of the sheet are unchanged, so its rules version stays 2. The facts describe products, not people.

## Not in this slice

A note on the quotation about missing or too low values (built later, see the amendment); Wallonia; the certificate number from a worker's record ([BC8](../belgian-construction-plan.md#ticket-bc8)), which needs the owner's yes.

## Alternatives considered

- **Copying the facts to the invoice line.** The sheet already holds them per line; a second copy could differ.
- **Reading them from the description.** Free text gives no certain value.

## Amendment: what is still open on the quotation (25 December 2026)

Accepted by the agent within the ticket. No migration, and the rules version of the sheet stays 2.

Below the facts of a draft line the office sees which facts the premium sheet will still ask, and a value outside the limit the region accepts. It uses the rules of the sheet for an application today. Only facts a quotation can hold count: costs, dates, the photo and certificate numbers stay with the invoice, and the area of a line in square metres is its quantity. It is advice for the office: saving and sending never wait for it, the customer's copy does not show it, and it does not say that the customer gets a premium. The rules can change before the customer applies.
