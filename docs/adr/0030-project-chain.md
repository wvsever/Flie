# ADR 0030 — The chain of companies on a project, recorded by hand

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC2](../belgian-construction-plan.md#ticket-bc2). Implemented locally with synthetic data. Register entry: [D-9687796e-9dfa-4ce2-beaf-a88a3fe5ac41](../decisions-details.md#d-9687796e-9dfa-4ce2-beaf-a88a3fe5ac41).

## Context

BC2 asks Flie to follow the declaration of works (aangifte van werken, art. 30bis) and its successor Catena from 1 April 2027: who hired whom on a project, for how much, and whether each contract was declared. Today a project records only its contract value, the company's place in the chain and a count of subcontracting levels ([ADR 0025 second amendment](0025-compliance-engine.md#amendment-site-region-and-project-scope-2-december-2026)). The [regulatory register](../regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819) records the thresholds but not the legal instrument or the date they apply from, so the declaration of works must stay unknown in the compliance engine. The [integration register](../government-integrations-details.md#int-6b83ce63-751f-442b-82f9-627a73c3e5a5) says to start with the official link and recorded evidence, and to build a Catena adapter only once authorised.

## Decision

- **The chain, by hand.** An administrator records, per project, the companies in the chain: the client, the main contractor and each subcontractor, with who hired whom. Each party has a name, an optional Belgian company number (10 digits, checked with its mod-97 check digits), its role, the contract value excluding VAT with the party that hired it (optional) and the dates the contract runs. Flie's own company is one of the parties. A party is ended, never deleted while anything refers to it.
- **The declaration, as recorded evidence.** For each contract, a person records what they know: not declared yet, declared (with the declaration reference and the day), or not required according to their adviser (with a one-line reason). Flie never sets it itself and never says a declaration was accepted. A link opens the official online declaration service.
- **What the page works out.** The number of levels below the company follows from the chain. The page shows it beside the project's recorded subcontracting levels and says so when they differ, so the administrator can correct one; the server does not change either.
- **No rule yet.** The declaration of works stays unknown in the compliance engine until its instrument and effective date are recorded. These facts are stored so that the rule, and a Catena adapter, can be added later without asking for them again.
- **Who sees it.** Administrators only, like a project's contract and chain. Supervisors and workers see none of it.
- **Personal data.** A company number is not personal data, but a self-employed person's is, and so is their name. Parties go with their project under ended-record retention, and none is in a worker's data export.

## Consequences

One new table (`project_chain_parties`, migration 0038), where each party's row also holds its contract with the party above it and what is known of that contract's declaration, and a **Chain of companies** section in each active project's row on the Sites page, read only when opened. At most 100 parties per project. The declaration of works can later be evaluated per contract from these facts. Not in this slice: any rule, a Catena or 30bis adapter, deadlines for declarations, the posted-worker dossier (BC4), and withholding checks (BC3).

## Amendment: why a declaration is not required is optional (4 December 2026)

Status: proposed on 4 December 2026, awaiting the owner's acceptance. Built locally with synthetic data. It applies the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that legal features advise, never block, and ask only what a duty or the job needs.

A contract marked *not required* no longer needs the reason typed with it: no duty asks Flie for it, and the field is labelled optional. A reason given is kept and shown; without one the line says *Not required.* The declared status still needs its reference and day, which are the declaration's own record. No migration: the column was already nullable.
