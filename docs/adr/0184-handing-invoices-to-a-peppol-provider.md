# ADR 0184 — Handing invoices to a Peppol provider

Status: accepted by the agent on 24 December 2026 for a slice of ticket [BC38](../belgian-construction-plan.md#ticket-bc38) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally against a mock. **No real provider is supported or chosen, and nothing was sent over Peppol.** Register entry: [D-a8086d01-26c6-4a5c-886e-acf18828a798](../decisions-details.md#d-a8086d01-26c6-4a5c-886e-acf18828a798).

## Context

Flie makes the structured file of an issued invoice and the company sends it itself ([ADR 0092](0092-structured-invoice-file.md)). The next step of [D-3a9722da-0993-46f9-ab21-ba75ac04c46b](../decisions-details.md#d-3a9722da-0993-46f9-ab21-ba75ac04c46b) is that Flie hands it to the access point the company chooses. Which provider to connect stays the owner's ([B4](../commercial-and-hosting-options.md#ticket-b4)).

## Decision

- **A port without a provider's name.** It takes a document with its two company numbers and an idempotency key, and says what became of one it took. A real provider is one adapter behind it.
- **Off by default.** `EINVOICE_PROVIDER=mock` is the only value that does anything, and only on a loopback host. Without it the page is as before.
- **The browser makes the file, the server checks it.** Before anything leaves, the server compares the number, the day, both company numbers, the net amount, the VAT and the total with the invoice it issued. This is no validation of the format: the provider does that.
- **A person confirms.** One invoice per press, after a question that names the invoice and the customer. Nothing goes out when an invoice is issued.
- **Once.** The database allows one send per invoice that was not refused. The send is written down before the provider is called.
- **No answer is not "sent".** After an outage, a refused key or a request to wait, the page says that the invoice may or may not have been sent. **Try again** offers the same stored file under the same id, so a provider that honours the id takes it once. A new send becomes possible only after a refusal.
- **Asked, not assumed.** *Delivered* comes from the provider when the office asks. Flie asks nothing by itself.
- **The file is kept as it went** (migration 0247), with the invoice, because a retry must send the same one and the company may need to show it. The audit trail holds the state only.
- **Another provider later.** An open send of an earlier provider is not offered to the new one, which would send it twice.

## Consequences

Four routes for administrators under `/invoices/:id/sends` and `/invoice-sends/:id`. Sending to a real provider makes it a processor of the customer's data; the inventory names this for whoever connects one.

Before a real provider is connected: the owner's choice, its contract and test environment, the adapter and its secrets, a look-up of whether the customer is on the network, and the provider's own rules for repeated requests.

Not in this slice: receiving, automatic status questions, customers abroad and attachments. A reminder for invoices refused or still unconfirmed followed on 25 December 2026 ([ADR 0171](0171-open-paperwork-reminders.md)).

An AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Building the file on the server.** Its rules live in the browser, where the office answers what the invoice lacks; a second copy could differ. The server's comparison is small and enough to stop a wrong file.
- **Sending when issued.** One press fewer, but a send cannot be taken back.
- **Marking an outage as failed.** The office would then send the invoice again by hand, perhaps a second time.

## Amendment, 26 December 2026

Real providers can now be connected by the company's administrator: [ADR 0205](0205-every-peppol-provider.md). An unanswered send is offered again only where the provider takes a repeat once; elsewhere the office records what it found there.
