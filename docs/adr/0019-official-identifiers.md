# ADR 0019 — Restricted official identifiers

Status: proposed for ticket BE2, 30 November 2026, and accepted by the project owner on 5 December 2026. Register entry: [D-8733233b-d639-40c4-bf70-1748586c6856](../decisions-details.md#d-8733233b-d639-40c4-bf70-1748586c6856). Builds on [ADR 0017](0017-official-attendance-ports.md) and [ADR 0018](0018-ciao-adapter.md).

## Context

The CIaO adapter (ADR 0018) needs three things that `official_submissions` deliberately does not hold:

- the worker's national number (INSZ, the SSIN in the contract);
- the employer's enterprise or foreign VAT number;
- the site's place of work.

A national number is a national identification number under Article 87 of the GDPR. It may be processed only for a defined purpose, here an official attendance registration the law requires, and it must be protected more than an ordinary field. *Corrected on 6 December 2026:* this overstates art. 87. The article only lets member states set specific conditions for a national identification number and requires that it then be used "alleen … met passende waarborgen". The purpose limit comes from GDPR art. 5(1)(b) and from Belgian law on the National Register, which is not saved ([legal analysis, 6 December 2026](../legal-analysis-2026-12-06.md)). The design does not change. An enterprise number and a site's place are not personal data.

## Decision

- **Three tables** (migration `0025`): `worker_official_ids`, `employer_official_ids` and `site_official_places`, one row per worker, employer or site. They are kept apart from the records the rest of Flie reads, so no list, plan, export or audit query reaches them by accident.
- **The national number is encrypted at rest.** AES-256-GCM through Web Crypto, in one small wrapper (`backend/src/worker/adapters/official-id-cipher.ts`).
  - The key is the Worker secret `OFFICIAL_ID_KEY`: 32 random bytes, base64.
  - Each value has a fresh 96-bit IV. The worker's id is the additional authenticated data, so a ciphertext copied to another worker does not decrypt.
  - The stored form is `v1.<iv>.<ciphertext>`, so the key can be replaced later by a new version.
  - The last four digits are stored apart, in clear, for masking.
  - Without the key a national number can be neither stored nor read, and the routes answer 503 `official-id-key-missing`.
  - This is encryption at rest with a platform primitive, not authentication cryptography. D1 encrypts its storage too; this layer keeps the number unreadable in database exports, backups, Time Travel and to anyone with database access but not the secret.
- **Checked on entry, by the server.**
  - National number: 11 digits whose check digits match, for births before or after 2000. BIS numbers use the same rule.
  - Enterprise number: 10 digits starting with 0 or 1, with the check of its last two digits.
  - Foreign VAT number: at most 30 characters.
  - Coordinates: WGS84.
  - Belgian address: a post code of 4 digits from 1000 to 9999, a municipality and a street; house and box numbers are optional.
- **Administrators only, never shown back.** Supervisors and workers get 403. The answer is only whether a value is set, the last four digits and when it was last changed.
- **The adapter's read is internal.** `D1OfficialContexts` implements `OfficialContextSource`. For a submission it reads three things:
  - the worker's number;
  - the employer number of the worker's engagement in force on the registration day;
  - the site's place.

  It returns null if any is missing, and the adapter then refuses the send.
- **Wiring.** The Worker now passes this source to `officialProviders` whenever `OFFICIAL_ID_KEY` is set. The adapter's own settings (ADR 0018) are what keep it off, and no file in the repository sets them.
- **Never in logs or audit metadata.** Changes are audited as `official-id.set`, `official-id.removed`, `employer-official-id.set` and `site-official-place.set`, with identifiers only.
- **Privacy.** A person's export says whether a national number is held and its last four digits, not the full number: the export is produced by an administrator and handed over as a file. Erasing a person deletes the row. Ended-record retention deletes a former worker's row with the worker, and a site's place with the archived site.

## Consequences

- **Key loss:** losing `OFFICIAL_ID_KEY` makes the stored numbers unreadable. They are entered again from the company's own records, as nothing else depends on them.
- **Rotation** needs a second version and re-encryption; not built.
- **Not built:**
  - entering a number from the worker's own phone;
  - reading identifiers from an identity card or Dimona;
  - checking a number against the national register.

## Amendment: filled in from what Flie holds (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data. Follows the owner's rule that legal features reuse what Flie holds instead of asking again ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).

- **A site's place of work.** The form started empty although the site holds an address and often a position. Choosing a site now fills the form with its recorded place, or else with its address when it reads as a Belgian one (street, number, box, four-digit post code, municipality) and its position for the coordinates choice; with an address it cannot read, it starts on the coordinates. The page says it was filled in and asks to check it; CIaO asks for an address without abbreviations, which Flie does not check. Nothing is saved until the administrator saves, and the server checks the place as before.
- **An employer's number.** A company number could be typed for a chain party, again for the employer here, and a third time for a withholding check. Choosing an employer without a number now fills in the number of the chain party with the same name, ignoring case, accents and spacing, when exactly one matches. Creating an employer on the **Workers** page offers the names of the chain's companies and, when the name matches one, records its number for the new employer unless the administrator unticks it. The withholding page lists employers with a number ([ADR 0041 amendment](0041-counterparty-withholding-checks.md#amendment-employers-numbers-and-a-link-from-the-dossier-4-december-2026)).
- All of it is administrators only and read from the existing routes; no migration.
