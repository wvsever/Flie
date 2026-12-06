# ADR 0048 — A site's country and the A1 question for own crews abroad

Status: accepted by the agent on 6 December 2026 for the first slice of ticket [BC28](../belgian-construction-plan.md#ticket-bc28), which the project owner accepted on 5 December 2026 ([D-0359eb14-84ab-4728-8281-2b058bb3f0fe](../decisions-details.md#d-0359eb14-84ab-4728-8281-2b058bb3f0fe)), under the owner's rule on agent-accepted ADRs ([D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6)): it changes no sign-in, session or security, adds no new kind of personal data, turns no legal rule into a block, spends nothing and calls no government service. Implemented locally with synthetic data the same day. Nothing here has been validated by a specialist.

## Context

A Belgian construction company sometimes sends its own crew to a site just across the border. Under Regulation (EC) No 883/2004, art. 12, a posted worker stays under the sending state's social security for up to 24 months of foreseen work, and under Regulation (EC) No 987/2009, arts. 15 and 19, the employer informs its own institution, which on request states the applicable legislation in a document (the A1). These are read from the saved copies `regulation-883-2004` (consolidated to 31 July 2019) and `regulation-987-2009` (as published in 2009) ([legal sources](../legal-sources.md#a1-certificates-regulations-8832004-and-9872009)); later amendments are unknown.

Flie records nothing about where a site lies beyond a Belgian region ([ADR 0025](0025-compliance-engine.md), second amendment). The dossier ([ADR 0031](0031-subcontractor-dossier.md)) already records A1 certificates per worker with their issuing country and days, and the ready-to-start check ([ADR 0032](0032-ready-to-start-check.md)) already asks about A1 certificates for workers posted *to* Belgium. BC28 asks for the opposite direction.

## Decision

- **A site's country.** `worksites.country` (migration `0081_site_country.sql`): an ISO code, `BE` by default, and only a country of the EU, the EEA, Switzerland or the United Kingdom, the same list the dossier accepts as an A1 issuer. Recorded by administrators on the site page, in the existing card, now titled **Country and region**. A site outside Belgium has no Belgian region: the server refuses one (`422`, field `region`, reason `outside-belgium`), and recording another country clears the region. Returned with the site wherever the site is (it is not personal data).
- **One open question per own worker and country.** The ready-to-start check, worked out in the browser, asks for every worker planned that day on a site outside Belgium whose engagement's employer is the company itself, and who has no A1 certificate with Belgium as issuing country valid that day: *planned on a site outside Belgium (country), with no A1 certificate issued by Belgium recorded as valid on this day. Ask your social secretariat or adviser whether one is needed, and record it in the dossier with Belgium as the issuing country.* It links to the dossier. Recording the A1 clears it when the check is read again. An A1 that ended, one issued by another country or one recorded without an issuer does not clear it. Workers of other employers raise no question: their employer's posting is not the company's to record here.
- **Belgian site items are not shown for a site abroad.** The compliance catalogue's rules are written for sites in Belgium (its regional rules read a Belgian region). For a site outside Belgium the check shows none of its items (declaration of works, CIaO link, its unknowns) and says once under the list: *Outside Belgium: (sites). Flie's obligations are written for sites in Belgium, so none are shown for these sites, and Flie checks no rule of the country where the work is done.* Items from the company's own records about the site (closed site, ended permit) stay.
- **Who reads what.** `GET /ready-check` adds, for administrators only, an A1 entry's `issuingCountry`; administrators already read it in the whole dossier (`GET /dossier`). A supervisor's answer is unchanged and carries no issuer; the browser then does not decide, so a supervisor sees the question only when no A1 at all is recorded for the worker, which they could already see. Workers read nothing of the check, as before.
- **Advice only.** Nothing is refused: planning, publishing and time recording are unchanged. Flie requests no A1, decides no applicable law, sends nothing to any institution, handles no declaration of the country of work and computes no foreign wages. It never writes that an A1 is not needed.

## Consequences

One nullable-free column with a default, so existing sites stay in Belgium and nothing else moves. The country select loads with the site page and the rule and words with the Plan, Obligations and Today pages, so the first download does not grow. Tests: API tests for the country (default, accepted list, region refused abroad and cleared, administrators only) and for the issuer reaching administrators only; unit tests of the rule; a screen test of the item and the note; a browser test of the acceptance scenario (record the country on the site page, plan an own worker tomorrow, see the question, record a Belgian A1, the question clears). The demo company has a site in a Dutch town with two own workers planned on each working day of the fortnight in the draft, one with a Belgian A1.

**The Obligations page** still lists the catalogue's evaluations for a site abroad, as it reads the server's catalogue directly; teaching the catalogue itself that its rules are for Belgian sites is a server change left for a later slice.

## Not in this slice

Each for a later slice of BC28 with its own amendment:

- **The 24-month count:** per worker and country, the months already planned and worked abroad against the limit of art. 12, § 1, as a note. It needs a decision on how planned and worked days become months, which the saved texts do not settle.
- **The replacement note** when a posting would replace another posted worker (art. 12, § 1). It needs a way to say who replaces whom, which Flie does not record.
- **A link to the official A1 request**, once its address is recorded from an official source.
- **A1 destination country.** The dossier records who issued an A1, not for which country it was issued. The check asks only for a Belgian A1 valid that day; whether it covers the country of the site is for the office to check.
- **A supervisor's view of the issuer**, which would widen what a supervisor reads and needs its own decision.
- **The Obligations page** for sites abroad (above).

## Note, 6 December 2026 (fifth reading): two different 24-month limits

From the fifth reading ([fifth reading](../legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved); [ADR 0032 note](0032-ready-to-start-check.md#note-6-december-2026-fifth-reading-what-a-limosa-declaration-holds-and-who-can-be-sanctioned)). The RSZ's Limosa page (not law) says one Limosa declaration covers at most 24 months. That is the Belgian declaration for work done *in* Belgium by a foreign employer or self-employed person. The 24 months in this ADR are the A1 limit of Regulation (EC) No 883/2004, art. 12, for the company's own workers posted *abroad*. The later 24-month count of this ticket counts only the A1 limit and must never reuse or merge with the Limosa cap. No change to the code.
