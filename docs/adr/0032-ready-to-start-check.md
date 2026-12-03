# ADR 0032 — A ready-to-start check, worked out in the browser

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC11](../belgian-construction-plan.md#ticket-bc11). Implemented locally with synthetic data the same day; see the implementation notes below. Register entry: [D-651b038f-534c-4a7f-9411-3d4cd458559d](../decisions-details.md#d-651b038f-534c-4a7f-9411-3d4cd458559d).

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
