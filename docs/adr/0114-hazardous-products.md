# ADR 0114 — Hazardous products per site, their safety data sheets and the diisocyanate training

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), after the project owner accepted the ticket the same day ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). Register entry: [D-66e75aa4-ed2d-43e3-acaf-fcb84388ca39](../decisions-details.md#d-66e75aa4-ed2d-43e3-acaf-fcb84388ca39). Built locally with synthetic data; nothing is deployed.

## Context

[BC49](../belgian-construction/bc49.md) asks that a crew finds the safety data sheets of the products on its site, and that the office sees who has the training for diisocyanates, common in PU foam and two-part glues. The propositions on workers' access to the sheets are reviewed; those on the training (REACH, annex XVII, entry 74) are not. What Flie says about the training is therefore marked on screen as its own reading, and is advice only.

## Decision

- **One company list** (`hazardous_products`, migration 0160): name, supplier, an `https` link to the sheet, the sheet as a PDF of at most 5 MiB or both, its date and language, and whether it contains diisocyanates: yes, no or not known yet. A person reads that on the label; Flie infers nothing from a name, a delivery or the PDF, and ships no catalogue.
- **Use per site** (`hazardous_product_sites`): an administrator links a product to a site or to one work order there, optionally naming the delivery it came with. A product of an accepted work order stays listed but gives no more notes.
- **Who reads it:** administrators keep the list. A site's supervisor sees that site's products and opens their sheets. A worker sees the sheets of the sites they are assigned to today, only while the company choice `worker_product_sheets` is on. It is off by default. The server checks this for the list and for each file. A file is private and served as a download, never shown inside Flie.
- **The training is a safety qualification** ([ADR 0039](0039-safety-qualifications.md)) of the kind `diisocyanate-training`, with the level the certificate names: general, intermediate or advanced. It has no exemption, and a site cannot require it, because the products say where it matters. The form fills in the last day of five years, which the office may change; the server sets no date itself. The dossier marks it as ending 30 days ahead, like every qualification.
- **Ready-to-start check:** two open notes, never gaps. One names a planned worker without a training valid that day on a site where a product marked "yes" is in use. The other names products nobody answered the question for. Flie does not know who will handle a product or which level a task needs, and says so. Nothing is blocked.
- **Inspection dossier** ([ADR 0110](0110-inspection-dossier.md)): each product of the site with or without a sheet, and the training per person while a product marked "yes" is recorded. It is the list as it stands when the dossier is made, not a history.
- **Privacy:** products are company data. The training adds a kind and a level to an existing record about a worker, with its rules for access, export, erasure and retention. No exposure and no health data is recorded.

## Consequences

Files count towards the storage limit of photos. A replaced or removed sheet is deleted at once, so Flie is not an archive of old versions.

Unknown, and for a specialist: whether the ten years of REACH art. 36 bind a contractor who only uses products, whether access on a phone is enough without signal, and which level fits which task. Not built: reading a sheet's contents. The Overview and the weekly e-mail remind of both lists ([ADR 0171](0171-open-paperwork-reminders.md#amendment-24-december-2026-safety-tenders-vehicle-fines-and-inspections)). The Dutch and French texts need a native speaker's review.

*24 December 2026:* where workers see the sheets, their phone keeps the files of today's sites ([ADR 0175](0175-site-records-without-a-signal.md)).

*26 December 2026:* the same choice shows a driver the sheets of what is recorded on board of the van they hold that day ([ADR 0140](0140-vehicle-loads.md#amendment-for-the-driver-of-the-van-26-december-2026)).

*26 December 2026, the Plan page:* administrators see the same question for the whole week, once per worker and site with the planned days it covers, so that a training can be arranged in time. It is a card of its own, beside what the company requires on its sites, and appears only where a product marked "yes" is in use. `GET /safety` gives the names of those products per active site; a product of an accepted work order is left out. It says that Flie does not know who handles the product, and blocks nothing. No migration and no new personal data. Evidence: [EV-909a5346-52cb-49cb-b16b-ee2942488948](../evidence/ev-909a5346-52cb-49cb-b16b-ee2942488948.md).
