# A copy of the signed work for the customer (E1), 2 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: a copy of the signed work for the customer (E1), 2 December 2026** — [ADR 0027 amendment](../../adr/0027-customer-signatures.md#amendment-a-copy-for-the-customer-2-december-2026), accepted on 3 December 2026. Local only, synthetic data, nothing stored or sent.

`npm run check` passed with exit 0 in 6 minutes 29 seconds (the check now runs its stages in parallel): 783 backend tests in workerd and 21 on Node.js, 285 Angular tests, workload 2, a first download of 299.61 kB raw and 80.91 kB with Brotli, smoke 14/14, backup 18/18 over 47 tables, bootstrap 10/10, Node host 15/15, 10 demo browser tests and 140 Playwright tests. Merging main before it, two tests failed once under the parallel load: the signature spec now waits for its asynchronous digest, and a signature waiting on the phone is now sent again a few times after reconnecting, as material bookings are; the signing browser test then passed three runs in a row.

| Check | Actual result |
|---|---|
| Copy | For the signature that covers the current work, **Copy for the customer** shows the company, site, title, completion note, material in its booked spelling, the signer and time, the version, the digest and that Flie makes no claim about legal effect. An earlier version offers no copy. |
| Print | **Print or save as PDF** marks the page so only the copy prints, calls the browser's print dialog, and removes the mark after printing. |
| Browser | The supervisor opens the copy of the order the customer signed offline; axe passes. |
