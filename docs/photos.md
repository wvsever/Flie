# Photo pipeline

## Client-side compression
Use native image decode and Canvas/OffscreenCanvas as supported; move expensive processing off the main thread where feasible. Handle orientation and unsupported HEIC gracefully (offer compatible capture or a vetted decoder). Check actual encoded MIME type: unsupported WebP export may silently return PNG. Limit decoded pixels and input bytes to avoid exhausting mobile memory. Strip metadata from derived photos through re-encoding; retain original only where justified, noting possible EXIF privacy implications.

| Mode | Longest edge | Approximate target |
|---|---:|---:|
| Thumbnail | 320 px | 8–15 KB |
| Economy | 1280 px | 60–100 KB |
| Standard | 1920 px | 100–200 KB |
| High detail | 2560 px | 300–600 KB |
| Original | Unchanged | Original size |

Targets are not guarantees. Do not enforce tiny output at the expense of readable electrical labels or evidence. Preserve aspect ratio; no upscaling. Select WebP quality adaptively within a tested quality floor. Use native browser AVIF encoding only when supported and benchmarks justify it. Offer preview and high-detail/original mode. Never misrepresent a transformed photo as original evidence.

## Upload flow
1. Local capture/selection and compression; store pending blob in bounded IndexedDB if offline.
2. Request server-side upload reservation; authorize the user and site and check expected MIME/size.
3. Issue short-lived restricted R2 presigned PUT for specific random object key (or stream through Worker). Do not expose bucket keys or make bucket public. Configure narrow CORS for direct upload. Signed headers and post-upload verification; do not rely on a presigned URL alone to enforce byte limits.
4. Client uploads bytes and finalizes with reservation ID. Backend checks existence, ownership, actual size/type and integrity as supported; validate content independently of supplied metadata. Use trusted hash computation when required, not client hash alone.
5. Mark attachment available only after validation; authorized thumbnail/download routes. Expire abandoned reservations and purge orphan/quarantined objects. Use separate original/derived keys and record provenance.

Test permission failures, retries, expiry, duplicate finalization, browser memory, image orientation, unsupported formats, poor connections, partial uploads and deletion. Never allow unauthenticated public file access.

## Capacity example
20 employees × 5 photos × 220 working days × 150 KB ≈ 3.3 GB/year before thumbnails, originals and backups. R2 Standard currently offers 10 GB-month of storage free; check https://developers.cloudflare.com/r2/pricing/ before deployment. Quotas/charges apply account-wide and usage varies. Configure monitoring and retention based on genuine business and legal needs.

## Expense receipts
Receipt photos ([ADR 0037](adr/0037-expense-receipts.md)) follow the same pipeline: resized on the phone, type checked from the bytes (at most 2 MiB), stored as private objects under a random `receipts/` key and served only after the server checks who asks. They are sent together with the receipt's details as one multipart request through the outbox, so an offline receipt waits on the phone with its photo. Their bytes count in the same storage budget. A decided receipt is deleted with its photo under a retention setting of its own, not the photo period: whole years under **Settings → Record retention**, seven by default, after 31 December of that many years after the year it was decided ([ADR 0037 amendment](adr/0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026)). A waiting receipt is not deleted by age.

## Delivery notes
Photos of delivery notes ([ADR 0086](adr/0086-purchases-and-deliveries.md)) follow the receipt pipeline: resized on the phone, checked from the bytes, sent with the delivery in one request through the outbox, stored as private objects under a random `deliveries/` key and counted in the storage budget. The office and whoever recorded the delivery can open one. They are deleted with their order under the receipt retention period, or when the person who took them is erased.
