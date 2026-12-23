# ADR 0051 — Site diary: a day per site from what Flie already records

Status: accepted by the agent on 2026-12-06, and implemented locally as the first slice of ticket [BC7](../belgian-construction-plan.md#ticket-bc7) (folded into [BC37](../belgian-construction-plan.md#ticket-bc37)), with synthetic data only. Migration 0084. It changes no sign-in, session or security rule, stores no new kind of personal data and applies the existing retention, erasure and export rules unchanged (see *Personal data* below), so the agent accepted it under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

## Context

A site supervisor or the office often needs to say, days or weeks later, what happened on a site on a given day: who was there and for how long, for which company, which work was planned and how far it got, whether it rained or froze, what was photographed, which defects were noted. Today that lives in a paper diary, a chat or someone's memory. BC7 asks for a daily worksite summary of hours, crew, work, weather, quantities and deliveries and photos, with missing data labelled, and later a scoped inspection dossier. BC37 folds the diary into the safety administration ticket, and the cold and heat tick list of BC47 is to land in the diary's entry.

Flie already records most of a day: time sessions with their site ([ADR 0006](0006-internal-time-events.md)) and employer (I2), assignments ([ADR 0005](0005-worksite-access-and-effective-dates.md)), work orders and their photos ([ADR 0009](0009-work-orders.md), [ADR 0010](0010-work-order-photos.md)) and snags ([ADR 0040](0040-snag-list.md)). What nothing records is the weather and a line on the day. Under the frontend-first rule ([D-4af09161-0295-485a-bbdc-c8442983d726](../decisions-details.md#d-4af09161-0295-485a-bbdc-c8442983d726)) the summary itself belongs in the browser; the server keeps what must be stored and decides who may see what.

BC7 applies no rule of law: a site diary is a working aid, not a statutory record (the public-works *dagboek der werken* of BC43 is a separate ticket). No regulatory register entry is needed before it is built.

## Decision

- **Smallest useful slice.** One page per site and day, **Site diary**, opened from a button on the site page. It is not an inspection dossier, has no export or print of its own, and is not offline.
- **What the server stores.** One entry per site and local day (`site_diary_entries`, unique on site and date): the weather, picked from a fixed list (dry, rain, strong wind, frost, snow, heat) or not recorded, and a note of up to 1 000 characters, trimmed. Never a temperature, a measurement or a name copied from elsewhere. The entry keeps a version, the member who last changed it and when Flie received the change; the author's name is read from the member record on each request.
- **What the server serves.** `GET /worksites/{id}/diary?date=` returns the entry, if any, and the day's time sessions at the site: each worker's id and name, their employer that day, start, end (null while open), worked and break milliseconds. A session belongs to the local day it started, at the site of its start or the site linked to it later, from the effective timeline with corrections, exactly as the weekly review counts it. The answer also says whether the caller may still write the day. Nothing else is summarised on the server.
- **What the browser assembles.** Per person and per employer, hours worked (as `H:MM`), who has not stopped work, who was assigned to the site that day without time recorded there (from the site's assignments), the work orders planned for the day and their state, the photos taken that day on those orders, and the snags recorded that day, each from the route that already serves it. A list the caller cannot read is shown as *could not be read*, never as zero. Quantities and deliveries are shown as *not recorded in Flie* until purchase requests and delivery notes (BC13) exist. A line under the page says it is assembled from what Flie recorded and is a working aid, not an official site journal.
- **Who.** An administrator reads and writes every site's diary; a supervisor that of a site they supervise on the diary's day (not merely today). Workers get 403; anyone else, another site, an unknown or malformed id get 404, so ids reveal nothing. Derived from the session's role and assignments only.
- **Which days.** Any day up to today can be read. An entry can be written for today and the six days before, on an active site, so it is written while the day is remembered; the time Flie received it is always shown with it. Earlier days, and archived sites, show the entry read-only. A day after today is refused (422).
- **Versions and replays.** `PUT /worksites/{id}/diary` carries the date, the version the writer saw (0 for none), the weather and the note. Sending what is stored again changes nothing and answers 200 as a replay, so a retried request is safe; any other change against an older version is 409 `stale-version`. A first entry with neither weather nor note is refused. Each change writes a `site-diary.write` audit event in the same batch, with the day, the weather, the note's length and the version, never the note's text.
- **Advice only.** The diary blocks nothing: time recording, plans and work orders work exactly as before, and the page states what is missing rather than asking anyone to fill it.
- **Worker screens unchanged.** Workers see nothing new. The page is reached from the site page, which only supervisors and administrators open, so no navigation entry is added (AGENTS.md allows a page that belongs to another page to be linked from it).
- **Lazily loaded.** The page and its summary code are a lazily loaded supervisor route; the first download does not change.

## Personal data

The diary stores no new kind of personal data, and the existing rules apply unchanged:

- **Derived, not copied.** Crew, hours and employers are read from time records, workers and engagements on each request; nothing about a person is copied into the diary.
- **The entry.** The member id of the last author, as every record does, and a free-text note about the site. The note field asks not to write about anyone's health. Like crew messages, work-order descriptions and snag descriptions, a note can still name people; erasure does not rewrite free text others wrote ([privacy inventory](../privacy-inventory.md)).
- **Retention.** Entries follow the plan retention period by their day ([ADR 0012](0012-record-retention.md)), as crew messages do ([ADR 0034](0034-crew-messages.md)), deleted with their audit events; a site keeps its row until its entries are gone.
- **Erasure.** Erasing a member keeps the entries they wrote under the neutral former-member label ([ADR 0013](0013-erasure.md)).
- **Export.** A member's data export lists the entries they last changed: site, day, weather, note and when.

## Consequences

One table (migration 0084), one route with GET and PUT, the **Site diary** page in English, Dutch and French, a button on the site page, demo data with notes on the two last working days at the Mechelen flats, unit tests for the rules and the browser's summary, API tests for another site, an unknown and a malformed id, a day before the supervisor's assignment, a worker, a future and an out-of-window day, a replay and a stale version, the audit event, retention and the export, and browser tests on a phone and a laptop with Axe.

Not in this slice: the inspection dossier and its export, the cold and heat tick list (BC47 in BC37), quantities and deliveries (BC13), offline writing, printing, the planned crew from published shifts, crew messages of the day, and showing the diary to workers.

*23 December 2026:* the diary lists the day's deliveries, read from purchases ([ADR 0086](0086-purchases-and-deliveries.md)), instead of the fixed line that they are not recorded. A list the caller cannot read is still shown as could not be read.
