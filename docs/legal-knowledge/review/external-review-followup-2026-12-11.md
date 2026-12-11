# External LR5 review follow-up — 11 December 2026

[Protocol](review-protocol.md) · [Factory plan](implementation-plan.md)

Base revision: `d3ae8d13720da101ef630f43908a656a9d87c664`. Five records are corrected on a dedicated branch; the sixth, lk-370dc726, was superseded by PR #223 before merge and is preserved unchanged from current main. This is an external GPT-6.2 **improvement**, not an authorized reviewer PASS. Original archive evidence, historical opinions, existing IDs and formal review status were preserved. The five retained edits are migrated to schema 1.2.0; applicability is PARTIAL. The input digests matched the two existing LR5 improvement results; no full corpus or local test run was available. Re-run the regular guard and independent Opus/Sonnet review before promotion.

## Remaining work and acceptance

| ID prefix | Remaining work |
|---|---|
| lk-f9a7bb47 | Extend exact archive quotation e15 for every notification field; confirm annexes; separate the statutory accident notification from the Fedris procedure change. |
| lk-62a7f441 | Check statutory scope/presumptions and separate sector equivalences from EU comparable-training exemption; never block check-in on missing evidence. |
| lk-46b2da9b | Verify the deposited CCT, generally binding decree (if any), effective date and actual coverage. Keep the general decree separate from PC 124 rules. |
| lk-b42ab5b7 | Check art. 3, 14° full definition/exclusions, Annex IV and implementing decrees; then split distinct duties and retain original ID as SPLIT with successor back-edges. |
| lk-d6c72927 | Review separate laboratory-recognition/accreditation proposition or existing equivalent; no technical validation by Flie. |
| lk-370dc726 | Split recognition/listing obligations by actors, triggers and consequences; inspect related records before creating duplicates. |

### Pesticides split design

Separate the public-space use prohibition and manager's nonchemical-technique duty; sensitive-site distances (strict less-than and parcel limits); groundwater zones (10 m diameter, 5 m radius); nature-conservation zones (their own derogation regime); non-derogable buffer zones; the limited art. 9 derogation and cumulative conditions; owner/manager verification of applicator requirements; advance exceptional-use report (two working days); public access restriction and notice (24 hours); and register retention (three years). Keep conjunctive eligibility tests intact; split separate actions and deadlines. Check whether a sibling already owns the 2024 notification or product restriction. Preserve all exact evidence, link existing records where appropriate, mark the original SPLIT only once all successor IDs and graph back-edges exist, and run dependency impact and duplicate checks.

Boundary scenarios: distance 49.99 m, 50 m, 50.01 m; distance 9.99 m, 10 m, 10.01 m; distance 4.99 m and 5.01 m from catchment centre (exact perimeter treatment requires source interpretation); parcel boundary; product authorisation requiring more than six metres; no derogation in buffer zone; prior notice in working days versus calendar days; public access until re-entry interval ends.

### Asbestos split design

Re-read the later PR #223 correction first: the interaction of art. VI.4-4, 11° and art. VI.4-21, 9° does not settle whether a recognised company may give simple-handling work to a listed-only subcontractor. Do not reinstate the earlier blanket prohibition. Separate durable relationship, training and restrictions on placed-at-disposal workers; subcontracting by recognised versus listed regime; zone/task delineation and own site-manager requirement; hermetically sealed-zone staffing; listed-company fixed storage and method-validation deadline; recognised-company notifications; and own-company exception (no third-party work). Use the existing related training and technical propositions rather than duplicate claims. Verify all neighbouring conditions and cross-references; a recognition-status condition alone is not full eligibility.

Boundary scenarios: recognised main contractor with recognised or listed-only subcontractor (distinguish recognition conditions from simple handlings; the disputed case is unknown); listed main contractor with either status; unknown recognition; two versus three trained people and zero versus one trained site manager; validation before, on and after the two-year deadline; own-company-only work versus third-party work. Keep each claim in the relevant regime.

### Safety training boundary cases

Exempted PC 124 entrant on 31 March 2026 versus 1 April 2026; no evidence versus demonstrated exemption; a new valid VCA qualification; worker outside PC 124; EU establishment with comparable training demonstrated or not demonstrated; new starter within or beyond one month. Treat binding status, start date, and missing evidence separately.

### Check and review

Run `python3 scripts/test-legal-factory.py`, `python3 scripts/legal-review.py fill` (targeted work only; inspect any changes), `python3 scripts/legal-review.py check`, `python3 scripts/legal-factory.py graph`, `python3 scripts/legal-factory.py validate`, `python3 scripts/legal-factory.py guard --base origin/main --worktree`, and `python3 scripts/legal-factory.py navindex --check`. Regenerate the navindex after actual splits; never hand-edit generated files. Validate and record results only after actual execution. Use normal exclusive leases for subsequent improvements. Do not weaken the policy or add an external model as a reviewer. No runtime rule, compliance certification, government filing, deployment, or worker block.
