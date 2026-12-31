# Tachographs in the weekly office e-mail (BC119)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-cf5dfef4-9d36-4e76-885f-fda02b8e33bc

**Tachographs in the weekly office e-mail (BC119)**

**Owner** — Engineering

**Results, 31 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **Rules:** `tachograph-dates.test.ts`: the server counts a vehicle and a driver's card exactly when the Overview does, over 7,392 vehicle records on four days (the end of a month, a leap day) and 2,304 cards.
- **Server:** `office-dates-api.test.ts`: both counts in the e-mail, without a vehicle or a driver; no archived vehicle, none without a tachograph that must be used; no card without the installation's key or while the list is off.
- **Not covered:** a real mail provider; a native speaker's review of the Dutch and French texts; a lawyer's reading.
