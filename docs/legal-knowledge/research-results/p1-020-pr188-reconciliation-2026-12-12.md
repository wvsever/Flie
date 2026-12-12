# P1-020 — partial PR reconciliation (12 December 2026)

Batch `rb-84e6076d09ac1ee845394b8a`; PR #188. The frozen batch has ten packages; this is a partial review of six existing draft claims, not package completion or a formal independent review. No new propositions or executable rules.

- Main preserves both the original `flemish-vlarem-ii-1995` text and the dated `flemish-vlarem-ii-1995-codex-2026-12-10` text. Original evidence quotations and passage identifiers were compared with the archived text and index. Schema migrated to 1.2.0; date fields copied programmatically from corresponding passage rows, pending canonical `legal-review.py fill` and `check` validation.
- Article 2.5.2.3.8: old wording ended 10 December 2026; new archive shows an ellipsis from 11 December. Successor for public notification is article 2.5.2.3.4 (amendment of 1 October 2026; [Codex](https://codex.vlaanderen.be/zoeken/Document.aspx?DID=1042471&param=inhoud)). Article 2.5.2.5.2 addresses Commission reporting. Authority duty, not a contractor obligation. Verify successor and annexes separately; check existing coverage before creating a successor.
- Article 5.15.0.3: ventilation and fuel-vapour precautions are distinct claims in the same archived sentence block. Establish scope and exceptions before operational use.
- Article 5.29.0.10: non-ferrous metals only; not a general construction chemical restriction.
- Article 5.30.0.8: sectoral scope and federal/EU asbestos cross-reference must be resolved. Do not equate use/production with asbestos removal.
- Article 5.53.6.2.8: section 5.53.6.2 concerns groundwater extraction; do not extend the stop-pumping claim to ordinary construction dewatering. Verify the precise subrubric and exceptions. See also [water amendment](https://codex.vlaanderen.be/PrintDocument.ashx?datum=&geannoteerd=false&id=1040221&print=true).

CI run 47990064702 failed static formatting and mobile browser shard 2/3; legal evidence validation passed at the old head. Full context bundle, orchestrator claim, duplicate detection beyond title inspection, generated proposition navigation, current CI and Fable/Opus review remain outstanding. Downloader retained without running; do not commit unscreened raw publisher data. Keep PR draft until gates pass.
