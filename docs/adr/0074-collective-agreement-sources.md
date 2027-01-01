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

## Amendment, 23 December 2026: supplements and allowances

Status: accepted by the agent on 23 December 2026 on the same terms, for [BC35](../belgian-construction-plan.md#ticket-bc35). Built locally; not legal advice, and not validated by a specialist.

- **A page, Settings → Collective agreements → Supplements** (`/settings/agreements/allowances`), for administrators, lazily loaded: the 48 supplements of agreement 123049/CO/124 for shifts, night and tide work and for special, unhealthy and heavy work, which the office can search by kind of work; and the rules on meal vouchers (199088 and 200904), tools, clothing, and board and lodging (123026).
- **A reference, not a calculation.** Flie computes no pay and records nothing per worker. Hours of special work or a worker's own tools would be new personal data, so they need the owner's decision first.
- **Combining supplements.** The page follows the agreement ("the same article") and says that guidance words it otherwise ([open question 67](../open-questions-details.md)).
- **The check** `npm run check:agreements` also looks up every one of these percentages in the saved text of the royal decree of 10 April 2015. The other amounts come from saved PDF files and the FOD WASO database page, which the check does not read; they were compared by hand.
- **The list of agreements** is version 2, with 123049, 199088 and 200904 added. Agreement 123026 is named on the page only: the royal decree that makes it binding is not saved.

Not covered: the fixed hourly supplement for work on petrochemical premises, whose agreement was not read; the ready-mixed concrete and seniority agreements; and the sector's tool lists of 1963.

## Amendment, 24 December 2026: agreements a company adds, and links from the figures

Status: accepted by the agent on 24 December 2026 on the same terms; both parts are in the scope of [BC30](../belgian-construction-plan.md#ticket-bc30) that the owner accepted. Built locally; not legal advice, and not validated by a specialist.

- **Added by your company.** Under the shipped list, administrators add agreements it does not hold, such as the company's own: the subject, the registration number when known, the day it was concluded, its first and last day, the Gazette notice, and the royal decree with both its days. At most 100.
- **One table, `company_agreements`** (migration 0154), three requests under `/company-agreements`, administrators only. A line is corrected by removing it and adding it again, as for the recognitions of [ADR 0083](0083-contractor-recognition.md). The audit names the number and the start day, never the typed subject.
- **From when it binds** is worked out by the same rules in the browser. Flie does not know the joint committee, so the text says "its joint committee"; without a notice or decree it quotes art. 19 of the Act of 5 December 1968: an employer that signed, or belongs to an organisation that did, is bound from the start.
- **Nothing in Flie changes because of an added agreement.** No figure, note or export reads it.
- **Links from figures.** Daily travel, the calendar's agreement rest days and the economic unemployment days name the agreement behind their figures, with a word when it has not started, ends soon or has ended. Administrators follow the link to its entry; supervisors read the name.
- **The list is version 3:** the three travel agreements now read *Used by Flie*, as they have been since daily travel was built.

Not built: a list of exported payroll periods that a later decree covers, which needs dated rates in the export; a link beside wage categories, because the decree that makes agreement 123570/CO/124 binding is saved only as a PDF, which the check does not read; and a link beside each worker's safety refresher, whose text already names its agreement.

## Amendment, 24 December 2026: records per worker

The supplements and the tool allowance of the page above can now be recorded per worker, as a company choice ([ADR 0118](0118-pay-records-per-worker.md)). The other allowances stay a list.

## Amendment, 24 December 2026: months to check after a later decree

Status: accepted by the agent on 24 December 2026 on the same terms, for the list of payroll periods named above as not built. No migration. Not legal advice, and not validated by a specialist.

- When a royal decree binds every employer from a day before its publication, the agreement's entry, shipped or added, names the months from that day to the day before publication, or to the agreement's last day when that is earlier. It asks the office to have the payroll office check them if the company did not apply the agreement yet.
- **Shown for a year after the publication.** That is Flie's choice; for how long pay can be claimed is not worked out.
- **Months, not files.** Flie keeps no record of payroll downloads, so it does not say which files are affected, and it compares no amounts: whether pay was too low stays with the payroll office.

## Amendment, 27 December 2026: a reminder when an added agreement ends

Status: accepted by the agent on 27 December 2026 on the same terms. No migration and no new choice.

- The administrators' Overview and the weekly office e-mail count the agreements the company added itself that end within 90 days or ended in the last 30. The 90 days are those of "ends soon" on the page; the 30 keep an old line from being counted for ever. Both are Flie's choice, not legal terms.
- One that a later agreement with the same subject follows is not counted. Flie compares the typed subject only.
- **Counts only:** the subject and number stay on the page. The agreements Flie ships are not counted: their next version comes with a new version of Flie.

Evidence: [EV-3f0a9c57-41de-4b86-8d1c-95e2b7c06a14](../evidence/ev-3f0a9c57-41de-4b86-8d1c-95e2b7c06a14.md).

## Amendment, 1 January 2027: board and lodging in 2027

The page shows €17.140 for lodging and €35.880 for meals per working day from 1 January 2027, and keeps the amounts of October to December 2026 beside them. The new ones come from [the sector's site](https://cp124.be/nl/lonen) and a union's leaflet for the first quarter. The federal wage database still showed the amounts of October when it was read, and the page says so. The leaflet's index, 1.0112042, gives both amounts from the old ones. They change again at the start of the next quarter, with a release.
