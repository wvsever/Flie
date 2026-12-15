# P1-101 to P1-105 follow-up — 2026-12-10

Follow-up of the [second-opinion review](p1-101-105-review.md) of legal research P1-101 to P1-105, done at the owner's request: the texts the research and review named as missing were saved with `scripts/legal-sources.ts` (listed under "From legal research P1-101 to P1-105 and its review" in [texts to download](../../texts-to-download.md)), the whole Gazette issue of 29 April 2019 was cut to an excerpt, and the open points of the review were settled. The work was done by AI agents (Claude Opus 5.5), one for the sources and three for the propositions. Every proposition changed here carries a `CORRECTED` second opinion that points to this report.

**This is not a review record.** Every proposition keeps `review: null` and status PROPOSED. `python3 scripts/legal-review.py check` passed after these changes.

## Summary

- **Sources saved:** the Flemish accessibility amending decree of 18 February 2011, Justel's lists of implementing decrees of the Brussels road-works ordinance of 3 May 2018, of the road-works decree of 4 April 2019 and of the RENOLUTION decree of 31 March 2022, the Brussels soil ordinance of 5 March 2009, the special act of 6 January 1989 on the Constitutional Court, and the EU waste shipment regulations 1013/2006 (superseded) and 2024/1157. The federal grid code pages of the 29 April 2019 Gazette issue are kept as their own excerpt, `federal-grid-code-royal-decree-2019-04-22-gazette`, because Justel answered with a CAPTCHA.
- **Gazette excerpt:** `brussels-roadworks-decree-2019-gazette-annexes` now holds only PDF pages 220 to 266 of the issue (the charging-points decree of 28 March 2019, the road-works decree of 4 April 2019 and its annexes), with `excerptOf` recording the original hash. It is no longer pinned as awaiting the owner in `scripts/legal-personal-data.py`, and risk K-fba9c3e2 records the cut. Rewriting older commits that still hold the whole issue remains the owner's decision.
- **Duplicates:** the 14 P1-101/P1-103 pairs on the road-works decree were settled by keeping the P1-101 proposition (Justel consolidated text), folding in what only the P1-103 twin had with quotes from the Gazette excerpt, and deleting 18 P1-103 files.
- **Accessibility:** art. 25 is settled by art. 20 of the 2011 decree (45 cm shell, 50 cm finished; the 2009 values had been swapped by mistake). A register entry for building accessibility, REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62, was added and the 22 accessibility propositions use it.
- **LEZ:** `lk-6cb3b27c` now presents the annulled 21 March 2025 wording as historical, with ruling 174/2025 and successor `lk-33a546b7` named.
- **References:** `lk-f1e1ecf9`, `lk-8c1151bc` and `lk-b162e4bb` named deleted propositions in their limitations; the names were replaced by the kept ones (text only, no change of claim).

## Still open

- Annexes 1 to 6 of the road-works decree are readable only when rendered; their text layer is garbled and no free text copy exists (OCR needed).
- The recognition of the Flemish accessibility advisory bodies (art. 39) was not found.
- Whether the RENOLUTION scheme still accepts applications is not shown by any saved text.
- The Walloon R.T. Gaz and the CWaPE connection regulation set different gas deadlines; which applies is not settled.
- The research assignment snapshot still lists packages with the old passage IDs of the cut Gazette source (P1-101 to P1-103, P2-016, P3-104 to P3-107); it needs regenerating from a fresh review queue.
- The batch reports [P1-103](p1-103.md) and the review keep the names of the deleted files as history.

## Brussels road works: duplicates, excerpt and commencement

Done on 10 December 2026 by Claude Opus 5.5, at the owner's request, on the propositions that `legal-review.py check` rejected after the 29 April 2019 Gazette issue was cut down, and on the 14 P1-101 road-works propositions. The changes follow the precedent in [p1-066-070-review.md, "Duplicates settled 9 December 2026"](p1-066-070-review.md#duplicates-settled-9-december-2026). Every cited passage of the changed files was read again in the new excerpt (`brussels-roadworks-decree-2019-gazette-annexes`, sha256 `1b481d95…`), in the Justel French text (`brussels-road-works-implementing-decree-2019-04-04`) or in the new grid-code excerpt. Each new quote was checked as an exact substring with the block join of `legal-review.py`. Every changed file keeps its ID, `review: null` and status PROPOSED, and has a `CORRECTED` second opinion that points to this report. The batch reports p1-101.md and p1-103.md were left unchanged; the deletions are recorded here.

### Duplicates settled

In each pair the P1-101 file is kept, because it quotes the Justel consolidated text. Each kept file now also quotes the authentic Gazette text, mostly the Dutch column, and has a limitation that names the deleted twin. Rules and remarks that only the twin had were carried over.

| Article | Kept (P1-101) | Deleted (P1-103) | Moved into the kept file |
|---|---|---|---|
| 10 | `lk-feb5532c` | `lk-141a1160`, `lk-a9dccba6` (§ 2 of arts. 10 and 24) | Dutch wording of § 1 and § 2, with the separate counting-elements item. Remarks: urgency exemption under ordinance art. 11, § 2; peak hours (art. 1, § 1, 4°); open question whether a private contractor working for Brussels Mobility, a municipality or STIB benefits from § 2. Commencement note on item 8° ("coordination en cours"). |
| 14 | `lk-418079a9` | `lk-526ff340` | Dutch wording (programmatievrijstelling, 1°, 3°). Corrected the claim that "chantier mobile" is defined in the ordinance: it is not. Commencement of the coordination obligation of item 1°, and the deferred repeal of the 2008 coordination title. |
| 16 | `lk-2a32c34a` | `lk-0466e487` (§ 1), `lk-5a84bb25` (§§ 2-3) | New condition from the preamble (a connection on two roads may be one dossier with two footprints or two dossiers), quoted from the Gazette (e.g. 'n’interdit, lorsqu’il faut intervenir sur deux voiries'). Dutch wording; § 1, 1°, a) gives no area for A0 roads; the Dutch § 2, 4° lacks "each"; "chantier mobile" is undefined. The "not verified" sentence is replaced by the commencement finding. |
| 20 | `lk-d5e7414b` | `lk-322465fe` | Dutch wording; annex 2 (municipal roads that need the Commission's opinion) is unreadable. |
| 24 | `lk-7b86797a` | `lk-dde774d5`, `lk-a9dccba6` (§ 2) | Dutch wording of § 1, the three-per-quarter limit and § 2. "Au même endroit" is undefined. The pointer to the deleted `lk-a9dccba6` was removed. |
| 26 | `lk-23cf63e2` | `lk-00664e99` | Dutch wording of §§ 1-2; Flie must not claim the start notice was filed. |
| 35 | `lk-e31b338b` | `lk-821864c7` | Dutch wording (DBDMH, "leidende verzoeker"). "Requiert" means the impétrant asks for the SIAMU opinion; it does not have to obtain a favourable one. Flie must not present a compliance result. Commencement note on the lead impétrant. |
| 36 | `lk-ae7bda90` | `lk-81a27820` | Dutch wording and the lead-impétrant quote; commencement note. |
| 37 | `lk-5113d183` | `lk-e462f5fa` | Dutch wording of § 2 and § 3, 3°. Remarks on the art. 27 panels and on logos. Art. 33 (context) is now marked as not in force on the Justel list. |
| 39 | `lk-693a8863` | `lk-75da6a4d` (§ 1), `lk-7a7f65a8` (§§ 2-3), `lk-2be06c0c` (§ 4) | Dutch wording of § 1, 2°, § 3, 1° and § 4. Remarks: no weekdays named in § 1; public holidays not named in § 4; urgency is defined in ordinance art. 2, 14°; a night-work authorisation is listed in art. 8, 4°, which is not in force (that concerns the upload only). Commencement note. |
| 40 | `lk-54d1b14b` | `lk-3f0b60f6` | `REG-bc1cc87f` (noise and working hours) added. New condition: only sites subject to authorisation are covered (heading quoted). Dutch wording; the period's dates stay unknown unless the company records them. |
| 41 | `lk-616d0894` | `lk-4e910c7a` | Dutch wording; the decree/ordinance difference (6 working days against one week) stays recorded; commencement note. |
| 42 | `lk-adc7b0c5` | `lk-8d523c1a` | Dutch wording (30 working days, 15 % flat surcharge). |
| 49 § 2 | `lk-9ba98842` | `lk-56007a9d` | Dutch wording of § 2, 2° and c). Remarks: the content of art. 33 (QR code; the administrator may appropriate unmarked material left behind) and art. 46, § 2, 2° (repeal of the coordination decree of 30 January 2014). Commencement finding. |
| 49 § 1 | `lk-9ba98842` | none: `lk-13e180eb` **kept** | Not a true duplicate. `lk-13e180eb` records every item of § 1 (the ordinance's commencement) and the French/Dutch "livre VI" / "Boek V" difference, while `lk-9ba98842` records § 2 and names only some items of § 1. Eight other propositions cite `lk-13e180eb`. Rebound, commencement finding added. |

Kept: 14 P1-101 files, plus `lk-13e180eb`. Deleted: 18 P1-103 files: `lk-00664e99-3f23-4496-9a31-94f1619a2c98`, `lk-0466e487-2292-4c4f-a6ad-c25ecd13602c`, `lk-141a1160-09d0-4b96-a5bf-c56778f34b76`, `lk-2be06c0c-7f3b-45c6-b98f-19196c808821`, `lk-322465fe-a1fd-45b6-9d26-5694cfed15fc`, `lk-3f0b60f6-9193-4554-8f80-6fa5f258e58f`, `lk-4e910c7a-eb1c-46e8-8ba6-a3ab73ca957d`, `lk-526ff340-70e9-4b4f-b335-b2e953596956`, `lk-56007a9d-4171-43eb-8b3c-4e115d794e8e`, `lk-5a84bb25-7f24-45a0-8f05-bf319e8607a0`, `lk-75da6a4d-d9a6-436b-81ee-7b6351051845`, `lk-7a7f65a8-6bc3-46d7-9853-49675b8a13b0`, `lk-81a27820-3012-4090-99cd-3b523e4c6f8f`, `lk-821864c7-e843-4bc3-9d3b-88acdb845367`, `lk-8d523c1a-9b92-42e0-a8dc-55c04be5ccb5`, `lk-a9dccba6-b36e-4bd1-befd-b0bdffce2996`, `lk-dde774d5-1d82-4c6d-8637-2a188bb2e722`, `lk-e462f5fa-c156-40ee-9b85-e30cf32270c8`.

### Rebound to the excerpt

The old hash `b7257ce8…` and the old passage IDs were replaced using an old-to-new passage table made when the excerpt was cut, and every quote was checked against the new passage text. The files that remain and cite the excerpt are `lk-13e180eb`, `lk-22eb521c` (art. 38), `lk-2a87b1a9` (art. 19), `lk-2f18af0a` (charging-points decree), `lk-afe43b6f` (art. 25), `lk-ba18c6a4` (art. 22), `lk-dfb25206` (art. 43), `lk-eae1d8c0` (art. 8) and `lk-eb38a7bb` (art. 23), plus the Gazette quotes added to the 14 kept P1-101 files. In each of these files the source limitation now describes the excerpt and states that the evidence was rebound from the whole issue with the same wording. The 18 deleted files had been rebound before they were deleted.

### Commencement

Added as a limitation to `lk-2a32c34a`, `lk-418079a9`, `lk-feb5532c`, `lk-693a8863`, `lk-ae7bda90`, `lk-e31b338b`, `lk-616d0894`, `lk-9ba98842`, `lk-13e180eb`, `lk-eae1d8c0` and `lk-2a87b1a9`. In `lk-5113d183` it is stated in line for art. 33. Each file adds a sentence on how the finding bears on its own article. The common wording:

> Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.

`lk-13e180eb` also states that the ordinance list names no decree for any provision that § 1 defers. On that list, title 3 and book V of the 2008 ordinance are therefore not yet repealed.

### Federal grid code (`lk-dcfb89e2`)

Justel's consolidated text (`eli/besluit/2019/04/22/2019012009/justel`) and the ELI date listing both answered with a CAPTCHA page, so they were not taken. Instead, the grid-code pages of the same Gazette issue were saved as their own source, `federal-grid-code-royal-decree-2019-04-22-gazette`. It is PDF pages 16 to 151 of the issue (printed pages 41040 to 41175, C-2019/12009, numac 2019012009: report to the King, arts. 1-381 and the annex), cut with `scripts/legal-pdf-excerpt.py` from the whole issue whose SHA-256 `b7257ce8…` is recorded as `excerptOf.originalSha256`. The cut reproduces byte for byte (sha256 `e5507234d40fb5e57f7c55f4fc6c5e3683f8187b012dbdbfbd8b80d7341aea42`, 3,451,944 bytes).

The source has a `scripts/legal-sources.ts` entry (`how: 'browser'`, as the other Gazette excerpts) and a row in `docs/legal-sources.md` (section "Copies taken on 10 December 2026", whose intro now mentions it). Its prefix `federal-grid-code-` was added to the last relevance group in `research-order.json`. `node scripts/legal-sources.ts fetch` reports it as not fetchable, as for every browser source.

The proposition was rebound: arts. 273 §§ 1-2, 278, 265, 380 and the title were read again, with no change in wording. Its limitations now name the new source and state that later amendments are not in this as-published copy.

Checks: `legal-index.py --build` and `--check` OK (966 sources), `test-legal-index.py` OK, `legal-sources.ts verify` OK, `legal-personal-data.py --check` ok (no notice wording on these pages). The scratch copy of the whole issue was deleted.

### Checks

`legal-review.py fill` filled 0 propositions. Prettier was run on the 24 changed files, `scripts/legal-sources.ts`, `docs/legal-sources.md` and `research-order.json`. All 5,961 propositions pass `validate` when this report is treated as existing. `legal-review.py check` currently stops only because `p1-101-105-followup.md` is missing; the first file it reports belongs to another agent. The index was rebuilt again after the register edits made by the other agent (`--check` OK at the time of writing).

### Still open

- Other propositions still name deleted files in their limitation text. The check does not catch this; they were corrected afterwards, as the summary above records. `lk-f1e1ecf9` names `lk-141a1160` and `lk-a9dccba6`: replace both with `lk-feb5532c`. `lk-8c1151bc` names `lk-821864c7`: replace it with `lk-e31b338b`. `lk-b162e4bb` names `lk-8d523c1a`: replace it with `lk-adc7b0c5`.
- `docs/texts-to-download.md` line 345 still lists the deleted `lk-0466e487`, `lk-5a84bb25`, `lk-526ff340` and `lk-56007a9d`. They are now merged into `lk-2a32c34a`, `lk-418079a9` and `lk-9ba98842`.
- The P1-103 rows in `p1-101-105-review.md` (list-103) and `p1-103.md` still list the deleted files, as is normal for history. The research packages that cite old passage IDs (P1-101 to P1-103, P2-016, P3-104 to P3-107) need the research snapshot to be regenerated.
- The index must be rebuilt once more if the register or sources change after this report.
- Annexes 1-6 of the decree still have no readable text layer.
- The grid code copy is the 2019 text as published: later amendments and the current consolidation (Justel CAPTCHA) were not read.

## Flemish accessibility: art. 25 and register entry

Sources read: `flemish-accessibility-amendment-decree-2011-02-18` (the Flemish government decree of 18 February 2011, Gazette 21 March 2011), all 49 passages, including its report to the government and the Council of State opinion; `flemish-accessibility-decree-2009`, the 2009 report passages on arts. 5, 12, 19 and 25 and the consolidated art. 25. Every new quotation is an exact substring of its passage (checked with the review tool's own `validate`).

### Art. 25: resolved

Art. 20 of the 2011 decree replaces art. 25: "met een ruwbouwmaat van minstens 45 cm, zodat na de afwerking een vrije en vlakke wand- en vloerbreedte van minstens 50 cm gegarandeerd wordt". The 2011 report says: "Ruwbouwmaat- en afwerkingsmaat werden in artikel 25 verkeerdelijk omgewisseld. De tekening in het verslag aan de Vlaamse Regering geeft wel de juiste bedoeling aan." So **45 cm shell, 50 cm finished** is the deliberate, corrected value. The 2009 report text (50 cm shell, 45 cm finished) describes the swapped original and is superseded. The 2011 decree also added the exception for doors to closed stairwells. The open point "check against the Official Gazette" is closed. The Codex Vlaanderen text of the decree was used; the Gazette PDF itself was not read.

### Other figures the researcher flagged

- **Door height, 2.10 m vs 2.09 m: changed in 2011.** Art. 17 of the 2011 decree replaces art. 22 § 1 with 2.09 m after finishing. Its report says the minimum was "met 1 centimeter verlaagd, gezien 2,09 meter de standaardhoogte zou zijn". The 2009 report's 2.10 m is the original value.
- **Ramp slope table: not changed in 2011.** Art. 14 of the 2011 decree replaces art. 19 §§ 2 to 4 and repeals § 8; § 1 (the slope table) is untouched. So the 2009 report's 7% step for 25 to 35 cm is not explained by this amendment. The report itself announces "vier maximale hellingspercentages" and then lists five. The article's four bands govern. Relevant to the same proposition: § 4 in force is the 2011 wording (120 x 150 cm landing, 150 x 150 cm only at a change of direction), and the report's "per 50 cm" reading describes the replaced text.
- **Six-unit threshold: the wording comes from 2011, but the change is not documented.** Art. 5 of the 2011 decree replaces art. 5 entirely, with "minstens zes wooneenheden". Its report discusses "groepswoningbouw", connected buildings and the public side of unit doors, but not the number. The 2009 report is internally inconsistent: "meer dan 6" units in scope, while buildings with "minder dan 6" are excluded. The original 2009 article is not archived, so whether the number changed cannot be shown. "At least six" applies.
- **Shower tap (also flagged): changed in 2011.** Art. 25 of the 2011 decree replaces art. 31, 3°, g) with 45 to 55 cm; its report says the 45 cm minimum was added.

### Register entry

New: **REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62, "Building accessibility"**, in `docs/regulations.md` (row after REG-4a1509f9) and `docs/regulations-details.md` (inserted before "Research candidates added on 5 December 2026", because this entry was read, not a candidate). It follows the existing format: bold title, then Scope, Possible Flie function, Overlap (REG-21d350fa owns the permit itself), Tests and Status, plus a Progress note for 10 December 2026. It names the source IDs `flemish-accessibility-decree-2009` and `flemish-accessibility-amendment-decree-2011-02-18`. It names the Brussels RRU title IV and the Walloon CoDT accessibility provisions only as not yet researched, without source IDs. The ID was generated as a UUID v4 and is unique in docs/ and scripts/.

Checks that read the register: `scripts/legal-review.py` (each regulatoryId must be a heading in regulations-details.md: passes for the new ID), `scripts/legal-index.py` (topic pages are derived from source IDs in the register) and `scripts/legal-sources.ts monitor` (references only). There is no separate register lint.

### Files changed

- `docs/regulations.md`, `docs/regulations-details.md`: the new entry.
- All 22 propositions citing `flemish-accessibility-decree-2009`, all from P1-105; no older batch cites the source. In each, `regulatoryIds` is now the new ID. REG-21d350fa is kept as a second ID only where the proposition is also about the permit procedure: lk-3710ff81 (deviations granted by the permitting authority, advice in the permit dossier) and lk-9ad63b64 (scope by permit or notification duty, norms imposed in the permit). Each has an appended secondOpinion (Claude Opus 5.5, 2026-12-10, CORRECTED, p1-101-105-followup.md), added after its quotations were re-read.
- Content corrections, each with new evidence from the 2011 decree and a rewritten limitation:
  - lk-ffee1d46 (arts. 24-26): e7 to e9 (2011 art. 20 and its report). The quantity states the resolved reading; the exception for closed stairwells also cites e8; the "check against the official publication" limitation is replaced.
  - lk-f2b5e5d4 (art. 12, art. 22 § 1): e6 to e8 (2011 art. 17 and its report). The door height quantity and the limitation are updated.
  - lk-76fc1da8 (art. 19 §§ 1-6): e7 to e9 (2011 art. 14 and its report). The slope quantity says § 1 was not amended; the landing quantity cites the 2011 § 4; the limitation is rewritten.
  - lk-b18e1d86 (art. 5): e9 and e10 (2011 art. 5). The multi-family condition cites them; the limitation is rewritten.
  - lk-42149d7f (arts. 31, 31/1): e9 and e10 (2011 art. 25 and its report). The shower quantity cites them; the limitation is updated.
- The other 17 changed only in `regulatoryIds` and `secondOpinions`.

### Check status

- `python3 scripts/legal-review.py fill` filled 5 propositions (the new evidence), then 0. `prettier --write` was run on the 24 files.
- All 22 pass the check's own `validate` with the report-existence test bypassed.
- `python3 scripts/legal-review.py check` stops at `lk-03602093…: invalid second opinion`, because `research-results/p1-101-105-followup.md` does not exist yet. This is expected. Earlier it stopped at lk-dcfb89e2 (the road-works agent's file).
- **`python3 scripts/legal-index.py --check` is stale because of the register entry.** Five generated files are affected: README.md, sources.jsonl, the two accessibility source pages (new topic link) and the new `topics/reg-c97f52f6-….md`. The road-works agent owns `--build`. It must run after this change, and the regenerated files must be kept.

### Still open

- The original 2009 wording of art. 5 (whether "meer dan zes" became "minstens zes") is not archived.
- The 2009 report's 7% ramp step is not explained by any archived amendment.
- Recognition of the art. 34 advisory bodies (art. 39) is unverified.
- Amendments after the Codex consolidation of 7 December 2026 are unchecked.
- Brussels and Wallonia accessibility rules are not researched.
- The p1-101-105 review's "Open points" bullets on art. 25 and the register entry are now answered. That report was not edited.

## LEZ ruling, premiums, waste and gas

All files are in `docs/legal-knowledge/propositions/`. Each changed proposition has a CORRECTED second opinion (Claude Opus 5.5, 2026-12-10) pointing to this report.

### LEZ (Constitutional Court ruling 174/2025)
- **lk-6cb3b27c**:
  - Title, action, conditions and timing rewritten. The proposition now records COBRACE art. 3.2.16 § 6, in the wording of the ordinance of 21 March 2025, as a historical wording. Ruling 174/2025 of 11 December 2025 annulled that wording and maintained none of its effects (special act of 6 January 1989, art. 8, third paragraph). Annulment judgments have absolute res judicata from their publication (art. 9 § 1). The wording grants no access right.
  - Evidence added: the ruling (B.1.4, B.1.5 and the operative part), special act arts. 8 and 9, and footnote 3 of the Code's Justel copy.
  - New limitation "Ended version" names the successor lk-33a546b7 and the related lk-cdba411a, lk-f291ba49 and lk-96b6f07d.
  - Why: the proposition recorded the annulled wording without naming the ruling.
- **lk-33a546b7**: the timing claim now rests on special act arts. 8 and 9 rather than on "not read". The related-propositions limitation now says lk-6cb3b27c names this proposition as its successor. New limitation: the Gazette publication date of the ruling is not archived.
- Checked and left unchanged, because they were already consistent: lk-96b6f07d, lk-cdba411a, lk-f291ba49, lk-a215f39e.

### RENOLUTION premiums (P1-101)
- **lk-66af3a45, lk-b08dea4d, lk-cf46470c, lk-a9d074ce, lk-6b2cdc8b, lk-52659ff9, lk-52699fd6, lk-b7416d44, lk-d4cec883, lk-782921fa**:
  - The "whether still in force … not verified" sentence was replaced with what the Justel implementing-decrees list shows. The list (archived 10 December 2026, secondary) names only the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amendment of 19 December 2022 (Gazette 20 January 2023). No implementing decree after January 2023 is listed.
  - The limitation also states three gaps: the list does not show amendments of the decree itself; a decree that Justel has not yet linked cannot be ruled out; whether the scheme accepts applications was not verified.
  - lk-782921fa: the annex I sentence was adjusted the same way.

### Waste (P1-104: Brudalex, soil ordinance, Regulations 1013/2006 and 2024/1157)
- **lk-42fec2de**: Brudalex arts. 3.7.1 §§ 1–2 and 3.7.2 added as conditions, and the § 3 site exemption as an exception. Limitation updated.
- **lk-583680d9**: the exception now cites Brudalex art. 1.7 § 1, 1 (the register covers all non-household waste). Condition added on register content.
- **lk-790fda5e**: Brudalex arts. 1.6 § 1, 1.4 § 3, 1.7 § 2, 3 and 1.6 § 4 (producer working on a third party's site) added.
- **lk-8c6b445d**: Brudalex arts. 1.4 and 1.5, plus annex I B of Regulation 1013/2006. Timing from Regulation 2024/1157 arts. 85(1), 85(2), 85(8), 86(2) and the annex XIII correlation table. Open: annex I B of 2024/1157 exists only as images in the archived copy and was not read.
- **lk-bb005969**: soil ordinance art. 72 and Brudalex art. 4.9.1 (order on waste holders, in force 1 August 2025).
- **lk-53edb712**: limitation only. Neither Brudalex nor the soil ordinance has a by-product procedure. The end-of-waste route (art. 3.6.3) applies only from 13 August 2027.
- **lk-4300f234**: Brudalex arts. 4.9.12 § 1, 4.9.11 § 3 and 4.9.15 added.

### Walloon gas (R.T. Gaz 2007; P1-104 and P1-105 CWaPE)
- The limitation saying the R.T. Gaz "was not read" was replaced in every proposition below. It now says the R.T. Gaz is archived from Wallex, that whether the copy contains all amendments was not verified, and lists the provisions read.
- **lk-0184ac18**: arts. 55 § 1, 54 § 2 and 137 § 2 as conditions; art. 55 § 3 as an exception.
- **lk-2333cbeb**: art. 55 §§ 1, 3 and 4.
- **lk-0acfdf22**: arts. 20 § 1 and 100 added for comparison.
- **lk-ae17c398**: art. 100 as a condition; art. 99 § 1 as an exception.
- **lk-ab57f615**: art. 17 § 2.
- **lk-49f87315**: arts. 97 and 98 § 1 as conditions; art. 96 § 2 as timing.
- **lk-8321a951**: art. 98 §§ 2–3 as a condition; the presumption for the "installateur habilité" as an exception.
- **lk-f04effd2**: arts. 57 and 106.
- **lk-f7f01d06**: art. 57.
- **lk-58321b3f**: arts. 129 and 130 as conditions; art. 5 § 3 (two hours) as timing.
- **lk-d61a6a00**: arts. 89, 15 § 2 and 90 § 1. The R.T. says the documents are "soumises" (submitted), not approved.
- Limitation-only changes:
  - lk-7560e569: arts. 15 § 1, 4 and 87.
  - lk-38fe9518: no provision on payment before works or on cancellation; the only payment hit is art. 124 § 1, 6, on payment terms in the access contract.
  - lk-6126d818: arts. 19 § 3 and 100.
- Left unchanged: lk-605b91f8 (electricity) and lk-b26b467b (has no "not read" limitation).

### Still open
- Two Walloon gas regimes give different answers:
  - R.T. Gaz art. 100: a deadline set by the distribution system operator (GRD), ten working days, and the GRD bears the costs of adaptations the network requires (art. 20 § 1).
  - The connection regulation: two months, then 14 working days.
  - Which regime applies was not settled. See lk-0acfdf22, lk-6126d818 and lk-ae17c398. A register entry may be needed; none was made, because registers were out of scope.
- Ruling 174/2025: the Gazette publication date is not archived, and the wording of § 6 after the annulment was not checked against an updated Justel copy.
- Copies: Brudalex is updated only to 13 February 2025. Whether the R.T. Gaz copy contains all amendments was not verified.
- Not verified: whether the RENOLUTION scheme accepts applications, and which soil organisations are registered.
