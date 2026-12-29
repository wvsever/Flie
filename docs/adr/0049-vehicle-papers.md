# ADR 0049 — A vehicle's papers: typed end dates with a reminder and a note on the plan

Status: accepted by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), for the first slice of ticket [BC45](../belgian-construction-plan.md#ticket-bc45), which the project owner accepted on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). The slice changes no sign-in, session or security rule, adds no data about a person, turns no legal rule into a block, spends nothing and calls no government service. Built locally with synthetic data. Nothing here has been validated by a specialist.

## Context

A van or crane on a Belgian road needs a valid periodic inspection certificate, and an exceptional vehicle needs a prior authorisation that states its own validity. When the paper runs out and the vehicle is still planned, nobody in Flie is told. Flie already keeps vehicles, who holds them on which days ([ADR 0021](0021-vehicles-and-mileage.md)) and their emission facts ([ADR 0035](0035-low-emission-zones.md)), and it already reminds the office of site permits before they end and notes them on the plan ([ADR 0036](0036-site-permits.md)).

What the saved texts say, as an AI reading that no specialist has checked ([legal sources](../legal-sources.md#sources)):

- Royal decree of 15 March 1968, arts. 23 and 23ter (`vehicle-technical-royal-decree-1968`): periodic inspection, with six-monthly, yearly and two-yearly bands. The regions have amended art. 23ter since 2014 and the saved copy mixes their versions, so no interval is safe to compute.
- Royal decree of 2 June 2010, arts. 5 and 7 (`exceptional-vehicles-royal-decree-2010`): a prior authorisation for an exceptional vehicle, stating its validity, by category. The Walloon decree of 21 March 2024 (`walloon-exceptional-vehicles-decree-2024`) repeals most of the 2010 decree in Wallonia and gives five years for category 1, one year for category 2, four months for category 3 and two months for category 4; the 2010 decree's header and the project's reading disagree on which region repealed it. *Corrected 6 December 2026 (fifth reading):* these are maximum durations ("maximale duur"), and "in elke vergunning wordt de geldigheidsperiode ervan vermeld" (art. 2, § 8), which is why Flie reads the date from the paper. Which region repealed the 2010 decree is settled: the Walloon decree of 21 March 2024 is the repealing text (dossier 2024-03-21/80), as [ADR 0035](0035-low-emission-zones.md#update-6-december-2026-fourth-reading-euro-codes-and-exceptional-vehicles) records; the 2010 decree still applies in Brussels and Flanders.
- Not covered by a read text: light vans (N1) specifically, trailers, tachograph calibration and insurance. Tachograph duties stay with research candidate [REG-713a4cb4](../regulations-details.md#reg-713a4cb4-e70e-449d-ae4b-e43a3f9cf067).

## Decision

- **What is recorded.** Per vehicle, an administrator records papers of two kinds: the *inspection certificate* and an *exceptional-transport authorisation*. Each has its "valid until" date (required, typed from the paper), an optional reference of up to 40 characters and, for an authorisation only, the category it states (1 to 4, optional). At most 50 papers per vehicle, ended ones included, and only for an active vehicle. A reference and a date, never a copy of the document (since 26 December 2026 the paper itself can be added, see [the last amendment](#amendment-26-december-2026-the-paper-itself)).
- **Flie computes nothing from the law.** No inspection interval from a first registration or a category, and no validity from a category. The category is kept as the paper states it and nothing reads it. Flie checks nothing with an inspection station or a road authority.
- **Changes.** A paper is corrected or renewed in place against its version; a later end date is audited as an extension, anything else as a change. The vehicle and kind do not change. A paper recorded by mistake is removed against its version. Every change writes an audit event naming the vehicle, the kind and the version, never the reference, category or dates.
- **Who sees it.** Administrators only, as for vehicles themselves: `GET`, `POST /vehicle-papers` and `PATCH`, `DELETE /vehicle-papers/{id}`. Supervisors and workers get 403; an unknown vehicle or paper answers 404. The papers are a section under each vehicle on **Vehicles**; there is no new page or menu entry.
- **The reminder, in Flie and not by e-mail.** The Overview on Today, for administrators, lists papers of active vehicles whose last day is today or within the reminder period, unless a later paper of the same kind (and, for an authorisation, the same category) is recorded for that vehicle. The period is the one the company already sets for site permits under **Settings** (1 to 90 days, 14 until changed); its help text now names vehicle papers too. One setting keeps Settings short; a separate one can follow if companies ask.
- **The note on the plan, worked out in the browser.** For the week on screen, the Plan lists each vehicle held, on a day with a shift, by the worker planned that day, when that day is after the last day of the latest inspection certificate recorded for the vehicle: "inspection certificate ended on …", the days and who holds it. Recording a later certificate clears it. A vehicle with no certificate recorded shows nothing, since Flie does not know its interval. Authorisations are reminded but not noted on the plan: Flie does not know which trip is an exceptional transport.
- **Advice only.** Nothing blocks publishing the plan, assigning a vehicle or recording a trip ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).
- **Workers see nothing new.** Their screens are unchanged.
- **Retention and privacy.** A paper is company data about a vehicle, not about a person, and is in no person's export or erasure. Papers whose last day is before the cutoff of ended-record retention are deleted with the nightly run, as site permits are ([ADR 0012](0012-record-retention.md)), and all papers of an archived vehicle go just before the vehicle itself does. Their audit events go with the audit period once the paper no longer exists.

## Consequences

Migration 0082 adds the `vehicle_papers` table. The API gains the four routes above, in `contracts/openapi.yaml`. The Vehicles page, the Overview and the Plan each gain a section, all in lazily loaded pages, so the first download does not grow (299.07 kB of 300 measured after the change). Screens are in English, Dutch and French. Demo data records a certificate for van 1 that ends on its driver's first planned day from today, a certificate for van 2 that runs for months, and an invented category 3 authorisation on the pick-up. Each read stays within Cloudflare's free tier: Vehicles makes one more read, and the Overview and the Plan one each, plus the vehicle list only when a paper (for the Plan, a certificate) is recorded.

## Not in this slice

- The driver's "certificate ends on …" on the vehicle a worker picks for mileage, off by default and switched on under **Settings → Company choices** ([ADR 0045](0045-company-choices.md)).
- Links to the regional inspection and authorisation pages: no official page was recorded with a date, and none is invented.
- Reminders by e-mail, which would reuse [BC36](../belgian-construction-plan.md#ticket-bc36)'s mechanism once built.
- Any computed interval or validity. Gate: the three regional versions of art. 23ter are recorded first ([FEAT-26ff22a2-f655-4601-abcb-674cf45d367d](../feature-details.md#feat-26ff22a2-f655-4601-abcb-674cf45d367d)).
- Insurance, tachograph calibration, trailers and other papers no read text covers.

## Note, 6 December 2026 (fifth reading): Walloon exceptional transport

An AI reading of `walloon-exceptional-vehicles-decree-2024-03-21` (Justel, Dutch, text to 13 February 2026) and `walloon-road-safety-fines-decree-2019-04-04` (text to 21 April 2026), not legal advice ([fifth reading](../legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)). It changes no decision and no code; what is proposed is help text only, not built.

- **On board.** "De vergunning en de eventuele bijlagen daarbij moeten zich aan boord van het uitzonderlijke voertuig … bevinden", or in the traffic coordinator's escort vehicle (decree of 4 April 2019, art. 8, § 2). Proposed: the authorisation's help text says so for Wallonia.
- **Deferred parts are wider than recorded.** Art. 51 brings the 2024 decree into force on 1 March 2024 except art. 2, § 1, second paragraph, §§ 2 to 5 and 10, some axle criteria of art. 4, art. 5 and art. 30, § 1, second paragraph and § 2, which start at the latest on 1 March 2027. So the decision terms of art. 2, § 4 are also among the deferred parts, not only the IT application and the fees.
- **Driving bans (art. 35), for the office only.** Wider than 4.00 m (3.50 m on motorways with fewer than three lanes) or longer than 30 m: banned 6:00 to 21:00 (§§ 1 and 2); Saturday 22:00 to Sunday midnight, with the crane exception already recorded (§ 3); on working days 7:00 to 9:00 and 16:00 to 18:00 unless within 60 t, 3.50 m and 27 m and the permit imposes no special manoeuvres (§ 4). Flie builds no time-window logic: it does not know which trip is an exceptional transport.
- **Still unknown.** The Flemish government decree of 20 December 2013 on exceptional transport, which the Flemish traffic regulation names (art. 5), is not saved. (Update, 23 December 2026: it is now saved as `flemish-exceptional-transport-road-protection-decree-2013`; its readings are not reviewed yet.) The Walloon definition of an exceptional vehicle still points to the 1975 Road Code (decree of 4 April 2019, art. 2, 2° and 6°), which is repealed in Wallonia on 1 June 2027.


## Amendment, 7 December 2026: reminders by e-mail and the Walloon on-board line

Status: accepted by the agent on 7 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), for the second slice of [BC45](../belgian-construction-plan.md#ticket-bc45). It reuses the mailer, recipient and personal-data limits [ADR 0052](0052-permit-reminders-by-email.md) set for site permits, adds no recipient, no processor and no data about a person, changes no sign-in, session or security rule, turns no rule into a block, spends nothing and calls no government service. Built locally with synthetic data and the mock mail provider only; nothing was sent to a real provider. Not validated by a specialist.

### Decision

- **One mailer for two kinds of record.** The nightly loop BC16 built (claim the record and last day with a send key, send with it as the provider's idempotency key, record the answer, retry a failure with a new key on a later night, finish a crashed send with its own key) moves into one shared function (`backend/src/application/reminder-mail.ts`). Site permits and vehicle papers each give it their due records, their log and their text. There is no second mailer, recipient or provider setting.
- **Its own switch, off by default.** `site_permit_settings` gains `vehicle_paper_email_reminders` (0 or 1, default 0), beside the permit switch, so a company that turned on permit e-mails does not start receiving vehicle paper e-mails unasked. Both switches are on the same administrator page, renamed **Settings → Reminders by e-mail**. The reminder period stays the permits' one, as the first slice decided. Changing either switch is audited with the values.
- **What is due.** The same rule as the Overview's reminder: a paper of an active vehicle whose last day is today or within the period, unless a later paper of the same kind (and for an authorisation the same category) is recorded for that vehicle. The rule now also lives in the backend domain (`papersDue`), because the nightly run has no browser.
- **What is sent, and to whom.** One plain-text e-mail per paper and last day, in the company's language, to the company's own mailbox (the configured sender address, as in ADR 0052): the vehicle's name as the office typed it, the kind of paper, its reference and category if typed, its last day, a line that no later paper of that kind is recorded and that this is advice only (Flie works out no interval or validity, does not know whether the paper is still valid, and blocks no trip). Never the plate, who holds or drives the vehicle, or anything else about a person.
- **One nightly budget.** At most 20 e-mails a night for both kinds together: permits first, then vehicle papers with what is left; the rest go the next night.
- **Log and access.** `vehicle_paper_reminders` (migration 0108) records paper, vehicle, kind, last day, send key, state, failure, provider, message id and attempts, unique on paper and last day; no address, reference, category or text. `GET /vehicle-paper-reminders` lists the newest 100 for administrators; supervisors and workers get 403. A row goes with its paper, on removal and by the nightly retention of ended papers. A demo never sends, as before.
- **The Walloon on-board line.** As the fifth-reading note proposed, an exceptional-transport authorisation's form on **Vehicles** shows as help text that in Wallonia the authorisation and any annexes must be on board the exceptional vehicle, or in the traffic coordinator's escort vehicle when there is one (decree of 4 April 2019, art. 8, § 2, `walloon-road-safety-fines-decree-2019-04-04`, Dutch and French Justel copies read on 7 December 2026). Help text only: Flie records no region for a trip, checks nothing and blocks nothing. No time-window logic.

### Consequences

Migration `0108_vehicle_paper_email_reminders.sql`; `GET`/`PUT /site-permit-settings` gain `vehiclePaperEmailReminders`; `GET /vehicle-paper-reminders` is new, in `contracts/openapi.yaml`. The page stays a lazily loaded administrator route, so the first download does not grow. Cost stays within free tiers: no new cron, one read of papers and vehicles a night when switched on, and the shared limit of 20 e-mails.

Still not built: the driver's note on the worker's screen, links to regional pages, e-mail to named members, any computed interval or validity, the Walloon driving bans (art. 35) and the Flemish exceptional-transport decree, which is not saved.

## Amendment, 23 December 2026: the driver's note

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within the ticket the owner accepted, which names this note and its choice. It adds no data about a person, changes no sign-in, session or security rule, turns no rule into a block, spends nothing and calls no service. Built locally with synthetic data. Not validated by a specialist.

- **What the driver reads.** One line on the mileage card per vehicle they hold today: "inspection certificate valid until …", or once that day has passed "ended on …. Ask the office." It is the last day of the latest inspection certificate the office typed. A vehicle without one shows nothing, since Flie does not know its interval.
- **Off by default.** A seventh choice on the card **What a worker's phone shows** under **Settings → Company choices** ([ADR 0045](0045-company-choices.md)), `workerVehiclePapers`, migration `0126_worker_vehicle_papers.sql`, versioned and audited with that card. The mileage card has its own choice; with that one off, a worker sees neither.
- **What leaves the server.** `GET /me/vehicles` gains `inspectionValidUntil`, only while the choice is on and only for a vehicle the member holds today. Never a reference, an authorisation, another vehicle or an earlier certificate. This opens one date to the holder of the vehicle; `/vehicle-papers` stays administrators only.
- **Not an authorisation's day.** Exceptional-transport authorisations are left out: Flie does not know which trip is an exceptional transport, and the Flemish and Brussels readings are not reviewed.
- **Advice only.** A trip is recorded whatever the note says.

Still not built: links to regional pages (built later the same day, see [below](#amendment-23-december-2026-links-to-the-regions-pages)), any computed interval, and the driving bans.

## Amendment, 23 December 2026: links to the regions' pages

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within the ticket the owner accepted, which names these links. No migration, no change to the API and no call from Flie: a link opens in a new tab when an administrator chooses it.

- **What.** On the form for a vehicle's papers, the official page of Flanders, Brussels and Wallonia on the chosen paper: the inspection, or the authorisation for exceptional transport.
- **All three, always.** Flie does not know which region a vehicle or a trip falls under, so it names none as the right one.
- **How they were found.** By a web search on the regions' own sites on 23 December 2026. The three pages on exceptional transport and Brussels's inspection page opened; the Flemish and Walloon inspection pages did not answer an automated request, so those two addresses come from the search results only and should be opened once by a person.
- **Not a source.** The pages are not read for any rule.

Still not built: any computed interval, and the driving bans.

## Amendment, 26 December 2026: the paper itself

Accepted by the agent under the owner's wish of 24 December 2026 that Flie covers as much of the office's paperwork as possible. It replaces "never a copy" in the decision above, which was the agent's own choice for the first slice. An administrator can add the certificate or authorisation to its line on **Vehicles**: a PDF or a photo, at most five files per paper and 5 MB each. Adding one is never asked for, and Flie does not read it: the date is still typed.

- **The same files as a company paper's** ([ADR 0137](0137-office-registers.md)): sealed with the installation's key, served as a download, counted in the storage budget, for administrators only. Without the key nothing can be added or opened; removing still works. A table of its own (migration 0294, `vehicle_paper_files`).
- **Removal.** A file goes when an administrator removes it. When its paper goes, by hand, under retention or with the vehicle, the next nightly run deletes row and object. The audit keeps that a file was added or removed, never its name.
- **A renewal in place keeps the earlier file.** Each file shows the day it was added; the office removes the old one, or records the new certificate as a paper of its own.
- **Not on the driver's phone.** The driver still reads the last day only. A paper can name someone, and the authorisation that must be on board stays the original.

## Amendment, 29 December 2026: when exceptional transport may not drive

Accepted by the agent on the same grounds as the on-board line of 7 December 2026: help text only. No migration, no request, no data about a person.

- **On an exceptional-transport authorisation's form** on **Vehicles**, a fold-out lists the hours, weekends, public holidays and weather in which such a vehicle may not drive, and says to read the authorisation first, because it can say otherwise.
- **Two texts.** The royal decree of 2 June 2010, art. 30 (`exceptional-vehicles-royal-decree-2010`, text to 13 August 2024) for Flanders and Brussels, and the Walloon decree of 21 March 2024, art. 35 (`walloon-exceptional-vehicles-decree-2024-03-21`). They differ on the start of the weekend (Saturday 12:00 and 22:00), on public holidays (only the first names them) and on bad weather. The rush-hour ban is on working days in the Walloon text; the first text does not limit it.
- **Shortened.** The page says that some mobile cranes are exempt at weekends without their limits, and leaves out agricultural vehicles.
- **Nothing is checked or blocked.** Flie does not know which trip is an exceptional transport.

An AI read the texts; no lawyer checked them. Evidence: [EV-d035877b-98f2-4afc-ad0c-c506d5631a7a](../evidence/ev-d035877b-98f2-4afc-ad0c-c506d5631a7a.md).
