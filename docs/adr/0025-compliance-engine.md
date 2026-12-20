# ADR 0025 — Compliance engine, first slice

Status: accepted by the project owner on 2 December 2026, with its amendment, for ticket [BC1](../belgian-construction-plan.md#ticket-bc1). Implemented locally with synthetic data. Register entry: [D-6425421c-77c4-4b00-869a-be533bc2854e](../decisions-details.md#d-6425421c-77c4-4b00-869a-be533bc2854e). Nothing in it files, sends or certifies anything. The amendment of 4 December 2026 was accepted by the owner on 5 December 2026.

## Context

BC1 asks for one place where a company sees which obligations apply to each site, why, and what to do next, without Flie ever guessing the law. Until now the only rule of this kind was the official attendance resolver ([ADR 0017](0017-official-attendance-ports.md), `backend/src/domain/official-attendance.ts`). It picks a provider for one site and day, but it does not record which legal instrument it follows or from which day its reading holds, and nothing shows its result to the owner across all sites. The implementation gates in the [construction expansion plan](../belgian-construction-plan.md#implementation-gates) require versioned, deterministic rules that keep the rule version and the facts they read. They also forbid building a rule before its legal instrument and effective date are recorded.

## Decision

- **A rule version records its law.** Each version of a rule names its obligation, version number, jurisdiction (federal, Flanders, Brussels or Wallonia), the binding instruments with links, the regulatory register entry that holds the research, and the first and last day it decides (`validFrom` inclusive, `validUntil` exclusive). `validFrom` is the instrument's effective date where the register records one. Otherwise it is the day the rule was checked against its sources, so an earlier day is never assumed. The catalogue lives in code (`backend/src/domain/compliance.ts`), is reviewed like code, and keeps every version.
- **Three states, never a guess.** An evaluation of one obligation for one site, day and party is *required*, *not applicable* or *unknown*. Each carries a reason and, where a person can act, a next action. Unknown has these causes, in this order:
  - no version covers the day (`period-not-validated`);
  - the rule is recorded but its instrument or effective date is not (`rule-not-validated`);
  - a regional rule and a site without a region (`region-unknown`);
  - a fact the rule needs is missing: no declaration, no amount, no subcontracting level, no configured CIaO start;
  - the rule itself cannot settle the case, such as concrete before the CIaO start.

  Unknown is never shown as not required, and a project is never summarised as clear.
- **Party.** A rule gives each party its own duty: the company (employer or contractor) or each person on the site. Where a rule applies but gives the party no duty, it is not applicable to that party (`no-duty-for-party`). The owner's dashboard evaluates the company's duties.
- **Versions change only later days.** The version that decides a day is the one whose period contains it. Adding a version from a date changes evaluations from that date and leaves earlier days, and anything recorded about them, as they were.
- **The server evaluates from stored facts only.** `GET /compliance?date=` evaluates every active site the caller may see, from the declarations of works the server stores and the installation's `CIAO_START_DATE`. It returns, with each site, the inputs it read (declaration id and version, activity, amount, subcontracting level, CIaO start) and the rule versions that decided the day. Nothing in the request but the day is read. Administrators see every active site and supervisors the sites they supervise on that day. Workers get 403.
- **The page arranges, the server decides.** Grouping by project, counts, sorting unknowns first, wording in three languages and links to where a gap is closed belong to the browser (`frontend/src/app/pages/compliance-summary.ts`). The owner's overview shows a card per project and site with obligations and next actions, not a compliance badge.
- **First obligations.** Only register entries with a recorded instrument and effective date are evaluated:
  - **CIAW daily presence** (Welfare Act of 4 August 1996, arts. 31bis to 31octies). Covered construction from €500,000, until the configured CIaO start. Validated from 29 November 2026, the day it was checked.
  - **CIaO arrival and departure for construction and ready-mixed concrete** (the same Act as amended by the Programme Act of 30 May 2026, arts. 124 to 131). From the configured start date. Validated from 29 November 2026.
  - **CIaO start, end and breaks for cleaning** (Programme Act of 26 December 2022). From 1 September 2024, with the declaration-of-works thresholds by subcontracting level.

  All three come from [REG-2c4bad74-a7af-4510-89b3-81d0c6065a48](../regulations-details.md#reg-2c4bad74-a7af-4510-89b3-81d0c6065a48) and [belgium.md](../belgium.md). They reuse the official attendance resolver, so the dashboard and the registration screens cannot disagree; a test checks that they agree across activities, amounts, chains, dates and start dates. The **declaration of works** ([REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](../regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819)) is listed as an unvalidated rule. Its thresholds are recorded, but its instrument and effective date are not, so it is always unknown with "check with your adviser".
- **No AI and no filing.** Rules are deterministic code. The engine decides nothing about evidence or official status and sends nothing.

## Consequences

The overview costs four D1 reads whatever the number of sites (worksites, projects, the day's declarations and, for a supervisor, their sites). There is no new table or migration and no new personal data: evaluations are computed on request and hold only site facts. Adding an obligation is a catalogue entry with its sources and tests. Changing a rule is a new version with a `validFrom`, and the previous version gets a `validUntil`.

Not in this slice:

- keeping an evaluation as evidence with its reviewer;
- evidence states (pending, confirmed, remarks, refused, stale) and deadlines;
- a region on sites, so regional rules stay unknown;
- contract value and chain on projects (BC2);
- evaluation per worker and role;
- the declaration of works as a validated rule.

Each needs its instrument recorded first, where it is a rule, and its own slice.

## Amendment: kept evaluations (30 November 2026)

Accepted with the decision above on 2 December 2026. Implemented locally with synthetic data for the second slice of BC1.

- **Keeping.** An administrator keeps an obligation's evaluation of one site and day as evidence (`POST /compliance/evidence`). The day may be today or earlier, never later. The body names only the site, day and obligation. The server evaluates again from stored facts and stores the result: rule version, state, reason and next action. It also stores the facts it read (declaration id and version, activity, amount, subcontracting level, CIaO start), who kept it and when. The id is chosen by the browser, so a retried request returns the stored record (200). Another request under the same id is `mutation-reused`. A kept evaluation is never changed by a rule or a fact. Keeping again makes a new record.
- **Stale.** When the overview evaluates the same day again, it marks a kept record *stale* if the facts, the rule version or the result differ. The record itself stays as kept. A new rule version therefore changes later days and makes affected records stale, but never rewrites them. An application test proves this with a synthetic version 2.
- **Status.** On a kept evaluation whose state was *required*, an administrator records what they learned (`POST /compliance/evidence/{id}/status`):
  - *confirmed*, *remarks* or *refused*, from *pending*;
  - *confirmed* or *refused*, from *remarks*.

  Each status may carry a one-line reference of up to 64 characters (a receipt or case number). The record says who recorded it and when. It never states that an authority decided, and Flie sets no status itself. Replays, stale versions and statuses outside this order are refused (`mutation-reused`, `stale-version`, `status-not-allowed`). An unknown or not-applicable evaluation takes no status (`not-required`).
- **Earlier days.** The Overview's obligations card moves to earlier days and back with **Previous day** and **Next day**, never past today. An earlier day shows that day's evaluation under the rule versions that decided it, and the records kept for it.
- **Access.** Administrators keep and record. Supervisors read the kept records of the sites they supervise that day. Workers see nothing.
- **Storage, retention and erasure.** One table, `compliance_evidence` (migration 0030), with an audit event in the same batch for each change. Records share the retention period of settled official submissions, counted from their last change, and go with their audit events. A site is not deleted while a record refers to it. Erasure leaves the member rows in place under a neutral label, so a record names the erased member by that label.
- **Not in this amendment:** deadlines, a person's own list of what they recorded in their export, kept evaluations per worker, and any automatic status from a provider. An adapter that receives an official answer would record it as such, separately from a person's status.

## Amendment: site region and project scope (2 December 2026)

Proposed and accepted by the project owner on 2 December 2026, for the third slice of BC1. Implemented locally with synthetic data. It records facts only: it adds no rule and no obligation.

- **The facts.** The next rules need facts Flie did not store. This amendment records them, each empty until an administrator sets it:
  - a worksite's **region**: Flanders, Brussels or Wallonia (`worksites.region`);
  - a project's **contract value excluding VAT**, in euro cents (`projects.contract_value_excl_vat_cents`), up to the same ceiling as a declared amount of works;
  - the company's **place in the chain** on that project: main contractor (hired by the client) or subcontractor (`projects.contract_role`);
  - the **subcontracting levels below the company**: none, one, or two or more (`projects.subcontracting_levels`), counted as a declaration of works counts them.

  Migration 0031 adds the four columns with checks. They are company facts, not personal data. The full chain, with each party, is BC2's graph and not part of this amendment.
- **Missing stays unknown.** A site without a region keeps every regional rule unknown (`region-unknown`, next action "record the region of this site", linked to the site page for administrators). A rule that needs a project fact the project does not record will be unknown the same way. No rule reads the project facts yet. They are stored so that BC2's rules can be added later as catalogue entries, each once its instrument and effective date are recorded.
- **Evaluation inputs.** The server reads the region from the stored site and the scope from the stored project, never from the request. `SiteFacts` carries them to the rules. The inputs of every evaluation, and of every evaluation kept as evidence, name them: `region`, `projectId`, `contractValueExclVatCents`, `contractRole` and `projectSubcontractingLevels`.
- **Stale.** A kept evaluation becomes stale when any of these facts differs on the day it is evaluated again, as it does for the declaration's facts. This includes a site moved to another project. A record kept before migration 0031 does not have these facts. A missing fact was not part of that evaluation, so it is not compared. Such a record goes stale only through its own facts, its rule version or its result. The Overview says which facts changed on a stale record, or that the rule or its result did. The server's comparison is the one that counts.
- **Access.** Only administrators record them. Regions go through `PATCH /worksites/{id}` (and `POST /worksites`), the scope through `PATCH /projects/{id}` (and `POST /projects`). The value arrives in euro with at most two decimals and is stored in cents. Fields left out keep their value, and null clears one. Bad values are refused with 422 and a reason (`unknown-region`, `range`, `cents`, `unknown-role`), and an old version is refused with 409.
- **What each role sees.** A supervisor reads the region of the sites they supervise that day, through the site and the compliance overview. They also see the project facts the evaluation read for those sites, as they already see the declared amount, except the contract value unless the company chooses to show it ([company choices](#amendment-company-choices-2-december-2026)). They cannot list or change projects. A worker sees neither: their own day lists the site's address and link, not its region, and the overview refuses them.
- **Screens.** A **Region** card on an administrator's site page. **Contract and chain** in each active project's row on the Sites page, in place of a separate page, so the first download stays within its budget. The Obligations card names, under each site, the region and project facts it read, or says they are not recorded. All of it is in English, Dutch and French.
- **Not in this amendment:** any regional or declaration-of-works rule; the chain graph, its parties and their declarations (BC2); deadlines; evaluation per worker.

## Amendment: company choices (2 December 2026)

Requested by the project owner on 2 December 2026, who asked that each construction company decide these two questions for itself. Implemented locally with synthetic data.

- **Two choices, both off until set.** An administrator sets them under **Settings → Compliance records** (`GET` and `PUT /compliance-policy`, migration 0032, table `compliance_policy`). Without a saved row both are off. A save carries the version it read (0 before the first save), and an older version is refused with 409 `stale-version`. Each change is audited with both values.
  - **Supervisors see the contract value.** When it is off, the overview leaves the project's contract value out of every input it returns to a supervisor, both today's and the kept records'. It says so with `contractValueShown: false`, and the card writes "contract value not shown to supervisors" instead of "not recorded". Staleness is still decided on the full facts, so a supervisor still sees a record go stale when the value changes. Administrators always see the value. The site's region, the place in the chain and the levels stay visible to supervisors, and a supervisor still cannot list or change projects.
  - **The data export lists kept evaluations.** When it is on, a person's data export gets a `complianceEvidence` section. It lists every kept evaluation the person kept or recorded a status on: the site's label, the day, obligation, rule version, state, reason, status and reference, and when that person kept it or recorded the status. It holds no other person's name. When it is off, the section is left out, as before.
- **Why off by default.** A foreman does not need a contract's value to act on an obligation, so it is shown only when the company decides they should see it. The export already holds everything about the person. Kept evaluations are company records about a site, so a company that treats them as the person's data turns this on.

## Amendment: duties per person on site (2 December 2026)

Proposed and accepted by the project owner on 2 December 2026, for the fourth slice of BC1. Implemented locally with synthetic data. It adds no rule and no obligation: it evaluates the existing rules for the other party they already name.

- **Who is a person on site.** On a day, every worker with an assignment to an active site that covers that day, as crew or as supervisor, whether or not they have a login. Flie evaluates from stored assignments only. A person who works on a site without an assignment is not listed, and the Overview says that the list follows assignments. Nothing about presence, time events or location is read.
- **What is evaluated.** For each such person and site, every obligation of the catalogue for the party `person-on-site`, from the same stored site facts as the company's evaluation (`evaluate(rules, obligation, facts, 'person-on-site')`). Today that gives *register arrival and departure* where CIaO applies to construction or concrete, and *register start, end and breaks* where it applies to cleaning. A validated rule version that gives the person no duty, such as CIAW, which is the company's, is not applicable to them (`no-duty-for-party`) whatever the site's facts, so a missing declaration does not make it unknown for them. This was settled while building the amendment: the version records who has a duty, so it is not a guess, and the company's evaluations do not change because every rule gives the company a duty. A rule that does give the person a duty is unknown for them for the same reason as for the site, and a rule without its recorded instrument, the declaration of works, stays unknown for every party. Unknown stays unknown, and is never shown to a person as "nothing to do". No fact about the person is read yet (employer, status as self-employed, posting); a rule that needs one will be unknown until that fact is stored, and is added only once its instrument and effective date are recorded.
- **Where it is shown.**
  - Administrators: under each site on the Overview's Obligations card, the people on site that day and each person's duties, in the same response as the site (`GET /compliance?date=`, a `people` list per site with the worker's id, name, site role and evaluations).
  - Supervisors: the same, only for the sites they supervise that day, as for the site evaluations. The contract-value choice still applies to the site's inputs; a person's evaluation carries no inputs of its own.
  - Workers: a new `GET /me/compliance`, beside the other `/me` routes, today only in the company's time zone, with no date accepted. It lists the sites the caller's own worker is assigned to today and their duties at each, with the rule versions and sources that decided them. It holds no other person, no site facts (amounts, contract value, chain) and no kept evaluation. A member without a worker record gets an empty list. Today shows it as a **My duties today** card, worded for the person: what to register, or that it is not known yet and to ask their supervisor.
- **Not kept.** Per-person evaluations are computed on request and stored nowhere. They hold no new personal data beyond the assignment and name the role already sees. Keeping them as evidence is a later amendment.
- **Cost.** The Overview reads one more D1 query, the assignments active on the day with worker names, whatever the number of sites. The worker's call reads the caller's worker, their assignments, those sites and projects, the day's declarations, a fixed number.
- **Not in this amendment:** kept evaluations per person, facts about a person (employer, self-employed, posting), a person's duties on another day, notifications, and anything sent to an authority.

## Amendment: deadlines (2 December 2026)

Proposed on 2 December 2026 and accepted by the project owner on 3 December 2026, for the fifth slice of BC1. Implemented locally with synthetic data. It adds no obligation: it records when the existing duties are due, only where the register records it.

- **A deadline is part of the rule version.** Each version records, per party, when its duty is due. Only two deadlines are recorded, both in [belgium.md](../belgium.md) with their sources:
  - **CIAW daily presence** (the company): each working day, before work begins (Welfare Act of 4 August 1996, arts. 31bis to 31octies).
  - **CIaO arrival and departure, and start, end and breaks** (the person on site): in real time, when it happens. The official service refuses a registration more than 10 minutes old (CIaO contract, since 11 December 2025).

  The company's duty to provide a means of registration, and the declaration of works, have no recorded deadline and show none. A changed deadline is a new rule version, as any change is.
- **Shown only when required.** An evaluation carries its deadline (`timing`) only when its state is required and its party has that duty. Unknown and not applicable carry none, so a deadline is never shown for something Flie cannot say is due.
- **Fixed wording, no clock.** The deadline is a fixed phrase ("before work begins each working day", "when it happens, at most 10 minutes late"), worded in three languages by the page. Flie computes no time of day from the plan: planned shifts may be drafts, and a deadline must not depend on them.
- **Kept records.** A kept evaluation's deadline follows from the rule version it kept, so nothing new is stored and staleness is unchanged.
- **Not in this amendment:** deadlines for the declaration of works, Catena or any regional rule; reminders or notifications; a computed time of day.

## Amendment: unknowns said once, and none to a worker (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data. It follows the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that an unclear rule is flagged once with a next step and that Flie must not add to the administrative burden. It changes only how the evaluations are shown; the rules, the evaluations the server returns and the kept records are unchanged.

- **Installation-wide unknowns once, at the top.** Three reasons for *not decided yet* come from the installation, not from a site: `rule-not-validated` and `period-not-validated` (the project has not recorded the law or the period) and `start-date-unknown` (nobody set the CIaO start date). They read the same on every site they reach and every day, and are settled once for the installation, so the Obligations page shows them once, above the sites, as **For the whole installation** with the obligations they concern, the reason and the next step (ask an adviser, or set the CIaO start date), and the Overview's **Obligations today** says them in one sentence each. A site's own lines and the counts per site and per project leave them out: a count names only what the site's own facts leave open, such as a missing region, declaration or contract.
- **No unknowns for a worker.** The fourth amendment had **My duties today** tell a worker that a duty is *not known yet* and to ask their supervisor. That asked every person on site the same question every day about something only the office can settle. The card now shows a site only where the rules ask the person to do something, and is hidden when no site does. The unknowns stay visible to the office, once, on the Obligations page with their next step, and per person in the **People on site** list under each site there. The principle that an unknown is never shown as "nothing to do" holds: the card says nothing rather than *nothing to do*.
- **Not in this amendment:** any change to `GET /compliance` or `GET /me/compliance`, which still return every evaluation, or to what is kept.

## Update, 5 December 2026: the CIaO start's instrument and the cleaning start date

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

The royal decree of 16 September 2026, art. 8, sets 1 January 2027 for arts. 124 to 131 of the Programme Act of 30 May 2026; 1 April 2027 is only in RSZ's notice, so the configured start date stays a company setting and its instrument is now recorded. The cleaning rule version's 1 September 2024 has no recorded source: the Programme Act of 26 December 2022, art. 48, says "at the latest on 1 January 2024". Until a person records the instrument, the rule catalogue should show that version's start as unverified; that is a proposal for the owner, not a change made here. See [ADR 0017's update](0017-official-attendance-ports.md#update-5-december-2026-the-ciao-starts-instrument-and-the-cleaning-start-date) ([legal sources](../legal-sources.md#cleaning-presence-registration-programme-act-of-26-december-2022)).

## Amendment, 6 December 2026: CIaO from 1 January 2027 (Fable review)

Accepted by the agent on 6 December 2026. Between 1 January 2027, when arrival and departure apply in law (royal decree of 16 September 2026, art. 8), and a later configured CIaO start, both construction attendance obligations read unknown, with the reason `ciao-in-law-before-configured-start`. Registration routing is unchanged. The rule versions now also cite the royal decrees of 11 February 2014 and 16 September 2026; the cleaning rule cites the Programme Act of 26 December 2022 and the royal decree of 15 May 2024, not the Welfare Act (art. 47). See the [Fable review](../legal-sources.md#older-readings-6-december-2026).


## Amendment: research-side deterministic proposition evaluation (19 December 2026)

Status: accepted by the agent on 19 December 2026 for the owner's explicit assignment; hosted verification pending. No change to runtime compliance, registration routing, company choices, worker blocking or government submissions.

The separate `scripts/legalfactory/applicability.py` evaluator accepts an explicit rule ID, scenario facts and applicability date against a trusted repository checkout. Its initial approved rule catalog is empty. LR7 ACTIONABLE retrieval is necessary but insufficient: independently reviewed semantic equivalence of the complete mapping, including every exception, transitional condition, actor, threshold, dependency and timing, is required. A mapping must be pinned by its canonical SHA-256, with distinct author and reviewer identities, review reference and date, and policy version. Those identities and the semantic review must be independently verified by the repository's review process before adding a catalog entry; strings in a catalog are not authentication. No narrative conversion or automatic approval is provided.

Admission uses the fresh evidence-validating Factory quality projection, exact proposition, assessment, source and dependency digests, independently qualified dimensions, explicit current temporal validity, and the material finding ledger. A missing, conflicting, stale, rejected or unresolved input yields UNKNOWN. Historical material observations without verified resolution are conservatively withheld, including those on dependencies. Evaluation only uses a closed, typed expression language with all/any/not and scalar comparisons. Thresholds use nonnegative integer cents or counts; dates are ISO calendar dates and review coverage is inclusive/exclusive. Missing or invalid facts propagate through strong Kleene three-valued logic; a proven false condition or proven exception can settle non-applicability without guessing other facts. A transition is an additional condition, never a guessed override. Obligation, prohibition, permission, exemption, deadline and conditional requirement are distinct modalities; APPLIES does not mean compliant, and NOT_APPLICABLE to one rule does not establish a general exemption. Timing is reviewed text, not an inferred date or deadline calculation.

The result includes the mapping, proposition, assessment-result, dependency and source digests, evidence passage references, projection commit, corpus and source-registry digests, policy, review reference and a deterministic condition trace when admission succeeds. No live rule is introduced in this slice. Synthetic Belgian construction attendance, employment, subcontracting, threshold, exemption and transition scenarios exercise the evaluator in `scripts/test-legal-applicability.py`, invoked by hosted legal CI. A subsequent independently reviewed mapping publication must supply actual authoritative passages and the verified semantic review; a synthetic test or clean CI cannot replace it.

This is a research-side library, not an exposed product endpoint, rule approval workflow or automatic deadline scheduler. The existing runtime engine and ADR 0061 remain unchanged.


## Amendment: strict proposition evaluation admission (20 December 2026)

Status: accepted by the agent on 20 December 2026; hosted verification of this amendment pending. The initial evaluator from PR #925 merged with successful required CI. No production rule is introduced.

Version 1.1 uses the existing trusted retrieval material-finding and history-reconciliation checks rather than the less restrictive finding observation ledger alone. OPEN and BOUNDED material findings and unresolved current-digest same-phase disagreements on the proposition or any bound dependency prevent affirmative evaluation. The selected assessment must be the sole projected reference for every required dimension and construction relevance, explicitly temporally valid at the requested date, and under the current policy. This is intentionally conservative: agreeing multiple assessments require a future explicit multi-assessment mapping contract rather than arbitrary selection. Invalid temporal attestations or history reconciliations, a non-current construction domain, changed checkout identity, unverified source registry bindings or absence of an authoritative cited passage prevent evaluation. Dependency application and repeal boundaries cannot be overridden by a positive legal-force assessment.

An admitted result now exposes authoritative evidence references, the assessment result reference and a sorted `unknownFacts` list for observed missing or invalid scenario facts, including calendar-deadline anchors. This list is diagnostic: a missing fact on an irrelevant branch does not necessarily block a proven decision. The existing calendar-day deadline support remains limited to reviewed offsets; neither applicability nor a calculated deadline proves compliance. No authentication of semantic approval identities, automatic rule conversion or production enforcement is added.


## Amendment: explicit multi-assessment rule bindings (20 December 2026)

Status: accepted by the agent on 20 December 2026; hosted verification pending. PR #959 merged with successful hosted CI. This amendment supersedes only the single-assessment limitation of version 1.1.

Version 1.2 permits a mapping to identify either one `assessmentId` (legacy form) or a canonical sorted list of two to 64 distinct `assessmentIds`. The chosen set must equal the union of **all** current projected references supporting every required legal quality dimension and construction relevance. Every individual reference must be qualified for its particular dimension and bound to the exact proposition digest, current policy, explicitly valid temporal assessment and result digest. Complementary assessments and multiple agreeing references can support a mapping; incomplete, extraneous, stale, conflicting or arbitrarily selected references cannot. Source and dependency bindings must equal the exact conflict-free union of all selected assessments. The existing source, material-finding, reconciliation, lifecycle and legal-force gates remain mandatory.

The semantic mapping digest includes the entire selected set and merged bindings. Evaluation provenance records the per-dimension reference sets and each assessment's result digest/reference and source/dependency digests; the legacy singular provenance fields remain for single-assessment mappings only. Real proposition kinds are normalized to the engine's uppercase modality tokens. This is a research-side admission contract, not an authenticated approval or approval migration. No production mapping is activated. Open semantic-receipt and distribution integrations must adopt the explicit multi-assessment contract before exposing it; they must not treat one supporting assessment as equivalent to the full reviewed set.

Synthetic regression tests cover complementary and agreeing assessments, exact source/dependency unions, omitted or unqualified references, stale or policy-mismatched records, conflicting digests, ambiguous identity and legacy compatibility. Only hosted CI provides verification.
