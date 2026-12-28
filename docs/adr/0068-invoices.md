# ADR 0068 — Invoices to customers: progress claims, credit notes and gap-free numbers

Status: accepted by the agent on 7 December 2026 for the first slice of ticket [B3](../commercial-and-hosting-options.md#ticket-b3) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data; nothing is deployed, nothing is sent and no Peppol service is used. Migration `0095_invoices.sql`. [Amended by the agent on 15 December 2026](#amendment-what-the-saved-texts-say-15-december-2026) (accepted by the agent on 15 December 2026) after reading the saved legal texts: tax is grouped per rate, a progress claim refers to the earlier ones, and an issued invoice gets the invoice archive's end date (migration `0096_invoice_archive_until.sql`). [Amended by the agent on 23 December 2026](#amendment-billing-an-accepted-quotation-line-23-december-2026): a line can bill an accepted quotation line, and quotations and invoices share one list of tax codes (migration `0101_one_tax_code_list.sql`).

## Context

B3 asks for fixed-price, time-and-materials and progress invoices that link what Flie already holds: approved weeks ([T3](../implementation-plan.md#ticket-t3)), the materials ledger ([ADR 0026](0026-materials-ledger.md)), accepted and signed work orders ([ADR 0027](0027-customer-signatures.md)) and the contract value of a project ([ADR 0025](0025-compliance-engine.md)). Its acceptance asks for two progress claims and a correcting credit, each approved quantity billed once, and no duplicate number on a retry.

Quotations ([B1](../commercial-and-hosting-options.md#ticket-b1), ADR 0067, migration 0094) are being built on another branch and are not merged. Peppol and the choice between Peppol and a PDF for business customers belong to [B4](../commercial-and-hosting-options.md#ticket-b4) and stay the owner's ([D-3a9722da](../decisions-details.md#d-3a9722da-0993-46f9-ab21-ba75ac04c46b)). Art. 5 of royal decree no. 1 is read and recorded there; Flie does not yet state it as a rule.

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

A line's net is quantity × unit price ÷ 1000, a progress share is contract value × share ÷ 10,000, and billed hours are minutes × 1000 ÷ 60. Each is rounded once to the nearest whole unit, halves away from zero, with exact integer (BigInt) arithmetic. Tax is rounded once per rate, on the sum of the nets at that rate, not per line (per tax label and rate until the [amendment of 15 December 2026](#amendment-what-the-saved-texts-say-15-december-2026)). The invoice total is the sum of nets plus the sum of group taxes. The browser (`invoice-rules.ts`) and the server (`domain/invoices.ts`) use the same rule, and each is tested exhaustively (the server over every numerator from −2000 to 2000, the browser from −1500 to 1500, against several denominators). The server's figures, recomputed from the stored lines when the invoice is issued, are the ones kept.

Structured invoices have their own rounding rules in the Peppol standards (royal decree no. 8, art. 1). Peppol BIS Billing 3.0 is now saved and read; EN 16931 is not (see the amendment), so B4 must still compare its rules with this rule before it sends anything.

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
- Invoices and their lines are never deleted by the nightly run. A project that an invoice names is kept even when it is archived and past the ended-records period, and so is its chain. Flie applies no retention period of its own to invoices. VAT Code art. 60 keeps invoices and their copies seven years from 1 January of the year after their date (`legal-sources/vat-code-art-60.html`), and art. 53, § 2 makes a correcting document count as an invoice; whether Flie is the company's invoice archive for that period is the company's [choice 6](0045-company-choices.md) (off by default). Since the [amendment of 15 December 2026](#amendment-what-the-saved-texts-say-15-december-2026) an issued invoice or credit note carries the archive's end date while that choice is on. (This line first said the legal period had not been read into the registers; it had been, under ADR 0045.)
- A person's data export lists the labour lines that bill their approved weeks: the week, the minutes, the kind, the state, the number, the issue date and whether the line was released. The customer's name is typed text on the invoice, not a member or customer account, so it is not in anyone's export.
- Erasing a person keeps invoice lines. They refer to the worker only by the pseudonymous worker id in `source_id` and `source_key`. A default labour description names the week, not the worker. Text the office typed is not rewritten.

## Consequences

- Each approved hour, booking, accepted order and percent of the contract is billed once, enforced in SQL, and released only by an issued credit note.
- Numbers have no gaps, are given once, and survive retries and concurrent clicks.
- The first download does not grow: invoices are a lazy route.
- The owner still has to decide: Peppol or a PDF for business customers (B4) and how a quotation line caps billing once B1 merges. The retention period, the separate credit-note series, the yearly restart and partial credits were also listed here; the [amendment of 15 December 2026](#amendment-what-the-saved-texts-say-15-december-2026) records what the saved texts say about each.

## Not in this slice

Peppol or any delivery (B4), payments and reminders, a PDF file, a configurable number format or series, partial credits, invoices without a project, VAT or reverse-charge rules, mandatory mentions as rules, and links to quotations (B1).

## Amendment: what the saved texts say (15 December 2026)

Accepted by the agent on 15 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data. It reads the texts saved under `legal-sources/` and listed in [legal sources](../legal-sources.md); it is an AI reading, not legal validation. None of the owner's exceptions applies: the archive date only says how long the company relies on Flie's copy, no invoice is deleted or refused because of it, and the company switches the archive on itself (ADR 0045).

### Retention: the invoice archive's end date

- **Text.** VAT Code art. 60 (`legal-sources/vat-code-art-60.html`, `vat-code-art-60` in [legal sources](../legal-sources.md)): invoices and their copies are kept "gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op" their date ("op hun datum wat facturen of andere stukken betreft"). VAT Code art. 53, § 2 (`legal-sources/vat-code-art-53.html`): "Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur", so a credit note counts as an invoice.
- **Frame.** [ADR 0045](0045-company-choices.md), company choice 6 (`invoice_archive`; [D-b0225e02-f75a-4b79-926b-7bbb27b191fe](../decisions-details.md#d-b0225e02-f75a-4b79-926b-7bbb27b191fe), owner item 60): by default Flie is not the invoice archive; switched on, invoices Flie holds are kept seven years from 1 January after their date. Expense receipts already follow it with `archive_until` ([ADR 0037](0037-expense-receipts.md), migrations 0071 and 0089).
- **Built.** Migration `0096_invoice_archive_until.sql` adds `invoices.archive_until`, 31 December of the seventh year after the year of issue, only on an issued invoice or credit note. It is set in the issuing batch when the choice is on, and for every issued invoice without one when the company switches the choice on (and by the migration, for invoices issued while it was already on). Switching it off changes no date already set. Flie records the date of issue as the company's local day, so, unlike a receipt, no time-zone margin is needed. Pure function `issuedInvoiceArchiveUntil` and its SQL twin in `backend/src/domain/company-choices.ts`.
- **Still never deleted.** Flie deletes no issued invoice before or after that day: the date tells the company how long it relies on Flie's copy, and the retention run does not read it. The invoice page shows "Kept in Flie as your invoice archive until …", or, when the archive is off, that Flie is not the invoice archive and the company keeps its own copy. The Company choices card says that issued invoices get the date.

### Mentions: references between invoices

- **Earlier documents.** Royal decree no. 1, art. 5, § 1, 11° (`legal-sources/vat-royal-decree-1-art-5.html`): an invoice carries "een verwijzing naar het vroeger uitgereikte stuk of stukken indien voor dezelfde handeling meerdere facturen of stukken worden uitgereikt". A progress claim on a project is one such series. The invoice detail now has `earlierDocuments`: the project's other issued invoices with a progress line and the issued credit notes that correct such a line, issued before this one (all issued ones while it is a draft), in the order issued. It is read only for an invoice that has a progress line, and derived from issued documents, which never change, so it reads the same each time and needs no column. The print view says "Earlier invoices for this contract: 2026-0001, C2026-0001." Other kinds of line (hours, bookings, orders) are not treated as the same transaction here; whether they are is unknown.
- **Credit notes.** Royal decree no. 1, art. 12, § 3 (`legal-sources/vat-royal-decree-1-1992.html`): "Het … verbeterend stuk bevat een verwijzing naar de te verbeteren factuur". Verified: a credit note always names the invoice it corrects (`credits_invoice_id`, required by a `CHECK`), and its print view says "Corrects invoice {number}." No change.
- **Series.** Art. 5, § 1, 1° asks for "een opeenvolgend nummer, volgens één of meer reeksen", so the separate credit-note series (`C2026-0001`) is permitted. No saved text requires or forbids restarting a series each year; Flie keeps the yearly restart and records the question as **unknown**.

### Tax per rate

- **Texts.** Royal decree no. 8, art. 1 (`legal-sources/vat-royal-decree-8-art-1.html`) rounds per document and allows "Om redenen van boekhoudorganisatie … afgerond per goed of dienst, per tarief of anderzins". Peppol BIS Billing 3.0 (`legal-sources/peppol-bis-billing-3.html`, record `lk-a37d60a0-8718-4e3d-9c9f-9c4a2c3b642f`; not law, binding for structured invoices through royal decree no. 1, art. 13ter) asks for "One VAT Breakdown … for each distinct combination of VAT category code and VAT rate", with the category tax amount rounded to two decimals (BR-CO-17).
- **Built.** Tax subtotals are grouped by rate instead of by label and rate, in the browser (`frontend/src/app/pages/invoice-rules.ts`) and on the server (`backend/src/domain/invoices.ts`) alike, still rounded once per group. Two tax codes at the same rate share one group, labelled with their labels joined by " / ". Flie has no VAT category code yet, so 0% codes such as an exemption and a reverse charge also share one group; their tax is 0 either way, and separating them by category is a B4 mapping concern. The tests now cover two labels at one rate (per label 0.42 + 0.42 cents round to 0, per rate 0.84 to 1 cent) and a negative sum.
- **Unknown.** The direction of halves for negative amounts (Flie rounds halves away from zero) and EN 16931's own calculation rules: EN 16931 is not saved (owner item 162).
- **Credit notes in Peppol.** Peppol credit notes (type 381) carry positive amounts, while Flie stores a credit note's lines negated. B4 must map the sign; nothing changes now.
- **Partial credits.** No saved text forbids crediting part of a line. Recorded as a product option, not built: a line is still credited in full or not at all.
- **Quotations.** B1 grouped tax per tax code; [ADR 0067](0067-itemised-quotations.md) is amended the same day to group per rate too.

## Amendment: billing an accepted quotation line (23 December 2026)

Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data; nothing is deployed or sent. It builds the link that "Source reference for quotations" above left open, and replaces what that section and "Records" say about the source key, the cap rule and invoice tax codes. None of the owner's exceptions applies: no legal rule becomes a block, and the owner's open question on a cap stays open.

### The line

- **Request.** A `fixed` line may name `quotationLineId`, `quotationRevision` and `quantityThousandths`. The unit and the unit price come from the accepted line; a unit or price sent by the browser is ignored. The description is the quotation line's unless the office types another. The tax code is the office's choice, with the quotation line's own preselected.
- **Source.** `source_kind = 'quotation-line'`, `source_id` = the accepted line, `source_revision` = the accepted version's number, `source_quantity` = the thousandths billed, and `source_key` = the first line of the chain of `source_line_id` copies. The key is therefore the same in every version of the quotation, so what was billed under version 1 still counts when version 2 is accepted.
- **Checks.** The line must belong to the invoice's project (404 otherwise, as for an unknown line), its version must be accepted (409 `quotation-not-accepted`), and it must be the version stated and the quotation's newest accepted one (409 `stale-quotation`). The insert repeats the last check, so an acceptance between the read and the write is caught.
- **No upper limit.** Billing more than was quoted is recorded. The page shows quoted, billed and left, and says how much a typed quantity goes above the quote. How an accepted quotation line caps billing is the owner's to decide ([owner decisions](../owner-decisions.md)).
- **What counts as billed.** Lines that are not released by a credit note, drafts included, in the unit of the current accepted line. If an earlier version was billed in another unit, the page says so and does not add it up. A line dropped from the newest accepted version is not offered.
- **Costs.** The company's cost and margin are not in the invoice or billable answers.

### One list of tax codes

- `/api/v1/tax-codes` is the one list, for administrators (403 for supervisors and workers, 401 signed out). `/api/v1/invoice-tax-codes` is removed; the Quotations and Invoices pages show the same card. The rules are B1's with B3's statement: the label and rate never change (another rate is another code), the printed statement can change and the code can be archived. Flie still ships no code, rate or statement. Audit events are `tax-code.added` and `tax-code.changed`; earlier `invoice-tax-code` events stay as they are.
- **Migration 0101** is the expand and migrate step of [migrations and rollback](../deployment.md#migrations-and-rollback): the previous Worker runs on the new schema. `invoice_tax_codes` holds the list. `quotation_tax_codes` holds the same codes, because `quotation_lines` has a foreign key to it, and the server keeps it in step. A quotation code equal to an invoice code in label, rate and state is folded into it, and the lines that named it name the code that stays; no line's label, rate or amount changes. **Still to do in a later release:** rebuild `quotation_lines` against the one table and drop `quotation_tax_codes`.

### Known limits and unknowns

- A draft line keeps the version it was added from. If a newer version is accepted before the invoice is issued, the invoice can still be issued.
- A progress claim and a quotation line can bill the same work. Flie does not compare them; since 25 December 2026 it gives a note (see the last amendment).
- Whether several invoices for parts of one quotation line are "dezelfde handeling" of royal decree no. 1, art. 5, § 1, 11° is unknown. `earlierDocuments` is unchanged and lists progress claims only.

## Amendment: what the invoice must state (23 December 2026)

Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), as the first slice of [BC38](../belgian-construction-plan.md#ticket-bc38). Built locally with synthetic data; no migration, nothing sent. An AI reading of royal decree no. 1, art. 5, § 1 (`legal-sources/vat-royal-decree-1-art-5.html`, text from 1 January 2025), not validated by a specialist. It becomes advice, never a block.

- **The card.** On an invoice or credit note, **What the invoice must state** replaces the notes *check with your accountant* and compares the decree's list with the invoice in the browser. What is missing is shown at once, each with its number in art. 5; the rest is one click away.
- **Missing** is only what the invoice can hold and does not: the seller's name, address or VAT number (2°), the customer's name or address (3°), a line with its description, quantity and amounts (6°, 8°, 9°), and the printed statement on a 0% line (9°bis, 10°, 10°quater).
- **To check** is what Flie cannot know: whether a customer without a VAT number has one, another date of supply or advance payment (5°), the words of a 0% statement, earlier invoices for the same work other than progress claims (11°), and statements other rules ask for (12°).
- **Left out:** the particulars for a seller or customer outside Belgium, vehicles, travel agencies, second-hand goods and invoices the customer issues (2°bis, 3°bis, 4°, 7°, 9°ter, 10°bis, 10°ter). The card says that special cases are left out.
- **No verdict.** The card never says that an invoice is valid. Issuing is not refused, and the server knows nothing of the list. The French page gives the French words of art. 5, § 1, 9°bis and 10°quater (`vat-royal-decrees-fisconet-collection-2026-02`).
- **Reverse charge on paper.** When a 0% tax code's label or statement says that the customer owes the VAT, or names the small-business scheme, the printed document shows the decree's words in the place of the rate and the VAT (art. 5, § 1, 9°bis and 10°quater; art. 20, § 3). Another 0% line prints as before. The structured file keeps its 0 rate, which its format asks for.
- **The long statements** of art. 20, § 3 (reverse charge on construction work) and of royal decree no. 20, table A, heading XXXI, § 1, 5° (renovation at 6%) are shown in their exact words to copy to the invoice's note. A tax code's own statement holds 300 characters, which is too short for either (2,000 since 24 December 2026, [ADR 0165](0165-vat-treatment-per-invoice-line.md)).

Not built here: adding those statements to an invoice by itself and the reverse-charge proposal (BC10), the check against Peppol BIS, sending and receiving.

## Amendment: a price revision calculator (24 December 2026)

Accepted by the agent on 24 December 2026, from the calculator proposed in the [fifth reading](../legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved) for [BC10](../belgian-construction-plan.md#ticket-bc10). Browser only: no migration, no request, nothing saved.

- **The formula** is `p = P × (x1 × s/S + x2 × i/I + (1 − x1 − x2))`, the type described in the FPS Economy's undated guide on index I-2021 (guidance, not law). The office types the price, the two weights and the four index values from its contract. An index without a weight needs no values.
- **Exact until the end.** The calculation is exact and rounds the price once, to the cent. The factor is shown to five decimals and is not used. The calculation is written out with the numbers as Flie read them, to check or to copy to an invoice line.
- **Flie holds no index values** and does not say whether a contract allows a revision. For public works the page cites art. 38/7 of the royal decree of 14 January 2013. For private contracts it says that art. 57 of the Act of 30 March 1976 has its own rules and that Flie has not read them: that text is not saved; its name comes from art. 10 of the public procurement act of 17 June 2016, which sets it aside for public contracts.
- **Not built:** other formulas, the switch from the old index I to I-2021 during a contract, a revision line added to an invoice (built later, see the amendment of 25 December) or claim ([ADR 0094](0094-claim-detailed-statement.md) has it), and stored contract weights.
- **Not validated** by a specialist; the Dutch and French texts need a native speaker's review.

## Amendment: the VAT payback statement on a credit note (24 December 2026)

A credit note that gives VAT back did not carry the statement the law asks for. It now does, on the printed document and in the note of the structured file ([ADR 0092](0092-structured-invoice-file.md)).

- **Text.** Royal decree no. 4, art. 4, § 1, 3° (`vat-royal-decrees-fisconet-collection-2026-02`; record `lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f`): to get the VAT back, a business sends its customer a copy of the correcting document "revêtu de la mention : \"T.V.A. à reverser à l'Etat dans la mesure où elle a été initialement déduite\"". Art. 13 refuses a refund when the decree's formalities are not met, unless the tax administration waives this.
- **When.** On every credit note with a line above 0% VAT, whoever the customer is: Flie does not know whether the customer deducted the VAT, and the statement says "in so far as". Not on an invoice, nor on a credit note at 0% only.
- **Language.** Dutch or French, as the office uses Flie; both when it uses English, for which the decree has no words. The Dutch words are the decree's too; a review read them on FisconetPlus on 24 December 2026 (document `78a784be-1c34-497c-90e0-330c2ae62768`). That text is not saved here yet.
- **Credit notes issued before this change** show the statement too when they are printed or exported again. A copy sent earlier does not have it, so the company may want to send those again; its accountant can say.
- **Not built** then (built on 28 December 2026, see [below](#amendment-registers-of-issued-documents-28-december-2026)): the register of correcting documents (art. 4, § 1, 2° and § 2) as such. The page of a credit note says that it is needed: who cannot produce it pays the refunded VAT back.

An AI reading, not validated by a specialist; no migration.

## Amendment: extra work on an invoice (24 December 2026)

Lines of extra work are billed as any accepted quotation line ([ADR 0163](0163-extra-work-approved-by-the-customer.md)). The page names the day and version of the customer's approval, or that none is recorded, and never refuses the line for it. **Add all unbilled lines** bills what is left of a quotation, one line per request, and stops at the first refusal. No migration for the invoice tables.

## Amendment: a contract billed both ways (25 December 2026)

When a project's invoices, with the line being added, bill both a part of the contract value and lines of a quotation, the draft shows a note to check that the same work isn't billed twice ([BC10](../belgian-construction/bc10.md)). Extra work doesn't count, because it comes on top of the contract. The note refuses nothing: Flie cannot see which work a progress claim covers. It is worked out in the browser from what the page already reads.

## Amendment: a price revision as a line of the draft (25 December 2026)

Accepted by the agent for [BC10](../belgian-construction/bc10.md), after the calculator of 24 December. No migration and no new route.

- From a draft invoice the office opens the calculator, which then offers the **difference** as one line: kind `other`, one lump sum, negative when prices fell. The description holds the calculation without the rounded factor and can be changed.
- The price itself is not billed again: the page says that it must already be on this or an earlier invoice. Flie does not check that.
- The tax code of the draft's first line is chosen beforehand. The VAT treatment is confirmed on the invoice, as for any line.
- The index values and weights are kept only in the text of the line. Pressing again after a lost answer adds no second line.
- Flie still does not say whether a contract allows a revision.

## Amendment: registers of issued documents (28 December 2026)

Status: accepted by the agent on 28 December 2026, within [BC10](../belgian-construction/bc10.md). No migration and no new personal data; the same administrators as the invoices.

- **Why.** To get VAT back, a company enters each correcting document "dans un registre tenu à cet effet" and shows it when the VAT office asks; without it, it pays the refunded VAT back (royal decree no. 4, art. 4, § 1, 2° and § 2; `vat-royal-decrees-fisconet-collection-2026-02`, record `lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f`).
- **What.** **Invoices → Registers of issued documents** lists a year's credit notes, or its invoices, in the order of their numbers: number, day, the invoice corrected and its day, customer, and the amounts without VAT, of VAT and with VAT. A CSV file holds the same with the customer's VAT number and the project. Drafts are not in it.
- **Whole or not at all.** The server gives at most 500 documents per answer and the page shows and downloads a year only once it has them all. The list on the Invoices page stops at 1,000 documents, so it cannot serve as a register.
- **Gaps.** The page names numbers missing from a series that starts at 1. Flie gives numbers without gaps and deletes no issued document, so none is expected.
- **What it does not claim.** The minister may lay down how the register is kept (art. 4, § 1, last paragraph); no such text was read. The page says that it holds only credit notes made in Flie and that the accountant decides whether it is enough. It is not presented as the sales register of royal decree no. 1, art. 14.

An AI reading; no lawyer checked it. Evidence: [EV-9412ca1a-965c-4c24-bbd8-42c637f06749](../evidence/ev-9412ca1a-965c-4c24-bbd8-42c637f06749.md).
