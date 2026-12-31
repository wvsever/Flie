# Site power in the weekly office e-mail (BC112)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-3c5c631d-da7c-4c14-a0cd-99a1cb77fdd7

**Site power in the weekly office e-mail (BC112)**

**Owner** — Engineering

**Results, 31 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **Rules:** `site-power-dates.test.ts`: the server counts exactly the lines the Overview shows, over some 25,000 cards on four days (a leap day among them) in Flanders, in Wallonia and without a region.
- **Server:** `office-dates-api.test.ts`: the count in the e-mail, without a site's name; none for a connection on time, a claim that is too late, an archived site, or while the company does not keep the cards.
- **Turn of the year:** on 1 January 2027 fifteen older tests failed, because they expected dates of 2026 or took the year in UTC. The faults were in the tests; they no longer depend on the day. Browser tests that evening: 778 passed and 4 failed; those pass since. The demo walk: 31 passed and 1 failed; that one passes since.
- **Not covered:** a real mail provider; a native speaker's review of the Dutch and French texts; a lawyer's reading.
