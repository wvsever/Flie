# ADR 0066 — Ground works and utility plans, first slice: records only

Status: accepted by the agent on 7 December 2026 for a first slice of ticket [BC27](../belgian-construction-plan.md#ticket-bc27) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data; nothing is deployed. Register entry: [D-ef9c8105-bb9b-4a86-9da3-3bbdef1bc6d5](../decisions-details.md#d-ef9c8105-bb9b-4a86-9da3-3bbdef1bc6d5). Migration `0093_ground_works.sql`.

## Context

BC27 asks for three records on a work order with mechanical ground works: the KLIP plan request (reference, request day, the day the plans arrived), typed by the office; a finding on site of a cable or pipe the plans did not show, or not where they showed it, recorded offline by a worker or supervisor with photos; and whom the office told about that finding and when.

The owner decided that the records ship first and that no rule comes with them ([D-659ee5a9-aba1-4633-b78f-e4f390e8a727](../decisions-details.md#d-659ee5a9-aba1-4633-b78f-e4f390e8a727)). The later decision [D-9adaa761-e128-4acb-9d71-4ce982a5802a](../decisions-details.md#d-9adaa761-e128-4acb-9d71-4ce982a5802a) accepts one regional rule, the dated, non-blocking note "ground works planned, no plans recorded as received", but only once its legal text and effective date are recorded and under its own ADR. The fourth reading of 6 December 2026 corrected what the saved texts say about KLIP decree art. 17, 3°/1, and when 3°/1 was inserted is still not in the copies. So that note is not built here (see *Deferred*).

Two questions decide whether the agent may accept this ADR:

- **Personal data.** A finding names who recorded it and when, and its photos may show people, exactly like a snag ([ADR 0040](0040-snag-list.md)) or a work-order photo ([ADR 0010](0010-work-order-photos.md)). "Whom the office told" is an organisation, such as a network operator's fault line, never a person's name. No location is kept beyond the work order's site, and nothing tracks the worker. These are existing kinds of record handled by existing rules, so this is not a change to personal-data handling.
- **A legal rule as a block.** Nothing here refuses, warns or blocks. The records are optional and no planning, start or acceptance depends on them.

So the agent accepts it.

## Decision

- **The office's record per work order** (`work_order_ground_works`, one row per order): a **Mechanical ground works** mark, an optional **plan request reference** (1–40 characters on one line, typed by hand; Flie calls no KLIP service and stores no plans), the optional day the plans were requested and the optional day they were received, neither in the future and the second not before the first. Administrators save it with a version (0 for the first save), so a stale form gets 409 `stale-version` and an identical resend returns the stored record. The audit event records which fields were set, never the reference.
- **A finding on site** (`ground_findings`): what was found (electricity, gas, water, sewer, telecom, other, unknown), whether it was **not on the plans** or **not where the plans showed it**, for the second an optional distance in whole centimetres (0–10,000), whether it was damaged, and an optional note (up to 1,000 characters). The id is the phone's, so a resend from the outbox with the same content returns the stored finding (200, replayed) and different content under the same id returns 409 `mutation-reused`. At most 50 findings per order. The time recorded is when the server received it.
- **Whom the office told** (`told_whom`, `told_at`): an organisation (1–200 characters) and the moment, at most five minutes ahead of the server clock. Saved under a mutation id with the finding's version, kept in `ground_finding_changes` with the record action; a replay returns the same result, a reused mutation id with other content gets 409, a stale version 409. Both fields are empty together or set together.
- **Photos of a finding** (`ground_finding_photos`) follow ADR 0010 exactly: resized on the phone, type sniffed from the bytes, reserved before the object is written, private objects under random keys, counted in the same storage budget, at most six per finding. Offline, they wait in the phone's photo queue and are sent after the finding.
- **Who may do what**, decided on the server from the session and the work order's relation (`visibleOrder`), never from the body:
  - Administrators read every order's page, save the record and record whom they told.
  - A site's supervisor reads the page of its orders, records findings and records whom they told; they cannot change the office's record (403).
  - The assigned worker, while their worker record is active, reads the page and records findings; recording whom was told is refused (403).
  - Anyone else gets 404, as for a work order they cannot see; no session gets 401.
- **Screens.** A lazily loaded page, `/work-orders/:id/ground-works`, holds everything: the office's form or, for others, the record read-only when the order is marked; the findings with their photos, who recorded them and whom the office told; and the form for a new finding. It works offline from the last copy it read, with findings waiting in the outbox shown as **Waiting to send**. On the worker's **Today**, a work order the office marked shows one link, **Unexpected cable or pipe?**; an unmarked order shows nothing new, so a company that never marks an order sees no change on a worker's screen. On the site page, each order links to the page, and a marked one shows how many findings have not been reported yet. No tab, menu entry or company choice is added.
- **Retention, export and erasure.** The record, findings, changes and photos are deleted with their work order under work-order retention; finding photos also expire under photo retention once the order is accepted, and the nightly reservation sweep covers them. A person's export lists the findings they recorded, the reports they made and the photos they took. Erasing a person deletes the photos they took; the findings and reports stay under the former-member label, as snags do.
- **API.** `GET`/`PUT /work-orders/{id}/ground-works`, `POST /work-orders/{id}/ground-findings`, `POST /ground-findings/{id}/report`, `GET`/`PUT /ground-findings/{id}/photos/{photoId}`, documented in `contracts/openapi.yaml`. A work order in the API gains `groundWorks` (marked) and `groundFindingsOpen` (findings with nobody recorded as told).

## Assumptions

- The KLIP reference is free text the office copies from the KLIP portal; its format is not validated, because no official contract for it is recorded.
- Recording a finding is open to the assigned worker without a company choice, because the link appears only on orders the office marked: marking the order is the office's choice. If the owner prefers a switch under **Settings → Company choices**, it can be added without a migration.
- Who reported to an operator, and when, is the office's statement; Flie sends nothing and does not know whether the operator received it.

## Acceptance criteria

- An administrator marks a synthetic order as mechanical ground works with a reference and a request day; saving it again with the old version gets 409, an identical resend returns the record.
- The assigned worker, offline, records a water pipe 40 cm from where the plans showed it with a photo; the finding shows **Waiting to send**; back online it is sent once, its photo follows, and the server holds exactly one finding.
- The administrator sees "1 not reported" on the site page, opens the order and records whom they told; the finding then shows it.
- A worker of another order and a supervisor of another site get 404; a supervisor gets 403 on the office's record; a worker gets 403 when recording whom was told; a replay creates no duplicate.
- The finding, its report and photo are in the person's export, its photo counts in the storage budget, and everything goes with the order under work-order retention.
- All texts exist in English, Dutch and French; the first download stays under 300 kB.

## Deferred

- **The note "ground works planned, no plans recorded as received"** on the ready-to-start check ([BC11](../belgian-construction-plan.md#ticket-bc11)). D-9adaa761 accepts it once its legal text and effective date are recorded and under its own ADR; the date 3°/1 was inserted into KLIP decree art. 17 is not in the saved copies. It needs that ADR, accepted by the owner, before it is built.
- The warning for a request more than 40 working days early and the Walloon 24-hour countdown (decree of 30 April 2009, art. 34): not part of D-9adaa761; a pilot company and a specialist first.
- *15 December 2026:* [ADR 0069](0069-ground-works-gap-and-walloon-notice.md) proposes the ready-to-start note, a Walloon 24-hour note on a finding and the early-request note to the owner (owner item 192); nothing built.
- *16 December 2026:* the owner accepted [ADR 0069](0069-ground-works-gap-and-walloon-notice.md) ([D-6b0ae46c-f56d-497e-996a-5f12097b712d](../decisions-details.md#d-6b0ae46c-f56d-497e-996a-5f12097b712d)), and it is built locally: the ready-to-start note, the Walloon 24-hour note on a finding (no countdown) and the early-request note, all advice only. The first two items above are therefore done, except the Walloon countdown, which stays out.
- The help-text line of [D-3387ca1a-0698-488e-9ad2-d585cd0c9594](../decisions-details.md#d-3387ca1a-0698-488e-9ad2-d585cd0c9594) about suspending a plan requester's KLIP registration, whose wording the fourth reading corrected and which a specialist should read first.
- The transport-pipeline records of the royal decree of 21 September 1988 (notice day, operators' answers, phone confirmation, signed findings document) and the gas-distribution checklist of the fifth reading: each needs its own ADR. *23 December 2026:* built with [ADR 0090](0090-works-near-pipelines.md), the gas part as text to read.
- A company choice that hides the link from workers (see *Assumptions*).

## Note, 24 December 2026: the plan requester's KLIP registration

On a Flemish site the ground works page says that starting without plans can also cost a professional plan requester the KLIP registration (Flemish government decree of 20 March 2009, art. 4 § 2, for art. 17, 3° or 4°, of the decree of 14 March 2008). Text only; nothing is recorded or blocked. This builds the help-text line that this ADR deferred. The wording was read from the saved text by an AI; no lawyer checked it. Evidence: [EV-64fcc592-eda5-4c85-a63d-18672c0e1c0a](../evidence/ev-64fcc592-eda5-4c85-a63d-18672c0e1c0a.md).
