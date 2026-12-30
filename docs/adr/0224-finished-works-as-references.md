# ADR 0224 — Finished works as references

Status: accepted by the agent on 30 December 2026, for [BC114](../belgian-construction/bc114.md). Built locally with synthetic data; nothing is deployed. Migration 0327.

## Context

A recognition asks for works of the last eight years (royal decree of 26 September 1991, art. 11), and a tender can ask for those of the last five with certificates (royal decree of 18 April 2017, art. 68, § 4, 1°, a). The list was rebuilt from old invoices, and the certificate was asked when the contact had left.

## Decision

- **Asked once.** When a project has a day of final acceptance, its acceptance page and the page **Works as references** ask whether to keep it. A no is kept (`project_reference_refusals`) and can be undone.
- **Filled in from what Flie knows:** the client, the category, the amount without VAT from the issued invoices, the company's share in a partnership and the days. In a partnership the contract value is proposed, because the invoices cover only the share. The office checks and saves.
- **A register of its own** (`project_references`), so works from before Flie fit too, and a reference outlives its project. An administrator removes it.
- **A certificate** is not asked, asked or received, by the two days the office types. The letter in Dutch, French or English has the certificate to sign below it and asks whether the client may be named. The contact's name is typed for the letter and not stored.
- **Two sheets.** The works that ended in the last five years, to print; and, for a category and class, how many works of the last eight years reach each amount that class asks. A share of 40% counts 40%. For U and V the amounts are 30% lower (art. 12); for D23 the page says that they can be lower still. Flie never says that a class is reached.
- **Administrators only.** Supervisors see neither the page nor an amount.

## Alternatives considered

- **Reading the list from the projects each time.** Rejected: projects are deleted before the eight years are over, and older works have no project.
- **Keeping the certificate itself.** Left out: a project already keeps documents ([ADR 0188](0188-documents-of-a-project.md)).

## Consequences

The client field asks for a company or an authority, never a private person; Flie cannot enforce that. For a private customer's project the name is not proposed. Open doubts: whether a work counts by its end, whether subcontracted work counts, which papers the commission accepts, and whether a work in a subcategory also counts for its category; Flie counts exactly the category typed. The legal texts were read in the saved sources; a second AI review the same day corrected it. No lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-c7749182-8736-4613-b154-f3fc2323695e](../evidence/ev-c7749182-8736-4613-b154-f3fc2323695e.md).
