# ADR 0153 — Personal records kept encrypted, and deleted for good

Status: the owner's condition for the tickets BC79 to BC93 that store new personal data, 24 December 2026 ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)): "As long it's encrypted and can be deleted". How it is done here was chosen by the agent the same day; the owner chose "The key for national numbers" that day, on the question which key to use. Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

Flie sealed only national numbers itself ([ADR 0019](0019-official-identifiers.md)). For everything else it relied on Cloudflare, which encrypts D1 and R2 on disk. That does not cover a database export, a backup, or a person who may read the database.

## Decision

- **Sealed before it reaches the database.** `RecordSealer` (`backend/src/application/sealed-records.ts`) seals a record's facts as one JSON text; `RecordCipher` does it with AES-256-GCM through Web Crypto and a fresh 96-bit IV per text. Stored form: `v1.<iv>.<ciphertext>`.
- **Bound to its place.** The table and column and the record's id are authenticated with the text, so it does not open after being copied to another record or column.
- **One secret, two keys.** The key is derived with HKDF-SHA-256 from `OFFICIAL_ID_KEY`, so an installation keeps one secret, and no key seals both national numbers and records.
- **Without the key nothing is stored or read.** The server answers 503 `personal-data-key-missing`; it never stores a readable copy instead. A text that does not open gives 503 `personal-data-unreadable`.
- **What stays readable** is what the database needs to find, export and delete a record: its id, which list it is in, whose it is, until when it is kept, its version and when it was written. Audit events name the record and the action, never what it holds.
- **Deletion** has four ways, and each new kind of record needs all of them: a person removes it, a worker or customer is erased ([ADR 0013](0013-erasure.md)), the nightly run deletes it after its period ([ADR 0012](0012-record-retention.md)), and it goes with the record it belongs to. The first three also work while the company choice is off, and none needs the key.
- **A person's data export** opens the records, so it stays complete. People at a company who are no workers have no export ([ADR 0203](0203-people-at-a-company.md)).

## Consequences

- Losing or replacing the secret makes these records unreadable. They can still be deleted. Replacing it without loss needs a second version and sealing again; not built.
- Encryption does not protect against somebody who may use the running application, or who has both the database and the secret.
- A deleted record stays in D1 Time Travel for up to 30 days and in the company's own backups until those are deleted, there still sealed.
- The server cannot search or sort on what is sealed; it opens a list and compares there.
- The public demo has no secret, so these lists store nothing there.
