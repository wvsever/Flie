# ADR 0080 — Invoices received from suppliers

Status: accepted by the agent on 23 December 2026 for a slice of ticket [BC38](../belgian-construction-plan.md#ticket-bc38) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). The owner decided the step itself on 30 November 2026 ([D-3a9722da-0993-46f9-ab21-ba75ac04c46b](../decisions-details.md#d-3a9722da-0993-46f9-ab21-ba75ac04c46b), step 2) and asked for it again on 23 December 2026 with the work left open next to payments. Built locally with synthetic data; nothing is deployed. Register entry: [D-6d79312d-1fae-4e12-889b-41d46bdd405a](../decisions-details.md#d-6d79312d-1fae-4e12-889b-41d46bdd405a).

## Context

A contractor receives structured invoices over Peppol. BC34 wants the payment step to start from the supplier's invoice, and the owner's plan has received invoices allocated to project costs. Flie has no access point yet, and none is chosen.

## Decision

- **A file, read on the device.** On **Supplier invoices**, linked from **Withholding checks**, an administrator opens the XML file of an invoice or credit note (UBL 2.1, as Peppol BIS Billing 3.0 uses). The browser reads it and never sends it. Without a file the office types the same facts. A PDF is not read.
- **What is stored:** kind, supplier's name and Belgian company number, number, date, due date, amount without VAT, VAT, and the project. Not the file, the lines, bank details or the customer. The page says that the company keeps the invoice itself; Flie is not its archive.
- **Once.** The same supplier, kind, date and number is refused as already recorded, whatever the capitals.
- **No project until a person links one.** Flie proposes none. The link can change; nothing else can: a mistake is removed and recorded again.
- **Advice, from the file only.** The page names particulars of royal decree no. 1, art. 5, § 1, that the file does not show, totals that do not add up and an amount asked that is not the total, and shows whom the document is addressed to. None stops the office. No advice does not mean the invoice is valid: Flie does not check the file against the format's rules.
- **To the payment.** **Before you pay** opens **Before a payment** for the supplier. Where a proposed withholding follows, it starts with the document's amounts as one full payment. They travel in the page's memory, once. A credit note gets no amount, as before. A supplier in no project's chain and never checked first gets a link to record a check.
- **Personal data.** A sole trader's invoice is personal data. Administrators only. A record goes with its audit events in the nightly run after the company's own years for payments, counted from the invoice day, or when an administrator removes it. Payments and invoices are removed separately. The audit holds the kind of document, never the supplier, number or amount.

## Consequences

Migration `0115_supplier_invoices.sql`, four routes and one lazily loaded page.

Not in this slice: receiving over Peppol, costs per project, which payment paid which document, foreign suppliers, currencies other than the euro, and evidence that an invoice was approved. Matching to orders and deliveries, with a person's approval, followed the same day ([ADR 0086 amendment](0086-purchases-and-deliveries.md#amendment-the-suppliers-invoice-23-december-2026)).

Not known: whether the company's years for payments suit these records; no specialist has checked it. The legal period for keeping the invoice itself does not depend on Flie.

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Keeping the file in R2.** It would make Flie an archive with its own legal conditions, which are not established ([open questions](../open-questions-details.md)).
- **Waiting for an access point.** The same facts and steps are needed after it; only the way the file arrives changes.
- **Proposing a project from the chain.** A supplier can work on several; a wrong guess would be booked quietly.

## Amendment, 24 December 2026

Where a provider is configured, a document can also be opened from its inbox ([ADR 0185](0185-invoices-waiting-at-the-peppol-provider.md)). It then passes through the server, which stores no copy. A file opened on the device is still never sent.

## Amendment: searching the lists (28 December 2026)

Status: accepted by the agent on 28 December 2026, within [BC38](../belgian-construction/bc38.md), [BC10](../belgian-construction/bc10.md) and [BC69](../belgian-construction/bc69.md). No migration, no new request and no new personal data.

- **Why.** These lists hold up to 1,000 documents (quotations up to 2,000) and could only be scrolled. An office holding a bank statement or a supplier's reminder looks for one number or amount.
- **What.** A search field above the lists of supplier invoices, invoices and quotations. Every typed word must appear in the row, whatever the capitals and accents. Supplier invoices match on supplier, company number, document number, project and the amounts without and with VAT; invoices on number, customer, project and the amount with VAT; quotations on project, title, version state and accepted amount.
- **In the page only.** The page filters what it already holds. Nothing typed is sent, logged or remembered.
- **What it does not find.** Documents beyond the list's limit. Supplier invoices said so already; the invoices page now says it too and points to the registers. A project's budget on the quotations page stays that of all its quotations.
- **After recording.** Saving a supplier invoice clears the search, so that the new document is in sight.

**Rejected:** searching on the server, which would need another query and would put names and amounts in a request address, for lists a page already holds.

Evidence: [EV-8db11623-5703-4f36-8f1e-7ef6dc9d724c](../evidence/ev-8db11623-5703-4f36-8f1e-7ef6dc9d724c.md).

## Amendment: the search on five more lists (28 December 2026)

Status: accepted by the agent on 28 December 2026. The same field, in the page only, now also stands above:

- **Paid and late invoices** ([BC66](../belgian-construction/bc66.md)): number, customer, VAT number, customer's reference, project, and the amount of the invoice or what is still open. While a search is typed the total of each group is hidden, because the group then shows only some of its invoices.
- **Orders** on Purchases ([BC13](../belgian-construction/bc13.md)): supplier, site, reference, item and the number of a matched invoice, within the period shown.
- **Tools** ([BC72](../belgian-construction/bc72.md)): name, number, kind, hire company and place.
- **Workers**: name and employer. **Sites**: name, address and project. Each person still finds only what the server already gave them: a supervisor their own sites.

Adding a worker, site, order or tool clears the search, so that the new line is in sight. The list of projects under **Sites** has no search: its rows hold forms, and hiding a row would lose what somebody typed in it.

Evidence: [EV-91d9d67e-b674-4a35-8e82-42798fc02afd](../evidence/ev-91d9d67e-b674-4a35-8e82-42798fc02afd.md).

## Amendment: the invoice itself as a file (29 December 2026)

Status: accepted by the agent on 29 December 2026 within [BC38](../belgian-construction/bc38.md), under the owner's wish of 24 December 2026 that Flie covers as much of the office's paperwork as possible. Migration `0314_supplier_invoice_files.sql`.

Flie kept the facts of a supplier's invoice only. Whoever approves or pays one had to look for the paper elsewhere. An administrator can now add the invoice itself to its line: a PDF or a scan, at most five files per invoice and 5 MB each. Adding one is never asked for, and Flie does not read it.

- **The same files as a company paper's** ([ADR 0137](0137-office-registers.md)): sealed with the installation's key, served as a download, counted in the storage budget. Without the key nothing can be added or opened; removing still works. A table of its own.
- **Administrators only,** like the invoices.
- **Still not the company's archive.** A file goes with its invoice: when an administrator removes either, or after the years the company chose for payments. Those years can be shorter than the law asks a company to keep an invoice, so the page says to keep it in the accounting too. The next nightly run deletes row and object.
- **The structured XML file** is still read on the device and not stored, and what comes from a Peppol provider's inbox is not kept either.

Evidence: [EV-7ff5e4bb-e756-47ae-9c83-173034093894](../evidence/ev-7ff5e4bb-e756-47ae-9c83-173034093894.md).
