# Pay and working time: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Commit `ac00b247` on `fix-a`. AI reading, no legal approval. Every row changed the texts in `messages.pages.{nl,fr,en}.ts` unless it says otherwise.

| Finding | Verdict | Reason and article read | Changed |
| --- | --- | --- | --- |
| F1 HIGH | CONFIRMED | Royal decree 18 May 2022 art. 5, as replaced 19 Dec 2025; CAO 196413 art. 3, binding by royal decree 5 March 2026 | All 2026 days with their own sources: `replacement-days.ts`, `calendar.ts`, `agreement-sources-data.ts`, ADR 0033, bc12 |
| F2 HIGH | CONFIRMED | CAO 200903 arts. 3–5: 28–31 Dec 2027 for all; two days by regime (A 30–31 March, B 4–5 May), per establishment | Office picks A or B; same files |
| F3 HIGH | CONFIRMED | CAO 123570 arts. 7 and 8; the 2019, 2020 and 2022 changes do not touch them | Hints for categories II-A and III |
| F4 MEDIUM | CONFIRMED | Royal decree 213 arts. 3, 4; CAO 172954 arts. 3, 4; CAO 200903 arts. 7, 8 | Warning on calendar and plan (`plan.ts`); the catch-up ledger is not extended and the text says so |
| F5 MEDIUM | CONFIRMED | Annex IIIter V/3; Income Tax Code art. 275/5 § 5 | `team-work.ts` CSV columns and texts |
| F6 MEDIUM | CONFIRMED | CAO 123026 art. 5 (quarterly adaptation) | Text: amounts are for Oct–Dec 2026 |
| F7 MEDIUM | CORRECTED | CAO 123570 art. 14; the second rule applies only to a crew with different skills | New text on crew-leader pay |
| F8 LOW | CONFIRMED | The document itself says 198496/CO/124 | Texts, backend comment, ADR 0077; migration 0127 left, migrations are not edited |
| F9 LOW | CONFIRMED | The decree of 10 April 2015 is saved | Note corrected |
| F10 LOW | CONFIRMED | Labour Act art. 16; Holidays Act art. 11 | Three texts |
| F11 LOW | CONFIRMED | Royal decrees of 22 Oct 2026, Gazette 12 Nov 2026 | bc30, bc12 |
| F12 LOW | CORRECTED | CAO 199088 arts. 10, 20: the limit applies only if the replaced benefit is kept in full, and also at first introduction | Text |
| F13 LOW | CONFIRMED | Income Tax Code art. 275/5 § 5 | Text: €17.64 is for 2026 only |
| F14 LOW | CONFIRMED | Act 5 Dec 1968 arts. 19, 26; notice of 1 April 2026; register of 24 Dec 2026 shows no decree for 198496 | Text and ADR 0077 |
