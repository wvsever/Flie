# F2 work-order photos, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: F2 work-order photos, 29 November 2026** — Commit `46b5f53afbe8238e8460f72fd46b572ea2c320c3`. `npm run check`: pass, with 353 backend tests (6 of them for photos), 85 Angular tests (4 of them for the photo queue), the cost workload, 62 Playwright tests (2 of them for photos) and 14 of 14 smoke checks.

- **Access:**
  - Administrators, the site's supervisor and the assignee can list and open the photo.
  - A worker not on the order gets 404 for the list and the image.
  - Anonymous callers get 401.
  - The photo cannot be reached through another order's path.
  - Only the assignee may upload (the supervisor gets 403), only while the order is in progress (409 `not-in-progress`).
  - A cross-site upload is refused (403).
- **Content:**
  - JPEG bytes declared as PNG, SVG, plain text and an empty body get 422; a body over 2 MiB gets 413.
  - No record is created for any refused upload.
  - The 21st photo on an order is refused (`too-many-photos`).
  - The stored object key is random and does not contain the order ID; the SHA-256 is recorded.
- **Replays and interruptions:**
  - The same upload again gives 200 with `replayed: true`; the same ID with other bytes is `mutation-reused`, and one record remains.
  - With R2 failing, the upload left a hidden reservation; the retry finished it.
  - A reservation abandoned two days earlier was swept, with its object, on the next upload.
- **Device queue:** network failures wait and refusals are marked for the worker. The queue refuses the 11th photo and anything over 20 MB, and one member's waiting photos are invisible to another member on the same device.
- **Browser:** Robin added a real PNG while offline. It was resized and kept as "waiting", uploaded after reconnecting, and the supervisor opened it on the site page; the decoded image width was checked. Axe found no violations.
- **Bug found by the browser test:** Angular 22's default fetch backend throws when asked for upload progress, so every upload failed until the queue switched to XMLHttpRequest. The unit tests had replaced the HTTP layer, so only the browser test caught it.
- **Cost:** with one work order per worker and two 150 KB photos each per day, the week made 250 R2 writes (Class A) and stored 38.4 MB, about 1.7 GB a year before backups. An upload wrote 10 D1 rows and read at most 20. Daily writes peaked at 2.13 % of the free allowance, on Monday with work-order setup.

**CI for F2** — Run 27 at `5769322252373c129259b4c00f055b21820f6713` (https://github.com/wvsever/Flie/actions/runs/46324649651): **success**.
