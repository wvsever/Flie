# P1-012 — targeted EPB stabilization, 2026-12-12

Follow-up to [claim #169](https://github.com/wvsever/Flie/issues/169), [merged PR #171](https://github.com/wvsever/Flie/pull/171) and [original batch report](p1-012-energy-batch.md). This is an author-side corrective research pass, not an independent Fable/Opus attestation or a factory review result.

## Evidence and method

- Read the current proposition JSONs and original archived Codex article-version HTML for articles 8.6.3, 8.1.1/2, 9.1.11, 9.1.12/3 and 9.1.13 using the committed passage locators. Archive: [flemish-energy-decree-2010.json](../../../legal-sources/flemish-energy-decree-2010.json); recorded archive SHA-256 64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a. The archived bytes and generated indexes were not changed.
- Compared selected provisions and adjacent context against the [official consolidated Energiebesluit](https://codex.vlaanderen.be/portals/codex/documenten/1019755.html), [VEKA renewable-energy requirements](https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/verplicht-aandeel-hernieuwbare-energie/hernieuwbare-energie-overzicht-van-de-eisen-huidig) and [VEKA feasibility-study scope](https://www.vlaanderen.be/epb-pedia/taken-en-verantwoordelijkheden/haalbaarheidsstudie/toepassingsgebied), accessed 2026-12-12. Guidance is contextual evidence, not substituted for the archived legal text in the JSON evidence arrays.
- New quotations were taken from the archived article HTML and associated with the existing version-bound passage, using its existing indexed version dates. Exact extraction and schema validation remain CI responsibilities; local Python context/validator commands were unavailable in this connector session. The current Codex and archive differ in article order/versions in places; no archive refresh or automatic applicability conclusion is made.

## Corrected existing propositions

| Proposition | Finding and correction |
| --- | --- |
| [lk-423535d3](../propositions/lk-423535d3-5efd-4618-af7b-01ccc3d4e5f6.json) | Art. 9.1.12/3 §1 originally captured only 2017/2018 amounts. Added archived evidence for the 2019, 2023 and 2025 cohorts, alternative heat routes, participation amounts, and the cumulative small-EPN exemption. Remaining: detailed art. 9.1.12/2 system conditions and Annex VI, including participation calculation. |
| [lk-b86ba39b](../propositions/lk-b86ba39b-ec76-47f1-a17f-483dc3d4e5f6.json) | Art. 9.1.11 §4 originally omitted the second trigger, combined consequence and upward rounding. Added all three. Art. 9.1.12/4 second paragraph refers to design supply temperature, not the separate installation-efficiency requirement. |
| [lk-33d7b91e](../propositions/lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b.json) | Art. 8.6.3: omitted discretionary ministerial derogations for prolonged illness or maternity rest. Added exact archived evidence and non-automatic nature. |
| [lk-04af815b](../propositions/lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6.json) | Art. 8.1.1/2: analogous missing derogation. Added exact archived evidence; separately flagged art. 8.1.1/3 five-year examination in current Codex effective 20 July 2026, not an archived annual-training claim. |
| [lk-a690eb3d](../propositions/lk-a690eb3d-f06d-43e8-841a-7b6c293ed1af.json) | Art. 9.1.13: retained exact statutory threshold and deadline. Added limitation identifying VEKA's heated/cooled scope and aggregation within one application; implementing ministerial decision of 11 January 2008 annex I must be checked before executable use. Exactly 1,000 m² remains outside the quoted special-study trigger; general-study wording at equality remains unresolved. |

All five touched JSON records migrated to schema 1.2.0; IDs and existing evidence are retained, review remains null. No formal independent review or second opinion is asserted.

## Additional triage (not completed reviews)

- Art. 9.1.12/3 §2 early public office/school trigger (lk-69297d33): present in archive and current Codex; distinguish historical trigger from later EPN cohorts.
- Art. 9.1.11 §3 (lk-bd72e6f4) and §3/1: distinct office and EPN exemptions, different scope and cross-reference; do not merge on matching 800 m³/40% alone. The EPN renewable-share exemption in art. 9.1.12/3 is also a distinct consequence.
- Art. 9.1.11 §6 (lk-f2b89e3c): extension-only calculation and major energy renovation exception are both in archive. Further cross-reference and operative-date checks pending.
- Art. 9.1.15 (lk-fd82c7a6): changed-component thermal requirement remains in the current text; other renovation requirements and heritage exceptions (9.1.23–24, current versions 20 July 2026) must be assessed before use.
- Art. 9.1.32 and 9.1.32/2 (lk-8c36bf70 and lk-306f98a9): delegated powers are not a complete document checklist or mandatory certification scheme; locate implementing instruments.
- Art. 7.2.19 (lk-58c5a28a): archived quoted subsidy ranking rule inspected; current call and programme scope not verified. No change.
- Art. 9.1.11 §2/1: archive includes function-specific tables and a weighted formula with original HTML table geometry. Exact table/annex extraction and cross-version validation still pending.

## Remaining scope

No new proposition created; original batch totals remain 90 propositions, 200 passages and 776 candidate signals. The 110 passages with no newly authored proposition in PR #171 are not automatically gaps; disposition and cross-batch semantic deduplication are outstanding. PR #175 (P1-014) reports no exact passage overlap but explicitly leaves semantic overlap unresolved. All ten packages remain partial. No generated index, executable rule, review status, or regulatory register changed. Independent reviewer should resolve open issues and confirm citations, applicability, and digest via factory process.
