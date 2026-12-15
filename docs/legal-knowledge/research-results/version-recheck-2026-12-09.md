# Re-check of propositions on ended or ending versions — 2026-12-09

On 9 December 2026, `legal-review.py check` flagged 9 propositions whose quoted text version had ended (3) or would end within 60 days (6) ([ADR 0056](../../adr/0056-version-dates-of-quoted-legal-text.md)). This report compares each one with the version that replaces it. The successor versions were already in the archive, under the Codex future versions (`ToekomstigeArtikelVersies`) of the same saved files. The index now reads that list ([ADR 0056 amendment](../../adr/0056-version-dates-of-quoted-legal-text.md#amendment-future-codex-versions--9-december-2026)).

All propositions are PROPOSED with `review: null`. They are unreviewed research, not legal advice and not executable rules. No new source was downloaded: the comparison uses the archived files `flemish-vlarebo-2007` and `flemish-energy-decree-2010` with their existing hashes. The Codex metadata does not name the amending acts, and they were not checked.

Validation: `python3 scripts/legal-review.py check --today 2026-12-09` exits 0 with 4,657 propositions, all PROPOSED. Every new quote was checked as an exact substring of the new passage before writing, and `fill` derived the version dates.

## Results

| Old proposition | Old version (status) | New version | Successor | What changed |
|---|---|---|---|---|
| [lk-c00bdeb2](../propositions/lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae.json) VLAREBO art. 62, periodic exploratory soil investigation | 1310286, ended 2026-12-05 | 1553778, from 2026-12-06 | [lk-7f3e39cc](../propositions/lk-7f3e39cc-e918-4491-a7e2-f38299378b16.json) | Operators marked A, A* or B* are now found in column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 on environmental policy (DABM), instead of the VLAREBO column of VLAREM I annex 1. The schedule is unchanged: first investigation, then every twenty years. |
| [lk-f5dd9441](../propositions/lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c.json) VLAREBO art. 135, remediation organisation subsidy programme | 1520655, ended 2026-12-05 | 1553779, from 2026-12-06 | [lk-bf1690e5](../propositions/lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b.json) | The programme proposal (at least every five years) and the annual subsidy application go digitally to the minister. Previously they went by registered letter against receipt to the Flemish Government, for the attention of the minister. The start-subsidy paragraph is unchanged. |
| [lk-4879bc58](../propositions/lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c.json) VLAREBO art. 140, subsidy payment timing | 1106197, ended 2026-12-05 | 1553781, from 2026-12-06 | [lk-ed9ceb21](../propositions/lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64.json) | The rule is unchanged: payment by 31 December of the subsidy year. Two paragraphs are added: the Flemish Government may defer payment until 31 December of the year in which the organisation shows its cumulated reserves are below the maximum set under art. 137, third paragraph, with proof from the art. 129, 6° documents or equivalent documents attested by a company auditor. |
| [lk-8dd7889d](../propositions/lk-8dd7889d-af6a-4fb1-a544-18723cc51335.json) Energiebesluit art. 6.4.1/6 § 3, ten-year repeat restriction | 1527401, ends 2026-12-31 | 1545978, from 2027-01-01 | [lk-bff6e9cc](../propositions/lk-bff6e9cc-5066-4ff8-b42b-7573220947cd.json) | Wording unchanged. |
| [lk-9f291f8a](../propositions/lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684.json) same § 3, five-year repeat restriction | 1527401, ends 2026-12-31 | 1545978, from 2027-01-01 | [lk-8048817a](../propositions/lk-8048817a-c9b4-48ef-9994-c50111bec685.json) | Wording unchanged. |
| [lk-886f278a](../propositions/lk-886f278a-b436-49d1-9fff-245841989d20.json) same § 6, housing company exclusion | 1527401, ends 2026-12-31 | 1545978, from 2027-01-01 | [lk-d33d491d](../propositions/lk-d33d491d-5d84-4b7d-b8f6-a04470e36413.json) | Wording unchanged. |
| [lk-2d4d15d5](../propositions/lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1.json) same § 7, invoice reuse restriction | 1527401, ends 2026-12-31 | 1545978, from 2027-01-01 | [lk-ffd6353d](../propositions/lk-ffd6353d-e799-4525-a826-e03746455450.json) | Wording unchanged. |
| [lk-b1db21a5](../propositions/lk-b1db21a5-1ca3-4300-a568-eb03c0f8be64.json) same § 5, 24-month invoice lookback | 1527401, ends 2026-12-31 | 1545978, from 2027-01-01 | [lk-c3ff1747](../propositions/lk-c3ff1747-3904-4137-9f02-09acd500b88f.json) | Wording unchanged. |
| [lk-c9514efe](../propositions/lk-c9514efe-219f-4eb4-8e4a-cd52f5c43a3d.json) same § 5, application after the final invoice | 1527401, ends 2026-12-31 | 1545978, from 2027-01-01 | [lk-51506d46](../propositions/lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e.json) | The rule now covers the premiums of arts. 6.4.1/1 to 6.4.1/5/1. It no longer covers art. 6.4.1/5/2, § 1. From the same date, art. 17 of the amending decree of 29 May 2026 repeals art. 6.4.1/5/2, §§ 1, 2 and 4; art. 66 keeps the old wording for applications made before 1 January 2027. § 3 (removing an asbestos roof together with new solar panels) remains. |

Each old proposition keeps its text and gains a limitation naming its successor. The old ones will keep warning as `ENDED` (and the Energiebesluit ones from 1 January 2027): they are history and point to their successors. The six Energiebesluit successors report `NOT_YET_IN_FORCE` until 1 January 2027.

## Findings for Flie

- **Soil investigations:** whether a depot is a category A risk installation now follows the DABM classification list. A per-site soil record entered by the administrator should cite that list, not VLAREM I.
- **Energy premiums from 2027:** the non-residential lighting premium (art. 6.4.1/5/2, § 1) no longer appears from 1 January 2027. The asbestos-roof-with-solar-panels premium (§ 3) remains. The other application rules are unchanged: the final invoice comes first, invoices must be at most 24 months old, and the repeat restrictions are five or ten years. Any advice Flie gives on premiums for a customer's invoice should take its rules from the version in force on the application date.

## Amending acts read

The amending acts were archived later on 9 December 2026 and the successor propositions now quote them.

- **Energiebesluit, art. 6.4.1/6:** Flemish government decree of 29 May 2026 on various energy and climate provisions (Belgian Official Gazette 10 July 2026, numac 2026005059).
  - Art. 17 repeals art. 6.4.1/5/2, §§ 1, 2 and 4, and amends §§ 5 and 6. The earlier reading said only §§ 1 and 2; § 4 is repealed too.
  - Art. 18 replaces "6.4.1/5/2, § 1," with "6.4.1/5/1," in art. 6.4.1/6, § 5 (evidence in [lk-51506d46](../propositions/lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e.json)).
  - Art. 66 is a transitional rule: arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 keep applying to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027. The six successors carry this as an exception; the six old propositions note it as a limitation, because they stay relevant for those applications.
  - Art. 69 brings arts. 17, 18 and 26 into force on 1 January 2027; the six successors quote it as their timing.
- **VLAREBO, arts. 62, 135 and 140:** Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Belgian Official Gazette 26 November 2026, numac 2026008436).
  - Art. 22 changes art. 62 to refer to column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995. Art. 23 makes the submission under art. 135 digital. Art. 25 adds the second and third paragraphs of art. 140. Art. 24 repeals art. 137, fourth paragraph (no proposition).
  - The decree has no separate commencement for these articles, so the general rule applies: a Flemish government decree enters into force on the tenth day after its publication (special act of 8 August 1980 on institutional reform, art. 84, archived as `special-act-institutional-reform-1980-08-08`). Publication on 26 November 2026 gives 6 December 2026, which matches Codex. The Fable review of 10 December 2026 added this as a quoted timing claim to the three successors.

## Open points

- Column 7 or column 8: since 3 November 2026 the classification list has no column 8 (decree of 1 October 2026 on industrial emissions, arts. 40 and 41), yet VLAREBO arts. 21, 61 and 62 still refer to column 8, including the version of art. 62 from 6 December 2026. Both readings are in [lk-7f3e39cc](../propositions/lk-7f3e39cc-e918-4491-a7e2-f38299378b16.json) and in [the amending-acts report](p1-081-085-amending-acts.md). No Flie behaviour depends on the column yet, so this is documentation only.

- Other future versions now indexed, such as art. 6.4.1/5/2 § 3 and art. 7.9.1 from 2027 and VLAREBO arts. 137, 155, 157/1, 157/2, 211 and 212 from 6 December 2026, have no propositions yet.
