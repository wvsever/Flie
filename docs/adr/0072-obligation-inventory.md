# ADR 0072 — Obligation inventory and coverage matrix

Status: accepted by the agent on 2026-12-23 for ticket [BC32](../belgian-construction-plan.md#ticket-bc32) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it deploys nothing, spends nothing, files nothing, touches no credential, sign-in or personal data, and turns no rule into a block. Built locally; nothing is deployed. Register entry: [D-aef17912-3112-4b8d-9c03-be55fe4c44a2](../decisions-details.md#d-aef17912-3112-4b8d-9c03-be55fe4c44a2).

## Context

Flie's advice is spread over many pages, and what it does **not** do is written only in the project's own documents. A company cannot see which obligations stay entirely its own job. BC32 asks for one versioned list of obligations with, per row, what Flie covers, and a check that keeps the list true to the compliance engine, the register, the tickets and the ADRs.

## Decision

- **The list is code that ships with the release.** `frontend/src/app/pages/obligation-inventory-data.ts` holds the rows and a version number with its date. It is the same for every company and holds no company data, so there is no table, migration, API route or request. A new release is the only way it changes.
- **One row per obligation**, with a stable `OBL-` UUID v4: title, instruments with their articles, first and last day, region, who must act, trigger, deadline, evidence, official service, coverage, and the engine rules, register entries, tickets and ADRs behind it. Texts are in English, Dutch and French beside each other in the row, so a fact and its translations change together.
- **Unknown is never filled in.** A fact the [regulatory register](../regulations.md) does not record is `null` or an empty list and reads **Unknown** on the page. No row comes from general knowledge of the law; each names its register entry. A missing end date reads **No end recorded**.
- **Coverage has five values:** *not covered*, *recorded by hand*, *advice*, *connection in simulation* and *qualified connection*. *Advice* means that Flie works out from recorded facts that something may be due, in the engine or in a page's own rules; BC32's wording named only the engine, but most of Flie's advice (working time, ground works, economic unemployment) is worked out in the browser. No row uses the last two values: the CIaO adapter has run only against invented fixtures, not an authority's simulation, and the Catena adapter is not built.
- **A page for administrators**, `/obligations/inventory`, lazily loaded and linked from **Obligations**. Search, coverage and region filter the list in the browser. It says that it is no statement of compliance, that the list is not complete and that no specialist validated it. It does not say which obligations apply to the company.
- **Who sees it.** The route sits under the administrators' routes, so supervisors and workers are sent away from it. There is no server route to refuse them, and nothing secret to protect: the list is part of a public repository.
- **A check, `npm run check:obligations`,** part of `npm run check:repo` and so of `npm run check` and hosted CI. It fails when an engine rule has no row or more than one, when a row names a rule, register entry, ticket or ADR that does not exist, when a register entry has neither a row nor a stated reason to stay outside the list, when a row claims coverage without a ticket and an ADR, when a row with a rule claims less than advice, and on malformed IDs, days or empty translations. It reads the engine's rules from the source text, because the engine's module does not load without the backend's build; finding none is itself a failure.

## Consequences

Version 1 had 67 rows: 21 advice, 6 recorded by hand and 40 not covered. Version 2, of the same day, moves the ten-year insurance and the contractor recognition to *recorded by hand* ([BC36](../belgian-construction-plan.md#ticket-bc36)). Version 3 adds the Flemish dust rules, as advice ([ADR 0075](0075-flemish-dust-rules.md)). Version 4 moves lowering groundwater in Flanders to advice ([ADR 0093](0093-regional-rules-as-choices.md)) and the PC 124 travel allowances to recorded by hand ([ADR 0077](0077-wage-categories.md)). Version 5 moves excavated soil in Wallonia to advice ([ADR 0093](0093-regional-rules-as-choices.md)), and version 6 does the same for Flanders. Version 7 adds the Flemish rules for a rubble crusher on site, as advice. Version 8 moves the papers for a new gas installation in Flanders and Wallonia to advice and adds those of Brussels ([ADR 0079](0079-project-certificates.md#amendment-23-december-2026-papers-for-a-new-gas-installation-per-region)). Version 9 moves the notice of asbestos works to advice ([ADR 0093](0093-regional-rules-as-choices.md#amendment-23-december-2026-asbestos-in-every-region)). Whoever adds an engine rule or a register entry must add a row, or the check fails. Whoever builds a ticket updates the row's coverage and raises the version.

`frontend/package.json` now says `"type": "module"`, as the root and the backend do, so a script can load the data file directly. The page is a chunk of its own; the first download does not grow.

The list is not complete. Not in version 1: exceptional transport, the Walloon low-emission rules, first-aid and equipment registers, the full set of Breyne Act and consumer rules, and duties the register does not hold. The rows were written by an AI from the register, not from a new reading of the legal texts, and nothing is validated by a specialist. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A table an administrator edits.** The list is the project's knowledge, not the company's; a company's own notes would be a second, unverified source of law.
- **Generating the rows from the register's Markdown.** The register is a dated research log, not structured facts, and a parser would guess.
- **Putting the list in the compliance engine.** The engine decides from facts; most rows have no rule and must not look as if they had one.
