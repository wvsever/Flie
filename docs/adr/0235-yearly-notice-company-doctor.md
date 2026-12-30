# ADR 0235 — The yearly notice about the company doctor

Status: accepted by the agent on 30 December 2026. The owner accepted [BC110](../belgian-construction/bc110.md) on 30 December 2026. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

Every employer reminds all workers once a year that they can go to the occupational physician themselves (Code on well-being at work, art. I.4-9), shows the names of the prevention advisers in an easily accessible place (art. I.2-17, § 2), and regularly tells them about the visit before returning to work (art. I.4-71/4, since 1 January 2026).

## Decision

- **One company choice, off by default** (`preventionContacts`, a row of `company_choice_values`). Administrators only.
- **The contacts are encrypted** ([ADR 0153](0153-encrypted-personal-records.md)) in a new table, `sealed_company_records` (migration 0339): the role, name, phone and e-mail address. Most are people of an external service, so they fit neither the registers about workers nor those about another company. An own worker, such as the confidential person, is linked, so the record goes with that person.
- **A sheet to print** in the twelve languages Flie already uses for crew messages, written and translated by AI; the page asks to let a speaker read it. A role nobody filled in is left out of the sheet and named on the page, except the confidential person, whom not every company has.
- **The day it was printed** is kept with a check number of the contacts, so the page says "print again" after a change. No name can be read from the number.
- **A reminder** on the Overview and in the weekly office e-mail (count `doctorNotice`) from eleven months after the last one, or when none was printed.
- **Workers without a login** are listed as people to tell in person.
- **Deleted** by an administrator, on erasure of a linked worker with the audit events, and with ended records. In a linked worker's data export. The audit never says whom.

## Consequences

- Without the installation's key nothing can be recorded, and existing contacts can still be deleted. The public demo has no key and shows no contacts.
- Whether a screen counts as an easily accessible place is not settled, so the paper stays.

Not built: sending the notice as a crew message, because those go to one site.

## Alternatives considered

- **Contacts readable, as in the first-aid card.** These are names of people; the owner asked for encryption of new personal data.
- **Noting that each worker read it.** The articles do not ask for it.

Evidence: [EV-f715b86f-eb8d-4c28-bcb9-0d037dc2a01d](../evidence/ev-f715b86f-eb8d-4c28-bcb9-0d037dc2a01d.md).
