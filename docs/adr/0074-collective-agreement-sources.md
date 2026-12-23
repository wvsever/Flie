# ADR 0074 — Collective agreements behind Flie's figures

Status: accepted by the agent on 2026-12-23 for the first slice of ticket [BC30](../belgian-construction-plan.md#ticket-bc30) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it deploys nothing, spends nothing, files nothing, touches no credential, sign-in or personal data, and turns no rule into a block. Built locally; nothing is deployed. Register entry: [D-0cf2a34e-8154-45de-aa4c-571959003a1e](../decisions-details.md#d-0cf2a34e-8154-45de-aa4c-571959003a1e).

## Context

Flie suggests dates and counts that rest on collective agreements of the construction joint committee (PC 124). The office could not see which agreement is behind a figure, from when it binds, or that it is about to end. [BC35](../belgian-construction-plan.md#ticket-bc35) needs that list before it can show wage categories, travel amounts and allowances with their agreement.

## Decision

- **The list ships with the release**, as code in `frontend/src/app/pages/agreement-sources-data.ts` with a version and a date. It is the same for every company, so there is no table, route or request.
- **Version 1 has 20 agreements:** those behind the safety qualifications, the calendar's 2028 rest days and the economic unemployment counts; and those BC35 needs next (travel, wage scales, the frost allowance, the training extension and the earlier rest days), shown apart as not used yet.
- **Only what a saved text shows.** Each entry names the saved Gazette notice or royal decree it was read in. A date that no saved text shows is `null` and reads *not known*.
- **From when it binds is worked out in the browser** from the Act of 5 December 1968. With a royal decree: from the start of the agreement, at most one year before the decree was published (arts. 31 and 32). With only a notice: fifteen days after it, not before the start, for employers outside the signing organisations and unless a written individual contract departs from it (arts. 25 and 26).
- **The end is visible.** From 90 days before its last day an agreement reads *Ends soon*, with the agreement that follows it or *Successor not known*. The 90 days are Flie's choice, not a legal term.
- **A page for administrators**, **Settings → Collective agreements** (`/settings/agreements`), lazily loaded, with a link to each page that uses an agreement.
- **A check, `npm run check:agreements`,** part of `npm run check:repo`, looks up every number and date in the saved text the entry names, and fails when one is not there.

## Consequences

An agreement can be added only with its saved text. The page's words "every PC 124 employer" follow art. 31; whether a company falls under PC 124 stays with its social secretariat ([ADR 0050](0050-joint-committee-per-staff-group.md)).

The check proves that a number or date occurs in the text, not that it was read correctly there. Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

Not in this slice: agreements a company adds itself; the list of exported payroll periods that a later decree covers, which needs dated rates in the export first; the 2011 working-conditions agreement and the other agreements the ticket names; and a link from each figure to its entry.

## Alternatives considered

- **A table the company fills in.** Most of the facts are the same for every company; its own agreements can be added beside them later.
- **Storing the "binds from" date.** Working it out keeps the rule in one tested place, and shows the one-year limit where it applies.
- **Fetching agreements from FOD WASO.** The ticket rules it out, and the page would depend on another service.
