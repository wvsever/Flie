# ADR 0117 — Energy performance evidence per project, as a company choice

Status: accepted by the agent on 24 December 2026, for [BC62](../belgian-construction/bc62.md), which the project owner accepted that day ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). Register entry: [D-893a0911-4651-4eba-821c-17be861549dc](../decisions-details.md#d-893a0911-4651-4eba-821c-17be861549dc). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

The person who files the energy performance declaration asks the contractor what was really used. In Flanders the contractor makes those data available on first request (Energy Decree, art. 11.1.11); in Wallonia the contractor gives the PEB manager the documents and data needed (decree of 28 November 2013, art. 20). The Brussels text read names no contractor. Flie already holds deliveries, booked material, work photos and quotation lines, but not which part of the building they belong to.

## Decision

- **A company choice, off by default** (`energy_evidence`, migration 0164), under **Settings → Company choices** ([ADR 0045](0045-company-choices.md)). While it is off nothing is listed or changed and no link shows. Switching it off deletes nothing.
- **A list per project starts only when the office says that a reporter is involved.** Flie does not decide whether a declaration is needed.
- **Parts:** insulation, glazing, heating, hot water, ventilation, sun shading, solar water heater, solar panels and lighting, after what the Flemish reporter proves (ministerial decision on energy, art. 88). It is not a list of the contractor's duties.
- **Per part** an optional product, a thickness for insulation, and up to twenty links to the same project's records: a delivered line, booked material, a work-order photo or a line of an accepted quotation. A quotation line is labelled as no proof of use. The links carry no price and no name.
- **A linked record keeps its own retention.** When it is gone the page and the sheet say so; nothing is copied to keep it alive.
- **One sheet to print** or save as PDF: the parts with product, quantity, day and photos, and what is not recorded. It says that it calculates no energy performance and is no proof that a requirement is met. The office sends it; Flie does not.
- **Asked on** and **given on** are days the office types.
- **On the crew's order**, a second choice (`worker_energy_photo`, off by default) adds one line that asks to photograph insulation and its label before it is covered, on sites whose project lists insulation. No text asks for that photo, and the page says so.
- **Administrators only**, saved whole against the version read. The audit names the parts and days. The list goes with its archived project.

## Alternatives considered

A next slice of the handover dossier ([ADR 0085](0085-handover-dossier.md)): that is made at the end, and this is collected during the work.

## Consequences

Photos of a delivery note can show a supplier's prices or a name: the office sees the sheet before it prints it. Not built: product data sheets as files, a link from the handover dossier, and a supervisor's view. For a specialist: whether a contractor who does not answer risks a fine, and the Walloon text, read in its Dutch translation. The Dutch and French texts need a native speaker's review.

## Amendment: in the handover dossier (24 December 2026)

The parts are a section of the handover dossier ([ADR 0172](0172-links-between-papers.md)).

## Amendment: data sheets as files (24 December 2026)

The page keeps product data sheets, per part or for none in particular, and the printed sheet names them ([ADR 0188](0188-documents-of-a-project.md)). A data sheet does not make a part "present": only a delivery, booked material or a photo does.

## Amendment: what is still missing, for a site's supervisors (26 December 2026)

Accepted by the agent for [BC62](../belgian-construction/bc62.md). No migration and no personal data. It replaces "a supervisor's view" under what is not built.

- While the choice is on and the site's project keeps a list, the site page links to **Energy performance evidence** (`GET /worksites/{id}/energy-evidence`), for administrators and the supervisors who lead that site today. Another site is "not found".
- Per part it shows the product, the thickness and how many deliveries, booked materials and photos are linked. A part with none is marked. A quotation line is not counted, because it is no proof of use, and neither is a record that is gone.
- The list is the whole project's, so a part done on another of its sites shows too; the page says so.
- It is for reading. The supervisor takes the photo on the work order, and the office links it.
