# ADR 0085 — A handover dossier assembled per project

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it stores and sends nothing new and blocks nothing. The owner accepted the ticket on 5 December 2026. Register entry: [D-82809b75-fcc1-4fc0-82e4-bd8472cd7e3b](../decisions-details.md#d-82809b75-fcc1-4fc0-82e4-bd8472cd7e3b). Built locally with synthetic data; nothing is deployed.

## Context

[BC40](../belgian-construction-plan.md#ticket-bc40) asks for a dossier assembled from what Flie already holds, in which a missing certificate is labelled and a second export shows what changed. [ADR 0079](0079-project-certificates.md) added the certificate checklist.

## Decision

- **One page per project**, for administrators, opened from **Projects & sites**. The browser assembles it from lists it may already read: the certificate checklist, the work orders of the project's sites, the customer's signature on accepted work, photo counts, materials used (net of undone bookings) and snags. No new route and no new table.
- **What is not recorded is a line**, such as a certificate or a signature. The page names what Flie does not hold: plans and as-built drawings, product documents and the coordinator's post-intervention file. It never says that a dossier is complete.
- **All or nothing.** If a list cannot be read, no dossier is shown. If a list reaches the server's limit (500 bookings or 300 accepted orders), the page says older ones may be missing.
- **A CSV file, made on the device**, with stable English codes and no person's name. Free text such as a snag's description can still name someone.
- **What changed** comes from comparing an earlier file on the device. Flie keeps no copy of an export, so there is no second record to retain or erase.

## Consequences

Not in this slice: the photos and signatures themselves in the export, the public contract's acceptances, rules per region and project type, and the customer's view.

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Storing each export on the server.** It gives a history without the file, but adds a record with its own retention, for a comparison the device can make.
- **A PDF.** It cannot be compared later; the page can come with the customer's view.

## Amendment: sharing with the customer (24 December 2026)

The office can share the dossier with the project's customers ([ADR 0164](0164-handover-file-shared-with-the-customer.md)). What is shared is stored as a numbered version, which replaces "Flie keeps no copy of an export" for those versions only. A download still leaves no copy.

## Amendment: energy evidence (24 December 2026)

The dossier has a section for the energy evidence while the company keeps it ([ADR 0172](0172-links-between-papers.md)).

## Amendment: documents (24 December 2026)

The dossier has a section with the project's product, as-built and maintenance documents, and says "not recorded" while there is no product or as-built document ([ADR 0188](0188-documents-of-a-project.md)). The coordinator's post-intervention file stays outside Flie.

## Amendment: one download (24 December 2026)

The dossier also downloads as one ZIP file with the documents, photos and signatures the office ticks ([ADR 0195](0195-handover-files-in-one-download.md)). The signatures name who signed; the dossier's own CSV still holds no person's name.

## Amendment: the coordinator's post-intervention file (24 December 2026)

The safety coordinator's post-intervention file is a line of the dossier: a document once somebody adds it, "Not received" until then ([ADR 0198](0198-own-asbestos-removal-and-coordinator-file.md)). The page no longer names it as something Flie does not hold.
