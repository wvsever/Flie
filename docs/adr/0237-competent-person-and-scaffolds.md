# ADR 0237 — Risky work, competent people and scaffold inspections

Status: accepted by the agent on 30 December 2026. The owner accepted [BC102](../belgian-construction/bc102.md) on 30 December 2026. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

Dangerous demolition, formwork, props, and heavy structures may only be done under a competent person's supervision, and a scaffold is inspected before use, periodically and after a change, a pause or bad weather (royal decree of 25 January 2001, annex III, B, II, points 6, 11 and 12). The decree does not say who is competent. A small firm has one or two such people, who get planned elsewhere unnoticed.

## Decision

- **One company choice, off by default** (`competentPersons`, a row of `company_choice_values`).
- **The office ticks the work on an order** (`work_order_risks`, migration 0341): demolition, formwork, structure or scaffold, with an optional last day, "the subcontractor's own person sees to it", and for a scaffold an interval of its own. Flie never guesses from the text.
- **Whom the company considers competent**, for what and why, is one encrypted record per engagement ([ADR 0153](0153-encrypted-personal-records.md)): register `competent-person` of `sealed_worker_records`, room for which was made in migration 0320. Administrators only.
- **The ready-to-start check asks "Who supervises?"** when none of them is planned on the site that day, and for an inspection when none is recorded, a weather stop came later, the interval has passed, or the last one said "do not use". It names nobody and blocks nothing.
- **A supervisor records an inspection** on their own sites, also without a signal: in order, a remark, or do not use. The result and remark are encrypted in `scaffold_inspections`. The phone chooses the id, so an inspection sent twice is stored once. Another site answers "not found". The phone keeps no list of earlier inspections.
- **Deleted**: a person by an administrator, on erasure, and with ended records; an inspection by an administrator or whoever recorded it, on erasure of that person, with ended records and with the site. Both are in the data export; the audit never says what they hold.

## Consequences

- Without the installation's key nothing is asked or recorded, and existing records can still be deleted.
- Flie never says that somebody is competent or that a scaffold is safe. "In order" is the words of whoever looked.

- One inspection answers for all scaffolds of a site; the page asks to check each when there are several.
- For scaffolds the named person must have learned it through training (Code, art. IV.5-7), and a company whose crew uses one names its own person even when somebody else built it (art. IV.5-13). The page says both; Flie checks neither.

**Unknown:** who is competent, whether supervision means the whole day, when demolition is dangerous, and how often "periodically" is. The saved decree is a print of 18 April 2023; later changes were not checked.

Not built: a question after a change or a pause of the scaffold, because Flie knows only the weather stops.

## Alternatives considered

- **A safety qualification "competent".** Being named by the company is not a certificate, and the reason is about a person.
- **Asking everywhere scaffolds are mentioned.** Text says too little and would ask too often.

Evidence: [EV-42dd9983-37b5-438a-894b-c471bd6a5f5e](../evidence/ev-42dd9983-37b5-438a-894b-c471bd6a5f5e.md).
