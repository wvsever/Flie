# ADR 0115 — Waste removals per site, as a company choice

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), after the project owner accepted the ticket the same day ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). Register entry: [D-89e333c7-c8f0-421a-8c9f-1c471a5cf456](../decisions-details.md#d-89e333c7-c8f0-421a-8c9f-1c471a5cf456). Built locally with synthetic data; nothing is deployed.

## Context

[BC52](../belgian-construction/bc52.md) asks for one list per site of the waste that left, its receipts and what is missing. In Flanders the register of VLAREMA, art. 7.2.1.1 names the columns; the proposition on the five years for receipts (Materials Decree, art. 25, § 2) is not reviewed yet. In Brussels, Brudalex asks for a traceability document, with an exemption for up to 500 kg of own waste.

## Decision

- **A company choice, off by default** (`waste_register`, migration 0161), on its own card ([ADR 0045](0045-company-choices.md)). While it is off the server lists and accepts nothing. Switching it off deletes nothing.
- **One line per container or van load** (`waste_removals`): the day, a kind of waste from Flie's own short list, and, where known, the weight, waste code, transport, collector, destination, treatment, paper, where it is kept and one photo of it. Only the day, the kind and who drove are required, so a line can be made on site and completed later. The form asks for no person's name.
- **Who:** administrators and the site's supervisor record and change lines. Only administrators remove a line, or see and link received invoices ([ADR 0080](0080-supplier-invoices.md)). Workers see nothing.
- **What Flie points at**, worked out in the browser: lines without a receipt; on Flemish sites the register columns that are empty; linked waste invoices no line names; in Brussels more than 500 kg with own transport and no traceability document recorded. It never says that a form was required or that a register is complete, and a missing Flemish form is not called an error.
- **The sorting list:** the Flemish list (VLAREMA, art. 4.3.2) grows on 1 January 2027 with glass wool, rock wool and bituminous roofing and sealing (30° to 32°). A line from that day on a Flemish site says so. The kinds in Flie are for searching, not a legal list.
- **The register file** is a spreadsheet made on the device for a chosen period, in tonnes, oldest first. What is empty says "Not recorded". Nothing is sent to OVAM, Brussels Environment or anyone else.
- **Retention:** a line and its photo go with ended records, never sooner than five years after the day the waste left, also while the choice is off. A company that keeps ended records longer keeps these longer too. A site with lines is not deleted before them.

## Consequences

Photos count towards the storage limit. The nightly run may make fewer than 50 database calls, so it now reads the retention periods once for all its steps. The office still sorts, picks the code, checks the collector and gets the paper.

Unknown, and for a specialist: who the producer is when a subcontractor makes the waste, how long Brussels papers must be kept, and whether the download is enough as a register. Not built: a site abroad's own rules, the official digital form, and reading a collector's file. The Overview reminds of missing receipts and of register columns still empty when the month is over ([ADR 0171](0171-open-paperwork-reminders.md)). The Dutch and French texts need a native speaker's review.

*24 December 2026:* a new load and the photo of its receipt can be recorded without a signal ([ADR 0175](0175-site-records-without-a-signal.md)).
