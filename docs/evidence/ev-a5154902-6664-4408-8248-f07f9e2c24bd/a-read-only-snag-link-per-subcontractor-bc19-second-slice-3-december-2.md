# A read-only snag link per subcontractor (BC19 second slice), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: a read-only snag link per subcontractor (BC19 second slice), 3 December 2026** — Local only, synthetic data. The [ADR 0040 amendment](../../adr/0040-snag-list.md#amendment-a-read-only-link-per-subcontractor-accepted-3-december-2026) (migration 0052), accepted. `backend/test/domain/snag-links.test.ts`, `backend/test/worker/snag-links-api.test.ts`, `frontend/src/app/shared/snags.spec.ts`, `tests/e2e/snags.spec.ts`, `tests/e2e/demo-guide.demo.ts` and the demo guide. `npm run check` passed every step except `e2e` in its first run: 192 of 196 browser tests passed, `tests/e2e/time.spec.ts` (*a worker starts with the site pending*) timed out on desktop chromium while the same test passed on mobile, and the three tests after it in that file did not run; the machine's load average was about 8 on 4 cores, with other worktrees running checks. The two files passed 14 of 14 alone, and a full `npm run e2e` then failed once in `tests/e2e/absences.spec.ts` (mobile, a timeout) and passed 196 of 196 on the next run. A second `npm run check` found a reflow failure on the site page (see the last row), fixed in this change; the third run passed every step, with 196 of 196 browser tests. Totals from the check runs: 345 backend unit tests, 708 in the Workers pool and 21 on Node.js; 471 frontend tests; 17 demo-guide tests; smoke 14 of 14, backup rehearsal 18 of 18, bootstrap 10 of 10, Node.js host 15 of 15. `check:bundle`: first download 299.98 kB of 300.00 kB before and after (81.03 kB with Brotli), the main chunk 288.76 kB before and after; the site page's chunk grew from 85.47 to 94.19 kB and Today's from 102.78 to 103.27 kB.

| Check | Actual result |
|---|---|
| Another company's snags, another site's snags, our own company's and unassigned snags on the link | Pass: never in the answer; only the link's company's snags on the link's site |
| Names of members and workers, the street address, the work order and other companies in the link's answer | Pass: none; each snag has only id, location, description, state, recordedAt, stateSince and photos |
| A wrong, implausible, revoked or expired token, and an archived site | Pass: 404 `link-unusable`, alike; a link works through its expiry date; failed openings are not counted |
| A replayed create with the same id and body; the same id with another body | Pass: 201 with the link and token null, one row; 409 `mutation-reused` |
| A company with no snags on the site, our own company, an expiry past or more than 90 days ahead, an empty note | Pass: 422 `no-snags`, `no-snags`, `past`, `too-far`, `required`; 90 days ahead accepted |
| Supervisors and employees on the list, create and revoke routes; no session | Pass: 404 on all three, nothing revoked; 401 |
| A public demo installation making a link | Pass: 403 `demo-disabled` |
| The opening counter | Pass: two openings counted with the last time; a session adds nothing to the answer |
| A photo through the link: the link's company's snag; another company's snag, another site's snag, an unknown id, a wrong token, after revoking, and a token in the address | Pass: 200 with `private, no-store`, not counted as an opening; 404 `link-unusable` for the others; 405 for GET |
| The token and its hash in the stored row and the audit event | Pass: only the hash stored; neither in `snag-link.created` |
| Rate limits | Pass: view and photo count against the sign-in limit per client address |
| Retention: links revoked or expired more than 30 days ago and links of a site archived long ago | Pass: deleted; a working link and one revoked two days ago kept |
| Print the handover list for one company (unit test) | Pass: companies listed once by name; the list filtered to one or kept whole |
| Browser: an administrator makes a link for the roofer on the site page, opens it without an account, sees only the roofer's snag with no names, address or button, and after revoking sees only that it no longer works; axe on the site page and the link's page | Pass on mobile and desktop chromium |
| Demo guide: Kevin Vermeulen sees the revoked link the roofer opened twice | Pass |
| First download | 299.98 kB of 300 kB, unchanged |
| Reflow at 320 CSS pixels in French of the site page once it has snags named to a company | Failed in a second `npm run check` (the page scrolled 221 px sideways): the first slice's per-snag "to be fixed by" select sized itself to the longest company name. Fixed by letting it shrink within its snag; the reflow and snag browser tests then passed 30 of 30 |

**Not yet evidenced** — Review of the interface wording by native speakers; real crews using it on site.
