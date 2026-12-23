# E-mailing the customer's copy (E1), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: e-mailing the customer's copy (E1), 3 December 2026** — [ADR 0028](../../adr/0028-customer-copy-by-email.md), accepted, migration `0035`. Local only, synthetic data, a mock provider; nothing was sent to Resend or any real address.

`npm run check` passed with exit 0 in 7 minutes 1 second, after a first run failed only on formatting: 792 backend tests in workerd and 21 on Node.js, 297 Angular tests, workload 2, a first download of 299.19 kB raw and 80.81 kB with Brotli, smoke 14/14, backup 18/18 over 48 tables, bootstrap 10/10, Node host 15/15, 10 demo browser tests and 142 Playwright tests.

| Check | Actual result |
|---|---|
| Address | A signature kept ` Ann.Peeters@Example.Invalid ` as `ann.peeters@example.invalid`, and the next order at the same site suggested it; a malformed address was 422, and the page words it before sending. |
| Server send | Without a provider, 409 `mail-not-configured`; with the mock, 201 `sent` with the provider and message id recorded, and the same id again 200 with nothing sent. The audit event holds no address. A refused address was recorded as `failed` with `rejected`; no address was 409 `no-email`; a signature for an earlier completion 409 `not-current`; another site's worker and an unknown signature 404. With `DEMO_MODE` set and a provider configured, 403 and nothing recorded. |
| Resend adapter | Against a fake fetch: `POST https://api.resend.com/emails` with the bearer key, a `flie/` User-Agent, the send id as `Idempotency-Key` and the drawing as a base64 SVG attachment; 401 and 403 read as `unauthorized`, 422 `rejected`, 429 `rate-limited`, 503 and a network error `unavailable`, without throwing. |
| Message | English, Dutch and French texts say what was signed, by whom and when (2 December 2026 at 15:30, Brussels time), with the fingerprint and no claim of legal effect. |
| Screens | The signing screen suggests the last address and sends the corrected one; the copy's **E-mail from my phone** opens `mailto:` with the address, subject and summary; **E-mail from the company** shows only with a provider and an address, and shows a recorded failure in words. The browser test fills in an address and finds the `mailto:` link, with no company button on an installation without a provider. |
