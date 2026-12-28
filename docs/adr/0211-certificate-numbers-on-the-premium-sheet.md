# ADR 0211 — A worker's recorded certificate number on a premium sheet, as a company choice

Status: the owner left it to each company on 28 December 2026 ([D-4c9e1b72-5a3d-4f86-9e20-b7d1c3a84f65](../decisions/d-4c9e1b72-5a3d-4f86-9e20-b7d1c3a84f65.md#d-4c9e1b72-5a3d-4f86-9e20-b7d1c3a84f65)); everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed.

## Context

Some forms for a renovation premium ask for the certificate number of whoever placed or checked the work ([ADR 0088](0088-renovation-premium-sheet.md)). The office typed it, although the number may already stand in the worker's safety qualifications ([ADR 0039](0039-safety-qualifications.md)). Taking it from there puts a fact about a named worker on a customer's paper, so it waited for the owner.

## Decision

- **One company choice, off by default:** `premiumCertificates`, a row of `company_choice_values`. No migration.
- **While it is on**, the premium sheet's certificate-number field suggests the recorded certificates. While it is off, the server sends none and the field is typed as before.
- **Only certificates of the kind *other* that have a number**, of active workers and not withdrawn. The fixed kinds, such as first aid or forklift, are not what these forms ask, so they stay out. One that ended is offered with its last day, because it may have been valid when the work was done. Flie does not judge which certificate a form accepts.
- **The office picks; Flie never fills one in.** The worker's name and the course are shown to the office only. The sheet prints the number alone.

## Consequences

- **The number on a sheet is stored readable**, exactly like a typed one, in the sheet of that invoice. Clearing the field and saving removes it. A sheet kept as issued never changes and goes with its invoice.
- **Erasing a worker** removes the recorded certificate, but not a number already on a customer's sheet: Flie does not store whose it is.
- Switching the choice off stops the suggestions and changes no sheet.
- The list of what customers receive in the company's privacy papers names the number while the choice is on ([ADR 0119](0119-privacy-papers.md)).
