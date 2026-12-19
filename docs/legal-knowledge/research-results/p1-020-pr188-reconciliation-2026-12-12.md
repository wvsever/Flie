# P1-020 — partial PR reconciliation (12 December 2026)

Batch `rb-84e6076d09ac1ee845394b8a`; PR #188. The frozen batch has ten packages; this is a partial review of six existing draft claims, not package completion or a formal independent review. No new propositions or executable rules.

- Main preserves both the original `flemish-vlarem-ii-1995` text and the dated `flemish-vlarem-ii-1995-codex-2026-12-10` text. Original evidence quotations and passage identifiers were compared with the archived text and index. Schema migrated to 1.2.0; date fields copied programmatically from corresponding passage rows, pending canonical `legal-review.py fill` and `check` validation.
- Article 2.5.2.3.8: old wording ended 10 December 2026; new archive shows an ellipsis from 11 December. Successor for public notification is article 2.5.2.3.4 (amendment of 1 October 2026; [Codex](https://codex.vlaanderen.be/zoeken/Document.aspx?DID=1042471&param=inhoud)). Article 2.5.2.5.2 addresses Commission reporting. Authority duty, not a contractor obligation. Verify successor and annexes separately; check existing coverage before creating a successor.
- Article 5.15.0.3: ventilation and fuel-vapour precautions are distinct claims in the same archived sentence block. Establish scope and exceptions before operational use.
- Article 5.29.0.10: non-ferrous metals only; not a general construction chemical restriction.
- Article 5.30.0.8: sectoral scope and federal/EU asbestos cross-reference must be resolved. Do not equate use/production with asbestos removal.
- Article 5.53.6.2.8: section 5.53.6.2 concerns groundwater extraction; do not extend the stop-pumping claim to ordinary construction dewatering. Verify the precise subrubric and exceptions. See also [water amendment](https://codex.vlaanderen.be/PrintDocument.ashx?datum=&geannoteerd=false&id=1040221&print=true).

CI run 47990064702 failed static formatting and mobile browser shard 2/3; legal evidence validation passed at the old head. Full context bundle, orchestrator claim, duplicate detection beyond title inspection, generated proposition navigation, current CI and Fable/Opus review remain outstanding. Downloader retained without running; do not commit unscreened raw publisher data. Keep PR draft until gates pass.

## Follow-up research and CI diagnosis

All 200 assigned passage IDs (549 candidate signals across ten packages) resolve in the old source index. This is navigation triage, not complete semantic or passage review. The first package's first 14 passages carry publisher end date 10 December 2026. Other historical-looking records require version checks, and an open-ended or missing date does not establish legal applicability.

| Package (ID prefix) | Triage findings |
| --- | --- |
| d2235f | Air-quality governance; first 14 passages ended 10 December; current successor and annexes must be read. |
| f5ef30 | Air-quality annex references and framework provisions; confirm new annex numbering and avoid extracting stale thresholds. |
| ff792e | Mixed air-quality annex content, non-classified activities, permits, discharges and noise; check annex boundaries. |
| 074539 | Noise, waste-sector provisions and garage obligations; two garage claims corrected using rubric 15 scope. |
| 2b4028 | Metalworking, mineral products, paper storage, groundwater and other sectoral conditions; three claims narrowed, including mineral-product chapter exclusions. |
| e670bb | Sectoral and non-classified activities; music definitions followed by unrelated annex tables. |
| c7c34b | Passages mechanically labelled art. 6.7.2; actual lines follow an annex boundary and require table/heading attribution. |
| c61c93 | More inherited annex labels, then wastewater/sludge treatment and other provisions; preserve sector distinctions. |
| 3798c4 | Industrial emissions and sectoral provisions; some article bodies contain only ellipses, so do not infer obligations from headings. |
| 1df3a1 | Mineral products, heating technician recognition and air/water rules; cross-reference the separate central-heating decree. |

Source-navigation defect: at old archive lines 9934–9955, the music definitions under article 6.7.2 are followed by explicit BIJLAGE 5.3.2 headings and sectoral discharge tables. The inherited article candidate labels in packages 6–8 are not the legal locators of these tables. Do not turn those labels into propositions; verify the annex/table identity and units against the publisher first. No generated index was edited by hand.

Primary publisher cross-check: [VLAREM II consolidated](https://codex.vlaanderen.be/Portals/Codex/documenten/1003794.html), [2026 air-quality amendment](https://codex.vlaanderen.be/zoeken/Document.aspx?DID=1042471&param=inhoud), [2012 sectoral amendment](https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1021368). The dated 10 December archive lines 53163–53170 confirm the successor's forecast trigger, new annex references, prompt and broad notification. The old archive lines 6351–6352, 11851–11852, 24426–24432, and 40553–40554 support the scope refinements in this PR. No new proposition or formal Fable/Opus attestation was created. Exact source evidence is unchanged for the original six claims; additional scope quotations are indexed in the existing archive.

CI run 48936390040: legal knowledge index passed; static formatting failed on all six JSON files; mobile Chromium shard 3/3 failed in dependency installation due to Microsoft Ubuntu package repository HTTP 403 (not a failed browser assertion). Compact single-line regulatory/evidence ID arrays now follow the repository's existing JSON style. New CI must verify formatting, evidence dates and navigation. The source archive, generated indexes and application code are unchanged. Full context bundles, source classification, semantic deduplication and authorized independent review remain open.
