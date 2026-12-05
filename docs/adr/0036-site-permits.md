# ADR 0036 — Municipal and road-authority permits per site, recorded by hand

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC16](../belgian-construction-plan.md#ticket-bc16). Implemented locally with synthetic data. Register entry: [D-195faa81-57c5-45b9-8b27-71767d7feb0f](../decisions-details.md#d-195faa81-57c5-45b9-8b27-71767d7feb0f).

## Context

A Belgian contractor that puts a container, a scaffold or a crane on the public road, closes a street or reserves parking space for a delivery works under a permit the municipality or road authority issued for that site and those days. When the permit runs out and the work does not, the crew stands on the road without one. Today Flie knows sites, the plan and who works where, but nothing about permits, so nobody is reminded and the plan does not show the conflict.

The [regulatory register](../regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362) lists regional permits as research: which works need which permit differs by region and municipality, and no instrument, threshold or effective date is recorded. The project therefore cannot say whether a site needs a permit. BC16 depends on BC9, the regional handover and project obligations, which is not built; this slice records the permits the company already holds and needs none of BC9.

Two constraints shape the slice. Flie's rule is frontend first: the reminder and the plan's warnings are summaries, so they belong in the browser, and the server keeps the records, their scope and their audit. And the first download is at 299.88 of 300 kB, so nothing new may load with the app shell.

## Decision

- **What is recorded.** An administrator records, per site, the permits a municipality or road authority issued: the kind from a fixed list (*container on the public road*, *scaffold on the public road*, *crane or lift on the public road*, *parking ban*, *road closure*, or *other* with a short name), who issued it in the company's own words, an optional reference of up to 40 characters, the first and last day it is valid (both required, inclusive), and optional conditions of up to 500 characters, such as hours or signage, as the office wants the crew to know them. At most 50 permits per site, ended ones included. A permit is recorded only for an open site.
- **The reference, never a copy.** Like the dossier ([ADR 0031](0031-subcontractor-dossier.md)), Flie stores the reference and dates and not a scan or photo of the document, so this slice needs no file storage. Uploading the document is left for a later slice.
- **Changes.** A permit is corrected or extended in place against its version; a later last day is audited as an extension, anything else as a change. A permit's site and kind do not change: another kind is another permit. A permit recorded by mistake is removed against its version. Every change writes an audit event that names the site, the kind and the version, never the authority, reference, dates or conditions.
- **Who sees it.** Administrators read and change every site's permits. A supervisor reads the permits of the sites they supervise today, on the site page; another site's identifier answers 404 like an unknown one. Workers see none and the server refuses them. There is no new page, route or menu entry: the permits are a section of the site page, which both roles already open.
- **The reminder, in Flie and not by e-mail.** The Overview on Today, for administrators, lists the permits whose last day is today or within the company's reminder period, with no later permit of the same kind recorded for that site, each with a link to its site. The period is a company setting under **Settings**, from 1 to 90 days, 14 until changed. Nothing is sent by e-mail or push.
- **The gap on the plan, worked out in the browser.** For the week on screen, the Plan lists each site where a shift is planned after the last day of a permit recorded for that site, with no permit of the same kind (for *other*, the same name) valid on that day. Extending the permit, or recording a new one, clears it. The [ready-to-start check](0032-ready-to-start-check.md#amendment-permits-recorded-for-a-site-3-december-2026) shows the same gap for today or tomorrow.
- **What Flie never says.** That a site needs a permit, that a permit is valid with the authority, or that a permit was requested. A site with no permit recorded, and a kind never recorded for a site, show nothing. A shift before a kind's first permit starts is not a gap either: Flie does not know one is needed.
- **Retention and privacy.** A permit holds company and site data, not data about a worker; conditions are free text and the screen asks for working conditions, not names. Permits whose last day is before the cutoff of ended-record retention are deleted with the nightly run ([ADR 0012](0012-record-retention.md#amendment-site-permits-3-december-2026)), and an archived site goes once none is left. Their audit events go with the audit period once the permit no longer exists. They are in no person's data export and need nothing on erasure.

## Consequences

Migration 0046 adds the `site_permits` table and a one-row `site_permit_settings` table. The API gains `GET` and `POST /site-permits`, `PATCH` and `DELETE /site-permits/{id}`, and `GET` and `PUT /site-permit-settings`. The site page, the Overview, the Plan, the ready-to-start check and Settings each gain a section, all in lazily loaded pages, so the first download does not grow. Screens are in English, Dutch and French. Demo data records a container permit at one site that ends this Friday while work is planned there next week, a scaffold permit valid for weeks at another, and a parking ban the other supervisor reads.

Every request stays within Cloudflare's free tier: the site page makes one more read, the Overview two for administrators, and the Plan one per visit.

Not in this slice: uploading the document, reminders by e-mail or push, a worker's view of the conditions on Today, permit requests to an authority, regional or municipal rules on when a permit is needed (BC9), and BC9's handover file.

## Amendment: who issued a permit is optional (4 December 2026)

Status: proposed on 4 December 2026 and accepted by the project owner on 5 December 2026. Built locally with synthetic data. It applies the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that legal features advise, never block, and ask only what a duty or the job needs.

**Issued by** is no longer required: the office records the permit's kind and days, and adds the municipality or road authority when it helps. Migration 0060 makes `site_permits.authority` nullable by rebuilding the small table with the same checks and index; existing permits keep their authority. A permit without one shows none.

## Proposed amendment: the crew reads the site's permits on Today (5 December 2026)

Status: proposed on 5 December 2026 from a reading of the texts in `legal-sources/` and accepted by the project owner the same day. Nothing is built yet, and the decision above applies until it is. Nothing here has been validated by a specialist; an AI second reading is recorded in [legal sources](../legal-sources.md#ai-second-reading-5-december-2026).

Brussels and Wallonia want the permit and its file kept at the place of works (COBAT art. 194/2; CoDT art. D.IV.70), and a Brussels road-works permit must be shown on site at the police's first request (ordinance of 3 May 2018, art. 61) ([legal sources](../legal-sources.md#regional-permits-and-road-works-flanders-brussels-and-wallonia)). Proposal: "a worker's view of the conditions on Today" moves from *Not in this slice* to the next slice: the crew assigned to the site that day reads each permit's kind, reference, dates and conditions. Optional dates per permit for "notice posted", "start letter sent" and "must start by", with lead-time advice per region, are proposed in [BC16](../belgian-construction-plan.md#ticket-bc16). Storing the document stays with the upload slice.
