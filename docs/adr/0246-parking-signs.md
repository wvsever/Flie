# ADR 0246 — Signs that keep parking places free

Status: accepted by the agent on 30 December 2026, within [BC123](../belgian-construction/bc123.md), which the owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal texts were read by an AI, not by a lawyer.

## Context

A lift or container cannot stand when the no-parking signs went up too late. [BC123](../belgian-construction/bc123.md) asks for the hour by which they must stand, one photo, and a reminder to take them away, for Ghent only.

## Decision

- **A company choice, `parkingSigns`, off by default.** The signs stand on the page of [ADR 0245](0245-letter-to-the-neighbours.md), for administrators and the site's supervisors, also without a signal.
- **"Signs up by" with day and hour.** In Ghent 48 hours before the start (conditions 2.1); in another town the office types the hours of its permit. The hours are counted by the clock on the wall. Ghent lets signs be placed between 9:00 and 16:00 only, unless the permit says otherwise (conditions 2.5), so the page and the reminder use the last such moment before that hour. Signs recorded later than the 48 hours give "ask the city whether the ban counts".
- **Ghent changes this on 1 January 2027.** The city's page of 16 December 2026 ([stad.gent](https://stad.gent/nl/ondernemen/nieuws-evenementen/werken-uitvoeren-gent-dit-verandert-er-vanaf-januari-2027)) says that for permits that start from that day the city places the E1 and E3 signs itself, except for utility and infrastructure works. The page shows this at such a permit and asks to record signs only when the permit says that the company places them. The 48 hours stay for those. The ticket's own example (4 March 2027) therefore holds only for a company that still places the signs.
- **A link to the city's form** for the number plates of cars already there, sent when the signs are placed; for utility and infrastructure works at the latest 48 hours before (regulation of 2021, art. 34). Flie keeps no list of plates.
- **A photo of the signs** can show a number plate. It is encrypted like the photos of [ADR 0151](0151-signs-around-the-work.md), and goes with its record after `streetRecordDays`.
- **The Overview** asks to put the signs up from the day before the last hour, and to take them away once the permit is over.

## Consequences

- Flie cannot see from a permit whether it reserves parking places, so nothing shows until somebody records signs.
- Whether the general conditions of Ghent themselves changed for 2027 could not be read on 30 December 2026.
- The clock on the wall is one hour off the 48 hours in the night that summer time starts or ends.

A second AI review of 30 December 2026 compared the rules with the official texts; what it found is corrected here. It was no lawyer's review.

Not built: the rules of other cities, and any count of days for the tow or its cost.

Evidence: [EV-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba](../evidence/ev-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba.md).
