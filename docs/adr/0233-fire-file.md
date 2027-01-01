# ADR 0233 — The fire file of an own building

Status: accepted by the agent on 30 December 2026, within [BC120](../belgian-construction/bc120.md), which the project owner accepted (relayed to the agent on 30 December 2026). Built locally with synthetic data; nothing is deployed. The parts and periods rest on an AI reading of the saved text; a second AI reading on 30 December 2026 corrected them; no lawyer checked them.

## Context

An employer keeps a fire prevention file with eleven parts (Code on well-being at work, art. III.3-24), has the fire equipment checked at least once a year (art. III.3-22) and holds an exercise at least once a year (art. III.3-26). In a small depot this is forgotten until somebody asks.

## Decision

- **One page per own place** of [ADR 0230](0230-own-premises.md), for administrators, with two more registers (migration 0337): `fire_parts` and `fire_drills`. Checks of extinguishers and other fire equipment, of heating, gas and air conditioning, and of electricity are lines of `premise_checks`.
- **A part says where it is and when it was updated**, not what it holds. The paper itself can go with a part since 1 January 2027, see the amendment.
- **A part that is "not for us" needs a reason** and leaves the list; it can come back. The server refuses both a place and a reason.
- **Not recorded is "not known"**, never "missing": Flie does not know what stands in the binder.
- **Extinguishers and other fire equipment left without a next day get one a year later.** The article covers everything that detects, signals or fights fire (art. III.3-2, 11°). The next days of the other installations come from the report, since their period depends on the installation.
- **The next exercise is a year after the last.** Without a recorded exercise Flie reminds of nothing.
- **A half-page report** of an exercise to print or copy: day, minutes, how many people, what went wrong.
- **The days join** the reminders of ADR 0230 and stand beside the office year.

## Personal data

None asked for: a number of people, never who. The forms ask not to type names.

## Retention

Everything goes with its place. An older exercise goes under ended-record retention once a later one exists, so the last one always gives the next day.

## Consequences

- The page repeats that a new worker is told on the first day at the latest (art. III.3-25); it keeps no record of it.

Not built: site cabins, and what an insurer or the fire brigade asks on top.

## Alternatives considered

- **Company papers for the parts.** They have an end day and another party, which these parts do not, and eleven lines per building would hide the insurance policies.

## Amendment: the paper itself with a part (1 January 2027)

Accepted by the agent, under the owner's wish of 24 December 2026 that Flie covers as much of the office's paperwork as possible. Migration `0364_fire_part_files.sql`.

- **What.** An administrator adds the evacuation plan, a report or an advice as a PDF or photo to a part, up to five per part, and opens or removes it. The rules for files of [ADR 0188](0188-documents-of-a-project.md) apply: encrypted with the installation's key, told by their bytes, 5 MiB at most, download only, and an audit event with the file's id.
- **The place stays the first fact.** A paper needs a part whose place is filled in. Flie still does not say that the file is complete.
- **A part marked "not for us"** takes no new paper. One added before stays in sight there, to open or remove.
- **Personal data.** A plan or report can name who fights a fire or helps to evacuate. Only administrators read it. It goes when it is removed, or in the night after its part or its place is removed.
- **A table of its own,** as every kind of record with files. The nightly run now looks for files without an owner in a third statement, because D1 joins at most five tables in one.

Evidence: [EV-d41582cf-8556-404a-bcbe-3e7bfb5544af](../evidence/ev-d41582cf-8556-404a-bcbe-3e7bfb5544af.md).
