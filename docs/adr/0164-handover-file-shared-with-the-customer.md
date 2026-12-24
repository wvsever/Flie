# ADR 0164 — The handover file shared with the customer

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). The owner accepted showing customers documents and the handover with [ADR 0029](0029-customer-access.md) on 3 December 2026; the details here have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0218_handover_shares.sql`.

## Context

[BC40](../belgian-construction-plan.md#ticket-bc40) asks that the handover dossier is exported with its revision history and shared with the customer through [BC18](../belgian-construction-plan.md#ticket-bc18). [ADR 0085](0085-handover-dossier.md) assembles the dossier in the office's browser and keeps no copy.

## Decision

- **Sharing keeps the lines as shown, as a numbered version.** The office ticks the parts and shares; a later change in Flie reaches the customer only with a new version. This departs from ADR 0085, which rejected storing exports: only what was shared is stored, because the company must be able to say what the customer was given.
- **Snags start unticked.** Their text is written for the crew. The page asks the office to check titles and texts for names first.
- **Every customer who may see the project today** reads the newest version that is not withdrawn, by part, with what changed since the version before it, and can download it. A part that is not recorded says so.
- **Withdrawing** hides a version at once and deletes its lines, so a name or text shared by mistake is gone; the one before it shows again if there is one. The number, the days and the receipts stay. Numbers are never reused.
- **"I have received this file"** records the customer and the time, once per version. The page says that this accepts no works. Acceptance dates stay the office's own record ([ADR 0129](0129-acceptance-dates.md)).
- **Limits per project:** 50 versions, 2,000 lines and 1,000,000 bytes per version.
- **Not on the read-only link,** which can be forwarded.

## Personal data

A shared version holds the texts of the dossier, in which somebody may have typed a name; administrators and the project's customers read it. It goes with the project. A receipt holds the customer's id and a time: it is in the customer's export, and goes with the customer or the project. No name is stored, so there is nothing to encrypt ([ADR 0153](0153-encrypted-personal-records.md)).

## Limits

- The file holds references and counts, not the photos, signatures or documents themselves. Photos the office shares are beside it ([ADR 0029](0029-customer-access.md#third-slice-progress-photos)).
- The server keeps the lines the office's browser sends; it checks their shape and size, not that they match the records.
- No sign-off of the works by the customer, no message, no PDF.
- The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Assembling the dossier live for the customer.** Rejected: every later edit would reach the customer unseen, and nothing would show what they were given.
- **A customer's acceptance of the works in Flie.** Rejected for now: acceptance starts guarantee periods, so its form is a legal question for the owner.

## Amendment: energy evidence (24 December 2026)

The office can also share the energy section of the dossier ([ADR 0172](0172-links-between-papers.md)).

## Amendment: documents (24 December 2026)

The office can also share documents, each one ticked or left out ([ADR 0188](0188-documents-of-a-project.md)). The customer opens them from the shared version. The version keeps the document's title, not the file: a document removed later stays named and says that it is no longer available.

## Amendment: one download (24 December 2026)

The customer can download a shared version with the documents they can open in one ZIP file ([ADR 0195](0195-handover-files-in-one-download.md)).
