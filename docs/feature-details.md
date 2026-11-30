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

**Status** — Partly implemented (F1 first slice, [ADR 0009](adr/0009-work-orders.md)). Assigned task, status and a completion note work: an administrator creates and assigns orders on the site page, the worker starts and completes them on Today, also offline, and the site's supervisor accepts them or sends them back with a reason. A change from an outdated screen is refused and the latest version is shown, as the browser test checks. Photos are added as completion evidence ([FEAT-c8d62f85-f522-4a7f-9bee-233af0d11cc4](#feat-c8d62f85-f522-4a7f-9bee-233af0d11cc4)). Not yet done: customer signatures and materials.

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

**Status** — Partly done (REL1). An administrator downloads everything held about one person. Expired sessions and spent invitations are deleted nightly. Time records are deleted only after an administrator sets a period, and only as whole approved weeks ([ADR 0012](adr/0012-record-retention.md)); the nightly log and the sweep's audit event hold counts only. Past plans, accepted work orders with their photos, and audit events each have their own period, also unset by default: open work orders, the newest two schedules and audit events about records still kept are never deleted. An administrator erases a former worker once nothing depends on them: the name becomes a neutral label everywhere it is stored, and their sign-in, sessions, invitations, absences and photos are deleted ([ADR 0013](adr/0013-erasure.md)).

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

## FEAT-5a594b16-e9cc-470b-9356-3538277c7440

**Customer signature**

Bind acceptance to a specific completed work-order revision.

**Delivery tickets** [E1](implementation-plan.md#ticket-e1). [Specification](implementation-plan.md).

**Acceptance scenario** — Amend a signed order and verify that the new revision needs fresh acceptance.

## FEAT-3456b23d-a3c4-4bc9-8711-f2bdb2f19736

**Payroll mappings and adjustments**

Map approved hours and revisions to a versioned payroll format.

**Delivery tickets** [E2](implementation-plan.md#ticket-e2), [T3](implementation-plan.md#ticket-t3). [Specification](implementation-plan.md).

**Acceptance scenario** — Reconcile a synthetic reference file and export a traceable adjustment after correction.

## FEAT-4b9733bf-2aa1-4760-907a-9b9440abc44a

**Holiday and absence management**

Request, approve or cancel leave, including partial days and scheduling conflicts.

**Delivery tickets** [E2](implementation-plan.md#ticket-e2). [Specification](implementation-plan.md).

**Acceptance scenario** — Approve a half-day absence and check the conflict while restricting access to the reason.

## FEAT-72b73530-5561-4d66-97e6-f31f43329b3a

**Vehicle and mileage registration**

Record shared vehicles, trips, units and odometer corrections.

**Delivery tickets** [E3](implementation-plan.md#ticket-e3). [Specification](implementation-plan.md).

**Acceptance scenario** — Reassign a vehicle, flag overlapping trips and reconcile the mileage export.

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

## FEAT-4f82a403-7774-4a27-9983-3d509255bdc9

**Job costs and margins**

Compare estimated and actual labour, material and machine costs by project, task and work order. Show variance, expected margin and last refresh. Use effective-dated cost rates and distinguish provisional hours from approvals.

**Delivery tickets** [B2](commercial-and-hosting-options.md#ticket-b2). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — For a synthetic €1,000 accepted job with €600 approved costs, show €400 margin before tax. A later rate change leaves the historical result intact. Reconcile drill-down to approved entries.

## FEAT-031f0dfa-0bde-4fac-851e-29c3658b0dd5

**Progress billing and credits**

Draft fixed-price, time-and-materials and progress invoices. Link a signed work-order revision, accepted quantities and previously billed amounts. Export a draft for accounting or enable a separately qualified invoicing adapter.

**Delivery tickets** [B3](commercial-and-hosting-options.md#ticket-b3). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — Create two progress claims and a correcting credit. Bill each approved quantity once, keep approvals auditable and prevent duplicate invoice numbering on retry. Validate jurisdiction-specific tax and document requirements before release.

## FEAT-c8f555cb-7a93-40e0-8fc4-f56fd703fe40

**Peppol delivery and payments**

Exchange invoices over Peppol through an access-point provider the company chooses ([D-3a9722da-0993-46f9-ab21-ba75ac04c46b](decisions-details.md#d-3a9722da-0993-46f9-ab21-ba75ac04c46b)). Peppol is required for invoices to Belgian VAT-liable businesses and to government, and optional for private customers. Build it in three steps: hand approved hours and completed work orders to the company's own invoicing tool; receive supplier invoices and credit notes and allocate them to project costs; send invoices and credit notes once Flie issues them under B3. Add an optional payment link or QR on a signed order or invoice. Separate invoice issuance, delivery, payment and reconciliation. Show provider fees before activation. The provider's key stays on the server.

**Delivery tickets** [B4](commercial-and-hosting-options.md#ticket-b4). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — Use provider sandboxes, synthetic parties and duplicate callbacks. A supplier invoice received twice is booked once and stays unallocated until a person confirms its project. An invoice to a Belgian business cannot be sent as a PDF alone; one to a private customer can. A scanned payment QR never marks an invoice paid by itself. Test failed delivery, rejected document, partial payment and refund. No payment card data in Flie.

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

**Delivery tickets** [H1](commercial-and-hosting-options.md#ticket-h1). [Specification](commercial-and-hosting-options.md).

**Acceptance scenario** — Restore onto a clean host, compare hashes and totals, run access-control tests and prove an interrupted import can resume safely.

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

**Status** — Planned (P0); no implementation evidence.

Evaluate versioned applicability by region, date, role, activity, value and chain. States required/not applicable/unknown, pending/confirmed/remarks/refused and stale; show evidence and next action. Frontend previews; server enforces recorded rule versions and trusted evidence. No AI legal decisions.

**Delivery tickets** [BC1](belgian-construction-plan.md#ticket-bc1).

**Acceptance scenario** — A mixed-site project with missing scope stays unknown; a new rule changes prospective evaluation but not historical evidence. Verify supervisor and worker isolation.

## FEAT-4bf5dfef-1a4c-4837-8be5-38c8f8e39b38

**Aangifte van werken and Catena**

**Status** — Planned (P0); no implementation evidence.

Extend projects with contract scope/value, chain graph, declaration IDs and deadlines; manual link and reference first, qualified REST adapter second; migration plan and reconciliation to BE2/BE3.

**Delivery tickets** [BC2](belgian-construction-plan.md#ticket-bc2).

**Acceptance scenario** — Synthetic threshold and chain changes, 2027 cutover, rejected and unknown response; no duplicate declaration after lost response.

## FEAT-85a61ffa-e42f-41cf-a961-74bb75eafe5b

**BillRetainment withholding checks**

**Status** — Planned (P0); no implementation evidence.

Counterparty checks with timestamp and official evidence; fresh check before applicable payment, review combined rules/attestations, produce proposed instructions. Never transfer funds.

**Delivery tickets** [BC3](belgian-construction-plan.md#ticket-bc3).

**Acceptance scenario** — Test no obligation, multiple obligations, partial invoice, stale and unavailable responses; no cleared status on failure.

## FEAT-ed238874-7b90-418a-aa82-13f687f36ac7

**Subcontractor and posted-worker compliance dossier**

**Status** — Planned (P1); no implementation evidence.

Record company and engagement, contract scope and actual work, necessary Limosa/A1/permit/insurance/qualification evidence, expiry, review and reminders. Add KBO working partners/helpers and Dimona references where applicable. Optional worker languages after pilot discovery.

**Delivery tickets** [BC4](belgian-construction-plan.md#ticket-bc4).

**Acceptance scenario** — Domestic, posted and exempt engagements; unknown applicability, expiry and onward subcontracting flag; no data exposed to unrelated crew.

## FEAT-4d69377d-5397-49ea-ae22-7094120e82ca

**PC 124 payroll and mobility**

**Status** — Planned (P1); no implementation evidence.

Effective-dated joint committee, CBA and provider mappings; approved hours, overtime/rest/holiday/absence, trips with mode, actual km and driver/passengers, separate travel and mobility allowances. Export payroll-ready values; do not replace payroll calculation.

**Delivery tickets** [BC5](belgian-construction-plan.md#ticket-bc5).

**Acceptance scenario** — Rate boundary, driver/passenger, own vehicle, non-PC124, revisions, payroll reconciliation against approved synthetic examples.

## FEAT-6f28c78a-2d11-4afc-977b-9c93e08a5dfc

**Weather interruption and eC3.2 guidance**

**Status** — Planned (P1); no implementation evidence.

Foreman records interruption, affected crew, reason and actual intervals. Update internal plan, identify conflicts, show worker/employer official actions and links. No automatic unemployment filing.

**Delivery tickets** [BC6](belgian-construction-plan.md#ticket-bc6).

**Acceptance scenario** — Partial day and alternative site, offline interruption, contradictory hours; worker control card remains separate.

## FEAT-101c874c-d2aa-4705-abfe-e21c13085ce3

**Inspection mode and site diary**

**Status** — Planned (P1); no implementation evidence.

Daily worksite summary of hours, crew, work, weather, quantities/deliveries and photos with missing-data labels. Generate scoped inspection dossier against current SIOD checklist, evidence manifest, recipient and audit; export only authorised scope.

**Delivery tickets** [BC7](belgian-construction-plan.md#ticket-bc7).

**Acceptance scenario** — Two sites and multiple employers; inspector export excludes unrelated sensitive records and clearly labels missing or unconfirmed evidence.

## FEAT-ae36de8c-234c-44a0-9298-50c111e82224

**Safety qualifications and site safety**

**Status** — Planned (P1); no implementation evidence.

Record applicable basic safety training, exemptions, qualifications, toolbox talks, risk assessments, safety coordination, incident and equipment inspection records. Minimal fitness status only when necessary.

**Delivery tickets** [BC8](belgian-construction-plan.md#ticket-bc8).

**Acceptance scenario** — Missing or expired qualification raises planning warning; actual hours always recordable; restricted incident details.

## FEAT-9ad65437-f0b7-4367-9c97-79fb2ed37c86

**Digital handover and regional project obligations**

**Status** — Planned (P2); no implementation evidence.

Track applicable contract/insurance/permit conditions, defects and acceptance, PID documents, utility plans, asbestos and waste evidence, EPB/PEB by region. Export structured dossier and revision history.

**Delivery tickets** [BC9](belgian-construction-plan.md#ticket-bc9).

**Acceptance scenario** — Flemish, Brussels and Walloon examples, unknown scope, phased handover, expired permit and file authorisation.

## FEAT-8eeb4da2-8243-4fd5-b66a-819bdecd2240

**Belgian billing, extras and cash-flow extensions**

**Status** — Planned (P1); no implementation evidence.

Extend existing quotations/costs/progress invoices/Peppol with signed additional works, actual purchase allocation, estimate variance, applicable VAT/reverse charge, price revisions, payment ageing, reminders and disputes. Receive structured invoices via approved provider.

**Delivery tickets** [BC10](belgian-construction-plan.md#ticket-bc10).

**Acceptance scenario** — Two progress claims, additional work, partial receipt, dispute, credit, invalid VAT classification, duplicate delivery; no double billing.

## FEAT-238190e2-bd20-405a-9620-92b9d6d8e970

**Public demo installation**

**Status** — Implemented, tested locally and deployed once to a free Cloudflare account on 30 November 2026; see [EV-74de2b71-e0ab-4230-8881-bd8419bac84b](test-and-release-evidence-details.md#ev-74de2b71-e0ab-4230-8881-bd8419bac84b).

An operator deploys a separate installation with `DEMO_MODE=public-demo`, synthetic data and no identity provider. Anyone who opens it chooses **Try Flie** as the demo administrator, supervisor or worker and uses the app with that role's normal permissions. A banner on every screen says the data is invented, shared and reset every night. Photo uploads and invitations are off, and a demo needs no R2 bucket, so it runs on free-plan products only and the account needs no payment method. See [ADR 0016](adr/0016-public-demo-mode.md) and [D-5194dbd6-40ba-46de-9c65-3f7f357e9aa3](decisions-details.md#d-5194dbd6-40ba-46de-9c65-3f7f357e9aa3).

**Delivery tickets** None in the roadmap. [Deployment](deployment.md#public-demo-installation).

**Acceptance scenario** — On a demo host, sign in as the worker with one click and start work; sign out and sign in as the administrator and see the worker's time. Inviting someone or uploading a photo is refused with an explanation. A configured sign-in provider turns the one-click roles off. After the nightly run the company name and records are back to the seed and every session has ended.
