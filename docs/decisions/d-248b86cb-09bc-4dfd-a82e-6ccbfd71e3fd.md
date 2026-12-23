# A subcontractor and posted-worker dossier, recorded by hand

[Back to the decision index](../decisions.md)

## D-248b86cb-09bc-4dfd-a82e-6ccbfd71e3fd

**A subcontractor and posted-worker dossier, recorded by hand**

**Status** — Accepted by the project owner, 3 December 2026, as the first slice of [BC4](../belgian-construction-plan.md#ticket-bc4). Implemented locally with synthetic data.

**Decision and reason** — Administrators record, per worker and per employer, the documents that back up their presence on site: a reference, the days it is valid, who checked it and when, for a fixed list of kinds (Limosa declaration, A1 certificate, work permit, qualification; liability and workplace accident insurance). Each engagement gets a posting status a person sets: unknown, domestic, posted to Belgium or exempt according to the adviser. The browser shows what ends soon or has ended and what is not recorded, and the Overview counts it. Flie stores no copies of documents, says *not recorded* rather than *required*, and no rule reads these facts, because the regulatory register does not yet record which document the law requires ([REG-780d9ef1-f339-41fe-8732-1c158757b304](../regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304)).

**Alternatives considered** — Uploading scans of the documents, which stores identity papers and needs R2; a Limosa or KBO adapter, which needs a recorded contract and authorisation; marking documents as required, which the register cannot support; e-mail reminders, left for a later slice.

**Amendment (proposed 4 December 2026, accepted by the project owner on 5 December 2026)** — A [supervisor's view of validity](../adr/0031-subcontractor-dossier.md#amendment-a-supervisors-view-of-validity-on-the-site-page-4-december-2026) on the site page: through `GET /worksites/:id/dossier`, a supervisor of the site today reads, for its crew and their employers, how each worker is engaged today and each current document's kind, name and days, never the reference, country, note, checker or a withdrawn document. Worked out in the browser, no writes, no rule, no migration.

**Affected tickets** — BC4, BC8, BC11.

**Owning detail** — [ADR 0031](../adr/0031-subcontractor-dossier.md)
