# ADR 0056 — Version dates of quoted legal text

Status: accepted by the agent on 2026-12-09 at the owner's request ("write the ADR and build steps 1 and 2 and fill them for the propositions. I think dates are important"). This is repository research infrastructure. It changes no application code, compliance rule, sign-in or personal-data handling.

## Context

A research proposition quotes archived legal text through a version-bound passage ([ADR 0054](0054-legal-knowledge-navigation.md)). Until now, the only record of when a quoted wording applied was free text in its `limitations`. Nothing warned when a quoted version ended.

On 9 December 2026 the saved copy of VLAREM II (`flemish-vlarem-ii-1995`, Codex Vlaanderen) showed 48 provisions ending on 10 December 2026 and 16 ending on 11 December 2026. The copy does not hold the versions that replace them. The research for batches P1-081 to P1-085 found this only by reading the article headers by hand.

The passage index already has `versionStart` and `versionEnd` fields. They were filled only for Codex JSON sources. Codex documents that `legal-sources.ts` converts to plain text (`codex-text`) carry the same publisher dates as article headers, `<type> <number> (vanaf START[ tot END])`, but the index left them empty.

## Decision

1. **Index dates for converted Codex text.** `legal-index.py` reads the converter's article headers after the `ARTIKELEN` (or `TOEKOMSTIGE ARTIKELVERSIES`) line and gives every following line of that version the header's start and end dates. END is the version's last day, as in the table of contents (`03/11/2026 - 10/12/2026` against `tot 2026-12-10`). Only the dates are set. Passage boundaries and passage IDs do not change. A passage whose lines belong to two dated versions gets no dates. This happens when an annex header is not a passage boundary: 31 of the 6,324 VLAREM II passages.
2. **Each quotation records its version dates.** Proposition schema 1.1.0 requires `versionStart` and `versionEnd` on every evidence item: `YYYY-MM-DD`, or empty when undated or open-ended. They are derived, never typed. `legal-review.py fill` writes them from the archived lines the quotation stands on. Those are more precise than the passage row when a passage straddles two versions. `fill` edits only the schema version and the date lines and keeps each file's formatting. `check` re-derives the dates and fails on any difference, naming `fill` as the fix. A 1.0.0 file fails the same way, so propositions written on other branches are upgraded with one command.
3. **The check reports each proposition's version period.** `check` computes the period in which every quoted version applies, from the latest start to the earliest end. It reports a status: `IN_FORCE`, `ENDS_SOON` (60 days by default, `--ends-soon-days`), `ENDED`, `NOT_YET_IN_FORCE`, `EMPTY` (the quoted versions never overlap) or `UNDATED`. It warns on standard error for the first four of these that need attention. Warnings do not fail the check: research on a superseded version stays valid history. `--today` fixes the reference date for reproducible output.
4. **Dates are not part of the proposition hash.** A review binds to the claims (`proposition_digest`). Derived dates and the schema version are left out, so a schema upgrade or a date correction does not invalidate a review. The source hash in each evidence item still binds the text.

A version period says when the archived wording was the publisher's current version. It is not a finding that a rule applies to a company, and it never makes a rule executable ([ADR 0025](0025-compliance-engine.md)). Rule effective dates, deferred commencement and transitional periods still need a reviewed reading of the text.

## Result on 9 December 2026

After the fill, 538 of 4,621 propositions are dated:
- 529 `IN_FORCE`;
- 6 `ENDS_SOON`: Energiebesluit premium rules quoting versions that end on 31 December 2026;
- 3 `ENDED`: VLAREBO subsidy and exploratory-investigation rules quoting versions that ended on 5 December 2026.

The other 4,083 are `UNDATED`, because their sources (EUR-Lex, Justel, PDF and HTML copies) carry no machine-readable version dates. Dated VLAREM II quotations come from articles with a start date. Articles the publisher left undated (`(vanaf )`) stay undated.

## Alternatives rejected

- **Hand-typed effective dates on each proposition.** They would drift from the archive, cannot be checked mechanically, and would mix "version of the text" with "when the rule applies".
- **Splitting passages at every dated header.** This would change passage IDs, and every proposition that cites them would need re-authoring.
- **Failing the check on ended versions.** Ended versions are legitimate history. A warning and a reported status are enough to queue a re-check.

## Follow-up

- An optional, hand-authored field for a rule's own dates (commencement, transitional period, past deadline), each backed by quoted evidence, is a possible later amendment. It is not part of this decision.
- Version dates for other formats (Justel consolidations, EUR-Lex) need their own parsers and are not part of this decision.
- When a source is saved again, re-run `legal-index.py --build`, then `legal-review.py fill` and `check`. A changed source hash still invalidates citations as before ([legal knowledge workflow](../legal-knowledge/README.md)).

## Amendment: future Codex versions — 9 December 2026

Status: accepted by the agent on 2026-12-09 at the owner's request to re-check the propositions flagged by the first run against the new versions.

The first run flagged 9 propositions whose quoted versions had ended or would end soon. Their successor versions were already in the archive: Codex JSON lists the versions that start later under `ToekomstigeArtikelVersies`, which the index did not read. `legal-index.py` now indexes those future versions after the current ones, so adding them moves no existing passage and changes no passage ID; on 9 December 2026 they added 745 passages. A future item has no `ArtikelVersie` wrapper, and its locator says `ToekomstigeArtikelVersies`. Publisher dates are kept as given: a start of `2900-01-01` is Codex's placeholder for a date the government or minister still has to set, so such a version reports `NOT_YET_IN_FORCE`.

A proposition on an ended or ending version stays as history. The re-check writes a successor proposition that quotes the new version and records what changed, and adds a limitation to the old one that names the successor ([re-check report](../legal-knowledge/research-results/version-recheck-2026-12-09.md)).
