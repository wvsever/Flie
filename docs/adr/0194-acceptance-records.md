# ADR 0194 — Acceptance records, per phase and signed on the screen

Status: accepted by the agent on 24 December 2026 for [BC65](../belgian-construction/bc65.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed. Register entry: [D-2ae8b125-a1a9-453c-b009-465dc5576fc8](../decisions-details.md#d-2ae8b125-a1a9-453c-b009-465dc5576fc8).

## Context

[ADR 0129](0129-acceptance-dates.md) keeps one set of dates per project and prints a record to sign on paper. Jobs with several buildings or phases are accepted one part at a time, and Flie already takes a customer's signature on a work order ([ADR 0027](0027-customer-signatures.md)).

## Decision

- **A list of records per project** (`acceptance_records`, migration 0261): the whole works or a named phase or building, the kind of acceptance, the day, and accepted, accepted with reservations or refused. Reservations and refusals name a text, open snags, or both.
- **From paper or on the screen.** A paper record notes what was signed. On the screen the page first shows the text as it will be kept; then the customer and the contractor each type a name and draw a signature.
- **Bound to what was shown.** The browser sends the SHA-256 of that text and the server computes its own from the project, the company and the snags as stored. A difference stores nothing, as in ADR 0027. The text and its digest are kept.
- **A record never changes.** The snags stay as they read that day. An administrator removes a wrong record and makes another.
- **The dates stay typed.** One tap copies the day of a record of the whole works into the form with the dates, which the office still saves. A phase changes no date: the page works out no ten years or guarantee per phase, because the texts read do not settle that.
- **Administrators only, and online.**

## Personal data

New: both names and both drawings. They are encrypted ([ADR 0153](0153-encrypted-personal-records.md)); without the key Flie offers no signature on the screen, and paper records still work. Removing needs no key. The records go with the archived project under ended-record retention. As with a signed work order, they are not in a customer's export and not deleted by their erasure, because the names are typed and linked to no account; an administrator finds them on the project and removes them by hand.

## Limits

- Flie does not check who signs or whether they may, and gives the record no legal effect. A drawing on a screen is no qualified electronic signature. No lawyer checked it.
- No signing without a signal, by a supervisor, or by more than two people.
- No copy by e-mail; the record prints or saves as a PDF.
- The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Dates per phase in the existing form.** Rejected: it would suggest a guarantee and ten years per phase.
- **A typed name without a drawing,** as on a work order. Rejected: here two parties sign the record that starts periods.
