# ADR 0097 — Events on public works and their deadlines

Status: accepted by the agent on 24 December 2026, for the first slice of [BC43](../belgian-construction/bc43.md), which the project owner accepted on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). Built locally with synthetic data; nothing is deployed. Migration `0157_public_events.sql`. No legal validation.

## Context

The royal decree of 14 January 2013 (`procurement-execution-rules-2013`) ends a contractor's claim when it is reported late. The office learns of the event from the site and has to remember the period. [ADR 0082](0082-public-works-contracts.md) already marks a project as a public works contract.

| Event | Period, in calendar days (art. 4) | Article |
|---|---|---|
| Unforeseen circumstance, or the authority's delay or fault | 30 days to report it in writing with its brief effect on time and cost, or the claim lapses | 38/14, 38/15 |
| Its figures | 90 days after notification of the provisional acceptance; 90 days after the warranty for what happened during it; before the contract's term ends for more time or termination | 38/16 |
| Oral order to change the work | 48 hours to confirm it | 80, § 1 |
| Record of failure | 15 days from its sending; the authority may set fewer | 44, § 2 |
| Entry in the works diary | 15 days for remarks | 83, § 4 |

Contracts cannot depart from arts. 38/11 to 38/18 when the decree covers them in full (art. 9, § 1). For arts. 44, 80 and 83 this is not settled, so the screen says to check the contract documents.

## Decision

- **One record per event** (`public_events`), on a project marked as public works: kind, day, the hour of an oral order, a text, the effect, a shorter last day set by the authority, and the days the letter and the figures were sent. Administrators only, with a version and an audit event that repeats no text.
- **Deadlines are worked out in the browser and never stored.** An oral order without an hour counts from the start of its day, the earliest reading. The 48 hours are elapsed hours, also when the clock changes. A period in days that ends on a Saturday, Sunday or public holiday counts as passed only after the next working day (art. 4 of the decree, art. 167 of the Act of 17 June 2016 and Regulation 1182/71, art. 3). The screen shows the earlier day as the one to send by, names the later one and says not to wait for it. Whether the rule also holds for periods after which a right lapses is for a lawyer to confirm.
- **Figures count from the recorded acceptance day**, while the decree counts from the notification of the record. That is the same day or earlier, and the screen says so. Flie does not know the contract's term and says that too.
- **After an oral order** the page also gives the thirty days to ask for other unit prices (art. 80, § 3) and the duty to report the effect on time and cost (art. 38/15). The confirmation is addressed to the leading official (art. 80, § 1).
- **Below an estimate of €30,000** the page says that the periods hold only if the contract documents say so (arts. 5 and 6, § 5).
- **A draft letter** in Dutch, French or English, to print. A missing effect stays a visible blank. The office completes and sends it.
- **Nothing blocks.** A late letter can be recorded; the page then says it was sent after the period.
- **A contract with events cannot be unmarked**, as with claims.
- **No company choice yet.** The page is for administrators and only on a project they marked themselves. The choice comes with the entry for supervisors.

The texts can describe a dispute. The form asks not to name people. They go with the project under its retention.

## Consequences

A letter recorded as sent is what the office typed; Flie has no proof of sending. An event nobody records has no deadline in Flie.

## Alternatives considered

- **Storing the last day.** A corrected day or acceptance would leave a wrong one behind.
- **Showing only the moved day.** Rejected: the earliest day is safe.

## Not built

Photos with an event; reminders outside the page; the three working days in which the authority can refute an oral order.

## Amendment: what a supervisor records on site (24 December 2026)

Accepted by the agent on 24 December 2026, for a ticket the project owner accepted with this entry as a company choice.

- **A company choice, off by default** (`publicSiteEvents`). While it is on, the page of a site whose project is a public works contract links to `/sites/:id/public-events`, for the site's supervisors and administrators. Workers see nothing.
- **Through the phone's outbox.** The page opens and takes an entry without a signal once the phone has read it. The phone chooses the id, so an entry arrives once; a repeat is confirmed with what is stored, also after the office changed the event or switched the choice off.
- **The supervisor adds only.** The office corrects and removes, and records the days it sent something. A sending day in the request is ignored.
- **The event keeps its site** (`worksite_id`, migration 0229), not who recorded it; the audit event holds that. The office reads the site's name. The site reads only its own events, without the figures' day.
- **The same periods as in the office**, worked out in the browser, also for an entry that still waits on the phone.

An entry that stays on a phone without a signal reaches the office late, and the period runs on. The page shows that the entry still waits.

## Amendment: refuting an oral order, and letters still to send (24 December 2026)

Accepted by the agent on 24 December 2026 within the ticket; no migration.

- **Three working days to refute.** Once an oral order was confirmed in time, the page says until when the authority can refute it: three working days after it received the letter (art. 80, § 1). Flie knows only the day it was sent, so it counts from that day and says that the period ends later when the letter arrived later. Saturdays, Sundays and public holidays are not counted.
- **Letters still to send are counted** on the administrators' Overview and in the weekly office e-mail ([ADR 0137](0137-office-registers.md)): events without a sending day, from a week before the last day until 30 days after it, in projects that are not archived. A count only, never what happened or where. The database works out the day for the count; it is still not stored. For an order without an hour the count takes the later day, while the page shows the earlier one.

## Amendment: photos with an event (24 December 2026)

Built with [ADR 0189](0189-photos-of-events-and-signed-papers.md): up to ten per event, from the office or the site, also without a signal, stored encrypted.
