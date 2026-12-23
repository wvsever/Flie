# Search in long site lists (U1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: search in long site lists (U1), 30 November 2026** — Today's site chooser shows a search field when it lists more than eight sites. Tested with a synthetic list of 40 sites, two of them spelled "Chaussée" and "CHAUSSEE".

- **Unit tests** (`site-search.spec.ts`, 4 tests; `time-card.spec.ts`, 5 new tests):
  - "chaussee" and "CHAUSSÉE" find both spellings; every word must match, in any order;
  - eight sites or fewer show no field;
  - with no match, the planned sites, the selected site and **Not known yet, choose later** stay listed, and the chosen site can still be confirmed;
  - the field is empty again the next time the chooser opens;
  - with the site list request failing, the search runs on the list cached on the device.
- **Browser tests** (`tests/e2e/site-search.spec.ts`, 3 tests on mobile and desktop Chromium, the 40 sites served by the test):
  - typing narrows the list and the polite live region reads "Other sites matching: 2 of 40", or "No other site matches …"; Axe found no violations with the field open;
  - after a reload with the site list request cut off, the search still finds the site from the cached list;
  - by keyboard: Tab reaches the labelled field with a visible focus ring, Enter in it does nothing, Tab enters the radio group, the arrow keys reach the match, and **Use this site** returns focus to the state line.
- **Scope:** the search matches site names only. Addresses of sites the worker is not planned on stay access-controlled and are not sent to the phone ([ADR 0005](../../adr/0005-worksite-access-and-effective-dates.md)), so the task's address search is limited to what the worker can already see.
- **Bundle size:** the initial total is 298.21 kB, under the 300 kB budget (298.10 kB before).
- **Full check:** `npm run check` passed with 439 backend tests, 103 Angular tests, 14 smoke checks, 17 backup rehearsal checks, 10 bootstrap checks and 100 Playwright tests.
- **Not proven:** screen-reader output for the announced count, and typing on physical phones.
