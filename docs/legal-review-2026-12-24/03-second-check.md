# Special workers and work abroad: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

AI reading, not legal advice. Branch `fix-b`, commit d46b3a3b. "Messages" means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`; other code is in `frontend/src/app/pages/`.

| Finding | Verdict | Reason (article read) | What was changed |
|---|---|---|---|
| F1 HIGH | CONFIRMED | PC 124 agreement 123029 (binding 10 April 2015), arts. 4 to 6 and 10 to 13; Act of 24 July 1987, arts. 31 §§ 3 and 4 and 32 § 4 | New text `planLending.sector`; a note, never a block, on a lending note longer than three months (`lending-rules.ts`, `plan-lending.ts`, specs). Whether the 24-hour notice is enough in construction: Flie says to ask the inspectorate. |
| F2 | CONFIRMED | Act of 5 December 1968, arts. 19 and 26; deposit notice of 202768 dated 16 November 2026 per `docs/texts-to-download.md` | `flexiJobs.sector`, `flexiJobs.source`, `bc89.md`. "In principle" and "ask your adviser" kept. |
| F3 | CONFIRMED | Agreement 103, art. 11 § 4: 30 June of the year before | `workerRequests.sizeHint`, ADR 0156 |
| F4 | CONFIRMED | Agreement 103, arts. 15, 16 and 20 | New text `workerRequests.know.share` |
| F5 | CONFIRMED | Agreement 125614, arts. 3 to 8 and 15 | Four reminders added on Agency invoices. The "not verified after 2015" line stays: I did not check the register myself. |
| F6 | CONFIRMED | Flemish decree of 19 July 1973, arts. 2, 4 § 1, 5 §§ 1 and 3 | New hint `crewMessages.dutch`. The decree says place of business (exploitatiezetel), not registered seat. |
| F7 | CONFIRMED | Code of well-being at work, arts. X.2-10, X.2-17 and X.2-18 | `ready.code.sheet-due` |
| F8 | CONFIRMED | Act of 7 October 2022, art. 6 | New text `ready.abroad.document` |
| F9 | CORRECTED | Directive 2014/67/EU, art. 9(1): states *may* ask this, so "most likely you must" says too much | New text `ready.abroad.host`: "may ask" |
| F10 | CONFIRMED | Agreement of 11 September 2014, arts. 4 and 6; agreement 181723, arts. 6 and 7 | `studentWork.*` texts; `student-rules.ts` compares the talk with the first day at work (art. 6), not with the first Saturday as proposed; spec |
| F11 | CONFIRMED | Act of 16 November 2015, arts. 24 and 25; Act of 28 June 2026, art. 9; agreement 202768, arts. 5 to 7 | `flexiJobs.know.record`, new `flexiJobs.know.sector` |
| F12 | CONFIRMED | Agreement 109, arts. 2, 5 and 7; Constitutional Court 116/2015 | The day always shows, also in the reminder; the page still asks for an adviser (`worker-request-rules.ts`, `people-reminder-lines.ts`, specs, ADR 0156, `bc91.md`) |
| F13 | CONFIRMED | Regulation 987/2009, art. 15(1), wording in force today ("indien mogelijk van tevoren"); the stricter wording in the 2026 consolidation applies only from 2 November 2028 | `ready.a1.request`: ask beforehand if possible, and check that the A1 covers this country. The check itself is unchanged: Flie does not record the country. |
| F14 | CORRECTED | Act of 7 October 2022, art. 23 (agency worker) holds; the count to the day is not settled by the text | New `workerRequests.know.agency`; the dismissal rule says not to wait for the last day. No date was moved. |

Open: the six questions in section 3 of the review stay open.
