# ADR 0139 — A file per damage or theft, for the insurer

Status: accepted by the agent on 24 December 2026, for [BC73](../belgian-construction/bc73.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

After a theft or storm the insurer asks the same facts each time, within a term the policy names. Photos of work are deleted after a short period, often before a claim is settled.

## Decision

- **One file per event** (`damage_files`, migration 0192, a register of [ADR 0137](0137-office-registers.md)): what happened, when, where and how; the site, vehicle or tool; the policy from the company papers; the numbers of the police report and the claim; the estimate, the company's own share and what was paid. A file may have no policy.
- **Suspects and health have no field**, and the page asks not to type them. An accident at work belongs in the accident log ([ADR 0112](0112-accident-log.md)).
- **The days to tell and to answer the insurer** are typed. The page can count a number of days from a start day, the first day not counted, and marks a weekend day or public holiday. The policy decides how days count, and Flie does not move the day.
- **Photos** (`damage_photos`, at most 20 a file) are private in the bucket and count towards the photo budget. **They stay as long as their file**: the period for photos of work ([ADR 0010](0010-work-order-photos.md)) does not touch them. The row is written before the photo and removed after it, so a photo never exists without its row.
- **A summary** prints the facts, amounts and photos, without the office's own days. Flie sends nothing.
- **Administrators only.** Audited without what was typed. The public demo stores no photos.

## Retention

A file closed longer ago than the period of ended records goes with its photos. An open file stays. Without a period nothing goes.

## Alternatives considered

Reusing a work order's photos, which would keep them past their period or lose them; a legal default term, since the term is the policy's.

## Consequences

A photo of a place can still show a person; the page asks for none. Not built: a supervisor's report from the site, letters to the insurer and terms counted in hours (both built later, see the amendments). For a specialist: how long a settled claim should stay.

## Amendment: a letter to the insurer (25 December 2026)

Accepted by the agent for [BC73](../belgian-construction/bc73.md) under the decision above. No migration.

- An open file offers one draft letter, to print or copy. Until the day the insurer was told is recorded, it is the report; after that it asks how far the claim is, for the claim number when there is none, or how a paid amount was worked out.
- It holds only what the office typed. A missing insurer or policy number stays a dotted line. The company's own share and own days are left out.
- Flie sends nothing, stores no letter and does not say whether the policy covers the damage or which form it asks for. The office checks that with its policy.

## Amendment: a term in hours (25 December 2026)

Accepted by the agent for [BC73](../belgian-construction/bc73.md) under the decision above. No migration.

- The count also takes hours, from a day and a time. It counts the hours that really pass in the company's time zone, so a clock change moves the time on the clock by an hour. Nights, weekends and public holidays count; a day off is named and never moves the end.
- The file still keeps only the last day to tell the insurer. The time is shown and not stored, and the page says so.

## Amendment, 26 December 2026: entered from the site

A company can let a supervisor open a file for damage or theft at their own site and add photos for a day. Reading and completing stay with administrators ([ADR 0200](0200-entered-from-the-site.md)).

## Amendment: the papers of a file (29 December 2026)

Status: accepted by the agent on 29 December 2026 within [BC73](../belgian-construction/bc73.md), under the owner's wish of 24 December 2026 that Flie covers as much of the office's paperwork as possible. Migration `0315_damage_papers.sql`.

A claim collects letters from the insurer, the expert's report and repair quotes. A file could hold photos only. An administrator can now add these papers to it as a PDF or a photo, at most five per file and 5 MB each.

- **The same files as a company paper's** ([ADR 0137](0137-office-registers.md)): sealed with the installation's key, served as a download, counted in the storage budget. Without the key nothing can be added or opened; removing still works. A table of its own.
- **Suspects and health stay out.** The page asks not to add a paper that names a suspect or tells about an injury, and to keep the police report outside Flie: its number has a field. Flie does not read a paper, so it cannot check this.
- **Administrators only,** also when a supervisor entered the damage from the site ([ADR 0200](0200-entered-from-the-site.md)).
- **They go with their file,** by hand or after the period of ended records. The next nightly run deletes row and object.
- **Not in the printed summary or the letter.** The office encloses what it chooses.

Evidence: [EV-1d2545ba-9500-4ffc-8bce-345036c1fa27](../evidence/ev-1d2545ba-9500-4ffc-8bce-345036c1fa27.md).
