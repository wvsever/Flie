# Private customers and guarantees: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

AI reading, not legal advice. Branch `fix-e`, commit 8d1aea44. "Messages" means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`; other code is in `frontend/src/app/pages/`. "Not run" at the end lists what was not tested.

| Finding | Verdict | Reason (article read) | What was changed |
|---|---|---|---|
| F1 HIGH | CONFIRMED | Flemish Energy Decision of 19 November 2010, art. 6.4.1/1/1 (amounts up to and including 31 December 2027); who qualifies from the region's own page, which is guidance | New note `pump-apply-by` (`premium-rules.ts`, spec): shown only when 24 months after the invoice falls after 31 December 2027 |
| F2 HIGH | CONFIRMED | Loan regulation, arts. III-5 and IV-5 name no day; the lender's page of 30 September 2026 (guidance) names the signing of the loan for starting work and paying deposits | New note `before-signature`, rule text, ADR 0148, `bc83.md`. When the works contract itself may be signed is left as "ask SWCS". |
| F3 | CONFIRMED, made precise | Walloon decree of 24 September 2026, art. 1 (scheme without audit: listed works done and invoiced by 31 December 2026) and art. 2 (audit scheme: no such date); application by 30 September 2027 | Outdated "no text" message and its source replaced |
| F4 | CONFIRMED | Code of economic law, arts. I.8, 15° and VI.47 | Hint and note now say to ask the adviser |
| F5 | CORRECTED | Art. VI.69 § 2: a withdrawal sent in time is in time, even if it arrives later. Art. VI.73, 1° only after a prior request and acknowledgement. | Doubt text on the sheet and note `withdrawn-done`, instead of simply calling it late |
| F6 | CONFIRMED (first part), CORRECTED (second) | Art. VI.71 § 4, 1°. The law does not settle whether work before the request counts. | "In order" no longer shows when the information was not given; second part says "ask your adviser". ADR 0145, `bc79.md` |
| F7 | CONFIRMED | Ministerial decree of 25 February 2026, art. 2, 1° i) 7) and 7° c) 4) | Information notes `pump-only-heating` and `asbestos-cost`; no new field |
| F8 | CONFIRMED | Arts. VI.90/1, VI.91/1 § 3 and VI.91/5, 2° | `contracts.kindHint` |
| F9 LOW | CONFIRMED | SWCS art. III-7, Housing Fund art. 3, Flemish art. 7.9.2/0/16 | Limits added to the loan rule texts |
| F10 LOW | CONFIRMED | Breyne Act, art. 12; royal decree of 21 October 1971, art. 3 | `held.ruleHint`, `held.doc.breyne` |
| F11 LOW | CONFIRMED | Art. VI.73, 8° | Urgent-repair texts |

Open: when the SWCS customer may sign the works contract; the Breyne full guarantee after CJEU C-824/24 (judgment not read); when acceptance by e-mail is an organised distance system; whether work before the early request counts; the RENOLUTION suspension on 1 January 2027. The "Act of 3 August 2024" was not found, and the Flemish decree of 12 December 2025 was not read. The plan line on early starts covers only contracts of the last 21 days.

Not run: the browser test `tests/e2e/delivery-and-loans.spec.ts`, whose quoted text was updated.
