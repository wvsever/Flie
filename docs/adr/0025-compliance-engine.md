# ADR 0025 — Compliance engine, first slice

Status: accepted for ticket BC1 under the owner's approval of the Belgian construction direction ([D-2d3bbb36-63b3-407e-b5c1-d575f04266e8](../decisions-details.md#d-2d3bbb36-63b3-407e-b5c1-d575f04266e8)), 30 November 2026. First slice only.

## Context

BC1 asks for one place that evaluates which statutory obligations apply to a site on a day, from versioned rules, and shows the owner the result with the next action. The project's gate allows a rule only once its legal instrument, effective date and official contract are recorded, and requires anything unvalidated to show as unknown. One such rule already exists: the official attendance resolver (ADR 0017). The regulatory register holds research for many more, but most lack a recorded instrument or effective date.

## Decision

- **A rule is a recorded version.** `RULES` in `backend/src/domain/compliance.ts` lists versions with:
  - `obligation`;
  - a stable `version` id, never reused;
  - `region`, Belgian federal only so far;
  - `instrument`, the binding legal text as recorded in the register, or null;
  - `source`, the owning documentation page;
  - `effectiveFrom` and `effectiveUntil`;
  - `validated`, true only when the instrument, date and contract are recorded and the rule is modelled from them.

  Rules live in code, reviewed like code. Changing one means adding a version from a new date, never editing an old one.
- **A day is evaluated under the version in force that day.** A new version therefore changes how later days are evaluated, never earlier ones. A day before any recorded version is **unknown** (`no-rule-recorded`), never "no duty".
- **Three states, with a reason and a next action.** Each evaluation is required, not applicable or unknown. It carries the rule version, a reason code and a next action code; the page words them in English, Dutch and French.
  - **Unknown**, from any of: an unvalidated rule, missing site data, an unconfigured date, or an obligation that is not modelled. The engine never resolves it by a guess.
  - **Not applicable**, only for a recorded reason, such as works below the threshold.
- **The first two obligations.**
  - **Official attendance registration.** Validated, from the Welfare Act articles 31bis to 31octies, the Programme Act of 26 December 2022 for cleaning, and the Programme Act of 30 May 2026 for construction and concrete from the configured CIaO start date ([belgium.md](../belgium.md#what-the-regulation-says)). It reuses the resolver, so the answer matches the site page and the official attendance page. The next action depends on what applies and what is enabled:
    - CIAW without a provider: the Checkinatwork route of ADR 0020;
    - CIaO without a provider: each worker registers personally through an official route;
    - an enabled provider: registrations go through it;
    - a missing declaration: record it;
    - a missing start date: configure it.
  - **Declaration of works (Article 30bis).** Recorded as an unvalidated version: the register ([REG-8bdcdf61](../regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819)) holds thresholds and sources, but not the instrument and effective date. It is therefore always unknown, with the reason shown. It shows that the engine keeps an unvalidated rule visible instead of hiding it.
- **Server evaluation, page wording.** `GET /compliance` evaluates every open site for today. The rule versions and the site data are the server's, and the next ticket will store evaluations as evidence. Administrators see every open site, supervisors only the sites they supervise that day, and workers get 403. The **Obligations today** card on Today orders unknown first and words the result. It lists the rules with their instruments under **Rules and sources**, and never shows a blanket "compliant" badge.
- **No AI decisions.** Nothing in the engine is generated or inferred; it applies recorded rules to recorded facts.

## Consequences

- **Not built:**
  - evidence states (pending, confirmed, remarks, refused, stale);
  - storing an evaluation with its inputs and rule version as historical evidence;
  - chain and role applicability;
  - regional rules;
  - any obligation beyond these two.

  BC1 continues with stored evaluations and evidence. BC2 then validates the declaration of works once its instrument is recorded.
- **Adding a rule** needs its register entry to record the instrument and effective date first. The test that every validated rule names both keeps that true.
