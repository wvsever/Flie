# ADR 0179 — A payment file for the bank

Status: accepted by the agent on 24 December 2026 for ticket [BC70](../belgian-construction-plan.md#ticket-bc70), within what the owner accepted in [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5). Built locally with synthetic data; no file was given to a bank. Migration `0241_supplier_payment_files.sql`.

## Context

The page with supplier invoices to pay ([ADR 0135](0135-supplier-invoices-to-pay.md)) ended at the bank's website, where the office typed every transfer again.

## Decision

- **The office ticks invoices and the browser makes one file** in the ISO 20022 format pain.001.001.09, with SEPA transfers in euro. The office uploads it at its bank and signs it there. Flie sends and pays nothing.
- **Account numbers are never stored.** The suppliers' numbers are read from their invoice files on the device or typed, live on the page only, and are checked by their check digits. The page warns to call the supplier when a number is new or different.
- **The advice stays in view and blocks nothing:** the latest withholding check, the approval against the order, and a creditor's claim ([ADR 0158](0158-claims-on-a-payment.md)). Where a check reported a duty to withhold, the amount starts empty.
- **The reference is checked.** A Belgian structured reference or an RF reference goes in the structured field only when its check digits are right; anything else is free text in the letters every bank takes.
- **The server remembers which invoices went into a file** (`supplier_payment_file_lines`): the invoice, the amount and the day, before the download starts. Such an invoice asks for confirmation before it goes into a second file. An administrator can forget a file that was not used.
- **An invoice stays open** until the payment is recorded as before; a file is no proof of payment.
- **The file holds no addresses**, so the end of unstructured addresses on 15 November 2026 does not touch it.

## Limits

- The file passes the published schema of pain.001.001.09 in a local check. No bank has read one.
- One payer account and one day per file, at most 200 invoices. No instant, urgent or foreign-currency transfers, no combined transfer per supplier, and no check that the country is in SEPA.
- What must go to RSZ or the tax service is not in the file.
- The downloaded file holds account numbers and stays on the device until the office deletes it; the page says so.

## Alternatives considered

- **Storing supplier account numbers, encrypted.** Rejected: reading them per use avoids the data, and a stored number that somebody changed is a known way to steal a payment.
- **Marking the invoices as paid.** Rejected: the bank can refuse the file or a transfer.
