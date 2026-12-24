# Agency workers in the payroll file as a company choice, left out by default

[Back to the decision index](../decisions.md)

## D-2c7cdeae-f0df-4b54-be57-f22be8c64ba7

**Agency workers in the payroll file as a company choice, left out by default**

**Status** — Chosen by the project owner on 3 December 2026, following the recommendation in the [open questions analysis](../open-questions-analysis-2026-12-03.md#agency-workers-in-the-payroll-file), answering [Q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d](../open-questions-details.md#q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d).

**Decision and reason** — How agency workers appear in the weekly payroll file is a company choice under **Settings**, because payroll offices differ: left out and listed on the payroll week as paid by the agency (the default), included and marked as agency workers, or included like any worker. The default applies to workers whose engagement that week is with an employer marked as a temporary work agency. Their approved hours stay available for the agency invoice comparison. It fails safe: an omitted line is noticed and asked about, while an extra line can be paid by mistake. Each company confirms its value with its own payroll office; before BC15 is released, one payroll office or pilot company confirms the default.

**Alternatives considered** — Keeping them in the file unmarked, which risks paying hours the agency already invoices; marking them in the file, which depends on every payroll import honouring a marker.

**Affected tickets** — BC15, E2.

**Owning detail** — [ADR 0038](../adr/0038-agency-workers.md)
