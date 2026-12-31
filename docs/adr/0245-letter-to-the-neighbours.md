# ADR 0245 — A letter to the neighbours beside a street permit

Status: accepted by the agent on 30 December 2026, within [BC103](../belgian-construction/bc103.md), which the owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal texts were read by an AI, not by a lawyer.

## Context

A contractor with a scaffold, crane or container in the street must often tell the neighbours some days before. The office writes the same letter each time, looks up the number of days, and does not notice that the letter became wrong when the start moved.

## Decision

- **A company choice, `neighbourLetters`, off by default.** It adds a page **Letters and parking signs** to a Belgian site with a street permit ([BC16](../belgian-construction/bc16.md)), shared with the signs of [ADR 0246](0246-parking-signs.md).
- **The office fills in** what is done, what the neighbours notice, whether the street closes completely, whom to call and the start. Flie takes the start from the first planned shift within the permit's days, and otherwise from the permit's first day. The letter is printed in Dutch or French, whatever the language of the screen.
- **The last day to deliver**, only where a rule was read: Ghent 5 days before the start, 10 before a closure for traffic (conditions 2.6), and 7 for utility and infrastructure works in the street (regulation of 2021, art. 26), all in calendar days; Brussels three working days when an execution permit is needed and the day before when exempt (ordinance of 3 May 2018, art. 57), and a question while nobody answered which; Wallonia "before the start" without a day (decree of 30 April 2009, art. 30). Elsewhere: no rule read, look in the permit.
- **Ghent is read from the address**: a postcode of the city, or its name when the address has no postcode, on a site in Flanders or without a region. The page says that it read it there.
- **A moved start** gives one line on the Overview until a letter for the start planned now is delivered. The line goes when the plan moves back. Before the first delivery the line starts three days before the last day.
- **Personal data.** The contact's name and number and all other words are encrypted ([ADR 0153](0153-encrypted-personal-records.md), table `street_records`, migration 0349). Administrators only. Flie deletes a letter a set number of days after the permit's last day (`streetRecordDays`, 7 to 730, 90 by default), also when the choice is off. An administrator removes one letter or everything of a site at once; erasing a worker removes the letters that name them. The phone keeps none of it.
- **Nothing is sent and nothing is blocked.** The form asks for no names of residents.

## Consequences

- Without the installation's key the page says so and stores nothing; the public demo has no key and shows no letters.
- Brussels: the information panels must stand by that day, and a letter is needed only when the permit asks for one, in the area it names (art. 57; decree of 4 April 2019, arts. 27 and 28). The page lists what art. 57 asks and this letter lacks. Works that need programming (ten days), urgent works (the first working day after) and very small works are named or left to the permit, not worked out.
- Ghent asks the duration in the letter and a copy for shops; the page says so when the end is missing.
- In Wallonia the duty lies with the client, or the coordinator for coordinated works, and in Ghent with the permit holder.

Not built: a countdown per region.

A second AI review of 30 December 2026 compared the rules with the official texts; what it found is corrected here. It was no lawyer's review.

Evidence: [EV-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba](../evidence/ev-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba.md).

## Amendment: the text for the board at the site (31 December 2026)

Accepted by the agent, within [BC103](../belgian-construction/bc103.md). Page only: no migration, no new data.

- **Each letter also gives a text to print for the board,** in Dutch or French: the works, the days, the hindrance, a closure, the company with its address, and the telephone number of the letter.
- **Nobody's name is on it.** Everybody who passes reads the board, and the rules that were read ask for the company's details.
- **The address comes from the invoice details,** asked only when the text is opened, and can be changed. The client's name can be typed. Neither is saved.
- **What was read** (AI reading; no lawyer checked it): in Ghent the company that does the works puts its name, address and telephone number on the fence, or elsewhere on the site without a fence (police regulation of 3 December 1991 on works, art. 9); in Brussels works with an execution permit need the region's own panels with a sheet from its system (decree of 4 April 2019, art. 27 and annex 5), which this text does not replace; in Wallonia a notice during the works names the client or the operator of the cables (decree of 30 April 2009, art. 30). Elsewhere the page says that no rule was read.

Evidence: [EV-7d2c0cf3-12e6-477a-9550-f4ec31df2874](../evidence/ev-7d2c0cf3-12e6-477a-9550-f4ec31df2874.md).
