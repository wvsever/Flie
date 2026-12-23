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
