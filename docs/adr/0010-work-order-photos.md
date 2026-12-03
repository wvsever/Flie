# ADR 0010 — Private photos on work orders

Status: accepted for the first slice of ticket F2, 29 November 2026; retention and the storage budget added on 30 November 2026. Register entry: [D-542809c6-0ffa-4394-971c-e66edbb6fb5b](../decisions-details.md#d-542809c6-0ffa-4394-971c-e66edbb6fb5b).

## Context

Crews need to show what they did, and supervisors need to see it before accepting the work. Photos are personal data when they show people, phones often have no signal on site, and R2 storage and operations cost money beyond the free allowance.

## Decision

- **Who.** Only the assigned worker adds photos, only while the work order is in progress, and only while their worker record is active. Anyone who may see the order may see its photos ([ADR 0009](0009-work-orders.md)): administrators, the site's supervisor today and the assignee. Everyone else gets 404, also through another order's path.
- **On the device.** The app resizes each photo to at most 1600 pixels on its longest side with native browser APIs. It encodes WebP where the browser can and JPEG otherwise, and keeps the photo in IndexedDB until the server has it. At most 10 photos or 20 MB wait per device. Photos are scoped to the signed-in member, and upload progress, retry and removal are shown. The camera opens through a file input, so Flie asks for no camera permission.
- **On the server.** The photo's ID is chosen by the client, so a repeated upload of the same bytes replays and different bytes under the same ID are refused. The body is limited to 2 MiB (413). The type comes from the bytes' signature, which must be WebP, JPEG or PNG and match the declared type; SVG and anything else are refused. The server records a SHA-256, and an order holds at most 20 photos.
- **Storage.** Objects are private in R2 under random keys (`photos/<uuid>`) that say nothing about the worker, site or order. A row is reserved before the object is written and marked stored afterwards. A retry of an interrupted upload finishes it. Reservations older than 24 hours are swept on later uploads, with any object they wrote, so no object is left without a record.
- **Serving.** The Worker streams the bytes after the same check as the order, with `Cache-Control: private, no-store`, `nosniff`, `Content-Disposition: inline` and `Cross-Origin-Resource-Policy: same-origin`. The service worker does not cache API responses.

- **Retention and budget.** A single-row `photo_policy` holds how long photos are kept and the storage budget. Defaults apply until an administrator saves one: 730 days and 8 GiB, below the 10 GB-month R2 free storage. An upload that would pass the budget is refused (`storage-budget`), reserved uploads included. A daily scheduled Worker run (cron `17 3 * * *`) deletes photos older than the retention period, object first and then record with an audit event. It only touches photos of accepted work orders, so open work keeps its evidence. The run also sweeps abandoned reservations, deletes each photo once and is safe to repeat.

- **Shown to customers.** An administrator may share a stored photo with the customers of its site's project, who then see it in their area and on the project's read-only link, served by the Worker after the customer's or the link's own check. A share goes with its photo in the same batch. See [ADR 0029, third slice](0029-customer-access.md#third-slice-progress-photos).

## Consequences

The cost workload measured 10 D1 rows written and 1 R2 write per photo. For 25 workers taking two 150 KB photos a day, that is about 1.7 GB a year before backups, inside the R2 free storage for several years, if the company keeps that pace and no backup copies. Not yet built: thumbnails and derivatives, AVIF, an optional original, EXIF location stripping beyond what re-encoding removes, and photos outside work orders.

## Amendment: expense receipts share the budget and retention (proposed, 3 December 2026)

Expense receipt photos ([ADR 0036](0036-expense-receipts.md), proposed) are stored in the same private bucket under `receipts/`, count in this storage budget and follow this retention period, counted from the receipt's decision. This decision is otherwise unchanged.
