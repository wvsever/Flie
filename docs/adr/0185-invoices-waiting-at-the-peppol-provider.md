# ADR 0185 — Invoices waiting at the Peppol provider

Status: accepted by the agent on 24 December 2026 for a slice of ticket [BC38](../belgian-construction-plan.md#ticket-bc38) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally against a mock. **No real provider is supported or chosen, and nothing was received over Peppol.** Register entry: [D-76311b23-aab6-42de-ab14-4987713e4b9f](../decisions-details.md#d-76311b23-aab6-42de-ab14-4987713e4b9f).

## Context

The office opens a supplier's invoice file on **Supplier invoices** and records its main facts ([ADR 0080](0080-supplier-invoices.md)). Once a company connects a provider ([ADR 0184](0184-handing-invoices-to-a-peppol-provider.md)), its suppliers' invoices wait there.

## Decision

- **Another way for the file to arrive, the same steps after it.** A document opened from the provider goes into the same form, with the same advice. Nothing is recorded until a person saves, and no project is linked by itself.
- **Asked for, not collected.** Flie asks the provider when somebody presses the button. No schedule, no count on the Overview. Since 27 December 2026 the Overview does say when nobody looked for a week ([amendment](#amendment-27-december-2026-a-reminder-to-look)).
- **Passed on, not stored.** The server hands the document to the browser and keeps no copy, so Flie is still not the archive of received invoices.
- **Offered until dealt with.** The server remembers only the provider's reference of what was recorded or set aside (`e_invoice_receipts`, migration 0248). A record that is removed as a mistake brings its document back.
- **Twice delivered, once booked.** The rule of ADR 0080 refuses the second one, which the office can set aside. Setting aside tells the supplier nothing.
- **Silence is not an empty inbox.** Without an answer the page says that invoices may be waiting.
- **Administrators only**, and off unless `EINVOICE_PROVIDER` names a provider. Only the mock on a loopback host exists.

## Consequences

Three routes under `/e-invoice-inbox`, and an optional `receivedReference` when a received invoice is recorded. The provider's reference travels in the query and the body, because a path takes only Flie's own ids. The references go with the invoice, or after the same years when set aside.

Before a real provider is connected, its adapter must decide what a very large document does, as attached PDFs travel inside it.

Not in this slice: an answer to the supplier over Peppol, a reminder for waiting documents, and reading more than the first page of a provider's list.

An AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Recording every document by itself.** Wrong and double invoices would be booked without anybody looking.
- **Storing the documents.** It would make Flie an archive with its own legal conditions, which ADR 0080 left out.

## Amendment, 26 December 2026

Real providers can now be connected by the company's administrator: [ADR 0205](0205-every-peppol-provider.md). It also says what a very large document does, and that Flie marks documents that were dealt with as read at the provider.

## Amendment, 27 December 2026: a reminder to look

Accepted by the agent. An invoice that waits unseen can pass its due day, and nothing told the office to look. Seven days after an administrator last saw the list, the Overview says that nobody has looked for a week, with a link to **Supplier invoices**, and the weekly office e-mail ([ADR 0137](0137-office-registers.md)) counts it, where the company turned that on.

- **Flie still does not ask by itself.** It only knows when somebody last looked, not whether anything waits, and the words say no more than that. A nightly question to the provider would need its keys in the nightly run and could mark documents as seen there.
- **Only an answer counts as looking.** When the provider does not answer, the reminder stays.
- **It starts after the first look.** Not every provider's inbox can be read from Flie, so a connection nobody has read yet brings no reminder. Another provider, account or environment starts again; new keys do not. A test environment brings none.
- **One day, no name.** The connection keeps the moment of the last look (migration 0297, `inbox_read_at`), not who looked. It goes when the provider is disconnected. The reminder needs no extra database call at night.
