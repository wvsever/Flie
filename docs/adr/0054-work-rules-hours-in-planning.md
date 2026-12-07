# ADR 0054 — Working hours from the work rules in planning (BC41, first slice)

Status: accepted by the agent on 7 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), and built locally with synthetic data as the first slice of ticket [BC41](../belgian-construction-plan.md#ticket-bc41), which the project owner accepted on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776), checklist item 139). It records a company setting only, names no person, blocks nothing, turns no legal rule into a block and touches no sign-in, session, security, personal-data handling, money or live filing, so none of the owner's exceptions applies. Feature: [FEAT-286aefdc-830f-4a97-853d-85b3ccfbfdff](../feature-details.md#feat-286aefdc-830f-4a97-853d-85b3ccfbfdff). Not legal advice; nothing here has been validated by a specialist.

## Context

The Work Rules Act of 8 April 1965, art. 6, § 1, 1°, as replaced by the Act of 18 May 2026, art. 2 (in force 1 June 2026; [legal sources](../legal-sources.md#act-of-18-may-2026-on-various-labour-provisions)), lets the work rules state, instead of fixed hours, a framework: the days of the week on which work may be done, the daily window within which it may be done, the minimum and maximum daily hours, and the normal and maximum weekly hours. A schedule outside the hours the work rules state needs a work-rules change under arts. 11 and 12 of the same Act, or a derogation. The Act of 6 April 1960 on the execution of building works, art. 5, third paragraph, adds that an employer who has no work rules available at the place of the works cannot rely on the derogations from that Act's hours.

Planners do not see the work rules while they plan. BC41 asks for one optional form in which an administrator types those hours once, and quiet notes on the Plan page when a shift falls outside them. The ticket also says the normal weekly hours feed [BC22](../belgian-construction-plan.md#ticket-bc22)'s company week ([ADR 0044](0044-working-time-advice.md#amendment-the-companys-working-time-arrangements-6-december-2026)).

## Assumptions

- Fixed hours are a framework with one window: the same start and end on every working day. Work rules whose fixed hours differ from one day to the next (a shorter Friday, for example) cannot be entered in this slice; the form says so.
- A plan shift starts and ends on the same day, as the plan already requires ([F1](../implementation-plan.md#ticket-f1)), so a window that runs past midnight is not needed.
- Planned time runs from a shift's start to its end. The plan holds no breaks, so a day's planned time may be larger than the time that will be worked; the section says so.
- The weekly maximum of a plan week is the one in force on its Monday (or, when none is, on the worker's first planned day that week). Each day's checks use the value in force that day.

## Decision

- **A company setting, from a date.** Table `work_rules_hours` (migration `0089`): an id chosen by the browser, the date it applies from, the weekdays as a bit mask (Monday bit 0 to Sunday bit 6), the daily window as `HH:MM` start and end, optional minimum and maximum daily minutes, optional normal and maximum weekly minutes, and where the work rules are kept (at most 160 characters; no upload). A value with no days and no window records that, from its date, no hours are stated in Flie; this is how a company clears the notes without losing the history. One value per start date (`409 date-taken`). Each value runs until the next one starts. No tenant id; no worker, engagement or user column.
- **The server keeps the dated values with its usual checks.** `GET /working-time/work-rules` for administrators and supervisors (supervisors review weeks whose working-time notes use the normal week); workers get 403, strangers 401. `POST /working-time/work-rules` and `DELETE /working-time/work-rules/{id}` for administrators only, as the ticket asks ("a supervisor cannot edit the settings"). The JSON nests the framework under `hours` (`days` as ISO weekdays 1 to 7, ascending; `windowStart`, `windowEnd`; `minDailyMinutes`, `maxDailyMinutes`, `normalWeeklyMinutes`, `maxWeeklyMinutes`), mapped explicitly to snake_case columns. The server checks the shape only: at least one day, a window that ends after it starts, minutes from 1 to 24 hours a day and 168 a week, a maximum not below its minimum or normal value, and the reference length. A repeated request with the same id and fields answers 200 with the stored value; the same id with other fields is `409 mutation-reused`. Each add and remove writes an audit event `work-rules-hours.add` or `.remove` in the same batch, naming the start date and whether hours are stated, never the reference, and the remove event is written before the delete.
- **Worked out in the browser.** `frontend/src/app/shared/work-rules.ts` finds the value in force on a day and checks the plan week: a shift on a day the work rules leave out ("Saturday is outside your work rules"), a start before or an end after the window ("starts before 06:00"), a worker's planned time on a day above the daily maximum ("10 h planned, above 9 h"), and a worker's planned week above the weekly maximum. The minimum daily hours are stored and shown, but no note is made for a short day in this slice; the ticket names none.
- **The Plan page.** A section **Hours in your work rules** in the plan's side column lists the notes per worker, then the ticket's next step once: "outside the hours in your work rules: a schedule outside them needs a work-rules change (Work Rules Act arts. 11 and 12) or a derogation", and the reminder that an employer with no work rules available at the place of the works cannot rely on the derogations from the 1960 Act's hours and that a printout of the hours Flie recorded does not replace the work rules. With no hours in force on any day of the week, the section is not shown at all. It blocks nothing: publishing, adding and removing shifts are unchanged.
- **The settings page.** **Settings → Hours in the work rules** (`/settings/work-rules`, lazily loaded with the other administrator pages, linked from Settings and from the Plan section) shows the value in force today, the dated values with Remove, and one form: from, the days (Monday to Friday ticked by default), earliest start and latest end, and the four optional hour fields, plus **No hours stated from this date**.
- **The normal week feeds BC22.** Normal weekly hours below 40 become, in the browser, the company's normal week for the working-time notes on **Hours** and the row counts there (`normalWeekFromWorkRules`), from the value's date until the next value starts. As for any arrangement, the latest-starting normal week wins, so a later normal week recorded under **Working-time arrangements** still applies from its own date. Supervisors read the work rules' hours for this.
- **Workers see nothing new.** The Plan page is for administrators; a worker's Today and plan are unchanged and the API refuses a worker.
- **Advice only.** Flie judges no work rules, drafts or files no change, refuses no shift and decides no derogation ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). Nothing reads the values to refuse a request.
- **Personal data, retention, export and erasure.** The values describe the company, not a person; they are not in a person's export and are not erased with a person. They are kept until an administrator removes them. Their audit events go under audit retention once the value is removed and the audit period has passed (`work-rules-hours` joins the audit record types).

## Acceptance criteria

- A synthetic company records "Mon–Fri, 06:00–19:00, 4–9 h a day, 40/45 h a week". On the plan, a Tuesday shift 05:30–14:00 shows "starts before 06:00"; a Saturday shift shows "Saturday is outside your work rules"; a 10-hour day shows "above 9 h"; a worker planned for 53:30 hours shows the week above 45 h. The plan still publishes and the section has no button.
- Recording "no hours stated" from a date, or removing the value, removes every note; with nothing recorded the section does not appear.
- A supervisor reads the values but gets 403 on add and remove and finds no settings page; a worker gets 403 on every call and sees no note.
- Malformed values are refused with `422` naming the field; replays answer 200, reused ids `409 mutation-reused`, a second value on one date `409 date-taken`; every change is audited without the reference.
- Normal weekly hours below 40 give BC22's "above the company's normal week" note on **Hours**.

## Not built here (deferred)

- Fixed hours that differ per day, and more than one window a day.
- A note for a day below the minimum daily hours.
- The one-time suggestion, from the planned shifts of the last six months, of the framework they fit (the ticket's *advantage*).
- A quiet mark on the shift itself in the week grid; the notes are listed in their own section so the Plan page's grid is unchanged.
- BC22's 1960 Act note on Saturday building work, which the ticket shows next to the Saturday note: it waits for the owner (checklist item 98) and is not built, so the Saturday note stands alone.
- Notes in the worker's own plan, which the ticket excludes.

## Consequences

- An administrator types the work rules' hours once, with a date, and the plan shows the shifts outside them without refusing any.
- One table, three routes, one administrator page and one Plan section; the first download is unchanged (the code loads with the Plan and administrator routes).
- The notes are as good as what was typed: Flie does not read the work rules themselves.

## Alternatives considered

- **A new kind in `working_time_arrangements`.** Its kinds are fixed by a check constraint and its rows carry one number; the framework has seven fields and a cleared state, and SQLite would need a table rebuild to add a kind.
- **A row in `company_choices`.** One row has no history, while the work rules change from a date.
- **Checking shifts on the server and refusing them.** The ticket and the owner's rule make this advice only; the server keeps integrity, not legal judgement.
