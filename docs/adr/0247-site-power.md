# ADR 0247 — The temporary electricity connection of a site

Status: accepted by the agent on 30 December 2026, within [BC112](../belgian-construction/bc112.md), which the owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal texts were read by an AI, not by a lawyer.

## Context

A contractor asks for a site connection, has the installation checked and ends the connection afterwards. In Flanders a late connection gives a right to money that is lost after 30 days. The ticket asked to read first whether the agreed day decides.

## What was read

- **Flemish Energy Decree, art. 4.1.11/3** (`flemish-energy-decree-2009`): an amount per day by which the connection comes after the prescribed term or the term "die in onderling overleg werd afgesproken". EUR 25 for a simple connection of a dwelling, EUR 100 after a detailed study, EUR 50 for another simple or temporary one; nothing when the operator proves that it could not prevent the delay. The contract can deviate, and these are base amounts: they follow the health index every year since 1 January 2015 (art. 4.1.11/2).
- **Energy Decision, art. 3.1.43, § 1** (`flemish-energy-decree-2010`): the claim is made within 30 calendar days after the connection and names the quote or invoice.
- **Technical regulation for electricity distribution**, consolidated text of the Flemish regulator in force on 29 July 2026 ([page](https://www.vlaamsenutsregulator.be/elektriciteit-en-aardgas/netbeheer/technische-reglementen); art. 2.2.39): 15 working days after payment for a simple connection, 15 working days after approval of the quote for a temporary one (§ 2), 18 weeks after a study, and an execution day agreed with the applicant. The file's metadata names a member of staff, so it is not in the source archive; it is listed in `docs/legal-acquisition-2026-12-30.json`.
- **Electrical rules, Book 1, 6.4.7.2 and 6.5.2** (`electrical-installations-book-1-v07-2026`): a check before use, and every year for a temporary installation.

So the agreed day decides when there is one, and the card counts from that day only.

## Decision

- **A company choice, `sitePower`, off by default**, on Belgian sites. Cards per site (table `site_power_cards`, migration 0350): kind, number of the quote, the days asked, agreed, connected, checked, claimed, end asked and ended, and where the report is.
- **In Flanders** a card with an agreed day before the connection shows the days late, the last day to claim (30 days after the connection) and the decree's base amount per day, with the note that the indexed amount is higher. Flie does not index it, because no saved text holds the index figures, and adds up no total, because the operator can show that it owes nothing. Without an agreed day a connected card asks for that day and names the last day to claim. No amount and no claim day in another region, or while the region is unknown.
- **The ready-to-start check** ([BC11](../belgian-construction/bc11.md)) names a connection that has not ended and has no check in the past year, as a question and not as a gap. It also asks before the connection is there, since the check comes before use.
- **Closing a site** names a connection that has not ended ([ADR 0216](0216-open-before-archiving.md)).
- **Administrators record, the site's supervisors read.** No person has a field. The cards go with the site.

## Consequences

- The legal term without an agreed day is not worked out: it depends on the day of payment and on working days, and the card does not ask for them.
- No Overview line at first; see the second amendment of 31 December 2026 below.
- Whether the contractor is the "applicant" of the decree and the "network user" of the decision at once was not settled; the page says that this is an AI's reading.
- A site board, site cables or a generator need the check also when the power comes from the customer; only tools plugged into the customer's socket need no card.

A second AI review of 30 December 2026 compared the rules with the official texts; what it found is corrected here. It was no lawyer's review.

Not built: water connections (see the last amendment), and the Walloon and Brussels rules (the letter to claim: amendment below).

Evidence: [EV-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba](../evidence/ev-abab8c8f-5fde-43af-b0d3-a7c6fecd8bba.md).

## Amendment, 31 December 2026: the letter to claim

Accepted by the agent. While a claim can still be made, administrators see a letter on the card, to print:

- It names what the Energy Decision asks (art. 3.1.43, § 1: the number of the accepted quote or the invoice), the place, the agreed day and the day of the connection. It names no total and no amount, because Flie does not store the index figures. What Flie does not know, such as the operator's name and the account number, is left to fill in.
- **In Dutch only.** The compensation is Flemish; the screen around it follows the reader's language.
- **After the day of the claim** the card shows the last day of the operator's 60 days: to pay a complete claim that it accepts, or to say in writing what is missing (§ 4). Flie does not know whether the operator answered, so the note stays until the connection has ended.

Flie sends nothing and stores no letter. No migration and no new choice.

Evidence: [EV-ecf547f2-6a56-4dba-8be5-fbf78ef1ac77](../evidence/ev-ecf547f2-6a56-4dba-8be5-fbf78ef1ac77.md).

## Second amendment, 31 December 2026: the Overview

Accepted by the agent. While `sitePower` is on, administrators see on the Overview, with a link to the site's card:

- **A late connection in Flanders** until the last day to claim, also when the connection has ended since. After that day the right is lost, which is why it no longer waits on the site's page alone. A card without an agreed day gives no line, because Flie cannot tell whether it was late.
- **The yearly check** of a connection that has not ended, from thirty days before its day and until a new check is recorded. The thirty days are the agent's choice. A card without any check stays a question of the ready-to-start check.

`GET /street-reminders` gives the cards under `power`, so the Overview makes no extra request. No migration and no new choice.

Evidence: [EV-6898ca11-6c97-4f31-86c6-d0e7e1cd012c](../evidence/ev-6898ca11-6c97-4f31-86c6-d0e7e1cd012c.md).

## Third amendment, 31 December 2026: the weekly office e-mail

Accepted by the agent. While `sitePower` and `officeMail` are on, the weekly e-mail counts what the Overview names: late connections in Flanders that can still be claimed for, and yearly checks within thirty days or past. One number, never a site. The rules stand a second time on the server (`site-power-dates.ts`), because the nightly run has no browser; a test compares the two. No migration and no new choice.

Evidence: [EV-3c5c631d-da7c-4c14-a0cd-99a1cb77fdd7](../evidence/ev-3c5c631d-da7c-4c14-a0cd-99a1cb77fdd7.md).

## Fourth amendment, 1 January 2027: water

Accepted by the agent. A site's temporary water connection is forgotten as easily as its power, and a meter that stays costs money every month. Migration `0369` adds `supply` (electricity or water) to `site_power_cards`; the cards so far are electricity.

- **The same card and the same company choice**, now called *Site power and water*: the number of the quote, the days asked, agreed, connected, end asked and ended.
- **No kind, check, report or claim for water.** They follow from electricity rules, and nothing was read about water connections. The server refuses them on a water card, and the ready-to-start check, the Overview and the weekly e-mail leave water out.
- **While it runs** the card says that it has not ended. Closing the site or its project names it, as for power ([ADR 0216](0216-open-before-archiving.md)).
- **Rollback.** An older Worker reads a water card as electricity without a check, so it asks one question too many.
- No personal data and no new route.

Evidence: [EV-5844ce21-c132-4505-8f71-a7c7b1c22ea4](../evidence/ev-5844ce21-c132-4505-8f71-a7c7b1c22ea4.md).
