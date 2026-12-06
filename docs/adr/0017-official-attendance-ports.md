# ADR 0017 — Official attendance ports, policy and submission lifecycle

Status: proposed and implemented locally for BE2 on 30 November 2026, with a mock provider only, and accepted by the project owner on 5 December 2026. Register entry: [D-1259376f-2cbf-4a29-86a3-a89d3179f875](../decisions-details.md#d-1259376f-2cbf-4a29-86a3-a89d3179f875). Builds on [D-c6725738-dbf8-4fc3-b344-2e4d1ae609ec](../decisions-details.md#d-c6725738-dbf8-4fc3-b344-2e4d1ae609ec) (both adapters) and the findings in [Belgian statutory attendance](../belgium.md).

## Context

BE1 showed that both Belgian services can be signed for in a Worker. Before any real adapter, Flie needs three things: one place that decides which service a registration belongs to, if any; a way to send it that cannot send twice or claim success without a receipt; and a guarantee that internal time never turns into an official registration by itself. Applicability depends on the activity, the declaration of works and a start date whose legal instrument is not confirmed, so it must be data and configuration, not code paths.

## Decision

- **Pure policy.** `resolveProvider` in `backend/src/domain/official-attendance.ts` returns *none*, *review* or a provider (CIAW or CIaO) with its registration model. The rules:
  - **Construction and ready-mixed concrete:** covered at €500,000 or more excluding VAT. CIAW applies before the configured CIaO start date, and CIaO from it, by Brussels calendar day. Concrete before the start date goes to review.
  - **Cleaning:** CIaO since 1 September 2024. The threshold is €30,000 with no subcontractor, €5,000 with one, and none with two or more.
  - **Other activities:** *none*.
  - **Meat (not modelled), an unknown activity or declaration, or an unconfigured start date:** *review*. A person decides; Flie never guesses. Since 30 November 2026 ([ADR 0025](0025-compliance-engine.md)), a declared construction or concrete amount below €500,000 is *none* even without a start date, because CIAW and CIaO share that threshold.
- **Timing guards.** CIaO takes a registration only when it is at most 10 minutes old and not in the future. An offline tap is therefore refused, never queued. CIAW takes a presence for today or tomorrow only (today only since the [amendment of 3 December 2026](#amendment-no-anticipatory-ciaw-registration-3-december-2026)).
- **Ports.** `OfficialAttendanceProvider` (register, lookup), `SubmissionStore` and `DeclarationSource` live in `backend/src/application/official-attendance-ports.ts`, so adapters stay in `src/integrations` and another country can add its own.
- **Lifecycle.** A submission is keyed by the client's mutation id and stored as *prepared* before anything is sent. A conditional update takes the dispatch lease (*dispatching*, 30 seconds) and sends once. The outcome is one of three:
  - *received*, only with a non-empty receipt reference, which the table enforces;
  - *rejected*, with the provider's codes;
  - *outcome-unknown*, for a timeout, a transport error, an empty receipt, or a lease that expired after a crash.
  A replay returns what is stored and sends again only from *prepared*. An unknown outcome is settled only by the provider's documented lookup, by an administrator, or by a person; it is never sent again automatically.
- **Who may register.** CIaO: only the worker, for themselves; nobody registers another person. CIAW: an administrator, as the company's representative once the company holds the mandate. A supervisor role grants no government mandate.
- **Separate from internal time.** Nothing in time recording calls this code. No provider is enabled by default: `officialProviders(env)` returns none unless `OFFICIAL_ATTENDANCE_MOCK=enabled`, and then only the mock, which sends nothing anywhere. No deployment configuration sets it.
- **Data.** `official_submissions` (migration `0021`) holds the worker, site, declaration reference, action, times, state, receipt and problem codes. It holds no national register number; that belongs to a restricted mapping that a real adapter will need. Each submission appears in the person's privacy export, blocks ended-record retention of its worker and site, and is audited by identifiers only.

## Consequences

- **What a real adapter must do:** implement `register` and `lookup` against the contract in [belgium-sources.md](../belgium-sources.md), map identifiers from the restricted store, and pass BE3 in simulation.
- **Not built yet:**
  - where a site's declaration of works (activity, amount, reference) is stored;
  - the HTTP routes and screens for an explicit official registration and for reconciliation;
  - retention of submissions;
  - the CIAW cancellation operation.
- **Reasonable starting assumptions, to confirm in BE3 and with RSZ:** the 30-second lease and the Brussels-day boundary.

## Amendment: declarations of works and an explicit registration through the mock (30 November 2026)

- **Declarations per site.** `site_declarations` (migration `0023`) holds, per worksite and date range, the activity (construction, ready-mixed concrete, cleaning or other), the 13-character declaration reference (digits and letters without I and O, stored in capitals), the total amount excluding VAT in euro cents and, for cleaning only, the subcontracting level (0, 1, or 2 for two or more). Ranges of one site may not overlap. Only administrators record or remove them, by version, and each change is audited by identifiers only. `D1DeclarationStore` is also the `DeclarationSource` the resolver reads. A declaration holds no personal data, sends nothing, and goes with its site when ended-record retention deletes an archived site.
- **Today's decision on the site page.** `GET /worksites/{id}/official` gives administrators the declarations and the resolver's decision for today in the company time zone: *none* with its reason, *review* with its reason, or CIAW or CIaO, and whether that provider is enabled. `CIAO_START_DATE` (YYYY-MM-DD) sets the construction start per installation; unset or malformed, construction and concrete go to *review*.
- **Routes.** `POST /official-submissions` submits one registration; `POST /official-submissions/{id}/reconcile` lets an administrator settle an unknown outcome by lookup; `GET /me/official` lists, for the signed-in worker, today's planned sites where CIaO applies and is enabled, and their own registrations of today.
- **Planned sites only.** A submission is now refused with 409 `official-not-planned` unless the worker has an effective assignment at the site on the registration day. Anyone but an administrator is refused with 403 before anything about the worker or the site is read.
- **The mock only on a loopback host.** `officialProviders(env, hostname)` returns the mock only with `OFFICIAL_ATTENDANCE_MOCK=enabled` and a loopback host, as the development sign-in does. The browser-test server sets the flag on the command line; no configuration file sets it.
- **Today.** A separate **Official registration** card appears only where `GET /me/official` lists a site, so never in a deployment. It says that the test provider sends nothing to the government and that it is separate from working time. **Register arrival** and **Register departure** are disabled offline and nothing is queued. A lost answer offers **Try again**, which resends the same request with the same id and time, so it cannot register twice; after 10 minutes the server refuses it. Each registration of today is shown in words: prepared, being sent, received with the reference, refused with the codes, or not known, with the advice not to register again.
- **Not done:** the CIAW presence screen for administrators, the reconciliation screen, the two real adapters and the restricted mapping of national register numbers.

## Amendment: the administrator's day, CIAW presence through the mock, and retention (30 November 2026)

- **One day for administrators.** `GET /official-attendance?date=` (default today, company time zone) returns, for every site with a declaration in force that day, the resolver's decision, whether that provider is enabled and the workers planned there; every submission registered for that day; and every unsettled submission of any day (prepared, being sent or of unknown outcome). Names, order and wording are the page's work: the **Official attendance** page, reached from Today's administrator card and the site's declaration card, lists unknown outcomes first.
- **CIAW presence.** Where CIAW applies and its provider is enabled, the page offers **Register presence** for each planned worker without one, for today and tomorrow only (today only since the [amendment of 3 December 2026](#amendment-no-anticipatory-ciaw-registration-3-december-2026)); the server refuses any other day and an unplanned worker as before. A lost answer offers **Try again**, which resends the identical request.
- **Checking with the service.** **Check with the service** calls the reconcile route, which looks the submission up and never sends it again; it stays *outcome-unknown* while the lookup cannot tell.
- **Retention.** `officialSubmissionYears` (migration `0024`) is a new period in the retention policy, unset by default. The nightly run then deletes, at most 100 a night, received and rejected submissions last changed before the cutoff, with their audit events, before ended records are considered. A submission that is prepared, being sent or of unknown outcome is never deleted. Audit events about a removed declaration or submission go with the audit period, like other records that no longer exist.
- **Not done:** the two real adapters, the restricted mapping of national register numbers, and cancelling a CIAW registration.

## Amendment: no anticipatory CIAW registration (3 December 2026)

**Status:** accepted on 3 December 2026 by the project owner, who directed that Flie, aiming for a release in 2027, follows the rules that apply from April 2027 ([D-b6a9d062-9586-458b-bd64-046363bdbd2a](../decisions-details.md#d-b6a9d062-9586-458b-bd64-046363bdbd2a)).

- **Context.** The royal decree of 16 September 2026 (Gazette of 25 September 2026), articles 2, 5 and 6, removes anticipatory registration from the Royal Decree of 11 February 2014, from 1 January 2027 (article 8). Registration is immediate only, and its time is RSZ's receipt timestamp (article 4) ([sources](../belgium-sources.md#sources-added-on-3-december-2026)). The CIAW contract still accepts tomorrow's date.
- **Decision.** `timingProblem` takes a CIAW presence for the company's today only; tomorrow and past days are refused with `date-not-allowed`. The official attendance page offers **Register presence** for today only. The rule applies at once rather than from 1 January 2027: registering today was always allowed, so nothing lawful is lost.
- **Consequences.** An administrator can no longer register tomorrow's crew the evening before. Until the CIaO start date, the day's presence must be registered on the day itself, before work begins.

## Update, 5 December 2026: the CIaO start's instrument and the cleaning start date

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

- **Construction start.** The royal decree of 16 September 2026 (Gazette of 25 September 2026), art. 8, brings arts. 124 to 131 of the Programme Act of 30 May 2026 into force on 1 January 2027. No text read names 1 April 2027, which is in RSZ's notice only. The instrument is now recorded; the start stays the configured `CIAO_START_DATE`, and Flie claims no tolerance RSZ may announce ([legal sources](../legal-sources.md#cleaning-presence-registration-programme-act-of-26-december-2022)).
- **Cleaning start.** The Programme Act of 26 December 2022, art. 48, brings the cleaning presence registration into force on a date the King sets "and at the latest on 1 January 2024". The 1 September 2024 used in the Decision above and in the cleaning rule version has no recorded instrument. It is an open question, not a code change, until a person records the royal decree or other source. *Update, 5 December 2026:* the royal decree of 15 May 2024, saved by the project owner and read that day, enters into force on 1 September 2024 (art. 13) and sets how the registration is made; it executes arts. 24, 25, 31 and 37 rather than art. 48, so the code's date now has a recorded instrument and the question stays open only for a specialist's confirmation ([legal sources](../legal-sources.md#cleaning-presence-registration-programme-act-of-26-december-2022)). Art. 49 of the same act, on a date still to be set, removes the thresholds for cleaning; a new rule version would apply from that date.
- Since 11 April 2026, a contractor or employer who registers themself records arrival and departure only (art. 38, second paragraph, as amended by the Act of 16 March 2026).

## Update, 6 December 2026: the legal start and the owner's decisions

A dated note; the accepted text above stands as written.

- **Legal start and RSZ's service date.** The 3 December amendment's status records the owner's direction to follow "the rules that apply from April 2027". The owner's decision of 6 December 2026 refines the date ([D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc](../decisions-details.md#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc)): the registration at each arrival and departure applies in law from 1 January 2027 (Programme Act of 30 May 2026, arts. 129 and 131; royal decree of 16 September 2026, art. 8), and 1 April 2027 is at most the date of RSZ's CIaO service for construction. `CIAO_START_DATE` stays a value the company sets, Flie states no tolerance for January to March 2027, and the 2027 release ships with every official provider disabled.
- **Cleaning start.** The chapter on cleaning entered into force on 1 January 2024, and the registration could be made as specified from 1 September 2024; the cleaning rule keeps 1 September 2024 ([D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2](../decisions-details.md#d-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2)).
- **Code.** The comment on `ciaoStartDate` in `backend/src/domain/official-attendance.ts` now gives both dates; no rule changes.

## Rule check, 6 December 2026

A check of the rules against the saved texts, after the owner's instruction that the rules follow the law (D-9250cb00-9bef-487c-ad5d-1c6dd9ae7621). An AI reading, not legal validation.

- **The obligations follow the law's date for construction.** Welfare Act arts. 31ter, § 2, 6°, and 31sexies, § 1, as amended by the Programme Act of 30 May 2026, arts. 124 and 127, register each arrival and departure, and the royal decree of 16 September 2026, art. 8, puts that chapter in force on 1 January 2027. The compliance engine now asks the resolver with that date: CIAW is required until 31 December 2026 and CIaO arrival and departure from 1 January 2027, whether or not `CIAO_START_DATE` is set, and a configured start before 2027 no longer moves the duty earlier. `CIAO_START_DATE` still decides which service Flie sends to, and the days from 1 January 2027 to a later configured start stay unknown (`ciao-in-law-before-configured-start`), as decided on 6 December 2026. The site page's resolver is unchanged.
- **Cleaning before its decree.** The resolver no longer says "no registration" for cleaning from 1 January to 31 August 2024: the chapter was in force (Programme Act of 26 December 2022, art. 48; D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2) while the royal decree of 15 May 2024 applied only from 1 September 2024 (art. 13). Those days go to a person (`cleaning-before-decree`); before 1 January 2024 cleaning is not covered.
- **Confirmed unchanged.** The €500,000 threshold, the amount itself included (art. 31bis, § 2, amount of the royal decree of 15 February 2016); the cleaning thresholds of €30,000 and €5,000 and none with two or more subcontractors (Programme Act 2022, art. 22, 2°; royal decree of 27 December 2007, art. 31), because art. 49 of the 2022 Act is still not in force in any saved text (art. 52; Act of 27 June 1969 as updated to 2 July 2026, "onbepaald").
