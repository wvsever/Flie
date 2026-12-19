# LR7 shared legislative evidence checkpoint — 2026-12-19

Session: `chatgpt-shared-evidence-20261219-a`. Independent diagnostic; not a legal review result, temporal attestation, source acquisition or validity transition. No orchestrator.

## Reproducible baseline

- Main: `f889d276da52d4805c5c80cb0f18ccfe965c4cf9`.
- [Exact-head LR7 run 50513415251](https://github.com/wvsever/Flie/actions/runs/50513415251); temporal-impact artifact 17319324170 and evidence-binding audit artifact 17320176028.
- Corpus SHA-256: `501fac5a656ce1a06484daf74dc0f424cae64b62fc43b64c1dbf846737f269b3`; source registry SHA-256: `3a7473489a832932bc3b5584b5fb38eff37bdf374ece0a170dd7d4aab1f16d80`.
- 1690 stale assessments; 1325 distinct blocked records; 1689 temporal-only candidates; 1322 affected owner propositions; 30 current assessments. Original cohort: 48 P0 and 48 P1 potential owners. One stale assessment additionally has a missing or changed dependency digest.
- 71 shared source groups; 349 overlapping audit repair packages; zero confirmed migration defects. Groups and packages are not resolved dependencies.

| Source group | Original P0/P1 owners | Potential assessments |
| --- | ---: | ---: |
| royal-decree-2007-12-27-gazette | 19 P0 | 66 |
| civil-code-book-7-act-2026 | 9 P1 | 18 |
| labour-act-1971 | 6 P0 | 26 |
| constructiv-statutes-cao-2016 | 6 P0 | 16 |
| collective-agreements-act-1968 | 4 P0 | 11 |
| dimona-royal-decree-2002 | 3 P0 | 9 |
| social-security-act-1969 | 3 P0 | 9 |
| subcontracting-act-2024-05-15 | 2 P0 | 7 |

These are contextual source leads, not verified legal applicability; groups overlap. Do not sum group counts.

## Factory provenance

[Request run 50514159611](https://github.com/wvsever/Flie/actions/runs/50514159611) at the pinned executor commit returned OK for all four requests below. Responses are on the legal-factory/responses branch.

| Request suffix (prefix fr-16dc3a7b-1841-4de0-8d16-901ab126) | Operation | Result |
| --- | --- | --- |
| 0001 | source.dependencies | 1643 candidate edges, 573 diagnostics |
| 0002 | source.dependencies | 1410 candidate edges, 638 diagnostics |
| 0003 | source.passages | 3 exact archived passage outputs |
| 0004 | claims.status | Ledger revision 768; 7 other live claims, no own live claim |

Dependency output SHA-256 values respectively: `505a14741a87c7ae9f82611383f94a626e7392c24edbfe514c818dca6cf377d2`, `0096c92093c10146455c373156224d4c13cfaf2e6db416ce04c16649e769e5fb`. Candidate edges are not verified dependencies. A second request batch (commit `c9131317a54fca2fb1ab9cab28f4e5958a995747`, suffixes 0005 and 0006) requests historical repeal passages and dependency discovery; responses not yet verified at this checkpoint.

## A. Historical contractor registration repeal

The original Royal Decree of 27 December 2007 is not a valid general basis for current registration duties. The archived Justel text of the Royal Decree of 3 August 2012 (NUMAC 2012003237) expressly repeals articles 1–18 of the 2007 decree and sets 1 September 2012 as the effective date of the repealing decree. Article 2 also specifies commencement of articles 17(b), 18, 19 and 20 of the Act of 7 November 2011. This is a verified historical repeal relationship, not repeal of all withholding obligations, and does not establish a uniform interval for later replacement provisions or every subsection of the 2011 Act.

Exact archived source/index locators (additional Factory passage response pending):

- `withholding-registration-royal-decree-2012-08-03`, SHA-256 `01d6cf031a16b789733e657a72d4985bcffd9c38e3329fe9dda2b11517c8bcdf`, art. 1 `p-b1d1808fd998b4f680cf0380` (HTML line 191, block 31), art. 2 `p-c367fdfbff202daaca6c5b6c` (line 192, blocks 32–34). Archived official HTML read directly; Git blob `1cff852b296e41457462333c72f771c85d8ef90a`.
- `royal-decree-2007-12-27-gazette`, SHA-256 `026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890`; original art. 2 passage `p-1d90a79dc6ea6073883c4dc6`; art. 5 passages `p-b04df1aafecf56af98f92134` and `p-8eac12a61656e65e57edb4c5`.
- `royal-decree-2007-12-27`, SHA-256 `f508aeb8c8683db04a46db78325f9caf20b9f72bf819d1c1b0432ece3521933b`; consolidated art. 2 `p-01d0268de2b5560e05ca3ee9`, art. 4 `p-209820b78b043e864cdc7609`, art. 5 `p-81f50f6e86ef4be7f3769694`, art. 18 `p-4ec1b005ec0dc766170b4a1c`.
- Version identifiers are not assigned an invented legal version; preserve the recorded archive identity. The original Gazette and consolidated text must not be interchanged.

Inspected original P0 propositions `lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7` (original art. 2 registration application) and `lk-ff882596-407a-477e-9f85-2c5ba683ca3f` (original art. 5 registration deadline). Both require historical scope, not promotion to current operational rules. The 19 P0 / 66-assessment source group is potential only.

Remaining dependency: original publication/version reconciliation of the Act of 7 November 2011 (NUMAC 2011003370), exact amendments and transitions. Existing retry manifest and acquisition checkpoint already cover `contractor-registration-abolition-act-2011-11-07`; do not duplicate acquisition. The existing acquired candidate has not established the full authoritative version. Official source locator: https://www.ejustice.just.fgov.be/eli/wet/2011/11/07/2011003370/justel .

## B. RSZ declaration retention — amendment and commencement

The top two blocked record IDs are `lk-5ecbc2c1-e122-4669-ac15-610ec208a24b` and `lk-e77c778a-4a46-495b-9a25-6b4567d86d1e`. Their exact proposition digests respectively are `f5d91e9ecfb8f9530d58100f73ad59ef9937666b32f25f887222a716c4bb9828` and `a36c50693864f40859b961391c9194bc3299f651663400baa4442c4629be2394`. Two original P0 owners; each blocker affects seven assessments, six overlap, yielding eight distinct assessments (two single-blocker candidates, six with both blockers). No assessment is restored by this analysis.

Factory request 0003 produced the following exact passage files. Source SHA-256 values are distinct from response-file SHA-256 values. Recorded versionId/versionStart/versionEnd are empty; no inferred effective dates are substituted.

| Source | Provision / passage | Source SHA-256 | Factory response-file SHA-256 |
| --- | --- | --- | --- |
| subcontracting-act-2024-05-15 | Art. 203 / p-2c5f937d295b9ef02b8dfd34 | 3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e | e9e1409c3022140c71c42e88a28cd2baf828c8fb60551fef89957c02b9ea4164 |
| subcontracting-act-2024-05-15 | Art. 204 / p-2d116f1cb6561a70e0193a9f | 3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e | ac34d19ea60b41b877c46261ec5903f67f2c080133f87b02903f54d796217c22 |
| social-security-act-1969 | Art. 30bis §7/1 / p-932230bae82cddc3a1f7442d | ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882 | 1d37c8bb5872e42118975545ef3016624d4a3ab4f817d8972f196f0cf324f1cf |

Art. 203 inserts art. 30bis §7/1; the RSZ is controller. Retention maximum is three years after completion, conclusion of relevant proceedings or recovery under §8, as applicable. It is not a general employer retention obligation. Art. 204 applies to chapter 12: commencement by royal decree deliberated in Council of Ministers, no later than 1 January 2027. Exact actual commencement, amendments, erratum and transition completeness are not verified. Do not conflate chapter 13 or later operational rollout dates with chapter 12. Official law locator: https://www.ejustice.just.fgov.be/eli/wet/2024/05/15/2024202958/justel . Official operational information on https://www.socialsecurity.be/site_nl/employer/applics/ddt/index.htm is contextual, not commencement proof.

## Publication boundary and measurements

Two independently inspected legislative relationships (historical repeal and statutory insertion); one commencement clause inspected, actual commencement unresolved. Three successful Factory passage outputs with exact source and response-file digests; additional request pending. Zero fully closed dependency packages, zero verified restored assessments, zero legal findings closed, zero proposition changes, zero new claims. The P0 pair has eight potential assessments; do not add this count to the overlapping source-group totals.

This checkpoint does not replace fenced independent reviewer results or submit.temporal/publish.prepare. No temporal sidecar is justified without complete legal intervals and the required independent result and live exclusive fence. Preserve the existing assessment rejection, contextual/historical restrictions, and UNKNOWN values. The remaining ranked source groups have not been independently resolved in this session. CI must run on GitHub Actions only.
