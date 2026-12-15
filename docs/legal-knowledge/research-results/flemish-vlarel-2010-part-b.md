# VLAREL (Flemish recognitions decree of 19 November 2010), part B: research results — 2026-12-09

Source `flemish-vlarel-2010` (Flemish Government decree of 19 November 2010 establishing the Flemish regulation on environmental recognitions, VLAREL; Codex Vlaanderen consolidated text converted to plain text, 578 passages, SHA-256 `a93b4ad3…8bb27f`). Part B covers the general framework (procedure, public lists, usage requirements, supervision, suspension, withdrawal and lapse) and the recognitions a construction company hires or meets rather than holds: environmental laboratories, environmental experts for noise and vibration, soil remediation experts, and the external environmental coordinator. Part A (recognitions a contractor holds itself: heating and fuel technicians, drilling companies, refrigeration, tank technicians, asbestos-related and other technicians) is a separate research task. Background: [legal sources, copies taken on 9 December 2026](../../legal-sources.md). Every proposition is PROPOSED with `review: null`. They are unreviewed research, not legal advice and not executable rules, and none of them establishes that a laboratory or expert is recognised or that anyone complies.

Validation: `python3 -B scripts/legal-review.py check > /dev/null` exits 0 after the last write. Every quote was checked programmatically as an exact substring of the extracted passage text (same block join as `legal-review.py`) before any file was written; VLAREL evidence uses SHA-256 `a93b4ad3…8bb27f`, evidence from the consolidated VLAREM II copy (`flemish-vlarem-ii-1995`) uses `1acee144…dedbe744c`, every item has `versionId: ""` (the passages have no version ID), and every evidence item is referenced by a claim. UUIDs were generated as random UUID v4. The files were formatted with `prettier --write`. No registers, assignment pages, sources or scripts were edited, three existing propositions received one appended limitation each (listed below), `scripts/__pycache__/` was left unchanged, and nothing was committed.

### 1. Source and timing

The Codex text orders passages by article version, not by article number: each article heading carries "(vanaf … tot …)". Three versions of art. 6 are archived: from 1 January to 10 December 2026 (in force on the research date), from 11 December to 31 December 2026 (the air laboratory's legal basis becomes DABM title V, chapter 6, and title IX), and from 1 January 2027 (point 3°, environmental coordinators and verifiers, without content). Future versions from 1 January 2027 (decrees of 1 October 2026) also empty arts. 18, 19, 41, 94, 96 and 97 and drop the coordinator from art. 55, § 2/1; these are recorded in `timing` or `limitations`, not as current law.

**82 VLAREL passages cited, 496 skipped. 4 consolidated VLAREM II passages cited as context:** `p-9560cc6c4357d024c490cfce` (art. 1.3.1.1 heading, from 1 April 2019), `p-37ed6edf26a1bee103b19837` (§ 1, water and air laboratories), `p-fa8179b1028bdebef5ca8ad2` (§ 2, noise expert), `p-6801b64f63f57aeeec3b6f4c` (§ 3, environmental expert in the discipline waste or soil).

**Overlap with part A.** The part A research, written concurrently, also cited framework articles: art. 34 (lk-33cdd59a-d89f-4e80-9b11-b4b2cf43089c), art. 54 (lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea), art. 55, §§ 1-4 (lk-86fe1719-b458-4464-8664-3f41dd6c894b), art. 54/1 and 55, § 2/2 fees (lk-47315b62-9bf3-4f48-9df3-9829e368f487) and art. 6, 6° soil remediation experts (lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8). To avoid duplicates, two drafted part B propositions on art. 34 and art. 6, 6° were not written, and the art. 55 proposition was narrowed to the laboratory and expert paragraphs. The art. 54 proposition (lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe) still overlaps lk-3fee5683 and says so; a reviewer may merge them.

### 2. Cited passages

- **Scope, procedure (arts. 2, 7, 29):** `p-2f1ab0b86c51f5c9cc91e005`, `p-eb67d00fbd14f563e246a333`, `p-57fe9d67e6164d2be1c509e9`, `p-bec3f23ff7c74fa209f2f831`, `p-5b1e53c1fb8f6c3a9f603c17`, `p-bff4906aba0bcfe29f3f59ac`.
- **Competent divisions and lists (arts. 4, 31, 56):** `p-12ac68192c4242feb91982df`, `p-f74e9e4c95cd430f64135d4a`, `p-dd21ee0031dfe004fad89eaa`, `p-de2d4314ea4e844ae97d4496`, `p-bb6610a94e53cb2832426130`.
- **Recognition categories (art. 6):** `p-f6c6164ef053fcbf5348a2cc`, `p-418a79f396dce43d026840f9`, `p-14aee1e494f1d917ca142080`, `p-249bc6a48b44d16b96006a10`, `p-2c1c256e6620333a0ccd02fe`, `p-6c68374504d9888f251e54f2`, `p-d62194cccf309d6badd7ce17`, `p-90dca65d0595dbe20a64e255`, `p-841d56a1f20c4cf7b72c1a7b` (reference laboratory).
- **Recognition conditions (arts. 8, 11, 18 (2027), 25, 27):** `p-396accb1a31fa2a2c575874f`, `p-9f4d0be9119fdb71d977fa93`, `p-a3e801ce585fea113235c833`, `p-a2159a9688e74fe7b131d156`, `p-0cff77ad372bbf0b887db626`.
- **Noise expert (art. 37) and environmental coordinator (art. 41):** `p-a4039eafd2c4dd2bc7214ccc`, `p-54324d370469900f94c2148d`, `p-efaba3f47c17a52d8a6294cc`, `p-fdac1d6257da55cc3161f15a`, `p-04860d613f02cc62d8c15e96`, `p-24139afa5fda34afe0bffdc9`, `p-55aeb75fec277ebf43872f2b`.
- **Laboratories (arts. 45, 49, 50, 53):** `p-0955143360f760990bc1eb6a`, `p-e9cb2c9e6e7c2f622b1e1738`, `p-b3fa8c505d49f9c73182ea88`, `p-9721f385ca54db1d26de835a`, `p-1af57f3051fc717d3181d90c`, `p-82bf3045af04f4191d993bec`, `p-c2027af0c9b7a886dbcdf122`.
- **Soil remediation experts (arts. 53/3-53/5):** `p-91db95012c8ec3f0330593ff`, `p-b6f058103c3f2bbe9f2f64e5`, `p-b14491bafda3391d2d3bff9a`, `p-8df62ed7174100cace2313f2`, `p-6108a3b54a9478f672146a7a`, `p-bba54f7b5435db6a4d364188`, `p-f921c29a4d0cd91561fbcd8a`, `p-3fc569c64ec3090ecc83d8da`, `p-117649a370696673d14a956e`, `p-8f805f109db337597ee7e2d9`, `p-08a14c0f60dad647761fb78b`.
- **Suspension, withdrawal, lapse (arts. 54, 55):** `p-4e30776d889927fab9d82cd4`, `p-ae1f52b55da279a3a17f2396`, `p-80e0b26354211fc3aac84364`, `p-53bfc4f6df7696101519460c`, `p-372c0053abd539cade670461`, `p-3e03ca736addc830c6cb9b60`, `p-703c7f8145ff1a2b35f861e6`, `p-a2f55c5bc4aae5cbaf3e09c5`, `p-4c0e5a6f5f41863bec3dea4a`, `p-74af18caec36e0f8648a9ff1`, `p-90bb5697c77a526a3d608f02`, `p-79cff4229780f473ec515fbb`, `p-40af349db8ce4902ccd16f5e`.
- **Supervision (art. 58, art. 86 and annex 11):** `p-1e03ca8c1abbf1919ae5aab1`, `p-83cc2f4d52fb3f634ae36861`, `p-0ae2b8e0962989afd5062595`, `p-80346f13bf1ce086400c9e79`, `p-b9822e81cd3467c3e96dd8c3`.
- **Annex 3 packages:** `p-4928544dceeba0615a6167bf`, `p-b873c7662f21c10567fb68d9`, `p-fabd1eb3866f26def234c802`, `p-6159a8db934c602ae74a3b6d`, `p-931048c9a2dc51319926ef73`, `p-c3b9d6178a4519e0beb64652`, `p-0d8ea750ee6956fe4e2b8004`, `p-eb58e943dce870477415328a`, `p-1e5d78a8932a1f2b447c6bc8`.
- **Transitional and entry into force (arts. 103, 104):** `p-50b825ed4a911447f9135521`, `p-6f92b5cdf415e47aba6a0218`, `p-b024633a541c1fd9497f19c4`, `p-740f522dd82d6aab540b7dca`.

### 3. Skipped passages and why

All were read with their neighbours; groups are by article.

- **Part A recognitions (left to the part A research):** heating, liquid-fuel, gaseous-fuel and fuel-oil tank technicians, refrigeration technicians and companies, fire-protection, switchgear and solvent-equipment technicians, drilling companies, training centres (arts. 6, 2°, 4° and 7°, 14-17/4, 25/3-25/5, 40-40/3, 43/1-43/3, 53/6-53/9, annexes 1, 2, 4-6, 12-16, 19-24, and their earlier article versions).
- **Out of construction scope:** agricultural soil and manure laboratories (art. 6, 5°, c) and d), arts. 52, 53/1, 53/2, 58/3-58/6 sampler registration); EIA (MER) and safety-report (VR) experts and the EIA coordinator (arts. 12, 13, 13/2, 38, 39, 39/2, 92, 92/1, 103, §§ 1-4, 103/4, 103/5, annex 26); airco-energy, flood-certificate, gas-container and soil-corrosion experts (arts. 6, 1°, a), b), f), h), 9, 10, 35, 39/1, 39/3, 90); environmental verifiers (art. 6, 3°, b), art. 19).
- **Laboratory internal organisation:** accreditation, ring tests, reference-laboratory assessment and independence of laboratories (arts. 44, 46-48, 51, annexes 10 and 10/1); remaining annex 3 packages (water packages, other air, waste and soil packages and parameter lists).
- **Expert internal conditions not restated:** degree, experience and training conditions (arts. 11, 2°-3°, 18 before 2027, 25/1, 25/2, annexes 7-9, 17), art. 53/3, § 1, 6°-9°.
- **Procedure details read but not restated:** art. 28 (acknowledgement and advice), art. 30 (notification), arts. 31-32 (equivalence and recognitions by law, except § 6 of art. 31), art. 33, § 2, art. 34 (covered by lk-33cdd59a-d89f-4e80-9b11-b4b2cf43089c; art. 34, § 7 on public staff is not separately covered).
- **Fees and personal data:** arts. 54/1, 54/2 and annex 18 (fees, see lk-47315b62-9bf3-4f48-9df3-9829e368f487); art. 56/1 (processing of personal data); art. 57 (EEA technicians).
- **Amending, repealing and transitional provisions:** arts. 59-86 (2011 amendments of other decrees, including art. 60 on the old VLAREM II art. 1.3.1.1, superseded by the 2019 wording cited instead), arts. 87-102 and 103/2-103/3, transitional coordinator rules (arts. 94, 96, 97).
- **Front matter:** title, table of contents, legal bases and preamble.

### 4. Propositions created (18)

| Proposition | Kind | Gist |
|---|---|---|
| [lk-d885f416-3b43-4c83-b5b8-b0ec1affc278](../propositions/lk-d885f416-3b43-4c83-b5b8-b0ec1affc278.json) | deadline | Recognition granted on proof of conditions, equivalent conditions elsewhere considered; decision within 90 days (+30), indefinite term |
| [lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8](../propositions/lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8.json) | reference | Competent division publishes lists of recognised persons (holder opt-out) and equivalent titles; competent divisions per category |
| [lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe](../propositions/lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe.json) | obligation | Suspension and withdrawal: grounds incl. incorrect lab results, registered letter and hearing, 2- and 3-year re-application bars |
| [lk-7d67a560-96d0-4bf9-847d-2d2765587650](../propositions/lk-7d67a560-96d0-4bf9-847d-2d2765587650.json) | deadline | Lapse by law: water-lab subdomain, experts without training for two years, soil expert 90 days without signer; coordinator dropped from 2027 |
| [lk-631d9121-aeec-4d2e-9507-653e896cea07](../propositions/lk-631d9121-aeec-4d2e-9507-653e896cea07.json) | reference | Supervision under DABM title XVI; annex 11 obligations are environmental infringements |
| [lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b](../propositions/lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b.json) | definition | Laboratory categories: water (four subdomains), air, waste and other materials, soil remediation; air basis changes 11 December 2026 |
| [lk-15e067d6-aac1-4b3b-8033-62330dffb7f4](../propositions/lk-15e067d6-aac1-4b3b-8033-62330dffb7f4.json) | obligation | Lab reports carry a logo and state what is covered by the recognition; reports kept 5 years, data 3 years |
| [lk-a0a759a6-0755-47bd-8239-9e98f5d5527b](../propositions/lk-a0a759a6-0755-47bd-8239-9e98f5d5527b.json) | obligation | Minimum content of lab reports; outsourcing limits (10% of parameters) and statement on the report |
| [lk-fc4c7a16-e632-465a-811e-55c66c68f8df](../propositions/lk-fc4c7a16-e632-465a-811e-55c66c68f8df.json) | obligation | Labs apply WAC, LUC, CMA; binding fallback order of methods |
| [lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8](../propositions/lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8.json) | definition | Air packages L.11.1 LDAR, L.11.3 Optical Gas Imaging, L.15 asbestos fibres in ambient air |
| [lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df](../propositions/lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df.json) | definition | Waste and soil packages relevant to construction (building material, landfill, asbestos in heaps/layers/soil, soil materials, PFAS) |
| [lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2](../propositions/lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2.json) | definition | Noise and vibration expert scope; VLAREM II means the noise subdomain |
| [lk-afd86643-f89b-4a36-8f54-a34be4d1d122](../propositions/lk-afd86643-f89b-4a36-8f54-a34be4d1d122.json) | obligation | Noise expert: equipment, calibration, 8 h training, records 5 years, no use for a linked client |
| [lk-1d08c8ca-793d-4a58-ade5-2218425828df](../propositions/lk-1d08c8ca-793d-4a58-ade5-2218425828df.json) | obligation | Soil expert reports signed by a person with module 1 or 2 signing authority; exam within one year after errors |
| [lk-87b6d2f8-922e-425d-a848-492856161abf](../propositions/lk-87b6d2f8-922e-425d-a848-492856161abf.json) | obligation | Soil expert duties: samples to a soil-remediation lab, fieldwork under CMA/WAC, complaints register, trained staff |
| [lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c](../propositions/lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c.json) | prohibition | Soil expert may not act without independence from client or remediation executor, unless management measures apply |
| [lk-d504a903-dbd9-4052-98d0-78575e0a1e94](../propositions/lk-d504a903-dbd9-4052-98d0-78575e0a1e94.json) | prohibition | Recognised environmental coordinator: 30 h training, no use for a linked client; removed from 1 January 2027 |
| [lk-c9826de5-f288-4254-b297-c9a715f62071](../propositions/lk-c9826de5-f288-4254-b297-c9a715f62071.json) | definition | VLAREM II art. 1.3.1.1: which VLAREL recognition VLAREM II means by laboratory and by expert in waste or soil; 2011 transition mapping |

### 5. Links to existing propositions and edits

Appended one limitation each (no other change):
- [lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde](../propositions/lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde.json): the archived VLAREL text confirms art. 6, 3°, arts. 18 and 41 without content and the coordinator dropped from art. 55, § 2/1 from 1 January 2027 (its earlier limitation said the VLAREL text was not archived).
- [lk-c50f66c2-0170-47fc-af45-e9555aa98701](../propositions/lk-c50f66c2-0170-47fc-af45-e9555aa98701.json): air packages L.11.1 and L.11.3; which one the IR-camera leak check requires was not verified.
- [lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8](../propositions/lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8.json): the type 1 task list does not name the filling study expressly.

Linked from the new propositions: lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141 (VLAREL amendment of 11 December 2026), lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c (dewatering water analysis), lk-3b97731e-7026-40a6-a1c5-6492fec690fe, lk-baccbdbd-5446-492c-923a-828d4096c1ec and lk-720dbea7-a8b0-4693-ab57-e1c5ea2475a9 (soil movement), lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a and lk-54e86423-4b08-4c9b-a9a5-90af63d196be (environmental coordinator under VLAREM II), lk-2c12b9ae-0464-4b59-bd08-49ec45af3685 (asbestos guidance), and the part A propositions named in section 1.

### 6. Findings and open points for a human

- **Hired, not held.** Every part B duty binds the laboratory or expert. Flie can record the name, recognition number, package or discipline and the report the company enters, as the company's own unvalidated entry; a missing name on a public list proves nothing because holders can opt out of publication.
- **Enforcement decree.** Annex 11 amends the enforcement decree of 12 December 2008 as its annex XXII; whether that list survives the enforcement decree of 23 May 2025 was not checked (lk-631d9121).
- **Package for IR-camera leak checks.** L.11.3 (Optical Gas Imaging) matches by name; the VLAREM II or LUC requirement was not verified.
- **Type 1 versus type 2 for filling studies** (lk-37dc62ca) remains open.
- **Independence tests** for soil experts depend on standard procedures that are not archived.
- **Overlap** with part A on art. 54 should be merged or cross-referenced by a reviewer.
