# ADR 0055 — Personal data in archived legal sources

Status: accepted by the agent on 2026-12-08 on the owner's instruction of the same day ("use encryption for personal data and be sure to comply with GDPR"), with an independent design review. The steps listed under **Needs the owner** stay proposed until the owner decides them.

## Context

The legal source archive in `legal-sources/` is part of a public repository. Some sources were saved as whole editions of the Belgian Official Gazette. Besides the act a source was saved for, an edition publishes notices about private persons: guardianship measures by justices of the peace, bankruptcies with bans on running a business, vacant estates, company-register changes, and appointments. These notices carry names, addresses, birth dates and national register numbers, and state that the data may be used only to inform third parties of the decision.

Legal research batches P1-026 to P1-028 showed that `royal-decree-2026-09-16`, the Gazette of 25 September 2026 (230 pages), held 27 national register numbers and about 1,000 notice markers. Only two parts serve the project: the royal decree of 16 September 2026 on site presence registration (PDF pages 37 and 38) and the extract of Constitutional Court judgment 40/2026 (PDF pages 94 to 103), which names only the judges and the registrar. No proposition, research result or report quoted a notice.

Keeping the notices has no purpose for the project, so the GDPR's data minimisation principle (article 5(1)(c)) and storage limitation (article 5(1)(e)) rule them out. Encrypting them would not solve this: ciphertext of personal data is still personal data, a public repository keeps it for good and copies it to every clone, and the project has no key management or holder who could be accountable for a key. The official Gazette remains available from its publisher.

## Decision

1. **Archive only the pages the project needs.** A Gazette source is kept as a page excerpt made with `scripts/legal-pdf-excerpt.py` (pypdf: only the chosen pages and the objects they use; no outline, annotations, metadata or document-level names; a fixed file identifier, so the output is reproducible). The manifest records `excerptOf` with the original file's SHA-256 and the pages kept, so the excerpt stays traceable to the authentic edition at its address. `royal-decree-2026-09-16` is now PDF pages 37 and 38; the judgment is the new source `constitutional-court-2026-40-gazette` (authority `CASE_LAW`). The two propositions that cited the edition keep their IDs and quotes and now cite the excerpts. The same applies to `programme-act-2026-erratum-gazette-2026-06-19`, the Gazette of 19 June 2026 saved for its erratum to the Programme Act of 30 May 2026: it is now PDF page 105 only, and is saved by a person rather than fetched, since a download returns the whole issue.
2. **No personal data in the repository, in plaintext or encrypted.** Encryption is used where personal data has to be kept at all: an owner who wants a complete edition as evidence keeps it outside the repository, encrypted at rest with [age](https://age-encryption.org/) to the owner's own recipient (`age -r <owner public key> -o edition.pdf.age edition.pdf`). The private key never enters the repository, CI or an agent session. The default is to keep no copy and download the edition again from its address, verifying it against the recorded hash.
3. **Working copies.** Extracted text in `dist/` (ignored by Git), CI artifacts (seven-day expiry) and agents' scratch files are deleted after use. Agents copy no notice text into propositions, reports or fixtures.
4. **A check stops it from recurring.** `scripts/legal-personal-data.py --check` re-extracts every archived copy and fails on a Belgian national register number with a valid check digit, or on three or more notice markers. It prints source IDs and counts, never the matched text, and runs in CI with synthetic tests. Five copies archived before this decision are listed by hash as awaiting the owner (risk [K-fba9c3e2-61db-471e-9713-4a3b99ae0f1a](../risks-details.md#k-fba9c3e2-61db-471e-9713-4a3b99ae0f1a)); a changed or new copy gets no waiver.

## Needs the owner

- Remove the original edition from Git history (`git filter-repo` and a force-push of `main` and every branch), ask GitHub Support to purge cached views and pull-request refs, and ask fork owners to do the same. Until then, the edition stays reachable in earlier commits.
- Delete earlier artifacts of the structured legal documents workflow, which hold extracted text of the edition, instead of waiting for them to expire.
- Decide, as controller of this repository, whether the publication is a personal data breach to record under GDPR article 33(5), and whether it must be notified.
- Treat the five other Gazette copies listed in the check the same way.

## Consequences

The excerpts have new hashes, so their passage IDs and the research packages built on them changed; the research snapshot was regenerated and later batch ordinals shifted. Package IDs of other sources did not change. Research results pages keep their history and say which packages were superseded. The registers' statement that the whole table of contents of the edition was read stays true for the edition identified by its original hash and address.

Rejected: keeping whole editions (no purpose for most pages); encrypted notices in the repository (still personal data, permanent, no key holder); blacking out lines inside kept pages (unreliable in PDF and unnecessary when whole pages can be left out).

## Amendment: edited reference text (24 December 2026)

On the owner's instruction, the repository also holds one edited text of the Gazette of 28 March 2007 (pages 16975 to 17116) in [docs/reference-texts](../reference-texts/README.md). The decision above is otherwise unchanged:

- The archive keeps only the 12 pages the project needs, as `limosa-royal-decree-2007-03-20-gazette-extract`. The edited text is not an archived source, is not in the legal source index and cannot support a proposition.
- Names, private addresses, contact details and national register numbers are left out, and notices about persons are removed as a whole. Agents read all 142 pages for remaining personal data before the first push. The automatic check of point 4 does not read this file.
- The complete download was a CI artifact. It was deleted on the owner's instruction.
