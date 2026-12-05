# ADR 0033 — The company's days off in planning

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC12](../belgian-construction-plan.md#ticket-bc12). Implemented locally with synthetic data. Register entry: [D-218b731b-c0de-4b4c-a0ff-e1a5c3ff2f05](../decisions-details.md#d-218b731b-c0de-4b4c-a0ff-e1a5c3ff2f05).

## Context

Belgian construction companies plan around days the whole crew is off: public holidays, the collective rest days agreed for the sector, and the building holiday (bouwverlof, congés du bâtiment) in summer and winter. Planning ([ADR 0011](0011-shift-planning.md)) knows none of them, so an administrator can plan a crew on a closure day without noticing, and a worker cannot see on Today when the next closure is. BC12 asks for these days in planning, from a file or by hand, with a warning when a shift is planned on one, and says the project ships no dates as law. Each year's dates are set by law, by the sector's agreements or by the company, and differ by year and sometimes by region; Flie records none of them.

## Decision

- **Entries the company enters.** An administrator records a day or a period of at most 42 days as a public holiday, a collective rest day or a building holiday, with a name and where its dates come from (the company's own decision, or the title and date of a published source). The origin is required, so every date can be traced to a person's statement. Flie ships no calendar, no default dates and no rule that decides which days are off.
- **By hand or from a file.** The page reads a CSV file saved from a spreadsheet in the browser: a header naming `start`, `end`, `kind` and `name`, commas or semicolons, ISO or day-first dates. It names every line it cannot read before anything is sent. One request adds at most 30 entries, all or none, so a request stays under the API's 16 KB body limit; a longer file goes in parts, each with ids the browser chose first, so sending again after a lost answer replays instead of adding twice. Entries are removed, not edited: removing and adding again is one audit event each.
- **Planning warns, and asks for a reason.** The plan marks days off in the week (striped, with the name) and lists shifts on a day off that have no reason. Before a shift is planned on a day off, the form says so and asks why. The server refuses such a shift without a reason (`company-day-off`) and keeps the reason with the shift: a shift on a closure day is a deliberate exception, and the record says why, whichever client planned it. On any other day the reason is ignored.
- **The calendar never changes shifts.** Adding or removing a day off changes no shift, no published revision and no time record. Warnings are worked out from the calendar whenever the plan is read, so a day added after shifts were planned shows those shifts as having no reason until the administrator moves them or plans them again. Recording working time is never blocked by the calendar.
- **What workers see.** Today lists the company's days off of the next 60 days under the worker's plan, with their name and kind but not their origin, and keeps them with the cached plan for offline use.
- **Access and data.** Administrators read and change the calendar. Entries hold no personal data; their audit events go once the audit period has passed and the entry no longer exists. A shift's reason is part of the person's shift and appears in their data export.

## Consequences

One new table (`calendar_entries`, migration 0043) and a nullable `day_off_reason` on shifts. Published revisions made before this change hold no reason and read as none. The Plan page links to a new **Days off** page; the Plan routes load lazily together so the first download does not grow. Not in this slice: an iCalendar import, regional calendars or calendars per site, recurring days, counting days off in holiday balances or payroll (E2, BC5), reminders, and any statement that a day is off by law.

## Amendment: a reason is optional on a day off (4 December 2026)

Status: proposed, accepted by the project owner on 5 December 2026. Implemented locally with synthetic data.

The owner's decision [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) says rules about days off advise and never block, and that Flie adds no field a person must complete before carrying on. The decision above made the server refuse a shift on a company day off without a reason (`company-day-off`) and the form keep **Add** disabled until one was typed. Nothing in the recorded law ([legal sources](../legal-sources.md), [regulatory register](../regulations-details.md)) makes such a reason a duty: the calendar is the company's own record, and working on a public holiday or a collective rest day has its own rules (replacement days, pay) that Flie does not check. The refusal was therefore a step Flie added, not an integrity check.

- **The reason is optional.** The server plans the shift whether or not a reason is given. A reason is still kept with the shift when one is given on a day off; an empty or blank one is stored as none (`dayOffReason` null). The refusal `company-day-off` is gone; the shift's other checks (engagement, assignment, overlap, absence, archived site) are unchanged.
- **The warning stays, neutral.** Before a shift is planned on a day off, the form names the day off and offers an optional reason field (**Reason for working on the day off (optional)**). The week counts its shifts on a day off without a reason in a neutral notice ("They stay planned; check that each one is meant") instead of an error, and marks those shifts in the warning colour, not the error colour. It no longer tells the planner to remove and plan them again.
- **No editing of an existing shift's reason.** Adding a reason to a shift already planned would need a new versioned mutation of shifts; since the reason is now optional, nothing needs it, and it is left out to keep the change small.

No migration: `day_off_reason` already accepts NULL.

## Amendment: public holidays as a suggestion, and an optional source (4 December 2026)

Status: proposed on 4 December 2026, accepted by the project owner on 5 December 2026. Built locally with synthetic data. It applies the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that legal features advise, never block, and ask only what a duty or the job needs.

- **Belgium's ten public holidays in one tap.** Art. 1 of the royal decree of 18 April 1974 executing the Act of 4 January 1974 on public holidays (Gazette 24 April 1974) lists ten public holidays, read on Justel on 4 December 2026 and recorded in the [legal sources](../legal-sources.md). The **Days off** page computes them in the browser for the year shown (fixed dates, and Easter Monday, Ascension Day and Whit Monday from Easter Sunday) and, while any of them is not yet covered by a public-holiday entry, offers **Add the 10 public holidays of …** with their names and the decree as their source. The administrator adds them with one tap through the existing route; nothing is added on its own. Replacement days for a holiday on a Sunday or another usual day off depend on the company and its sector and are not suggested.
- **The source is optional.** Where a date comes from is no longer required, by hand or from a file: no duty asks for it, and the suggested holidays carry their source already. Migration 0060 makes `calendar_entries.origin` nullable, rebuilding the small table with its checks and index; existing rows keep their source. An entry without one shows none.

The first decision's "Flie ships no calendar, no default dates" changes only in that Flie now suggests the ten statutory dates for the company to add. The reason for a shift planned on a day off is optional under the amendment above.

## Update, 5 December 2026: replacement days have a default

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

The Act of 4 January 1974 replaces a public holiday that falls on a Sunday or a usual day off by a working day, and without a decision it becomes the first usual working day after (arts. 6 to 9); employers post a signed and dated notice of the replacement days before 15 December each year (art. 13). The 2027–2028 sector rest-day agreement of 2 July 2026 sets six 2028 days (art. 6). So Flie could point out which holidays need a replacement and suggest the default and the 2028 days, still added only by the administrator; that is proposed in [BC12](../belgian-construction-plan.md#ticket-bc12), not decided here ([legal sources](../legal-sources.md#working-time-public-holidays-and-pay-timing-labour-act-of-16-march-1971-and-related-acts)).
