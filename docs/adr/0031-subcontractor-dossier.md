# ADR 0031 — A subcontractor and posted-worker dossier, recorded by hand

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC4](../belgian-construction-plan.md#ticket-bc4). Implemented locally with synthetic data the same day; see the implementation notes below. Register entry: [D-248b86cb-09bc-4dfd-a82e-6ccbfd71e3fd](../decisions-details.md#d-248b86cb-09bc-4dfd-a82e-6ccbfd71e3fd). The amendment of 4 December 2026 was accepted by the owner on 5 December 2026.

## Context

A Belgian contractor that brings in subcontractors, or works next to foreign companies' posted workers, is expected to be able to show who is on site, for which employer, and what papers back that up: a Limosa declaration for a posted worker, an A1 certificate for their social security, a work permit where one applies, the subcontractor's insurance and the qualifications a task needs. Today Flie knows employers, workers and the dated engagements between them ([ADR 0005](0005-worksite-access-and-effective-dates.md)), each employer's company or foreign VAT number ([ADR 0019](0019-official-identifiers.md)), and since BC2 the chain of companies on a project ([ADR 0030](0030-project-chain.md)). It holds no documents and no expiry dates, so nobody is warned when an insurance or an A1 runs out.

The [regulatory register](../regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304) keeps posted workers, Limosa and onward subcontracting in its research backlog: the instruments, exemptions and effective dates are not recorded. Flie therefore cannot say which document a worker *needs*. The [integration register](../government-integrations-details.md#int-ec582f58-5223-4656-b33d-9484a743a6b5) says to start with the official portals and references the user provides, and not to assume a public API.

## Decision

- **What is recorded.** An administrator records documents for a worker or for an employer. Each document has a kind from a fixed list, an optional reference (up to 40 characters, for example a Limosa declaration number), the first day it is valid, an optional last day, an optional one-line note, and who checked it and on which day. For a worker the kinds are *Limosa declaration*, *A1 certificate*, *work permit* and *qualification* (with a short name, for example a safety course); for an employer, *liability insurance*, *workplace accident insurance* and *other* (with a short name). An A1 certificate may record the country that issued it, from a fixed list of country codes; nothing else about nationality or residence is asked.
- **No copies of documents.** Flie stores the reference and dates, not a scan or photo. This keeps identity papers out of the installation and needs no R2. Each kind has a link to the official service where it can be checked or filed (Limosa, the Crossroads Bank for Enterprises), opened by the person; Flie fetches nothing.
- **How a worker is engaged.** Each engagement gets a recorded posting status: *unknown* (the default for every existing and new engagement), *domestic*, *posted to Belgium* or *exempt according to the adviser* (with a one-line reason). A person sets it; Flie never infers it from a name, address or employer.
- **What the page works out, in the browser.** For each document: valid, ends within 30 days, ended, or not yet valid, from the company's today. For each engagement: which kinds have no current document. Flie says *not recorded*, never *missing* or *required*, because the register does not say what is required. A posted engagement with no current Limosa or A1 document is listed under *check with your adviser*, worded as a question, not a breach.
- **Reminders in Flie, not by e-mail.** The Overview card for administrators counts documents of current engagements and active employers that end within 30 days or have ended, and links to the dossier. No e-mail or push message is sent in this slice.
- **Onward subcontracting, shown not judged.** Where an employer's company number matches a party in a project's chain ([ADR 0030](0030-project-chain.md)) that itself hired further subcontractors, the dossier shows *hires further subcontractors on* with the project's name. Flie states no prohibition until the register records the instrument.
- **Who sees it.** Administrators only, on a new **Dossier** page in the administrator's **More** menu, loaded lazily. Supervisors and workers see none of it in this slice. A worker's own documents are in their personal data export.
- **Changes.** A document is corrected in place with a version check and an audit event naming the change, not the values; a document that no longer applies is withdrawn with a date, not deleted. A new document replaces an old one by being added; the page shows the newest current one per kind.
- **No rule reads it.** Limosa, A1, work permits and onward subcontracting stay unknown in the compliance engine ([ADR 0025](0025-compliance-engine.md)). The ready-to-start check ([BC11](../belgian-construction-plan.md#ticket-bc11)) and safety qualifications ([BC8](../belgian-construction-plan.md#ticket-bc8)) can read these records later without asking for them again.
- **Retention and erasure.** A worker's documents are personal data. They are deleted with the worker under ended-record retention ([ADR 0012](0012-record-retention.md)) and when the worker is erased ([ADR 0013](0013-erasure.md)), since no approved record refers to them. An employer's documents go with the employer. Both are listed in the [personal data inventory](../privacy-inventory.md).
- **Limits.** At most 20 current documents per worker and per employer. The Overview count is one query on an index of last days; the nightly run deletes at most a bounded number of documents per night, set so the capacity workload stays under a tenth of the free daily allowance.

## Consequences

One new table for documents and one new column on engagements (migration 0041), a **Dossier** page with screens in English, Dutch and French, a line on the administrator's Overview card, demo data with a domestic subcontractor, a posted worker with an A1 that ends next week and an exempt engagement, and API tests for another role, an unknown worker or employer, a stale version and a replayed create. The navigation entry adds a few bytes to the first download, which has about 100 bytes left; the page and its messages load lazily.

Not in this slice: uploading copies, reminders by e-mail, a supervisor or worker view, KBO working partners and helpers, Dimona references, any rule or adapter, and checking a reference against a government service.

## Implementation notes (3 December 2026)

Where the build differs in detail from the decision above, as accepted:

- **Migration 0041** adds two columns to engagements, the posting status and its note, and the `dossier_documents` table. The database itself refuses a worker's kind on an employer and the reverse, a missing name on a qualification or other document, and a country on anything but an A1.
- **The Overview count is worked out in the browser**, like the rest of the page: the Overview reads `GET /dossier` for administrators and counts the documents that end within 30 days or have ended. The list holds the current documents of active workers and active employers, rather than of current engagements; no extra index was needed.
- **The page lists every current document per kind**, in the order they start, so an old and a new A1 can stand side by side until the old one is withdrawn. Corrections on the page cover the reference, the last day and whether the original was seen; the API also takes a note, which the page does not offer yet.
- **Employers are never deleted** ([ADR 0005](0005-worksite-access-and-effective-dates.md)), so an employer's documents stay while it exists; once it is archived they no longer show. A worker's documents go with the worker under ended-record retention and on erasure, and are in their personal data export.
- **The first download** grew by about 110 bytes for the menu entry and the route, to 299.96 of 300.00 kB. An `@defer` block for the Overview line was tried and dropped: it pulled Angular's defer runtime, about 8 kB, into the main chunk.

## Amendment: the exemption's reason is optional (4 December 2026)

Status: proposed on 4 December 2026 and accepted by the project owner on 5 December 2026. Built locally with synthetic data. It applies the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that legal features advise, never block, and ask only what a duty or the job needs.

Recording a worker as *exempt according to an adviser* no longer requires the adviser's reason: no duty asks Flie to hold it, and the field is labelled optional. The server keeps the reason when one is given (up to 160 characters) and still drops it for any other status. No migration: the column was already nullable.

## Amendment: the company's own employees start as domestic (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data. It follows the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681).

**Context.** The decision above made *unknown* the default posting status for every new engagement and said that Flie never infers it from the employer. Since the ready-to-start check ([ADR 0032](0032-ready-to-start-check.md)) reads it, every engagement with the company itself, which is most of an installation's workers, was an open question every day until the office set each one by hand: work that saves nothing, since the company is the employer recording the engagement.

**Decision.** A new engagement, with a new worker or a later one, starts as *domestic* when its employer is the one the installation marks as the company itself (`ownCompany`), and as *unknown* for any other employer. The server sets it from the stored employer record, never from the request. An administrator can still change it in the dossier. Engagements recorded before this amendment are not rewritten: no migration changes a status a person may have chosen; instead the ready-to-start check asks nothing about the posting of the company's own employees whatever their recorded status ([ADR 0032](0032-ready-to-start-check.md) amendment of the same day). For other employers nothing changes: their status stays a question for the office, and the posted-worker questions (Limosa, A1) stay as they are.

## Amendment: before the first day, and the latest withholding check (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data. Follows the owner's rule that legal features lighten the office's work ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).

- **Engagements that have not started yet.** The page listed only engagements covering today, so a Limosa declaration, an A1 certificate or a safety qualification could not be recorded before the first day, when the office most needs them. It now also lists, for a worker without a current engagement, the first engagement starting within the next 30 days, labelled *starts* with its date. The question for the adviser is then worked out for that first day. The server already allowed it: documents, posting status and safety qualifications are recorded per worker or engagement, whatever its dates.
- **The latest withholding check per subcontractor.** Each employer other than the company itself shows its latest withholding check ([ADR 0041](0041-counterparty-withholding-checks.md)), its outcome, day and label (*Checked*, *Stale*, *Unknown*), and a **Record a check** link that opens the withholding page with its company number and name filled in. The employer is matched by its enterprise number recorded for official attendance ([ADR 0019](0019-official-identifiers.md)), or else by its name in a chain. The page reads the identifiers and the checks once; without them it works as before.

## Update, 5 December 2026: Limosa and A1 instruments

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

- **Limosa.** Programme Act (I) of 27 December 2006, arts. 137 to 141, in force 1 April 2007. If a posted worker cannot show the Limosa receipt before starting, the company where or for which the work is done reports the worker's identity to RSZ itself (art. 141; for posted self-employed persons in risk sectors, to RSVZ, art. 155). A declaration is renewed before its declared end (art. 139). Exemptions (art. 138) are now read (royal decree of 20 March 2007; see [ADR 0032](0032-ready-to-start-check.md#proposed-amendment-next-action-for-a-posted-worker-without-a-limosa-reference-5-december-2026)); Flie still says *not recorded*, never *missing* or *required*.
- **A1.** The statement of art. 19(2) of Regulation (EC) No 987/2009 binds other states' institutions while it is not withdrawn (art. 5), for a foreseen posting of up to 24 months that does not replace another posted person (Regulation (EC) No 883/2004, art. 12).
- **Flemish Region.** A contractor needs a written statement from each direct subcontractor that it employs no illegally staying third-country nationals (Act of 30 April 1999, Flemish art. 12/4, from 1 January 2025); the data list the Flemish Government sets is not read.

The optional "receipt seen on" day, the company's own report, the subcontractor's statement and a ten-year insurance document kind are proposed in [BC4](../belgian-construction-plan.md#ticket-bc4) and need the owner's acceptance ([legal sources](../legal-sources.md#limosa-programme-act-i-of-27-december-2006)).
