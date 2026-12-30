# ADR 0079 — A certificate checklist per project

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it holds project data, blocks nothing and files nothing. Register entry: [D-64ee91a8-7d57-4d91-80e5-b8815ac028c8](../decisions-details.md#d-64ee91a8-7d57-4d91-80e5-b8815ac028c8). Built locally with synthetic data; nothing is deployed.

## Context

[BC40](../belgian-construction-plan.md#ticket-bc40) asks for a handover dossier with a checklist of what is present, missing or not applicable. Part of it is documents others issue, such as an electrical inspection or an energy performance certificate. Flie recorded none of them.

## Decision

- **A checklist per project** (`project_certificates`, migration 0112), under the project on **Projects & sites**, for administrators. It lists seven documents once each: electrical inspection, the gas installer's declaration, the gas inspection body's report, energy performance, airtightness, asbestos and demolition. Warranties and other documents are added by name.
- **Three states.** *Present*, with an optional reference, issuer and date; *not applicable*; and *not recorded* when there is no line. The screen says "not recorded" and never "missing", because Flie does not know which documents a project needs.
- **No duty and no law on the screen.** Which certificate applies depends on the region, the works and the date. The gas references have a recorded source in two regions only, and the owner approves each regional rule separately. A later slice can add them.
- **A reference, never a copy**, as in the dossier ([ADR 0031](0031-subcontractor-dossier.md)). Flie issues and signs nothing.
- **Correcting** is removing a line and recording it again. The audit names the project, the kind and the state, not the reference or issuer.
- **Privacy and retention.** Project data; the screen asks for a company or body as the issuer. The lines are deleted with their archived project.

## Consequences

The office sees per project what it has already collected. Not in this slice: supervisors' or customers' view, uploading a document, a checklist per region and project type, the export with its revision history, and the other parts of the dossier (photos, product documents, snags, acceptances).

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Reusing the subcontractor dossier.** It is about a company or a worker and its documents expire; these belong to a project.
- **A required list per region.** It would state duties that are not recorded as rules.

## Amendment, 23 December 2026: papers for a new gas installation per region

Status: accepted by the agent on the terms of [ADR 0093](0093-regional-rules-as-choices.md): advice behind one more company choice, `regional_gas_proof` (migration 0134), off until the administrator switches it on. Built locally with synthetic data; not legal advice, and not validated by a specialist.

"No duty and no law on the screen" above was decided while the rules had not been approved one by one. The owner has since answered that each regional rule is a setting the company's administrator decides ([D-4a2d0403-edbe-44a6-8e69-02d820db58e1](../decisions-details.md#d-4a2d0403-edbe-44a6-8e69-02d820db58e1)).

- **What it shows.** Below a project's checklist, for each region recorded on its active sites, what the gas network operator asks for a new installation, with the article. Nothing appears for an unknown region, or when both gas lines are marked *not applicable*.
- **Flanders:** the network user submits a conformity certificate before a wholly or partly new indoor installation is used (`flemish-natural-gas-distribution-safety-decree-2026-05-29`, art. 72). The decree does not say who issues it, and the card says so.
- **Wallonia:** the installer's declaration with a diagram, validated by an accredited body's report after an on-site check, unless a certified installer did the work (`walloon-gas-distribution-technical-regulation-2007`, art. 98, § 3).
- **Brussels:** a report by a certified installer or an accredited body before the connection is put into service (`brugel-decision-414-2026-gas-technical-regulation`, art. 3.20, § 2). That version applies from 1 January 2027; the one before it was not read for this, and the card says so.
- **One choice for three regions**, unlike the site rules, because it is one subject and a project shows only its own regions.
- **What stays open:** the Flemish special technical provisions (art. 75), each operator's own forms, and changes to an existing installation in Wallonia and Brussels. The checklist still says *not recorded*, never *missing*.

## Amendment, 23 December 2026: the check of an electrical installation

Status: accepted by the agent on the terms of [ADR 0093](0093-regional-rules-as-choices.md): advice behind one more company choice, `federal_electrical_check` (migration 0136), off until the administrator switches it on. Built locally with synthetic data; not legal advice, and not validated by a specialist.

Read in the AREI, Book 1, version 07 of 15 September 2026 (`electrical-installations-book-1-v07-2026`, Dutch text), sections 3.1.2.1, 6.4.1, 6.4.6.2, 6.4.7.2, 6.4.7.3, 6.5.2 and 9.1.3.1:

- **What it shows**, below a project's checklist: the check before use of a new installation and of a major change, the plans and signatures for homes, that a rejected installation is not used, the check of the firm's own temporary installation, and how often control visits follow.
- **Where:** a project with an active site in Belgium, in any region or none. Nothing appears when the electrical inspection is marked *not applicable*.
- **What it leaves out, and says so:** outside homes, use without or before the check for urgent operating needs (at most 48 hours for a temporary installation, a check within 30 days for a major change), each on conditions. It also leaves out Books 2 and 3 and the BA4 and BA5 competences.
- **No next visit is calculated.** Flie does not know the kind of installation, so it shows the intervals and reminds nobody.
- **The card on Company choices** is now called "Rules per region and for Belgium", because two of its rules are federal.

## Amendment, 23 December 2026: papers for the energy performance declaration

Status: accepted by the agent on the terms of [ADR 0093](0093-regional-rules-as-choices.md): advice behind one more company choice, `regional_energy_papers` (migration 0138), off until the administrator switches it on. Built locally with synthetic data; not legal advice, and not validated by a specialist.

- **What it shows.** Below a project's checklist, for each region recorded on its active sites, what the contractor hands over and when the declaration is due, with the articles. Nothing appears for an unknown region, or when energy performance is marked *not applicable*.
- **Flanders** (`flemish-energy-decree-2009`, arts. 11.1.7, 11.1.8 and 11.1.11, in the versions in force on 23 December 2026): no works before the start declaration, data on the materials really used on first request, and the terms for new and other buildings.
- **Wallonia** (`walloon-peb-decree-2013`, arts. 20, 24 and 26): every document or detail the PEB manager needs, access to the site, and twelve months for the final declaration.
- **Brussels** (`brussels-air-climate-energy-code-2013`, arts. 2.2.8, 2.2.9 and 2.2.11): access for the PEB adviser, changes in writing, notice eight days before, and the declaration within two months.
- **Who owes what.** The declaration is the client's duty in all three regions; the card says so and puts the contractor's part first where the text gives the contractor one. The Brussels articles read name the declarant, not the contractor, so the card claims no separate contractor's duty there.
- **What stays open:** which works need a declaration, simple renovations, exceptions, fines, and the implementing decrees. Flie counts no term, because it does not know the permit date or the first use.

## Correction, 30 December 2026: who owes the declaration in Flanders

"The declaration is the client's duty in all three regions" above is too wide. In Flanders a builder that sells, or that works under the Breyne Act, normally owes it. The card says so and links to a page that works it out ([ADR 0217](0217-energy-declaration-builder.md)).
