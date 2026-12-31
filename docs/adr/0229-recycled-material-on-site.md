# ADR 0229 — Recycled material on site

Status: accepted by the agent on 30 December 2026, within [BC104](../belgian-construction/bc104.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review, not a lawyer's.

## Context

A temporary road of recycled rubble needs its paper, may not simply fill an excavation, and must be gone before handover. Delivery and handover are months apart, so the removal is forgotten.

What was read, in the saved texts:

- **Flanders** (VLAREMA, art. 5.3.3.5, version from 8 April 2024): a raw-material declaration or, for certified recycled granulates, a delivery note; not for raising ground or filling excavations unless the declaration says otherwise; temporary layers removed before handover unless they can be used on the site; a construction purpose, visibly separate from the soil, and only the uses of VLAREBO, art. 171, unless the paper says otherwise. With a declaration each user signs a written agreement (art. 2.4.2.6).
- **The Flemish unit regulation** (annex, version of 2018, arts. 1 to 6, 7.6.5 and 8.1): what the delivery note holds, among which "met certificaat volgens het eenheidsreglement", or "In toelatingsperiode certificatie" during admission; and that a mobile crusher works only with rubble of its own site.
- **Brussels** (Brudalex, art. 4.8.1, § 5): the use described in the application for the permit, limited to the duration of the site and at most three years, then removed completely; using it again on the site is no exception.
- **Wallonia:** not read. The decree of 14 June 2001 on the use of certain waste exists; Wallex refused the connection.

An AI review of 30 December 2026 checked these rules against the official texts and corrected them ([report](../legal-review-2026-12-24/24-purchases-invoices.md)); no lawyer did.

## Decision

- **The office marks a delivery** (table `recycled_loads`, migration 0333): the paper and its number, the use, temporary or not, where it lies, the day it was laid, the planned acceptance, and later removed or used again on this site, with the day. Flie never guesses it from a product's name: sand and gravel from a quarry are outside these rules.
- **The planned acceptance is typed here,** because Flie holds only acceptances that took place ([ADR 0129](0129-acceptance-dates.md)).
- **The page lists per site** the loads without a paper and the temporary layers still there. In Flanders the last day is the planned acceptance; in Brussels that day or three years after it was laid, whichever is first; there a layer used again stays open; in Wallonia it says that the rules were not read; without a region it asks for the region.
- **Advice only.** "Fill the excavation" shows "check whether the declaration allows this" and is saved.
- **The Overview and the weekly e-mail count** temporary layers from 30 days before that day, in Flanders and Brussels.
- **Administrators only, no company choice, no personal data.** The audit names the delivery and what happened.

## Consequences

- A mark goes with its delivery, so also under the receipt retention period.
- A Worker rolled back to the previous version ignores the table.
- A Brussels load without a paper gets no claim that one is required: the Brussels papers start on 13 August 2027.
- Brudalex is marked in the archive as changing on 13 August 2027; what condition 1 asks before that day is unknown and the page does not say it.

Not built: reading the paper. The declaration itself can be kept as a file since 31 December 2026, see the last amendment. One planned acceptance for all loads of a site was added on 31 December 2026, see the amendment below.

## Alternatives considered

- **A fixed list of recycled products.** Rejected: the same name is used for quarry and recycled material.
- **Part of the waste register** ([ADR 0115](0115-waste-removals.md)). That records what leaves a site; this is material that arrives as a product.

Evidence: [EV-357dd01e-fab4-4ba8-ab49-020bb1f04b6c](../evidence/ev-357dd01e-fab4-4ba8-ab49-020bb1f04b6c.md). The Dutch and French texts need a native speaker's review.

## Amendment, 31 December 2026: one planned acceptance per site

Accepted by the agent. An acceptance is planned for the site, and it moves for all its layers at once.

- **A site with two or more temporary layers still there** has one field for their planned acceptance. Saving changes each layer that has another day, one after the other, with its own version and its own audit event; after an error, trying again changes only what is left. Removed layers keep their day.
- **A newly marked load starts with the day** the site's other layers share. When they differ, the field stays empty.
- The day still belongs to each load, so one of them can have a day of its own. No table for the site, no migration.
- `GET /recycled-loads` now names the site by its id, because two sites can have the same name; the page grouped them by name before.

Evidence: [EV-58e2cea5-a963-4bb7-baff-f4248c3353ad](../evidence/ev-58e2cea5-a963-4bb7-baff-f4248c3353ad.md).

## Amendment, 31 December 2026: the paper itself

Accepted by the agent, under the owner's wish of 24 December 2026 that Flie covers as much of the office's paperwork as possible. Migration `0356_recycled_load_files.sql`.

A delivery note's photo was linked, but a raw-material declaration and the agreement that each user signs (VLAREMA, art. 2.4.2.6) are papers of their own. An administrator can now add them to a marked delivery as a PDF or a photo, at most five and 5 MB each.

- **The same files as a company paper's** ([ADR 0137](0137-office-registers.md)): sealed with the installation's key ([ADR 0153](0153-encrypted-personal-records.md)), served as a download, counted in the storage budget. Without the key nothing can be added or opened; removing still works.
- **Personal data:** a declaration can name or be signed by somebody. That is new next to a mark, which holds none, so only administrators see these files, and one can be removed at any time.
- **They go with the mark or the delivery.** The next nightly run deletes row and object.
- **A file changes nothing on the page.** "Load without a paper" still follows the kind of paper the office picks: Flie does not read the file, so it cannot tell whether it is the right one.

Evidence: [EV-0e7a9b22-494e-46db-b31e-63200ccaea9f](../evidence/ev-0e7a9b22-494e-46db-b31e-63200ccaea9f.md).
