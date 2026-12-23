# Snag list at handover (BC19), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: snag list at handover (BC19), 3 December 2026** — Local only, synthetic data. The [first slice](../../adr/0040-snag-list.md) (migration 0049), accepted. `backend/test/domain/snags.test.ts`, `backend/test/worker/snags-api.test.ts`, `frontend/src/app/shared/snags.spec.ts`, `frontend/src/app/pages/site-snags.spec.ts`, `tests/e2e/snags.spec.ts` and the demo guide. `npm run check` was run six times while other worktrees ran their own checks on the same machine. In the last run every step passed except `e2e`, with 185 of 186 browser tests: `tests/e2e/official.spec.ts` (*an administrator registers a CIAW daily presence*) found two rows for Robin Worker because a test in another file had registered his arrival on the same server that day; the file passed 6 of 6 when run alone. The earlier runs failed on port clashes with other servers (`e2e:demo` on 8791, `smoke`), backend tests timing out at 5 s under load (`customer-privacy-api`, `materials-api`, `retention-records-api`, all passing in the other runs) and one failure of `tests/e2e/overview.spec.ts` (*a supervisor sees what needs attention*), whose worker closes the browser while the completed order may still be in the outbox; it passed 24 of 24 times when rerun alone. Totals from the last run: 322 backend unit tests, 663 in the Workers pool and 21 on Node.js; 436 frontend tests; 185 of 186 browser tests, 15 demo-guide tests; smoke 14 of 14, backup rehearsal 18 of 18, bootstrap 10 of 10, Node.js host 15 of 15. `check:bundle`: first download 300.00 kB of 300.00 kB (80.94 kB with Brotli), the main chunk unchanged at 288 785 bytes; Today's chunk grew from 97.64 to 100.28 kB and the shared lazy chunk from 63.91 to 83.99 kB.

| Check | Actual result |
|---|---|
| A worker on a site they are not assigned to today, another supervisor's site, another worker's snag: list, change, photo upload and photo read | Pass: 404 |
| A project's list as a supervisor | Pass: 403 |
| A replayed record with the same id and content; the same id with other content | Pass: 200 with the stored snag, nothing added; 409 `mutation-reused` |
| A replayed change with the same mutation id; a change against an old version; a change that does not apply to the state | Pass: the stored snag; 409 `stale-version`; 409 `invalid-transition` |
| A worker accepting; linking a work order as a worker | Pass: 403; 422 |
| An archived site; a photo on an accepted snag | Pass: 409 `site-archived`; 409 `snag-accepted` |
| Snag photos in the storage budget | Pass: counted with work-order photos |
| Retention: an accepted snag past the work-order period, with photos | Pass: snag, changes, photos, objects and audit events deleted before the work order it names |
| Export and erasure | Pass: snags recorded, changes and photos in the export; the person's snag photos and objects deleted, the snag kept |
| Browser: a worker records three snags offline (one for the roofer), they arrive on reconnect, a photo and **Mark fixed** lower the open count, the supervisor accepts on the site page and the handover list shows all three with their states; axe on Today and the site page | Pass on mobile and desktop chromium |
| Browser: a worker's request for another site's snags | Pass: 404 |
| Demo guide: Tom Wouters sees three snags at Rijwoning Brugge, one open for the roofer, one to accept and one accepted, and a handover list of three | Pass |
| First download with the new card and site section, after merging `main` | 299.88 kB of the 300 kB budget |
