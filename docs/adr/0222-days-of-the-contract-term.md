# ADR 0222 — Days of the contract term used

Status: accepted by the agent on 30 December 2026, for [BC97](../belgian-construction/bc97.md). Built locally with synthetic data; nothing is deployed. Migration 0325.

## Context

A public contract gives a number of working or calendar days. Somebody counted them by hand, and the request for more time was lost when it came after the end (royal decree of 14 January 2013, arts. 38/16, 46, 50, 76 and 86).

## Decision

- **The office types what the documents say:** the length and kind of days, the day of the start letter, the start day (day 1), whether Saturdays are worked, whether the term was an award criterion, extra days the authority agreed to, and the day of the last payment.
- **The browser counts.** In working days, Sundays, public holidays, Saturdays not worked, the company's calendar days off and accepted bad-weather days do not count. A day off for one site or region only is not counted as a day off.
- **Bad weather** comes from the stops recorded on site ([BC6](../belgian-construction/bc6.md)). A stop of four hours or more is proposed; the office ticks a day once the authority has accepted it. The page also shows the end if the proposed days are accepted.
- **The fine is an estimate** by the formula of art. 86, with its 5% cap and the €75 below which none is charged. The decree does not say whether the days of delay are working or calendar days, so both amounts stand there. When the term was an award criterion, the documents set the fine and Flie gives no amount.
- **Below an estimate of €30,000,** or when it is not known, the page says that the rules apply only if the documents say so.
- **One record per contract** (`public_terms`), with the accepted days and the stops as lists inside it. It goes with its contract and holds no personal data; the audit names no day.

## Alternatives considered

- **Moving the end for a stop by itself.** Rejected: the authority has to agree to more time, so the page says that a stop is not added.
- **A table per accepted day.** Rejected: the days are read and saved together, and nothing looks for one of them.

## Consequences

Not built: parts of a contract with their own term (the Overview, the weekly e-mail and private contracts: amendments below). Planned hours include breaks, so a stop near four hours needs a look. Only the sector's holidays and rest days belong in the company calendar for this count; the page says so. The holiday period in a calendar term of up to eighty days is named, not counted. Saturdays count all or none, the earlier end. Flie uses the project's one value as the original contract amount. The legal texts were read in the saved sources; a second AI review the same day corrected it. No lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-dcfb3cd4-6f93-431d-9ffe-c23b1a4bd2a3](../evidence/ev-dcfb3cd4-6f93-431d-9ffe-c23b1a4bd2a3.md).

## Amendment: the end of the term on the Overview (30 December 2026)

Status: accepted by the agent on 30 December 2026, within [BC97](../belgian-construction/bc97.md). No migration and no personal data.

- **What.** Administrators see on the Overview which running terms end within 30 days, and which ended while no completion is noted. A request for more time is lost once the term is over, and nobody opened the page to see the day. The 30 days are the agent's choice.
- **The browser counts,** with the rules of the contract's own page. `GET /public-terms` gives the terms and the company's days off, without an amount, a payment or the authority.
- **The day is the earliest:** recorded bad weather the authority has not accepted does not move it. The page itself shows both days.
- **A line goes** when the office notes the completion or the provisional acceptance, or archives the project.
- **Not in the weekly e-mail.** The server would need its own copy of the count, with holidays, days off and accepted days; a second copy can drift from the page.

Evidence: [EV-ec64acc2-bc1a-4202-95da-26861a0913ed](../evidence/ev-ec64acc2-bc1a-4202-95da-26861a0913ed.md#ev-ec64acc2-bc1a-4202-95da-26861a0913ed).

## Amendment: the end of the term in the weekly e-mail (31 December 2026)

Status: accepted by the agent on 31 December 2026, within [BC97](../belgian-construction/bc97.md). No migration and no personal data.

- **This replaces "Not in the weekly e-mail" above.** The office does not open the Overview every day, and a request for more time is lost once the term is over.
- **The server has its own copy of the count** in `public-term-dates.ts`, only as far as needed to know whether the term ends within 30 days. The fear was that a copy drifts from the page: `public-term-dates.test.ts` compares both over many terms, so a rule changed on one side only fails there.
- **The e-mail gives a number,** never a project or a day. As on the Overview, recorded bad weather the authority has not accepted does not move the day.

Evidence: [EV-3974effe-8681-449e-8db3-bd669701e102](../evidence/ev-3974effe-8681-449e-8db3-bd669701e102.md).

## Amendment: the term of a private contract (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md). Migration 0362. No personal data.

- **What.** A contract with a private customer often gives a number of working days too, and the office counts them by hand just the same. **Days of the contract term**, a link with each active project on Sites, takes the length, the start day, the extra days and the day the works were completed, and shows the day of the term, its end and the delay so far.
- **The same count, without the decree.** The browser uses the rules of the public page for the days. It gives no fine, no last day to ask for more time and no letter: only the contract decides those, and the page says so first.
- **Bad weather** works as above: the office ticks what the customer accepted. Flie suggests stops of four hours or more, because that is the measure it has; the page says that the contract can differ. In a term of calendar days the office adds such days as extra days.
- **A table of its own** (`project_terms`). `public_terms` belongs to a public works contract and goes with it. A project marked as public later keeps its private term, which can then only be removed; its page points to the public one.
- **The Overview and the weekly e-mail** count these terms as well. A line goes once the day of completion is filled in, or the project is archived.

Not built: parts with their own term. What a delay costs under the contract followed in the last amendment below. No legal text was read for this: nothing here states a rule of law.

Evidence: [EV-2664db64-cbf3-4616-9b08-0ea8038c6161](../evidence/ev-2664db64-cbf3-4616-9b08-0ea8038c6161.md).

## Amendment: the letter about bad weather to a private customer (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md). Migration 0363, for the e-mail.

- **What.** A bad-weather day only helps once the customer agreed, and the office had to write for it. The page of a private term now has a letter. While recorded days are open it asks to accept them and names both ends of the term; once none is open it confirms the accepted days and the end.
- **To print, or to e-mail** under the rules of [ADR 0190](0190-letters-by-email.md). Sending ticks no day: the office does that once the customer agreed.
- **No rule of law in it.** The letter names the days, never a number of hours or an article. The page tells the office to check the contract, for example how soon such a day must be reported.

Not built: a letter in another language than the screen's. The letter for extra time for another reason followed in the last amendment below.

Evidence: [EV-1e6ac550-78e4-47a3-9bf7-febccc65cddc](../evidence/ev-1e6ac550-78e4-47a3-9bf7-febccc65cddc.md).

## Amendment: the private term on the page of a site (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md). No migration and no personal data.

- **What.** The supervisors of a site, and administrators, see on its page where a private contract's term stands, when it ends and the days of delay, as they already do for public works.
- **Days only.** The site's existing read of its contract gives the term, the recorded weather and the days off, never the version or an amount. Typing the term, ticking days and the letter stay with the office. Workers see nothing of it.

Evidence: [EV-de867a93-224c-4a19-92dd-055cc122c030](../evidence/ev-de867a93-224c-4a19-92dd-055cc122c030.md).

## Amendment: a letter that asks for extra days for another reason (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md). No migration.

- **What.** Extra work or a late choice also costs time, and the page only had a letter about the weather. The office types the reason and the number of days; the letter names both ends of the term, in the kind of days of the contract.
- **Nothing typed is stored on the term,** and the term does not change. The office adds the days to those the customer agreed to, once the customer did. A letter that goes out by e-mail is kept as any other ([ADR 0190](0190-letters-by-email.md)), under the same kind as the letter about the weather.
- **No rule of law in it.** The page says that the contract decides when and how soon more time may be asked. It proposes no reason and asks for no money.
- **One letter open at a time:** both write about the same contract and use the same list of letters sent.

Not built here: approved extra work as the reason, and a list of the requests and their answers. Both followed in the amendments below.

Evidence: [EV-be180753-4f36-4d1f-b498-a2ab083c680a](../evidence/ev-be180753-4f36-4d1f-b498-a2ab083c680a.md).

## Amendment: approved extra work as the reason for extra days (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md) and [BC10](../belgian-construction/bc10.md). No migration.

- **What.** The letter that asks for extra days lists the extra work of the project that the customer approved ([ADR 0163](0163-extra-work-approved-by-the-customer.md)), up to the twenty newest. One press puts a sentence with its title and the day of approval under what the office typed; the office can still change it.
- **The newest accepted version counts.** An extra whose newest accepted version has no approval is not listed.
- **No number of days is proposed.** The approval says nothing about time, so the office types it. No price is shown, and the page of a site never gets this list.
- **It did not say whether days were asked before** for an extra; the last amendment below adds that.

Evidence: [EV-737b66a4-cb37-4169-bb4d-8619608f3dee](../evidence/ev-737b66a4-cb37-4169-bb4d-8619608f3dee.md).

## Amendment: the extra days asked for, and the answers (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md). Migration 0365.

- **What.** The office asked for extra days and then had to remember what it asked and whether the customer answered. The page of a private term now lists the requests: the day, the number of days, the reason, and the answer with its day. Zero days means refused; those without an answer stand first.
- **Taken over from the letter.** One press fills the form with what the letter asks. Nothing is stored until the office saves it, because Flie does not know whether the letter was sent.
- **The term does not follow the list.** The office fills in the agreed days itself, as before. When the list holds more agreed days than the term counts, the page says so. Fewer is no fault: days can have been agreed before the list existed.
- **Administrators only,** as one of the office's plain registers ([ADR 0137](0137-office-registers.md)). The form asks for no names, so nothing is encrypted; the audit names the project, never the reason. A request goes with its project.

Such a list for public works, and a link to the extra work it is about, followed in the amendments below.

Evidence: [EV-e4306164-b747-4826-9e68-6cc460bb8806](../evidence/ev-e4306164-b747-4826-9e68-6cc460bb8806.md).

## Amendment: a request without an answer for two weeks (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md). No migration.

- **What.** The Overview names a project whose customer was asked for extra days 14 days ago or more without an answer noted, and the weekly office e-mail counts them ([ADR 0137](0137-office-registers.md)). The line goes once the office notes the answer or removes the request.
- **Fourteen days are an office rhythm,** not a period from the contract or the law. Saying nothing is never read as agreeing or refusing.
- **Only where the list can be opened:** an active project with a private term, or a public one since the last amendment below. It stays after the works are completed, because the answer still decides how late they were.

Evidence: [EV-0cd83ce1-cddc-4629-a604-fdfe8f414adc](../evidence/ev-0cd83ce1-cddc-4629-a604-fdfe8f414adc.md).

## Amendment: what a delay costs under a private contract (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md). Migration 0366.

- **What.** The office can fill in the amount per day of delay from its contract, whether that counts working or calendar days, and the maximum when there is one. Once the term has passed, the page multiplies and says when the maximum is reached.
- **Only what the contract says.** Flie proposes no amount, percentage or maximum, and states no rule of law: no legal text was read for this. The page says that the contract decides, for example whether the customer must give notice first.
- **An estimate, not a debt.** The total is worked out in the browser and not stored, and it goes on no invoice, letter or cost list.
- **Administrators only.** The page of a site still shows days, never an amount.

Evidence: [EV-c4867a16-b6be-45f1-8c8d-0a7ceb103792](../evidence/ev-c4867a16-b6be-45f1-8c8d-0a7ceb103792.md).

## Amendment: the same list for public works (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md). No migration.

- **What.** The page of a public contract's term has the list of extra days asked for and the answers too, once a term is recorded, with the same table, rules and rights. It speaks of the authority instead of the customer.
- **A list, not a request.** It replaces no letter to the authority, and the page says so. The last day to ask for more time stays where it was, with the count. No legal text was read again for this.
- **The term does not follow the list.** The office fills in the days the authority agreed to, as before; the page says when the list holds more.
- **The reminder after two weeks** and the count in the weekly e-mail hold these as well, and the link opens the page with the list. Two weeks stay an office rhythm, not a period from the decree.
- **A project marked as public later** keeps its earlier requests, and its public page shows them.

Not built: taking a request over from a letter on this page, because that letter names no number of days.

Evidence: [EV-a50136ff-c6a0-4f6a-ad94-23709de1c532](../evidence/ev-a50136ff-c6a0-4f6a-ad94-23709de1c532.md).

## Amendment: which extra work a request is about (1 January 2027)

Status: accepted by the agent on 1 January 2027, within [BC97](../belgian-construction/bc97.md) and [BC10](../belgian-construction/bc10.md). Migration 0367.

- **What.** A request in the list can name the approved extra work it is about. The letter for extra days then shows under each extra which days were asked for it before, so the office does not ask twice or forget one.
- **Taken over from the letter.** When the reason holds the sentence of exactly one extra, noting the request fills that extra in. With two, the office chooses, because a request names one at most.
- **It warns of nothing and blocks nothing.** Asking again for the same extra can be right.
- **Private contracts only.** The page of a public contract offers no extras; a link made before a project was marked as public stays.
- **The server checks that the quotation exists,** not that it is an extra of the same project: only administrators write here, and a page shows a title only for its own project's extras.

Evidence: [EV-026c06ea-d305-4184-a6b3-d519a008bcd1](../evidence/ev-026c06ea-d305-4184-a6b3-d519a008bcd1.md).
