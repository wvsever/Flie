# ADR 0075 — Dust rules on Flemish sites (BC39)

Status: **accepted by the project owner on 23 December 2026** ([D-4a08e122-f78b-4614-8c07-c063a3cdf607](../decisions-details.md#d-4a08e122-f78b-4614-8c07-c063a3cdf607)): shown to the office and to supervisors. Built locally with synthetic data; nothing is deployed and there is no migration. It is the first regional rule of ticket [BC39](../belgian-construction-plan.md#ticket-bc39) and follows [D-9adaa761-e128-4acb-9d71-4ce982a5802a](../decisions-details.md#d-9adaa761-e128-4acb-9d71-4ce982a5802a): one regional rule at a time, as dated advice that blocks nothing. This is an AI reading of the saved text, not legal advice, and no specialist has validated it.

## Context

Chapter 6.12 of VLAREM II (Flemish government decree of 1 June 1995) limits dust from building, demolition and infrastructure works. Read in `flemish-vlarem-ii-1995-codex-2026-12-13`:

- **Scope.** All building, demolition and infrastructure works in the open air carried out by a contractor (art. 6.12.1).
- **Dates.** The decree of 18 March 2016, art. 168, inserted the chapter; it is in force since 5 September 2016. The duties bind since 1 January 2017 (art. 6.12.8). The saved text shows no first day for art. 6.12.5 itself; art. 6.12.8 covers it.
- **Duties.** As little dust as possible (6.12.2); at least one of four measures for dusty work, except where the works last less than a day in total (6.12.3); misting or wetting during demolition in dry weather or visible dust, except for demolition of less than a day (6.12.4); maintained equipment and filters (6.12.5); speed limits (6.12.6); procedures and instructions with the relevant points of annex 6.12 (6.12.7).

A supervisor applies these on site, so advice that only the office sees would miss its reader.

## Decision

- **A card on the site page**, "Dust on site (Flanders)", for administrators and the site's supervisors. The four measures are visible at once; the other duties open below them, each with its article.
- **Only for an active site recorded in Flanders.** A site in another region, or with no recorded region, shows nothing.
- **Nothing to fill in.** Flie does not know whether the works are in the open air or how long they last, so the card states the scope and the exceptions and draws no conclusion. It stores nothing, sends nothing and blocks nothing.
- **A source line** names the chapter, the day the duties began to bind, the day it was read, and that no specialist validated it.
- **The obligation inventory** gains a row for it, as advice (version 3).

## Consequences

The card is static text loaded with the site page, so it needs no request and the first download does not grow. When the chapter changes, the text, its reading date and the inventory row change with a release.

The Dutch text paraphrases the decree and the French is Flie's own translation; both need a native speaker's review.

Not built: a record of the measures taken or of the instructions given, the points of annex 6.12 themselves, the Brussels and Walloon rules, and the other parts of BC39. Each further regional rule needs its own saved text, ADR and acceptance by the owner.

**Since 23 December 2026**, [ADR 0093](0093-regional-rules-as-choices.md): the company's administrator can switch this card off, and a further rule becomes a company choice instead of needing the owner's separate acceptance.

## Alternatives considered

- **Administrators only.** Offered to the owner, who chose both.
- **A checklist to tick.** It would record who did what on site and suggest a compliance Flie cannot judge.
- **A rule in the compliance engine.** The engine decides required or not applicable from recorded facts, and the facts this chapter turns on are not recorded.
