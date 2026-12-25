# Subcontracting and chain liability: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

AI reading, not legal advice. Branch `fix-b`, commit f60ec021. "Messages" means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`; other code is in `frontend/src/app/pages/`.

| Finding | Verdict | Reason (article read) | What was changed |
|---|---|---|---|
| F1 | CONFIRMED | Act of 27 June 1969, art. 30bis § 4; Recovery Code, art. 55; royal decree no. 38, art. 15/1 § 6 | `withholdingProposal.refusal.advance`, code comment, spec, ADR 0073. Still no amount: that every advance is part of the price is not certain. |
| F2 | CONFIRMED | Wage Protection Act, arts. 35/6/2 to 35/6/4 | `wage-notices.ts`: a company hired directly gets its own rule, one in no recorded chain gets both; specs, ADR 0098 |
| F3 | CONFIRMED | Act of 30 April 1999, Flemish art. 12/4 § 1, second paragraph, 1° | Statement in three languages (`chain-request-text.ts`), `chain.statement.hint`, spec |
| F4 | CONFIRMED | Wage Protection Act, arts. 35/9 to 35/11 | New text `chainWages.illegal`, shown in every region; new federal inventory row. The letter is still offered for Flemish sites only. |
| F5 | CONFIRMED | Royal decree no. 38, art. 15/1; Wage Protection Act, arts. 35/4 and 35/6/4; Judicial Code, arts. 1452 and 1539 | Three inventory rows; version 16 (ADR 0072); two notes in `docs/regulations-details.md`, because the inventory takes its facts from that register |
| F6 | CONFIRMED | Act of 20 March 1991, arts. 3, 4 § 1 and 11 | `publicChain.class.below` and `publicChain.source` (conditions below the threshold, day of conclusion, partnerships). The calculation still uses today's recognitions. |
| F7 | CONFIRMED | Wage Protection Act, arts. 35/6/1, 5° and 35/6/3 § 2 | `chainWages.intro`: ask your adviser |
| F8 | CONFIRMED | Wage Protection Act, arts. 35/3 § 1 and 35/6 | New line `wageNotices.demand`. The advice to put up a copy in every case stays: it does no harm. |
| F9 | CORRECTED | The proposed 1 January 2025 never took effect: the Flemish decree of 20 December 2024, art. 1, moved it to 1 January 2026 | Both Flemish rows now start on 2026-01-01, with a note that the present list dates from 16 October 2026; ADR 0031 |
| F10 | CORRECTED | Judicial Code, arts. 1453 and 1543; Recovery Code, art. 21 § 5: art. 1543 also applies to tax seizures, unlike the review says; royal decree no. 38, art. 15/1 § 8 | `holds.doc.check`, `holds.law` |
| F11 | CONFIRMED | `docs/legal-sources.md` already said it | Done with F1 |

Open: the nine questions in section 3 of the review stay open.
