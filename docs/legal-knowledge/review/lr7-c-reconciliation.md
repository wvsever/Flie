# LR7-C — rejected P0/P1 reconciliation

Status: started, not complete. Baseline main `8e1a041fa8af0e06835e144277859054a5772ab8`. The navigation index contains 48 P0 and 48 P1 formally rejected IDs; the pinned cohort file is a navigation-derived selection, to be verified against the actual LR7-A inventory and LR7-B projection in CI. The earlier LR7-B execution had zero independent assessments. No independent assessment is asserted by this change.

## Execution

The remote session `chatgpt-lr7c-20261213` has submitted a high-priority queue build and live claim status, plus 18 disjoint topic-grouped package definitions, 18 blind review bundles and 18 context requests for the full initial cohort. Request branch: [legal-factory/requests/chatgpt-lr7c-20261213](https://github.com/wvsever/Flie/tree/legal-factory/requests/chatgpt-lr7c-20261213). The second request commit is `c66399fa1b76f9a2e4defe298373671410b94a84`. These are preparation requests, not claims, results or legal attestations.

Before reviewing, check the live ledger, claim the exact package as REVIEWER and retain the fence. Read source passages, surrounding provisions, definitions, exceptions, amendments and successors. Submit a genuine independent review under the existing policy; link the append-only LR7-B sidecar to the validated result. Do not copy LR7-A candidate reasons as semantic findings. The remote interface can submit review results but does not yet support sidecar publication; LR7-F is the planned remote integration. Sidecars require a separate validated, append-only PR after publication of their linked results. Do not remediate in this phase; LR7-D should work only on handoff packages after current-digest findings are established and review claims released. Existing rejection restrictions stay in place.

## Reproducible reporting

The LR7 quality workflow runs the LR7-A inventory and joins it with the LR7-B projection using exact IDs and digests on the same checkout. The report retains the original cohort even if a record is later corrected or reclassified, and includes newly rejected P0/P1 IDs. It distinguishes missing, stale and partial independent assessments from mechanical triage. Unknown values do not become legal conclusions. Structured subcode links and proposed remediation routing come only from current, validated assessment records; the linked review result remains authoritative for findings, severity and evidence. The report is diagnostic and does not attest that any original rejection is justified or overturn it.

The JSON and Markdown outputs are compared across repeat runs (on main, on manual runs and when the factory's code changes) and uploaded as a workflow artifact. Review coverage, known/unknown dimensions, conflicts, restrictions and missing records remain explicit. All 96 original IDs require actual independent assessment or an individually documented blocker before LR7-C completion. A missing assessment is outstanding work, not completion.

No change to propositions, policy, source archive, existing review results, retrieval gates or application code is made by this reporting implementation.

## First reconciliation execution (13 December 2026)

[Actions run 49107936004](https://github.com/wvsever/Flie/actions/runs/49107936004) on initial PR commit `2d614ca4ece0f584f9de7b45002090072649e289`: 135 tests passed (6 LR7-C, 22 quality, 5 inventory, 23 protocol, 23 guard, 56 factory). Full inventory reconciled all 6,761 records and 1,209 rejections; 96 in the initial P0/P1 cohort. No assessment files or invalid results; all independent quality dimensions remain unverified/unknown at this execution. Two reconciliation outputs were identical. [JSON/Markdown artifact](https://github.com/wvsever/Flie/actions/runs/49107936004/artifacts/16674020218), SHA-256 `34c4176700830bd1f562e662908c9094053ce9a573972cfd6dc6aaada99b88fc` (30-day retention). General CI and legal reassessments were not complete at that checkpoint.

## Claim coordination checkpoint

Remote queue and claim-status requests returned OK on main `8e1a041fa8af0e06835e144277859054a5772ab8`. The claim-status response completed 12:10:50 UTC. The live ledger contained 20 LR7-C Opus reviewer claims in 10 packages (nine of 10 IDs and one of six), covering all 96 unique cohort IDs twice. No overlap with the two live non-LR7-C improvement claims was found at that checkpoint. The standard queue contained 95 of the 96; the remaining superseded P0 record `lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea` was separately covered by both existing reviewers. The 95 queue digests match the claims and the superseded claim digest matches the pinned formal review. The cohort now records these initial digests and their origin. No additional claims were opened by the reconciliation session. Assignment is not completed assessment; do not infer continued live status after the snapshot. See [claim ledger](https://github.com/wvsever/Flie/blob/legal-factory/claims/claims.json), [queue response](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-5741e64a-8359-4912-9dc6-e2ca77706c12.json) and [claim status response](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-cc04d0b1-b36c-4939-a6e3-24ee77cb697d.json).

## Archived blind Opus assessments

Two blind Opus sessions per package assessed 80 of the 96 records (packages LR7C-01 to LR7C-08) before proposition review was stopped on 14 December 2026. They are archived in [their own page](lr7-c-opus-assessments.md) in an earlier draft format and are not yet linked sidecars, so they do not count toward completion here.

## Independent acceptance checkpoint — 15 December 2026

**Decision: NOT ACCEPTED; tracker [#279](https://github.com/wvsever/Flie/issues/279) stays open.** This is a reconciliation of the published deterministic artifacts, not a fresh legal attestation, policy change, or LR7-D correction.

Legal input snapshot `39c4bd862e1d51005731b68cf245a82f35b0c7c2`; subsequent main `20997d516e38811407bd03248accf9bbeaf4bb10` ([comparison](https://github.com/wvsever/Flie/compare/39c4bd862e1d51005731b68cf245a82f35b0c7c2...20997d516e38811407bd03248accf9bbeaf4bb10)) changes only `tests/e2e/fixtures.ts` and `tests/e2e/time.spec.ts`, not LR7 inputs. [Unified LR7 run](https://github.com/wvsever/Flie/actions/runs/49524429836) succeeded with compatibility tests, inventory, projection, reconciliation, evidence-validated LR7-D and retrieval checks; all four artifacts uploaded. [CI on legal input snapshot](https://github.com/wvsever/Flie/actions/runs/49524429873) succeeded; [subsequent CI](https://github.com/wvsever/Flie/actions/runs/49548345679) was running when checked.

| Acceptance measure | Verified snapshot |
|---|---:|
| Original cohort | 96 (48 P0, 48 P1) |
| Cohort IDs accounted for; unchanged baseline digest | 96 |
| Current rejected P0/P1 | 96 |
| Newly rejected outside pinned cohort | 0 |
| Cohort IDs with any published valid historical sidecar | 80 |
| Published cohort sidecars (not distinct propositions) | 93 |
| Cohort sidecars with structural/digest/dependency/source/policy stale reasons | 0 |
| Cohort sidecars excluded by report date (13/14 Dec vs 15 Dec) | 93 |
| Cohort IDs with no published sidecar | 16 |
| Cohort IDs with two historical sidecars (not necessarily duplicates) | 13 |
| Current independent assessment coverage, exact-date projection | 0/96 |
| Invalid assessment files / invalid result files, whole corpus | 0 / 0 |
| Current projection conflicts, cohort | 0 (not evidence of no historical disagreements) |
| Evidence / graph validation PASS, cohort, evidence-validated LR7-D | 96 / 96 |
| Verified current LR7-D remediation handoffs from LR7-C projection | 0 |

Evidence: [LR7-C JSON/Markdown](https://github.com/wvsever/Flie/actions/runs/49524429836/artifacts/16869908280), [LR7-B projection](https://github.com/wvsever/Flie/actions/runs/49524429836/artifacts/16870582794), [LR7-D evidence-validated routing](https://github.com/wvsever/Flie/actions/runs/49524429836/artifacts/16870976380), [LR7-A inventory](https://github.com/wvsever/Flie/actions/runs/49524429836/artifacts/16871300646). Whole-corpus LR7-B: 118 assessment files, all valid, zero stale reasons, 1,305 valid result files, 7,242 propositions, 1,188 currently rejected. These are not cohort coverage.

### Acceptance blocker: date-specific projection

[`quality.py` at the legal snapshot](https://github.com/wvsever/Flie/blob/39c4bd862e1d51005731b68cf245a82f35b0c7c2/scripts/legalfactory/quality.py#L295-L325) includes a dimension only when the sidecar has no stale reasons **and** `a["asOf"] == as_of`; the findings summary applies the same condition. The 93 cohort sidecars comprise 14 dated 13 December and 79 dated 14 December. No sidecar for these 80 has a 15 December date at this snapshot. This is a temporal projection exclusion, not proof of legal invalidity or a stale digest. The exact-date filter also hides cross-date disagreements; zero projected conflicts is not an independent reconciliation of historical Opus and GPT findings. Do not rewrite dates, clone attestations or relax the filter to manufacture coverage. Preserve all append-only history; reconcile the date-validity contract explicitly under ADR 0061 or perform genuine fresh reassessments where required.

### Quality, findings and remediation

All 96 current projection records are PENDING, formal review FAILED (REJECTED), correctness UNVERIFIED, all other semantic dimensions UNKNOWN, and construction relevance UNKNOWN. All five candidate-domain relevance dimensions are UNKNOWN. No current structured finding severity counts or remediation packages are projected for the original cohort; this is **missing current assessment coverage, not absence of defects**. LR7-D's independent evidence-validated artifact also routes all 96 to `ASSESS_OR_RESOLVE_CONFLICT` (no validated actionable handoff). It reports 96 evidence PASS and 96 graph PASS and no source registry issues or unresolved graph dependencies in the cohort; those checks do not prove complete law/context. Historical finding severity, classifications, source gaps, and archived-versus-published disagreements still require the dated reports and independent verification; do not infer them from mechanical notes.

### Publication and claim coordination

- LR7C-01 through LR7C-08: 80/80 IDs have at least one valid historical sidecar on the legal snapshot. Publication PRs #390, #392, #374, #388, #360, #366, #358 and #396 were reported merged; count above is from artifact identity joins, not PR counts.
- LR7C-09: `submit.result` 019 and `publish.prepare` 020 accepted; [PR #403](https://github.com/wvsever/Flie/pull/403) open, `queue:ready` and `queue:waiting` observed after queue synchronization (previous `queue:stale`). Ten original P1 assessments pending main publication; no duplicate submission.
- LR7C-10: submission [014](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-74ae9902-7ff2-4ecc-8edd-000000000014.json) and publication [015](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-74ae9902-7ff2-4ecc-8edd-000000000015.json) OK; [PR #404](https://github.com/wvsever/Flie/pull/404) open with `queue:ready`. Six original P1 and four separate supplemental P2; only six count toward original cohort. Both publications' six deterministic checks returned exit 0. No assertion of merge or completed current assessment.
- Ledger revision 315 at the observed coordination snapshot: 40 queued historical Opus claim rows (20 session/package pairs, two attempts, covering the 96 original IDs twice per attempt); these are not live work. Other queued historical attempts remain; LR7C-10 reviewer claim on the six original plus four supplemental members is CLAIMED through 13:21:43 UTC; two supplemental P2 LR7-C claims are separate. Do not claim or expire another session's assignment. Fresh claims.status requested. No new P0/P1 outside the cohort identified; no additional semantic claim opened.
- Batched 14 independent read-only Factory requests in one commit [e39f543](https://github.com/wvsever/Flie/commit/e39f5434b13ce55c98fb4d7fa599d0a06211dff5) on [reconciliation request branch](https://github.com/wvsever/Flie/tree/legal-factory/requests/chatgpt-lr7c-final-20261215), starting from latest main, preserving existing other sessions' request IDs and responses. Requests ending 001–010 validate the exact nine original packages of ten and last package of six against pinned digests (schema/evidence/graph), 011–013 request evidence-validated projections for 13, 14 and 15 December, 014 requests claim status. [Factory run 49548771471](https://github.com/wvsever/Flie/actions/runs/49548771471) pending at check; no unreturned request is counted as a pass.

### Record-by-record acceptance blockers (original packages only)

Each row is pinned to the current unchanged proposition digest in the verified legal snapshot. Every row has all three emitted blockers: `NO_CURRENT_INDEPENDENT_ASSESSMENT`, `MISSING_DIMENSION_ASSESSMENTS`, `UNRESOLVED_OR_UNASSESSED_DIMENSIONS`. `DATE` = sidecar exists, excluded by exact as-of date; `PUBLICATION` = no sidecar on main, assigned to active publication process. `MULTI` = two historical assessments must retain provenance and be reconciled, not deleted or counted twice. Full source and dependency diagnostic fields are in the linked JSON artifacts. No P2 records appear below.

#### LR7C-01 — `lp-71fa9c56373defb528dbcb72` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-5ecbc2c1-e122-4669-ac15-610ec208a24b` | P0 | `f5d91e9ecfb8f9530d58100f73ad59ef9937666b32f25f887222a716c4bb9828` | DATE; MULTI (13 + 14 Dec) |
| `lk-738f76c4-b502-4347-bb4b-97fb92416140` | P0 | `cf6170a469142662defcf13a96975b142b4781c96e25a3194af4edc44350e74e` | DATE (14 Dec) |
| `lk-7abe16ad-12d3-4320-8957-8c57b8fde550` | P0 | `941cff8787c4f53fd856d01328fb4e5c63639d406b7cbc522bbb8ee0a642766d` | DATE (14 Dec) |
| `lk-7b342a47-cede-4eee-9ed6-192d9a8ea936` | P0 | `80845479be9d32b3a2c5ae633facfda713235d65fd66fbad2f1c39550dfb106a` | DATE; MULTI (13 + 14 Dec) |
| `lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea` | P0 | `91b30f17028246e480af26a3e54cf8770ad8fd2f2a5126e71947632b4f6270bd` | DATE; MULTI (13 + 14 Dec) |
| `lk-9baf03d0-2562-420c-ad8c-7975094cdec9` | P0 | `03a4c5a976f4e5e25c8705cef0506b45ae854061ca2ac9f568bdac875f11a7da` | DATE; MULTI (13 + 14 Dec) |
| `lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c` | P0 | `8e9f88380c69cf8c52ff0ae934caa76ac0aac8bca2c652662a41299d8c4acb10` | DATE; MULTI (13 + 14 Dec) |
| `lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a` | P0 | `f7d5fc999f5b0ad52c966290dd2b804bb1c1862e47be5494eed4b07b63ccb11d` | DATE; MULTI (13 + 14 Dec) |
| `lk-e77c778a-4a46-495b-9a25-6b4567d86d1e` | P0 | `a36c50693864f40859b961391c9194bc3299f651663400baa4442c4629be2394` | DATE; MULTI (13 + 14 Dec) |
| `lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb` | P0 | `bd73be210bcb0330c4714c56263673308c32e4da45528d3dd47f4ebcc012151e` | DATE; MULTI (13 + 14 Dec) |

#### LR7C-02 — `lp-256c7f8a064ea08d981e54ab` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-808a60a3-1118-45db-b903-5757fb793623` | P0 | `d5ba0bd72314c820d79d4de2a3e731b850187d47c2b73a0d4c7f2969719ace76` | DATE (14 Dec) |
| `lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb` | P0 | `bbb89cef20525728f4439ab17c324321690ec406914124fc84c4201af50c39e0` | DATE (14 Dec) |
| `lk-b62565af-c28c-4a48-b851-2e046f0a3d83` | P0 | `da2878df2e3e295a6c4765cadb857c25f63bfb04267623c8a93d7a77c3a24b29` | DATE; MULTI (13 + 14 Dec) |
| `lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97` | P0 | `4e72aed8981122bbe1b374d00b022e05ed633dc54c21fd58a6d18042411d945d` | DATE (14 Dec) |
| `lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d` | P0 | `fd0c0ab2cf27c2ee29db9dcfd14d68cdc5991d7bbc76425802b963e06731f47b` | DATE; MULTI (13 + 14 Dec) |
| `lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db` | P0 | `14296e84e44dc99739aeb16f0d3ae6edb81bad2b67010c18494f8f41d97dfcc1` | DATE; MULTI (13 + 14 Dec) |
| `lk-cead0189-3e18-4ae5-ab52-d993d91b6655` | P0 | `53281e95383984d85ee7ccf84b55ffda54e6904f8de4425fff4ddebec01d1628` | DATE (14 Dec) |
| `lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68` | P0 | `8490802e81dcba553c7d3fbae7c3361875f68c8f37d23b3b4a908a870a065df1` | DATE; MULTI (13 + 14 Dec) |
| `lk-dcdb6316-fba6-4206-8b72-2d640c025dd1` | P0 | `7fafcb9efd4ad381f379f45efe7c5ca0684746bd0cdce6f42c0489c7e5899e79` | DATE (14 Dec) |
| `lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce` | P0 | `a5b205964fd20a54851cceb21140e76450c4261831dd4e2d7c9037ff6e5d79a3` | DATE; MULTI (13 + 14 Dec) |

#### LR7C-03 — `lp-74ae99027ff2fe4ccedd191c` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-12652118-1aff-4fa8-9e1b-4f04c856b794` | P0 | `324911b605c13449fa378b89b0f0149be4f75c91a062b7de9b39b1be098748dd` | DATE (14 Dec) |
| `lk-2f15a43f-0660-4662-bfea-4ee397ed377e` | P0 | `2c1815f1953ad79d3bdc0099d96bdcd76e9eca99ebc5690f7b9ce713092dd08e` | DATE (14 Dec) |
| `lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912` | P0 | `22abc83be341c3225d01cc0586d5b5b85aef021b2afb14a0e01206866035c6b9` | DATE (14 Dec) |
| `lk-4eb3cba7-761a-4a2d-a955-ec9241decc84` | P0 | `97f46d71400295ca941cf4ae2cc076240fe7d1af5be25109326dd7793a2a0d5e` | DATE (14 Dec) |
| `lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02` | P0 | `df436fabee5f28087948a1b19d7edbe5c15716557eba7b867a1d2c32b8a2308e` | DATE (14 Dec) |
| `lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29` | P0 | `1b6faa2fb3309a28167e5cfba9825c597a0c0d70f65f236e1d52df749a549e81` | DATE (14 Dec) |
| `lk-d8f14ba0-6748-48a0-bc0d-83084afa2366` | P0 | `28a36a420816f8d6573dca3baffdf10c5fcf01260884d8af058d86b48a593ac0` | DATE (14 Dec) |
| `lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669` | P0 | `f98ff1f3f21b1a3849a3bcf132bf9544e483ae1c6142a106ae47ee240e7fe814` | DATE (14 Dec) |
| `lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7` | P0 | `1846cef4c0cf7e831cd54b3b85b994b0d0300e202d516721a15eba973c60ab48` | DATE (13 Dec) |
| `lk-ff882596-407a-477e-9f85-2c5ba683ca3f` | P0 | `8b11c971c3018d8d259d53adbb6609310b15eff0030dbd9e44910f07b8cdfc39` | DATE (14 Dec) |

#### LR7C-04 — `lp-49fe3011bd5e377c9ca3eeab` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-0233dfbc-d6b1-4976-99bf-80a6c300e51b` | P0 | `544fa5eca3cd3d07784bec5b08ebfad3bc7631c9def708c5cd9762fd05f7c980` | DATE (14 Dec) |
| `lk-1533ed81-cab7-43d6-82eb-049ba1443ba9` | P0 | `7c76acae8c04c0a1708c108ac5aa26a0723423a25c690f01e07452e70851655c` | DATE (14 Dec) |
| `lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701` | P0 | `b6460d05841ba632a074df75e8cff035a6b592e4a1f9445977e5439b835819fd` | DATE (14 Dec) |
| `lk-36f92498-94d3-444c-9f92-1e626db6be3a` | P0 | `587990fca1cb71d29499851fcdb69390ef474240cf00e5effc8bacd94117bd5d` | DATE (14 Dec) |
| `lk-6f01be40-3fd2-43b2-96db-1c0e479338fe` | P0 | `7239b705640475c56776769c6315a72ebd00e588915fcf0e9a037d5c08fd80fc` | DATE (14 Dec) |
| `lk-aba498d3-c549-4a5c-9fc8-56987418936c` | P0 | `8c2cf63d7a2011001206c17bdcd14e80da1af8589d1874d863d463432a179a9d` | DATE (14 Dec) |
| `lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f` | P0 | `b95dc64e8ef47b5f3a2b45b42b7a83b8d5c189f2628e784e852590ac32c41fc5` | DATE (14 Dec) |
| `lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4` | P0 | `6949911e062ee6327893ea2fa12a0ac69e50acda82fb79a62441567d88dfd266` | DATE (14 Dec) |
| `lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8` | P0 | `adc76c8070bfd511533c7058fe71cb3541019ccf07c437151b6bd4f8918065a6` | DATE (14 Dec) |
| `lk-efebddf2-3795-4da6-b062-6448ca7171e1` | P0 | `80a67ad1da6fedeebbbb828d61b7332a3cadc9f5b2909be592bd792324f89bcb` | DATE (14 Dec) |

#### LR7C-05 — `lp-9b09029ef4b580b83fa3fdac` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18` | P0 | `ca1ec4bfc358d0fb938268cb315a47668e0d499c1bb618a425b28d92443165d8` | DATE (14 Dec) |
| `lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2` | P0 | `207a783dd8a3e4c9f85f4d90de1ec5570aaf0dea3fabc929c3c65934c0d13b6f` | DATE (14 Dec) |
| `lk-5eb18683-842c-4bc0-a9fe-06a311b0a502` | P0 | `1d06fc01a67b88b4da224075ad0a0cee8a3f43444781dc20907334565c5deddf` | DATE (14 Dec) |
| `lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8` | P0 | `400d2a3235cd257df4bc26d5203272c8c9d32b3ee4f3ab5b326d2c86eab452ab` | DATE (14 Dec) |
| `lk-883752e0-a43d-432d-a5b7-f221dab1f76e` | P0 | `d8ff0ffd5d868e7552ae1f3634bc1ccc46fc25b611b5ba83a9dfd896ac3b2297` | DATE (14 Dec) |
| `lk-89fd86ba-7db0-45dc-901f-e6a6d189e857` | P0 | `3a7a7c328c602ea2d9b247b5e3b19161752ecffc6e0bf6bf93a41a2c86938c45` | DATE (14 Dec) |
| `lk-a625e791-c6c6-407b-9579-a9d77fd49399` | P1 | `f54bd15e3c7537d7e6af105f3f264aedd7d1043e5f8827f74d227d958386d20b` | DATE (14 Dec) |
| `lk-ad6c7175-a808-43e7-b654-1a6c4ad37849` | P1 | `746756303dfc46bcfad67a5424941acb6ea55e48346021abb55f0f5ae6378261` | DATE (14 Dec) |
| `lk-b740989b-154d-4f4b-aef6-7ffb31326279` | P0 | `4e403bcd29749c0ae27323fd3fb2d5745c7f75a4714c1f0015cd0722b760b333` | DATE (14 Dec) |
| `lk-ecb35ede-df15-407e-b77d-40b916fa75a4` | P0 | `d1b16573d3484256411a232eb025d22f76fd6097cf54d9746dc20849737291f3` | DATE (14 Dec) |

#### LR7C-06 — `lp-244f0441f903dcd6169399d4` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c` | P1 | `e4352844851e2948a950d2270f5dd30b67925902f1bc3b52a9e5a10c1b1a0839` | DATE (14 Dec) |
| `lk-4957b17a-810f-436a-8b11-9a31ba667785` | P1 | `93fbf5c7f9cc5d64ec3a46ee893d4cd405a15ed405e3961f8045db2a526a5480` | DATE (14 Dec) |
| `lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141` | P1 | `dd81122c16893af29963b68aab63398fe8aceedf63ced32715e2ad21e8d5b40e` | DATE (14 Dec) |
| `lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583` | P1 | `7742dc857ff92dbdf3bbad209d6e577d73174f59582f64e86aee3525b3110789` | DATE (14 Dec) |
| `lk-631d9121-aeec-4d2e-9507-653e896cea07` | P1 | `ab5a72b8faf4ec62c93e01ef60e6c23fe889c92d54a5e623be8654b583557391` | DATE (14 Dec) |
| `lk-7d67a560-96d0-4bf9-847d-2d2765587650` | P1 | `dd58f1ece48fb50bcbab3433714349d5e286683b77a2385e9269745cdf38d231` | DATE (14 Dec) |
| `lk-889141c4-031c-4b4e-a276-286d1299c1e1` | P1 | `8ce9410f26cf30b131fd16f2c83510b1e6261346146f7252890750c50c571597` | DATE (14 Dec) |
| `lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13` | P1 | `05655fd86c1cd27c7e23d58dbb326bfd97f521c89739437dff4936d07f1243b7` | DATE (14 Dec) |
| `lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71` | P1 | `55ca85811a655dba54ceea1f43dfa9daae780869edce16a75cb5f463e23d9048` | DATE (14 Dec) |
| `lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5` | P1 | `78ca37e6694ea2e27e1a773cc329ed56f65bf2f1cc813930a28ba112091b95d8` | DATE (14 Dec) |

#### LR7C-07 — `lp-f1999201a6d2c511104c2609` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-19502389-9964-4096-aa79-87a759e5f83c` | P1 | `6e0b08b3c92562982928d507eeaf347b42f5577f7ea562ff8a2416970ae08dc5` | DATE (14 Dec) |
| `lk-2865ad83-b079-4dd2-a617-bdb2add1c791` | P1 | `f5ae213eb0d40d8ea2599ba4289995dca904068336c0675ac9ff39b7a029fd92` | DATE (14 Dec) |
| `lk-69ff8703-6f35-467e-831f-accd937bb11b` | P1 | `49ea35bff308a3d69cf71ac668dbdd0ebe144f8e53b90f0a6f96a4ac1b8399cf` | DATE (14 Dec) |
| `lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0` | P1 | `b7db074843dc6f25f4899ee60a1b262ec185982b0c71bd6f965bc24982d06f9b` | DATE (14 Dec) |
| `lk-84de28ce-e750-4067-979b-662591f31b3c` | P1 | `b911992e4bbc44f371d3148789d26f6264b1bbfc273b7ed8e1422feb4baef16b` | DATE (14 Dec) |
| `lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548` | P1 | `6e34e3ab30a689c25098f86a7aab799ef87f127d74f5fbc5f1559ee683199576` | DATE (14 Dec) |
| `lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d` | P1 | `c868a6974ed3bc9f808491122681e0d663347e297a73f85fc73f8f26547222b1` | DATE (14 Dec) |
| `lk-b6d9ee0b-f63f-439e-898a-57c7c49076de` | P1 | `d70606bf6e2fe4108c535f864749126cf855976895f70fad7d08fabe1dc649ca` | DATE (14 Dec) |
| `lk-ed3839c4-8dd3-45a6-b4f3-534907370e31` | P1 | `e34b920f52373c529c4fdbbfd90ad9ebe6f6a0cbfd0d497c991e0741e7dca548` | DATE (14 Dec) |
| `lk-fb36561a-db60-4f6e-a37c-6223d45f0275` | P1 | `d10757beb1191a07b240c08fcba61191d1f08f91fca7cc6085b494a83c2efa8d` | DATE (14 Dec) |

#### LR7C-08 — `lp-98c8fd471a45ecfc5609d93b` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-172709be-0dd8-4438-a9f1-5e76e73dce22` | P1 | `b6d6c8e00afc9c51d6da3a829e14e8a64bd27725e783c4c3ff028f2c4c4750eb` | DATE (14 Dec) |
| `lk-1a0e6b24-778e-44cf-8bc0-aad162799b18` | P1 | `280669e07195d7563e5af0d79fcc13a1476b9d8f01bb2e92fb72d8d7f7c32058` | DATE (14 Dec) |
| `lk-348062cd-d180-41f7-9217-5d5bbbb6ff63` | P1 | `30e82a0593283f1a84affdb1d39018bc1f1f5d8c9a6cd9dfcf4a91f6ba3b24bb` | DATE (14 Dec) |
| `lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd` | P1 | `6dbd1f4ac4e7356d2bc78c9304e66ea0ffe41316a5757b94c2abbcf82bd3aa24` | DATE (14 Dec) |
| `lk-51fb1c50-2f4e-43bd-a840-994e2016a668` | P1 | `2bbefd2c53f4e432d90a927e38ebb9f374faff17b95a77a762f78eb9313c2f4b` | DATE (14 Dec) |
| `lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9` | P1 | `18ca821171cc7932aa7fbe8133a5d6756d448ef5efe1b24a253aceef2fa3656f` | DATE (14 Dec) |
| `lk-7b6a8bb5-bd2f-4ae3-bfa2-77658c11b79a` | P1 | `05c50974c414069e1c09b0515197ebb3ac4763a1a4389807ee9c1bd7346e7d65` | DATE (14 Dec) |
| `lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7` | P1 | `647667927046a2bf97b579b838cfa5229f3faebdc0f57e52a779ce329ba34191` | DATE (14 Dec) |
| `lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352` | P1 | `a2ab875c09adc4b6aaeb7e00882c3c60feef2c912d5092e4becf44bdf5d49315` | DATE (14 Dec) |
| `lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b` | P1 | `9aba73bf5c3b34a2bb9b0bb7b8b0944ddf8e031e42f312ae7b4c767923cd5ca3` | DATE (14 Dec) |

#### LR7C-09 — `lp-9534634c810cd27714ccf5a8` (10)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc` | P1 | `b63057aa9ff926d09cbc6e25d6ab6086b3db18bc4bc7983f77f9ad197ffc4009` | PUBLICATION — #403 |
| `lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b` | P1 | `ad1db7ef81132c59feb9a82bb2943b11cb00bb47ea0afbc9fb4c0f0da0347b4e` | PUBLICATION — #403 |
| `lk-261193a7-00e0-47cc-a040-54a927cfaccc` | P1 | `d2bed541d1367c0e4423a71c4447046e1c2718e28ccbdc559d08986c01642531` | PUBLICATION — #403 |
| `lk-5c3def68-cf3f-479f-bf39-992551d347bd` | P1 | `d5aa443cad9e6d61ca321b32660d0378b570b21d9b0e4eb4128d6e2a5d7c5dc1` | PUBLICATION — #403 |
| `lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34` | P1 | `d578e473e8c422c36d4e00f7d0182888b396f6609a9bf4a0da81aeda63920b22` | PUBLICATION — #403 |
| `lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a` | P1 | `f8900ff3fb655b65f8d809e27aeb0a7c9e882bd8c63febb6bf690175eae89300` | PUBLICATION — #403 |
| `lk-98f04a28-a263-43c6-9a57-8a463f6159c2` | P1 | `fb4ddaaa3749f970640f037d3b6306a1f6170070ac280624084bb79a0bbbb744` | PUBLICATION — #403 |
| `lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101` | P1 | `279f429c444098a178dde1fd01020b0a76b891c3cbf5aeaa16211f239fbf4335` | PUBLICATION — #403 |
| `lk-f9547b27-8111-4f15-b752-f041d732adba` | P1 | `7e0a77714f2ddcb69ec5130d5211e3650ff052e0ef14e313887736da6dd45c2e` | PUBLICATION — #403 |
| `lk-fb78d612-27a7-4af7-adea-575cf340fdf1` | P1 | `7f481afb4a426bc9086e3c4adec5c247b7aac1a5d07c9e6bb3300fdcf7b3175f` | PUBLICATION — #403 |

#### LR7C-10 — `lp-b66910f00768411200254972` (6)

| Proposition | Priority | Current digest | Additional blocker / history |
|---|---|---|---|
| `lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa` | P1 | `50d02c28636fb2c414500275764dacbbe9a9e79de8377531fb7e5722ce54ae9c` | PUBLICATION — #404 |
| `lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4` | P1 | `aefa2be245277c0861696a3f3cfb00fb9b1f414a1362c52b03944fb2845165c9` | PUBLICATION — #404 |
| `lk-830a6449-8678-4c52-84fc-25b64953de63` | P1 | `ebe9fe4b1837cd546c2b69ad46b03a7432cbda70d7146834bde3576f858ae472` | PUBLICATION — #404 |
| `lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0` | P1 | `8478ec386220f7ac5ed6ef54b609b625b37e70d1d919de47d2e44f8230efb932` | PUBLICATION — #404 |
| `lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6` | P1 | `9a478a4024d23a1e9a70cff0d9f1ad101dae0d5984cb331b0c8d192d184750d6` | PUBLICATION — #404 |
| `lk-c76a76de-f1ba-43c6-a357-aa779370d306` | P1 | `cfe9045c3e1511e1a077a71b41e35441f439fc847e60f95f7b4d51011b3e28d6` | PUBLICATION — #404 |

### Closure conditions still outstanding

Reconcile all current-digest assessments and explicit individually reviewed blockers under the documented temporal contract; verify linked genuine independent reviews, full dimension accounting, historical conflicts and material defect routing. Ensure #403/#404 are merged and re-run the unified pipeline on the resulting main, with the current ledger and publication state checked separately. Do not close #279, modify rejected propositions, grant readiness, or move LR7-D work into LR7-C. No semantic review or formal rejection decision is changed by this checkpoint.

### Follow-up: exact cohort validation, dated findings and publication (15 December)

All 14 read-only requests returned OK in [Factory run 49548749941](https://github.com/wvsever/Flie/actions/runs/49548749941). All ten exact-package validations (9 × 10 + 6) passed schema, evidence and graph on main `20997d516e38811407bd03248accf9bbeaf4bb10`: 96/96 unique original IDs, unchanged digests, zero diagnostics. Three evidence-validated dated projections and claims.status also returned OK. This is not a new semantic review.

- [Historical assessment dimensions and disagreement candidates](lr7-c-historical-dimensions-2026-12-15.md): 80 original historical records, 93 sidecars; only 29/80 have an explicit assessment reference for every one of the 14 dimensions (51 omit the five optional other-domain references; those project UNKNOWN). Construction: 59 contextual, 8 irrelevant, 7 indirect, 6 conditional. Correctness: 42 unverified, 36 partially correct, 2 correct. Legal force: 61 unknown, 8 repealed, 6 future, 3 expired, 2 in force. One differing known cross-date value and 70 broad archived comparison candidates (not 70 established legal conflicts). No last-writer-wins or claim of conflict resolution.
- [Linked review findings, part 1](lr7-c-historical-findings-2026-12-15-a.md) and [part 2](lr7-c-historical-findings-2026-12-15-b.md): inspected all 17 linked native result files, all 93 sidecar-linked items match the pinned original digest and reviewer role. For the latest available historical date per ID, 80 distinct items contain 122 MAJOR, 58 MINOR and 30 INFO findings; 117 MAJOR, 56 MINOR and 19 INFO remain OPEN, no CRITICAL. 56 of 80 records have open material findings; 78 of 80 declare unread sources. Across all 93 historical review items: 137 MAJOR, 65 MINOR, 43 INFO, preserving older findings rather than treating multiple reports as distinct semantic defects. One finding lacks an LR7-B subcode link; retain it from the native result. These are historical finding counts, not present-day validated LR7-D handoffs. Actual linked source gaps and material explanations are in the two tables. Review provenance is declared by the results, not independently authenticated by CI.

PR [#403](https://github.com/wvsever/Flie/pull/403) merged at `4314560209225882470dda30b7422d4ffe8b1f5f`; [#404](https://github.com/wvsever/Flie/pull/404) merged at `79f3e181bd9aa7d0ec6aaecf41337a15da0f1ab9`. All original packages now have published sidecars, subject to fresh projection verification. Four P2 supplemental members of #404 remain outside the original cohort. Unified [LR7 run 49550543636](https://github.com/wvsever/Flie/actions/runs/49550543636) and [CI 49550543326](https://github.com/wvsever/Flie/actions/runs/49550543326) were in progress when checked. Do not equate merged publication with accepted fresh coverage. No new claim, no policy or proposition changes. Tracker #279 remains open.

### Post-publication reconciliation — all ten packages merged

Unified [LR7 run 49550543636](https://github.com/wvsever/Flie/actions/runs/49550543636) succeeded at main `79f3e181bd9aa7d0ec6aaecf41337a15da0f1ab9`. Reviewed actual [LR7-C artifact](https://github.com/wvsever/Flie/actions/runs/49550543636/artifacts/16885541059), [LR7-B projection](https://github.com/wvsever/Flie/actions/runs/49550543636/artifacts/16884362144) and [evidence-validated LR7-D artifact](https://github.com/wvsever/Flie/actions/runs/49550543636/artifacts/16884112362), not merely successful job status. Required main CI [49550543326](https://github.com/wvsever/Flie/actions/runs/49550543326) was still in progress at the check.

| Acceptance measure | Latest verified result |
|---|---:|
| Original IDs, published distinct IDs | 96 / 96 |
| Changed pinned digests / new rejected P0-P1 | 0 / 0 |
| Published cohort sidecars | 109 (93 historical, 16 dated 15 Dec) |
| Valid / invalid / digest-source-policy-stale assessment files, whole corpus | 138 / 0 / 0 |
| Invalid result files | 0 |
| Same-date independent assessment coverage | 16 / 96 |
| ASSESSED / PARTIAL / PENDING (not readiness) | 6 / 10 / 80 |
| Missing explicit dimension assessment | 90 |
| Unresolved or unassessed dimensions | 96 |
| Current projection conflicts | 0 (not clearance of cross-date/draft differences) |
| Evidence and graph PASS | 96 / 96 |
| Formal REJECTED, restricted | 96 |
| Current linked findings | 30 MAJOR, 4 MINOR, 4 INFO |
| Current records with declared unread/missing sources | 16 / 16 |
| Current construction relevance | 9 contextual, 4 indirect, 3 conditional, 80 unknown |

Evidence-validated LR7-D routes: 80 ASSESS_OR_RESOLVE_CONFLICT, 9 CONTEXTUAL_REVIEW_RESTRICTED, 7 ACQUIRE_OR_VERIFY_SOURCE; no executable improvement authorization for the original cohort. No source-registry error or unresolved graph dependency is reported in those 96 rows; this does not remove declared legal source gaps. Current projection remains date-specific and completion is NOT_ATTESTED. The historical findings are preserved in the linked annexes.

The seven source-acquisition routes are `lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa`, `lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4`, `lk-830a6449-8678-4c52-84fc-25b64953de63`, `lk-98f04a28-a263-43c6-9a57-8a463f6159c2`, `lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0`, `lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101`, `lk-fb78d612-27a7-4af7-adea-575cf340fdf1`. The authoritative JSON supplies current digests, individual unread sources and finding links. The other nine same-date records are restricted contextual work. The eight earlier packages retain their per-record historical handoffs and blockers, as independently documented in [01–04](https://github.com/wvsever/Flie/issues/279#issuecomment-7736323695) and [05–08](https://github.com/wvsever/Flie/issues/279#issuecomment-7736287109): 80 RECHECK, zero eligible IMPROVER packages in those Factory plans. Do not equate missing eligible-material mappings with absence of defects.

The ledger revision 316 still retains the LR7C-10 claim row with expiry 13:21:43 UTC; an expired row is not a live lease. Do not complete or impersonate the other agent. No unassigned new P0/P1 records found. Existing agents remain responsible for their assignments.

**Acceptance decision: NOT ACCEPTED.** The current-date gate and remaining source, dimension and disagreement blockers require explicit resolution. Preserve the existing strict temporal projection and rejection/readiness safeguards; a future contract may distinguish historical review completion from current-law projection using explicit date-validity evidence, but must be separately reviewed and tested. No backdating, copying attestations, or equating publication with acceptance. Tracker #279 stays open; LR7-D remains separate.

### Explicit lifecycle ordering audit

The unified LR7 pipeline publishes `lifecycle-order.json` and `lifecycle-order.md` in the LR7-D reconciliation artifact. These read-only diagnostics join the evidence-validated quality projection to protocol-validated result items by proposition ID, exact reviewed digest and result hash. Sidecars sharing one result and stage count once; conflicting explicit tags remain ambiguous and do not count as ordered events. Untagged history remains visible without session-name attribution. Review completion timestamps are compared in UTC, bounded by the pinned checkout timestamp and projection date; later events are retained separately. Matching predecessors must complete strictly earlier: classification for reassessment on the same digest, reassessment for a finding-bound changed-digest remediation input, and independent final acceptance for the remediation output (reviewer identity must differ from the writer). This is an observed chain, not proof of causal dependency or a requirement to repeat valid historical work. A missing predecessor is unknown attribution, not proof that no review occurred. Current revision identity is distinct from current assessment validity; no formal acceptance, retrieval promotion or dispatch is authorized. Counts include the entire corpus denominator and priority breakdowns. No historical records are rewritten.
