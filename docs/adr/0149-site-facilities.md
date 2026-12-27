# ADR 0149 — Toilets, washing place, canteen and first aid on a site

Status: accepted by the agent on 24 December 2026 for [BC80](../belgian-construction/bc80.md), which the project owner accepted that day ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)). Migration `0202_site_facilities.sql`. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

The sector agreement of joint committee 124 sets numbers of toilets, urinals, taps and showers and a canteen area by the workers present together, and asks for a written agreement with subcontractors. Nobody notices when the crew grows past a step, or when the only first-aider is on another site. The texts are on the ticket's page.

## Decision

- **Numbers are worked out in the browser** from the own people planned per day in the draft and the number of others the office typed. A step is a day with more people than on any planned day before it; a quieter week takes nothing away. With 9 planned and 6 others that is 15: 1 toilet and 2 urinals. One more from 3 March gives 2 toilets from that day.
- **Never a lower number.** With five people or fewer the numbers stay and the page says that another arrangement is very exceptional and to ask the occupational physician first (art. 30). It also says that toilets may replace urinals, one washbasin per four toilets or urinals (art. 27), one chemical toilet per ten people, only in addition on road works and large sites (art. 31), what a moving site may do (art. 30bis), and that changing rooms are required too (arts. 2, 14 and 15).
- **Showers** count only once the office answers that the work is of a kind art. 24 lists. Until then they stand there as a question.
- **No plan is "not counted"**, not zero. A company recorded under another committee sees that the royal decree of 25 January 2001 gives no numbers.
- **One card per site**: per item who provides it, from which day, and where the written agreement is kept. It can be copied from the site saved last. The agreement with a subcontractor is printed in the browser; the name typed for it is not stored.
- **First aid** joins the ready-to-start check as a question, `first-aid-open`, never a gap: on a Belgian site recorded as temporary or mobile where nobody planned that day holds a valid first-aid record; one without an end date answers for a year (Codex, art. I.5-9). A provider other than the company itself answers it, from its day.
- **Administrators only**, on every Belgian site and without a company choice: the card holds no personal data.
- **Retention:** the card goes with its site.

## Alternatives considered

- **Numbers without a card**, as the ticket's first slice. The question about first aid would then come back every day on a site where the main contractor has a first-aider.
- **A lower number for a small site.** Rejected: art. 30 gives none and asks for advice first.

## Consequences

Not built: supervisors reading the card, and facilities near a site. For a specialist: which level of first-aid training counts, whether a customer's own toilet is enough, and the reading of the two sector agreements, which have no reviewed proposition. The Dutch and French texts need a native speaker's review.

## Amendment, 24 December 2026

Changing rooms are a seventh item on the card (migration 0216; sector agreement of 10 March 2016, arts. 2, 14 and 15; [second check](../legal-review-2026-12-24/04-second-check.md), F11): who provides them, from which day and where the agreement is kept. The printed agreement takes them from the card. Flie counts no number for them, and the page says that they must be separate for men and women, with lockers.

## Amendment, 25 December 2026: a later plan that passes a step

For an active Belgian site with a card, the Overview names the first day in the coming 14 days on which the draft plans more people together than on its first planned day, when the sector agreement then asks for more toilets or urinals. Taps, showers and the canteen change with every few people and are left to the page. The server returns people per day and never a name; the browser counts, as on the page. A company recorded under another committee gets no line. The fourteen days are a choice of this agent. The line goes when that day has come: Flie doesn't know what was really placed.

Since 27 December 2026 the weekly office e-mail counts those sites too ([ADR 0137](0137-office-registers.md#amendment-27-december-2026-starters-and-toilets-in-the-weekly-e-mail)).

## Amendment, 26 December 2026: supervisors read the card

The site's supervisor today opens the same page from the site and reads who provides each item, from which day and where the agreement is kept. They change nothing. The people planned per day, the committee and another site's card are left out of their answer, because the draft plan and other sites are the office's. Another site is "not found". Still not built: facilities near a site.
