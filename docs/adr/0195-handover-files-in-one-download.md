# ADR 0195 — The handover files in one download

Status: accepted by the agent on 24 December 2026, for [BC40](../belgian-construction/bc40.md), which the project owner accepted. The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed.

## Context

The handover dossier downloads as a CSV file ([ADR 0085](0085-handover-dossier.md)) and names documents, photos and signatures without holding them ([ADR 0188](0188-documents-of-a-project.md)). The office had to open each one and put the files together by hand. A customer had to do the same with the shared documents.

## Decision

- **One ZIP file, built on the device**, from the dossier page. It holds the dossier as `dossier.csv`, a list `files.csv`, and a folder each for documents, photos and signatures. An administrator can untick any of the three; all start ticked.
- **Files as stored.** Documents and photos go in byte for byte, read through the same address and the same permission check as when they are opened one by one. The server gets no new address and keeps no copy.
- **A signature becomes a drawing** (SVG) with the signer's name, the day and the work order. Only the signature on an order's last completion goes in. A signature by name only has no drawing and says who signed. The customer's e-mail address stays out.
- **Nothing is left out silently.** A file that Flie no longer has is named on the screen and in `files.csv` as missing. When a file cannot be read for another reason, nothing is saved.
- **At most 500 MB**, as for the invoice export ([ADR 0045](0045-company-choices.md)), four files at a time.
- **The customer** gets the same button on a shared version that has documents they can open: the version's lines and those documents. Photos and signatures are not in it. The customer sees shared photos in the customer area as before.
- **No company choice and no migration.** Nothing new is kept.

## Consequences

- Photos can show people and signatures hold a name. The page says so and asks to check before passing the file on.
- The photos are those listed when the page was opened.
- Not in the file: photos of snags, of deliveries and of other records, certificates (Flie holds only their reference), and the coordinator's post-intervention file.
- A phone with little memory may not manage a large project; the office can untick photos.
- The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A ZIP made on the server.** Rejected: a Worker's memory is limited, and the device already builds the invoice export this way.
- **Sharing photos and signatures with the customer in the same step.** Rejected: the office already shares photos one by one, and a signature can belong to somebody else.
- **One PDF.** Rejected: it needs a library in the browser and would change the files.
