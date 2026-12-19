# P1-017 — targeted source cross-check, 2026-12-12

Batch rb-ec0a3b90c791026ea3b65b9d; coordination [#174](https://github.com/wvsever/Flie/issues/174), follow-up [#197](https://github.com/wvsever/Flie/pull/197). Research-only follow-up, not independent review approval. No new propositions or executable rules. All ten packages remain PARTIAL. The 137 propositions and 108 cited passages are unchanged; the 472 open historical rows remain open pending archive-bound evidence and applicability review.

## Sources and version control

- [Official consolidated VLAREBO](https://codex.vlaanderen.be/portals/codex/documenten/1016744.html), Article 21; Annex I (version from 4 October 2014), Annex III (from 1 February 2016), Annex IV (from 1 April 2019). Compared with the existing proposition text and archived source metadata (source flemish-vlarebo-2007, SHA-256 a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad).
- [OVAM-hosted historical VLAREM I Annex 1, consolidated 31 May 2015](https://ovam.vlaanderen.be/documents/177281/4315030/Vlarem%2BI%2Bdd%2B20150531.pdf/17a3a4be-d969-9f03-9425-30885a16b811?download=true&t=1665044934549&version=1.0), printed pp. 3, 5–9 (page images checked). Annex I footnotes 1–4 require the historical rubric definitions, comments and exceptions, not merely the category letter. Do not substitute modern VLAREM II numbers.
- [OVAM periodic investigation guidance](https://ovam.vlaanderen.be/periodieke-onderzoeksplicht): mixed start dates and multiple categories on one investigation location require assessment of the highest applicable investigation frequency. Renewal of a permit does not by itself remove old investigation obligations.
- The historical PDF was located on the official OVAM site but no corresponding registered archived source ID was established in this pass. Its statements are therefore cross-check findings, not new archive evidence objects. Capture and index the source separately before final evidence linkage. Full legal-context.py bundles and independent reviewer decisions were not run/generated in this connector-only pass.

## Existing Annex III and IV proposition review

The following 13 PR records were individually read and compared with the relevant official text. "Text match" means the narrow statement is supported by the displayed consolidated provision, not that legal applicability, exact archive alignment or formal review is complete. "Scope warning" means the statement needs the named context before reuse. No review decision was changed.

| Proposition | Result | Context |
|---|---|---|
| lk-8c41c4a0-424b-4220-8c85-ab9bc01ceb8a | Scope warning added | Annex III (1): correction only for the specified heavy metals/metalloids in solid earth; cadmium and mercury excluded; clay 2–50%, organic matter 1–10%. |
| lk-986a2687-5281-435e-9de3-05d6d06b08a3 | Text match | Annex III (2): individual isomer target values. |
| lk-f5077104-9c32-4cf3-bad8-4e306dddfa4f | Text match | Annex III (3): inorganic cyanide definition, including the cobalt-complex and thiocyanate exclusions. |
| lk-8c465fd2-5a2c-4ad0-8c29-875b6de23244 | Text match | Annex III (d): target value accounts for detection limit. |
| lk-26249996-b7de-404a-a71f-3aff632d0127 | Scope warning added | Annex IV (1): As/Cd/Cu/Zn for I–II, Cu/Zn for III; clay 2–50%, organic matter 1–10%, pH-KCl 4–7, substance-specific variables. |
| lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887 | Scope warning added | Type IV ceiling belongs to Annex IV (1), not a universal contaminant cap. |
| lk-ff308850-23bc-4b9e-999d-6bcc9922027f | Text match | Annex IV (2): separate risk assessment when indications of Cr(VI) exist. |
| lk-99f63570-eacb-4525-9870-9cabffbacdc7 | Text match | Annex IV (3): organic correction for compounds carrying that footnote; benzene I–IV excluded; other footnotes may govern other compounds. |
| lk-77186fca-910b-4494-8e0f-b7c5d4d79c4e | Text match | Annex IV (5): sum of trichlorobenzene or tetrachlorobenzene isomers; do not confuse with Annex III individual targets. |
| lk-2b816006-73e9-4802-992d-abeedc16bb2f | Text match | Annex IV art. 4/1: permitted rubric 60 pits I–II assessed as III; groundwater protection exception. |
| lk-ebb0ae00-a425-467a-a9f9-4d3ad9ebd343 | Text match | Annex IV art. 5: functional classification when earlier designations do not cover the land. |
| lk-ac621a39-b97f-40f8-aa69-8ca5ba109d29 | Text match | Annex IV art. 6: designated abstraction/protection zones assessed as I. |
| lk-4b41fe9f-3be7-4015-b504-0459a592ad75 | Text match | Annex IV art. 7 §1: actual agricultural use of III–V assessed as II; §2 residential and §3 recreational are distinct. |

Further gap candidates, not yet propositions: Annex III (4) PCB congener definition; Annex IV art. 7 §2 actual residential use. Check existing proposition inventory and assigned archived passages before drafting. Do not resolve the flattened comparison operator in Annex IV (4) or exponents from text-only extraction.

## Historical Annex I: construction relevance and exception findings

- Existing direct row rubric 1.2 / global row 3 / lk-41a60194-8155-41d2-a18a-cf3f41714895: historical VLAREM I p. 3 excludes temporary storage on construction sites. Category A for qualifying historical storage over 5,000 kg must not be assigned to such temporary site storage just from mass. Added a limitation pending registered evidence.
- Existing direct row rubric 2.1.1 / global row 9 / lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133: pp. 6–7 contain specific exclusions for inert C&D waste storage by construction/road contractors when used beneficially or as raw material in ordinary operations, and certain permitted sites where storage serves the permitted activity. Another rubric can apply. Added a limitation pending registered evidence.
- Rubric 2 general exceptions (pp. 5–6) cover specified production-site provisional storage/handling before collection for organized removal, subject to contrary provisions. Parent 2.1 (p. 6) excludes specified animal by-product waste operations routed to 2.2.4.
- Rubric 2.2.1 (p. 8): sorting as part of another classified waste operation is not separately classified under this rubric.
- Rubric 2.2.2 (pp. 8–9): definition distinguishes mechanical operations; certain collection-site pressing and on-site treatment of inert roadworks materials for genuine beneficial reuse on that same site are not treated as waste processing in this context. The latter requires the site/permit and substitution conditions. These are historical classification exceptions, not blanket current permit or waste-law exemptions.
- Article 21 also excludes qualifying temporary/mobile activities and other listed cases. Do not turn a historical category into a default contractor obligation.

## First 19 inherited rows: semantic hierarchy cross-check

These 19 rows from [the inventory](p1-017-vlarebo-annex-i-rows.md) were mapped to their parent descriptions and category, then compared with the historical PDF printed pp. 7–9. The source matches the category and thresholds below. All rows remain OPEN in the formal inventory because the historical source must be archived/linked and inherited exceptions fully evidenced. Thresholds refer to storage capacity, not daily throughput. For 2.2.1(c), the parent includes the enumerated nonhazardous material categories including C&D waste; 2.2.2(b) refers back to that parent. Hazardous waste 2.2.1(e) excludes the installations under (b). The two categories for asbestos are distinct despite equal letter/threshold.

| Global row | Rubric path | Scope / capacity | Category | Historical PDF page |
|---:|---|---|---|---:|
| 11 | 2.1.2(b) | Unprocessed waste storage/transshipment that may include bound asbestos; >1 t | A | 7 |
| 12 | 2.1.2(c) | Bound asbestos construction waste storage/transshipment; >1 t | A | 7 |
| 14 | 2.1.3(1) | Interim storage of excavated soil not meeting authorized use; ≤10,000 m³ | O | 7 |
| 15 | 2.1.3(2) | Same scope; >10,000 m³ | A | 7 |
| 18 | 2.2.1(a) | Storage and sorting of inert waste | A | 8 |
| 19 | 2.2.1(b) | Designated household waste collection operator/container park | A | 8 |
| 21 | 2.2.1(c)(1) | Enumerated nonhazardous waste; ≤100 t | A | 8 |
| 22 | 2.2.1(c)(2) | Same scope; >100 t | B | 8 |
| 24 | 2.2.1(d)(1) | Other nonhazardous waste; ≤100 t | A | 8 |
| 25 | 2.2.1(d)(2) | Same scope; >100 t | A | 8 |
| 27 | 2.2.1(e)(2) | Hazardous waste other than specified bound asbestos; >1 t | B | 8 |
| 28 | 2.2.1(e)(3) | Specified bound asbestos hazardous waste; >1 t | B | 8 |
| 31 | 2.2.2(a)(1) | Inert waste storage and mechanical treatment; ≤1,000 m³ | A | 9 |
| 32 | 2.2.2(a)(2) | Same scope; >1,000 m³ | A | 9 |
| 34 | 2.2.2(b)(1) | 2.2.1(c) nonhazardous waste storage and mechanical treatment; ≤100 t | A | 9 |
| 35 | 2.2.2(b)(2) | Same scope; >100 t | B | 9 |
| 37 | 2.2.2(c)(1) | Nonhazardous scrap storage and mechanical treatment; ≤10 t | O | 9 |
| 38 | 2.2.2(c)(2) | Same scope; >10 and ≤100 t | A | 9 |
| 39 | 2.2.2(c)(3) | Same scope; >100 t | B | 9 |

The 2.1.3 historical parent also covers limited associated mechanical activities such as sorting/sieving excavated soil. Do not infer the meaning of omitted non-risk rows from the Annex I subset. Category O denotes event-driven investigation under the applicable legislation, not periodic investigation. A and B normally add 20- and 10-year periodicities, respectively. Consider operation date, actor, investigation location and subsequent installations separately.

## Proposed acceptance gates

1. Register the historical VLAREM I source, validate exact archived evidence IDs for footnote (4), each inherited parent, exceptions and threshold.
2. Resolve or explicitly retain uncertainty on all 19 reviewed rows before converting them to propositions; then continue the remaining 453 unresolved rows.
3. Link the preceding archived footnotes for the three scoped normalization records; do not approve until evidence and substance/type conditions are complete.
4. Independently review all five amended records and preserve existing reviewer decisions elsewhere.
5. Run the legal factory checks against the synchronized branch. No rule activation.
