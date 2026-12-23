# Handover: BC27, BC29 (item 178), BC41, BC42, BC44, B1 and B3

Written 23 December 2026. Everything below was merged into `main` through PR #531. Nothing is pending on a branch. This page lists what was built, what is still open, and how to pick each item up. It isn't part of the repository; the repository's own pages (named below) are the record.

## 1. What is on main

| Ticket | Built | ADR | Migrations |
|---|---|---|---|
| BC41 | The work-rules hours, entered once in settings; quiet notes on the Plan page for shifts outside them, plus the 1960 Act Saturday note (owner item 188) | 0063 | 0091 |
| BC42 Part A | The notice helper at `/plan/economic-unemployment`: last notice day under both counts, prior message to the RVA, limits, monthly message, printable notice | 0064 | 0098 (company's choice of count) |
| BC42 Part B | "No work, economic reasons" days on the plan, notice records with the RVA number, per-worker counts, the RVA monthly checklist (page `/economic-unemployment`) | 0064, "Part B as built" | 0100 |
| BC29 item 178 | The mark per engagement: manual, other or unknown, set by administrators on Workers | 0050, "As built" | 0099 |
| BC44 | The welcome record on the ready-to-start check; the agency worker's workstation sheet and health surveillance (sheet only where surveillance applies) | 0065 | 0092, 0097 |
| BC27 | The ground-works flag with the KLIP reference on work orders; unmapped cable or pipe findings offline with photos; the KLIP ready-to-start note; the Walloon 24-hour note; the 40-working-day early-request note | 0066, 0069 | 0093 |
| B1 | Itemised, versioned quotations; the accepted version becomes the project budget; tax grouped per rate; administrators only | 0067 | 0094 |
| B3 | Invoices, progress claims and credit notes; gap-free yearly series; each approved item billed once; seven-year archive date; CSV export | 0068 | 0095, 0096 |

Owner decisions: [D-6b0ae46c](docs/decisions-details.md#d-6b0ae46c-f56d-497e-996a-5f12097b712d) (items 191 and 192) and [D-8decdb08](docs/decisions-details.md#d-8decdb08-01de-49df-bb37-6c2b38d7e1bf) (item 178, BC42 Part B, and the invoice points). Open question on the notice count: [Q-815241d0](docs/open-questions-details.md#q-815241d0-7ca9-43fa-af7e-952bc450058d).

Last full local check on the branch head before merging (16 December 2026, `CHECK_JOBS=1 npm run check`, 763 s): every step passed.

- **Tests:** 549 backend unit, 1004 Worker and 21 Node.js host tests; 955 Angular tests; 27 demo walk steps; 320 browser tests.
- **First download:** 299.29 of 300.00 kB.

Main has moved on since then: its newest ADR is 0070 and its newest migration 0100. **Check `ls docs/adr` and `ls database/migrations` for the next free numbers before starting.**

## 2. Open work, by whether it needs the owner

### Can be built now (no new owner decision, no new law)

1. **Link invoice lines to accepted quotation lines (B3 to B1).**
   - **What is ready:** the columns already exist (`source_kind`, `source_id`, `source_key`, `source_quantity`, `source_revision`; see ADR 0068, "Source reference for quotations"), so no table rebuild is needed.
   - **What to add:**
     - a `quotation-line` source kind;
     - a picker on the invoice page offering the accepted version's lines;
     - server checks that the quotation is accepted, belongs to the invoice's project and is at the stated version.
   - **How much a quotation line caps billing** is still the owner's call (ADR 0068 lists it), so build the link and show the billed-versus-quoted quantity as advice. Don't refuse a claim above the quote.
2. **Merge the two tax-code lists.** B1 and B3 each created their own company tax codes. Make one list, migrate the rows, and keep the rule that a code is the company's own entry, never a VAT rate shipped as law.
3. **Item 178's mark in the remaining PC 124 notes.** So far only the Saturday note on Hours and the yearly hours read it. Still to switch to the mark:
   - the notes on mobility, the weather day, rest days and construction catch-up rest;
   - the decree-213 counts on the Plan page.

   The safety refresher and payroll keep their own PC 124 mark. Run the acceptance scenario in ADR 0050's amendment: worker A manual, worker B office staff, the company on 124; a Sunday shift notes only A.
4. **BC42: plan a crew or a whole site in one action.** Today it's one worker at a time, up to 70 days. Same server checks per worker (a supervisor only for their own sites); one batch and one audit event per worker.
5. **BC41 deferred items** (ADR 0063, "Not built here"):
   - different fixed hours per day, and more than one window a day;
   - a note below the minimum daily hours;
   - the one-time suggestion of a framework from six months of planned shifts.
6. **BC44 deferred item** (ADR 0065): recording the sheet or a welcome from the Workers page, for a newcomer not planned today or tomorrow.

### Need the owner first

The owner checklist is `docs/owner-decisions.md`.

- **Peppol or a PDF for business customers (B4).** Open.
- **How an accepted quotation line caps billing.** Open (see item 1 above).
- **Partial credits.** The owner left them unbuilt on 16 December 2026; build only if asked.
- **The BC44 first-aid card for workers.** It needs its own amendment and is off by default under Settings → Company choices (ADR 0065). It adds to a worker screen, so it needs the owner's or the company's switch.
- **BC27, any penalty wording or a "late" state for the Walloon notice** (ADR 0069, Deferred). A specialist reads art. 17, 3°/1 with art. 17/1 first.

### Blocked on texts or outside confirmation (record, don't build)

- **BC42:** still missing or unconfirmed:
  - the RVA application's own fields, which the checklist shows as unknown;
  - the control card beyond its one line, and the normal-wage amount;
  - the return-to-work equivalences of the royal decree of 3 May 1999, frost periods and other employers' days;
  - whether the 24 days count per worker or per employer;
  - a social secretariat's confirmation of the counts.
- **B3:**
  - Whether series must restart each year: no saved text says; kept as built and recorded as unknown.
  - The rounding rules of EN 16931 and Peppol BIS: checklist item 162; the standard isn't saved.
- **BC27:** plan validity and a plan-request term. No saved text sets them (checklist item 112).
- **Not validated:** none of the legal wording in these slices has been reviewed by Fable or a specialist ([D-d511adb2](docs/decisions-details.md#d-d511adb2-9424-490a-a640-d6a153b274d6)).

## 3. How to work on these

- **Rules:** follow `AGENTS.md`:
  - frontend first; the server keeps authorization, integrity, storage, audit and retention;
  - en/nl/fr texts; advice never blocks; worker screens unchanged unless a company choice switches a feature on;
  - every new page reachable from `frontend/src/app/shell/shell.ts`, with `tests/e2e/shell.spec.ts` extended;
  - demo data in `scripts/demo-data.ts` and `scripts/demo-fixtures.ts`, then `npm run demo:snapshot`. Never hand-edit or hand-merge `database/seed/demo-company.sql`; regenerate it.
- **First download:** at 299.29 of 300 kB, so new UI must live in lazily loaded pages. Importing anything new into the shell or the main bundle fails `check-bundle`. When a build grows it, moving template expressions into the component has recovered a few hundred bytes before.
- **Full check:** run `CHECK_JOBS=1 npm run check` (about 13 minutes).
  - With `CHECK_JOBS=2` it once failed without a failing test: a Worker test file started while the build replaced `frontend/dist`.
  - Use `CHECK_PORT_OFFSET=<n>` when several worktrees run checks side by side; on four cores, more than two or three parallel checks time out browser tests.
- **Registers:** a new ID is `<prefix>-` plus `crypto.randomUUID()`, written once in the index and once as the details heading. `npm run check:repo` validates them. It reads `git ls-files`, so during a merge it reports false duplicates until the files are `git add`ed.
- **When main collides with your numbers** (ADRs, migrations, owner items), renumber yours before merging. Then check every `00NN_name` reference against the real files, because a naive replace bumps a number twice.
- **Pull requests:** add `queue:ready` when complete; the merge queue syncs, reruns CI and merges. Never merge yourself or set worker-managed labels.
- **Docs to update with each slice:**
  - STATUS.md, the ROADMAP status column;
  - `docs/implementation-plan.md` (ticket row and **Current state**);
  - the ticket rows in `docs/belgian-construction-plan.md` and `docs/commercial-and-hosting-options.md`;
  - `docs/feature-details.md`, `docs/data-model.md`, `docs/privacy-inventory.md` for personal data;
  - the evidence page with actual results, `docs/demo-guide.md`, and the release notes the check requires.

## 4. A copy-ready prompt for the next session

> Read `AGENTS.md`, then ADRs 0067 and 0068 (including their amendments) and the B1 and B3 rows in `docs/commercial-and-hosting-options.md`. Build the link from invoice lines to accepted quotation lines using the existing `source_*` columns (`source_kind = 'quotation-line'`). Show billed-versus-quoted quantities as advice, never a refusal. Merge B1's and B3's tax-code lists into one. Take the next free ADR amendment and migration numbers from main. Add API tests for administrators only, a quotation that isn't accepted, another project's quotation, a stale version and a replayed mutation, plus Angular and browser tests, demo data and the demo guide. Update the docs listed in AGENTS.md. Run `CHECK_JOBS=1 npm run check` and report actual results.
