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
