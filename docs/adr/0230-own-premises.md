# ADR 0230 — The company's own yards and buildings

Status: accepted by the agent on 30 December 2026, within [BC100](../belgian-construction/bc100.md), which the project owner accepted (relayed to the agent on 30 December 2026). Built locally with synthetic data; nothing is deployed. The limits rest on an AI reading of the saved texts; a second AI reading on 30 December 2026 corrected them; no lawyer checked them.

## Context

In Flanders three vans at the yard, 100 kg of diesel or 300 litres of gas bottles already reach class 3 of the list of installations. Nobody links buying a van or a bigger tank to that list, and tank checks, separator checks and declarations come back after years.

## Decision

- **Two plain registers** ([ADR 0137](0137-office-registers.md)), migration 0334: `own_premises` (a name, the region, the company paper with the notification, and typed counts) and `premise_checks` (what comes back, last done, next day).
- **Administrators only, and no company choice.** The page is empty and silent until somebody adds a place.
- **An empty count is "not known"**, never zero. Diesel without an answer about the flame symbol is not known either.
- **Limits only for Flanders**, from VLAREM II, annex 1, version of 3 November 2026: vehicles and trailers (15.1), diesel, gas oil and heating oil with the flame symbol (17.3.2.1.1), gas bottles (17.1.2.1), small packs (17.4), compressors and cooling (16.3.2). Beside each count stand the first limit, the class and the article.
- **Flie sends people to somebody who can answer.** At a limit: "ask the municipality or your environment adviser". The page never says that a notification is needed or not, and blocks nothing.
- **Woodworking power (19.3)** reaches class 3 at 5 kW. Class 2 starts above 100 kW, or above 200 kW when the whole place lies in an industrial area; Flie does not ask about the area and says both. The rubric leaves out wood processing linked to the building or demolition work itself; the hint says so.
- **Brussels and Wallonia get no limits**, only typed dates: their lists are not saved.
- **Excavators, loaders and forklifts count as vehicles**: the general definitions (art. 1.1.2) take in all mobile work equipment, and 15.1 leaves out only passenger cars, mopeds and motorcycles.
- **Next days are typed** from the certificate or permit. Flie fills in an empty one in two cases: a Walloon declaration ten years later (decree of 11 March 1999, art. 11) and fire equipment a year later ([ADR 0233](0233-fire-file.md)).
- **A reminder 30 days ahead** on the Overview, in the weekly e-mail and beside the office year. Of what was done, only the latest per kind and name counts; a place the company left asks for nothing. The rule stands in SQL and in the browser, and a test compares the two.

## Personal data

None asked for. The forms ask not to type names. The audit names the region, kind and days, never the typed name.

## Retention

A place the company left goes under ended-record retention with all its lines. A check goes once it is older than the cutoff and a later one of its kind and name exists.

## Consequences

- At most 100 places and 2,000 checks.
- A changed list of installations needs a new reading: the limits are constants in `premise-rules.ts`.
- A Worker rolled back to the previous version ignores the tables.

Not built: counting vehicles from the vehicle list (Flie does not know where each stands; the page only shows how many are active), the other lines of the list, and the soil survey for old yards due before 31 January 2027, which the page names only as a question before closing a workshop.

## Alternatives considered

- **Saying which class applies.** The list has exceptions Flie does not ask about, so a verdict could be wrong.
- **A company choice.** The page does nothing until it is used, so a switch would add a step and protect nobody.
