# ADR 0159 — Visits by an inspectorate and what follows them

Status: accepted by the agent on 24 December 2026, for [BC92](../belgian-construction/bc92.md), which the project owner accepted that day, on the condition that personal data is encrypted and can be deleted ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

After an inspection the office sends papers, repairs a defect, answers a proposed fine or waits for a stop order to be lifted. The inspection dossier ([ADR 0110](0110-inspection-dossier.md)) prepares papers for a visit and follows nothing up. What an inspector found can be data about an offence.

## Decision

- **A company choice, `inspectionVisits`, off by default**, with its own number of years (`inspectionVisitYears`, 1 to 10, 5 by default).
- **One record per visit, as one encrypted text** (`inspection_visits`, migration 0212, [ADR 0153](0153-encrypted-personal-records.md)): the day, the authority, a reference, the lines asked or ordered, letters to the company, and a stop order. Readable in the database are only the site, the day it was closed, the version and when it was written. The form asks for no worker's name and no description of the offence.
- **Photos are encrypted too**, with the key and format that [ADR 0153](0153-encrypted-personal-records.md) uses for records and other files, before they are written to the private bucket. The photo's id is bound into it. The database keeps the visit, the line's id, the size and a checksum of the photo. Photos count in the storage budget.
- **The last days about a fine of the labour authorities** are worked out on the server, because the Overview needs them too, and shown on the page: defence thirty days (Social Penal Code, art. 77), payment and appeal three months; an appeal sent in time leaves no day to pay, because it suspends the decision (Act of 2 June 2010, art. 3). The day the letter was presented counts as day 1, the earlier reading. A second letter gives no new time. For another authority the office types the day from the letter.
- **A stop order:** oral or written, and which part of the site. In Flanders the page shows by when the paper is expected, five working days, and the last day to appeal, 45 days (decree of 14 July 2023, art. 67). For Wallonia, Brussels and the labour inspection it shows no date. The shifts still planned there are listed and none is changed.
- **Flie never says that an order lapsed or that work may resume.** Closing a visit needs a typed "lifted on".
- **Who sees what:** administrators see everything, and opening the list is audited. A site's supervisor sees only the repair lines of the own site, can tick one off and add a photo; reading those is not audited.
- **Deleting:** an administrator removes a visit with its photos, and the screen first says when a last day is still open. The nightly run deletes a closed visit after the chosen years, and an open one whose site was archived that long ago, in the same batch as the complaints after handover ([ADR 0130](0130-after-sales.md)). Both work without the key and while the choice is off.

## Alternatives considered

A further part of the dossier, which is not stored and which more people may print; photos as elsewhere, private but readable, which would not meet the owner's condition.

## Consequences

- Without the installation's secret nothing is stored or read, photos included. After losing it only deletion is possible.
- No worker is linked, so erasing a person does not reach a visit; an administrator removes the photo or the visit.
- The visit does not feed the weather rules ([BC6](../belgian-construction/bc6.md)) and stops nothing in the planning.
- The weekly office e-mail counts visits with a last day that is near or past ([ADR 0171](0171-open-paperwork-reminders.md#amendment-24-december-2026-safety-tenders-vehicle-fines-and-inspections)).
- Photos taken offline were left out at first; a supervisor's repair photo now waits on the phone ([amendment of 26 December 2026](#amendment-26-december-2026-a-repair-photo-without-a-signal)).
- For a specialist: whether the day of presentation counts, how the confirmation days are counted in Wallonia and Brussels, the ground for keeping data about offences (GDPR, art. 10; Act of 30 July 2018, art. 10) and the years. The Dutch and French texts need a native speaker's review.

## Amendment, 24 December 2026: one snag or inspection as proof

Accepted by the agent within [BC92](../belgian-construction/bc92.md). No migration: the link is part of the encrypted text.

- **A line whose proof is a snag or an equipment inspection can name which one** (`itemId`). The office picks it from the site's snags or from the register of equipment inspections ([ADR 0111](0111-equipment-inspections.md)); the list of visits then links to that item. Without a pick, or for the dossier, the line names only the page, as before.
- **The server accepts only what exists:** a snag of the visit's own site, or any line of the register, because equipment moves between sites.
- **The link holds nothing back.** A snag or an inspection is still deleted when its own rules say so. The visit then shows only the page again, and can still be changed.
- **For administrators.** A supervisor's list of repairs does not show the link.

## Amendment, 26 December 2026: a repair photo without a signal

Accepted by the agent under the owner's wish of 24 December 2026. No migration and no server change.

- **The photo waits on the phone** when the supervisor adds it without a signal, in the queue that work orders, snags and the site logs share, and goes to its repair line once the site's page is open with a connection. It keeps its id, so a repeat arrives once.
- **The list of repairs is not kept on the phone.** It can say what an inspectorate found, so the card needs a connection to open; only an open card takes a photo without one. "Done" needs a connection too, because the server notes the day.
- **While it waits, the photo is on the phone as it was taken**, like every waiting photo; the server encrypts it when it arrives. The card still asks to avoid faces and names.
- **Thumbnails** replace the links, as in the site logs. The phone still offers photos taken earlier.
- **Limits.** When the visit is closed or the repair removed before the photo arrives, the card is gone and the photo stays in the queue without a place that shows it. The office's own page about visits still needs a connection for a photo.
