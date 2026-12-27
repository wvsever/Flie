# ADR 0021 — Vehicles and mileage from odometer readings

Status: accepted by the project owner on 30 November 2026, for ticket E3. Register entry: [D-127da0a2-919a-4f84-937e-93c003683040](../decisions-details.md#d-127da0a2-919a-4f84-937e-93c003683040).

## Context

Small construction companies share vans between crews and need the kilometres driven per vehicle and per person, for fuel, maintenance and reimbursement. The usual tools track the vehicle's position continuously. Flie does not track employees' location ([AGENTS.md](../../AGENTS.md)), so mileage has to come from what a driver can read on the dashboard: the odometer at the start and at the end of a trip. Readings are typed by hand, so typing errors and forgotten trips must be caught without losing what was recorded.

## Decision

- **Vehicles.** An administrator registers a vehicle with a label, an optional plate and an odometer unit, kilometres or miles. The unit is fixed for the vehicle's life (422 `unit fixed`), so readings of one vehicle never mix units. A vehicle is archived, never deleted by hand, and only once no assignment runs today or later (409 `vehicle-assigned`).
- **Assignments.** A vehicle is given to one worker over an inclusive date range, open-ended or not. Two assignments of one vehicle may not share a day (409 `overlapping-vehicle-assignment`). A shared vehicle is reassigned by ending the current assignment and starting the next on a later day; a handover within one day is not supported in this slice. A worker may hold several vehicles.
- **Trips.** A worker records a trip on a vehicle they hold that day, for today or up to seven days back: a date, a start and an end reading in whole units, an optional purpose category (site travel, supplies, client visit, other) and optionally one of the sites they are assigned to that day. There is no free text and no location. Readings are 0 to 9,999,999, the end not below the start and at most 2,000 apart.
- **Checks.** On one vehicle, two trips' reading ranges may not overlap; touching end points are allowed, so the next trip starts where the last one ended (409 `overlapping-trip`). Readings follow the dates: a later day's trip cannot start below an earlier day's end, nor an earlier day's trip end above a later day's start (409 `reading-out-of-order`); on one day the order is free. The domain function decides; the insert re-checks overlap in SQL, so two trips sent at once cannot both take the same range.
- **Replays.** The client chooses the trip's id. The same request again answers 200 with the stored trip; the same id with other content is 409 `mutation-reused`. Corrections work the same way with their own id.
- **Corrections.** Only administrators correct a trip (a company can let drivers correct their own recent ones since the [amendment of 26 December 2026](#amendment-26-december-2026-a-driver-corrects-their-own-trip)), with new readings, a reason of 3 to 500 characters and the version they read. The readings as first recorded stay on the trip and every correction is its own row with the readings before and after, so nothing is edited away. New readings are checked against the vehicle's other trips like a new trip. Workers and supervisors cannot correct: a worker who mistyped asks an administrator, and the list shows both the recorded and the corrected readings.
- **Reading and export.** `GET /trips?from&to` returns, for a period of at most 366 days, administrators every trip, supervisors their own trips and those linked to a site they supervise on the trip's day, and workers only their own; `GET /trips/{id}` answers 404 outside that scope. More than 5,000 trips is refused rather than cut short. The CSV is built on the device from that answer, with stable English column names, the worker's id as reference, readings and distance in the vehicle's own unit, the recorded readings, the number of corrections and the last reason, and formula-like text neutralised. Totals are per unit and never add kilometres to miles. Unlike the timesheet CSV ([ADR 0008](0008-timesheet-approval.md)), there is no approval snapshot to lock, so the server has nothing to format.
- **Online only** (changed by the [amendment of 26 December 2026](#amendment-26-december-2026-a-trip-without-a-signal))**.** Recording a trip needs a connection. Offline, the card says nothing was saved; nothing waits in the outbox. Odometer readings stay on the dashboard, so the worker can type them later, within the seven days.
- **Audit, privacy and retention.** Every change writes an audit event with identifiers only; a correction's reason stays in its row. The personal data export includes the person's vehicle assignments, trips and corrections. Erasure is refused while a vehicle assignment runs today or later (`active-vehicle-assignment`); trips stay under the neutral label like time records ([ADR 0013](0013-erasure.md)). A new retention period, `mileageYears`, unset by default, deletes trips dated before it with their corrections and audit events. Ended vehicle assignments and archived vehicles follow ended-record retention, once no kept trip refers to them ([ADR 0012](0012-record-retention.md)).

## Consequences

Mileage is as accurate as the readings people type; the checks catch overlaps and readings that go backwards, not a plausible wrong number. Flie does not classify trips as business, commuting or private for tax or benefit-in-kind purposes; the purpose is an internal category and the CSV is input for whoever does that. A vehicle cannot pass between two people on the same day. Recording offline, a worker's own correction before review, fuel and maintenance records, and vehicle terminals ([C4](../crew-and-site-operations.md#ticket-c4)) are later work. Migration `0027` adds the four tables and the retention column.

## Amendment: an administrator records a missed trip (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Implemented locally with synthetic data.

A worker records a trip up to seven days back, and the message for an older day said to ask an administrator, but administrators could only correct existing trips, not add one, so a forgotten trip was lost for good. The seven days are Flie's own limit on what a worker may backdate, not law; under the owner's decision [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) Flie must not leave a step the office cannot finish.

- **`POST /trips`, administrators only.** An administrator records a trip for a named worker on any day up to today, with a reason of 3 to 500 characters (**Record a missed trip** on the Trips page). The integrity checks of a worker's own trip apply to that worker: the vehicle must be theirs that day, a site must be one they are assigned to that day, and the readings may not overlap or go back against another trip of the vehicle, re-checked inside the insert. No later day.
- **Who and why stay on the record.** The administrator is `recordedBy`; the reason is kept on the trip (`late_reason`, migration `0057`, NULL for every trip a worker recorded), shown under the trip as *Recorded later by an administrator*, included in the worker's data export, and written in the audit event `trip.recorded-for-worker` with the worker and vehicle. The client chooses the id, so a replay returns the stored trip and the same id with other values is `mutation-reused`. Supervisors and workers are refused (403); a worker's own seven-day window is unchanged.
- **Message.** The worker's refusal for an older day now says an administrator can still record the trip, on Trips.

## Update, 5 December 2026: trips measure a vehicle, not a worker's mobility

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

E3's odometer trips measure a vehicle. The PC 124 travel agreement counts each worker's total daily distance by the company's own method, with different rates for passengers, drivers alone and drivers carrying staff ([legal sources](../legal-sources.md#pc-124-travel-and-mobility-amounts-collective-agreements-of-2019-2023-and-2026)). [BC5](../belgian-construction-plan.md#ticket-bc5) therefore needs a separate mobility record per worker and day; E3's trips could prefill the driver's kilometres on days the driver drives an assigned vehicle. This decision is unchanged.

## Note: trips on the phone are a company choice; no CSV for a worker (6 December 2026)

Off by default ([ADR 0045 amendment of 6 December 2026](0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026)): no mileage card and no link to the trips page on a worker's Today, even with a vehicle assigned. The worker's Trips page no longer offers the CSV download; their personal data export holds their trips. Supervisors and administrators keep the CSV. The server accepts a trip whatever the choice.

## Note, 6 December 2026 (fourth reading): facts for the office

A research note from an AI reading of the saved copies ([fourth reading](../legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)). It is not legal advice. It changes no decision and no code; nothing here is built.

- **Drivers' costs under PC 124.** The 2011 conditions agreement, made generally binding by the royal decree of 20 September 2012 (Gazette 11 October 2012), puts on the employer the cost of the medical selection and supervision of drivers (art. 33) and of the driver's personal tachograph card (art. 34). The worker repays part of these costs when leaving or being dismissed for serious cause within a set time. These are facts the office may want next to a vehicle; Flie computes no cost.
- **Mobility is per worker, not per vehicle.** The binding decree of the 2019 travel agreement is now saved (royal decree of 6 September 2020, Gazette 7 October 2020). It confirms the update above: trips measure a vehicle, and the mobility record of [BC5](../belgian-construction-plan.md#ticket-bc5) stays per worker and day.
- **Heavy vehicles parked in Wallonia from 1 June 2027.** Inside built-up areas, a vehicle with a maximum authorised mass above 7.5 tonnes parked on the public road uses a parking disc, for at most 8 consecutive hours unless local rules say otherwise (Walloon government decree of 17 July 2025, art. 20, § 3). Built on 27 December 2026 as a help line ([amendment](#amendment-27-december-2026-the-walloon-parking-disc)).
- **Euro standard and exceptional transport.** See the [ADR 0035 update](0035-low-emission-zones.md#update-6-december-2026-fourth-reading-euro-codes-and-exceptional-vehicles): the Euro sub-stage on the papers is a two-letter code, Flie's list has no Euro 6e or 6e-bis, and the royal decree of 2 June 2010 on exceptional vehicles is repealed in Wallonia, not Brussels.

## Amendment, 26 December 2026: a trip without a signal

Accepted by the agent under the owner's wish of 24 December 2026; the consequences above already named it as later work. No migration and no server change.

- **A trip waits on the phone** when there is no signal, and is sent once there is one. The phone chooses its id, so it arrives once. The card lists what waits, with the vehicle, the day and the distance.
- **The card opens without a signal** for the vehicles this phone read that same day. An older answer is not used, because the vehicle may have gone to somebody else.
- **The next trip starts** from the end reading of a trip still on the phone.
- **The server decides on arrival**, with the same rules: the vehicle held that day, seven days back, no overlap and no reading that goes back. A trip it refuses stays on the phone with the reason until the worker removes it; after that they can enter it again.
- Correcting a trip and the Trips page still need a connection.

## Amendment, 26 December 2026: a driver corrects their own trip

Accepted by the agent under the owner's wishes of 23 and 24 December 2026 (open choices become company settings; cover as much as possible). The consequences above named it as later work, and the owner's rule that only administrators correct stays the default. No migration.

- **A company choice, off by default** (`workerTripCorrections`, under what a worker's phone shows, [ADR 0045](0045-company-choices.md)). A mistyped reading otherwise blocks the driver's next trips until the office has time.
- **Only their own, only recent.** While it is on, a driver corrects the start and end reading of a trip they recorded, up to 7 days back, with a reason. The vehicle, the day and the site do not change.
- **The office has the last word.** A trip an administrator recorded or corrected can no longer be changed by the driver.
- **Nothing is edited away.** The reading checks, the readings as first recorded, the correction's own row, the audit event and the CSV's correction count are the same as for an administrator, and the list names who corrected.
- `GET /trips` names the trips the reader may correct, so the page offers the button only there. A supervisor who drives corrects their own trips the same way, never those of their crew.
- It needs a connection.

## Amendment, 27 December 2026: the Walloon parking disc

Accepted by the agent, as the note of 6 December proposed. Under a vehicle's emission facts, a lorry of category N2 or N3 now shows one line: from 1 June 2027, in a built-up area in Wallonia, a vehicle above 7.5 tonnes parked on the public road shows a parking disc, for at most 8 hours in a row unless local rules say otherwise (Walloon government decree of 17 July 2025, art. 20, § 3; in force by art. 30, as amended on 25 June 2026). It is advice from an AI reading; no lawyer checked it. Flie does not record the maximum mass, so the line names the limit and the office judges whether it applies. No migration, no choice and nothing recorded. Evidence: [EV-766cfee3-43bf-4cab-b30e-a771b744dbd7](../evidence/ev-766cfee3-43bf-4cab-b30e-a771b744dbd7.md).

## Amendment, 27 December 2026: a vehicle that changes hands during the day

Accepted by the agent. The consequences above named it as a limit: a van that one crew left at the depot at noon could go to another worker only from the next day, so somebody's afternoon trips were refused.

- **The last day of one worker can be the first of the next.** Two assignments of one vehicle may share that single day, and no other. The same worker twice on a day is still refused, as are longer overlaps (409 `overlapping-vehicle-assignment`).
- **Both record their own trips that day.** The readings keep them apart: two trips of a vehicle can never overlap, whoever drove.
- **Flie does not know the hour.** A letter about a fine on that day names both workers as assigned, with who recorded a trip ([ADR 0128](0128-vehicle-fine-letters.md)); the office decides who drove.
- No migration, no company choice and no new record.

Evidence: [EV-291a2613-3894-4324-9dbd-092f5fae5bee](../evidence/ev-291a2613-3894-4324-9dbd-092f5fae5bee.md).
