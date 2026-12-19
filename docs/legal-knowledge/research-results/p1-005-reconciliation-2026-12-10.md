# P1-005 — relevance-first reconciliation

Date: 10 December 2026. Main snapshot: `15eb60468869013068460e63689c686c05ede52b`. Batch: `rb-e4d86eeeac25953012193817`. Coordination: [issue #29](https://github.com/wvsever/Flie/issues/29); original draft [PR #192](https://github.com/wvsever/Flie/pull/192), head `1f983f5a295724dae2e7609336cfe54661d28e9f`.

## Decision and boundaries

The owner requested reconciliation after the review factory and policy 2.0.0 landed. Stop optimizing the number of passages referenced. Prioritize legal claims that affect a construction or field-service company, preserving the original archive and past research. The earlier 228 merged propositions and 161/188 passage references are historical extraction metrics, not counts of current valid, reviewed or unique records. Main has since migrated, reviewed, corrected and sometimes removed records. No existing proposition on main, review decision, source, generated assignment, policy, or executable rule is changed here.

## Disposition of the twelve PR #192 drafts

| Draft ID prefix | Disposition | Reason |
| --- | --- | --- |
| lk-d1b3c72e | Retain, revise, queue for independent review | Article 2(3)(a) determines the governing regime for a company operating EU/AETR-party registered vehicles internationally outside the EU/EEA/Swiss area. Add the operative introductory language and limit to the relevant registration branch. Verify current AETR applicability. |
| lk-7a9c2e31 | Defer | Commission power to establish leak-check requirements, not a direct operator requirement. Research actual implementing acts and link only relevant equipment-specific duties if not already covered. |
| lk-8b1d3f72 | Defer | Institutional delegated-act objection period. |
| lk-9c2e4a81 | Defer | Commission's 2040 evaluation, not a company deadline. |
| lk-a2c3e91b | Defer | Member State safeguard procedure. Relevant operator withdrawal/recall duties must be researched in their own operative provisions, not inferred from state obligations. |
| lk-a3d5b9c1 | Defer | Historical 2023 reporting transition. |
| lk-b4d7f12a | Defer | Institutional CRA delegated-act objection period. |
| lk-b7e9c2a1 | Defer | Annex IX exporter reporting: specialist export business; reassess only if a concrete company role and Article 26(1) applicability justify it. |
| lk-c1f3a8b2 | Defer | Annex IX destruction undertaking reporting: specialist destruction operator; ordinary installation, servicing and handover for recovery are different activities. |
| lk-c8a9e3f1 | Defer | Institutional committee procedure. |
| lk-e5a7c91d | Defer | Historical Commission secure-parking report, not a company obligation. |
| lk-f6b8d21c | Defer | Delegated power concerning transfer deadlines; identify applicable actual tachograph data-transfer legislation rather than infer a deadline. |

Deferral is an authoring triage decision, not a formal REJECTED attestation and not a claim that the source has been repealed. The original draft commit preserves the eleven omitted records. Existing Opus decisions were used as relevance precedents: `lk-be7a1d23-a71c-4bd3-9e82-c8d2a7f10000` rejects occasional passenger-service documentation; `lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007` rejects reporting for ordinary installers; `lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007` retains cross-border vehicle scope.

## Residual assigned passages

The following sixteen passages were left without a proposition after the original pass 18. Do not generate claims solely to fill coverage.

| Passage(s) | Disposition |
| --- | --- |
| p-21e3af36dbb925f88cafd1f4, p-7ed668f61882eb4ab0e41dda, p-1e91e318ee20845929306966, p-f1055edd3618261bf07314fa, p-17ee87b7c08941e625916232 | Source headers/amendment lists; preserve as source metadata. |
| p-aab981dc411bb697e467a15a, p-1ed66a319ab0745a8a33a759, p-1046919d604d6cf6e411a2ca, p-d7a5f10450c37b8e10b7f3ed | Historical amending text for older tachograph legislation; investigate current Regulation 165/2014 and implementing measures if relevant, not obsolete limits. |
| p-764b4abe0dc0a3a746db2e0b | Historical entry-into-force metadata, no new company obligation. |
| p-0822c1e2c42543d99fdb1318, p-d913c48680c2349e77097cd7, p-54c24580645c972e9a8470d7, p-82fd9f8e6e61aa4d9db6ef91 | F-gas annex substance/reference tables; use structured row and column context for gas identification and GWP calculations needed by installation/service companies; verify table extraction and duplicate coverage before authoring. |
| p-1d8665393701518f9bb7c4fb, p-49eaf6a2b7f0111a93f8a450 | Annex VII HFC quota table; defer producer/importer quota extraction unless relevant to a concrete Flie role. |

## Review handoff and limitations

Retained proposition: `lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003`, schema 1.2.0, review null. Scope narrowed to the company-relevant registration branch. Candidate priority P3; the factory uses the stricter of explicit and derived priority. Follow the current [factory policy 2.1.0](../review/policy/review-policy-2.1.0.json) and [ADR 0058](../../adr/0058-legal-review-factory.md), not the legacy extraction process. Queue only the current digest; no Fable session is scheduled. GPT-6.2 may qualify under the updated policy where independent; the author must not attest independent review of its own work. Do not fabricate any reviewer attestation.

The source hash and four literal quotes were checked against the main snapshot. The current HTML extractor constructs blocks with empty version/start/end defaults; the evidence date fields are generated from these defaults for this archived HTML source. The local checkout and full repository `fill` command were unavailable from this connector environment; required CI must re-derive the exact dates and check quotation membership. Search for the retained passage/title returned no code-search hits; all 228 previously authored P1-005 drafts were compared for overlapping scope, but a full current-corpus duplicate scan is not established by that search. Run the existing factory duplicate candidate check and independently resolve any overlap against the current tree. No local or independent review completion is claimed. No rule is activated.

The extraction assignment is administratively triaged, not a claim of exhaustive legal coverage. Keep the remaining relevant data research in the existing priority queue; do not open new indiscriminate extraction passes.

## Synchronisation — 12 December 2026

Rebased the two intended additions onto main `6e6a2f3eaf72a97bc7c36907c6b818dd05e721bd`. Both paths were absent from the complete main tree; the archived source hash and all evidence passage IDs still match the generated source navigation. Prior CI succeeded on the original branch revision; fresh CI is required on the rebased commit. Policy 2.1.0 is now current. No existing records or review results are changed. A complete current-corpus duplicate scan remains unverified.

## Primary-source verification — 12 December 2026

- **Driving times / AETR:** Article 2(3)(a) of Regulation 561/2006 supports the general scope rule ([consolidated text](https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31/eng/)). However, the EU–UK Trade and Cooperation Agreement, Articles 462 and 465 and Annex 31 Part B, and [UK SI 2025/402 regulation 2](https://www.legislation.gov.uk/uksi/2025/402/regulation/2/made), effective 21 April 2025, require separate assessment of EU–UK road haulage. The latter covers EU/UK-registered goods vehicles on journeys exclusively within the EU and UK; do not generalize to passenger transport or vehicles registered elsewhere. [TCA consolidated text](https://eur-lex.europa.eu/eli/agree_internation/2021/689(1)/2025-01-04/eng). The retained proposition now states the general Article 2 rule and explicitly flags this limitation; its archived evidence is unchanged, and review remains null. Verify Article 2(1) mass thresholds (including the 1 July 2026 international/cabotage extension above 2.5 tonnes), Article 3 exemptions and other applicable derogations before use. Do not equate an EU rule's scope with the substantive scope of AETR.
- **Construction products:** [Regulation 2024/3110](https://eur-lex.europa.eu/eli/reg/2024/3110/oj), Articles 94–96, generally applies from 8 January 2026 and repeals 305/2011 with specific provisions surviving until 8 January 2040; product-family transition and withdrawal of old harmonised specifications matter. Audit existing 305/2011 claims for applicable product and time regime rather than marking all obsolete or all current.
- **Cyber resilience:** [Regulation 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj), Article 71: Article 14 reporting applies from 11 September 2026, Chapter IV from 11 June 2026 and general application from 11 December 2027. Verify actor/product scope and transition before turning propositions into deadlines.
- **F-gas:** [Regulation 2024/573](https://eur-lex.europa.eu/eli/reg/2024/573/oj), Articles 4, 5, 10, 11 and 13 and Annex IV: distinguish operator, technician, manufacturer/importer, market placement, servicing and putting into operation. Validate dates and thresholds per equipment class, gas and applicable exceptions; do not treat Annex IV restrictions as blanket bans on operation of installed equipment. Annex substance data need row/column verification and duplicate assessment before authoring.
- **Machinery:** [Regulation 2023/1230, consolidated 27 July 2026](https://eur-lex.europa.eu/eli/reg/2023/1230/en), Articles 52–54: general application 20 January 2027, with specific earlier provisions and transitional arrangements. Check machinery placement date and actor; do not conflate manufacturer conformity duties with employer equipment-use obligations.

These are targeted source checks and review priorities, not an exhaustive audit of the current proposition corpus or a formal independent attestation. Code search for AETR returned no matches and does not establish absence of duplicates. No new propositions were authored; only the retained draft was corrected. Fresh CI is required on the changed head. Keep this PR unmerged until the current head checks and any repository-required review are satisfied.

## Follow-up review — 12 December 2026

Main snapshot `6f66ce5c677bf93ea0e1b1c6e403828a5e83971d`. Reconciled the two additions with the current main tree, preserving the original PR history. CI run [48934909590](https://github.com/wvsever/Flie/actions/runs/48934909590) failed at the Prettier JSON check, before evidence validation. Restored compact short arrays to match the repository style; fresh CI is required. No review attestations have been created or altered.

### Existing proposition cross-checks

| Proposition | Finding and disposition |
| --- | --- |
| `lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004` | Article 13(1)(q) is optional. The archived Dutch Justel text of the Belgian royal decree of 17 October 2016, Article 40 (consolidated through 19 March 2025), does not adopt this construction-machinery category. Preserve the existing review and do not activate a blanket Belgian exemption; check amendments subsequent to the archived version before changing applicability metadata. |
| `lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005` | Same result for Article 13(1)(r), ready-mixed concrete. The national Article 40 list does not include that category. Distinguish from PC 124 employment/working-time rules and separately applicable Article 3 exclusions. |
| `lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001` | Article 3(h bis) is a direct EU exclusion for the specified own-account transport, above 2.5 through 3.5 tonnes, where driving is not the main activity; keep separate from the Article 3(a bis) materials/equipment exemption up to 7.5 tonnes, with its own 100 km and other conditions. Existing proposition consistent; interpret “not for third parties” as not for hire or reward. |
| `lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003` | CRA Article 14(4) severe incident report timing confirmed: distinguish from the actively exploited vulnerability reporting branch. Do not equate every open-source project or SaaS provider with a manufacturer; Article 2(12), Article 3 definitions and Article 24 steward duties matter. No conclusion that Flie is in scope. |
| `lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a` | F-gas Article 5(6)(a) 12/24-month interval confirmed, subject to Article 5(1) thresholds, exemptions and equipment applicability. Article 5(5) defers obligations for operators of specified mobile equipment until 12 March 2027; no blanket date rule for all equipment. |
| `lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e` | F-gas Article 13(4) service restriction and reclaimed/recycled exceptions remain the baseline. Verify any applicable temporary implementing exemptions and exact equipment type before decision; this is not a general ban on operating existing equipment. |

Sources: [archived Belgian royal decree](../../../legal-sources/tachograph-royal-decree-2016.html), [EU Regulation 561/2006 consolidated 31 December 2024](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006R0561-20241231), [CRA](https://eur-lex.europa.eu/eli/reg/2024/2847/oj), [F-gas regulation](https://eur-lex.europa.eu/eli/reg/2024/573/oj). The archive explicitly records the Belgian TCA amendment to Article 40, effective 1 February 2025. The public Justel endpoint was inaccessible during this check; the archived original and a French consolidated reproduction agree on the list. Current post-archive amendments have not been exhaustively checked.

### F-gas certification source follow-up

Implementing Regulation 2024/2215 is already archived (`eu-fgas-certification-implementing-regulation-2024-2215`, SHA-256 `0eede0e3909826714cc529ceee12944288d8142020b32a5bc4d92a9f6c6f2591`); read archived Articles 2–6. It covers specified technician activities involving alternatives such as hydrocarbons, CO2 and ammonia, and separate certification of in-scope legal persons. Certificate categories A1/A2/B/C/D/E are activity- and refrigerant-dependent; check training/supervision derogations and certificate transition rather than assuming old F-gas certificates cover natural refrigerants. [Implementing Regulation 2026/2214](https://eur-lex.europa.eu/eli/reg_impl/2026/2214/oj) of 5 October 2026 corrects certain language versions; [consolidation dated 26 October 2026](https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:02024R2215-20261026) located. The source register lists the original 2024 act, not this correction. Check the Dutch language version against the new consolidation before further evidence authoring; archive ingestion and registry/index regeneration are separate work. Do not create another generic certification proposition until existing coverage and the later assigned packages are checked.

### Duplicate and review boundaries

Searched the complete generated proposition navigation at this main snapshot (6,671 records) for AETR and relevant transport/certification title terms. No AETR title was found; the two optional transport categories, own-account threshold, and related tachograph records were found. Titles are truncated and this is not a digest/evidence-based duplicate scan. The six records above already have Opus research review, which is preserved unchanged; this follow-up is advisory and not an independent factory attestation. Do not count the author's own work as independent review. No new proposition, executable rule, generated file, or source archive has been added in this follow-up.
