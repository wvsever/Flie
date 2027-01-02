# ADR 0045 — Company choices: the administrator answers what the law leaves open

Status: accepted by the project owner on 6 December 2026 ("I cannot decide for the construction company. Can we add a configuration page where the administrator can configure these questions"; and for invoices, "Flie can be the invoice archive if the company wants this"), and built locally with synthetic data. Register entry: [D-b0225e02-f75a-4b79-926b-7bbb27b191fe](../decisions-details.md#d-b0225e02-f75a-4b79-926b-7bbb27b191fe). Feature: [FEAT-90cdee2e-66ac-4ffd-8d52-366fd6c1b08b](../feature-details.md#feat-90cdee2e-66ac-4ffd-8d52-366fd6c1b08b). Nothing here is legal advice or validated by a specialist.

## Context

The [open questions analysis of 5 December 2026](../open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner) put fifteen decisions to the project owner as items 52 to 66 of [decisions awaiting the owner](../owner-decisions.md#3-decisions-from-the-open-questions-analysis). The law reading of 6 December 2026 found that several of them are not settled by any saved text and differ per company: who counts as "one single subcontractor", how agency and posted workers' official attendance is registered, how long a withholding check is kept and whether it needs evidence, how long receipts are kept, whether agency workers appear in the payroll file, and whether Flie is the company's invoice archive. Only the company, with its accountant, social secretariat, RSZ or lawyer, can answer them. The owner cannot answer them for every company.

The other items are about Flie's own wording or its installation guide (53, 54, 56, 60's location part, 62, 64, 65, 66) and stay with the owner.

## Decision

- **Company choices versus project choices.** A question the law leaves open and whose answer differs per company is a *company choice*: the administrator answers it on **Settings → Company choices**. A question about Flie's own text, rule catalogue or install guide is a *project choice* and stays with the owner.
- **Defaults are the careful reading.** Every choice starts on the reading that keeps the company safest where the texts are open, marked "default" on the page: count subcontractors at every level; register agency and posted workers in RSZ's own service; keep withholding checks seven years, evidence optional; keep receipts seven years; leave agency workers out of the payroll file; Flie is not the invoice archive.
- **Choices advise and never block.** A choice changes Flie's advice, wording and defaults. No check reads a choice to refuse a user's action ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). The one integrity effect is the invoice archive, which the company switches on itself: it keeps files longer, it never refuses a person's work.
- **Each card** says the question in plain words, what the saved law says with its article, the options with the default marked, who can answer it for the company, and when it last changed and by whom.
- **Storage.** One row in `company_choices` (migration 0071), for the installation; no tenant id. Each card records when it last changed and the member who changed it; every save is audited as `company-choices.update` with the cards it changed. `GET /company-choices` for administrators and supervisors (supervisors without names); `PUT` for administrators, validated, versioned (`409 stale-version`) and idempotent: the values already stored answer the stored choices without a write. Workers are refused.
- **Choices that already had a home are shown, not duplicated.** Receipt retention (Settings → Record retention) and agency workers in the payroll file (Settings → Payroll file) appear as cards with their current value, the law, who can answer, and a link.

### The choices and how each is wired

1. **"One single subcontractor" (item 52).** `every-level` (default) or `direct-only`. Version 3 of the declaration of works, from 6 December 2026, reads it: one direct subcontractor with subcontractors of its own below €5,000, which version 2 kept unknown, is required when counting every level (`subcontractors-every-level`); counting direct subcontractors only, it is one, and where that leaves the works exempt the reason `below-threshold-direct-only` names the careful reading once. With only the project's levels recorded, two levels are required at every level; one level stays unknown either way. The choice is part of a kept evaluation's inputs, so a kept record goes stale when it changes. Version 2 keeps the days before.
2. **Agency and posted workers' official attendance (item 55).** `rsz-service` (default) or `flie`. Nothing in Flie decides this today and no statutory payload is invented: the choice is shown as advice on the official attendance page.
3. **Withholding checks (item 58).** Years 1 to 30, 7 by default, and evidence `optional` (default) or `every-check`. With `every-check`, the check form reminds the person when the evidence field is empty; the check is saved all the same. Since 6 December 2026 the nightly retention run deletes checks once the chosen years have passed ([implementation note below](#implementation-note-withholding-checks-deleted-after-the-chosen-years-6-december-2026)).
4. **Receipts (item 59).** Shown with a link; the card adds that seven years matches VAT Code art. 60 and Economic Law Code art. III.86 since the Act of 18 December 2025, and that 15 or 25 years apply only to VAT on the company's own buildings.
5. **Agency workers in the payroll file (item 61).** Shown with a link; the card adds that leaving them out of the file does not mean not reporting the hours to the agency (Act of 24 July 1987, arts. 17 and 19).
6. **Invoice archive (item 60).** Off by default: Flie holds working copies. On: the invoice files Flie stores are kept seven years from 1 January after the invoice date (VAT Code art. 60). The only invoice files Flie stores today are approved expense receipts; agency invoices and withholding checks hold references, never files. Each approved receipt gets `archive_until`, 31 December of the seventh year after the year it was paid, when the archive is switched on or when it is approved while it is on. Until that day the nightly retention run does not delete it and erasing its submitter keeps its image and SHA-256 (already recorded at upload since migration 0047), clearing only the note. No user action deletes a receipt, so there is nothing to refuse. Switching the archive off later changes no date already set. The card says that a scan of a paper invoice is a faithful copy only through a qualified electronic archiving service, which Flie is not, so paper originals must still be kept, and that the storage location was chosen when the Cloudflare account was created ([company deployment guide](../company-deployment.md)).

### Not built here

- **Item 57**, optional regional permit fields (permit copy on site, siting marked by the municipality) per company: a site permit already records "start letter sent on" (migration 0069); the two other fields and their on/off switches need a site-permit change and are a follow-up.
- **Item 63**, the shared phone: foreman crew entry (C1) does not exist in the code, so there is nothing to switch. Follow-up once C1 exists.
- **An export of all invoices for a period** for an inspector's request: built on 6 December 2026, see [Implementation note: invoices for a period](#implementation-note-invoices-for-a-period-6-december-2026).

## Consequences

- **Migration 0071:** the `company_choices` table and `expense_receipts.archive_until`.
- **API:** `GET` and `PUT /company-choices`; the compliance overview, the person's duties and kept evaluations read the counting choice.
- **Screens:** the Company choices page, a lazy route under Settings, in English, Dutch and French; advice on the withholding checks and official attendance pages; two new reasons on the Obligations card.
- **Demo data:** the demo company asks for evidence on every withholding check and keeps checks ten years, and keeps the worker's receipt form short (supplier and invoice number off).
- **Tests:** domain tests for the choices and version 3; API tests for roles, validation, versions, replay, audit and the invoice archive's retention; Angular tests for the page and the withholding reminder; browser tests for the page on a phone and a laptop, with the keyboard and an accessibility scan, and for reaching it from Settings.

## Implementation note: withholding checks deleted after the chosen years (6 December 2026)

Built locally with synthetic data; it closes the follow-up of choice 3 above. It applies the years the company chose and adds no new choice. Nothing here is legal advice: no text sets a retention period for these checks ([reading of 6 December 2026](../open-questions-analysis-2026-12-06.md#withholding-checks-freshness-evidence-and-retention)).

- **Where.** The nightly retention run ([ADR 0012](0012-record-retention.md)), in the same sweep as plans, work orders and trips, with its limits: at most 100 checks a night, oldest first, each with its audit events in one batch; a backlog drains over several nights; a second run deletes nothing more. A night that deleted time records skips the sweep, as before, and a night that deleted checks makes ended records wait, like plans and trips do.
- **How the years are counted: to 31 December.** ADR 0012 has two conventions: the same calendar day for internal records (plans, work orders, trips), and the end of a year for documents kept seven years ("never from the document's date"), which receipts and the invoice archive follow. The seven-year default stands on the bookkeeping period, so checks follow the end-of-year convention: a check is kept until 31 December of the year that many years after the company day it was consulted (`checked_at` in the company's time zone), and deleted from 1 January after. With seven years a check of any day of 2026 goes on the first night of 2034. Pure functions `checkKeptUntil`, `checkCutoffDay` and `checkPastPeriod` in `domain/withholding-checks.ts`.
- **Always on.** Unlike the periods under Record retention, the withholding years always have a value: 7 without a saved choice. The sweep therefore runs on an installation with no other period set, and the `retention.records-sweep` audit event is written on such a night only when it deleted a check. Its counts gain `withholdingChecks` (`checks`, `auditEvents`) and `years.withholdingCheckYears`; no identifier, company number or name.
- **What is kept past the years.** Nothing refers to a check: there is no payments table and no evidence file (the evidence is a reference text, [ADR 0041](0041-counterparty-withholding-checks.md)), so no foreign key and no R2 object is involved. A check refers to a project (optional) and to the member who recorded it; both stay, and the project goes later under ended-record retention once no check names it. The one safe rule kept: **the latest check of a company is kept while it names a project that is still active**, the contract the consultation justified (Act of 27 June 1969, art. 12 § 4, from 1 January 2027). Once that project is archived it goes at the next run. The page's latest check never changes otherwise: every earlier check of the company is older, so past its period too, and a company whose every check went shows as **Unknown**, which is what a check that old would say anyway.
- **Takes effect at the next run, and the card says so.** Saving the years writes only the choice; the next nightly run reads it. Under the years, the card says how checks are counted and, for the number typed, how many checks the next nightly cleanup would delete and from which year, and that saving deletes nothing by itself. The count comes from `GET /withholding-check-retention` (administrators only; nothing written): the company's day, the stored years, and one count per number of years from 1 to 30 in one read, so the browser shows the count for any number typed without asking again. A supervisor, who reads the page without names, gets no count.
- **Migration 0072** adds an index on `withholding_checks (checked_at)`, so the sweep reads only the oldest checks however many the company keeps.
- **Erasure and personal data export** are unchanged. Erasing a member keeps their row under a new name, so their checks still refer to it and go after their years like any other. A person's export never held checks (company finance, not about the member).
- **Demo data:** the facade company has a check from nine years ago, kept under the demo's ten years; typing eight on the card shows that the next cleanup would delete it. The hosted demo is reset each night instead of running retention.
- **Tests:** domain (`withholding-checks.test.ts`: the year-end rule, the boundary on 31 December and 1 January, years lowered and raised); worker (`withholding-retention-api.test.ts`: the default seven years with audit events, the boundary day across midnight in the company's time zone, the years changed on Company choices at the next run, the latest check of an active project kept and deleted once archived, 100 a night, repeat-safe, an erased member's checks, the preview's counts and roles); Angular (`company-choices.spec.ts`: the rule, the count as the years are typed, no count when refused); browser (`company-choices.spec.ts`, `demo-guide.demo.ts`).

## Implementation note: years for payments recorded by hand (23 December 2026)

A card of its own, **Payments to companies: how long they are kept**, holds `paymentYears` (1 to 30, 7 by default), decided by the owner with the [ADR 0053 amendment](0053-advice-before-a-payment.md#as-built-23-december-2026). It works like the years for checks and is separate from them. The note above that nothing refers to a check no longer holds: a payment names the check it relies on, and that check is kept while the payment is.

## Implementation note: invoices for a period (6 December 2026)

VAT Code art. 60 § 2 ([saved text](../../legal-sources/vat-code-art-60.html)) asks that invoices be produced "op ieder verzoek en zonder onnodig uitstel", and § 5 that their origin, content and legibility stay guaranteed. The follow-up above is built, locally and with synthetic data:

- **Who and where.** Administrators only, at **Settings → Company choices → Invoices for a period** (`/settings/invoices`, a lazily loaded administrator route), linked from the invoice archive card and from **Expense receipts to review** beside the accountant's CSV. It works whether the archive is on or off: it exports what Flie holds, and the page says which way the archive stands and that only with it on are receipts kept for the legal period.
- **Server.** `GET /expense-receipts/invoices?from&to[&afterDay&afterId]` lists the approved receipts paid between the two days (at most 366 days), by day and id, 200 a page, each with the SHA-256 recorded at upload (since migration 0047), its file's type and size, `archive_until`, who paid, category, amount, site and project, and the period's count and bytes. Rejected and waiting receipts are not the company's invoices and are not listed. Supervisors and employees get 403; customers' sessions are not staff sessions (401). The first page, the one without a cursor, writes one audit event `invoices.export` on resource type `invoice-export` with the period and the count and nothing else; it is a company event, kept like other exports. The files come through the existing image route, whose access an administrator already has; reads are not rate limited and nothing is stored, so the storage budget is untouched.
- **Browser.** The page fetches every page, then each file four at a time, computes its SHA-256 with the Web Crypto API and compares it with the recorded one. It builds the zip on the device with a small stored (uncompressed) ZIP writer in TypeScript (`frontend/src/app/shared/zip.ts`, no dependency), so each file in the zip is byte for byte the stored one: `index.csv` and `invoices/<date paid>_<receipt id>.<jpg|png|webp>`. The index has one line per invoice: date paid, who paid (the worker; Flie records no supplier or invoice number), worker reference, category, amount, project, site, receipt id, file name, SHA-256 recorded, SHA-256 now, `match` (`yes` only when both are there and equal) and `problem` (`hash-mismatch`, `file-missing`, `no-file-kept`, `no-hash-recorded`), and `archive_until`. A file whose hash differs is still put in the zip. Every line that does not match is also listed on screen in an alert; nothing is hidden. A period whose files exceed 500 MB is refused on the device with a request to choose a shorter one.
- **Not done.** Flie is not a qualified electronic archiving service, so the zip does not make a photo of a paper invoice a legal copy. (A supplier name and invoice number were not recorded on a receipt when this was built; they are since 6 December 2026, see the next note.)

## Implementation note: supplier and invoice number (6 December 2026)

Built locally with synthetic data with the [ADR 0037 amendment of 6 December 2026](0037-expense-receipts.md#proposed-amendment-supplier-and-invoice-number-on-a-receipt-6-december-2026), which records the two optional fields.

- **Index and screen.** `index.csv` gains two last columns, `supplierName` and `invoiceNumber`, empty when nobody typed them; the columns before them keep their place. After an export the page lists every invoice of the export on screen with the day paid, who paid, the amount, the supplier and the invoice number, beside the problems it already named.
- **A seventh choice: Receipts: supplier and invoice number from workers.** Off by default: the worker's receipt form stays as it was and the office fills both in at approval. On: the worker's form shows both, optional, never required. It applies the owner's rule [D-202fa24b-790d-4354-9839-317ad5d5c98f](../decisions-details.md#d-202fa24b-790d-4354-9839-317ad5d5c98f) that a worker's screens stay simple and that extra fields for workers are off by default and switched on by the administrator. Migration 0073 adds `company_choices.worker_invoice_fields` (0 or 1, default 0) with its change stamp; `GET` and `PUT /company-choices` carry `workerInvoiceFields`, versioned and audited like the others. A `PUT` without the field, from a page saved before it existed, keeps the stored value. The worker's phone reads the choice from `GET /expense-receipts/sites` (`askInvoiceFields`), which it already keeps for offline use, so workers never read the company's choices. The server accepts the two fields from a phone whatever the choice, so a phone with the choice cached on never fails.

## Amendment: what a worker's phone shows (6 December 2026)

Accepted by the project owner on 6 December 2026 from a review of the worker's screens ([D-04c1984a-dd08-4bad-bc78-7ce523cd99e0](../decisions-details.md#d-04c1984a-dd08-4bad-bc78-7ce523cd99e0)), applying the rule [D-202fa24b-790d-4354-9839-317ad5d5c98f](../decisions-details.md#d-202fa24b-790d-4354-9839-317ad5d5c98f) that a worker's screens stay simple. Built locally with synthetic data.

**Context.** A worker (employee role) has only Today. Checking in and out was already one tap without scrolling, but Today was about four phone screens long (a demo worker measured 3,222 px at 390×844) and no setting switched any worker card off. The goal is about two screens for a typical worker.

**Decision: six choices on one card, "What a worker's phone shows", each off by default.**

1. **Workers hand in expense receipts.** Off: Today has no Expenses card, so no link to `/expense-receipts`, and that page offers a worker no new receipt. While a worker has receipts waiting on the phone, waiting for a decision or rejected, the card stays, and a rejected receipt can still be corrected and sent again: nothing handed in is lost.
2. **Workers ask for time off in Flie.** Off: no ask form. Open requests, and decided ones whose last day is in the last 60 days, stay visible (a pending one can still be cancelled); with none, the card is hidden.
3. **Workers see and record snags.** Off: no snag card on a worker's Today. On: one button per today's site, with its count of open snags, or **Record snag** where none is open. The office's and supervisors' snag pages and their Today are unchanged.
4. **Drivers record trips on the phone.** Off: no mileage card, so no link to `/trips`, even with a vehicle assigned. The worker's Trips page also loses its CSV download in every case (their personal data export holds their trips); supervisors and administrators keep it.
5. **Workers book material on work orders.** Off: no material booking on the worker's work orders.
6. **Customer signs on the worker's phone.** Off: no customer-signature step on the worker's work orders. Photos and Start and Mark complete stay.

(A seventh choice, the driver's note on the mileage card, was added on 23 December 2026: [ADR 0049 amendment](0049-vehicle-papers.md#amendment-23-december-2026-the-drivers-note).)

Supervisors and administrators keep every card on their own Today. Migration 0074 adds `worker_expense_receipts`, `worker_time_off`, `worker_snags`, `worker_trips`, `worker_materials` and `worker_signature` (0 or 1, default 0) to `company_choices`, with one change stamp for the card (`worker_screens_changed_at`, `_by`). `GET` and `PUT /company-choices` carry the six values (`workerExpenseReceipts` to `workerSignature`) and the card `workerScreens` in `changes`; a save is versioned and audited with the six values, and a `PUT` without them, from an older page, keeps the stored values.

**How the phone learns them.** Workers are refused the company choices, so `GET /me/day`, which the phone already keeps for offline use, carries `workerScreens` (the six values), `receiptsToFollow` (the reader's own receipts waiting for a decision or rejected) and `openSnags` (open snags per today's site, only while the snags choice is on). A copy cached before these fields existed reads as all off.

**The choices are UI only.** No route reads them to refuse anything: a receipt, trip, time-off request or snag that a phone queued while a choice was on is accepted when it arrives with the choice off, and a resend stays a replay. The server's own checks (assignment, role, version, idempotency) are unchanged. Hiding is not forbidding; forbidding would lose work already done on a phone.

**Also on Today, show only when there is something to show** (no choice needed):

- Work orders: no card without an order, a refusal or a notice (no "No work orders for today").
- Safety qualifications: only those ending within 30 days or ended, leaving out an ended one that a newer record of the same kind replaced; the personal data export holds the full list.
- **Hand in this week**: only once the day has recorded hours and the worker is not working, from the worker's last planned day of the week (Friday without a plan) until the week is handed in; it sits under the day's hours, never before checking in. `GET /me/time` carries `handIn` (Monday, last planned day from the latest published revision, and the week's state); the phone decides, and handing in is checked on the server as before.
- Crew messages: the language picker only when a message has another language version. Messages themselves stay (safety; Welfare Act art. 5, royal decree of 25 January 2001).
- Site permits: one line per permit (kind, until when, the first line of its conditions), details on tap; the note that the screen is not the permit stays.
- Plan, on a worker's Today: no revision line, the next three shifts with **Show all**, and company days off of the next six weeks; the change notice stays.
- **My duties today** and the official registration card come directly under the working-time card (registering at the moment itself is a duty from 1 January 2027).

**Fixes.** The Connection row followed only its first check: it now follows the browser's offline and online events and shows only while offline or while the service cannot be reached. The footer "Development build with synthetic data only." shows only on a development installation or a demo (`GET /auth/methods`: `development` or `demo`). Offline, the time card no longer shows "Planned today" for the site of a start that still waits on the phone.

**Measured** (demo worker Dries Aerts, 390×844, Today at rest): 3,222 px before; 2,797 px with the demo's choices on; 2,141 px with the defaults. A worker with nothing extra (Wim Hermans): 2,181 px before, 1,445 px with the defaults. Check-in stays one tap, on the first screen, at the same place whatever the choices. Evidence: [EV-f3b374f7-a18e-45e9-a0f0-f0606c670f43](../test-and-release-evidence-details.md#ev-f3b374f7-a18e-45e9-a0f0-f0606c670f43).

**Locked in by a browser test.** `tests/e2e/worker-today-bare.spec.ts` opens Today as a worker who has only published shifts (nothing else, all six choices off) and compares the page's top-level sections by accessible name with an exact list: **Working time** and **Your plan**, under the greeting and date. A new card fails it with a message to put the card behind a company choice or a data condition. It also checks the plan's three shifts and **Show all**, no connection line, the development footer (the browser tests run a development build), an Axe scan, and at 390×844 and 360×640 that Start work is fully on the first screen, that checking in and out are one tap each, that Stop work's top equals Start work's top (within 1 px), that on a break Resume and Stop stay at that top, and that Start comes back to the same place after checking out.

**The buttons first (owner decision of 6 December 2026).** The test first found Stop work 48 px higher than Start work: while off, **Change site** wrapped under the site name as its own 44 px line on a phone, and the working state has no such line. The owner chose to put the main buttons (Start work; or Break or Resume beside Stop work) directly under the status line, above the site name, its address, **Change site** or **Choose the site**, **Planned today** and the CIaO link, so nothing whose height varies sits above them. The notices (an action waiting on the phone with **Send now**, a refused action, a missing device store) and the site chooser already came after these, and the day's hours and **Hand in this week** after the notices. Reading and Tab order follow the same order: status, action, where. Measured at both sizes: Start and Stop at 281 px from the top (before: Start 399 px, Stop 351 px); page height unchanged.

**Demo data.** The demo company switches all six on, so the public demo shows them in use; the demo guide says a new installation has them off.

*Added on 23 December 2026:* a seventh choice on this card, **Workers see a first-aid card** (`workerFirstAid`, migration 0110), off by default. Unlike the six, supervisors and administrators see that card only while the choice is on ([ADR 0065 amendment](0065-welcome-record.md#amendment-23-december-2026-the-first-aid-card)).

## Amendment: the notice count of economic unemployment (16 December 2026)

Accepted by the agent on 16 December 2026 with [ADR 0064's amendment](0064-economic-unemployment-pc124.md#amendment-part-a-as-built-and-the-notice-count-16-december-2026). A seventh card asks which count of "vier werkdagen" the company applies to the notice of a full economic-unemployment suspension in PC 124: no legal instrument defines the working day, so its default is *unknown* (not a careful reading, unlike the other cards), and the RVA's leaflet E21 (Monday to Saturday) and the Monday-to-Friday reading are offered as the company's own value ([D-047877e9-2593-41f5-8123-bc55b8264a28](../decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28), [Q-815241d0-7ca9-43fa-af7e-952bc450058d](../open-questions-details.md#q-815241d0-7ca9-43fa-af7e-952bc450058d)). The card also records, optionally, on whose advice, as a kind of adviser and never a person's name. Migration 0098 adds `economic_notice_count`, `economic_notice_advice` and the card's change stamp; the save is audited like the others, and a body without the two fields keeps the stored values. The value changes the economic-unemployment page's advice only.

## Amendment: the site diary's cold and heat tick list (23 December 2026)

Accepted by the agent on 23 December 2026 with [ADR 0051's amendment](0051-site-diary.md#amendment-the-cold-and-heat-tick-list-23-december-2026). One more card, off by default, decides whether the site diary offers the tick list (`diary_temperature`, migration 0119). It shapes the page only; the server refuses nothing because it is off.

## Amendment: the year's kilometres (23 December 2026)

Follows from the owner's answer of 23 December 2026 ([D-4a2d0403-edbe-44a6-8e69-02d820db58e1](../decisions-details.md#d-4a2d0403-edbe-44a6-8e69-02d820db58e1)) and [ADR 0077's amendment](0077-wage-categories.md#amendment-23-december-2026-the-years-kilometres). One more card, off by default, decides whether the daily travel page adds up each worker's kilometres of a year towards the PC 124 mobility day (`mobility_count`, migration 0127). Only administrators see the count, and nothing is refused because it is on or off.

## Amendment: regional rules (23 December 2026)

With [ADR 0093](0093-regional-rules-as-choices.md), one more card holds a choice per regional rule shown on a site's page (`regional_dust`, on by default because it was already shown; `regional_dewatering`, off; migration 0128), with one change stamp. They shape the site page only.


## Amendment: the note on utility plans (23 December 2026)

Accepted by the agent on 23 December 2026 with [ADR 0090](0090-works-near-pipelines.md), after the owner asked that this become a setting. An eighth card asks whether the ready-to-start check shows the note of [ADR 0069](0069-ground-works-gap-and-walloon-notice.md) on ground works with no plans recorded as received. It is on by default. Migration 0124 adds `ground_plans_note` and its change stamp; a body without the field keeps the stored value.


## Amendment: the register of equipment inspections (23 December 2026)

Accepted by the agent on 23 December 2026 with [ADR 0111](0111-equipment-inspections.md). One more card, off by default, decides whether the company keeps its register of equipment inspections in Flie (`equipment_register`, migration 0144). Unlike the cards that only shape a page, the server refuses a new line while it is off.

## Amendment: the log of accidents and first aid (23 December 2026)

With [ADR 0112](0112-accident-log.md). One more card, off by default, decides whether the company keeps its log of accidents and first aid in Flie (`accident_log`) and for how many years (`accident_years`, 1 to 30, 10 by default; migration 0145). It is health data, so the card says who sees it and asks to consult an adviser first. The server refuses a new or changed line while it is off.


## Amendment: the Limosa receipt seen (23 December 2026)

Decided by the project owner on 23 December 2026 as a setting of the company's administrator (D-4a2d0403-edbe-44a6-8e69-02d820db58e1). A ninth card asks whether administrators record, per worker posted to Belgium, the day they saw the Limosa receipt ([ADR 0031 amendment](0031-subcontractor-dossier.md#amendment-23-december-2026-the-day-the-limosa-receipt-was-seen-as-a-company-choice)). It is off by default. Unlike the earlier cards, it decides whether personal data is recorded at all, so the card also says what is recorded and who is affected, and the server refuses a new day while it is off. Migration 0146 adds `limosa_seen` and its change stamp; a body without the field keeps the stored value.

## Amendment: the Flemish chain check (23 December 2026)

Accepted by the project owner on 23 December 2026 ([D-c2b7f0d4-5e19-4a86-b3f1-8d60e7a4c915](../decisions-details.md#d-c2b7f0d4-5e19-4a86-b3f1-8d60e7a4c915)); the [ADR 0031 amendment](0031-subcontractor-dossier.md#amendment-23-december-2026-the-flemish-chain-check-as-a-company-choice) owns the detail. A further card asks whether the ready-to-start check names, to administrators, a direct subcontractor on a planned Flemish site whose statement or documents have no day recorded. It is off by default and records nothing new. Migration 0148 adds `chain_check` and its change stamp; a body without the field keeps the stored value.

## Amendment: whole days not worked because of the weather (24 December 2026)

Decided by the project owner on 24 December 2026 as a setting of the company's administrator ([D-0c6b1f52-8d3e-4a97-b1c4-6e2f7a905d18](../decisions-details.md#d-0c6b1f52-8d3e-4a97-b1c4-6e2f7a905d18)). One more card, off by default, asks whether supervisors and administrators record who was told not to come because of the weather, or arrived and could not start ([ADR 0091 amendment](0091-weather-stops.md#amendment-24-december-2026-whole-days-not-worked-as-a-company-choice)). Like the Limosa card it decides whether personal data is recorded, so it says what is recorded and who sees it, and the server refuses a new record while it is off. Migration 0151 adds `weather_absences` and its change stamp; a body without the field keeps the stored value.

## Amendment: pay records and the log of privacy requests (24 December 2026)

Accepted by the project owner on 24 December 2026 ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). Two more cards, off by default. One has a box each for hours of special work, hours in shifts or at night, and own tools per worker ([ADR 0118](0118-pay-records-per-worker.md), migration 0166); the other keeps a log of privacy requests and data incidents, with the years a finished line stays ([ADR 0119](0119-privacy-papers.md), migration 0169). Both say what is recorded and who sees it, and the server refuses a new record while they are off. A body without the fields keeps the stored values.

## Amendment: maintenance and energy evidence (24 December 2026)

After the project owner accepted BC57 and BC62 ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)), two more cards ask whether the company follows boilers and cooling in service ([ADR 0116](0116-maintenance-register.md), migration 0163) and whether it collects energy performance evidence per project ([ADR 0117](0117-energy-evidence.md), migration 0164). The worker-screen card gains one more line, to photograph insulation before it is covered. All three are off by default, and a body without the fields keeps the stored values.

## Amendment: new choices are rows, not columns (24 December 2026)

Accepted by the agent. `company_choices` has 81 columns, D1 allows at most 100 per table and 100 bound values per query ([limits](https://developers.cloudflare.com/d1/platform/limits/), read on 24 December 2026), and the tickets of this day alone would have passed that. A choice added from migration 0155 on is a row in `company_choice_values` (the API's field name and its value), and its card's last change a row in `company_choice_cards`. Existing columns stay, so an earlier Worker keeps running. The API does not change. Both tables are written only by a save that took the version of `company_choices`, in the same batch. The checks on a value are the server's, no longer also the table's; a choice without a row has its default.

## Amendment: sick-pay refund, part-time work and team work (24 December 2026)

Three more cards. The first holds facts about the company for the sick-pay refund page, all empty at first (migration 0174, [ADR 0123](0123-sick-pay-refund-dates.md)). The second decides whether administrators follow part-time schedules, with the days of notice the work rules state (migration 0175, [ADR 0124](0124-part-time-schedules.md)). The third decides whether they confirm team work on site (migration 0176, [ADR 0125](0125-team-work-list.md)). The last two are off by default and decide whether personal data is recorded, so the server refuses a new record while they are off. A body without the fields keeps the stored values.

## Amendment: safety data sheets on the phone, and waste removals (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0114](0114-hazardous-products.md) and [ADR 0115](0115-waste-removals.md). The card on what a worker's phone shows gains one line, off by default: the safety data sheets of the sites a worker is assigned to today (`worker_product_sheets`, migration 0160). One more card, off by default, decides whether the company keeps its waste removals per site in Flie (`waste_register`, migration 0161); the server lists and accepts nothing while it is off.

## Amendment: complaints and repairs after handover (24 December 2026)

After the project owner accepted BC64 ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)), one more card, off by default, asks whether the company keeps complaints and repairs after handover in Flie, and for how many years a closed one stays, 1 to 11 and 10 by default ([ADR 0130](0130-after-sales.md)). Both are rows of `company_choice_values`, so no column is added. The card on boilers and cooling in service now also covers maintenance contracts ([ADR 0132](0132-maintenance-contracts.md)). A body without the fields keeps the stored values.
## Amendment: things handed to workers, and the weekly office e-mail (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0138](0138-tools-and-items.md) and [ADR 0137](0137-office-registers.md). Two more cards, off by default: whether administrators record what each worker received and returned (`workerItems`), which the server refuses while it is off, and whether Flie e-mails the company once a week how many office dates need a look (`officeMail`). A body without the fields keeps the stored values.

## Amendment: renovation loans of customers (24 December 2026)

After the project owner accepted BC83, one more card, off by default, asks whether administrators mark on a quotation that a private customer applies for a renovation loan (`renovationLoans`, a row of `company_choice_values`; [ADR 0148](0148-renovation-loans.md)). The record is encrypted, the server refuses it while the choice is off, and switching off deletes nothing. A body without the field keeps the stored value.
## Amendment: pollution, signs and pumping (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0150](0150-pollution-log.md), [ADR 0151](0151-signs-around-the-work.md) and [ADR 0152](0152-pumping-log.md), for tickets the project owner accepted that day. Three more cards, off by default: whether supervisors and the office record pollution on a site (`pollutionLog`), rounds along the road signs and calls about them, with the years they are kept (`signRounds`, `signRoundYears`, 1 to 10 and 5 by default), and pumping groundwater (`pumpingLog`). The server refuses a new record while its choice is off. Reading, removing, export, erasure and retention go on. A body without the fields keeps the stored values.

## Amendment: the checklist for guiding traffic and the recovery year (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0167](0167-permit-file-and-signal-checklist.md) and [ADR 0168](0168-overtime-counters.md), for tickets the project owner accepted. Two more cards: whether crews read the checklist for the person who guides traffic (`signalChecklist`, off by default), and whether the year for catch-up rest starts on 1 July instead of 1 April (`recoveryYearJuly`, no by default). They change what a page shows and store nothing else. A body without the fields keeps the stored values.

## Amendment: events on public works, recorded on site (24 December 2026)

Accepted by the agent on 24 December 2026 with the amendment of [ADR 0097](0097-public-works-events.md). One more card, off by default: whether supervisors record on site what may cost time or money on a public works contract (`publicSiteEvents`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: a technician's page (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0176](0176-technicians-job-page.md). One more line under what a worker's phone shows, off by default: whether workers open the appliance or complaint of their work order and record the visit or repair (`workerServiceJobs`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: a worker's own catch-up rest (24 December 2026)

Accepted by the agent on 24 December 2026 with the amendment of [ADR 0044](0044-working-time-advice.md). One more card, off by default: whether workers see their own catch-up rest for Sunday and public-holiday work on Today (`workerCatchUp`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: photos of a signed fire permission (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0189](0189-photos-of-events-and-signed-papers.md). One more card, off by default: whether the company keeps photos of a signed fire permission (`signedPaperPhotos`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: letters by e-mail (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0190](0190-letters-by-email.md). One more card, off by default: whether administrators e-mail letters from Flie (`letterMails`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: a reminder about the control card (24 December 2026)

Accepted by the agent with the amendment of [ADR 0091](0091-weather-stops.md). One more card, off by default: whether a worker who comes back after a weather day sees a reminder about the control card (`weatherReturn`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: defects reported by customers (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0193](0193-defects-reported-by-customers.md). One more card, off by default: whether a customer reports a defect from their own area (`customerDefects`, a row of `company_choice_values`). It needs `afterSales` too. A body without the field keeps its stored value.

## Amendment: own asbestos removal (24 December 2026)

Accepted by the agent on 24 December 2026 with [ADR 0198](0198-own-asbestos-removal-and-coordinator-file.md). One more card, off by default: whether the company records asbestos it removes itself (`asbestosRemoval`, a row of `company_choice_values`). It needs `asbestosCheck` too. A body without the field keeps its stored value.

## Amendment: notes about apprentices for supervisors (25 December 2026)

Chosen by the project owner on 25 December 2026, with the [amendment of ADR 0144](0144-apprentices.md#amendment-notes-for-supervisors-25-december-2026). One more card, off by default: whether supervisors see the day's notes about apprentices at their own sites (`apprenticeSiteNotes`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: a worker's own list of things received (26 December 2026)

Accepted by the agent on 26 December 2026 with the [amendment of ADR 0138](0138-tools-and-items.md#amendment-what-a-worker-was-handed-for-that-worker-26-december-2026). One more line under what a worker's phone shows, off by default: whether workers see what the company handed to them (`workerOwnItems`, a row of `company_choice_values`). It needs `workerItems` too. A body without the field keeps its stored value.

## Amendment: a worker's own travel kilometres (26 December 2026)

Accepted by the agent on 26 December 2026 with the [amendment of ADR 0077](0077-wage-categories.md#amendment-26-december-2026-a-worker-reads-their-own-travel). One more line under what a worker's phone shows, off by default: whether workers see the daily travel the office recorded for them (`workerOwnTravel`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: workers record a check of the road signs (26 December 2026)

Accepted by the agent on 26 December 2026 with the [second amendment of ADR 0151](0151-signs-around-the-work.md#second-amendment-26-december-2026-workers-record-a-round). One more line under what a worker's phone shows, off by default: whether workers record a round along the signs on their own site (`workerSignRounds`, a row of `company_choice_values`). It needs `signRounds` too. A body without the field keeps its stored value.

## Amendment: a worker's own hours with a supplement (26 December 2026)

Accepted by the agent on 26 December 2026 with the [amendment of ADR 0118](0118-pay-records-per-worker.md#amendment-26-december-2026-a-worker-reads-their-own-hours). One more line under what a worker's phone shows, off by default: whether workers see the hours with a sector supplement the office recorded for them (`workerOwnSupplements`, a row of `company_choice_values`). It shows only the kinds the company records. A body without the field keeps its stored value.

## Amendment: drivers correct their own trips (26 December 2026)

Accepted by the agent on 26 December 2026 with the [amendment of ADR 0021](0021-vehicles-and-mileage.md#amendment-26-december-2026-a-driver-corrects-their-own-trip). One more line under what a worker's phone shows, off by default: whether drivers correct the readings of their own trips of the last 7 days (`workerTripCorrections`, a row of `company_choice_values`). A body without the field keeps its stored value.

## Amendment: what supervisors enter on site (26 December 2026)

Two more questions, off by default, each a row of `company_choice_values`: whether supervisors enter an accident (`siteAccidentEntry`, which needs `accidentLog` too) and damage or theft (`siteDamageEntry`) at their own sites ([ADR 0200](0200-entered-from-the-site.md)). A body without the fields keeps them as they are.

## Amendment: papers beside an engagement and people at a company (26 December 2026)

Agreed by the owner on 26 December 2026. Four choices, off by default, each a row of `company_choice_values`: `dimonaReferences` and `permitRenewals` ([ADR 0202](0202-papers-beside-an-engagement.md)), `workingPartners` and `companyContacts` ([ADR 0203](0203-people-at-a-company.md)). A body without the fields keeps the stored values.

## Amendment: how long a price holds (27 December 2026)

Accepted by the agent on 27 December 2026 with the [amendment of ADR 0134](0134-quotation-follow-up.md#amendment-a-period-the-company-chooses-27-december-2026). One number, a row of `company_choice_values`: `quotationValidDays`, 0 (nothing filled in) by default. A body without the field keeps its stored value.

## Amendment: accepted work shown on site (28 December 2026)

Accepted by the agent on 28 December 2026 with the [amendment of ADR 0067](0067-itemised-quotations.md#amendment-the-accepted-work-on-the-site-without-prices-28-december-2026). One question, off by default, a row of `company_choice_values`: whether supervisors see at their own sites what the customer accepted, without prices (`siteQuotedWork`). A body without the field keeps its stored value.

## Amendment: the answers of the nine points (28 December 2026)

Agreed by the owner on 28 December 2026. One question, off by default, a row of `company_choice_values`: whether the answers of the sheet with the nine points are saved, encrypted (`ninePointsAnswers`, [ADR 0212](0212-saved-nine-points-answers.md)). A body without the field keeps its stored value.

## Amendment: fitness decisions and certificate numbers (28 December 2026)

Left to each company by the owner on 28 December 2026. Two choices, off by default, each a row of `company_choice_values`: `fitnessDecisions` ([ADR 0210](0210-fitness-decisions.md)) and `premiumCertificates` ([ADR 0211](0211-certificate-numbers-on-the-premium-sheet.md)). A body without the fields keeps the stored values.

## Amendment: site documents without a signal (29 December 2026)

Accepted by the agent on 29 December 2026 with the [amendment of ADR 0188](0188-documents-of-a-project.md#amendment-documents-without-a-signal-29-december-2026). One question, off by default, a row of `company_choice_values`: whether phones keep the documents opened to that day's sites (`keepSiteDocuments`). A body without the field keeps its stored value.

## Amendment: hours with a supplement entered on site (29 December 2026)

Accepted by the agent on 29 December 2026 with the [amendment of ADR 0118](0118-pay-records-per-worker.md#amendment-29-december-2026-recorded-from-the-site). One question, off by default, a row of `company_choice_values`: whether supervisors record hours with a sector supplement for the crew at their own sites (`siteSupplementEntry`). It needs `paySpecialWork` or `payShiftHours`. A body without the field keeps its stored value.

## Amendment: daily travel entered on site (29 December 2026)

Accepted by the agent on 29 December 2026 with the [amendment of ADR 0077](0077-wage-categories.md#amendment-29-december-2026-daily-travel-recorded-from-the-site). One question, off by default, a row of `company_choice_values`: whether supervisors record the daily travel of the crew at their own sites (`siteTravelEntry`). A body without the field keeps its stored value.

## Amendment: photos from customers with a defect (29 December 2026)

Accepted by the agent on 29 December 2026 with the [amendment of ADR 0193](0193-defects-reported-by-customers.md#amendment-29-december-2026-photos-from-the-customer). One question, off by default, a row of `company_choice_values`: whether customers add photos to a defect they report (`customerDefectPhotos`). It needs `customerDefects` and `afterSales`. A body without the field keeps its stored value.

## Amendment, 29 December 2026: work away from home

One more choice, off by default, a row of `company_choice_values`: `awayStays` ([ADR 0214](0214-work-away-from-home.md)). A body without the field keeps the stored value.

## Amendment, 30 December 2026: nearing 20 or 50 people

One more choice, off by default, a row of `company_choice_values`: `headcountNotice` ([ADR 0232](0232-near-20-or-50-people.md)). A body without the field keeps the stored value.

## Amendment, 30 December 2026: answers to supplier invoices and recalled products

Three more rows of `company_choice_values`, all off by default: `invoiceAnswerDays`, the days after which a supplier invoice without an answer is named ([ADR 0226](0226-contested-supplier-invoices.md)); `productRecalls`, keeping who was told about a faulty product, and `productRecallYears`, how long solved ones stay, 10 unless changed ([ADR 0228](0228-product-recalls.md)). A body without a field keeps the stored value.

## Amendment, 30 December 2026: prevention contacts and competent people

Two more choices, off by default, each a row of `company_choice_values`: `preventionContacts` ([ADR 0235](0235-yearly-notice-company-doctor.md)) and `competentPersons` ([ADR 0237](0237-competent-person-and-scaffolds.md)). A body without the fields keeps the stored values.

## Amendment, 30 December 2026: temporary contracts and long service

Two more choices, off by default, rows of `company_choice_values`: `temporaryContracts` ([ADR 0240](0240-temporary-contracts.md)) and `longService` ([ADR 0241](0241-long-service.md)). A body without a field keeps the stored value.

## Amendment, 30 December 2026: statement of hours

One more choice, off by default, a row of `company_choice_values`: whether the office makes a statement of hours per pay period and workers read their own (`hoursStatement`, [ADR 0244](0244-statement-of-hours.md)). A body without the field keeps the stored value.

## Amendment, 30 December 2026: letters, signs, site power and drivers' cards

Four more choices, off by default, and one number, rows of `company_choice_values`: `neighbourLetters` ([ADR 0245](0245-letter-to-the-neighbours.md)), `parkingSigns` ([ADR 0246](0246-parking-signs.md)), `sitePower` ([ADR 0247](0247-site-power.md)), `driverCards` ([ADR 0248](0248-tachographs.md)) and `streetRecordDays`, 7 to 730 and 90 at first. A body without a field keeps the stored value.

## Amendment, 2 January 2027: claims on a worker's wage

One more choice, off by default, a row of `company_choice_values`: `wageClaims` ([ADR 0250](0250-claims-on-a-wage.md)). A body without the field keeps the stored value.
