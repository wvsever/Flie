# Feature details

[Feature index](features.md). Acceptance scenarios describe planned checks. Release results belong in the evidence register.

## FEAT-97ca89fd-6789-466c-bc57-b387a142496f

**Company and members**

Invitations and user deactivation; role changes enforced server-side; no access beyond role and assigned sites

**Delivery tickets** [I1](implementation-plan.md#ticket-i1). [Specification](functional-specification.md).

**Acceptance scenario** — Revoke a synthetic member and replay a write; verify denial. Verify a worker cannot read a colleague's records.

**Status** — Implemented in I1 and T1. Deactivating a member and then replaying their write is denied, as the API and browser tests show; a deactivated member replaying a start is refused too. A worker asking for another worker's time event, work-order photos or erasure gets 404 or 403, as the API tests show. Since REL1, a former member can be erased ([ADR 0013](adr/0013-erasure.md)), and `npm run bootstrap:admin` invites the first administrator of a new installation. Sign-in offers one or several OIDC providers ([ADR 0014](adr/0014-several-sign-in-providers.md)).

## FEAT-835c7ba8-6360-4796-8d6a-fa1c8e703fe1

**Worksite selection**

Always show **Start work**. Prefill the single planned site and allow changing it. With several sites, offer planned sites, manual search and **Use my location**. With no match or no assignment, allow immediate start with site pending. The worker or supervisor can link the site later with an audit trail. QR is optional.

**Delivery tickets** [I2](implementation-plan.md#ticket-i2), [U1](implementation-plan.md#ticket-u1), [T1](implementation-plan.md#ticket-t1). [Specification](functional-specification.md).

**Acceptance scenario** — Start offline with no assigned site or phone permissions, then link the site without changing the recorded start.

**Status** — Implemented. Today always shows **Start work**: one planned site is prefilled, and with none or several the worker chooses or starts with the site pending. A pending site can be linked later without changing the recorded start (I2, T1). Starting offline works through the T2 outbox. **Use my location** ranks open sites on the device from one foreground position request and preselects the nearest; the position is neither stored nor sent. An administrator can print a site code that opens Today with that site preselected for confirmation; an unknown code leaves **Start work** available (T1). When the site chooser lists more than eight sites, a labelled search field narrows the other sites by name as the worker types, ignoring case and accents, also offline from the list the phone saw last. Planned sites, the selected site and **Not known yet, choose later** stay listed, and the number of matches is announced politely (U1). The search matches names only: addresses of sites the worker is not planned on stay access-controlled and never reach the phone ([ADR 0005](adr/0005-worksite-access-and-effective-dates.md)).

## FEAT-e549d2ed-2df7-48ba-b2d0-d454eff03398

**Internal time events**

Start/stop/break; prevent inconsistent overlapping sessions or require audited correction; handle overnight and DST

**Delivery tickets** [T1](implementation-plan.md#ticket-t1), [T4](implementation-plan.md#ticket-t4). [Specification](functional-specification.md).

**Acceptance scenario** — Record a shift across midnight and a daylight-saving transition; review an overlapping start.

**Status** — Implemented in T1 ([ADR 0006](adr/0006-internal-time-events.md)). Start, break, resume and stop are immutable events. Overlapping or out-of-order starts are refused with a reason. Overnight shifts and both Brussels DST days total correctly in domain tests. Since T3, reviewers correct wrong or missing entries with an audited reason, without editing recorded events. A stop clocked late, or the site of a start from an earlier day, cannot yet be corrected by a reviewer ([T4](implementation-plan.md#ticket-t4)).

## FEAT-3d590b74-61cb-4583-8f0b-c5b5e7c2cce6

**Timesheets**

Daily and weekly totals derived from events; draft/submitted/approved/reopened; explicit corrections and approval trail

**Delivery tickets** [T3](implementation-plan.md#ticket-t3). [Specification](functional-specification.md).

**Acceptance scenario** — Reopen an approved sheet, correct and reapprove it; retain the earlier revision.

**Status** — Partly implemented in T3 ([ADR 0008](adr/0008-timesheet-approval.md)). Weekly totals come from events. Worker hand-in, approval bound to a revision, and reopening with a reason recorded in the audit trail all work. Corrections are done: a reviewer adds a missing event or voids a mistaken one, with a reason, and the browser test reapproves after a correction. Since T4 a reviewer also changes a recorded entry's time, or a start's site, in one correction with **Change time**, so a stop tapped hours late or a start without a site from an earlier day no longer blocks the week ([ADR 0008](adr/0008-timesheet-approval.md#amendment-changing-an-entry-in-one-correction-t4-30-november-2026)); voided entries stay listed. Every approval is kept as its own record: after a reopen, the history shows each approval with who approved it, who reopened it and why, and any earlier approval can still be downloaded as CSV.

## FEAT-cc8d4e06-8876-45cd-903c-eca420fa949e

**Offline**

Local queue with visible pending state; reconnect and foreground retry; idempotent replay and conflicts shown to user

**Delivery tickets** [T2](implementation-plan.md#ticket-t2). [Specification](functional-specification.md).

**Acceptance scenario** — Interrupt sync after server commit and retry twice; exactly one event appears.

**Status** — Implemented in T2 ([ADR 0007](adr/0007-offline-outbox.md)). Taps are stored on the device first, shown at once with a waiting count, and sent in order on start-up, reconnect or **Send now**. A response lost after the server committed is resent as a replay, and browser tests confirm exactly one event. Refused actions are shown with **Discard**. The 14-day offline grace period was accepted by the owner. Since 30 November 2026 the assigned worker's **Start** and **Mark complete** on a work order wait in the same outbox, with the version they build on, and a refused one stays on its order with **Try again** and **Discard** ([ADR 0009](adr/0009-work-orders.md#amendment-offline-actions-30-november-2026)). A throttled outbox sends again after the server's `Retry-After`.

## FEAT-3f1d232f-5b93-412a-9be4-78b3f4f3bf52

**Planning**

Assigned worksite/date/task; employees see changes on sync; no sensitive details in notifications

**Delivery tickets** [F1](implementation-plan.md#ticket-f1). [Specification](functional-specification.md).

**Acceptance scenario** — Change a published assignment while the phone is offline; reconnect and show the revised schedule.

**Status** — Implemented for dated shifts ([ADR 0011](adr/0011-shift-planning.md)). Administrators plan shifts and partial-day absences on the **Plan** page and publish numbered revisions. Workers see their next two weeks on Today, with what changed since the previous revision. A phone that was offline says the plan changed when it reconnects, as the browser test shows. Assigned tasks are work orders ([FEAT-ba2caee6-682a-4eb8-bdcf-44d002fc1080](#feat-ba2caee6-682a-4eb8-bdcf-44d002fc1080)). No notifications are sent yet. Not yet done: overnight shifts and recurring patterns.

## FEAT-c8d62f85-f522-4a7f-9bee-233af0d11cc4

**Photos**

Client-side compression, optional original, private storage, retryable uploads and accessible previews

**Delivery tickets** [F2](implementation-plan.md#ticket-f2). [Specification](functional-specification.md).

**Acceptance scenario** — Compress a synthetic photo, interrupt upload and retry; check orientation and reject a download by a worker not assigned to the site.

**Status** — Partly implemented in F2 ([ADR 0010](adr/0010-work-order-photos.md)). The assigned worker adds photos to a work order in progress on Today. They are resized on the device to WebP or JPEG, wait on the phone when offline, and upload with progress and retry. Administrators and the site's supervisor see them on the site page. Storage is private, and an interrupted upload is finished on retry or swept. A worker not on the order gets 404 for its photos. Each company sets how long photos are kept and a storage budget in Settings; uploads are refused before the budget is reached, and a nightly run deletes expired photos of accepted work orders. Not yet done: the optional original, AVIF, thumbnails and a physical-device orientation check.

## FEAT-ba2caee6-682a-4eb8-bdcf-44d002fc1080

**Work orders**

Assigned task, status, notes and completion evidence; signatures deferred pending consent/legal design

**Delivery tickets** [F1](implementation-plan.md#ticket-f1). [Specification](functional-specification.md).

**Acceptance scenario** — Complete an assigned order and verify a stale edit raises a conflict.

**Status** — Partly implemented (F1 first slice, [ADR 0009](adr/0009-work-orders.md)). Assigned task, status and a completion note work: an administrator creates and assigns orders on the site page, the worker starts and completes them on Today, also offline, and the site's supervisor accepts them or sends them back with a reason. A change from an outdated screen is refused and the latest version is shown, as the browser test checks. Photos are added as completion evidence ([FEAT-c8d62f85-f522-4a7f-9bee-233af0d11cc4](#feat-c8d62f85-f522-4a7f-9bee-233af0d11cc4)), and material used is booked on the order ([FEAT-7dcd139a-7ff5-4eef-9b77-67100766aada](#feat-7dcd139a-7ff5-4eef-9b77-67100766aada)). The customer can sign completed work ([FEAT-5a594b16-e9cc-470b-9356-3538277c7440](#feat-5a594b16-e9cc-470b-9356-3538277c7440)).

## FEAT-fc47d50a-4bbc-4a39-9753-2585efcdd424

**Export**

Authorised role-scoped CSV with timezone, units, approvals and spreadsheet formula injection mitigation

**Delivery tickets** [T3](implementation-plan.md#ticket-t3). [Specification](functional-specification.md).

**Acceptance scenario** — Export the same approved revision twice and reconcile durations and identifiers.

**Status** — Implemented in T3 for administrators. The CSV is built from approval snapshots with worker ID, time zone, minutes per day and week, revision and approval time; formula-like text is escaped. API tests confirm that two exports are identical, including after new events or archiving.

## FEAT-2064e5c0-848e-4bf1-a204-5fd1e4dcb3cf

**Statutory registration**

For workers without a Flie login or personal phone, use the [official channel and actor matrix](belgium.md#workers-without-a-company-email-flie-login-or-personal-phone).

Feature-gated per jurisdiction and site; actual user action; accepted response required for confirmed status; fallback and reconciliation

**Delivery tickets** [BE1](implementation-plan.md#ticket-be1), [BE2](implementation-plan.md#ticket-be2), [BE3](implementation-plan.md#ticket-be3). [Specification](functional-specification.md).

**Acceptance scenario** — Simulate a timeout after dispatch; preserve the unknown outcome and reconcile before retrying. Verify each enabled provider independently.

**Status** — Planned: no provider is qualified. A CIaO adapter is built against the published contract and tested only with invented answers ([ADR 0018](adr/0018-ciao-adapter.md)). Administrators enter the national numbers, employer numbers and places of work it needs on the **Official identifiers** page; national numbers are sealed at rest and shown back only by their last four digits ([ADR 0019](adr/0019-official-identifiers.md)). For CIAW, Flie builds no adapter and points to the official Checkinatwork online service where it applies ([ADR 0020](adr/0020-ciaw-signing.md)). Locally, through a mock provider that sends nothing and runs only on a loopback host, the whole path works (BE2, 30 November 2026). An administrator records each site's declaration of works and sees what applies today. A worker planned on a site where CIaO applies registers an arrival or departure as a separate action on Today, refused offline and when more than 10 minutes old. An administrator registers a CIAW daily presence for the planned crew, for today or tomorrow, and checks unknown outcomes with the service on the **Official attendance** page. A timeout is kept as an unknown outcome and settled only by lookup ([ADR 0017](adr/0017-official-attendance-ports.md)).

## FEAT-556c3a63-d7b7-4cb6-acec-ba7a24880a98

**Accessibility**

Dutch/French/English translation keys, large touch targets, keyboard support, labels, contrast and no colour-only state

**Delivery tickets** [U1](implementation-plan.md#ticket-u1). [Specification](functional-specification.md).

**Acceptance scenario** — Complete Today in Dutch, French and English with long labels and a screen reader.

**Status** — Partly implemented with I1. Every message exists in NL/FR/EN, checked at compile time and in tests, with runtime switching. There are 48 px touch targets, a skip link, explicit field labels and text alongside every status colour. Since REL1, every screen of every role passes automated Axe WCAG 2.2 AA scans in English, Dutch and French on mobile and desktop. Screens also fit at 320 CSS pixels with WCAG text spacing, and a worker starts and stops work by keyboard with visible focus. Dutch and French messages load on demand to keep the first download small. Five main flows also work by keyboard alone, with focus kept on the result after each action: choosing a site and starting with it pending, a work order from creation to acceptance, planning and publishing a shift, correcting and approving a week, and reaching an erase refusal. Still open: native-speaker review of Dutch and French, and a manual screen-reader pass.

## FEAT-c699fe16-c239-4698-a42b-1ff2d38a6305

**Privacy**

Admin-configured retention with legal constraints; authorised export/deletion and audit controls

**Delivery tickets** [I1](implementation-plan.md#ticket-i1), [REL1](implementation-plan.md#ticket-rel1). [Specification](functional-specification.md).

**Acceptance scenario** — Exercise authorised export and deletion with synthetic data and check logs for personal fields.

**Status** — Partly done (REL1). An administrator downloads everything held about one person. Expired sessions and spent invitations are deleted nightly. Time records are deleted only after an administrator sets a period, and only as whole approved weeks ([ADR 0012](adr/0012-record-retention.md)); the nightly log and the sweep's audit event hold counts only. Past plans, accepted work orders with their photos, and audit events each have their own period, also unset by default: open work orders, the newest two schedules and audit events about records still kept are never deleted. Next to accepted work orders and photo retention, and decided expense receipts, **Settings** shows the periods read in Belgian tax and bookkeeping texts as advice, never a limit, with what Flie cannot know ([ADR 0012 amendment](adr/0012-record-retention.md#proposed-amendment-the-periods-read-in-the-law-shown-next-to-each-setting-5-december-2026), accepted, built locally). An administrator erases a former worker once nothing depends on them: the name becomes a neutral label everywhere it is stored, and their sign-in, sessions, invitations, rate-limit records, absences, time-off requests, dossier documents, safety qualifications and safety profile, sealed national number, crew-message receipts, the work-order and snag photos they uploaded, and their expense receipts that were not approved, with every receipt photo, are deleted ([ADR 0013](adr/0013-erasure.md); the full list is in the [privacy inventory](privacy-inventory.md#erasure)).

## FEAT-1ca39d6d-7f67-49f7-ad6b-7fbc71de36e2

**Employee and subcontractor records**

Track workers and dated engagements, including subcontractors without a login.

**Delivery tickets** [I2](implementation-plan.md#ticket-i2). [Specification](implementation-plan.md).

**Acceptance scenario** — End an engagement and confirm historical approved time still resolves to the worker.

**Status** — Implemented in I2 ([ADR 0005](adr/0005-worksite-access-and-effective-dates.md)). Workers can have no login. Engagements are dated, one per day, and end without being deleted; the end removes site access, and tests confirm assignment history is unchanged. Since T3, an approved week still exports with the worker's name after their engagement ends and the site is archived.

## FEAT-f5d5a8fd-443b-47f9-bda8-937b95c474b4

**Projects and worksite administration**

Maintain projects, physical sites, assignments and archive status.

**Delivery tickets** [I2](implementation-plan.md#ticket-i2). [Specification](implementation-plan.md).

**Acceptance scenario** — Archive a worksite; retain it in approved exports and remove it from new active selections.

**Status** — Implemented in I2. Archiving a site or its project removes it from site labels, today's sites and new assignments, while administrators can still read it. Since T3, an approved week's export is unchanged after its site and project are archived.

## FEAT-39361737-c577-40ce-9f67-42472f59534a

**Company branding**

Apply company-specific name, logo, safe colours and language preference.

**Delivery tickets** [U1](implementation-plan.md#ticket-u1). [Specification](implementation-plan.md).

**Acceptance scenario** — Change the company name and logo in settings and verify the app shows them after sync with no neutral-shell regressions.

**Status** — Partly implemented with I1. Administrators set the company name, default language and time zone, and the app shows the name before and after sign-in. Logo and colours are not implemented.

## FEAT-7fd6f096-9772-4000-8e45-706615afd9be

**Admin and supervisor dashboard**

Show role-scoped attendance, exceptions and pending approvals with an as-of time.

**Delivery tickets** [I1](implementation-plan.md#ticket-i1), [DASH1](implementation-plan.md#ticket-dash1). [Specification](implementation-plan.md).

**Acceptance scenario** — Compare dashboard counts to authorised fixture records and verify a supervisor cannot count another crew.

**Status** — Implemented in DASH1 as the **Overview** card on Today for supervisors and administrators. It shows who is working now and since when, starts in the last seven days with the site still pending, handed-in weeks awaiting approval, and completed work orders awaiting acceptance. It has one as-of time and links to the timesheet week and the site. API tests compare it with a fixture and check that a supervisor never sees another site's workers or orders. Results are in [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd). Not yet done: device-local pending actions on the dashboard (only the worker's own device knows them). Since REL1, an administrator's Overview also shows when a rate limit refused requests in the last day, per member for changes ([ADR 0015](adr/0015-rate-limits.md#amendment-alerts-when-a-limit-is-hit-30-november-2026)).

## FEAT-7dcd139a-7ff5-4eef-9b77-67100766aada

**Material consumption**

Book quantities and units against a work order with auditable reversals.

**Delivery tickets** [E1](implementation-plan.md#ticket-e1), [C5](crew-and-site-operations.md#ticket-c5). [Specification](implementation-plan.md).

**Acceptance scenario** — Reverse a duplicate booking and reconcile the remaining quantity.

**Status** — Partly implemented in E1's first slice ([ADR 0026](adr/0026-materials-ledger.md)), locally with synthetic data. Workers book an item, a quantity and a unit on their work order from Today while it is in progress or completed, also offline through the outbox; supervisors and administrators book on the site page. A mistake is undone by a reversal row with the opposite quantity, never by editing, and the totals per item and unit are net of reversals, as the browser test checks with a duplicate booking undone. Not yet: receipts, transfers, stock adjustments, prices and booking after acceptance (C5).

## FEAT-5a594b16-e9cc-470b-9356-3538277c7440

**Customer signature**

Bind acceptance to a specific completed work-order revision.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — Belgian evidence law is now read in Civil Code Book 8, in a copy to 29 March 2024 that lacks the changes of the Act of 22 July 2026 to arts. 8.11 and 8.35 ([REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d](regulations-details.md#reg-50f8ba6a-1828-4cd3-b829-393a2fc28e1d)). A signature may be made "met de hand, elektronisch of via ieder ander procedé" (art. 8.1, 2°), and a legal act of €3,500 or more is proven by a signed writing (art. 8.9). Flie still claims no legal effect for the customer's signature, and its timestamps give no fixed date against third parties (art. 8.22).

**Delivery tickets** [E1](implementation-plan.md#ticket-e1). [Specification](implementation-plan.md).

**Acceptance scenario** — Amend a signed order and verify that the new revision needs fresh acceptance.

**Status** — Partly implemented in E1's second slice ([ADR 0027](adr/0027-customer-signatures.md)), locally with synthetic data. On a completed work order the customer sees what they confirm, types their name and may draw a signature on the worker's phone, also offline. The signature is bound to the order version and a digest of what was shown: a signature for an order that changed meanwhile is refused, and once the order is sent back and completed again the earlier signature stays but the current work shows as unsigned, as the API test checks. Supervisors and administrators see it on the site page. Flie claims no legal effect. **Copy for the customer** shows the current signed work as a page printed or saved as a PDF through the browser, with nothing stored or sent ([copy for the customer](adr/0027-customer-signatures.md#amendment-a-copy-for-the-customer-2-december-2026), accepted). The customer may give an e-mail address, kept with the signature and suggested for the next signature at the site; the copy is e-mailed from the worker's phone, or from the company's address where it configures a mail provider, never from a demo ([ADR 0028](adr/0028-customer-copy-by-email.md)). Not yet: several signers and qualified electronic signatures.

## FEAT-3456b23d-a3c4-4bc9-8711-f2bdb2f19736

**Payroll mappings and adjustments**

Map approved hours and revisions to a versioned payroll format.

**Delivery tickets** [E2](implementation-plan.md#ticket-e2), [T3](implementation-plan.md#ticket-t3). [Specification](implementation-plan.md).

**Acceptance scenario** — Reconcile a synthetic reference file and export a traceable adjustment after correction.

**Status** — Partly implemented in E2's second slice ([ADR 0023](adr/0023-payroll-mappings.md)), locally with synthetic data. An administrator saves versions of a payroll mapping: a format name and a code for approved working time and each absence category, entered by the company, effective from a later Monday and never changed afterwards. **Payroll export**, reached from **Hours**, builds the week's file in the browser from approved weeks and approved leave with the version in force, or a chosen earlier one: one line per person, day and kind, in exact minutes and hours, with the mapping version on every line. It shows the totals per person and kind against the approved figures and allows the download only when they all match; a kind used without a code is named once and its lines stay in the file with an empty code, so it never holds the file back ([amendment](adr/0023-payroll-mappings.md#amendment-a-missing-code-never-holds-the-file-back-4-december-2026), accepted, 4 December 2026). Weeks with time that is not approved are held back. The same page builds a whole month's file and a pay period's file between any first and last day, with presets for the 1st to the 15th and the 16th to the end of the month, from each overlapping week's reconciled lines kept within the period; a period longer than 16 days builds with a note on the gap between payments ([amendment](adr/0023-payroll-mappings.md#amendment-a-pay-period-file-of-at-most-16-days-5-december-2026), accepted and built 5 December 2026). A test reconciles an invented crew week exactly to a synthetic reference file. Not yet done: a traceable adjustment line for a correction after a week was exported, other file layouts such as decimal hours, and pay rules.

## FEAT-4b9733bf-2aa1-4760-907a-9b9440abc44a

**Holiday and absence management**

Request, approve or cancel leave, including partial days and scheduling conflicts.

**Delivery tickets** [E2](implementation-plan.md#ticket-e2). [Specification](implementation-plan.md).

**Acceptance scenario** — Approve a half-day absence and check the conflict while restricting access to the reason.

**Status** — Partly implemented in E2's first slice ([ADR 0024](adr/0024-absence-requests.md)), locally with synthetic data. A worker asks for time off on Today: one to 31 consecutive days, whole days or the same part of each day, for a reason from a fixed list with no free text and no sickness category. Time is counted in the company's time zone, so the day clocks go forward counts 23 hours and a time in the skipped hour is refused. An administrator sees pending requests on the **Plan** page with the shifts they overlap; **Approve and remove the shifts** approves the request and removes those draft shifts in one audited server step ([amendment](adr/0024-absence-requests.md#amendment-approve-and-remove-the-overlapping-shifts-in-one-step-4-december-2026), accepted, 4 December 2026), and approved days then appear on the plan and keep shifts out. The worker cancels a pending request, or an approved one before it starts; an administrator cancels an approved one with a reason. Only the worker and administrators see a request; asking and cancelling need a connection. Approved leave is exported with the company's payroll codes since E2's second slice ([FEAT-3456b23d-a3c4-4bc9-8711-f2bdb2f19736](#feat-3456b23d-a3c4-4bc9-8711-f2bdb2f19736)). Days that are not holiday days ([amendment](adr/0024-absence-requests.md#proposed-amendment-days-that-are-not-holiday-days-5-december-2026), accepted and built locally on 5 December 2026) are advice only: the holiday form and the administrator's list name the company calendar's public holidays and collective rest days inside a holiday, the list says for whom Flie sees no approved holiday of 7 calendar days in a row in the year or of 14 between 1 May and 31 October, and the payroll file gives such days public-holiday and, for a worker marked as a PC 124 blue-collar worker, rest-day lines with the same minutes. Flie counts no holiday days. Not yet done: leave balances and entitlements, notifications and supervisors deciding for their sites. Since 6 December 2026 (accepted by the agent, [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), migration 0078): an administrator approving a compensatory rest day may mark it as construction catch-up rest, which the payroll file exports as its own kind; an unpaid-leave request shows the administrator a line on the part-time deviation document ([amendment](adr/0024-absence-requests.md#proposed-amendment-construction-catch-up-rest-as-its-own-reason-5-december-2026-second-reading)).

## FEAT-72b73530-5561-4d66-97e6-f31f43329b3a

**Vehicle and mileage registration**

Record shared vehicles, trips, units and odometer corrections.

**Delivery tickets** [E3](implementation-plan.md#ticket-e3). [Specification](implementation-plan.md).

**Acceptance scenario** — Reassign a vehicle, flag overlapping trips and reconcile the mileage export.

**Status** — Implemented in E3 ([ADR 0021](adr/0021-vehicles-and-mileage.md)), locally, 30 November 2026. Administrators register vehicles on **Vehicles** with a fixed unit (km or mi) and assign each to one worker per day; ending one assignment and starting the next reassigns a shared van, as the API test shows. A worker who holds a vehicle records a trip on Today from the odometer at the start and at the end, with no location. Overlapping readings and readings that go back in time are refused with a reason, also when two trips arrive at once, and a replayed trip is stored once. Administrators correct readings with a reason; the recorded readings stay beside the correction. Past a worker's seven days, an administrator records a missed trip for them on **Trips** with a reason kept on the trip, under the same reading checks ([amendment](adr/0021-vehicles-and-mileage.md#amendment-an-administrator-records-a-missed-trip-4-december-2026), accepted, 4 December 2026). **Trips** lists what each role may see (all, supervised sites, own) and makes the CSV on the device; the browser test records a trip, downloads it and corrects it. Mileage has its own retention period, unset by default, and an active vehicle assignment blocks erasure. Not yet: recording a trip offline, a handover within one day, a worker's own correction, fuel and maintenance.

## FEAT-ee0660c1-6f8a-4622-a834-05f8a7276dad

**AI-assisted company deployment**

Guide an operator through release selection, cost review, staging verification and private handover.

**Delivery tickets** [A2](implementation-plan.md#ticket-a2), [REL1](implementation-plan.md#ticket-rel1), [REL2](implementation-plan.md#ticket-rel2). [Specification](company-deployment.md).

**Acceptance scenario** — Have an independent operator install a synthetic company and exercise restore using the release guide.

**Status** — Partly implemented. A2 delivered the building blocks: the Wrangler template, a rendered private configuration, and a manual deployment workflow with separate protected staging and production jobs and a health check. It has never been run against a real account. The guided installation and restore belong to REL1.

## FEAT-ca87db18-3d81-446c-95cc-9cc8293099dd

**Foreman crew entry**

A foreman selects the crew present, records internal hours per person or a common interval, allocates time to site/task, and reviews exceptions before submitting. Employees see who recorded their time and can request correction.

**Delivery tickets** [C1](crew-and-site-operations.md#ticket-c1). [Specification](crew-and-site-operations.md).

**Acceptance scenario** — With six people selected offline, one leaves early and one already started on a phone. Sync twice. Preserve individual intervals, flag the overlap, show the recording actor and produce one approved total per person.

## FEAT-c4095afa-aabe-4932-9dbf-73a98645069c

**Shared clock and NFC/QR badges**

Offer a shared site clock on a company tablet or foreman's device. Identify a worker using a revocable opaque NFC or QR badge. Where NFC is unavailable, support camera scanning or an authorised foreman's manual entry. Show a short confirmation and reset the screen between people.

**Delivery tickets** [C2](crew-and-site-operations.md#ticket-c2). [Specification](crew-and-site-operations.md).

**Acceptance scenario** — Use two badges consecutively with no personal phone. Test revoked, copied, unknown and other-installation badges, lost connection and repeated taps. A badge identifies a record only; privileged operations require authenticated authorisation. Show no prior worker's hours on reset.

## FEAT-51bce6a2-fc83-481a-90d7-6f62a3046b56

**Site map and nearby-site suggestions**

Offer a site map with current site addresses, planned crews and timestamps on last reported work status. Optional foreground location can suggest a nearby site on-device. A proximity suggestion or user-initiated geofence check can prefill a site.

**Delivery tickets** [C3](crew-and-site-operations.md#ticket-c3). [Specification](crew-and-site-operations.md).

**Acceptance scenario** — Test two nearby sites, denied permission, poor accuracy and no network. Manual selection and site-pending start work in each case. No continuous worker tracking. No automatic official filing on crossing a boundary.

## FEAT-9db8eff2-49e6-4873-91ef-d0292ad04de9

**Vehicle and site terminal adapters**

Define an optional adapter for vehicle terminals and on-site time clocks. Map device, vehicle, worker and site references within one company. Preview unmatched device events and reconcile offline or repeated deliveries.

**Delivery tickets** [C4](crew-and-site-operations.md#ticket-c4). [Specification](crew-and-site-operations.md).

**Acceptance scenario** — Replay one synthetic terminal event twice. Record one internal event with provenance. Vehicle arrival alone cannot establish which individuals worked or submit their attendance. Qualify each official action independently under BE3.

## FEAT-b480fa3a-12d4-471c-adfc-aedc731d42b2

**Machine hours and stock movements**

On a work order, enter labour by task, material quantities, machine ID and operating hours, trips and kilometres. Allow separate operator labour and machine time. Extend material consumption with receipts, transfers and stock adjustments.

**Delivery tickets** [C5](crew-and-site-operations.md#ticket-c5). [Specification](crew-and-site-operations.md).

**Acceptance scenario** — Reconcile two shifts sharing a machine; flag backwards meter readings. A transfer updates both stock locations exactly once. Correcting a signed order creates a revision. Include readable units and mobile customer sign-off.

## FEAT-ec1a21d2-e8f5-477a-8103-f7394be90120

**Operations overview and alerts**

Show a manager planning, leave conflicts, outstanding approvals, registration remarks and alerts for the company. Support an authorised audit export and acknowledgement of an alert. Switching between legal entities is not offered: each entity runs its own installation.

**Delivery tickets** [C6](crew-and-site-operations.md#ticket-c6). [Specification](crew-and-site-operations.md).

**Acceptance scenario** — A supervisor sees figures for assigned sites only and an administrator sees the whole company. Test scoped searches, downloads, notifications, logout and device switching. A notification exposes no sensitive payload on a locked screen.

## FEAT-15b38bb9-efbc-466f-902e-b39053128e1a

**Quotations and project budgets**

Prepare itemised quotations with labour, materials, machine hours, quantities, units and tax codes. Version, send for review and freeze the accepted quotation as the project budget.

**Delivery tickets** [B1](commercial-and-hosting-options.md#ticket-b1). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — An amendment preserves the accepted version. Role checks prevent workers from reading cost rates or margins. Recompute and test rounding from line to total.

**Status** — Partly implemented in B1, first slice ([ADR 0067](adr/0067-itemised-quotations.md)), locally, 7 December 2026. Administrators open **Quotations** under **More**, start a quotation for a project, enter lines of labour, material, machine hours and other work with a quantity, unit, price, their own cost and one of the company's own tax codes, and see the line amounts, tax per code, totals, cost and margin while typing. They send a version for review, print a customer copy without costs, and record that the customer accepted or refused it; the accepted version is frozen and is the project budget, and amending it makes a new draft while the API test shows the accepted version unchanged field by field. The server recomputes every amount by the same rule (each line rounded half up to a cent, tax once per code); unit tests compare both implementations with an exact reference over every half-cent boundary and 200-line versions. Supervisors and workers get 403 on every quotation route, reads included. Not yet: discounts, VAT treatment (BC10), a customer's signature, e-mail and retention by period. Since 23 December 2026 the tax codes are one list with the invoices' ([amendment](adr/0067-itemised-quotations.md#amendment-one-tax-code-list-23-december-2026)).

## FEAT-4f82a403-7774-4a27-9983-3d509255bdc9

**Job costs and margins**

Compare estimated and actual labour, material and machine costs by project, task and work order. Show variance, expected margin and last refresh. Use effective-dated cost rates and distinguish provisional hours from approvals.

**Delivery tickets** [B2](commercial-and-hosting-options.md#ticket-b2). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — For a synthetic €1,000 accepted job with €600 approved costs, show €400 margin before tax. A later rate change leaves the historical result intact. Reconcile drill-down to approved entries.

## FEAT-031f0dfa-0bde-4fac-851e-29c3658b0dd5

**Progress billing and credits**

**Status** — Partly implemented in B3's first slice, locally, 7 December 2026 ([ADR 0068](adr/0068-invoices.md), accepted by the agent): administrators draft invoices per project from approved hours, material bookings, accepted work orders, progress claims on the contract value and typed lines, issue them with a gap-free number given once, correct them with credit notes, and print or export them as CSV. Since 15 December 2026 ([amendment](adr/0068-invoices.md#amendment-what-the-saved-texts-say-15-december-2026)) tax is totalled per rate, a later progress claim lists the numbers of the earlier ones, and an issued invoice shows until when Flie keeps it when the company has made Flie its invoice archive. Since 23 December 2026 ([amendment](adr/0068-invoices.md#amendment-billing-an-accepted-quotation-line-23-december-2026)) a line can bill part of an accepted quotation line at the quoted price; the page shows quoted, billed and left, and notes a quantity above the quote without refusing it. The page also lists the particulars of royal decree no. 1, art. 5, § 1, and shows the missing ones, as advice ([amendment](adr/0068-invoices.md#amendment-what-the-invoice-must-state-23-december-2026)). Peppol and delivery (B4), payments and partial credits are not built.

Draft fixed-price, time-and-materials and progress invoices. Link a signed work-order revision, accepted quantities and previously billed amounts. Export a draft for accounting or enable a separately qualified invoicing adapter.

**Delivery tickets** [B3](commercial-and-hosting-options.md#ticket-b3). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — Create two progress claims and a correcting credit. Bill each approved quantity once, keep approvals auditable and prevent duplicate invoice numbering on retry. Validate jurisdiction-specific tax and document requirements before release.

## FEAT-c8f555cb-7a93-40e0-8fc4-f56fd703fe40

**Peppol delivery and payments**

Exchange invoices over Peppol through an access-point provider the company chooses ([D-3a9722da-0993-46f9-ab21-ba75ac04c46b](decisions-details.md#d-3a9722da-0993-46f9-ab21-ba75ac04c46b)). A structured electronic invoice is required for most invoices between Belgian VAT-liable businesses and for invoices to government; For invoices between businesses, royal decree no. 1, art. 13ter, makes Peppol BIS in UBL over the Peppol network the default since 1 January 2026; another format needs the parties' agreement and must meet the European standard, and no structured invoice is due where the recipient cannot receive one for technical reasons. An earlier 6 December note here said Peppol was not named in the law that was read; the decree is now saved and read (corrected again on 6 December 2026, third reading, [REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)). It is optional for private customers. Build it in three steps: hand approved hours and completed work orders to the company's own invoicing tool; receive supplier invoices and credit notes and allocate them to project costs; send invoices and credit notes once Flie issues them under B3. Add an optional payment link or QR on a signed order or invoice. Separate invoice issuance, delivery, payment and reconciliation. Show provider fees before activation. The provider's key stays on the server.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — The invoice particulars, the rounding rule and the fines for a late or defective invoice are now read ([REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)). For a structured invoice the rounding rules of the format's standards are the legal rule since 1 January 2026 (royal decree no. 8, art. 1, fourth paragraph); those rules themselves are not saved and must be read in the Peppol specification first. A correction to a structured invoice is, by inference from the royal decree of 17 December 2025, itself structured. Proposed, not built: Settings may show fines A, B and C of royal decree no. 44 as sourced information, never as a prediction.

**Status** — Partly implemented, locally with synthetic data on 23 December 2026, accepted by the agent. Received: an administrator opens the file, Flie keeps its main facts once, and a person links the project ([ADR 0080](adr/0080-supplier-invoices.md)). Issued: the browser makes the structured file of an invoice between Belgian businesses, and the company sends it itself ([ADR 0092](adr/0092-structured-invoice-file.md)). Nothing is exchanged over Peppol.

**Delivery tickets** [B4](commercial-and-hosting-options.md#ticket-b4). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — Use provider sandboxes, synthetic parties and duplicate callbacks. A supplier invoice received twice is booked once and stays unallocated until a person confirms its project. An invoice to a private customer can be sent as a PDF. The earlier line "an invoice to a Belgian business cannot be sent as a PDF alone" is withdrawn, as in [B4](commercial-and-hosting-options.md#ticket-b4): for business customers the default is Peppol, an ordinary invoice is still due where the recipient cannot receive a structured one for technical reasons, and what Flie shows or refuses is the owner's to decide before B4 is built. A scanned payment QR never marks an invoice paid by itself. Test failed delivery, rejected document, partial payment and refund. No payment card data in Flie.

## FEAT-73bd20e2-cce4-4cda-91ce-d9d00b224afc

**Voice-assisted quotation drafts**

Optional voice-assisted quotation drafts. The estimator dictates line items, edits quantities and rates and explicitly approves the draft. Keep full keyboard entry. Disclose audio processing and any paid provider before use.

**Delivery tickets** [B5](commercial-and-hosting-options.md#ticket-b5). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — Test NL/FR/EN examples with ambiguous units. Mark uncertain quantities for review. Denied microphone permission leaves manual entry available. No automatic customer dispatch.

## FEAT-f2774238-04bb-44c8-8f8f-312f148b2739

**Measuring-instrument imports**

Optional measuring-instrument import for service contractors. Map equipment readings and units to a work order, preserving source and capture time. Qualify vendor-specific adapters separately.

**Delivery tickets** [B6](commercial-and-hosting-options.md#ticket-b6). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — Import a synthetic reading twice with one resulting record. Flag unsupported units and retain a manual-entry path.

## FEAT-f92c8b57-b6bc-44b5-b745-a81a22b831cd

**Portable hosting and data migration**

Support company-operated installations, export and migration. For the portable host, supply a tested container installation and a documented manual Node.js installation. Export company data, attachments and hashes in documented formats.

**Delivery tickets** [H1](commercial-and-hosting-options.md#ticket-h1), [REL2](implementation-plan.md#ticket-rel2). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — Restore onto a clean host, compare hashes and totals, run access-control tests and prove an interrupted import can resume safely.

**Status** — Partly implemented, locally only. REL2's first slice runs the unchanged Worker on Node.js with a SQLite file and a private S3-compatible bucket, passes the same API conformance checks as the Cloudflare host, and imports a Cloudflare backup with every photo checked against its recorded SHA-256 ([Node.js host](node-host.md), [ADR 0022](adr/0022-node-host.md)). Not there yet: a container, a server install with TLS, a hosted S3 provider, sign-in through a real provider on Node.js, backups on Node.js, resuming an interrupted import and moving back to Cloudflare.

## FEAT-e4f278af-30ff-4f8f-9036-0e28967ee76e

**Managed hosting and support**

**Status** — Declined. The project offers no managed hosting or support. See [F-R-1f32ef76-0932-40a6-9b5c-636f3816dca0](refusals-details.md#f-r-1f32ef76-0932-40a6-9b5c-636f3816dca0).

**Delivery tickets** None. [H2](commercial-and-hosting-options.md#ticket-h2) is declined.

**Acceptance scenario** — None.

## FEAT-8891c659-00b6-4f0c-bb8a-22f974575b93

**Official CIaO link per worksite**

**Status** — Implemented locally (BE2, first slice, 30 November 2026). An administrator stores the link in the **Official attendance** card on the site page. A link that is not HTTPS on `checkinout.socialsecurity.be`, or that carries credentials or a port, is refused with the reason in words. Today shows **Register official attendance** for a planned site with a link, before work starts and while working. It opens the government service in a new tab and records nothing. The link travels with the address, so other workers and unassigned sites never receive it. Offline, the card says registering needs a connection. API, Angular and browser tests cover it, including accessibility checks; results are in [EV-14c0067c-539c-4d20-a93d-d4c3b4ee61ce](test-and-release-evidence-details.md#ev-14c0067c-539c-4d20-a93d-d4c3b4ee61ce). Not checked: a real link from a declaration of works, whose format is not published.

An administrator stores the official Check In and Out at Work link of a worksite. Accept only an HTTPS address on the government service's host. Today shows **Register official attendance** next to **Start work** when the selected site has a link. The action opens the government service in the browser. Flie sends nothing, stores no result and never shows an official registration as done. The action needs a connection and says so when offline. See [D-bc8847cb-6945-48fe-90cf-5231e77fe3f3](decisions-details.md#d-bc8847cb-6945-48fe-90cf-5231e77fe3f3).

**Delivery tickets** [BE2](implementation-plan.md#ticket-be2). [Specification](belgium.md#what-flie-does).

**Acceptance scenario** — Store a synthetic link on one site. A worker assigned there sees the action and it opens that address in a new context. A site without a link shows no action. A link on another host is refused. Starting work in Flie makes no request to the government host. Offline, the action explains that official registration needs a connection.

## FEAT-2c254564-9edb-4703-b384-27871d81e80f

**Compliance engine and owner dashboard**

**Status** — Partly implemented in BC1's first slice ([ADR 0025](adr/0025-compliance-engine.md), accepted), locally with synthetic data. Rule versions record their instruments, jurisdiction and the days they decide. The server evaluates each active site from its stored declaration as required, not applicable or unknown, for the company. The Overview lists the result per project and site in three languages with reasons, next actions and sources. Covered: the CIAW daily presence and CIaO for construction and for cleaning. From 3 December 2026 the declaration of works is evaluated too, from the project's role, contract value, prior-notice fact and the subcontractors in its chain, with the exemptions of art. 31 of the royal decree of 27 December 2007. It stays unknown where a fact is missing or the law is unclear, and has not been checked by a specialist ([ADR 0042](adr/0042-declaration-of-works-rule.md), accepted, built locally). Before that day it stays unknown, as version 1 decided. An administrator keeps an evaluation as evidence with the facts and rule version it used. Kept records never change and are marked stale when that day evaluates differently. A person records confirmed, remarks or refused on a required one with an optional reference, and the card moves to earlier days to show what was kept then ([amendment](adr/0025-compliance-engine.md#amendment-kept-evaluations-30-november-2026)). Administrators record a site's region and a project's contract value, place in the chain and subcontracting levels. The card names them under each site or says they are not recorded, and a kept record turns stale when one changes, saying which ([second amendment](adr/0025-compliance-engine.md#amendment-site-region-and-project-scope-2-december-2026), accepted). Regional rules stay unknown without a region; the declaration of works reads the project facts. Each company decides under **Settings** whether supervisors see the contract value and whether a person's data export lists the kept evaluations they recorded; both are off by default ([company choices](adr/0025-compliance-engine.md#amendment-company-choices-2-december-2026)). Each person assigned to a site that day is evaluated for the duties the rules give the person on site, from the site's stored facts: administrators see everyone under each site, supervisors the people of their own sites, and each person their own duties today on Today's **My duties today** card, with no other person or site fact ([fourth amendment](adr/0025-compliance-engine.md#amendment-duties-per-person-on-site-2-december-2026), accepted). A required duty names its recorded deadline: CIAW each working day before work begins, CIaO in real time ([deadlines amendment](adr/0025-compliance-engine.md#amendment-deadlines-2-december-2026), accepted). Not yet: regional rules, declaration-of-works deadlines beyond "before the works start", a specialist's check, facts about a person and kept evaluations per person. Since 4 December 2026 ([amendment](adr/0025-compliance-engine.md#amendment-unknowns-said-once-and-none-to-a-worker-4-december-2026), accepted): an obligation the installation as a whole cannot decide is said once above the sites with its next step and not counted per site, and **My duties today** shows only what a person must do, hidden when nothing. From 4 December 2026 (accepted amendments to [ADR 0030](adr/0030-project-chain.md#amendment-one-reference-rule-the-chain-decides-and-a-sites-declaration-starts-from-it-4-december-2026) and [ADR 0042](adr/0042-declaration-of-works-rule.md#amendment-the-chain-decides-the-role-4-december-2026)), once a chain marks the company its role and levels come from the chain and the project no longer asks for them, and a site's declaration of works starts from the project's contract value and the company's own line in the chain.

Evaluate versioned applicability by region, date, role, activity, value and chain. States required/not applicable/unknown, pending/confirmed/remarks/refused and stale; show evidence and next action. Frontend previews; server enforces recorded rule versions and trusted evidence. No AI legal decisions. *Law check, 5 December 2026:* the exemptions in the status above are verified (royal decree of 27 December 2007, art. 31: below €30,000 excluding VAT without a subcontractor, below €5,000 with a single one). The CIaO deadline "in real time" is incomplete: the royal decree of 11 February 2014, art. 4, allows an immediate registration at the workplace or an anticipatory one. The CIAW deadline "each working day before work begins" is not verified: it is not in a saved text.

**Delivery tickets** [BC1](belgian-construction-plan.md#ticket-bc1).

**Acceptance scenario** — A mixed-site project with missing scope stays unknown; a new rule changes prospective evaluation but not historical evidence. Verify supervisor and worker isolation.

## FEAT-4bf5dfef-1a4c-4837-8be5-38c8f8e39b38

**Aangifte van werken and Catena**

**Status** — Partly implemented, locally: the chain and its declarations by hand ([ADR 0030](adr/0030-project-chain.md)) and, since 23 December 2026, reading Catena to compare ([ADR 0043](adr/0043-catena-adapter.md); evidence [EV-ca2b2707-b677-463c-97bd-7ff3b85dff69](test-and-release-evidence-details.md#ev-ca2b2707-b677-463c-97bd-7ff3b85dff69)). Declaring in Catena is not built.

Extend projects with contract scope/value, chain graph, declaration IDs and deadlines; manual link and reference first, qualified REST adapter second; migration plan and reconciliation to BE2/BE3.

**Reading Catena, 23 December 2026** — Where the installation configured it, an administrator fetches the company's declarations from RSZ's Catena, compares one with a project's chain and takes over its reference ([ADR 0043 amendment](adr/0043-catena-adapter.md#amendment-23-december-2026-the-read-step-built), built locally). Nothing is stored or declared, and nothing has run against RSZ.

**Delivery tickets** [BC2](belgian-construction-plan.md#ticket-bc2).

**Acceptance scenario** — Synthetic threshold and chain changes, 2027 cutover, rejected and unknown response; no duplicate declaration after lost response.

## FEAT-85a61ffa-e42f-41cf-a961-74bb75eafe5b

**BillRetainment withholding checks**

**Status** — Partly implemented: a first slice done locally with synthetic data ([ADR 0041](adr/0041-counterparty-withholding-checks.md), accepted by the owner on 5 December 2026; evidence [EV-05841612-0dfc-4e7a-a0f0-d876f0e1ee6e](test-and-release-evidence-details.md#ev-05841612-0dfc-4e7a-a0f0-d876f0e1ee6e)). Administrators record, from **Withholding checks** linked on the Dossier, that they consulted the official service for a counterparty: company number, moment, what it reported (obligation, no obligation, unavailable) and the evidence, with themselves as who checked. Checks are append-only and audited. Per counterparty the page shows the latest check, its age and **Stale** after a company-set period that is not law, or **Unknown** with none; supervisors and workers are refused. Flie consults no service and never says a payment is cleared. A check names the project it is for, optional and checked to exist, filled in from the dossier's and the chain's links or the only project whose chain holds the company; from 1 January 2027 a check without one gets one line of advice and still saves, and companies no project links are noted, not hidden ([ADR 0041 update](adr/0041-counterparty-withholding-checks.md#update-5-december-2026-who-may-consult-from-1-january-2027), accepted 5 December 2026). Since 6 December 2026 the nightly retention run deletes checks after the years the company chose on Company choices, counted to 31 December, keeping a company's latest check while it names an active project ([ADR 0045](adr/0045-company-choices.md#implementation-note-withholding-checks-deleted-after-the-chosen-years-6-december-2026)). Since 6 December 2026 a **Before a payment** page, linked from Withholding checks, shows for a chosen counterparty and payment day the check that counts and advice worked out in the browser: no check, stale, from an earlier day, an obligation reported or no answer from the service; nothing is stored or blocked ([ADR 0053](adr/0053-advice-before-a-payment.md), accepted by the agent). Since 23 December 2026 administrators record payments by hand under **Payments to companies**, each with the check that counted on its day, corrected by a new entry, kept the company's own number of years, with a CSV and early deletion per company ([ADR 0053 as built](adr/0053-advice-before-a-payment.md#as-built-23-december-2026), accepted by the owner). The same day an administrator can ask RSZ's service about one company from the check form and fill in its answer ([ADR 0081](adr/0081-billretainment-consultation.md), accepted by the agent); it is off by default and has never run against RSZ. Not built: preparing the payment at RSZ and evidence files.

Counterparty checks with timestamp and official evidence; fresh check before applicable payment, review combined rules/attestations, produce proposed instructions. Never transfer funds.

**Delivery tickets** [BC3](belgian-construction-plan.md#ticket-bc3).

**Acceptance scenario** — Test no obligation, multiple obligations, partial invoice, stale and unavailable responses; no cleared status on failure.

**Proposed amounts, 23 December 2026** — On **Before a payment**, after a fresh check that reported an obligation, Flie proposes what to withhold for RSZ, tax and RSVZ, with the rate and its source ([BC34](belgian-construction-plan.md#ticket-bc34), [ADR 0073](adr/0073-proposed-withholding.md); evidence [EV-410b0852-6813-4c2c-a881-6e42a213f3a8](test-and-release-evidence-details.md#ev-410b0852-6813-4c2c-a881-6e42a213f3a8)). The office confirms or changes each amount and downloads a list for the bank or accountant. Nothing is saved, and Flie pays nothing.

## FEAT-ed238874-7b90-418a-aa82-13f687f36ac7

**Subcontractor and posted-worker compliance dossier**

**Status** — Partly implemented (BC4 first slice, P1, 3 December 2026, [ADR 0031](adr/0031-subcontractor-dossier.md), accepted): documents per worker and employer recorded by hand as a reference and validity, a posting status per engagement, expiry and adviser questions worked out in the browser, and an Overview count; administrators only, no copies, nothing sent. Evidence: [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd). A site's supervisor reads the validity of the crew's and their employers' papers under **Papers on file** on the site page, never a reference or copy ([amendment](adr/0031-subcontractor-dossier.md#amendment-a-supervisors-view-of-validity-on-the-site-page-4-december-2026), accepted 5 December 2026, built locally). On a project with a site in Flanders, the days a direct subcontractor's written statement and documents were asked for and received, and a letter that asks for them ([amendment](adr/0031-subcontractor-dossier.md#amendment-23-december-2026-the-flemish-statement-and-documents-per-direct-contract), accepted by the agent, built locally). Reminders by e-mail, KBO working partners and Dimona references remain. Since 4 December 2026 a new engagement with the company itself starts as employed in Belgium ([amendment](adr/0031-subcontractor-dossier.md#amendment-the-companys-own-employees-start-as-domestic-4-december-2026), accepted).

Record company and engagement, contract scope and actual work, necessary Limosa/A1/permit/insurance/qualification evidence, expiry, review and reminders. Add KBO working partners/helpers and Dimona references where applicable. Optional worker languages after pilot discovery.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — Proposed, not built, from two RSZ portal pages (not law) and the Flemish decree of 27 October 2023 ([REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304)): a line "a declaration covers at most 24 months" when a recorded L-1 runs longer, marked as guidance and kept apart from the A1 limit; and an office hint when the engagement of a worker with a recorded work permit ends. Flie still does not say that reporting a missing L-1 frees the client.

**Delivery tickets** [BC4](belgian-construction-plan.md#ticket-bc4).

**Acceptance scenario** — Domestic, posted and exempt engagements; unknown applicability, expiry and onward subcontracting flag; no data exposed to unrelated crew.

## FEAT-4d69377d-5397-49ea-ae22-7094120e82ca

**PC 124 payroll and mobility**

**Status** — Partly implemented: administrators record each manual worker's wage category from a date, and the payroll file repeats it on each line ([ADR 0077](adr/0077-wage-categories.md), accepted by the owner; evidence [EV-c264880e-6c51-44f6-b009-4540e7b62d52](test-and-release-evidence-details.md#ev-c264880e-6c51-44f6-b009-4540e7b62d52)). They also record each worker's daily travel, as role and kilometres, and download a month of it (same ADR, amendment; evidence [EV-df8ce0a5-deea-48d9-ae93-8461ae808c0c](test-and-release-evidence-details.md#ev-df8ce0a5-deea-48d9-ae93-8461ae808c0c)). A company setting, off by default, adds up each worker's kilometres of a year towards the mobility day (second amendment; evidence [EV-75514920-cc9b-4113-a1b8-74a4edf468c8](test-and-release-evidence-details.md#ev-75514920-cc9b-4113-a1b8-74a4edf468c8)). Allowances, planning the mobility day and dated minimum wages are not built.

Effective-dated joint committee, CBA and provider mappings; approved hours, overtime/rest/holiday/absence, trips with mode, actual km and driver/passengers, separate travel and mobility allowances. Export payroll-ready values; do not replace payroll calculation.

**Note, 6 December 2026** ([fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)) — Proposed, not built: the trip record keeps "driver alone at the employer's request, no collective transport possible" apart from "driver carrying nobody otherwise", who gets the passenger rate (travel agreement of 30 September 2019, art. 5, §§ 4 and 6, bound by the royal decree of 6 September 2020), and shows a note, never a block, when a staff driver's trip is longer than two hours. Sources are in [REG-f8914123-76ae-408a-ad42-755998d8c635](regulations-details.md#reg-f8914123-76ae-408a-ad42-755998d8c635).

**Delivery tickets** [BC5](belgian-construction-plan.md#ticket-bc5).

**Acceptance scenario** — Rate boundary, driver/passenger, own vehicle, non-PC124, revisions, payroll reconciliation against approved synthetic examples.

## FEAT-6f28c78a-2d11-4afc-977b-9c93e08a5dfc

**Weather interruption and eC3.2 guidance**

**Status** — Partly done: weather stops recorded on site, also offline, the hours lost per worker and month, and an optional kind in the payroll file ([ADR 0091](adr/0091-weather-stops.md), [EV-0ffa0e23-20ab-49b5-9c0b-7a2be0c0d140](test-and-release-evidence-details.md#ev-0ffa0e23-20ab-49b5-9c0b-7a2be0c0d140)). Workers told not to come and the official notices are not built.

Foreman records interruption, affected crew, reason and actual intervals. Update internal plan, identify conflicts, show worker/employer official actions and links. No automatic unemployment filing.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — The King's definition of normal wage after a missed bad-weather notice is saved and read: seven days at the normal wage from the first day of actual suspension, then the normal wage capped at the ceiling used for unemployment benefit (royal decree of 3 May 1999, art. 1). Proposed, not built: one advice line with those words and no amount. The stamps agreement of 12 September 2013 is read too: the bad-weather stamp contribution is owed only by employers classed under construction codes 024 or 054; Flie shows no amount ([REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd](regulations-details.md#reg-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd)).

**Delivery tickets** [BC6](belgian-construction-plan.md#ticket-bc6).

**Acceptance scenario** — Partial day and alternative site, offline interruption, contradictory hours; worker control card remains separate.

## FEAT-101c874c-d2aa-4705-abfe-e21c13085ce3

**Inspection mode and site diary**

**Status** — Partly done. The site diary's first slice works locally with synthetic data ([ADR 0051](adr/0051-site-diary.md), accepted by the agent 6 December 2026): from a site's page, administrators and the site's supervisors that day open **Site diary** for any past day and see hours per person and employer, open sessions, who was assigned without time recorded, the day's work orders with their photos and the snags recorded, assembled in the browser, with what was not recorded or could not be read said plainly; they record the day's weather from a fixed list and a short note for today and the six days before. An inspection dossier per site and period, scoped to the social or the well-being inspection and audited, was built locally on 23 December 2026 ([ADR 0110](adr/0110-inspection-dossier.md)). Not built: quantities and deliveries, the cold and heat tick list. Evidence: [EV-e30601db-be86-441d-8749-c28343d3425c](test-and-release-evidence-details.md#ev-e30601db-be86-441d-8749-c28343d3425c).

Daily worksite summary of hours, crew, work, weather, quantities/deliveries and photos with missing-data labels. Generate scoped inspection dossier against current SIOD checklist, evidence manifest, recipient and audit; export only authorised scope.

**Delivery tickets** [BC7](belgian-construction-plan.md#ticket-bc7).

**Acceptance scenario** — Two sites and multiple employers; inspector export excludes unrelated sensitive records and clearly labels missing or unconfirmed evidence.

## FEAT-ae36de8c-234c-44a0-9298-50c111e82224

**Safety qualifications and site safety**

**Status** — Partly implemented (BC8 first slice, P1, 3 December 2026, [ADR 0039](adr/0039-safety-qualifications.md), accepted): administrators record each worker's safety qualifications and exemptions on the Dossier page (basic safety training, working at height, scaffolding, forklift, crane, first aid, other) as a reference and dates, never a copy; the company ticks per site which kinds it requires there, a company choice and not a rule Flie ships. The Plan page, the site page and the ready-to-start check warn when a planned worker lacks a required kind that day, and nothing blocks planning or hours. A site's supervisor reads validity only; each worker sees their own records on Today. Risk assessments and toolbox talks per site are references with a subject and a day ([ADR 0089](adr/0089-site-safety-records.md), built locally on 23 December 2026). Incidents with restricted details, equipment inspections and fitness status remain. Since 4 December 2026 the Plan page says each gap once for the planned days it covers, with a link to that worker in the dossier ([amendment](adr/0039-safety-qualifications.md#amendment-one-warning-per-gap-linked-to-the-worker-4-december-2026), accepted). Since 5 December 2026: On a site recorded as a temporary or mobile construction site, in one tap by an administrator or the site's supervisor, the site page shows that the royal decree of 25 January 2001 (art. 50bis) asks for basic safety training, as an AI reading and never as certain; a worker without it needs site information before the first day and the training within a month of it, a gap only after that month and never a block. Exemptions record a ground that needs proof, from the decree or, for a worker the company marked as a PC 124 blue-collar worker, from the PC 124 agreement, and that worker's refresher-due date is shown with its source; no end date is derived ([amendment](adr/0039-safety-qualifications.md#proposed-amendment-sourced-kinds-advice-only-5-december-2026), accepted, points 1 to 5 built locally).

Record applicable basic safety training, exemptions, qualifications, toolbox talks, risk assessments, safety coordination, incident and equipment inspection records. Minimal fitness status only when necessary.

**Delivery tickets** [BC8](belgian-construction-plan.md#ticket-bc8).

**Acceptance scenario** — Missing or expired qualification raises planning warning; actual hours always recordable; restricted incident details.

## FEAT-9ad65437-f0b7-4367-9c97-79fb2ed37c86

**Digital handover and regional project obligations**

**Status** — Partly implemented, locally, 23 December 2026: the Flemish dust rules on a site page ([ADR 0075](adr/0075-flemish-dust-rules.md), accepted by the owner) and a certificate checklist per project ([ADR 0079](adr/0079-project-certificates.md), accepted by the agent; evidence [EV-d1937b1d-90b4-4aed-a0c2-7981ef2217c7](test-and-release-evidence-details.md#ev-d1937b1d-90b4-4aed-a0c2-7981ef2217c7)).

Track applicable contract/insurance/permit conditions, defects and acceptance, PID documents, utility plans, asbestos and waste evidence, EPB/PEB by region. Export structured dossier and revision history.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — The gas references in the handover dossier ([BC40](belgian-construction-plan.md#ticket-bc40)) now have a legal source in two regions ([REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46](regulations-details.md#reg-fdaaffbd-d799-449e-9dbb-e0a7cd532c46)). Flanders, from 26 July 2026: the network user submits a conformity certificate before a new or partly new installation is put into use (decree of 29 May 2026, art. 72). Wallonia: the installer's attestation with a diagram, validated by an accredited body unless a habilitated installer made the installation (technical regulation of 12 July 2007, art. 98, § 3). Proposed, not built: the checklist cites these two articles. Brussels stays unknown.

**Dust rules, 23 December 2026** — A site recorded in Flanders shows administrators and supervisors the dust measures and speed limits of VLAREM II, chapter 6.12, as advice with its source ([ADR 0075](adr/0075-flemish-dust-rules.md), built locally).

**Regional rules as choices, 23 December 2026** — The administrator chooses which regional rules sites show. The Flemish rules for lowering groundwater, off by default, join the dust rules ([ADR 0093](adr/0093-regional-rules-as-choices.md), built locally; evidence [EV-cfedf0da-7c66-46d7-8e0a-109933d8b063](test-and-release-evidence-details.md#ev-cfedf0da-7c66-46d7-8e0a-109933d8b063)). The rules for excavated soil in Wallonia and in Brussels follow, also off by default (migration 0130; evidence [EV-a17b6e7d-2985-4845-9c0a-542724ecb96b](test-and-release-evidence-details.md#ev-a17b6e7d-2985-4845-9c0a-542724ecb96b)).

**Delivery tickets** [BC9](belgian-construction-plan.md#ticket-bc9), [BC39](belgian-construction-plan.md#ticket-bc39).

**Acceptance scenario** — Flemish, Brussels and Walloon examples, unknown scope, phased handover, expired permit and file authorisation.

## FEAT-8eeb4da2-8243-4fd5-b66a-819bdecd2240

**Belgian billing, extras and cash-flow extensions**

**Status** — Planned (P1); no implementation evidence.

Extend existing quotations/costs/progress invoices/Peppol with signed additional works, actual purchase allocation, estimate variance, applicable VAT/reverse charge, price revisions, payment ageing, reminders and disputes. Receive structured invoices via approved provider.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — Proposed, not built, from art. 5 of royal decree no. 1 and art. 1 of royal decree no. 8, now read ([REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)): the browser's "ready to send" check lists the legal particulars with their article numbers and shows the missing ones, blocking nothing on legal grounds; a reverse-charge invoice carries the words "Btw verlegd" (art. 5, § 1, 9°bis) as well as the sentence of art. 20; a final or progress invoice refers to the earlier invoices for the same job (11°), a link the server keeps intact; a company under the small-business exemption gets its own statement (10°quater); totals are in whole cents with VAT per rate. Art. 5 lists no payment reference, due date or bank account. A price-revision calculator could follow the FPS Economy note on index I-2021, which is guidance and names no legal basis; Flie would hold no index values.

**Delivery tickets** [BC10](belgian-construction-plan.md#ticket-bc10).

**Acceptance scenario** — Two progress claims, additional work, partial receipt, dispute, credit, invalid VAT classification, duplicate delivery; no double billing.

## FEAT-238190e2-bd20-405a-9620-92b9d6d8e970

**Public demo installation**

**Status** — Implemented, tested locally and deployed once to a free Cloudflare account on 30 November 2026; see [EV-74de2b71-e0ab-4230-8881-bd8419bac84b](test-and-release-evidence-details.md#ev-74de2b71-e0ab-4230-8881-bd8419bac84b).

An operator deploys a separate installation with `DEMO_MODE=public-demo`, synthetic data and no identity provider. Anyone who opens it chooses **Try Flie** as the demo administrator, supervisor or worker and uses the app with that role's normal permissions. A banner on every screen says the data is invented, shared and reset every night. Photo uploads and invitations are off, and a demo needs no R2 bucket, so it runs on free-plan products only and the account needs no payment method. Since the [ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-the-demo-company-snapshot-30-november-2026), the data is the realistic Belgian demo company with six weeks of history, moved to the current week every night. See [ADR 0016](adr/0016-public-demo-mode.md) and [D-5194dbd6-40ba-46de-9c65-3f7f357e9aa3](decisions-details.md#d-5194dbd6-40ba-46de-9c65-3f7f357e9aa3).

**Delivery tickets** None in the roadmap. [Deployment](deployment.md#public-demo-installation).

**Acceptance scenario** — On a demo host, sign in as the worker with one click and start work; sign out and sign in as the administrator and see the worker's time. Inviting someone or uploading a photo is refused with an explanation. A configured sign-in provider turns the one-click roles off. After the nightly run the company name and records are back to the demo company, moved to the current week, and every session has ended.

## FEAT-3d1e4427-7a8e-4f29-bf13-4ebdfdafecbb

**Ready-to-start check**

**Status** — Partly implemented (BC11 first slice, 3 December 2026, [ADR 0032](adr/0032-ready-to-start-check.md)): administrators open **Ready to start** on the Plan page for today or tomorrow and see each planned worker and site that is not ready, as a gap from the installation's own records or as an open question where the rule is not validated, with the next action and who is ready. Second slice done locally the same day ([ADR 0032 amendment](adr/0032-ready-to-start-check.md#amendment-a-supervisors-view-and-a-count-on-the-overview-3-december-2026), accepted): a supervisor opens the same check on **Obligations** for the published plan at the sites they supervise, and **Today**'s Overview counts the gaps and open questions for today and tomorrow, each linking to the check. Dimona references and a reminder the evening before are not built. Since 4 December 2026 the check asks nothing about how the company's own employees are engaged, leaves installation-wide unknowns to the Obligations page, and the Overview lists only days with something to say ([amendment](adr/0032-ready-to-start-check.md#amendment-fewer-repeated-questions-4-december-2026), accepted). Since 5 December 2026 a posted worker without a current Limosa reference reads as an open question with the next step from the Programme Act, art. 141: ask for the receipt before the first day and, if none is shown, the company reports the person's identity data itself; where the company is the employer, it makes the declaration. A missing A1 certificate is a question of its own, and notes on subcontractors, the self-employed and the narrow exemptions are said once under the list ([amendment](adr/0032-ready-to-start-check.md#proposed-amendment-next-action-for-a-posted-worker-without-a-limosa-reference-5-december-2026), accepted, built locally). Flie files nothing and never says a declaration is not required. Since 6 December 2026 the Limosa item names the L-1 document and the company's own report, says on today's check that the report was due before work began and is made at once, and asks the company as employer first to check that the person really is posted to Belgium ([update](adr/0032-ready-to-start-check.md#update-6-december-2026-the-rsz-instructions-and-a-proposed-check-on-the-company-as-employer-wording), accepted by the agent).

The evening before and on the day, show the office every planned worker and site that is not ready: no Dimona or Limosa reference on file where one applies, an ended engagement, a missing declaration of works or official registration link, or an expired safety qualification. Each item names the gap and the next action. Flie checks only what is recorded in the installation and never states that a government declaration exists.

**Delivery tickets** [BC11](belgian-construction-plan.md#ticket-bc11).

**Acceptance scenario (second slice)** — Publish a plan with a worker at a supervisor's site whose qualification ended last week and a worker at another supervisor's site. The supervisor opens **Ready to start** on Obligations from the Overview's count and sees the first as a gap, with no link to the dossier, and nothing of the other site; a shift planned after publishing does not show. A worker's request for the same read is refused.

**Acceptance scenario** — Plan three workers for tomorrow: one complete, one posted worker without a Limosa reference and one on a site without a declaration reference. The office sees two gaps with their actions and no gap for the first. Filling in a reference clears its gap. A worker or supervisor sees nothing beyond their own scope. A rule the project could not validate shows as unknown, not as ready.

## FEAT-4f7afb97-f765-44e3-9e51-d8b849b5cc3f

**Sector calendar in planning**

**Status** — Partly implemented: a first slice done locally with synthetic data ([ADR 0033](adr/0033-company-calendar.md), accepted). An administrator enters each day or period off (public holiday, collective rest day or building holiday, at most 42 days) by hand or from a CSV file the browser reads and checks line by line, always with where its dates come from; adjusting one means removing it and adding it again. The plan stripes days off with their name and counts the week's shifts on a day off without a reason. Planning a shift on one warns first and offers an optional reason, which the server keeps when given; it never refuses the shift ([amendment](adr/0033-company-calendar.md#amendment-a-reason-is-optional-on-a-day-off-4-december-2026), accepted, 4 December 2026). Changing the calendar changes no shift, published plan or time record, as the API test shows. Workers see the company's days off of the next 60 days under their plan on Today, also offline. For the year shown, the page lists the public holidays on a Sunday or the company's usual day off and suggests the first usual working day after each (Act of 4 January 1974, art. 9), with the PC 124 days of 2027 and 2028 set by the royal decree of 7 September 2026 offered beside them for a company under PC 124 (since the Fable review of 6 December 2026), and filled in first, still changeable, for a company that recorded joint committee 124 for its manual workers (owner decision of 8 December 2026); the administrator adds a replacement in one tap as a public-holiday entry, and prints a notice of the year's replacement days to sign, date and post by 14 December of the year before (art. 13). The 2027 and 2028 rest days of the royal decree of 4 October 2026, and the 2028 days of the agreement of 2 July 2026 with when the agreement binds (fifteen days after its notice in the Gazette, notice date not recorded; Act of 5 December 1968, arts. 25 and 26), are offered with their source ([ADR 0033 update](adr/0033-company-calendar.md#update-5-december-2026-replacement-days-have-a-default), accepted 5 December 2026). An iCalendar file is read in the browser too: the administrator picks which events to add and as which kind. A day off may be for one site or the sites of a region, and then marks only shifts planned there ([amendment](adr/0033-company-calendar.md#amendment-23-december-2026-icalendar-files-and-days-off-of-one-site-or-region), accepted by the agent on 23 December 2026). Not yet: counting days off in holiday balances or payroll.

An administrator loads the year's public holidays, the sector's collective rest days and the building holiday for the company's region into planning, from a file or by hand, and can adjust them. The planning board marks those days and warns when a shift is planned on one. The project ships no dates as law: each year's dates come from the company or from a published sector source recorded with its origin.

**Delivery tickets** [BC12](belgian-construction-plan.md#ticket-bc12).

**Acceptance scenario** — Load a synthetic calendar with one rest day and a two-week closure. Planning a shift on the rest day warns and still allows it with a reason. Changing the calendar updates the warnings without changing published shifts. An employee sees the days off on Today. For 2027 with Saturday as the usual day off, the Days off page lists 1 May, 15 August and Christmas with Monday 3 May, 16 August and 27 December suggested and the unofficial sector days shown apart; adding one makes it a public-holiday entry the plan marks, and the notice shows the posting deadline, 14 December 2026. In 2028 the royal decree's six rest days and the agreement's six are offered as two separate suggestions.

## FEAT-f56784a7-ec5a-4f14-b77c-7e2485b8e521

**Purchase requests and delivery notes**

**Status** — Partly done. Requests, orders, deliveries and differences per project are built ([ADR 0086](adr/0086-purchases-and-deliveries.md)); matching the supplier's invoice is not.

A foreman requests materials for a site or work order from the phone. The office turns the request into an order to a supplier. On delivery the worker confirms quantities and photographs the delivery note. Flie matches request, order, delivery and, once received over Peppol, the supplier's invoice, and shows differences per project.

**Delivery tickets** [BC13](belgian-construction-plan.md#ticket-bc13).

**Acceptance scenario** — Request ten units, order ten, receive eight with a photographed note, then receive an invoice for ten. The project shows the shortfall and the invoice stays unapproved until a person resolves it. A delivery confirmed twice offline counts once. A worker cannot see prices.

## FEAT-b8129734-d3ee-44e9-8ab4-19464890c291

**Expense receipts by photo**

**Status** — Partly implemented: a first slice done locally with synthetic data ([ADR 0037](adr/0037-expense-receipts.md), accepted). From a card on Today, a worker photographs a receipt and records the amount, the day, a category from a fixed list and one of today's sites, optionally a work order on it; offline it waits on the phone with its photo and is sent once. The photo is a private file counted in the photo storage budget. A decided receipt and its photo are kept for a period of their own, set under **Settings → Record retention** in whole years from 1 to 30, seven by default, and deleted after 31 December of that many years after the year of the decision ([ADR 0037 amendment](adr/0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026), accepted 5 December 2026, built locally). A supervisor of the site or an administrator approves it or rejects it with a reason from the Overview's link; workers see only their own receipts and supervisors only their sites'. The review page totals approved receipts per project and downloads a CSV of them for the accountant. A second slice is built locally and accepted by the owner ([ADR 0037 amendment](adr/0037-expense-receipts.md#amendment-correcting-a-rejected-receipt-and-other-days-on-the-phone-3-december-2026), accepted): the worker corrects a rejected receipt and sends it again, also offline, keeping each rejection and its reason in its history, and picks any day of the past year on which they worked on a site. Since 6 December 2026 a receipt may carry an optional supplier name and invoice number ([ADR 0037 amendment](adr/0037-expense-receipts.md#proposed-amendment-supplier-and-invoice-number-on-a-receipt-6-december-2026), accepted, built locally): the approver fills them in or corrects them at approval, and the worker's form asks for them only when the administrator switches it on under Company choices (off by default). Not yet: reimbursement through payroll and matching with purchases.

A worker photographs a receipt for parking, fuel or a small purchase, enters the amount and picks the site or work order. A supervisor approves it. Approved expenses count as project costs and appear in an export for the accountant. Receipts are private files with the same retention controls as photos.

**Delivery tickets** [BC14](belgian-construction-plan.md#ticket-bc14).

**Acceptance scenario** — Submit a receipt offline, reconnect and see it once. A supervisor of another site cannot open it. A rejected receipt keeps its reason and adds no cost. The export lists approved receipts with date, amount, project and worker reference.

## FEAT-234e6410-10d3-4b35-87c8-6e6079987692

**Temporary agency workers and agency invoices**

**Status** — Partly done. The first slice works locally with synthetic data ([ADR 0038](adr/0038-agency-workers.md), accepted): an employer is marked as a temporary work agency; administrators type per agency and week the invoice reference and each worker's invoiced hours under **Payroll → Agency invoices**, see the difference with the approved hours, and accept or dispute each line with a note. Since the [amendment of 3 December 2026](adr/0038-agency-workers.md#amendment-agency-workers-in-the-payroll-file-and-guidance-on-the-chain-accepted-3-december-2026) (accepted), the days a temporary work agency pays follow a company choice under **Settings → Payroll file**: left out of the payroll file and listed as paid by the agency (the default), included with the agency in an extra column, or included like any other day; the reconciliation balances under each. The project chain and the agency invoices page say, as guidance with RSZ's source, that RSZ treats the agency as a subcontractor in the declaration of works. Not yet: receiving invoices over Peppol, amounts and rates, comparing an invoice with only the agency's days in a week split with the own company, confirmation of the default by a payroll office, and a validated official registration under the agency's number ([Q-98da0e39-f7df-4816-8979-129e392d5f4f](open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f)).

Record a temporary agency worker under the agency as employer, with the dated engagement. Their approved hours in Flie are compared with the hours on the agency's invoice per week, and differences are listed for the office.

**Delivery tickets** [BC15](belgian-construction-plan.md#ticket-bc15).

**Acceptance scenario** — An agency worker has 38 approved hours in a week and the invoice lists 40. The office sees a two-hour difference and can accept or dispute it with a note. Ending the engagement keeps the history. Official registrations for that worker use the agency's company number. With the default choice, that week's payroll file has no line for the agency worker, the payroll page lists them as paid by the agency with 38 hours, and the file still matches the approved figures.

## FEAT-86f3ca5f-d59e-4fc4-b8a1-fc84c88ddeea

**Municipal permits with expiry reminders**

**Status** — Partly implemented: a first and a second slice done locally with synthetic data ([ADR 0036](adr/0036-site-permits.md) and its [amendment of 5 December 2026](adr/0036-site-permits.md#proposed-amendment-the-crew-reads-the-sites-permits-on-today-5-december-2026), accepted), and reminders by e-mail to the company's own mailbox, off until an administrator turns them on under **Settings → Reminders by e-mail**, sent once per permit and last day by the nightly run and tested with the mock provider only ([ADR 0052](adr/0052-permit-reminders-by-email.md), accepted by the agent). On a site's page an administrator records the permits a municipality or road authority issued (container, scaffold or crane on the public road, parking ban, road closure, or another with a name), with who issued it, the reference, the first and last day and the conditions, never a copy of the document; extends one by changing its last day, which the audit trail records as an extension, or removes one recorded by mistake. The site's supervisor reads them there, and the server refuses another site's permits. The crew assigned to a site that day reads its permits not ended yet on **Today**, as kind, reference, days and conditions, never who issued them, with a line that the screen is not the permit, its file or a certified copy; another site's identifier answers 404. Administrators may type optional "notice posted", "start letter sent" and "must start by" dates, each with a short regional explanation; Flie counts no term and nothing blocks. The Overview reminds administrators of permits ending within a number of days set under **Settings** (14 until changed). The Plan lists, for the week on screen, shifts planned on a site after a permit recorded for it ended with no later permit of the same kind, and the ready-to-start check shows the same gap; extending the permit clears it. A site with no permit recorded shows nothing: Flie requests no permit and decides no permit duty. Ended permits go under ended-record retention. Not yet: uploading the document, reminders by e-mail or push, the GIPOD reference (proposed, not accepted) and BC9's regional permit conditions. Also proposed and not built (6 December 2026, [fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)): optional dates the office types for a start notice, a residents' letter and a GIPOD project request; sources are in [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362). A **signalling authorisation** kind, with a dated regional note per site (the 1975 Road Code before 1 June 2027; from then art. 55 of the Flemish traffic regulation and "rule not recorded" for Brussels, each with the 1999 keep-and-show rule as not recorded repealed, and the Walloon 2020 decree's show-on-request and daily-check line; reviewed by Fable), was accepted by the agent and built locally on 6 December 2026 ([implementation note](adr/0036-site-permits.md#implementation-note-the-signalling-authorisation-kind-6-december-2026), migration 0077, [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6)).

Record per site the permits a municipality or road authority issued, such as occupying the public road with a container, scaffold or crane: reference, dates, conditions and the document. Remind the office before a permit ends and show the site as uncovered when work is planned beyond its end date. Flie requests no permit and decides no permit duty.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — Corrections and proposals from the texts now read; none is built by this note ([REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362), [ADR 0036](adr/0036-site-permits.md)). The built help text for "notice posted" says, for Brussels and Wallonia, "before the works start". For Brussels that is too short: the notice goes up at least eight days before the site opens (decree of 8 September 2011, art. 4). For Wallonia the copy on site is certified by the municipality or the delegated official, not by the Government. Proposed: correct both lines; an optional date "setting-out validated by the college on" for a Walloon permit that covers new building (CoDT art. D.IV.72); a dated help line that Flemish permit-free renovation with stability works needs an appointed architect since 5 September 2026; a dated help line that Ghent's occupation tax is owed by the permit applicant from 1 January 2027; and office-typed dates such as "14-day notice to the mayor sent on" for a Ghent site. The optional date "notification acknowledged on" has almost no use left, because the Flemish list of notifiable acts was repealed from 1 March 2026. Flie still requests no permit, decides no permit duty and computes no tax.

**Delivery tickets** [BC16](belgian-construction-plan.md#ticket-bc16).

**Acceptance scenario** — A permit ends on Friday and a shift is planned for the following Monday. The office gets a reminder a configured number of days before and the plan shows the gap. Extending the permit clears it. The document is visible to the office and the site's supervisor only.

## FEAT-6d6c772f-5fce-41c3-8854-d17c84b660ab

**Renovation premium paperwork for the customer**

**Status** — Partly implemented: done locally with synthetic data, 23 December 2026 ([ADR 0088](adr/0088-renovation-premium-sheet.md), accepted by the agent; migration 0147). From an invoice, administrators open **Renovation premium sheet**, mark the lines it concerns and see what the region asks and what is missing: Flanders by category and application date, Brussels by invoice details and annex code. They print the sheet and keep it as issued, word for word. Not yet: Wallonia, facts taken from the quotation line, and a worker's certificate number from the safety records. Nothing is validated by a specialist.

For a private customer who applies for a regional renovation premium, produce the invoice details and the contractor's statement that the region asks for, from the approved quotation, work and invoice. Rules and forms are versioned by region and date and come from the region's own published requirements, recorded with their source.

**Note, 6 December 2026** ([fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)) — Wallonia stays "not supported". The two Walloon decrees of 24 September 2026 repair the transitional rules of the temporary regime; the regime planned from 1 October 2026 is not saved. A customer who ordered before 14 February 2025 applies by 30 September 2027 with the contractor's dated and signed quotation, a fact to show once a Walloon rule source exists (proposed, not built; [REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b](regulations-details.md#reg-4a1509f9-2516-49f2-b35a-2d54b5d1a01b)).

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — The Flemish forms are now read: nine contractor certificates for Mijn VerbouwPremie and the information sheet of 1 June 2026 (forms and guidance, not law), with their legal basis in the single-desk decree of 4 February 2022, art. 3 ([REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b](regulations-details.md#reg-4a1509f9-2516-49f2-b35a-2d54b5d1a01b)). Proposed, not built: the evidence sheet follows the order of the form; it takes the final invoice (date, number, amount including VAT); it asks whether the customer applied before 1 March 2026, because the technical rules differ by application date; it warns and never ticks a declaration, signs or produces the official form as if signed; and for subcontracted work it says the certificate comes from the subcontractor who did the work. Wallonia stays "not supported": the ministerial decree of 10 November 2026 only corrects a material error and is not the new regime.

**Delivery tickets** [BC17](belgian-construction-plan.md#ticket-bc17).

**Acceptance scenario** — For a synthetic renovation in one region, generate the statement for an invoice and show which required field is missing. A region or category without a validated rule shows as not supported. Changing a rule version does not alter a statement already issued.

## FEAT-6edc9ca9-935b-4c26-a1c9-6a2398e33d13

**Customer access per project**

**Status** — Partly done. Customer accounts by invitation, confirmed visits and "I can't be there" work locally with synthetic data ([ADR 0029](adr/0029-customer-access.md#first-slice-3-december-2026)), and so does the read-only link: it shows the visits, expires within 90 days, can be revoked and counts its openings ([second slice](adr/0029-customer-access.md#second-slice-the-read-only-link-3-december-2026)). Customers are deactivated when access ends, and administrators export and erase them; customers and visits follow ended-record retention ([amendment](adr/0029-customer-access.md#amendment-ending-access-export-and-erasure-accepted-3-december-2026), accepted by the owner on 3 December 2026). Progress photos the office chooses show in the customer's area and on the read-only link ([third slice](adr/0029-customer-access.md#third-slice-progress-photos)). Approvals are planned.

A customer of the company signs in, after an invitation, to follow their own projects: when the company is coming (a date and a morning, afternoon or whole-day window, what to prepare, and any move), and later selected progress photos, extra works to approve and the handover sign-off. The customer can say they cannot be there; the office decides. For small jobs the office may share a read-only link instead, which shows the visits and selected photos, expires and can be revoked. Customers never see worker names, hours, costs or other projects.

**Delivery tickets** [BC18](belgian-construction-plan.md#ticket-bc18).

**Acceptance scenario** — Invite a customer to one project and confirm a visit for Tuesday morning, then move it to Thursday: the customer sees "moved from Tuesday morning to Thursday morning", flags that they cannot be there, and the office sees the flag. The customer cannot open another project. A read-only link shows the visit and two selected photos; once revoked it shows nothing.

## FEAT-10962736-98ef-49d7-98f7-f708036e137d

**Snag list at handover**

**Status** — Partly done. The first slice works locally with synthetic data ([ADR 0040](adr/0040-snag-list.md), accepted): workers on the sites they are assigned to today, the site's supervisors and administrators record snags with where, what is wrong, who fixes it and photos, offline through the outbox; they go from open to fixed to accepted, and only managers accept or reopen. The site page and Today count open snags, administrators see the project's open count, and the browser prints the handover list for a site or a project, or for one company. The second slice ([ADR 0040 amendment](adr/0040-snag-list.md#amendment-a-read-only-link-per-subcontractor-accepted-3-december-2026), accepted) gives a subcontractor a read-only link, made by an administrator for one site, that shows only that company's snags there with their photos and allows no action; it expires within 90 days, can be revoked and counts its openings. There is no subcontractor role ([closed question](open-questions-details.md#q-d19990ae-18a6-4a67-94b8-1743ee9b496e)), so a subcontractor cannot mark its own snags fixed.

At handover, record each defect with a photo, location, description and the responsible party, on site and offline. Track each item until it is fixed and accepted, and include the list in the handover file.

**Delivery tickets** [BC19](belgian-construction-plan.md#ticket-bc19).

**Acceptance scenario** — Record three snags offline in one visit, assign one to a subcontractor and close it with a photo. The open count on the project falls to two. The handover file lists all three with their states. A subcontractor's supervisor sees only the items assigned to their company.

## FEAT-ba0de658-1a49-4851-a35d-363c67174b8f

**Multilingual crew messages**

**Status** — Partly done. The first slice works locally with synthetic data ([ADR 0034](adr/0034-crew-messages.md), accepted 3 December 2026): administrators and a site's supervisors send an instruction or safety note to the crew of today or tomorrow with up to five versions they type themselves or, where their browser has a built-in translator, that it suggests on the device for them to check ([amendment](adr/0034-crew-messages.md#amendment-suggestions-from-the-browsers-built-in-translator-3-december-2026)); each phone shows the version in its message language, chosen on the device, or the original marked as not translated; workers confirm online and the sender sees who confirmed in which language. Editing, withdrawing, several sites at once, notifications and reminders are not built.

Send a site instruction or safety note to a crew and show it to each worker in their chosen language. Translations are entered or reviewed by a person. A message can ask for confirmation that it was read.

**Delivery tickets** [BC20](belgian-construction-plan.md#ticket-bc20).

**Acceptance scenario** — Send a note in Dutch with a French version to a crew of two. Each worker sees it in their language on Today and confirms it. A worker whose language has no version sees the original, marked as untranslated. The sender sees who confirmed.

## FEAT-0be340a2-436a-47e5-a7f8-27ea430e5779

**Low-emission zone check for vehicles**

**Status** — Partly implemented: the first slice works locally with synthetic data ([ADR 0035](adr/0035-low-emission-zones.md), accepted). Flie ships no zone rule. Administrators record each vehicle's fuel, category and Euro standard, each zone and versions of its criteria from a day with the published source and the day it was read, and which site lies in which zone. The Plan page warns when the version in force keeps a planned vehicle out; the planner assigns another vehicle or keeps the plan with a reason, tied to that version, so a newer version warns again. A site with no zone, a day without a version, or a vehicle without its facts is listed as not checked, never as allowed. Administrators only. Not yet: exemptions as records, and criteria shipped with the release. Since 4 December 2026 shifts at sites in no zone are not listed as not checked ([amendment](adr/0035-low-emission-zones.md#amendment-sites-in-no-zone-are-not-listed-4-december-2026), accepted). Since 5 December 2026 an administrator records day passes, which answer a warning on their day and are counted per vehicle, zone and calendar year against the number the office typed into the rule version (shown as unknown when none, never refused); a van's N1 weight class is recorded and criteria can split vans by class; and a Euro standard is estimated from the first registration date with the zone region's table, marked as estimated, warning but never counted as allowed ([amendment](adr/0035-low-emission-zones.md#proposed-amendment-day-passes-weight-classes-and-estimated-standards-5-december-2026), accepted, migration `0065`, built locally). An administrator withdraws a pass recorded by mistake, with an optional reason; it no longer counts or answers the warning, and the same day can have a new pass ([implementation note](adr/0035-low-emission-zones.md#implementation-note-withdrawing-a-day-pass-5-december-2026), migration `0070`, built locally). Not yet: derogations and permits as records, mobile cranes, hybrids' CO₂ and the N2 mass split. Proposed and not built (6 December 2026, [fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)): a hint that the certificate of conformity carries a letter code for the Euro sub-stage, with a sourced lookup, and a value for Euro 6e, which the list of standards lacks and no saved zone text names ([REG-a369e077-a654-4e3f-b307-d2831aaaa87f](regulations-details.md#reg-a369e077-a654-4e3f-b307-d2831aaaa87f)).

Record each vehicle's emission class and each site's low-emission zone, if any. Warn when a vehicle that may not enter a zone is planned for a site inside it. Zone rules are versioned by city and date from the city's published rules, recorded with their source.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — Regulation (EU) No 582/2011 is now read ([REG-a369e077-a654-4e3f-b307-d2831aaaa87f](regulations-details.md#reg-a369e077-a654-4e3f-b307-d2831aaaa87f)). It has no "Euro VId" or "Euro VIe": heavy vehicles carry a letter, with D for all vehicles from 1 September 2019 and E from 1 January 2022. A first registration date cannot tell D from E, so Flie keeps giving no estimate for a Brussels heavy vehicle. Proposed, not built: the hint beside the Euro field cites field 47 of the certificate of conformity (Regulation (EU) 2020/683, Annex VIII).

**Delivery tickets** [BC21](belgian-construction-plan.md#ticket-bc21).

**Acceptance scenario** — Plan an older van for a site marked as inside a zone. The planner sees a warning and can choose another vehicle or keep the plan with a reason. A site with no zone or a zone without a validated rule gives no warning and says the rule is unknown.

## FEAT-efc81121-e139-4548-b4bd-d2f8aec2e05b

**Working-time advice and catch-up rest**

**Status** — Partly implemented: the ticket was accepted by the project owner on 5 December 2026, proposed that day from a reading of the texts in `legal-sources/`; nothing validated by a specialist. First slice built locally on 5 December 2026 ([ADR 0044](adr/0044-working-time-advice.md), accepted 6 December 2026): working-time notes on the weekly review, worked out in the browser. The catch-up rest ledger for administrators, with a planned absence marked as a catch-up rest day, was built locally on 6 December 2026 ([amendment](adr/0044-working-time-advice.md#amendment-the-catch-up-rest-ledger-6-december-2026), accepted by the agent on 6 December 2026). The company's working-time arrangements (normal week, 9-hour day, a worker's voluntary overtime or Saturday agreement), which change the wording of the notes, were built locally on 6 December 2026 ([amendment](adr/0044-working-time-advice.md#amendment-the-companys-working-time-arrangements-6-december-2026), accepted by the project owner on 6 December 2026). The yearly counts of royal decree no. 213 (Saturday hours against 96, extra hours against 180, days above 1h30) on an administrator page, **Yearly hours (construction)**, worked out in the browser as advice only, were built locally on 6 December 2026 ([amendment](adr/0044-working-time-advice.md#amendment-the-yearly-counts-of-royal-decree-no-213-6-december-2026), accepted by the agent on 6 December 2026). The worker's view on Today and notes from the plan are planned. Fifth slice built on 23 December 2026 ([ADR 0044 amendment](adr/0044-working-time-advice.md#amendment-notices-of-weekend-work-and-notes-from-the-plan-23-december-2026), [EV-cafc07b1-e0f5-4dea-ac37-82df686bfcca](test-and-release-evidence-details.md#ev-cafc07b1-e0f5-4dea-ac37-82df686bfcca)): the letter to the social inspector for weekend and public-holiday work, and notes on the planned week.

From recorded and approved time and the plan, show each worker's hours against the Labour Act limits (11 hours a day and 50 a week, art. 27, § 1; 11 hours' rest, art. 38ter; a break after six hours, art. 38quater; catch-up rest within the six days after a Sunday, art. 16; Sunday, public-holiday and night work) and the sector's yearly counts of extra and Saturday hours, with the article each note comes from. Keep a ledger of catch-up rest owed with its due day, marked granted when a rest day is planned, which each worker sees for themselves on Today. The derogations the company relies on are company choices that change the wording. Warnings only: nothing is refused, no pay is computed and nothing is filed.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — Read and not yet in the advice ([REG-f8914123-76ae-408a-ad42-755998d8c635](regulations-details.md#reg-f8914123-76ae-408a-ad42-755998d8c635)): the PC 124 overtime recovery year runs from 1 April to 31 March, or 1 July to 30 June for heating, ventilation, air-conditioning and sanitary installers (agreement of 12 June 2014, art. 6), which is not the calendar year of royal decree no. 213; and the royal decree of 16 April 1998 does not count as a night-work regime a schedule whose workers work only between 6:00 and 24:00 or usually start from 5:00. Proposed, not built: keep the two yearly counts apart in the wording; an optional company choice for an approved accession act and for road works ordered by the authorities (internal limit 280 hours, agreement of 30 September 2019); and the labour inspection's regional directorate as a suggested address for the weekend-work letter, with the page's fetch date, never as the legally competent addressee. Advice only; no count changes.

**Delivery tickets** [BC22](belgian-construction-plan.md#ticket-bc22).

**Acceptance scenario** — A worker with approved 10 h Monday to Thursday and 6 h Friday sees "above 40 h" and "above 9 h on 4 days"; an extra Saturday of 6 h shows "above the 50-hour ceiling"; a Sunday shift adds a catch-up rest line due within six days, and planning a rest day marks it granted. The export still downloads.

## FEAT-fec030f5-4c9a-45bd-afae-897fa5947227

**Prior notice and safety coordination per site**

**Status** — Partly implemented: first slice done locally, 6 December 2026 ([ADR 0046](adr/0046-site-coordination.md), accepted by the agent): administrators record the facts per site and the site page advises the notice days and whether a coordinator is needed, with the article, as advice; supervisors read it, workers see nothing. Second slice done locally, 6 December 2026 ([ADR 0046 amendment](adr/0046-site-coordination.md#amendment-the-coordinator-as-a-person-already-in-flie-6-december-2026), accepted by the project owner): the coordinator may be linked to a worker or member already in Flie, and the site's supervisor sees that person's name. Third slice done locally, 23 December 2026 ([ADR 0046 amendment](adr/0046-site-coordination.md#amendment-counting-from-the-plan-and-the-chain-23-december-2026), accepted by the agent): the form counts days, crew, man-days and contractors from the plan and the chain for the office to correct and save. Also done locally ([ADR 0046 amendment of 7 December 2026](adr/0046-site-coordination.md#amendment-figures-from-the-plan-and-the-chain-and-gaps-in-the-ready-to-start-check-7-december-2026), accepted by the agent; migration 0106): a missing notice or coordinator as a gap in the ready-to-start check; and the days the coordinator's link is kept after archiving as a setting under Record retention (1 to 365). Also done locally, 23 December 2026 ([ADR 0046 amendment](adr/0046-site-coordination.md#amendment-the-prior-notices-data-of-annex-ii-23-december-2026), accepted by the agent): an administrator shows and copies the twelve items of annex II, filled as far as Flie knows them. Not yet: each risk activity's own days, and the figures for supervisors. Accepted by the project owner on 5 December 2026; nothing validated by a specialist.

Per site, record the facts that decide a prior notice and a safety coordinator (surface, risk activities, the notice sent, the coordinator appointed), count planned days, peak crew, man-days and companies on site from the plan and the chain, and advise when a prior notice is likely needed and by which day to send and post it (royal decree of 25 January 2001, arts. 45 and 46: sent at least 15 calendar days and posted at least 10 calendar days before the works start), whether a coordinator is needed before work starts and who appoints one (art. 4decies), and which safety records the company keeps. Advice only; missing facts show unknown.

**Delivery tickets** [BC23](belgian-construction-plan.md#ticket-bc23).

**Acceptance scenario** — A 180 m² site with roof work over a 6 m fall for 8 days, one subcontractor and a first shift on 20 January shows on 3 January "send the prior notice by 5 January, post it by 10 January" and "coordinator needed before 20 January"; recording both clears them. Linking the coordinator to a worker already in Flie shows the site's supervisor "Coordinator to contact on site: <name>"; erasing that worker removes the link and keeps the company. With the site planned for tomorrow, its start recorded as tomorrow and two contractors but no coordinator recorded, the ready-to-start check shows the coordinator as a gap; recording the appointment clears it.

## FEAT-ddc05538-49b8-4f64-9f32-c2fb45ed9a5c

**Private-customer quotation and contract checks**

**Status** — Partly implemented: done locally with synthetic data, 23 December 2026 ([ADR 0087](adr/0087-private-customer-contract-checks.md), accepted by the agent; migration 0122). Administrators record the insurance once on **Quotations** and the answers per quotation, not per project; the page shows the advice with its article, and the customer copy prints the insurance mention and, where the right applies, the Dutch official withdrawal model. Not yet: an official French model, the works done taken from invoices, and reminders. Nothing is validated by a specialist.

For a private customer's quotation, show the ten-year liability insurance mention filled in from company settings, the Breyne Act checklist with each item present or missing, a warning when a deposit or a claim exceeds what the Act allows (a deposit at most 5% of the total price: Breyne Act art. 10), the doorstep withdrawal information where it applies (not for contracts for the construction of new buildings or the substantial conversion of existing ones: Economic Law Code art. VI.73, 14°) and the earliest final acceptance. Optional facts per quotation, each yes, no or ask the adviser, drive what is shown. Advice only; the quotation can always be sent.

**Delivery tickets** [BC24](belgian-construction-plan.md#ticket-bc24).

**Acceptance scenario** — A quotation for a private customer marked Breyne, architect required and signed at the customer's home shows the insurance mention, lists the regional subsidies annex as missing, warns that a 10% deposit exceeds 5% and shows the withdrawal text; marking the works a substantial renovation removes the withdrawal text and says why.

## FEAT-90c56f52-e469-4ad2-ab2e-ee552b723048

**Public works claims, deadlines and acceptances**

**Status** — Partly implemented, locally, 23 December 2026: administrators mark a project as a public works contract, type its claims and see the periods, and a site's supervisors see the days without amounts ([ADR 0082](adr/0082-public-works-contracts.md), accepted by the agent; evidence [EV-146c5ffe-f84f-45ee-821e-f639e8f95d57](test-and-release-evidence-details.md#ev-146c5ffe-f84f-45ee-821e-f639e8f95d57)). A claim has a detailed statement from the accepted quotation's items to print and sign, and the contract reference goes into the e-invoice file ([ADR 0094](adr/0094-claim-detailed-statement.md), migration 0129; evidence [EV-b4d54f32-9104-4c63-807d-d9e6101b3d75](test-and-release-evidence-details.md#ev-b4d54f32-9104-4c63-807d-d9e6101b3d75)). Quantities from approved hours are not built. Accepted by the project owner on 5 December 2026; nothing validated by a specialist.

For a public contract, record the claim, the authority's record, the invoice and the payment with their days, and show the invoice and processing deadlines, days late with the interest rule cited, the acceptance windows, the end of the warranty and which half of the guarantee is due back (royal decree of 14 January 2013, arts. 69, 93 and 95; the invoice is asked within five days of the authority's record, art. 95, § 2, 2°). Flie files nothing on a government portal and moves no money.

**Delivery tickets** [BC25](belgian-construction-plan.md#ticket-bc25).

**Acceptance scenario** — A €250,000 municipal contract with a 5% guarantee: a claim on 2 March and the authority's record on 20 March show the invoice due by 25 March; with no payment recorded after the deadline the project shows "late by 1 day"; provisional acceptance on 1 September shows €6,250 of guarantee due back. A supervisor sees dates but no amounts.

## FEAT-457e4686-f17b-42f7-88e3-576eefad0a45

**Working with another company's crew**

**Status** — Partly built: accepted by the project owner on 5 December 2026; proposed that day from a reading of the texts in `legal-sources/`. The lending question on the Plan page is built locally ([ADR 0047](adr/0047-another-companys-crew.md), accepted by the agent on 6 December 2026), and so are lending notes that answer it ([amendment](adr/0047-another-companys-crew.md#amendment-lending-notes-6-december-2026), accepted by the owner on 6 December 2026), and the instructions clause on each contract of the chain with the note on crew messages ([amendment](adr/0047-another-companys-crew.md#amendment-the-instructions-clause-and-the-note-on-crew-messages-7-december-2026), accepted by the agent on 7 December 2026), and the same note on the Plan page before publishing, with the works-council duty beside a recorded clause ([amendment](adr/0047-another-companys-crew.md#amendment-23-december-2026-the-note-on-the-plan-and-the-works-council), accepted by the agent on 23 December 2026). Nothing validated by a specialist.

Point out, from what Flie holds, when the company gives instructions to another employer's workers without a written contract listing them, and when an own worker is planned on another company's project, which may be lending. One note or question each, with the article; nothing is blocked or filed.

**Delivery tickets** [BC26](belgian-construction-plan.md#ticket-bc26).

**Acceptance scenario** — A crew message to a subcontractor's two workers on a shared site shows the note once; ticking the clause on the chain removes it. Planning an own employee on a project without the own company in its chain shows the lending question, and the plan still publishes. Recording a lending note for the planned days answers it.

## FEAT-66a7f551-9e76-4549-9673-01c9322f1074

**Ground works and utility plans**

**Status** — Partly implemented: first slice done locally, 7 December 2026 ([ADR 0066](adr/0066-ground-works-and-utility-plans.md), accepted by the agent; migration `0093`): the office's record per work order (mechanical ground works, plan request reference, request and receipt days), a finding of an unexpected cable or pipe recorded offline by the assigned worker or a supervisor with photos, and whom the office told and when. Nothing blocked, no KLIP service called. Accepted by the project owner on 5 December 2026; nothing validated by a specialist. Second slice done locally, 16 December 2026 ([ADR 0069](adr/0069-ground-works-gap-and-walloon-notice.md), accepted by the owner; no migration): the ready-to-start note "ground works planned, no plans recorded as received" for a marked order planned that day on a Flemish site (an unknown where the region is not recorded), the Walloon 24-hour note on a finding for the office and the site's supervisor, with no countdown, and the early-request note on the office's form; all advice, with source and "not validated by a specialist", no penalty wording. Third slice done locally, 23 December 2026 ([ADR 0090](adr/0090-works-near-pipelines.md), accepted by the agent; migration `0124`): the days of the steps near a transport pipeline with one ready-to-start line, text for the crew near a gas pipe, and a company choice to leave out the note on utility plans. Not built: the Walloon countdown, plan validity and the help-text line.

Record per work order whether mechanical ground works are planned, the KLIP plan request and the day the plans arrived, and let a worker record offline a cable or pipe the plans did not show, with photos and whom the office told. Flanders first. The ready-to-start gap and regional deadlines are added only when a pilot company asks and a specialist validates them; until then these are records without a rule.

**Note, 6 December 2026** ([fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)) — Starting ground works before the plans arrive was already an offence before 8 September 2026; that day only the penalty changed and the Flemish enforcement framework started to apply. The agency can suspend a professional plan requester's registration for not requesting plans or requesting late, not for starting before they arrive, so no help text should link the two. No saved text obliges a crew to keep the plans on site; inspectors may demand documents and accept a digital form. Sources are in [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362).

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — A new source for the records, not a rule ([REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46](regulations-details.md#reg-fdaaffbd-d799-449e-9dbb-e0a7cd532c46), [D-659ee5a9-aba1-4633-b78f-e4f390e8a727](decisions-details.md#d-659ee5a9-aba1-4633-b78f-e4f390e8a727)): chapter 8 of the Flemish gas safety decree of 29 May 2026 (start given as 26 July 2026) puts duties on whoever works near gas distribution pipes. Works do not start before the KLIP plans have arrived (art. 42), the plans are on site for the duration of the works (art. 46), and a mismatch with the plans or any damage is reported to the operator at once (arts. 43, 50 and 53). Proposed, not built: an optional on-site checklist for a mechanical ground-works order near gas, with these lines and their source.

**Delivery tickets** [BC27](belgian-construction-plan.md#ticket-bc27).

**Acceptance scenario** — A Flemish work order flagged as ground works for tomorrow with no plans received appears on the ready-to-start check as advice, and typing the receipt day clears it; a finding on a Walloon site shows the office the 24-hour note, never the worker. A worker records an unmapped water pipe offline with two photos; back online the administrator sees it and records whom they told, and a replay creates no duplicate.

## FEAT-3a312cde-7c7c-4aca-852e-51a884673801

**Belgian crews working abroad**

**Status** — Partly done: accepted by the project owner on 5 December 2026; proposed that day from a reading of the texts in `legal-sources/`. First slice built locally with synthetic data ([ADR 0048](adr/0048-crews-abroad.md)): a site's country and the open question for an own worker without a Belgian A1 that day. Second slice, 7 December 2026 ([amendment](adr/0048-crews-abroad.md#amendment-7-december-2026-months-abroad-the-obligations-page-and-worker-questions-for-sites-abroad)): per own worker and country, the calendar months planned or worked on sites in that country, shown to administrators next to the 24 months of art. 12 and never merged with Limosa's; no Belgian evaluation on the Obligations page for a site abroad; no posting or Limosa question for a worker planned that day only abroad. Third slice, 23 December 2026 ([ADR 0048 amendment of 23 December 2026](adr/0048-crews-abroad.md#amendment-23-december-2026-a-possible-replacement-and-the-official-a1-request), accepted by the agent): the check asks administrators whether an own worker who came to a site abroad after a colleague's last planned day there replaces that colleague, and links to the official A1 request; it records nothing. Nothing validated by a specialist.

Mark a site as outside Belgium with its country, and show on the plan and the ready-to-start check when an own worker planned there has no A1 recorded, how many months they have been planned and worked in that country against the 24-month limit on the expected duration, and when a posting would replace another posted worker (Regulation 883/2004, art. 12, § 1). Questions only; Flie requests no A1.

**Delivery tickets** [BC28](belgian-construction-plan.md#ticket-bc28).

**Acceptance scenario** — Two workers planned tomorrow on a site in a Dutch town, one with a Belgian A1 valid that day: the office sees one open question, and recording the second A1 clears it. Nothing blocks planning.

## FEAT-2d6e445e-65e1-4c11-9b9b-6788f1c30d52

**Joint committee and worker category per engagement**

**Status** — Partly implemented: proposed on 5 December 2026 from a second reading of the texts in `legal-sources/` and accepted by the project owner on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). First slice built locally on 6 December 2026 with synthetic data ([ADR 0050](adr/0050-joint-committee-per-staff-group.md), accepted by the agent; evidence [EV-45f9f156-15b4-400f-87aa-cd176fd8d870](test-and-release-evidence-details.md#ev-45f9f156-15b4-400f-87aa-cd176fd8d870)): **Settings → Joint committee**, for administrators only, records the committee per staff group from a date and shows the helper. The per-engagement mark (owner checklist item 178) was accepted by the owner on 16 December 2026 ([D-8decdb08-01de-49df-bb37-6c2b38d7e1bf](decisions-details.md#d-8decdb08-01de-49df-bb37-6c2b38d7e1bf)) and built locally the same day with synthetic data (migration 0099): administrators record *Manual worker*, *Other staff* or *Not recorded* per engagement on **Workers**; a supervisor reads it only for workers with an assignment at a site they supervise; workers never see it. The decree-213 notes (the Saturday note on Hours and the yearly counts) show plainly for a manual worker when the company records 124, add "if this worker is under PC 124" when either value is unknown, and leave out other staff. The safety refresher and the payroll's rest-day lines keep their own PC 124 blue-collar mark (ADR 0039); the calendar's rest days and the mobility, weather and catch-up rest notes are company-level and unchanged. Not yet reviewed by Fable.

Record, with a "from" date, the joint committee the company's social secretariat uses for manual workers and for other staff, and per engagement whether the worker is a manual worker. The PC 124 notes elsewhere in Flie (mobility, the first weather day, rest days, decree-213 counts, the safety refresher, construction catch-up rest) then show only for PC 124 manual workers, and with "if this worker is under PC 124" when nothing is recorded. A helper lists the trades in each joint committee's scope article. Flie decides no committee and blocks nothing.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — The worker-categories agreement of 12 June 2014 and its amendment of 30 September 2019 are now read ([REG-f8914123-76ae-408a-ad42-755998d8c635](regulations-details.md#reg-f8914123-76ae-408a-ad42-755998d8c635)); both are deposited texts with no binding decree in the copies. Proposed, not built: the category list I, IA, II, IIA, III and IV with team leader and foreman, and reminder dates the browser works out from the hiring date, never a decision: evaluation due by 9 months for a category I starter; the category II wage from 6 months and category IIA by 24 months for a category IA starter and for a worker hired after an IBO, FPI-E or PFI. That last fact is optional and visible to the office only. The text says only the employer judges the grade.

**Delivery tickets** [BC29](belgian-construction-plan.md#ticket-bc29).

**Acceptance scenario** — A synthetic company records PC 124 for manual workers from 1 January 2026; a Sunday shift for a manual worker and an office worker shows the decree-213 counts and the 2027 rest-day warning for the manual worker only. Clearing the company value shows that worker's notes with "if this worker is under PC 124". Nothing blocks planning.

## FEAT-85091cbf-513c-4ffd-acc7-4ddcec016715

**Collective-agreement sources for rates and dates**

**Status** — Partly: the list of agreements is built locally (23 December 2026, [ADR 0074](adr/0074-collective-agreement-sources.md)); company entries and exported periods are planned. Proposed on 5 December 2026 from a second reading of the texts in `legal-sources/` and accepted by the project owner on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)); nothing validated by a specialist.

Keep one list of the collective agreements behind Flie's suggested amounts and dates, with registration number, dates, Gazette notice and any royal decree making it generally binding. Each rate or date table points to its agreement; the browser shows from when it binds (15 days after the Gazette notice: Act of 5 December 1968, arts. 25 and 26), flags ended agreements and lists exported periods a later decree or version covers, without changing kept suggestions. Flie computes no pay and fetches nothing.

**Note, 6 December 2026** ([fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)) — The binding decrees for the PC 124 wage-scales agreement of 2014 and its amendments to 2023, the working-conditions agreement in force from 2011 and the travel agreement of 2019 are now saved, so those entries can carry their decree and Gazette date. Copy `pc124-conditions-cao-2011-binding-2012-09-20-b` binds an agreement that ended on 31 December 2010 and should not be an entry. The 2023 and 2026 travel agreements keep "binding decree not saved".

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — A dated fact for the source list ([REG-f8914123-76ae-408a-ad42-755998d8c635](regulations-details.md#reg-f8914123-76ae-408a-ad42-755998d8c635)): the PC 124 training and employment agreement of 26 June 2023 (181689/CO/124) and the related training and outplacement agreements run to 31 December 2026 under the agreement of 5 February 2026, made binding by the royal decree of 27 August 2026. No successor is saved. Proposed, not built: show "ends 31 December 2026, successor not known" and carry no date into 2027. The allowances agreements of 5 February 2026 (199118 and 199120/CO/124) run from 1 October 2025 to 30 September 2027 and show no binding decree in the copies.

**Delivery tickets** [BC30](belgian-construction-plan.md#ticket-bc30).

**Acceptance scenario** — A synthetic agreement with a notice date of 1 September 2026 shows "binds from 16 September 2026"; recording a royal decree with effect from 1 November 2026 lists the payroll months it covers for checking, and a suggestion kept earlier keeps its value. With no notice date the line says "notice date unknown" and the suggestion still shows.

## FEAT-8b5da61b-3ee3-45d4-abfb-a47706cf4a50

**Public contract recognition and subcontracting chain advice**

**Status** — Partly implemented, locally, 23 December 2026: the company's recognitions, the class a contract needs, each subcontractor's recorded recognition, the depth of the chain and a printed list ([ADR 0083](adr/0083-contractor-recognition.md), accepted by the agent; evidence [EV-4d9b8a71-15a6-419d-831d-3748b9b9e79c](test-and-release-evidence-details.md#ev-4d9b8a71-15a6-419d-831d-3748b9b9e79c)). A supervisor's view and reminders outside the settings page are not built. Accepted by the project owner on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)); nothing validated by a specialist.

Record the company's contractor recognitions, and on a public project show the class the contract value needs (royal decree of 26 September 1991, art. 3), each subcontractor's recorded recognition, the chain's depth against the allowed levels (royal decree of 14 January 2013, art. 12/3, § 2), and a printable list of subcontractors for the office to send to the authority at the latest when execution starts (art. 12/1). Advice only: Flie queries no official list, sends nothing and blocks no subcontractor.

**Delivery tickets** [BC31](belgian-construction-plan.md#ticket-bc31).

**Acceptance scenario** — A synthetic €400,000 contract in category D with a class 2 recognition recorded shows "class 3 or higher needed"; recording class 3 clears it. A third-level sub-subcontractor under a subcategory shows the chain as deeper than allowed without the authority's consent. A worker gets 404.

## FEAT-286aefdc-830f-4a97-853d-85b3ccfbfdff

**Working hours from the work rules in planning**

**Status** — Partly implemented: proposed on 5 December 2026 from a third reading of the texts in `legal-sources/` and accepted by the project owner on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). First slice built locally on 7 December 2026 with synthetic data ([ADR 0063](adr/0063-work-rules-hours-in-planning.md), accepted by the agent; [EV-20e5db37-fd53-4b7e-8c1e-9d35c3e09ae8](test-and-release-evidence-details.md#ev-20e5db37-fd53-4b7e-8c1e-9d35c3e09ae8)): the work rules' hours from a date under Settings and notes on the Plan page, advice only; since 15 December 2026 with BC22's Saturday note on the 1960 Act beside a Saturday outside the work rules and the art. 14 notice as a reading not yet reviewed ([ADR 0063 amendment](adr/0063-work-rules-hours-in-planning.md#amendment-15-december-2026-the-saturday-note-the-art-14-notice-and-the-sector-window)). Since 23 December 2026 the form can start from the plan of the last 26 weeks, and the Plan page notes a day below the daily minimum ([amendment](adr/0063-work-rules-hours-in-planning.md#amendment-23-december-2026-a-start-from-the-plan-and-the-daily-minimum)). Not built: fixed hours per day. Nothing validated by a specialist.

An administrator may type the work rules' hours once, as fixed hours or as the framework the work rules may state since 1 June 2026 (Act of 18 May 2026, art. 2). The plan then shows a quiet note on a shift outside those hours, and a one-time suggestion of the framework the last months' shifts fit. It reminds the office of the hours or framework the work rules state (Work Rules Act art. 6, § 1, 1°) and adds one optional form. Advice only: Flie judges no work rules, files nothing and refuses no shift.

**Delivery tickets** [BC41](belgian-construction-plan.md#ticket-bc41).

**Acceptance scenario** — A synthetic company records "Mon–Fri, 06:00–19:00, 4–9 h a day, 40/45 h a week". A Tuesday shift 05:30–14:00 shows "starts before 06:00", a Saturday shift shows "outside your work rules" and a 10-hour day shows "above 9 h"; the plan still publishes, and clearing the settings removes every note. A worker sees none of the notes.

## FEAT-ef99d59c-91d3-4194-8db8-c0dd48dcf426

**Authenticated demo reviewer and persona switching**

**Status** — Partly implemented: built and tested locally on 30 November 2026 with a loopback development reviewer and a synthetic identity provider; not deployed. Microsoft multi-tenant issuer validation and the deployment configuration are in place; registering the Google and Microsoft clients and verifying real sign-in in the deployed demo are open. Extends FEAT-238190e2-bd20-405a-9620-92b9d6d8e970; one-click hosted mode remains current until cutover.

Authenticate once with Google or Microsoft, select Employee, Supervisor or Administrator and an active synthetic person. No invitation. Persistent demo banner, effective persona/role, switch-persona and reviewer logout in NL/FR/EN on mobile and desktop. Shared fictional edits are visible to all reviewers until reset; no isolated workspaces. Reviewer identities are not exposed.

**Delivery tickets** [DEMO-AUTH](implementation-plan.md#ticket-demo-auth). [ADR](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026).

**Acceptance scenario** — Sign in with Google, a Microsoft personal account and a Microsoft work or school account where the organisation allows it (otherwise the sign-in page's hint points to Google or a code by email, [D-Q](decisions-details.md#d-9ba4e45b-8fba-48c1-b259-b890187c1eac)); select employee and record time, switch to supervisor and approve as permitted, then administrator sees the same data. Two reviewers share business data but not session personas. Reject unauthenticated, inactive, forged-role and stale requests. Never replay offline writes as a different person. Logout/reset revoke sessions. Retain production/local behavior and demo safety limits.

## FEAT-90cdee2e-66ac-4ffd-8d52-366fd6c1b08b

**Company choices: the administrator answers questions the law leaves open**

**Status** — Partly implemented: built locally on 6 December 2026 with synthetic data; not deployed. Not validated by a specialist. Regional permit fields (owner item 57) and a shared-phone switch (item 63) are not built. Since 6 December 2026 the nightly retention run deletes withholding checks after the chosen years, and an administrator exports the invoices for a period for an inspector, with each receipt's supplier and invoice number when recorded; a seventh card decides whether workers are asked for those two on their receipt form, off by default. An eighth card, **What a worker's phone shows** ([ADR 0045 amendment of 6 December 2026](adr/0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026)), holds six choices, all off by default: receipts, time off, snags, trips, material and the customer's signature on a worker's phone; the phone learns them from its own day, and the server refuses nothing because one is off.

An administrator opens **Settings → Company choices** and answers, per card: who counts as "one single subcontractor" for the declaration of works; where agency and posted workers' official attendance is registered; how long withholding checks are kept and whether evidence is asked on each; whether Flie keeps invoice files as the company's archive. Receipt retention and agency workers in the payroll file are shown with a link to their own settings. Each card gives the question, the law with its article, the default (the careful reading), who can answer it and when it last changed and by whom. The declaration-of-works advice, the withholding form's evidence reminder and the official attendance page follow the choices; nothing is ever refused because of one. For an inspector's request, **Invoices for a period** downloads a zip of every approved receipt paid in a period, each file as stored, with an index of the SHA-256 recorded at upload and the one computed in the browser; every file that does not match or is missing is named in the index and on screen.

**Delivery tickets** [ADR 0045](adr/0045-company-choices.md); builds on [BC1](belgian-construction-plan.md#ticket-bc1), [BC3](belgian-construction-plan.md#ticket-bc3), [BC14](belgian-construction-plan.md#ticket-bc14) and [BC15](belgian-construction-plan.md#ticket-bc15).

**Acceptance scenario** — An administrator switches the counting to direct subcontractors only: a main contractor's project below €5,000 with one direct subcontractor that hired its own shows the declaration as not applicable, with one line saying that counting every level, as the Act reads, it would be required; back on the default it shows as required. The administrator asks for evidence on every withholding check: the check form reminds when the evidence is empty and still saves. With the invoice archive on, an approved receipt paid in 2020 is not removed by the retention run before 1 January 2028. With withholding checks kept seven years, a check consulted in 2026 is still there on 31 December 2033 and gone after the first nightly run of 2034, unless it is the latest check of a company and names a project still active; typing five years on the card shows how many checks the next run would delete before anything is saved. An administrator exports the invoices paid in March: the zip holds each approved receipt's photo unchanged and index.csv with match yes; a file whose bytes changed is still in the zip with match no and is listed on screen; a supervisor cannot open the export. A supervisor reads the choices without names and cannot save; a worker cannot read them. On a new installation a worker's Today shows no Expenses, Time off, Snag list or Mileage card and Start work stays one tap at the same place; once the administrator switches the six on, the cards appear below the time card, and a receipt the phone queued while the choice was on is still accepted after it is switched off.

## FEAT-a1516e63-78cc-4544-812f-ec2415516e8e

**Economic unemployment notices and the monthly RVA message in PC 124**

**Status** — Partly implemented: Parts A and B built locally on 16 December 2026 with synthetic data, not validated by a specialist. Proposed on 6 December 2026 from a round-2 reading of the texts in `legal-sources/` and accepted by the project owner the same day ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). Its design, [ADR 0064](adr/0064-economic-unemployment-pc124.md), was proposed on 7 December 2026, revised on 15 December 2026 and accepted by the owner for Part A only on 16 December 2026 ([D-6b0ae46c-f56d-497e-996a-5f12097b712d](decisions-details.md#d-6b0ae46c-f56d-497e-996a-5f12097b712d)). Built: an administrator page linked from the Plan page that works out in the browser both counts of the notice days (E21's and Monday to Friday, the default unknown with the company's own count recorded under Company choices, [Q-815241d0-7ca9-43fa-af7e-952bc450058d](open-questions-details.md#q-815241d0-7ca9-43fa-af7e-952bc450058d)), the prior communication to the RVA, the limits, the monthly first-day message and a printable notice with each worker's name and days; nothing typed is stored or sent ([amendment](adr/0064-economic-unemployment-pc124.md#amendment-part-a-as-built-and-the-notice-count-16-december-2026)). Part B was accepted by the owner the same day ([D-8decdb08-01de-49df-bb37-6c2b38d7e1bf](decisions-details.md#d-8decdb08-01de-49df-bb37-6c2b38d7e1bf)) and is built ([amendment](adr/0064-economic-unemployment-pc124.md#amendment-part-b-as-built-16-december-2026), migration 0100): economic days on the plan per worker, set by supervisors for their sites and by administrators; the notices as the office states them with the RVA's number, recorded by administrators with audit; the per-worker periods, limits and service-year count against 24, 36, 45 and 60, labelled "days planned in Flie"; and the RVA monthly checklist, with the INSZ shown only to administrators as recorded with its last four digits. Since 23 December 2026 the same page plans a site's crew, or part of it, in one action: a worker with a shift or another absence on one of the days is left out and named, the others are planned ([amendment](adr/0064-economic-unemployment-pc124.md#amendment-a-sites-crew-in-one-action-23-december-2026)). Not built: the RVA application's fields (unknown), the home postcode, the control card and bad-weather days in the service-year count.

On the Plan page the office marks days as "no work, economic reasons". The browser shows the last day the written notice can be given, the count against the four-week or three-month limit, the full work week needed before a new period, a printable notice and, on the first actual day each month, the message to the RVA with a field for its receipt number (royal decrees of 30 July 2010, arts. 2 to 5, and 13 March 2011, arts. 2 and 3; Employment Contracts Act, art. 51). Advice only: a late notice is shown, never refused; Flie sends nothing; workers see only "no work" as today.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — Three additions proposed, not built, from the texts now read ([REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd](regulations-details.md#reg-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd)). The RVA message may also be sent on the ordinary activity day before, when the employer knows for certain that work will stop (royal decree of 13 March 2011, art. 3); the help text should name all three moments. The message needs the postcode of the worker's home, which the office types if Flie does not hold it. And the plan's count may show economic and bad-weather days per service year (1 October to 30 September) against 24, 36, 45 and 60, labelled "days planned in Flie", because Constructiv may reclaim allowances from the employer above 24 days (PC 124 agreement of 5 February 2026, 199120/CO/124, art. 12; a deposited text with no binding decree in the copy). The copy of the 2011 decree is the original text; which text governs today is not in it. Browser only; Flie sends nothing.

**Delivery tickets** [BC42](belgian-construction-plan.md#ticket-bc42).

**Acceptance scenario** — A synthetic PC 124 crew gets a full suspension planned from a Monday: the plan shows the last notice day, a printable notice with the start date, end date and unemployed days, and on the first actual day the RVA message with an empty receipt field. A fifth week in a row shows "above the four-week limit" and the plan still publishes. A worker sees "no work" and nothing else.

**Acceptance scenario, Part B** — The Leuven supervisor plans a full week without work for a synthetic manual worker from **Hours → Economic unemployment per worker**; the worker's plan shows the days off, nothing else. Five weeks in a row show "Above the four-week limit" and 25 days in the service year "Above 24 days", labelled "Days planned in Flie; Constructiv counts all employers and accepted frost periods". The RVA checklist lists the employer, the name, the first day and the site's address, and the RVA application's fields as unknown; the supervisor sees that only administrators see the INSZ and is refused the identifiers, while an administrator sees "recorded, ending in …" and records a letter with the RVA number. A replayed notice answers the stored one; a reused id with other fields is refused.

**Acceptance scenario, a crew in one action** — A supervisor chooses **A site's crew**, their site and a week: the crew is ticked with the days each can get, and one press plans them. A worker with approved leave that Wednesday gets no day and is named with the date; the others have the whole week. Pressing again plans nothing twice. Another supervisor's site is not offered and is refused by the server.

**Acceptance scenario, Part A** — An administrator opens Economic unemployment from the Plan page and types a full suspension from Monday 11 January 2027: the page shows Wednesday 6 January by the RVA's leaflet E21 and Tuesday 5 January from Monday to Friday, each with its source, and, with no count recorded, says a notice by Tuesday meets both. Five weeks show "above the four-week limit" from the 29th day; partial work from the same Monday gives Sunday 3 January. The printed notice holds the dates and each worker's name and days, no INSZ, and no request carries the names. A worker cannot open the page.

## FEAT-8428af32-51f1-4aa2-b346-93c6443e2627

**Public works: deadlines for reporting facts, orders and records of failure**

**Status** — Planned: proposed on 6 December 2026 from a round-2 reading of the texts in `legal-sources/` and accepted by the project owner the same day ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)); nothing built and nothing validated by a specialist.

On a public project a supervisor or the office records in one tap an event that costs time or money, offline. The browser shows its clock (48 hours to confirm an oral order, 30 days to report facts on pain of forfeiture, 15 days to answer a record of failure or remark on a diary entry, and the deadline of the figured claim, from the royal decree of 14 January 2013) and a draft letter the office sends itself. Off by default and only on public projects; nothing blocks.

**Delivery tickets** [BC43](belgian-construction-plan.md#ticket-bc43).

**Acceptance scenario** — On a synthetic public project a supervisor records an oral order on a Tuesday at 10:00, offline; after reconnecting the office sees "confirm in writing by Thursday 10:00" and a draft letter, sends it outside Flie and types the day. On a private project the entry does not appear, and a worker never sees it.

## FEAT-34f0fffd-2c78-4db2-aebb-2613a025e705

**Welcome record for a new worker and the agency worker's workstation sheet**

**Status** — Partly implemented in BC44's first slice, locally ([ADR 0065](adr/0065-welcome-record.md), accepted by the agent on 7 December 2026): proposed on 6 December 2026 from a round-2 reading of the texts in `legal-sources/` and accepted by the project owner the same day ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). The welcome line, the record, the printable statement and the agency worker's sheet number and flag are built with synthetic data; since 15 December 2026 a missing sheet is an open question rather than a gap, because the sheet is due only for a post with compulsory health surveillance ([ADR 0065 amendment](adr/0065-welcome-record.md#amendment-15-december-2026-the-sheet-only-for-posts-with-compulsory-health-surveillance)). Since 23 December 2026 an administrator also records them from **Workers**, for a newcomer not planned today or tomorrow ([amendment](adr/0065-welcome-record.md#amendment-23-december-2026-from-the-workers-page)). The first-aid card is built the same day as a company choice, off by default ([amendment](adr/0065-welcome-record.md#amendment-23-december-2026-the-first-aid-card)). Nothing validated by a specialist.

When a worker's first shift is planned, the ready-to-start check shows "welcome not recorded" until the office or supervisor names the accompanying colleague and records that the information and instructions were given; Flie prints the dated statement (Code of well-being at work, arts. I.2-11 and I.2-15). For an agency worker it records the workstation sheet's number and date, never its content (arts. X.2-3 and X.2-11). An optional first-aid and contacts card for workers is off by default. Planning is never held.

**Delivery tickets** [BC44](belgian-construction-plan.md#ticket-bc44).

**Acceptance scenario** — A synthetic newcomer's first shift shows "welcome not recorded"; the supervisor picks a colleague and ticks the statement, and the line clears with a printable dated statement. An agency assignment takes a sheet number and a yes, no or unknown "health surveillance applies" flag, and stores nothing else. The shift publishes with or without the record.

## FEAT-26ff22a2-f655-4601-abcb-674cf45d367d

**Vehicle papers: inspection certificate and transport authorisation end dates**

**Status** — Partly implemented in BC45's first slice, locally ([ADR 0049](adr/0049-vehicle-papers.md)): proposed on 6 December 2026 from a round-2 reading of the texts in `legal-sources/` and accepted by the project owner the same day ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). The typed end dates, the Overview's reminder and the Plan's note are built with synthetic data. The second slice, on 7 December 2026 ([ADR 0049 amendment](adr/0049-vehicle-papers.md#amendment-7-december-2026-reminders-by-e-mail-and-the-walloon-on-board-line)), adds e-mail reminders to the company's own mailbox through the permit reminders' mailer, off by default, tested against the mock provider only, and the Walloon on-board line as help text. The driver's note on the mileage card is built, off by default under **Settings → Company choices** ([ADR 0049 amendment](adr/0049-vehicle-papers.md#amendment-23-december-2026-the-drivers-note)). Nothing validated by a specialist.

On each vehicle the office types the end date of the periodic inspection certificate and, where needed, of an exceptional-transport authorisation (royal decrees of 15 March 1968, arts. 23 and 23ter, and 2 June 2010, arts. 5 and 7). Flie reminds the office before either ends and notes it on the plan when such a vehicle is planned. Flie computes no interval; nothing blocks a trip; a driver's note is off by default.

**Note, 6 December 2026** ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)) — From the Walloon texts now read ([REG-a369e077-a654-4e3f-b307-d2831aaaa87f](regulations-details.md#reg-a369e077-a654-4e3f-b307-d2831aaaa87f)): the validity of a Walloon exceptional-transport permit is a maximum per category and each permit states its own period (decree of 21 March 2024, art. 2, § 8), and the permit is on board the vehicle (decree of 4 April 2019, art. 8, § 2). Built on 7 December 2026: the authorisation's help text says so. The category stays typed by the office and unread by Flie.

**Delivery tickets** [BC45](belgian-construction-plan.md#ticket-bc45).

**Acceptance scenario** — A synthetic van whose certificate ends on the 15th appears in the reminders from the 1st; planning it on the 16th shows "inspection certificate ended on the 15th" and the plan still publishes. A worker sees nothing unless an administrator switches the driver's note on. With **E-mail the office before a vehicle paper ends** on, the nightly run e-mails the van's certificate to the company's mailbox once, naming the van but not its plate or driver.

## FEAT-a077c9a2-1fe7-4d05-85a6-45110d95c6f2

**An inspector's notice about a subcontractor's unpaid wages**

**Status** — Planned: proposed on 6 December 2026 from a round-2 reading of the texts in `legal-sources/` and accepted by the project owner the same day ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)); nothing built and nothing validated by a specialist.

An administrator records a written notice from the social inspection about a contractor or subcontractor below the company that seriously fails to pay wages. The browser shows when joint liability starts (after 14 working days) and ends (at most one year), where that employer sits in the company's chains and the hours its workers were present on the company's sites (Wage Protection Act, arts. 35/1 to 35/6). Advice only: Flie pays, files and ends nothing. Administrators only.

**Delivery tickets** [BC46](belgian-construction-plan.md#ticket-bc46).

**Acceptance scenario** — An administrator records a synthetic notice received on a Monday: the Dossier shows the start of liability 14 working days later, the one-year end, the projects where that employer sits in the chain and its workers' hours on the company's sites. A supervisor and a worker cannot see it.

## FEAT-069c851d-b93e-450f-a003-2fb1e8286f8c

**Cold and heat days as a foreman's checklist**

**Status** — Implemented locally as part of [BC37](belgian-construction-plan.md#ticket-bc37): proposed on 6 December 2026 from a round-2 reading of the texts in `legal-sources/`; on the same day the project owner folded it into BC37 as an optional tick list in the site diary, with no temperature or WBGT number shown, instead of a ticket of its own ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). Built locally on 23 December 2026 on the site diary page ([ADR 0051 amendment](adr/0051-site-diary.md#amendment-the-cold-and-heat-tick-list-23-december-2026)); nothing validated by a specialist.

On a day marked cold or hot, the site diary lists the measures the Code of well-being at work names (heating from 1 November to 31 March and switched on below 5 °C outside, clothing, drinks, rest, sun protection; arts. V.1-6, V.1-11 and V.1-12) as optional ticks that land in the site diary. Flie measures nothing and computes no WBGT. Off by default; nothing on the worker's Today. Folded into BC37 on 6 December 2026.

**Delivery tickets** [BC37](belgian-construction-plan.md#ticket-bc37) (folded in from [BC47](belgian-construction-plan.md#ticket-bc47)).

**Acceptance scenario** — With the checklist switched on, a synthetic foreman marks a January day as cold: the site page lists the measures with their articles and the ticked items appear in that day's diary entry. With it off nothing appears, and a worker's Today is unchanged.

## FEAT-e69fc96f-3361-4321-a980-338b9eec8ac7

**Obligation inventory and coverage matrix**

**Status** — Partly implemented: version 1 built locally on 23 December 2026 ([ADR 0072](adr/0072-obligation-inventory.md), accepted by the agent; no migration; evidence [EV-eb51871d-53ad-4836-9237-c3f576ec5c75](test-and-release-evidence-details.md#ev-eb51871d-53ad-4836-9237-c3f576ec5c75)). The list is not complete and nothing is validated by a specialist.

Administrators open, from **Obligations**, a list of the obligations a Belgian construction company can meet: the law and article, dates, region, who must act, when, the deadline, the evidence and the official service, each *unknown* where the project has recorded nothing, and whether Flie does nothing, records facts by hand or gives advice. The page is no statement of compliance.

**Delivery tickets** [BC32](belgian-construction-plan.md#ticket-bc32).

**Acceptance scenario** — An administrator searches for safety data sheets: the row reads *Not covered*, with the law unknown. The declaration of works reads *Advice* with its law, amounts and deadline. A supervisor and a worker cannot open the page. Removing a rule's row, or naming a ticket that does not exist, fails `npm run check:repo`.
