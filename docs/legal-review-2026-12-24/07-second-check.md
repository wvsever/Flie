# Public works: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

AI reading, not legal advice. Branch `fix-d`, commit 0b390ee3. "Messages" means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`; other code is in `frontend/src/app/pages/`. ERD is the royal decree of 14 January 2013 (execution rules).

| Finding | Verdict | Reason (article read) | What was changed |
|---|---|---|---|
| F1 | CONFIRMED | ERD arts. 5 and 6 § 5; Act of 2 August 2002, arts. 3, 4 § 2 and 6 | `decreeApplies` in `public-contract-rules.ts`: below €30,000 the page says the decree applies only if the documents say so and leaves its periods out; the events page warns. ADR 0082, 0097. The supervisor's site card does not receive the estimate and is unchanged. |
| F2 | CONFIRMED | ERD art. 33 | `releaseBy`: fifteen days after each acceptance, also without a request; spec |
| F3 | CONFIRMED | ERD arts. 27 and 29 | A line on the thirty days to post the guarantee. No day is worked out: Flie does not record when the contract was concluded. |
| F4 | CONFIRMED | ERD art. 4; Act of 17 June 2016, art. 167; Regulation 1182/71, art. 3(4) | The authority's last day moves to the next working day. The contractor still sees the earlier, safe day, but it counts as late only after the moved one. Specs, ADR 0082, 0097 |
| F5 | CONFIRMED | ERD arts. 80 §§ 2 and 3, 38/15 | Lines after an oral order: thirty days for new prices, duty to report time and cost |
| F6 | CONFIRMED | Act of 17 June 2013, arts. 11, 12, 23 and 30; award decree art. 11 (€5,404,000, half €2,702,000) | `tender.source.suspension` warns that the contract may be signed earlier, after which a court can no longer suspend it; ADR 0126 |
| F7 LOW | CONFIRMED | ERD arts. 80 § 5 and 38/12 | Message at the project stop |
| F8 LOW | CORRECTED | Royal decree of 26 September 1991, art. 3 § 4; Act of 20 March 1991, art. 3. The bid decides, but the card has no bid total | Wording only: the class for a bid as high as the estimate; ADR 0126 |
| F9 LOW | CONFIRMED | ERD art. 9 §§ 2 and 3/1 | Label of the 60-day choice, line on the care term |
| F10 LOW | CONFIRMED | ERD art. 92 § 2 | Line: ask for the acceptance yourself |
| F11 LOW | CONFIRMED | ERD art. 80 § 1 | `public-event-letter.ts`: the oral-order letter is for the leading official |
| F12 LOW | CONFIRMED | Ghent regulation, art. 27 | Messages: category 3 exception, inviting the city is optional |
| F13 | CORRECTED | ERD arts. 84 § 2 and 9 § 4: the provisional acceptance starts the ten years. For contracts from 1 September 2027 the relation to Book 7 was not settled by the texts read | `acceptance-rules.ts`: public works count from the provisional acceptance; from 1 September 2027 both readings are shown and the choice is left to an adviser. ADR 0129 |

Open for a lawyer: does the weekend rule also hold for periods that end a right; the ten years for public works from 1 September 2027; transitional rules of the ERD amendments. Open for the owner: the day of contract conclusion, the 30 + 60 day care term and the estimate on the site card need new fields.
