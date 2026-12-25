# ADR 0092 — A structured invoice file the company sends itself

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it sends nothing, stores nothing new and blocks nothing. Register entry: [D-8ce4f230-cb85-48c2-984a-689a435e2d48](../decisions-details.md#d-8ce4f230-cb85-48c2-984a-689a435e2d48). Built locally with synthetic data; nothing is deployed and no file has gone to a Peppol provider.

## Context

Royal decree no. 1, art. 13ter, makes Peppol BIS in UBL over the Peppol network the default for an invoice between Belgian businesses. Flie issues invoices ([ADR 0068](0068-invoices.md)) and has no access point. The first step of [D-3a9722da-0993-46f9-ab21-ba75ac04c46b](../decisions-details.md#d-3a9722da-0993-46f9-ab21-ba75ac04c46b) is to hand the work to the company's own invoicing tool. Which access point to connect, and what Flie does about a business customer who gets no structured invoice, stay the owner's ([B4](../commercial-and-hosting-options.md#ticket-b4)).

## Decision

- **A file, made on the device.** The page of an issued invoice or credit note offers its UBL 2.1 file as Peppol BIS Billing 3.0 describes it (`legal-sources/peppol-bis-billing-3.html`). The company loads it into its own provider or tool. No route, table or migration.
- **Belgian businesses only.** Both sides need a Belgian VAT number with correct check digits. The file then gives Belgium as the country of both addresses and the company numbers as Peppol addresses (scheme 0208), and the card says so. Without a customer VAT number the card says that no file is offered.
- **Nothing is guessed.** What the file needs and the invoice lacks is listed, on a draft too, while it can still be changed. The office says what a unit typed by hand means, why a line has 0% VAT (the customer owes it, or an exemption) and which reference the customer asked for. These answers go into the file only and are not kept.
- **The amounts issued, or no file.** The browser works the amounts out again and makes no file when they differ from the issued ones. One VAT group per category and rate. A discount becomes a negative quantity, because the format allows no negative price. A credit note gets positive amounts and names the invoice it corrects; a progress claim names the earlier ones.
- **Small print.** A statement on a rate above 0% goes into the one note the format allows. A bank account that is not a valid IBAN is left out, and the card says so. An address that does not end in a postal code and a town goes in as one line.
- **No verdict.** The card says that the provider checks the file against all the rules and Flie does not. Issuing is never stopped.

## How it was checked

On 23 December 2026 six synthetic files (discount, reduced rate, reverse charge, exemption, every unit Flie offers, a progress claim and a credit note) were checked outside the repository against the UBL 2.1 schemas and OpenPeppol's validation rules of release 2026.11, as packaged by the open-source phive project: no errors. A file broken on purpose did give errors. The rules are not in the repository, so CI does not repeat this; the unit tests hold the structure.

## Consequences

Not in this slice: sending or receiving over Peppol, a mock access point, customers abroad, VAT categories other than these three, attachments, and invoices to public authorities, whose own reference rules were not read.

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Waiting for an access point.** The file is needed either way, and a company can use it today.
- **Building it on the server.** It holds no secret and changes no record, so the browser does it.
- **Storing the VAT category on the tax code.** Better once files are sent automatically; it needs a migration on a table that a later release rebuilds.

## Amendment, 23 December 2026

For a project marked as a public works contract, the card fills in the contract's reference and the file carries it ([ADR 0094](0094-claim-detailed-statement.md)). The other reference rules of public authorities were still not read.

## Amendment, 24 December 2026

An installation can hand the file to a provider from the same card ([ADR 0184](0184-handing-invoices-to-a-peppol-provider.md)). Only a mock provider exists.
