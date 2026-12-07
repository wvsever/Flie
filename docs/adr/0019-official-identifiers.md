# ADR 0019 — Restricted official identifiers

Status: proposed for ticket BE2, 30 November 2026, and accepted by the project owner on 5 December 2026. Register entry: [D-8733233b-d639-40c4-bf70-1748586c6856](../decisions-details.md#d-8733233b-d639-40c4-bf70-1748586c6856). Builds on [ADR 0017](0017-official-attendance-ports.md) and [ADR 0018](0018-ciao-adapter.md).

## Context

The CIaO adapter (ADR 0018) needs three things that `official_submissions` deliberately does not hold:

- the worker's national number (INSZ, the SSIN in the contract);
- the employer's enterprise or foreign VAT number;
- the site's place of work.

A national number is a national identification number under Article 87 of the GDPR. It may be processed only for a defined purpose, here an official attendance registration the law requires, and it must be protected more than an ordinary field. *Corrected on 6 December 2026:* this overstates art. 87. The article only lets member states set specific conditions for a national identification number and requires that it then be used "alleen … met passende waarborgen". The purpose limit comes from GDPR art. 5(1)(b) and from Belgian law on the National Register ([legal analysis, 6 December 2026](../legal-analysis-2026-12-06.md)). *Corrected again on 6 December 2026, third reading:* that law is now saved and read; see the [note below](#note-6-december-2026-third-reading-the-legal-basis-and-a-purpose-lock). The design does not change. An enterprise number and a site's place are not personal data.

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
  - National number: 11 digits whose check digits match, for births before or after 2000. BIS numbers use the same rule. *Note, 6 December 2026 (fifth reading):* no saved text confirms that a BIS number uses the same check digits; the Crossroads Bank Act leaves its format to the King (art. 8, § 1, 2°), and that royal decree is not saved. The check stays as built and is marked not verified ([note below](#note-6-december-2026-fifth-reading-the-crossroads-bank-act)).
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

## Note, 6 December 2026 (third reading): the legal basis and a purpose lock

An AI reading of the saved copies `national-register-act-1983` (text to 3 April 2026) and `royal-decree-2014-02-11`, not legal advice ([third reading](../legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved); [registration clauses](../legal-sources.md#registration-clauses-royal-decree-of-11-february-2014)). It changes no code.

- **The basis holds.** The royal decree of 11 February 2014, art. 7, 1°, asks every presence registration for the national register number or the BIS number. The Act of 8 August 1983, art. 8, § 1, third paragraph, says no authorisation is needed "wanneer dit gebruik uitdrukkelijk voorzien is door of krachtens een wet, een decreet of een ordonnantie" (when the use is expressly provided by or under a law). The decree was made under the Welfare Act, so the employer needs no minister's authorisation for this use.
- **Other purposes are forbidden.** Art. 8, § 8, second paragraph: the number "mag niet worden gebruikt zonder machtiging en voor andere doeleinden dan die waarvoor die machtiging is verleend". Art. 13, second paragraph, punishes use for other purposes with six months to ten years in prison and a fine of €2,000 to €40,000, or one of them (figures as in the copy; the effect of the Criminal Code reform is not in it).
- **Constraint (stated here, already kept by the code).** The national number is never a sign-in key, a search key, an export field or a payroll column. Today the full number is read in one place only, the adapter's internal read (`D1OfficialContexts`); a person's export shows whether one is held and its last four digits; the payroll file has no such column. A future change that needs the number elsewhere needs a new ADR.
- **Gap for BE3: posted workers.** Art. 7, second paragraph, lets the number of the L1 receipt replace the national number for a foreign worker or self-employed person who must be reported to Limosa. Flie accepts only an 11-digit national or BIS number. Whether the CIaO contract accepts an L1 number is not in these texts. Proposed, not built.
- **Gap for BE3: self-employed people.** Art. 8, 5°, identifies the principal of a self-employed person by enterprise number or, for a natural person, by national number. Flie's employer identifier accepts an enterprise or a foreign VAT number only. Proposed, not built.
- **Still unknown.** The Act of 15 January 1990 (Crossroads Bank), which defines the BIS number, is not saved. *Out of date since the fifth reading (6 December 2026): the Act is saved; see the note below.*

## Note, 6 December 2026 (fifth reading): the Crossroads Bank Act

An AI reading of the saved copy `crossroads-bank-act-1990` (Justel text to 8 July 2026), not legal advice ([fifth reading](../legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)). It changes no decision and no code.

- **The BIS number is defined.** Art. 8, § 1: data processed under the Act use only the National Register number or, for a person not in the National Register, "het identificatienummer van de Kruispuntbank, vastgesteld op de wijze bepaald door de Koning". The royal decree that sets that format is not saved.
- **Its use is free.** Art. 8, § 2: "Het gebruik van het onder § 1, 2°, bedoelde identificatienummer van de Kruispuntbank is vrij." The purpose ban and the penalties of the National Register Act (art. 8, § 8 and art. 13, in the third-reading note above) concern the National Register number. The GDPR still applies to a BIS number.
- **Flie keeps the stricter rule by choice.** Both numbers stay under the same purpose lock: never a sign-in key, search key, export field or payroll column. Nothing changes in the code.
- **Check digits: not verified.** The line above that BIS numbers use the national number's check rule rests on no saved text. It stays as built; a valid BIS number that the check refuses would show the rule is wrong.
- **Proposed, not built:** the privacy inventory could list as a candidate the employer's duty to inform its workers of the Act's privacy rules (art. 27). Whether Flie's payroll file or official-attendance data are "sociale gegevens van persoonlijke aard" is for the company's adviser.

## Amendment: filled in from what Flie holds (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data. Follows the owner's rule that legal features reuse what Flie holds instead of asking again ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).

- **A site's place of work.** The form started empty although the site holds an address and often a position. Choosing a site now fills the form with its recorded place, or else with its address when it reads as a Belgian one (street, number, box, four-digit post code, municipality) and its position for the coordinates choice; with an address it cannot read, it starts on the coordinates. The page says it was filled in and asks to check it; CIaO asks for an address without abbreviations, which Flie does not check. Nothing is saved until the administrator saves, and the server checks the place as before.
- **An employer's number.** A company number could be typed for a chain party, again for the employer here, and a third time for a withholding check. Choosing an employer without a number now fills in the number of the chain party with the same name, ignoring case, accents and spacing, when exactly one matches. Creating an employer on the **Workers** page offers the names of the chain's companies and, when the name matches one, records its number for the new employer unless the administrator unticks it. The withholding page lists employers with a number ([ADR 0041 amendment](0041-counterparty-withholding-checks.md#amendment-employers-numbers-and-a-link-from-the-dossier-4-december-2026)).
- All of it is administrators only and read from the existing routes; no migration.
