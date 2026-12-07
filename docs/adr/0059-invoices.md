# ADR 0059 — Invoices to customers: progress claims, credit notes and gap-free numbers

Status: accepted by the agent on 7 December 2026 for the first slice of ticket [B3](../commercial-and-hosting-options.md#ticket-b3) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data; nothing is deployed, nothing is sent and no Peppol service is used. Migration `0094_invoices.sql`.

## Context

B3 asks for fixed-price, time-and-materials and progress invoices that link what Flie already holds: approved weeks ([T3](../implementation-plan.md#ticket-t3)), the materials ledger ([ADR 0026](0026-materials-ledger.md)), accepted and signed work orders ([ADR 0027](0027-customer-signatures.md)) and the contract value of a project ([ADR 0025](0025-compliance-engine.md)). Its acceptance asks for two progress claims and a correcting credit, each approved quantity billed once, and no duplicate number on a retry.

Quotations ([B1](../commercial-and-hosting-options.md#ticket-b1), ADR 0058, migration 0093) are being built on another branch and are not merged. Peppol and the choice between Peppol and a PDF for business customers belong to [B4](../commercial-and-hosting-options.md#ticket-b4) and stay the owner's ([D-3a9722da](../decisions-details.md#d-3a9722da-0993-46f9-ab21-ba75ac04c46b)). Art. 5 of royal decree no. 1 is read and recorded there; Flie does not yet state it as a rule.

None of the owner's exceptions applies: no deployment, paid service, real filing, credentials, sign-in or session change, and no legal rule turned into a block. The new records name customers, and labour lines point at a worker's approved week; both are covered by the existing export, retention and erasure rules below, without a new kind of personal-data processing.

## Decision

### Who

Only administrators (`invoices:manage`). A worker, a supervisor or a customer gets *not found* on every invoice, tax-code, settings and billable route; a signed-out request gets *unauthenticated*. Every mutation is checked on the server.

### Records

- **Seller details** (`invoice_settings`, one row): name, address, VAT number and bank account as the company types them, versioned. They are copied onto an invoice when it is issued, so a later change does not rewrite an issued invoice.
- **Tax codes** (`invoice_tax_codes`): a label, a rate in hundredths of a percent (0 to 100%), an optional note printed on the invoice, active or not. They are the company's own entries. Flie ships no VAT rates, exemptions or mandatory wording.
- **Invoices** (`invoices`): kind (`invoice`, `credit-note`), project, the invoice a credit note corrects, the customer's name, address, VAT number and reference, a note, a payment term in days, state (`draft`, `issued`), and once issued the number, issue and due dates, who issued it, the totals and the seller snapshot.
- **Lines** (`invoice_lines`): position, kind (`labour`, `material`, `fixed`, `progress`, `other`, `credit`), description, quantity in thousandths, unit, unit price in cents, net in cents, the tax code with its label, rate and note copied, and the source reference below.

Money is in whole cents and quantities in whole thousandths. A credit line and an `other` line may be negative; every other line is positive.

### One rounding rule

A line's net is quantity × unit price ÷ 1000, a progress share is contract value × share ÷ 10,000, and billed hours are minutes × 1000 ÷ 60. Each is rounded once to the nearest whole unit, halves away from zero, with exact integer (BigInt) arithmetic. Tax is rounded once per tax label and rate, on the sum of that group's nets, not per line. The invoice total is the sum of nets plus the sum of group taxes. The browser (`invoice-rules.ts`) and the server (`domain/invoices.ts`) use the same rule, and each is tested exhaustively (the server over every numerator from −2000 to 2000, the browser from −1500 to 1500, against several denominators). The server's figures, recomputed from the stored lines when the invoice is issued, are the ones kept.

Structured invoices have their own rounding rules in the Peppol standards (royal decree no. 8, art. 1). Those are not saved or read, so B4 must compare them with this rule before it sends anything.

### Billing each source once

| Source | `source_kind` | `source_key` | Limit |
|---|---|---|---|
| A worker's approved week | `approved-week` | `<workerId>/<week start>` | Minutes up to the approved total of that week, over all lines not released |
| A material booking | `material-booking` | booking id | Once, while not released (partial unique index) |
| An accepted work order | `work-order` | order id | Once, while not released (partial unique index); the signed revision is kept in `source_revision` |
| A progress claim | `progress` | project id | Cents up to the project's contract value, over all lines not released |
| A typed line | none | none | None |

A line is added in one D1 batch. The insert carries the draft's version and the cap as a `WHERE` condition, then the draft's version is raised only if the insert happened, then the audit event is written. Two offices adding the same booking at once get one line; the other gets *already billed*. Two claims that together pass a cap get one line; the other gets *over cap*. A draft at another version gets *stale version*.

A credit note copies a line of the invoice it corrects, negated, with a `credits_line_id` that is unique, so a line is credited at most once. When the credit note is issued, in the same batch, the original line gets `released_by_line_id`, and its hours, booking, order or share can be billed again. Partial credits are not in this slice: a line is credited in full or not at all. A typed `other` line on a credit note covers any other correction.

### Gap-free numbers, given once

There are two series, `invoice` (`2026-0001`) and `credit-note` (`C2026-0001`), each restarting on 1 January in the company's time zone. A number is given only when an invoice is issued, never to a draft, so a deleted draft leaves no gap. Issuing is one batch: insert the series row for the year if it is missing, increment it only if this draft is still a draft at the expected version, set the number from the new value only if that update changed a row, then write the audit event and release the credited lines under the same condition. A retry sends the same version. The server sees an issued invoice one version later and returns it with its number, so it never takes a second number. Two concurrent issues of the same draft give one number. `UNIQUE (kind, number_year, number_sequence)` and `UNIQUE (number)` are the last guard.

An issued invoice cannot be changed, discarded or have lines added or removed. It is corrected only by a credit note.

### Retries and ids

Every create is idempotent by a client-chosen id. The same id with the same body returns the stored record (*replayed*). The same id with a different body is refused as *mutation reused*. Removing a line or discarding a draft twice returns success the second time, recognised by its audit event.

### Source reference for quotations (deferred link to B1)

`source_kind`, `source_id`, `source_key`, `source_quantity` and `source_revision` are nullable and generic. `source_kind` has no `CHECK` list in SQL; the server's `SOURCE_KINDS` is the list. When B1 merges, a line can point at an accepted quotation line with `source_kind = 'quotation-line'`, `source_id` = the quotation line, `source_key` = the quotation line (or `<quotation>/<line>`), `source_revision` = the accepted version and `source_quantity` = the quantity claimed. That needs no table rebuild, only a new kind in the domain and the line planner, and a cap rule decided then: at most the accepted quantity, or once. This slice imports no B1 code and adds no foreign key to a quotation table.

### Frontend first

The pages `/invoices` and `/invoices/:id` are loaded lazily from the administrator routes and listed under **More** for administrators. The browser:

- reads typed amounts, hours and percentages
- works out line nets, tax groups and totals for a draft
- shows what is left to bill and claim
- lists *check with your accountant* notes, which never block: seller VAT number or address missing, customer address empty, no due date, a 0% line without a note
- prints the invoice from a print view
- writes the CSV for an accounting tool, with spreadsheet formulas neutralised

The server checks the role, the sources, the caps, the versions, the numbering and the totals.

Flie never says an invoice is legally valid or has been sent. After issuing, the page says that Flie has not sent the invoice to anyone. There is no PDF library: the browser's print dialog can save a PDF.

### Audit, retention, export and erasure

- Audit events name the action, the kind, the version and the number, never the customer or an amount (`invoice`, `invoice-line`, `invoice-tax-code`, `invoice-settings`). They fall under the audit retention period like other events.
- Invoices and their lines are never deleted by the nightly run. A project that an invoice names is kept even when it is archived and past the ended-records period, and so is its chain. Flie applies no retention period of its own to invoices. Which legal period applies to issued invoices and credit notes has not been read into the registers, so it is not stated here.
- A person's data export lists the labour lines that bill their approved weeks: the week, the minutes, the kind, the state, the number, the issue date and whether the line was released. The customer's name is typed text on the invoice, not a member or customer account, so it is not in anyone's export.
- Erasing a person keeps invoice lines. They refer to the worker only by the pseudonymous worker id in `source_id` and `source_key`. A default labour description names the week, not the worker. Text the office typed is not rewritten.

## Consequences

- Each approved hour, booking, accepted order and percent of the contract is billed once, enforced in SQL, and released only by an issued credit note.
- Numbers have no gaps, are given once, and survive retries and concurrent clicks.
- The first download does not grow: invoices are a lazy route.
- The owner still has to decide: Peppol or a PDF for business customers (B4); the legal retention period for issued invoices; whether credit notes keep a separate series and whether series restart each year; partial credits; and how a quotation line caps billing once B1 merges.

## Not in this slice

Peppol or any delivery (B4), payments and reminders, a PDF file, a configurable number format or series, partial credits, invoices without a project, VAT or reverse-charge rules, mandatory mentions as rules, and links to quotations (B1).
