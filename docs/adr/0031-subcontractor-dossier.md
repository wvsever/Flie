# ADR 0031 — A subcontractor and posted-worker dossier, recorded by hand

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC4](../belgian-construction-plan.md#ticket-bc4). Implemented locally with synthetic data the same day; see the implementation notes below. Register entry: [D-248b86cb-09bc-4dfd-a82e-6ccbfd71e3fd](../decisions-details.md#d-248b86cb-09bc-4dfd-a82e-6ccbfd71e3fd). The amendments of 4 December 2026, including the [supervisor's view of validity on the site page](#amendment-a-supervisors-view-of-validity-on-the-site-page-4-december-2026), were accepted by the owner on 5 December 2026.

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
- **Flemish Region.** A contractor needs a written statement from each direct subcontractor that it employs no illegally staying third-country nationals (Act of 30 April 1999, Flemish art. 12/4, from 1 January 2025); the data list the Flemish Government sets is not read. Corrected on 6 December 2026: that date covers contractors only, and the principal is liable too from 1 January 2026; see [the update of 6 December 2026](#update-6-december-2026-the-principal-and-the-due-diligence-check).

The optional "receipt seen on" day, the company's own report, the subcontractor's statement and a ten-year insurance document kind are proposed in [BC4](../belgian-construction-plan.md#ticket-bc4) and need the owner's acceptance ([legal sources](../legal-sources.md#limosa-programme-act-i-of-27-december-2006)).

## Update, 5 December 2026 (second reading): the Flemish data list

A research note. It records facts and changes no decision; nothing here has been validated by a specialist.

The Flemish government decree of 7 December 2018, arts. 79/1 to 79/3 (art. 79/2 from 1 January 2026, arts. 79/1 and 79/3 from 16 October 2026), lists the data that the update above recorded as not read ([legal sources](../legal-sources.md#flemish-due-diligence-in-the-chain-flemish-government-decree-of-7-december-2018)). The principal is named alongside the contractor and the intermediate contractor; the evidence concerns third-country nationals only; construction is a risk sector only for works under the declaration of works (art. 30bis, § 7, within § 9). How a contractor learns which workers are third-country nationals without asking anyone's nationality, which this ADR does not record, is unknown. A checklist recorded as dates, never documents, is proposed in [BC4](../belgian-construction-plan.md#ticket-bc4) and awaits the owner.

## Update, 5 December 2026 (third reading): who is liable, from when, and what to keep

A research note. It records facts and changes no decision; nothing here has been validated by a specialist. Accepted as a note by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the five-year keeping default below sets how long documents about people are kept, so it stays the owner's decision when the checklist is built.

Accepted by the project owner on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)) as an AI reading, not legal validation.

The Flemish government decisions of 26 April 2024, 28 November 2025 and 4 September 2026 and the vlaanderen.be guidance page are read ([legal sources](../legal-sources.md#flemish-chain-liability-read-5-december-2026-third-reading)).

- **Start date unresolved.** The update above says the written statement is needed from 1 January 2025, following a Justel footnote. The decision of 26 April 2024, art. 2, puts the same article 6 of the decree of 27 October 2023 into force on 1 January 2026. Both dates are past, so the conflict matters only for contracts of 2025; Flie shows both until it is resolved ([open question](../open-questions-details.md#q-f3643870-6cd7-4451-992a-17dfcad015cf)). Settled since: the Flemish government decree of 20 December 2024 moved the start to **1 January 2026**.
- **The principal and private customers.** The version of art. 12/4 that Justel calls future is in force: it names the principal from 1 January 2026, exempts a private customer unless it had prior knowledge, and limits due diligence to direct (sub)contractors in risk sectors from 19 July 2026. Construction counts only for works under the declaration of works within its thresholds (decision of 4 September 2026, art. 2), which is what [ADR 0042](0042-declaration-of-works-rule.md) already works out.
- **The passport** is no longer asked for since 16 October 2026 (decision of 4 September 2026, art. 1).
- **Keeping.** The guidance advises keeping the documents five years after the cooperation; the Act allows at most ten. A dates-only checklist would follow five years by default.
- **Advice, not duty.** The guidance calls due diligence "niet verplicht, maar wordt sterk aangeraden", which matches [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681). How a contractor learns which workers are third-country nationals stays open: the guidance leaves it to the subcontractor's statement.

The checklist derived from facts already recorded is part of [BC4](../belgian-construction-plan.md#ticket-bc4), accepted by the owner on 6 December 2026 and not built.

## Update, 6 December 2026: the principal and the due-diligence check

A correction to the two updates above, from the saved copies ([analysis](../legal-analysis-2026-12-05.md#flemish-foreign-workers-in-the-chain), [legal sources](../legal-sources.md#third-country-nationals-in-the-chain-act-of-30-april-1999-flemish-version)). It is an AI reading, records facts and changes no decision. Nothing here is built.

- **Who is liable, and from when.** Contractors and intermediate contractors are liable for their direct subcontractor from 1 January 2025 according to the Justel footnote (decree of 27 October 2023, art. 6); the Flemish decision of 26 April 2024, art. 2, puts the same art. 6 into force on 1 January 2026, so this date is **not verified** (see the update of 5 December 2026 above and the [open question](../open-questions-details.md#q-f3643870-6cd7-4451-992a-17dfcad015cf)). From 1 January 2026 the principal (*opdrachtgever*) is liable like a contractor for its direct contractor (Flemish art. 12/4, § 1, of the Act of 30 April 1999, as amended by the decree of 27 June 2025). A natural person who orders works for private purposes only is outside § 1.
- **The written statement.** Every principal, contractor and intermediate contractor needs a written statement from each direct contractor or subcontractor, whatever the sector.
- **Due diligence.** The check applies only where the direct contractor or subcontractor is in a risk sector, and at its appointment (government decree of 7 December 2018, arts. 79/1 to 79/3). Since 16 October 2026 the evidence list has no passport, and risk sector 1° is limited to works subject to the declaration of works (art. 79/3, 1°, citing art. 30bis, § 7).
- **A missing answer.** When the data is still missing after a request, the principal, contractor or intermediate contractor reports it immediately through the electronic desk of the Flemish Social Inspection (art. 12/4, § 1; art. 79/2). *6 December 2026, third reading:* the desk page that the Flemish chain-liability page points to is now saved (`vsi-reporting-desk`, **not law**). It is a general complaint form for Flemish work and social-economy measures, not a chain-liability form: it asks for a description, the place and the date of the facts and the reporter's first name, name and e-mail, with an optional attachment. It names neither art. 79/2 nor art. 12/4 and promises no receipt, only that the department will report the result. Proposed, not built: the "reported" date stays hand-entered, and a frontend hint could say to name the subcontractor and the missing data in the description and to keep a copy of what was sent ([third reading](../legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved)).
- **Penalty and retention.** Six months to three years and a fine of €600 to €6,000, or one of the two, multiplied per foreign national up to a hundred times. The data may be kept at most ten years after the appointment ends.

**What the ticket should do.** Per direct contract on a Flemish project, [BC4](../belgian-construction-plan.md#ticket-bc4) would hold a date for "statement received" and, where the risk-sector test applies, dates for "asked", "complete" and "reported". They show as open questions, never as a block. There is no passport field and no document. This is proposed and awaits the owner.

## Amendment: a supervisor's view of validity on the site page (4 December 2026)

Status: proposed on 4 December 2026, accepted by the project owner on 5 December 2026. Register entry: [D-248b86cb-09bc-4dfd-a82e-6ccbfd71e3fd](../decisions-details.md#d-248b86cb-09bc-4dfd-a82e-6ccbfd71e3fd). The decision above stays in force except where this section says otherwise.

**Context.** BC4 asks that the dossier exposes no data to unrelated crew, and the first slice kept it for administrators. A supervisor runs the site and is the first to notice who turns up, but cannot see whether the papers recorded for the people there are still valid: `GET /dossier` answers 403. Since the [ADR 0032 amendment](0032-ready-to-start-check.md#amendment-a-supervisors-view-and-a-count-on-the-overview-3-december-2026) a supervisor reads a few dossier entries through the ready-to-start check, but only for the people *planned* today or tomorrow and only the kinds that check uses. Under [ADR 0039](0039-safety-qualifications.md) a supervisor already reads, on the site page, the kind and days of each crew member's safety records. This amendment adds the same kind of view for the dossier. It follows the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that legal features advise and never block. It adds no rule: nothing in it depends on the RSVZ, the RSZ, tax withholding, Limosa or posting law, and what is required stays unknown.

**Decision.**

- **Where.** A **Papers on file** section on the site page, for a site the supervisor supervises today. It loads with the site page, which is already loaded lazily, so the first download does not change. No new navigation entry, because the section belongs to the site page (AGENTS.md); no Overview count.
- **One read, `GET /worksites/:id/dossier`.** Administrators may read it for any site; a supervisor only for a site they supervise today according to their own assignments, the same rule as `GET /worksites/:id/safety`; another site and an unknown id answer 404, workers 403. Nothing in the request widens the scope.
- **Whom it covers.** The site's crew: each worker with an assignment at the site that has not ended before today (the crew rule of ADR 0039), and the employer of each crew member's engagement that covers today. Workers and employers that are archived or inactive are left out. No one else's entries are read, and no project chain, other sites or onward subcontracting are shown.
- **What it returns, and nothing more.** Per crew worker: the name, the employer's name and how they are engaged today (*not recorded*, *employed in Belgium*, *posted to Belgium* or *exempt according to the adviser*, never the adviser's reason), or that no engagement covers today. Per current document of a crew worker or of their employer: the kind, the name of a qualification or of an *other* document, and the first and last day. Never the reference, the issuing country, the note, who checked it or when, or a withdrawn document. Work permits are included as kind and days only, because a supervisor should know that one has ended before the person works; they are not part of the ready-to-start check's narrower read.
- **Worked out in the browser.** The section uses the Dossier page's own functions for *valid*, *ends within 30 days*, *ended* and *not yet valid*, from the company's today, and says *not recorded* for a worker kind with no current entry, never *missing* or *required*. A posted worker with no current Limosa or A1 entry is shown as a question to take to the office, not as a breach. The section says once that the office keeps the dossier and that references and copies are not shown here. Nothing links to the Dossier page.
- **No writes, no rule, no service.** Supervisors change nothing. Nothing is sent, nothing is checked with Limosa, the Crossroads Bank for Enterprises or any other service, and no compliance rule or the ready-to-start check reads anything new. Reads are not audited, as with the other read-only views.
- **Cost.** A fixed number of D1 queries per request (the site, the supervisor's sites, the crew's assignments, their engagements and one query for the documents of the crew and their employers), bounded by the crew size and the 20-document limit per worker and employer. No migration, no index, no scheduled work, well within the free tier.

**Consequences.** One application function and route, one store query for documents by worker and employer ids, an OpenAPI path, a section on the site page with screens in English, Dutch and French, a [privacy inventory](../privacy-inventory.md) line for what a supervisor now reads, demo data in which the demo supervisor's site has a posted worker whose A1 ends next week and an employer whose insurance has ended, a step in the [demo guide](../demo-guide.md), unit tests for the section's statuses, and API tests for a worker, a supervisor of another site, an unknown site, a worker whose assignment ended, another crew's employer, an archived employer and an answer that must never contain a reference, country, note, checker or withdrawn document. A browser test covers the section at 320 CSS pixels, by keyboard and in all three languages.

**Alternatives considered.** A **Dossier** entry in the supervisor's menu covering all their sites at once: a supervisor has four tabs, so a fifth fits the tab bar, but it adds a route and a menu entry to the first download, which has under a kilobyte left, and repeats each person per site. Widening `GET /ready-check`: it only covers planned shifts on two days and is shaped for the check. Leaving work permits out: more cautious, since a work permit hints that a person is not from the EU, but a supervisor would then not learn that a permit has ended.

**Not in this slice.** References, copies, notes or who checked; any change by a supervisor; a count or reminder for supervisors, and reminders by e-mail; KBO working partners and helpers; Dimona references; a worker's view of their own documents (they have them in their personal data export).

### Implementation notes (5 December 2026)

Built locally with synthetic data. Where the build differs in detail from the amendment, as accepted:

- **The engagement shown** is the one that covers today, or else the earliest that starts within the next 30 days, so that a person assigned ahead of their first day is not shown as having no engagement; the page then says when it starts and works out the posted question from that day, as the Dossier page does.
- **An archived employer** is still named on its worker's row, but its papers are not read or shown.
- **The section** also tells the supervisor to ask the office to record or correct a paper, and names the day validity is worked out for. A worker kind with no entry is listed once per person as *Not recorded*.
- **The read** reads the crew's workers, their engagements and those engagements' employers by id, one query each, and the documents in one more, with the ids passed as one JSON parameter, so D1's parameter limit does not apply and no list limit can leave a crew member out. The first build read the installation-wide lists of workers, engagements and employers, which stop at 1,000 and 4,000 rows; that was changed on 5 December 2026, with a test that fills an installation past both limits. The first download stays at 298.95 kB; the site page's lazily loaded chunk grew by about 7 kB.

## Amendment, 6 December 2026: onward subcontracting (Fable review)

Accepted by the agent on 6 December 2026. The register now holds the instrument: the Act of 15 May 2024, art. 147, forbids a subcontractor in construction to pass on the whole of its contract or to keep only the coordination. The dossier line names that rule and asks to check that the company carries out part of the work itself; it judges nothing. The posted-worker line says a Limosa declaration is due before the work starts unless an exemption applies; for an A1 it still says to ask an adviser. See the [Fable review](../legal-sources.md#older-readings-6-december-2026).

## Amendment, 23 December 2026: values proposed by the company's agent

Accepted by the project owner with [ADR 0071](0071-company-agents.md). An administrator still records every document. The values may now come from a proposal of the company's own agent, which the administrator checks, corrects and records on **To review**. A proposal is not a dossier document, no copy is stored, and that a person saw the original is ticked by that person only.

## Amendment, 23 December 2026: ten-year insurance and contractor recognition

Accepted by the agent under [D-3387ca1a-0698-488e-9ad2-d585cd0c9594](../decisions-details.md#d-3387ca1a-0698-488e-9ad2-d585cd0c9594), which accepted both document kinds on 6 December 2026, and built locally as the first slice of [BC36](../belgian-construction-plan.md#ticket-bc36) (migration `0105`). Both describe a company, never a worker.

- **`ten-year-insurance`:** the insurer with its company number, the policy number and the days it is valid. The form says when it matters: before works start on a dwelling that needs an architect, the contractor hands the certificate to the client and the architect (Act of 31 May 2017, art. 12, § 1).
- **`recognition`:** the category and class, the register number and the days it is valid, with a last day for a provisional one. On works for a contracting authority each subcontractor meets the recognition rules for its share (royal decree of 14 January 2013, art. 78/1).
- **Every field but the first day is optional.** Flie does not say that a company needs either document, does not check a class against a contract and asks no official service.
- **Where they show:** as every company document, in the dossier, in the count of what ends, and, without the number, on a site's **Papers on file**.
- **An agent neither reads nor proposes them.** [ADR 0071](0071-company-agents.md) was accepted for the earlier kinds: `GET /agent/papers` leaves the new kinds out, and a proposal with one is refused.

The table is rebuilt, because SQLite cannot change a `CHECK` in place. Rolling back needs the earlier table and loses documents of the two new kinds.

Not built here: BC31's comparison of a class with a contract, and the reminder three months before a provisional recognition ends; the dossier's own 30 days apply.

## Amendment, 23 December 2026: the Flemish statement and documents, per direct contract

Accepted by the agent on 23 December 2026 as [D-4ee3c467-462d-4681-9ef7-06ae1665eaee](../decisions-details.md#d-4ee3c467-462d-4681-9ef7-06ae1665eaee), within what the owner accepted in [D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776), and built locally for [BC36](../belgian-construction-plan.md#ticket-bc36) with [BC4](../belgian-construction-plan.md#ticket-bc4) (migration `0142`). An AI reading, not validated by a specialist.

- **Four optional days** on the contract of a company the installation's own company hired directly, in the project's chain ([ADR 0030](0030-project-chain.md)): the written statement received, the documents asked for, complete, and missing ones reported. No day lies in the future, and a report does not precede the request. One tap records today; every day can be changed or cleared.
- **Where it shows.** Only on a project with an active site recorded as in Flanders, only to administrators, on the Sites page.
- **A letter** in Dutch, French or English asks for the statement and, when the office leaves that ticked, for the documents of art. 79/1, by situation. It is made in the browser from the project, its Flemish sites and the contract's first day. Flie sends nothing and does not store it.
- **Text, not a rule.** One explanation says when the statement and the documents are needed (Act of 30 April 1999, Flemish art. 12/4, § 1; Flemish government decree of 7 December 2018, arts. 79/1 to 79/3). Flie does not work out whether a contract needs the documents.
- **Data.** Days only: no document, worker or nationality. They go with the chain when an archived project is deleted. The audit trail says which days are recorded, never the days.

The line on the ready-to-start check is the last amendment below. The Limosa receipt per posted worker is the next amendment.

## Amendment, 23 December 2026: the day the Limosa receipt was seen, as a company choice

The project owner decided on 23 December 2026 that this is a setting of the company's administrator (D-4a2d0403-edbe-44a6-8e69-02d820db58e1). The agent accepted the details below, and it is built locally for [BC36](../belgian-construction-plan.md#ticket-bc36) with [BC4](../belgian-construction-plan.md#ticket-bc4) (migration `0146`). An AI reading, not validated by a specialist.

- **Off by default.** The card **Limosa receipt seen** on [Company choices](0045-company-choices.md#amendment-the-limosa-receipt-seen-23-december-2026) says what is recorded, about whom and who is affected. While it is off, the server refuses a new day and leaves stored days out of every screen's answer. Switching it off deletes nothing.
- **One day per engagement recorded as posted**, in the dossier, by administrators: one tap records today, and the day can be changed or cleared. Never a day to come, the receipt, its number or a copy.
- **What it changes.** A recorded day answers the Limosa question in the dossier, on the ready-to-start check and in a site's **Papers on file**, also for the site's supervisor, whose browser receives the day. The A1 question stays. When a recorded Limosa declaration ended on or after that day, the question returns, because the worker needs a new declaration (Programme Act (I) of 27 December 2006, art. 139).
- **Advice only.** It blocks nothing, sends nothing and is not a statement that a declaration exists. The duty to report a worker who cannot show the receipt (art. 141) stays as the texts describe it.
- **Data.** The day is cleared when the engagement is no longer recorded as posted, is in the person's data export, goes with erasure and with the engagement under ended-record retention. The audit trail names the change, never the day.

## Amendment, 23 December 2026: the Flemish chain check, as a company choice

Accepted by the project owner on 23 December 2026 ([D-c2b7f0d4-5e19-4a86-b3f1-8d60e7a4c915](../decisions-details.md#d-c2b7f0d4-5e19-4a86-b3f1-8d60e7a4c915)), as [D-9adaa761-e128-4acb-9d71-4ce982a5802a](../decisions-details.md#d-9adaa761-e128-4acb-9d71-4ce982a5802a) asks for each regional rule, and it is built locally for [BC36](../belgian-construction-plan.md#ticket-bc36) with [BC4](../belgian-construction-plan.md#ticket-bc4) (migration `0148`). An AI reading, not validated by a specialist.

- **Off by default.** The card **Flemish subcontractors: statement and documents** on [Company choices](0045-company-choices.md#amendment-the-flemish-chain-check-23-december-2026) switches it on. While it is off, the server does not work it out or return it.
- **Which companies.** Those the installation's own company hired directly, on the project of a site recorded as in Flanders with work planned that day, whose recorded contract period covers the day. A period with no start or no end counts as covering it.
- **What it asks.** The written statement, when no day of receipt is recorded, whatever the site's declaration of works (Act of 30 April 1999, Flemish art. 12/4, § 1). The documents, when neither "complete" nor "reported" has a day, only where Flie works out that the site's [declaration of works](0042-declaration-of-works-rule.md) is required (Flemish government decree of 7 December 2018, arts. 79/1 to 79/3; art. 79/3, 1° follows that declaration). Where that is unknown, the documents are not mentioned.
- **How it shows.** One open question per company, never a gap, with its source, "not validated by a specialist" and a link to the Sites page. It blocks nothing. The site leaves the list of ready sites, as with every open question.
- **Who sees it.** Administrators only, as with the chain itself. Nothing new is recorded.
- **Effective dates and saved texts:** [REG-780d9ef1-f339-41fe-8732-1c158757b304](../regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304) and [legal sources](../legal-sources.md#flemish-due-diligence-in-the-chain-flemish-government-decree-of-7-december-2018).

## Amendment, 24 December 2026: work permits warn earlier

A work permit counts as ending from 120 days before its last day, instead of 30. The dossier then names the day two months before the end: Flanders asks for the renewal at the latest two months before (one month for seasonal work, Flemish Government decree of 7 December 2018), and so does Wallonia (decree of 16 May 2019, art. 45, one month for one group in art. 74; read online on 24 December 2026, not saved). No time limit for Brussels was found, and the page says so. The office's choice of region is not recorded, so Flie shows one day for all and refuses nothing. Accepted by the agent; not validated by a specialist.

## Amendment, 24 December 2026: the statement on wages due, per direct contract

Accepted by the agent and built locally for [BC36](../belgian-construction-plan.md#ticket-bc36) (migration `0156`). An AI reading, not validated by a specialist.

- **Why.** For activities in construction, whoever entrusts works to a contractor is jointly liable for the wages that contractor owes its workers for those works, unless both signed a written statement (Wage Protection Act of 12 April 1965, art. 35/6/3, §§ 1 and 2). The statement gives the address of the federal employment service's website on wages due, and the contractor confirms that it pays and will pay them.
- **Where.** A block under **Chain of companies** names each company the own company hired itself, in every region, and counts those with no signed statement recorded. Companies further down are left out: art. 35/6/3 reaches the direct contract only.
- **The text** is printed in Dutch, French or English for both to sign. It names `www.minimumlonen.be`, the site the federal employment service gives for this statement (read on 24 December 2026). Flie sends and stores no text. A clause in the contract may do the same; the office can record its day here too.
- **Data.** The day both signed, never in the future, and where the statement is kept (40 characters). No worker, wage or copy. Administrators only. The audit trail says that a day is recorded, never the day.
- **What it says about its limits.** Liability returns for work done from 14 working days after the company learns that wages are not fully paid. Flie does not decide whether works fall under art. 35/6/1, and knows of no unpaid wage. No text read says whether Saturday counts, so no date is worked out here.

## Amendment, 24 December 2026: a posting that passes twelve months

Accepted by the agent and built locally for [BC36](../belgian-construction-plan.md#ticket-bc36), without a migration. An AI reading, not validated by a lawyer.

- **The rule.** After twelve months of posting in Belgium the posting employer owes more Belgian terms, or after eighteen when it sent a reasoned notice before the twelfth month ended (Act of 5 March 2002, art. 5, § 2, `posting-act-2002`).
- **What shows.** From 90 days before the thirteenth month, a posted worker's part of the dossier names the last day for that notice and both days, and suggests asking the posting employer. After that day it says that the posting passed twelve months. The 90 days are Flie's choice.
- **What Flie does not know.** It counts from the engagement's start. An earlier posting, and the months of a posted worker who was replaced for the same task at the same place, count too; the page says so. Whether a notice was sent is not recorded.

## Amendment, 26 December 2026: encrypted lines in the dossier

While the company switches them on, the dossier also shows a Dimona reference and a permit's renewal per engagement ([ADR 0202](0202-papers-beside-an-engagement.md)), and working partners, helpers and contact persons per company ([ADR 0203](0203-people-at-a-company.md)). The documents of this ADR do not change.

## Amendment, 26 December 2026: work permits are encrypted

A work permit is stored encrypted in a table of its own and can be removed, not only withdrawn ([ADR 0209](0209-encrypted-work-permits.md)). It never becomes another kind of document, or the other way round. The dossier's other documents do not change.
