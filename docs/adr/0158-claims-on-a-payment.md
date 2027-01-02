# ADR 0158 — Letters that claim what the company owes to another company

Status: accepted by the agent on 24 December 2026, for [BC82](../belgian-construction/bc82.md), which the project owner accepted that day, on the condition that personal data is encrypted and can be deleted ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

A bailiff or the tax collector can tell the company not to pay a subcontractor and to declare within fifteen days what it owes. Paying anyway or declaring late can make the company liable. Against a sole trader the letter is personal data about a debt.

## Decision

- **A company choice, `paymentHolds`, off by default**, with its own number of years (`paymentHoldYears`, 1 to 10, 5 by default).
- **Companies only, in this first slice.** There is no record about a worker's wage and no link to a worker or customer.
- **One encrypted text per letter** (`payment_holds`, migration 0211, [ADR 0153](0153-encrypted-personal-records.md)): the company and its number, who claims, reference, day received, hold or pay over, amount, and the day declared. Readable in the database are only the id, the day it was closed, the version and when it was written.
- **The last day for the declaration is an estimate** worked out in the browser: fifteen days after the day received, moved past a weekend or public holiday (Judicial Code, arts. 53 and 1452). A claim of another kind, such as collective debt settlement or maintenance, gets no day.
- **The sheet for the declaration** lists the open supplier invoices, the payments since the letter and the earlier open claims on the same company. It can be printed and is not stored. When nothing is owed it says so and that the declaration is still due.
- **A warning, never a block.** **Before a payment** and the supplier invoices say that a claim is open; the payment can still be recorded.
- **Administrators only.** Reading the list is audited. The warning reads only company numbers and counts, and is not audited.
- **Deleting:** an administrator removes a letter, and the nightly run deletes a closed one after the chosen years. Both work without the key and while the choice is off. An open letter stays until somebody closes or removes it. The audit events carry no name or amount.

## Alternatives considered

A mark on the supplier or the invoice, which would leave a readable trace of somebody's debt; blocking the payment, which the owner never asked for and could itself be wrong.

## Consequences

- Without the installation's secret nothing is stored or read. After losing it the letters cannot be read again; the page then has no list to remove from, but the delete request itself still works.
- Because no worker or customer is linked, erasing a person does not reach these letters. An administrator removes a sole trader's letter here. The invoice follows its own period.
- Not built: sending the declaration. A worker's wage: see [ADR 0250](0250-claims-on-a-wage.md).
- For a specialist: which day starts the fifteen days for a registered letter (Flie uses the day received and says so), the order between claimants, the split with the withholding for the RSZ and the tax office, and how many years to keep a letter. The Dutch and French texts need a native speaker's review.

## Amendment, 25 December 2026: a line on the Overview

While `paymentHolds` is on, the Overview names the first last day for a declaration, passed or not, for letters that are open, not declared and not of the kind "other". The server opens the encrypted letters and returns only the days they came, never whose debt, whose claim or how much; the browser works out the last day as the page itself does. Without the right key the line is left out. The reading is not logged, like the inspection line (ADR 0159), because nothing of a letter but its day leaves the server. The weekly e-mail didn't count them then; it does since the next amendment.

## Amendment, 27 December 2026: in the weekly office e-mail

Accepted by the agent. The Overview helps only somebody who opens Flie, and a late declaration can make the company liable for another's debt. The weekly office e-mail ([ADR 0137](0137-office-registers.md)), where the company turned it on, now also counts the letters whose declaration is still open, by the rule of the Overview: open, not declared, not of the kind "other", and only while `paymentHolds` is on. This replaces the reason given above: an e-mail once a week still falls within the fifteen days.

- **A number only.** Never whose debt, who claims, how much or by which day. The nightly run opens the letters with the installation's key to count them, as it does for inspection visits (ADR 0159), and logs nothing about them. Without the right key they are left out.
- **All of them, not only the near ones,** because every last day is some weeks away at most, or passed.
- **No replacement for the Overview.** The e-mail goes out once a week, on the first night something asks for a look; a letter that comes after it waits for the next one.
- No migration, no new choice and no extra database call at night.
