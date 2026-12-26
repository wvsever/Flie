# ADR 0206 — Keys of the Peppol provider

Status: accepted by the agent on 26 December 2026 as part of [ADR 0205](0205-every-peppol-provider.md), for ticket [BC38](../belgian-construction-plan.md#ticket-bc38). Built locally with invented keys. Register entry: [D-5e0c3f7a-2b64-4c19-9d38-a1f27c60be45](../decisions-details.md#d-5e0c3f7a-2b64-4c19-9d38-a1f27c60be45).

## Context

Other providers' keys are Worker secrets that whoever manages the installation sets ([ADR 0028](0028-customer-copy-by-email.md)). The administrator of a construction company chooses its Peppol provider and gets its keys, often without access to the installation's configuration.

## Decision

- **Typed in Flie, stored encrypted.** The keys are sealed with the key of [ADR 0153](0153-encrypted-personal-records.md) in `e_invoice_connection` (migration 0284), one row at most. Without `OFFICIAL_ID_KEY` nothing is stored and the page says so.
- **Never shown again.** The API says which keys are stored, not what they are; nor do the audit events, which name the provider and its environment only.
- **Bound to their address.** The sealed text opens only for the same provider, environment and address, and the same address that gives out tokens. Whoever changes one of these types the keys again, so a changed setting cannot carry a stored key to another server.
- **Out of the way of logs.** A key travels in a header or in the body of a token request, never in an address.
- **Administrators only.** Disconnecting deletes the row. A demonstration connects nothing.

## Consequences

Whoever holds both the database and `OFFICIAL_ID_KEY` can read the keys, as with personal records. After `OFFICIAL_ID_KEY` is replaced, the page asks for the keys again.

## Alternatives considered

- **Worker secrets.** Safer from the database's side, but the administrator could not choose without the person who manages the installation.
- **Storing them unencrypted until a key is set.** ADR 0153 already refuses that.
