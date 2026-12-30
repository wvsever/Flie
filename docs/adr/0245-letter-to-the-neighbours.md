# ADR 0245 — A letter to the neighbours beside a street permit

Status: accepted by the agent on 30 December 2026, within [BC103](../belgian-construction/bc103.md), which the owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal texts were read by an AI, not by a lawyer.

## Context

A contractor with a scaffold, crane or container in the street must often tell the neighbours some days before. The office writes the same letter each time, looks up the number of days, and does not notice that the letter became wrong when the start moved.

## Decision

- **A company choice, `neighbourLetters`, off by default.** It adds a page **Letters and parking signs** to a Belgian site with a street permit ([BC16](../belgian-construction/bc16.md)), shared with the signs of [ADR 0246](0246-parking-signs.md).
- **The office fills in** what is done, what the neighbours notice, whether the street closes completely, whom to call and the start. Flie takes the start from the first planned shift within the permit's days, and otherwise from the permit's first day. The letter is printed in Dutch or French, whatever the language of the screen.
- **The last day to deliver**, only where a rule was read: Ghent 5 days before the start, 10 before a full closure (conditions 2.6); Brussels three working days when an execution permit is needed and the day before when exempt (ordinance of 3 May 2018, art. 57), and a question while nobody answered which; Wallonia "before the start" without a day (decree of 30 April 2009, art. 30). Elsewhere: no rule read, look in the permit.
- **Ghent is read from the address**: a postcode of the city, or its name, on a site in Flanders or without a region. The page says that it read it there.
- **A moved start** gives one line on the Overview until a letter for the start planned now is delivered. The line goes when the plan moves back. Before the first delivery the line starts three days before the last day.
- **Personal data.** The contact's name and number and all other words are encrypted ([ADR 0153](0153-encrypted-personal-records.md), table `street_records`, migration 0349). Administrators only. Flie deletes a letter a set number of days after the permit's last day (`streetRecordDays`, 7 to 730, 90 by default), also when the choice is off. An administrator removes one letter or everything of a site at once; erasing a worker removes the letters that name them. The phone keeps none of it.
- **Nothing is sent and nothing is blocked.** The form asks for no names of residents.

## Consequences

- Without the installation's key the page says so and stores nothing; the public demo has no key and shows no letters.
- The Brussels letter does not replace the region's information panel, and art. 57 asks more than this letter holds; the page says to look in the permit.
- In Wallonia the duty lies with the client, and in Ghent with the permit holder.

Not built: the text for the board at the site, a countdown per region, and the letter for Ghent street works (regulation of 2021, art. 26, 7 calendar days).

Evidence: [EV-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba](../evidence/ev-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba.md).
