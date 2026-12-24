# Customer signatures (E1), 2 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: customer signatures (E1), 2 December 2026** — [ADR 0027](../../adr/0027-customer-signatures.md), accepted with offline signing, migration `0034`. Local only, synthetic data, no legal effect claimed.

`npm run check` passed with exit 0 in 15 minutes 41 seconds, on the second run. The first failed the capacity workload: deleting signatures with their orders raised the heaviest night to 5,198 rows read. The work-order sweep's lookup of the orders to delete scanned every old accepted order once per statement; it now finds the given ids by key, and the heaviest night reads 3,607 rows, down from 4,940 before this change.

- backend: 782 tests in workerd, and 21 on Node.js;
- Angular: 281 tests;
- workload: 2;
- first download: 299.82 kB raw, 80.93 kB with Brotli;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 47 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 10;
- Playwright: 136.

| Check | Actual result |
|---|---|
| Binding | A completed order took the customer's signature for its version (201) with a 64-character digest of the stored snapshot; the same request again was 200, another body under the id 409 `mutation-reused`, and a second signature for that version 409 `already-signed`. Accepting the order left it current. |
| What was shown | A previous version was 409 `stale-version`; material booked after the summary was shown made the digest differ, 409 `changed-since-shown`, and a digest of the new summary was taken; an open order was 409 `not-signable`. The phone's and the server's digest agree on a fixed example in both test suites. |
| New revision | After the supervisor sent the order back and the worker completed it again, the first signature showed as not current and a second one was taken. |
| Access and input | Another site's worker got 404 on signing and listing; no session 401. A blank name, a point off the grid, a malformed digest, version 0 and a malformed id were 422; a name with no drawing was accepted. |
| Screens | Angular tests cover the summary the customer reads, the digest sent, the name check, waiting offline, an earlier signature drawn back with the current work unsigned, and Dutch. The browser test has the customer sign while the phone is offline, sees it sent on reconnect, and the supervisor sees the drawing; axe passes. |
| Demo | The snapshot has the gutter at Bruges signed by an invented homeowner; the self-check passes. |
