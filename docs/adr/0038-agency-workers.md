# ADR 0038 — Temporary agency workers and agency invoices

Status: accepted by the project owner on 3 December 2026, and implemented locally as the first slice of ticket [BC15](../belgian-construction-plan.md#ticket-bc15), with synthetic data only. Register entry: [D-3540182e-6265-4dde-b043-b42c17a073f1](../decisions-details.md#d-3540182e-6265-4dde-b043-b42c17a073f1).

## Context

A Belgian builder that is short of hands takes workers from a temporary work agency. The agency is their employer; the builder is the user company that directs the work and records their hours. Every week the agency invoices the hours it believes were worked, and someone in the office compares that invoice with the site's own record, usually by hand and from memory. Flie already holds what the comparison needs: employers with dated engagements (I2), and approved weeks whose totals feed the payroll file (T3, [ADR 0023](0023-payroll-mappings.md)). BC15 applies no new rule of law; the one legal point it touches, which company number an agency worker's official registration carries, is already part of BE2 and is treated below.

## Decision

- **An agency is an employer with a flag.** An employer record gains `temporaryAgency`, set by an administrator on the agencies card of the agency invoices page or through the employer API. The company's own employer cannot be an agency. An agency worker is an ordinary worker whose engagement is with that employer, with the usual start and end dates. This is the smaller of the two sound models: the agency is the legal employer, the dated engagement already links the worker to it, and BE2's official contexts already take the number of the employer of the engagement in force on the day. Marking the engagement instead (a second "user company" column) would have duplicated what the employer already says and opened a second source for the official employer.
- **Invoice lines, typed by an administrator.** For one agency and one ISO week, the administrator types the invoice number or reference (1 to 40 characters) and, per worker who had an engagement with that agency during the week, the invoiced hours (stored as whole minutes, 0 to 10 080). The server refuses a line for an employer that is not an agency (`not-an-agency`), for a worker without an engagement with that agency overlapping the week (`no-agency-engagement`), and a second current line for the same agency, week and worker (`line-exists`). Flie keeps the reference only: no copy of the invoice, no amounts, no prices. Receiving invoices electronically over Peppol comes later, with its own decision.
- **The comparison runs in the browser.** The page reads the week's approved totals from the existing payroll week (`GET /payroll/week`) and computes approved minutes with the payroll file's rounding, the difference (invoiced minus approved) and the open differences. Nothing about the comparison is stored except the decision.
- **Accept or dispute, versioned.** Each line is accepted or disputed, with a note of up to 300 characters that a dispute requires (at least 3 characters). The request carries the line's version and the approved minutes the person saw. The server re-reads the approved week and refuses with `stale-approval` when the approval changed in between, so a decision always names the figure it was made against, which is stored with it. Correcting a line's reference or hours reopens its decision; a line can be withdrawn and typed again. Every request carries an id chosen by the browser or the line's version, so a replay returns the stored line, a different body under the same id is `mutation-reused`, and an outdated version is `stale-version`.
- **Administrators only.** Every route answers 404 to supervisors and workers, and 401 without a session. The page is linked from the payroll page; no navigation entry is added.
- **Ending the engagement keeps history.** Lines refer to the worker and the agency, not to the engagement, so ending or archiving the engagement changes nothing in past weeks. A week in which the engagement had already ended is still shown, with *engagement ended on* the date.
- **Audit.** Adding, changing, withdrawing and deciding a line each write an audit event with the decision and the version only: no reference, hours, note or week.

## Official registrations

BE2 already records an official attendance registration under the employer of the engagement in force on the day ([ADR 0019](0019-official-identifiers.md)), so an agency worker's registrations name the agency's company number. Article 31octies puts the employer's registration duties on the user company and does not say which number is used; the agency's number comes from RSZ's guidance for cleaning (CIaO questions 25 and 26) and is not validated for construction ([Belgium research](../belgium.md), [questions for RSZ](../questions-for-rsz.md#temporary-agency-workers) 8 to 10; corrected 3 December 2026). BC15 adds nothing to that path. What cannot be validated locally is that the CIaO and Checkinatwork services accept an agency's number for a worker at the user company's site with no further field; that needs their simulation environment and is open in [Q-98da0e39-f7df-4816-8979-129e392d5f4f](../open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f). The administrator must still record the agency's company number under official identifiers.

## Retention, erasure and export

- **Retention.** Lines follow the retention of time records ([ADR 0012](0012-record-retention.md)) by their week, and their audit events go with them. A former worker with lines is not deleted until the lines are.
- **Erasure.** Erasing a worker ([ADR 0013](0013-erasure.md)) keeps their lines, which then name the neutral label, like their time records. Free-text decision notes are not rewritten, as with correction reasons.
- **Export.** A person's data export lists the agency invoice lines about them.

## Payroll

In the first slice, agency workers' approved weeks remained in the payroll week and the payroll file. The [amendment of 3 December 2026](#amendment-agency-workers-in-the-payroll-file-and-guidance-on-the-chain-accepted-3-december-2026) makes this a company choice that leaves them out by default. A disputed line changes no time record, approval or payroll figure.

## Consequences

Migration 0050 adds `employers.temporary_agency` and the `agency_invoice_lines` table with one current line per agency, week and worker. There are four routes, an **Agency invoices** page in English, Dutch and French, and demo data: an agency worker with an ended engagement, a week invoiced as approved and accepted, and last week invoiced two hours over and left to decide. The tests cover the 38-against-40 acceptance, roles, unknown ids, replays, stale versions and approvals, retention and export.

The page is lazy-loaded with the payroll page, whose route now loads its own routes file. The first download (main script and styles) went from 300 000 to 299 980 bytes, against a budget of 300 000.

Not in this slice: receiving invoices over Peppol or reading a PDF, amounts and rates, several invoices per agency per week, supervisors confirming lines, and reminders. Leaving agency workers out of the payroll file came with the amendment below.

## Amendment: agency workers in the payroll file, and guidance on the chain (accepted, 3 December 2026)

Status: accepted by the project owner on 3 December 2026. The project owner decided both points on 3 December 2026, first as a fixed rule and later that day as a company choice; implemented locally with synthetic data. It answers the payroll half of [Q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d](../open-questions-details.md#q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d) for Flie's side; the evidence and the options are in [the analysis of 3 December 2026](../open-questions-analysis-2026-12-03.md#agency-workers-in-the-payroll-file). It replaces the **Payroll** section above, where agency workers stayed in the file.

### A company choice, with leaving out as the default

**Settings → Payroll file** holds one choice, *agency workers in the payroll file*, for administrators only (`GET` and `PUT /payroll-policy`, migration 0053, table `payroll_policy`), following the [company choices](0025-compliance-engine.md#amendment-company-choices-2-december-2026) of ADR 0025: one row at most, the default until a save, a save against the version read (0 before the first) with 409 `stale-version` for an older one, and an audit event `payroll-policy.update` with the value and the new version. The values:

- **`leave-out` (the default).** Days paid by a temporary work agency are left out of the file and listed on the payroll week under **Paid by a temporary work agency**, with the agency, the days and the hours, and the words that the agency is their employer and pays them. Leaving out is the default because it fails safe: an omitted line is noticed and asked about, while an extra line can be paid by mistake.
- **`mark`.** Those days are in the file, with an extra last column `agency` naming the agency (empty on every other line), and listed as above. The column exists only under this value, so a file under the other values keeps the ADR 0023 columns.
- **`include`.** Those days are in the file like any other, as before this amendment, and nothing is listed.

The server reads the choice each time the payroll week is asked for and sends it with the week (`agencyWorkers`); the browser builds the file under it and shows it above the reconciliation in words, so the office sees which rule built the file. An earlier week built again uses the choice in force now, not the one in force when it was first downloaded; the mapping version still makes the codes reproducible. The company confirms the value with its own payroll office before its first export with agency workers: Flie cannot know what a payroll office expects, and no source read says. The settings hint and the payroll page say so.

### Which days are the agency's

The rule works **per day**, not per week: a day is the agency's when the worker's engagement in force on that day is with an employer marked as a temporary work agency. Engagements of one worker never overlap (I2), so each day has at most one employer. A day with no engagement, or with the own company or a subcontractor, is not the agency's. So:

- **Agency-only week**: every engaged day is the agency's.
- **Own-company week**: nothing changes.
- **Mixed week**, for example the agency until Wednesday and the company from Thursday: under `leave-out`, Monday to Wednesday are left out and listed, Thursday onwards are in the file; under `mark`, Monday to Wednesday are marked.
- **Ended engagement**: what counts is the engagement in force on each day, whether it has ended since or not. An agency engagement that ended before the week changes nothing in it.

Worked minutes are first allocated to the days over the whole week, as ADR 0023 does, and then split, so the days in the file and the agency's days come from the same allocation. Approved leave follows the day it falls on. To do this per day, the payroll week now carries, per worker, the engagements that cover a day of the week with the employer's name and agency flag; the rule itself runs in the browser.

A week that waits for approval is held back whole, as before, except under `leave-out` when every engagement covering the week is with an agency: then the file has nothing to wait for, and the person is listed as *not approved yet* instead.

### Reconciliation still balances

Under `mark` and `include` the file holds every approved minute, so the reconciliation is unchanged. Under `leave-out` it compares only what the file is meant to hold: the expected worked minutes are the approved total less the minutes of the agency's days, and leave on those days is not expected. The file plus the listed agency hours therefore equals the approved total, and any rounding difference shows as before, because the approved total is still the starting point. An agency-only worker has nothing expected and no line, so they are not in the reconciliation table, only in the listing.

### Guidance on the chain, not a rule

The project chain (BC2) and the agency invoices page tell the administrator, in English, Dutch and French and with a link to [RSZ's Checkinatwork page "for whom"](https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/who.htm), that RSZ treats a temporary work agency, for the declaration of works, as a subcontractor of the company that uses its workers, so the agency may need to appear in the chain; and that whether official registrations under the agency's company number are accepted has not been tested in the official simulation yet ([Q-98da0e39-f7df-4816-8979-129e392d5f4f](../open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f), until BE3). It is text only: no warning is computed, no rule is evaluated and nothing about the chain is checked.

### Not in this amendment

The agency invoice comparison still compares an invoice with the whole approved week, also in a mixed week, where the agency invoices only its own days. Comparing only the agency's days needs the server's `stale-approval` check to use the same figure, and is left for a later slice (built on 28 December 2026, see [below](#amendment-only-the-agencys-days-in-a-mixed-week-28-december-2026)). The choice per agency, a column naming the employer for every line, and keeping the choice with each downloaded file are not built.

### Before release

Confirm the default and the `mark` column with one payroll office or pilot company, as the open question's criterion asks; until then the release notes list it as not confirmed.

## Update, 5 December 2026: the Act of 24 July 1987

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

Replacing a worker whose contract is suspended for lack of work for economic reasons or for bad weather is not a replacement ground for agency work: art. 1 § 2, 1° defines replacement as "de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden" (reworded 5 December 2026, law check; whether another ground of the Act covers such a case was not assessed); the user company bears working time, work rules and presence registration during the assignment (art. 19, and art. 39 of the Programme Act of 26 December 2022, which matches art. 31octies for construction); instructions to another employer's workers need a written contract listing them (art. 31). Dimona for an agency worker names the user's RSZ number and the assignment dates (royal decree of 5 November 2002, art. 6), which is context for [Q-98da0e39-f7df-4816-8979-129e392d5f4f](../open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f) but does not answer it ([legal sources](../legal-sources.md#lending-workers-and-agency-work-act-of-24-july-1987)).

## Update, 6 December 2026: the duty is the user's, the number is not settled

A research note from the [reading of 6 December 2026](../open-questions-analysis-2026-12-06.md#the-agencys-number-on-official-registrations). It records facts and changes no decision; the proposal D-C (owner item 55) still awaits the owner, and nothing here has been validated by a specialist.

- **The duty (Text).** Art. 31octies puts the employer's attendance duties, under art. 19 of the Act of 24 July 1987, "ten laste van de gebruiker"; the memorandum (Chamber DOC 53 3053/001, on art. 13) says they are the user's and not the agency's. Screen text about an agency worker's registration should name the duty as the user company's under art. 31octies, and present "the agency's number" and "the agency declared as subcontractor" as RSZ's guidance, not as law.
- **The number (Unknown).** The agency is the employer (Act of 1987, art. 7), and art. 31ter, § 2, 4°, asks for the employer's identification, but the royal decree of 11 February 2014, art. 7, 2°, asks for the number "van de onderneming waarvoor de werknemer prestaties verricht", which read literally could be the user. The texts do not choose, so the Official registrations section above stays as it is: the agency-as-employer model fits the 1987 Act and is not proven for what RSZ's service accepts. Only RSZ's answer ([question 8](../questions-for-rsz.md#temporary-agency-workers)) or a simulation run settles it.

## Update, 6 December 2026 (second reading): the PC 124 agency-work agreement

A research note from an AI reading of the saved copy ([legal analysis, 6 December 2026](../legal-analysis-2026-12-06.md)). It changes no decision and no code; nothing here has been validated by a specialist.

The PC 124 agreement of 4 December 2014 on agency work in construction (`pc124-agency-work-cao-2014-12-04`, 125614/CO/124, in force 1 October 2014) is now saved; an earlier reading had it as not saved. It covers PC 124 employers and their blue-collar workers. The copy names no royal decree; the Constructiv statutes of 2016 list it as generally binding by the royal decree of 26 October 2015. *6 December 2026, third reading:* that decree is now saved (`pc124-agency-work-binding-2015-10-26`, Gazette 24 November 2015) and confirms it; see the [note below](#note-6-december-2026-third-reading-binding-decree-and-two-more-limits).

- **Three allowed cases** (art. 3): replacing a permanent worker unable to work, a temporary increase in work, and filling a vacancy with a view to hiring (*instroom*).
- **The agency is the user's subcontractor for art. 30bis** (art. 7): the agency placing workers with a construction company for works in immovable property "heeft … de hoedanigheid van onderaannemer van die bouwonderneming". This gives the chain guidance above a sector-agreement source next to RSZ's guidance. The user must also belong to PC 124 and not be subject to the withholding duty (art. 7).
- **Limits:** no contract for a single day; at most 6 months in the same company under the temporary-increase case (art. 11); no agency workers for work normally done by workers on temporary unemployment (art. 12, first paragraph); none within 6 months after a collective dismissal (art. 12, second paragraph); no agency placement of a worker the same company dismissed in the 12 months before the request (art. 13); for companies with more than 10 workers, agency day-shifts under the temporary-increase case at most 10% of the previous calendar year's workable man-days, (workers × months registered) ÷ 12 × 219 (art. 10).
- **User duties** (art. 14): before the placement, the user gives the agency the qualification required, the workstation's features and the result of the risk analysis; agency workers get the same work clothing and protective equipment, provided and maintained by the user; after an accident the user makes the legally required notifications.
- **Sanction** (art. 15): if the user breaks arts. 3, 5, 7, 8, 11 or 12, the agency contract ends and the user and the worker are bound by an open-ended employment contract; the user may not use agency work for 12 months.
- **Proposed, not built:** on an agency engagement, the browser lists the user's duties with their articles, and warns on a one-day engagement. An optional reason per engagement (replacement, increase, *instroom*) would allow the 6-month and 10% hints; this needs a field and the owner's decision. Advice only.

## Note, 6 December 2026 (third reading): binding decree and two more limits

An AI reading of the saved copies `pc124-agency-work-binding-2015-10-26` and `pc124-agency-work-cao-2014-12-04`, not legal advice ([third reading](../legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved); [PC 124 agency work](../legal-sources.md#pc-124-agency-work-training-working-conditions-and-2026-minimum-wages)). It changes no decision and no code.

- **Generally binding.** The royal decree of 26 October 2015 (Gazette 24 November 2015, numac 2015204214), art. 1, makes the agreement of 4 December 2014 (125614/CO/124) generally binding. The source line for agency-work advice can cite it. Whether the agreement was changed or ended after 2015 is not in the copy.
- **Two limits added to the list above.** Art. 12, second paragraph: after a collective dismissal the company may not use agency workers for 6 months. Art. 13: a construction company may not employ as an agency worker someone it dismissed in the 12 months before the request. Proposed, not built: both as advice lines on an agency engagement. Flie does not record collective dismissals and does not link an agency worker to an earlier engagement, so it shows them as reminders, not checks.
- **Two experience windows.** Art. 3 of this agreement exempts an agency worker from the safety passport with at least 5 years' experience in construction "in de laatste 15 jaar". The basic-safety agreement, art. 6, accepts 5 years in the last 10 years since 15 April 2023, and also accepts "the conditions of art. 3 of the agency-work agreement" ([ADR 0039](0039-safety-qualifications.md)). Read literally, an agency worker may then still qualify on the 15-year window through art. 3. No text read reconciles the two; Flie names both and decides nothing.

## Amendment: reminders before asking for agency workers (24 December 2026)

Accepted by the agent on 24 December 2026, within the guidance accepted under [D-3387ca1a-0698-488e-9ad2-d585cd0c9594](../decisions-details.md#d-3387ca1a-0698-488e-9ad2-d585cd0c9594). Text only: no migration, no request.

- **Agency invoices** shows a fixed list: no agency workers for the work of the company's own workers on temporary unemployment (Act of 24 July 1987, art. 1, § 2, 1°; agreement of 4 December 2014, art. 12), none for 6 months after a collective dismissal (art. 12), nobody the company dismissed in the last 12 months (art. 13), no one-day contracts, the 6-month and 10% limits (arts. 10 and 11), and the user company's duties during the work (Act, art. 19).
- **Economic unemployment** repeats the first line, because that is where the office plans such days.
- **Reminders, not checks.** Flie records neither the reason for an assignment nor a collective dismissal, and does not link an agency worker to an earlier engagement.
- **Unknown:** whether the agreement was changed or ended after 2015. The page says so. Not validated by a specialist.

## Amendment: only the agency's days in a mixed week (28 December 2026)

Status: accepted by the agent on 28 December 2026, within [BC15](../belgian-construction/bc15.md). No migration, no new personal data and no new reader.

- **What.** When an agency engaged somebody for part of a week, **Agency invoices** compares its invoice with the hours approved on those days, and says how many hours the whole week holds. Before, the invoice was compared with the whole week, so a correct invoice showed a difference.
- **How.** The days come from the engagements with that agency, ended ones included, and the hours from the approved week's figures per day, rounded once after adding up. The server works out the same figure and refuses a decision on another one as `stale-approval`. A fully covered week counts as before.
- **Decisions made earlier.** They stay as recorded. In a mixed week the page then says that the line was decided against another approved figure, and the office can decide again. The same happens when an engagement's days change.
- **A day without an engagement** belongs to no agency. The page shows it only through the week's total.
- **Limit.** The payroll file spreads its rounding over the days, so its list of agency hours can differ from this page by a minute in a mixed week.

Evidence: [EV-efece7be-fc5a-4278-ac25-7b241dd9aa7b](../evidence/ev-efece7be-fc5a-4278-ac25-7b241dd9aa7b.md).

## Amendment: three limits compared with the engagements, 29 December 2026

Accepted by the agent. Text and a comparison in the browser: no migration, no request. The worker's own engagements are on this page already, so the earlier line that Flie does not link an agency worker to an earlier engagement no longer holds.

Under an agency's workers of the week, **Agency invoices** names:

- **A stay of one day** (agreement of 4 December 2014, art. 11, first paragraph). Engagements that follow each other without a day between them are one stay, whatever the agency.
- **A stay of more than six months without a break** (art. 11, second paragraph). The limit holds for a temporary increase in work only, and the note says so. Flie does not record the case, and does not add up stays with a break.
- **Somebody who left the own company less than twelve months before the stay began** (art. 13). It holds after a dismissal only, counted from the request; Flie knows neither, so it asks.

Nothing is refused or stored. Whether the agreement was changed after 2015 stays unknown. An AI read the text; no lawyer checked it. Evidence: [EV-20832e07-f166-475b-86cb-f073b866e508](../evidence/ev-20832e07-f166-475b-86cb-f073b866e508.md).
