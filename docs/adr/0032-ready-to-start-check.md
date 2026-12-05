# ADR 0032 — A ready-to-start check, worked out in the browser

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC11](../belgian-construction-plan.md#ticket-bc11). Implemented locally with synthetic data the same day; see the implementation notes below. Register entry: [D-651b038f-534c-4a7f-9411-3d4cd458559d](../decisions-details.md#d-651b038f-534c-4a7f-9411-3d4cd458559d). The [amendment for a supervisor's view and a count on the Overview](#amendment-a-supervisors-view-and-a-count-on-the-overview-3-december-2026) is proposed, awaiting acceptance. The amendment of 4 December 2026 is proposed, awaiting the owner's acceptance.

## Context

BC11 asks Flie to show the office, the evening before and on the day, every planned worker and site that is not ready to start, with the gap and the next action, from what is recorded in the installation only. Everything it needs is already stored and already readable by an administrator: the draft plan (`GET /plan`, [ADR 0011](0011-shift-planning.md)), workers with their engagements and posting status (`GET /workers`, [ADR 0005](0005-worksite-access-and-effective-dates.md), [ADR 0031](0031-subcontractor-dossier.md)), the dossier (`GET /dossier`), each site's official registration link (`GET /worksites`, BE2) and each site's evaluated obligations for any day with its recorded declaration (`GET /compliance?date=`, [ADR 0025](0025-compliance-engine.md)).

Two constraints shape the slice. Flie's rule is frontend first: a summary and its warnings belong in the browser, and the server's own checks stay where they are. And the first download is at 299.96 of 300 kB: a new route and menu entry cost about 110 bytes, more than is left.

## Decision

- **Where.** A **Ready to start** section on the **Plan** page, for administrators, closed until opened and read only then, with a choice of **Today** and **Tomorrow** (tomorrow by default, for the evening before). It needs no new route, menu entry, endpoint, table or migration.
- **What it reads.** The draft plan for that day, the people, the dossier, the sites and the obligations evaluated for that day: five requests the page already may make, once per opening or day switch. It says when the draft differs from the published plan.
- **Three kinds of item, each naming what is recorded and what to do next, with a link to the page where it is done:**
  - **Gap**, from the installation's own records: the planned worker is deactivated or has no engagement on that day (*extend the engagement on Workers, or move the shift*); the site has no declaration recorded for that day, so the obligations for it cannot be decided (*record the declaration on the site page*); a rule that is validated in the catalogue makes CIaO required there and the site has no official registration link (*add the link on the site page*); a qualification recorded for the worker ended before that day and no later one with the same name is current (*record the new one in the Dossier, or check with the worker*).
  - **Unknown**, where the project could not validate the rule: how the worker is engaged is not recorded; or the worker is recorded as posted to Belgium with no Limosa declaration or A1 certificate current that day (*ask your adviser whether one applies, and record the reference in the Dossier*); or the catalogue evaluates an obligation for that site as unknown for a reason other than a missing declaration. These are never shown as ready and never as a breach.
  - **Ready**: a planned worker and site with neither. The page lists them by name, so the office sees who was checked.
- **Read from the catalogue, not repeated.** Site items use the evaluations the server returns, with their reasons and next actions; the page adds no rule of its own about what the law requires. The declaration of works itself stays unknown everywhere until its instrument is recorded ([REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](../regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819)); the section says so once, not on every site.
- **What it never says.** That a government declaration, a Limosa notification or a Dimona exists or was accepted. It checks references recorded in Flie, not with any service. A CIAW registration is made in the official service each day and is not recorded in Flie ([ADR 0020](0020-ciaw-signing.md)), so the check cannot see it and does not list it.
- **Who sees it.** Administrators only, like the Plan page and the Dossier. A supervisor or worker sees nothing of it; the server's existing scopes refuse them every request it makes.
- **Filling a gap clears it.** The section reads everything again when reopened or when the day is switched, so a reference recorded meanwhile removes its item.

## Consequences

A component on the Plan page and a pure function that turns the five answers into items, with unit tests for each kind of item, a screen test of the acceptance scenario (three workers planned for tomorrow: one ready, one posted without a Limosa reference, one on a site without a declaration; the first not listed as a gap, the second unknown, the third a gap, and recording the reference clearing it) and a browser test that a supervisor cannot reach it. Screens in English, Dutch and French. Demo data plans that scenario for tomorrow and records the company's own crew as employed in Belgium, so the demo shows meaningful items. No server cost beyond the requests an administrator already makes, all within Cloudflare's free tier.

Not in this slice: Dimona references (not recorded in Flie yet; BC4's remaining work), a supervisor's view of their own sites, a count on the Overview, a notification the evening before, and any rule on posted workers or onward subcontracting.

## Implementation notes (3 December 2026)

Where the build differs in detail from the decision above, as accepted:

- **One more gap.** A planned site that is no longer open (archived, so the day's evaluation does not list it) is a gap of its own: *move the shift or reopen the site*.
- **A missing declaration is said once.** Where the site has no declaration, the catalogue's own *declaration unknown* evaluations are not repeated as unknowns under the gap, and the catalogue's unknowns are listed once per reason per site.
- **What clears an item.** Switching between **Today** and **Tomorrow** reads all five answers again, and so does closing and reopening the section; the page does not watch for changes made elsewhere.
- **The demo.** The company's own crew is recorded as employed in Belgium. On a working day the demo shows a site without a declaration of works, a cleaning site where CIaO is required without its official link and a site waiting for the CIaO start date; from Tuesday to Thursday the posted roofer with no Limosa recorded is an open question.
- **The first download** stays at 299.88 of 300.00 kB: the section, its rules and its messages load with the Plan page.

## Amendment: permits recorded for a site (3 December 2026)

Accepted by the project owner on 3 December 2026 with [ADR 0036](0036-site-permits.md) for BC16's first slice; the decision above is unchanged. The check reads one more answer, the site permits (`GET /site-permits`), and adds one more gap: a planned site where a permit recorded for it ended before the day and no permit of the same kind is valid that day (*extend the permit on the site page, or move the shift*), linking to the site page. A site with no permit recorded, or a kind never recorded for it, gives nothing: the check adds no rule on when a permit is needed. The section still loads with the Plan page, so the first download does not grow.

## Amendment: a supervisor's view and a count on the Overview (3 December 2026)

Status: proposed, accepted by the project owner on 5 December 2026. Built locally with synthetic data for BC11's second slice. The decision above stays in force for administrators except where this section says otherwise.

**Context.** BC11 asks that a supervisor sees the check for their own scope and that the office sees at a glance whether anything is open. A supervisor could read the sites they supervise today, the obligations evaluated for a day and those sites' permits, but not the plan, the people or the dossier (`GET /plan`, `GET /workers` and `GET /dossier` answer 403). An Overview count for administrators built from the first slice's six requests would cost twelve requests for two days on every visit to Today.

**Decision.**

- **One narrow read, `GET /ready-check?date=`,** for today or tomorrow in the company's time zone only (any other day is 422; workers get 403). It returns what the check reads and nothing more: the shifts planned that day, the planned workers with whether they are active and only the engagements that cover the day (start, end and posting status), their Limosa, A1 and qualification entries with only the kind, the qualification's name and the first and last day (never the reference, country, note or who checked it, and no other kind), the planned sites and those sites' permits, and for BC8's safety gaps ([ADR 0039](0039-safety-qualifications.md)) the planned workers' current safety records with only the kind, the day obtained and the last day (never the issuer, reference or reason for an exemption) and the kinds the company requires at the planned sites. The check is still worked out in the browser with the same rules; the page reads this answer and `GET /compliance?date=`, two requests instead of six.
- **Scope from the server.** An administrator reads the draft for every site, with whether it differs from the published plan, as before. A supervisor reads the **published** plan, the one the crew was told, and only shifts at the sites they supervise on that day according to their own assignments (the same rule as `GET /compliance?date=`). The draft stays the office's: a shift planned but not yet published does not show. Nothing in the request widens the scope; a parameter such as a site or a role is ignored.
- **Where a supervisor sees it.** The same **Ready to start** section, on the **Obligations** page, which supervisors already open and which holds the same day's obligations. It says that it reads the published plan for the sites they supervise. Site items link to the site page; items about a person name the gap and the action without a link, since engagements and the dossier are the office's pages, and the section says once to ask the office.
- **The count on the Overview.** Administrators and supervisors see on **Today**, when anything is open, *Not ready to start yet* with today's and tomorrow's gaps and open questions, each a link that opens the section on that day: on the Plan page for an administrator, on Obligations for a supervisor (`#ready-today` and `#ready`). It makes the same reads as the section for both days, so it shows what the section would show. A failure leaves the count out; the rest of the Overview does not depend on it.
- **Unchanged.** No rule about what the law requires is added; the check still never says that a declaration, Limosa notification or Dimona exists, and checks nothing with a government service. No table or migration.

**Consequences.** A supervisor learns, for the people planned at their own sites, whether how they are engaged is recorded, whether a posted worker has a current Limosa or A1 entry, whether a named qualification has ended, and whether they hold the safety qualifications the company requires at those sites (a supervisor already reads the latter for a site's crew under ADR 0039); the privacy inventory records this. The Overview makes four more requests (two days, two reads each), all small D1 reads within the free tier. The first download does not grow (298.95 kB): the section, its rules and the count load with the pages that show them.

**Not in this slice.** The reminder the evening before: it would need a scheduled job and a way to send it (e-mail or a notification), which is server scheduling this slice does not add; the Overview count is what a supervisor or the office sees when they open Flie. Dimona references remain BC4's remaining work.

## Implementation note: the declaration of works as a validated rule (4 December 2026)

Since [ADR 0042](0042-declaration-of-works-rule.md), the compliance catalogue decides whether the company must declare the works on a site's project. The check followed the first slice in reporting every planned site without a recorded declaration as a gap, which would now contradict that rule for works below the thresholds. A site without a recorded declaration is no longer a gap when the declaration of works is *not applicable* for the company; it stays a gap when the rule answers *required* or *unknown*, or gives no answer. Where no declaration is expected, any other rule that still lacks one is shown as an open question instead of being hidden behind the gap. This changes only which gaps are shown, for administrators and supervisors alike; the check still never states that a declaration exists.

## Amendment: fewer repeated questions (4 December 2026)

Status: proposed, accepted by the project owner on 5 December 2026. Built locally with synthetic data. It follows the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that an unclear rule is flagged once with a next step and that Flie must not add to the administrative burden.

- **No posting question about the company's own employees.** `GET /ready-check` now says for each engagement whether its employer is the company itself (`ownCompany`, from the stored employer, for administrators and supervisors alike; it reveals no more than the employer the office already records). The check no longer reports *how this person is engaged is not recorded* for those engagements, so an engagement recorded as unknown before new ones started as domestic ([ADR 0031](0031-subcontractor-dossier.md) amendment of the same day) is not flagged daily either. Workers of other employers keep the question, and a posted worker without a current Limosa or A1 keeps theirs.
- **Installation-wide unknowns are not repeated per site.** An obligation that is not decided because the project has not validated a rule or period, or because the CIaO start date is not set, is the same on every site and every day. The check leaves it out; the Obligations page says it once with its next step ([ADR 0025](0025-compliance-engine.md) amendment of the same day). Unknowns from a site's own facts stay.
- **Only the days with something to say.** The Overview count lists today and tomorrow only when that day has a gap or an open question, so it never shows *Today: 0 gaps and 0 open questions*.
- **Unchanged.** Gaps from the installation's own records, the scope rules, and the rule that the check never blocks planning, publishing or time recording.

## Proposed amendment: next action for a posted worker without a Limosa reference (5 December 2026)

Status: proposed on 5 December 2026 from a reading of the texts in `legal-sources/`, awaiting the owner's acceptance. Nothing is built. The decision above stays in force; nothing here has been validated by a specialist.

The next action *ask your adviser whether one applies, and record the reference in the Dossier* becomes: *ask the employer for the Limosa receipt before the first day; if it is not shown, your company reports the worker in Limosa itself before work starts (Programme Act (I) of 27 December 2006, art. 141). Record the reference in the Dossier, and ask your adviser about exemptions.* It stays an open question, never a gap or a breach ([legal sources](../legal-sources.md#limosa-programme-act-i-of-27-december-2006)).
