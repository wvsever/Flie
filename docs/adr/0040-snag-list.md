# ADR 0040 — Snag list at handover

Status: accepted by the project owner on 3 December 2026 (written as ADR 0037 and renumbered on 3 December 2026, after BC14 took 0037 on main), and implemented locally as the first slice of ticket [BC19](../belgian-construction-plan.md#ticket-bc19), with synthetic data only. Register entry: [D-7817a339-65d9-44a6-857f-48b6c46ad4d4](../decisions-details.md#d-7817a339-65d9-44a6-857f-48b6c46ad4d4). Its open point on a subcontractor's own view is closed by the [amendment below](#amendment-a-read-only-link-per-subcontractor-accepted-3-december-2026) ([Q-d19990ae-18a6-4a67-94b8-1743ee9b496e](../open-questions-details.md#q-d19990ae-18a6-4a67-94b8-1743ee9b496e), [D-e4a7700a-f366-4336-88dd-3e92f306e139](../decisions-details.md#d-e4a7700a-f366-4336-88dd-3e92f306e139)).

## Context

At handover, a site supervisor walks the building with the customer and notes every defect: a cracked tile in the bathroom, loose flashing on the roof, a damaged skirting board. Today that list lives on paper or in a chat, often without signal inside the building, and nobody can later show when an item was reported fixed, by whom, and when it was accepted. Flie already knows who is assigned to which site on which day ([ADR 0005](0005-worksite-access-and-effective-dates.md)), queues changes offline with replay-safe ids ([ADR 0007](0007-offline-outbox.md)), keeps work-order photos private with a storage budget and retention ([ADR 0010](0010-work-order-photos.md)) and records the companies that work on a site as employers (I2). BC19 applies no rule of law, so no regulatory register entry has to be recorded before it is built. The handover list is a working aid; it is not a legal acceptance report (*proces-verbaal van oplevering*), which stays a document between the parties.

## Decision

- **What a snag holds.** A site, optionally one of that site's work orders, where it is (up to 200 characters), what is wrong (up to 1 000 characters), who is to fix it, a state and a version. The responsible party is the company itself or one of the employers already recorded in Flie, such as a subcontractor; Flie adds no free-text company and no contact person. The time recorded is when the server received the snag, never a time the phone claims.
- **States.** *Open*, *fixed* (reported fixed, waiting for acceptance) and *accepted*. Anyone who may see the list may record a snag, name or change who fixes it while it is not accepted, and mark an open snag fixed. Only a manager (an administrator, or the site's supervisor today) accepts a fixed snag or reopens a fixed or accepted one. Every change sends the version it was made against: an older version answers `stale-version`, and a change that does not apply to the state answers `invalid-transition`. Each change is kept in `snag_changes` under the browser's mutation id, so a replay returns the stored snag and the same id with other content answers `mutation-reused`.
- **Who sees which list.** Administrators see every site's list and a project's list; a supervisor the lists of the sites they supervise today; a worker the lists of the sites they are assigned to today. Anyone else gets 404, including another supervisor and a worker asking for another site's snag, change or photo. Only managers may link a snag to a work order and see the linked work order's title. An archived site takes no new snags.
- **Offline.** Recording a snag and changing its state go through the existing outbox with ids chosen by the phone. The list shows queued snags and changes on top of the last list the server sent, marked *waiting to send*, and applies a change only to the version it was made against, so it is never applied twice. The last list is kept on the device to read offline. A snag a worker recorded offline and that reaches the server after their assignment ended is refused with 404 and shown as rejected, for the worker to discard; see *Open points*.
- **Photos.** Up to six photos per snag, through the same pipeline as work-order photos: resized on the phone, uploaded under an id the phone chose, kept as private R2 objects under random keys, and counted in the same storage budget. A photo cannot be added to an accepted snag. Photos of accepted snags are deleted nightly under the photo retention period, as work-order photos are.
- **Counts and the handover list in the browser.** The site page and Today show how many snags are open, fixed and waiting for acceptance, and accepted, counted in the browser; administrators also see the project's open count. **Print handover list** builds a printable table in the browser (number, where, what is wrong, who fixes it, state and since when, number of photos) for the site, or for an administrator, for the whole project, with a line saying it is not a legal acceptance document. The server builds no file.
- **Where it is shown.** On the site page, and on Today under **Snag list**, where each of today's sites opens its list on request. No navigation entry is added. The list's code is loaded with Today's and the site page's code, never with the first download.
- **Retention, erasure and export.** An accepted snag is deleted, with its changes, photos, photo objects and audit events, once it has been accepted for longer than the work-order retention period ([ADR 0012](0012-record-retention.md)), before the work order it names. Erasing a person ([ADR 0013](0013-erasure.md)) deletes the snag photos they uploaded; the snags they recorded or changed stay, shown under the neutral former-member label. A person's data export lists the snags they recorded, the changes they made and the snag photos they uploaded.
- **Limits.** At most 500 snags per site and six photos per snag. Listing a site's or a project's snags costs a fixed number of queries.

## Open points

- **A subcontractor's supervisor.** BC19's acceptance scenario says that a subcontractor's supervisor sees only the items assigned to their company. Flie has no such role: a supervisor is a member of the one company that runs the installation, and a subcontractor's people are workers recorded under an employer, mostly without a login. Inferring a person's company from their engagement would be wrong for temporary agency workers (BC15), who work for one company while employed by another. This slice therefore gives subcontractors no view of their own; the office prints or shares the handover list. Recorded as [Q-d19990ae-18a6-4a67-94b8-1743ee9b496e](../open-questions-details.md#q-d19990ae-18a6-4a67-94b8-1743ee9b496e), now answered by the [read-only link per subcontractor](#amendment-a-read-only-link-per-subcontractor-accepted-3-december-2026).
- **Offline records after an assignment ends.** A snag queued offline is checked against the worker's assignment when it reaches the server. If the assignment ended in between, it is refused and the worker must tell the supervisor. Accepting it on the day it was captured would let a phone choose the day it is judged by.
- **Erasure and open snags.** Erasing a person deletes their snag photos even on a snag that is still open, so evidence of the defect may go with them. The snag itself stays.
- **Bundle headroom.** The first download is at its 300 kB limit before and after this slice; the main chunk is unchanged at 288 785 bytes. The next feature that adds to the first download needs room made first.

## Consequences

Three tables (`snags`, `snag_changes` and `snag_photos`, migration 0049), six API routes, a **Snag list** section on the site page and a card on Today, screens in English, Dutch and French, demo data with three snags at the Bruges house (one open for the roofer, one fixed and one accepted), and API tests for another worker's snag, an unassigned site, another supervisor, a replayed record and a stale version. The storage budget counts work-order and snag photos together.

Not in this slice: a view for a subcontractor's own people, signing the handover list by the customer, sharing it with the customer's account (BC18), due dates and reminders, linking a snag to a purchase or a cost, deleting a snag, and a server-built PDF.

## Amendment: a read-only link per subcontractor (accepted, 3 December 2026)

Status: accepted by the project owner on 3 December 2026, and implemented locally with synthetic data as BC19's second slice (migration 0052, `snag_links`). The owner chose this approach over a subcontractor role ([D-e4a7700a-f366-4336-88dd-3e92f306e139](../decisions-details.md#d-e4a7700a-f366-4336-88dd-3e92f306e139), closing [Q-d19990ae-18a6-4a67-94b8-1743ee9b496e](../open-questions-details.md#q-d19990ae-18a6-4a67-94b8-1743ee9b496e)).

### Context

A subcontractor needs to know which defects are theirs on a site, with the photos, between the walk-through and the next visit. Flie has no member for them, and inferring a person's company from their engagement would be wrong for temporary agency workers (BC15). The read-only customer link of [ADR 0029](0029-customer-access.md#second-slice-the-read-only-link-3-december-2026) already shows outside people a narrow, revocable view without an account.

### Decision

- **No subcontractor role for now.** An administrator shares, for one site and one employer named to fix at least one of that site's snags, a read-only link. The installation's own company never gets one (it has the app). A "subcontractor lead" member role, tied explicitly to one employer by an administrator, is reconsidered only if pilots show that subcontractors must act in Flie across features (marking their snags fixed, BC4 references, BC13 deliveries), with its own ADR, because it changes the access model.
- **What the link shows.** The company's name, the site's label, the subcontractor's name, and that subcontractor's snags on that site, oldest first: where, what is wrong, the state, when it was recorded and since when it is in its state, and its stored photos. The wording is neutral ("recorded on"). Never another company's snags, who recorded or changed a snag, the work order, hours, costs or the street address. Each snag is copied field by field (`snagsForEmployer`), so a field added to snags later never reaches the link by accident. A snag named to another company later leaves the link at once; the link then shows what is still the subcontractor's.
- **The link works as the customer link does.** Reused rather than rebuilt: the same label, expiry and state rules (`domain/project-links.ts`), a 256-bit token from the same random source, base64url, returned only in the answer that makes the link, carried in the URL fragment (`/customer/snags#token=…`), removed from the address bar by the page and posted in the request body; only its SHA-256 hash is stored and no log line or audit event holds it. The expiry is a local date from today through today + 90 days (30 days ahead by default in the app); the link works through it. A repeated request with the same client id returns the link without a token; the id with other values is `mutation-reused`. An unknown, revoked or expired token and an archived site all answer 404 `link-unusable`, and the page says only that the link no longer works. Each successful opening increments the count and the time of the last opening; failed ones are not counted.
- **Photos through the link only.** The page fetches each photo with `POST /snag-link/photos/{photoId}` and the token in the body, and shows it from an object URL held in memory, as the customer link does. The server checks the token on every photo and serves only a stored photo of a snag on the link's site named to the link's company; any other photo answers the same 404. Photo requests are not openings.
- **Administrators only.** Listing, making and revoking links (`GET` and `POST /worksites/{id}/snag-links`, `POST /snag-links/{id}/revoke`) are for administrators; supervisors and employees get 404 as for a site they cannot see. Making a link is refused on demo installations (403 `demo-disabled`), as the customer link is. The list also names whom a link can be for: the companies other than the own one named on the site's snags, with their count.
- **Rate limits and audit.** Openings and photo requests count against the sign-in limit per client address ([ADR 0015](0015-rate-limits.md)). Making and revoking a link write `snag-link.created` and `snag-link.revoked` with the site and employer ids; those events go with the audit sweep once the link is deleted.
- **Retention, export and erasure.** The nightly run deletes links 30 days after they were revoked or expired, and the links of a site archived more than 30 days ago, as for project links; an archived site is deleted by the ended-records sweep only once no link names it. A link holds no personal data of the subcontractor: the office's note, the token hash, expiry, the member who made or revoked it, and the opening count. It is not included in a person's export, as project links are not; erasing a member keeps the link under the former-member label like other records they made.
- **The office's screen and the page.** A **Links for subcontractors** card on the site page, for administrators only, and the public page sit in lazily loaded code: the card with the site page, the page with the customer link page in the lazily loaded outside-access routes. The first download does not grow (299.98 kB of 300 kB before and after).
- **Printing one company's list.** The handover list can be printed for one company, chosen in the browser from the companies named on the shown snags; the server builds nothing.

### Consequences

One table (`snag_links`, migration 0052), five API routes (three for administrators and two public), a card on the site page, a public page, words in English, Dutch and French, demo data with a revoked link for the roofer at the Bruges house opened twice, and API tests for another company's snags, another site, revoked, expired and wrong tokens, an archived site, a replayed create, supervisors' and workers' 404s, the opening count and photos through the link. The public page is checked in a browser test.

Not in this amendment: any action by the subcontractor (marking fixed, comments), notifications, a link across several sites or a whole project, and a subcontractor role.

## Note: snags on a worker's Today are a company choice (6 December 2026)

Off by default ([ADR 0045 amendment of 6 December 2026](0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026)): a worker's Today has no snag card. On: one button per today's site with its count of open snags (from `GET /me/day`), or **Record snag** where none is open. Supervisors' and administrators' snag lists are unchanged, and the server accepts a snag from a worker whatever the choice.

## Note: 24 December 2026, defects known at provisional acceptance

Beside the handover list administrators read that the mandatory ten-year insurance excludes defects that are visible or known to the insured at provisional acceptance (Act of 31 May 2017, art. 3, 5°), and that the list printed that day is worth keeping. The line is not printed, because the list goes to the customer. Flie draws no legal conclusion. Text only; not validated by a specialist.

## Amendment, 27 December 2026: the day a snag must be ready by

Status: accepted by the agent on 27 December 2026 for [BC19](../belgian-construction/bc19.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): the due dates and reminders the first slice left out. Migration `0298_snag_fix_by.sql`. Built locally with synthetic data.

- **One optional day per snag**, `fixBy`, given when it is recorded or later beside the name of who must fix it. Whoever may name that company may set the day, also offline. It is a day the company agreed; Flie proposes none and draws no legal conclusion.
- **It travels with `assign`.** A day left out of the request stays as it is, so a phone that still runs the previous version cannot wipe one. `null` removes it. The history keeps the change, not the earlier day.
- **Late** is an open snag whose day has passed. One reported fixed is no longer late; reopened, it is again.
- **Reminders:** the Overview names the active sites with late snags, for administrators and for a supervisor on the sites they lead today; the weekly office e-mail counts them. No message goes to the subcontractor.
- **The subcontractor's link** shows the day of an open snag, and so does the list printed for one company. The full handover list does not, because it goes to the customer.

No new personal data. Not in this amendment: a message to the subcontractor, and a history of earlier days. Evidence: [EV-8b5e21d4-7c3a-4f96-a0e8-61d9f24c7b35](../evidence/ev-8b5e21d4-7c3a-4f96-a0e8-61d9f24c7b35.md).

## Amendment, 28 December 2026: a company's snags by e-mail

Accepted by the agent for [BC19](../belgian-construction/bc19.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): the message to the subcontractor that the earlier amendments left out. An administrator sends it from the snag list, one letter at a time; nothing goes out by itself. What it holds and how it is kept stands in [ADR 0190](0190-letters-by-email.md#amendment-a-subcontractors-snags-on-a-site-28-december-2026). Reminders to a subcontractor by themselves, photos in the e-mail and one letter for several sites are not built.

## Amendment, 28 December 2026: open snags on all sites

Accepted by the agent for [BC19](../belgian-construction/bc19.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). No migration. Until now the office opened each site to know what a subcontractor still had to do.

- **One page, linked from Sites,** lists what is open or reported fixed on every active site, by site and then the earliest day to be ready. It can be narrowed to one company or to nobody named, to what is late or waits for acceptance, and searched.
- **Who sees it:** administrators every active site, a supervisor the active sites they lead today, as on the sites themselves. Anyone else gets 404.
- It holds no photo and not who recorded a snag. Each line opens the snag on its site, where it is changed; the page itself changes nothing.
- It holds at most 1,000 snags and says when there are more.
- Not built: printing or e-mailing one company's list for several sites at once, and the page without a signal.

Evidence: [EV-59551520-6219-49f1-872a-2055355fc75b](../evidence/ev-59551520-6219-49f1-872a-2055355fc75b.md).

## Amendment, 28 December 2026: that list on paper

Accepted by the agent for [BC19](../belgian-construction/bc19.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). No migration and no new request to the server. **Print this list** on the page of all sites prints exactly what the choices and the search leave, with one table per site. With a company chosen, the paper holds only that company's snags and can go to it. The paper names the choice, the search and a list that was cut off, so nobody takes a part for the whole. It shows the day each open snag must be ready, not who recorded it. Still not built: one e-mail for several sites, and the page without a signal.

Evidence: [EV-7ff2deb4-c040-4ba6-99f3-0fceb7a6e3d2](../evidence/ev-7ff2deb4-c040-4ba6-99f3-0fceb7a6e3d2.md).

## Amendment, 28 December 2026: one e-mail for all sites

Accepted by the agent for [BC19](../belgian-construction/bc19.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). An administrator e-mails a company its open snags on all sites from the same page. What the letter holds and how long it is kept stands in [ADR 0190](0190-letters-by-email.md#amendment-a-subcontractors-snags-on-all-sites-28-december-2026). `GET /open-snags` now names the own company, which gets no such letter. The page without a signal has an amendment of its own, below.

## Amendment, 29 December 2026: that page without a signal

Accepted by the agent for [BC19](../belgian-construction/bc19.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). No migration and no change on the server.

- **The phone keeps the list it last read**, for the signed-in account, as it already does for each site's own snags. Without a signal the page shows it with the day and time it was read, and says that later changes are not in it. The choices, the search and printing work; the paper says it too.
- **No letter from a kept list**, because a snag may have been fixed since.
- **With a signal again** the page reads the list anew, and once more two seconds later when that failed: a browser says it is online a moment before its network answers. Somebody the server refuses keeps no copy; a phone that never opens the page with a signal again keeps its last one.
- Snags recorded without a signal wait on their site's own list and are not added here.

Evidence: [EV-3bbee075-62bf-463d-a10c-acc04a8bb180](../evidence/ev-3bbee075-62bf-463d-a10c-acc04a8bb180.md).
