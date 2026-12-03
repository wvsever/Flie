# ADR 0038 — Temporary agency workers and agency invoices

Status: proposed, awaiting the project owner's acceptance, and implemented locally as the first slice of ticket [BC15](../belgian-construction-plan.md#ticket-bc15), with synthetic data only. Register entry: [D-3540182e-6265-4dde-b043-b42c17a073f1](../decisions-details.md#d-3540182e-6265-4dde-b043-b42c17a073f1).

## Context

A Belgian builder that is short of hands takes workers from a temporary work agency. The agency is their employer; the builder is the user company that directs the work and records their hours. Every week the agency invoices the hours it believes were worked, and someone in the office compares that invoice with the site's own record, usually by hand and from memory. Flie already holds what the comparison needs: employers with dated engagements (I2), and approved weeks whose totals feed the payroll file (T3, [ADR 0023](0023-payroll-mappings.md)). BC15 applies no new rule of law; the one legal point it touches, which company number an agency worker's official registration carries, is already part of BE2 and is treated below.

## Decision

- **An agency is an employer with a flag.** An employer record gains `temporaryAgency`, set by an administrator on the agencies card of the agency invoices page or through the employer API. The company's own employer cannot be an agency. An agency worker is an ordinary worker whose engagement is with that employer, with the usual start and end dates. This is the smaller of the two sound models: the agency is the legal employer, the dated engagement already links the worker to it, and BE2's official contexts already take the number of the employer of the engagement in force on the day. Marking the engagement instead (a second "user company" column) would have duplicated what the employer already says and opened a second source for the official employer.
- **Invoice lines, typed by an administrator.** For one agency and one ISO week, the administrator types the invoice number or reference (1 to 40 characters) and, per worker who had an engagement with that agency during the week, the invoiced hours (stored as whole minutes, 0 to 10 080). The server refuses a line for an employer that is not an agency (`not-an-agency`), for a worker without an engagement with that agency overlapping the week (`no-agency-engagement`), and a second current line for the same agency, week and worker (`line-exists`). Flie keeps the reference only: no copy of the invoice, no amounts, no prices. Receiving invoices electronically over Peppol comes later, with its own decision.
- **The comparison runs in the browser.** The page reads the week's approved totals from the existing payroll week (`GET /payroll/week`) and computes approved minutes with the payroll file's rounding, the difference (invoiced minus approved) and the open differences. Nothing about the comparison is stored except the decision.
- **Accept or dispute, versioned.** Each line is accepted or disputed, with a note of up to 300 characters that a dispute requires (at least 3 characters). The request carries the line's version and the approved minutes the person saw. The server re-reads the approved week and refuses with `stale-approval` when the approval changed in between, so a decision always names the figure it was made against, which is stored with it. Correcting a line's reference or hours reopens its decision; a line can be withdrawn and typed again. Every request carries an id chosen by the browser or the line's version, so a replay returns the stored line, a different body under the same id is `mutation-reused`, and an outdated version is `stale-version`.
- **Administrators only.** Every route answers 404 to supervisors and workers, and 401 without a session. The page is linked from the payroll page; no navigation entry is added.
- **Ending the engagement keeps history.** Lines refer to the worker and the agency, not to the engagement, so ending or archiving the engagement changes nothing in past weeks. A week in which the engagement had already ended is still shown, with *engagement ended on* the date.
- **Audit.** Adding, changing, withdrawing and deciding a line each write an audit event with the decision and the version only: no reference, hours, note or week.

## Official registrations

BE2 already records an official attendance registration under the employer of the engagement in force on the day ([ADR 0019](0019-official-identifiers.md)), so an agency worker's registrations name the agency's company number, as [Belgium research](../belgium.md) reads art. 31ter § 2 and 31octies and CIaO questions 25 and 26. BC15 adds nothing to that path. What cannot be validated locally is that the CIaO and Checkinatwork services accept an agency's number for a worker at the user company's site with no further field; that needs their simulation environment and is open in [Q-98da0e39-f7df-4816-8979-129e392d5f4f](../open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f). The administrator must still record the agency's company number under official identifiers.

## Retention, erasure and export

- **Retention.** Lines follow the retention of time records ([ADR 0012](0012-record-retention.md)) by their week, and their audit events go with them. A former worker with lines is not deleted until the lines are.
- **Erasure.** Erasing a worker ([ADR 0013](0013-erasure.md)) keeps their lines, which then name the neutral label, like their time records. Free-text decision notes are not rewritten, as with correction reasons.
- **Export.** A person's data export lists the agency invoice lines about them.

## Payroll

Agency workers' approved weeks remain in the payroll week and the payroll file, as before. Whether the file should leave out workers whose employer is not the own company is a separate decision, open in [Q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d](../open-questions-details.md#q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d). A disputed line changes no time record, approval or payroll figure.

## Consequences

Migration 0048 adds `employers.temporary_agency` and the `agency_invoice_lines` table with one current line per agency, week and worker. There are four routes, an **Agency invoices** page in English, Dutch and French, and demo data: an agency worker with an ended engagement, a week invoiced as approved and accepted, and last week invoiced two hours over and left to decide. The tests cover the 38-against-40 acceptance, roles, unknown ids, replays, stale versions and approvals, retention and export.

The page is lazy-loaded with the payroll page, whose route now loads its own routes file. The first download (main script and styles) went from 300 000 to 299 980 bytes, against a budget of 300 000.

Not in this slice: receiving invoices over Peppol or reading a PDF, amounts and rates, several invoices per agency per week, supervisors confirming lines, reminders, and leaving agency workers out of the payroll file.
