# Crew messages in each worker's language (BC20), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: crew messages in each worker's language (BC20), 3 December 2026** — Local only, synthetic data. The [first slice](../../adr/0034-crew-messages.md) (migration 0044). `backend/test/worker/crew-messages-api.test.ts`, `tests/e2e/crew-messages.spec.ts` and the demo guide. `npm run check` after merging `main`: pass in 456.1 s, with 967 backend tests in the Workers pool, 21 on Node.js, 168 browser tests and 14 demo-guide tests.

| Check | Actual result |
|---|---|
| Sending as a worker; listing or sending for another supervisor's site | Pass: 403; 404 |
| A replayed send with the same id and content; the same id with other content | Pass: 200 with the stored message, nothing added; 409 `mutation-reused` |
| A body over 1,000 characters, a sixth version, a repeated or unknown language, a day other than today or tomorrow | Pass: 422 on the field |
| A 21st message on a site and day; a site with no crew that day; an archived site | Pass: 409 `too-many-messages`, `no-crew`, `site-archived` |
| Another worker's message id, read or confirmed | Pass: 404 |
| A confirmation in a language with no version; a second confirmation | Pass: 422 `not-a-version`; the first is kept |
| Export of received and sent messages; erasure of one recipient | Pass: both sections; the person's recipient rows removed, the message kept for the others |
| Retention of messages over the plan window, run twice | Pass: audit, recipients, versions and messages deleted in order; the foreign-key check is empty |
| Browser: a supervisor sends in Dutch with a French version, a worker reads and confirms in French, the confirm button disabled offline, axe on Today and the site page | Pass on mobile and desktop chromium |
| Demo guide: a worker reads in French and a Polish setting falls back to the original; the supervisor sees "1 van 2 bevestigd" | Pass |
