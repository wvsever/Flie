# ADR 0096 — The contractor's asbestos check on a work order

Status: accepted by the agent on 24 December 2026, for the first slice of [BC48](../belgian-construction/bc48.md), which the project owner accepted that day ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). Built locally with synthetic data; nothing is deployed. Migration `0155_asbestos_check.sql`. No legal validation.

## Context

Before maintenance, repair, removal or demolition the contractor takes the measures needed to identify materials suspected of containing asbestos; on finding any during the job, work stops in the zones concerned and the customer is told at once (Code of well-being at work, art. VI.3-10, §§ 1 and 2). Afterwards nobody can show what was asked, known or told. [ADR 0093](0093-regional-rules-as-choices.md) shows the rule on a site's page and records nothing.

## Decision

- **A company choice, `asbestosCheck`**, off by default ([ADR 0045](0045-company-choices.md)). Off, a new record is refused (409 `choice-off`), stored ones are left out of every answer except a person's export, and nothing is deleted.
- **One answer per work order** (`work_order_asbestos`): the customer's inventory, an earlier identification or laboratory result, no suspect material touched, nothing that was already there touched, or in doubt, with a day and an optional reference. No row means nobody looked. The ticket's list has no answer for new work; *nothing that was already there* is added so that it takes one tap. Administrators type it, with a version; everyone who sees the order reads it.
- **The ready-to-start check** ([ADR 0032](0032-ready-to-start-check.md)) shows an open question for a planned order in Belgium without an answer, or in doubt. Flie does not know which orders are renovation, so it asks for each one. Never a gap, never a block.
- **A find is a finding** ([ADR 0066](0066-ground-works-and-utility-plans.md)) with `subject` *asbestos*: the same offline record, photos, storage budget, retention and record of whom the office told. The columns for the kind of pipe hold neutral values and the API leaves them out. The page and count for cables and pipes leave these finds out.
- **What followed** (`asbestos_finding_outcomes`): the analysis with its day and reference, and the day work resumed with who decided, a role or a company. The second result reads *no asbestos found in this sample*, because it says no more than that. A restart without a result is stored as typed: Flie records and does not judge.
- **Two texts to copy or print**, worked out in the browser: the request to the customer and the notice of a find. The office sends them.
- **A quotation** for a project with a site in Flanders shows the two bans of the Materials Decree (arts. 33/1 and 33/2). It is text: no answer is stored there, because the quotation has no work order yet and the ban does not depend on what the office types. Nothing is shown for Brussels or Wallonia, whose texts were not read.

The records name members who typed them, and photos may show people, as for existing findings. No new kind of personal data is added; the two free fields ask for a role or a company, not a person's name.

## Consequences

A company that mostly builds new gets a question per order, one tap each, once it switches this on. A previous Worker on the new schema would show a suspect material as an unknown pipe, without losing it. A record made on a phone while the choice is switched off is refused and stays on the phone until the worker discards it.

## Alternatives considered

- **Separate tables for finds and photos.** It would repeat the offline queue, storage budget, sweeps, export and erasure.
- **An answer per site.** One order can touch the roof and another only the garden.
- **Asking only for orders marked as renovation.** A new mark nobody sets would hide the question.

## Not built

A reminder when a customer does not answer. The 15-day notice, the training kinds and the yearly refresher for a company's own removal work were built later that day ([ADR 0198](0198-own-asbestos-removal-and-coordinator-file.md)).
