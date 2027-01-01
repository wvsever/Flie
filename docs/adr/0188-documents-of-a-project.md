# ADR 0188 — Product, as-built and maintenance documents of a project

Status: accepted by the agent on 24 December 2026, for [BC40](../belgian-construction/bc40.md) and [BC62](../belgian-construction/bc62.md), which the project owner accepted with these files named in them. The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed.

## Context

The handover dossier named what Flie did not hold: plans, as-built drawings and product documents ([ADR 0085](0085-handover-dossier.md)). The energy evidence listed products, while their data sheets stayed in a mailbox ([ADR 0117](0117-energy-evidence.md)). The office had to send them beside the dossier.

## Decision

- **One list of documents per project**, for administrators: product, as-built, maintenance or other, each with a title. A product document can name a part of the energy evidence.
- **A PDF or a photo of at most 5 MiB, 100 per project.** The bytes decide the type, not the name. A photo larger than that is made smaller on the device.
- **Always encrypted**, with the key of [ADR 0153](0153-encrypted-personal-records.md), because a plan or a sheet can name somebody. Without the key nothing can be stored or opened; removing still works.
- **Two steps.** The browser first says what the document is, then sends the file. The title therefore never stands in an address or a log. A document without its file is not listed and goes after a day. A repeat after a lost answer adds nothing twice.
- **Never replaced.** A new version is a new document, so what a customer was given does not change unseen. Removing is for good.
- **Always a download**, never opened inside Flie's own pages, with a policy that lets nothing in it run.
- **In the dossier:** a line per document. Without a product or an as-built document the dossier says "not recorded". The printed energy sheet names the data sheets of each part.
- **For the customer:** documents start unticked when the office shares the dossier, and each can be left out. A customer opens a file only while it is a line of the newest version that is not withdrawn ([ADR 0164](0164-handover-file-shared-with-the-customer.md)). Withdrawing that version, or sharing a newer one without the document, closes it at once. The read-only link of [ADR 0029](0029-customer-access.md) shows none.
- **No company choice.** Nothing is stored until an administrator adds a file.
- **How long:** with the project, or until an administrator removes it. No text read gives a period.
- Migration `0252` adds the table `attached_files`, shared with [ADR 0189](0189-photos-of-events-and-signed-papers.md). A row whose project is gone still names its file, so the nightly run deletes both.

## Consequences

- The public demo has no key, so it holds no documents.
- Files count towards the company's storage limit for photos and files.
- Flie does not read a document. A price or a name in one reaches the customer when the office shares it; the page asks to check first.
- Not built: the photos and signatures themselves in the dossier, one download of all files, and documents per site or per delivery. The coordinator's post-intervention file is a kind of its own since [ADR 0198](0198-own-asbestos-removal-and-coordinator-file.md).
- Dutch and French texts need a native speaker.

## Alternatives considered

- **Links to files kept elsewhere.** Rejected: a customer could not open them, and access would not follow the shared version.
- **A copy of each file per shared version.** Rejected: more storage, and a withdrawn version would leave copies.
- **Letting a supervisor read them.** Not now: a product document can hold prices. Since 28 December 2026 the office can open one to a site (last amendment).

## Amendment: one download (24 December 2026)

One download of all files, with photos and signatures, is built ([ADR 0195](0195-handover-files-in-one-download.md)).

## Amendment: documents the site can open (28 December 2026)

Accepted by the agent for [BC40](../belgian-construction/bc40.md). Migration `0308` adds `site_access` to `attached_files`.

- **Why.** A drawing or a product sheet is needed where the work is done, and the first version kept every document in the office because one can hold prices.
- **The office decides per document**, and starts with nobody: only the office, the site's supervisors, or its supervisors and crew. Documents stored before stay closed. The page asks to check for prices and names first.
- **Who reads it.** Someone who supervises a site of the project that day, or for the crew anyone assigned to such a site that day. The server judges this again for every list and every file, so an ended assignment or a closed document counts at once. The addresses for the office stay closed to them.
- **Where.** On the site's page, and on Today for the sites of that day. A site shows the name, kind, size and day added, not the part of the energy evidence nor who else may open it.
- **Every site of the project** gets it, unless the office keeps it to one site (amendment of 29 December 2026, below).
- **A copy leaves Flie.** What someone downloaded stays on their phone after the document is closed.
- **Rollback.** An older Worker ignores the column and closes every document to the sites.

Not built: a document of one delivery. A newer version, opening one without a signal and a document for one site have amendments of their own, below.

## Amendment: a newer version of a document (28 December 2026)

Accepted by the agent for [BC40](../belgian-construction/bc40.md). Migration `0309` adds `replaces_id` to `attached_files`.

- **Why.** Building from an old drawing is a costly mistake, and until now a site saw both drawings and had to compare dates.
- **The office says which document the new one replaces**, one of the same project that nothing replaces yet. The form then starts with its kind and name.
- **The site sees only the newest.** The older one disappears from the lists and its address stops answering, but only once the newer file is stored, so a broken upload leaves the site with what it had. The newer one says "new version", because someone can still have the older file on their phone.
- **The same people can open it.** A newer version takes over who on the site may open the older one, and the audit event says so. The form warns to check it for prices and names first. Closing the newer one does not bring the older one back.
- **The office keeps the older one**, marked as replaced, until it removes it. A new handover file leaves it out; a file already shared with the customer does not change.
- **Removing.** Without the newest version, the one before it is the newest again, also on the site, and the question before removing says so. Removing one in the middle joins its neighbours.
- **Rollback.** An older Worker ignores the column and shows a site every version that is open to it again.

Not built: a version number, and comparing two drawings. Telling the crew has an amendment of its own, below.

## Amendment: documents without a signal (29 December 2026)

Accepted by the agent for [BC40](../belgian-construction/bc40.md). No migration: the choice is a row of `company_choice_values`.

- **Why.** A cellar or a site without coverage is where a drawing is needed, and the list and its files needed a signal.
- **The company chooses** (`keepSiteDocuments`, [ADR 0045](0045-company-choices.md)), off by default, because a copy on a phone is not encrypted by Flie and stays after signing out, as for the safety data sheets ([ADR 0175](0175-site-records-without-a-signal.md)).
- **What the phone keeps:** the list of Today and the files the reader may open on that day's sites, at most 25 MB together, under the signed-in account. It fetches none while the phone asks to save data. A document that is not kept says that it needs a signal.
- **Without a signal** the card says when the phone read the list, because the office can have replaced or closed a document since. Someone can then still open an older drawing: the date is a warning, not a guard.
- **What goes:** with a signal, Today drops a file that was replaced or closed or is of another day's site, and everything once the choice is off. A phone that never opens Today with a signal again keeps its copies.
- **The site's own page** still needs a signal, as before.
- **Alternatives.** Keeping them without asking the company was rejected for the reason above. Refusing to open a kept file after some days was rejected: the date tells the reader, and an old drawing can still be the right one.

## Amendment: telling the crew (29 December 2026)

Accepted by the agent for [BC40](../belgian-construction/bc40.md). No migration and no server change.

- **Why.** A newer drawing took the older one's place without a word, so a crew that had already looked that day could go on from the old one.
- **Flie starts the message, a person sends it.** Beside a document the crew may open, the office gets one link per active site of the project. It opens that site's crew messages ([ADR 0034](0034-crew-messages.md)) with an instruction already written: which document, and for a newer version which older one not to work from. The sender can change it, add languages, choose today or tomorrow and ask for a confirmation.
- **Not for a replaced document**, nor for one that only supervisors may open: the crew could not open it.
- **Nothing links the message to the document.** The text stays as it was sent when the document is later replaced or closed.

Rejected: sending it automatically, because a correction of a typing error needs no message, and because the crew of the day may not be the crew the drawing is for. Evidence: [EV-7cba6e67-d920-4558-9d92-a380a745b547](../evidence/ev-7cba6e67-d920-4558-9d92-a380a745b547.md).

## Amendment: a document for one site (29 December 2026)

Accepted by the agent for [BC40](../belgian-construction/bc40.md). Migration `0310` adds `only_worksite_id` to `attached_files`.

- **Why.** Every site of the project got a document that was opened, so a crew could work from the drawing of another house or phase.
- **The office picks the site** beside the document, in a project with more than one active site. "Every site of this project" stays the default, and nothing changes for documents already stored. It can be picked while the document is still closed, so no other site sees it in between.
- **It counts everywhere the site reads:** the site's page, Today, the file's own address and what a phone keeps without a signal. The links that start a message to the crew are only for that site.
- **A newer version** is for the same site as the older one.
- **It never opens wider by itself.** The column is no reference on purpose: when the site is deleted or goes to another project, no site matches and the document stays closed until the office picks again. The page then says so.
- **The handover file** and the customer are not affected: they are about the project.
- **Rollback.** An older Worker ignores the column and shows the document on every site of the project again.

Not built here: a document for one delivery. One for two of three sites followed in the last amendment below. Evidence: [EV-6196857a-d125-49dc-9015-2336984180f3](../evidence/ev-6196857a-d125-49dc-9015-2336984180f3.md).

## Amendment: a document for some of the sites (1 January 2027)

Accepted by the agent for [BC40](../belgian-construction/bc40.md). Migration `0368` adds `also_worksite_ids` to `attached_files`.

- **Why.** A drawing can be for two of three houses. The office had to open it to all of them, or add the same file twice and then replace both.
- **One site first, then the others.** The office picks a site as before; when the project has two or more other active sites, it can tick those the document is for too. Each tick is saved at once.
- **The rules of one site hold for each of them:** the site's page, Today, the file's address, a phone without a signal, the message to the crew and a newer version. A site that leaves the project matches no more, and the others keep the document.
- **Another first site clears the ticks,** because they belonged to the earlier choice. At most 20 further sites.
- **Rollback.** An older Worker ignores the column and shows the document on the first site only: never wider than chosen.

Evidence: [EV-d4e3a3b7-7f58-4a38-b08d-566b070744ff](../evidence/ev-d4e3a3b7-7f58-4a38-b08d-566b070744ff.md).
