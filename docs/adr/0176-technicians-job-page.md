# ADR 0176 — A technician's page on the work order, for maintenance and after-sales

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), for the technician's screen that [BC57](../belgian-construction/bc57.md) and [BC64](../belgian-construction/bc64.md) left open. The project owner accepted both tickets that day ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8), [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Migration `0237_service_jobs.sql`. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

The office keeps boilers and cooling in service ([ADR 0116](0116-maintenance-register.md)) and complaints after handover ([ADR 0130](0130-after-sales.md)). The technician got a work order with a title and phoned or wrote on paper what was found, and the office typed it again.

## Decision

- **A company choice, off by default** (`workerServiceJobs`, [ADR 0045](0045-company-choices.md)). It shows something only where the maintenance register or after-sales is on too.
- **Through the work order.** An order made from an appliance is now linked to it; a complaint already named its order. The worker it is assigned to gets one more link on that order. Everyone else, administrators included, gets "not found" there: the office has its own pages.
- **What the technician reads:** the appliance's plate, its visits, the complaint's text, photos, next step and earlier repairs. Not who reported the complaint, who pays, whether it falls under a guarantee, or the names and certificate numbers of earlier technicians. The form offers the technician's own last number.
- **What the technician records:** a visit, with the same fields and checks as in the office, on their own name; photos; and a repair: a day, *repaired*, *somebody must come back* or *not repaired*, and a note. The technician adds only. The office corrects a visit, removes a repair, and decides about the file: a repair never closes a complaint.
- **Without a signal** as in [ADR 0175](0175-site-records-without-a-signal.md): the phone reads the jobs of the assigned orders ahead, without their photos, and records wait and arrive once.
- **After the order is accepted** nothing is shown any more. What was recorded before, while the company had the page on, is still taken when it arrives after the choice was switched off; with the register or after-sales itself off it is refused, and the phone says so.
- **The visit report** the office prints lists the repairs.

## Personal data

A repair names who recorded it and holds free text; the form asks for facts about the work only. It goes with its complaint, is in the export of the person who recorded it, and keeps the label "Former member" after erasure. Visits follow ADR 0116. The audit names the outcome and the links, never the text. The phone keeps the open jobs of the signed-in worker until they are closed or no longer theirs.

## Alternatives considered

- **Showing the customer's name.** Rejected: the order has the address, and the reporter can be a neighbour or a caretaker. The office can name a contact in the order.
- **Letting a repair close the file.** Rejected: a leak shows after the next rain, and the office answers the customer.

## Consequences

Not built: a signature on the visit report from this page (the work order's own signature exists), and a certificate as a file. The Dutch and French texts need a native speaker's review.

## Amendment, 25 December 2026: parts used

Accepted by the agent for [BC57](../belgian-construction/bc57.md). Migration `0267_visit_parts.sql`.

- **One free line, *Parts used*, on a visit,** of at most 500 characters, for the technician and the office alike. The next technician reads it with the earlier visits.
- **Not a stock list.** It has no numbers, prices or link to the material recorded on a work order, which stays the basis for an invoice.
- **Optional, and not on the owner's copy** of refrigerant work, whose content the law lists.
- It goes with the visit, and is in the export of the technician who recorded it. A phone with an older version of Flie sends no parts, and the visit is taken without them.
