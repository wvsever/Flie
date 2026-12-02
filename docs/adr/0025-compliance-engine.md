# ADR 0025 — Compliance engine, first slice

Status: accepted by the project owner on 2 December 2026, with its amendment, for ticket [BC1](../belgian-construction-plan.md#ticket-bc1). Implemented locally with synthetic data. Register entry: [D-6425421c-77c4-4b00-869a-be533bc2854e](../decisions-details.md#d-6425421c-77c4-4b00-869a-be533bc2854e). Nothing in it files, sends or certifies anything.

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
