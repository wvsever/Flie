# Replacement of the unpublishable review batch in PR #916 — 2026-12-24

Closing state for [issue #947](https://github.com/wvsever/Flie/issues/947). [PR #916](https://github.com/wvsever/Flie/pull/916) held two review results of 14 December on ten records. The Factory refused to publish them (`PUBLICATION_EVIDENCE_BINDING_INVALID`), because one result used a passage from a source version that it did not bind.

State computed with the Factory's own readiness function, evidence and graph validation included, on main `4cae66be4`. *Ready* means that a record passed the Factory's review gate on its current text. It is not legal validation and does not lift restricted retrieval.

## Result

- **All ten records are covered by new, independent reviews.** After splits they are 24 current records; all 24 are ready.
- **New reviews instead of a repair:** session `claude-20261223-rv947` reviewed the 17 records that were current on 23 December ([#1247](https://github.com/wvsever/Flie/pull/1247)). The records with material findings were corrected ([#1268](https://github.com/wvsever/Flie/pull/1268), [#1371](https://github.com/wvsever/Flie/pull/1371)) and reviewed again by sessions that did not write the corrections. Later date additions were reviewed separately.
- **The missing binding:** no current record cites source version `flemish-vlarem-ii-1995-codex-2026-12-10` any more. `lk-229f4b3e` now cites `flemish-vlarem-ii-1995-codex-2026-12-13`.
- **Audit trail kept:** nothing from the two original results was copied, edited or published. The prepared branch and the Factory's receipts are unchanged. PR #916 has no further use as a publication and must not be queued.

## Per record

| Record in the original batch | State | Current records and digest (first 12) |
| --- | --- | --- |
| [lk-3cafab6c](../propositions/lk-3cafab6c-90ac-4aef-88d0-c70ead473425.json) | current | [lk-3cafab6c](../propositions/lk-3cafab6c-90ac-4aef-88d0-c70ead473425.json) `47605b8b41c3` |
| [lk-3d7bce21](../propositions/lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69.json) | current | [lk-3d7bce21](../propositions/lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69.json) `b7c29ae45f3a` |
| [lk-68a804fd](../propositions/lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e.json) | split | [lk-bf4834ea](../propositions/lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db.json) `9fcada004d14`, [lk-dc34dd42](../propositions/lk-dc34dd42-4d3f-4b91-b47b-e68423449d53.json) `dcd252361d0c`, [lk-e6afef88](../propositions/lk-e6afef88-0b04-4f34-9208-0fa8d54e6666.json) `897bf3d85adb` |
| [lk-68f85964](../propositions/lk-68f85964-85b2-47c2-a1dc-4609a8572c8a.json) | split | [lk-329ab7d4](../propositions/lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c.json) `5b445bc9277a`, [lk-4842f531](../propositions/lk-4842f531-8386-4146-a8c2-76902ec7fce5.json) `9214f944c832`, [lk-54de26cc](../propositions/lk-54de26cc-088c-43b7-b6b8-b680987aed2c.json) `6df0026b49b8`, [lk-94773bfd](../propositions/lk-94773bfd-06e6-45ec-9a88-d008cbffba75.json) `3411371ac7a3` |
| [lk-a39656b6](../propositions/lk-a39656b6-d500-42d6-a17d-cf01b3edb331.json) | current | [lk-a39656b6](../propositions/lk-a39656b6-d500-42d6-a17d-cf01b3edb331.json) `d514c48c92da` |
| [lk-14e59202](../propositions/lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd.json) | split | [lk-7f2f0cab](../propositions/lk-7f2f0cab-1e65-4283-b610-ae50d6195315.json) `e5f08f4ed004`, [lk-ab06291e](../propositions/lk-ab06291e-62fb-4c21-a646-8309e070764b.json) `b0274d2f2a6d`, [lk-d21f2907](../propositions/lk-d21f2907-e579-4274-b4ee-6bf044251d45.json) `fba7750ffd45` |
| [lk-229f4b3e](../propositions/lk-229f4b3e-5c85-4d95-83c0-596c519e4a51.json) | current | [lk-229f4b3e](../propositions/lk-229f4b3e-5c85-4d95-83c0-596c519e4a51.json) `de56d66b8e66` |
| [lk-321b50e7](../propositions/lk-321b50e7-4590-42b1-a1cf-13bb53df0368.json) | split | [lk-07171c69](../propositions/lk-07171c69-110c-40e4-ab0c-69b5fa1d6882.json) `063cc74e2d48`, [lk-213879b6](../propositions/lk-213879b6-8348-4722-913d-feef0068fe50.json) `1bb8c9166281`, [lk-e1c76e6c](../propositions/lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508.json) `e6e126218189`, [lk-ebbd5fa3](../propositions/lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a.json) `d00f6e2887e9` |
| [lk-a455b0e3](../propositions/lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a.json) | current | [lk-a455b0e3](../propositions/lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a.json) `aba2442f9dff` |
| [lk-d89a8541](../propositions/lk-d89a8541-85ce-4798-be44-40a4ed608cc7.json) | split | [lk-29ea9932](../propositions/lk-29ea9932-3392-4318-b95b-95d4acf12d4c.json) `0e09b7e75199`, [lk-888c10a9](../propositions/lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2.json) `3d2c5015863d`, [lk-a8dcacc3](../propositions/lk-a8dcacc3-07f8-4da1-b071-e05a83298691.json) `7b6650e8c388`, [lk-aadae1ff](../propositions/lk-aadae1ff-9227-46c7-9e8e-b62b49af13da.json) `362431340986`, [lk-febca227](../propositions/lk-febca227-46b8-43a5-87a1-dba3bbaf7428.json) `88ac6cd51c39` |

## Not established

- Minor remarks in the published reviews stay open where they do not block a record.
- Applicability to a specific company was not checked. Points that depend on a source outside the archive keep their limitation or stay UNKNOWN.
