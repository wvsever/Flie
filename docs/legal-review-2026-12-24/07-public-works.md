# Public works: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Read on 24 December 2026 at `/home/user/Flie`. An AI reading, not legal advice.
Texts read (Dutch, saved copies): `procurement-execution-rules-2013` (ERD, text to 16 September 2024), `public-procurement-act-2016` (PPA, to 16 February 2026), `public-procurement-award-royal-decree-2017-04-18` (AD, to 14 January 2026), `public-procurement-remedies-act-2013` (RA, to 20 January 2026), `regulation-1182-71-time-limits`, `late-payment-act-2002`, `e-invoicing-public-procurement-royal-decree-2022`, `contractor-recognition-act-1991` and its royal decree, `civil-code-1804-contracts-part`, `civil-code-book-7-2026` with its act, `civil-code-book-3-property-2020`, the Brussels, Walloon and Ghent road-works texts.
**Still current?** Justel answered my check today with a CAPTCHA page, so I stopped there. The repository records that Justel showed no newer ERD on 10 December 2026 (`docs/texts-to-download.md:326`). Changes after the saved copies are therefore not excluded.

Short paths: `pages/` = `frontend/src/app/pages/`, `nl.ts`/`fr.ts`/`en.ts` = `frontend/src/app/i18n/messages.pages.<language>.ts`.

## 1. Rules checked

| Ticket | Rule | Result |
|---|---|---|
| BC25 | Guarantee 5%, documents may set less (ERD 25 § 1); value without VAT (ERD 3) | OK |
| BC25 | No guarantee below an award of €50,000 (ERD 25 § 6); rounding up to €10 (§ 5) | OK |
| BC25 | Release by halves, or at once with one acceptance (ERD 93) | OK; the fifteen days are missing, F2 |
| BC25 | Day by which the contractor must post the guarantee (ERD 27, 29) | Missing, F3 |
| BC25 | Invoice within 5 days of the authority's request (ERD 95 § 2, 2°); late days suspend (§ 4) | OK |
| BC25 | Payment 30 days from receipt of claim and statement; 60 for health care (ERD 95 § 3) | OK; other agreed periods, F9 |
| BC25 | Interest and €40 without reminder (ERD 69 §§ 1, 2) | OK; not below €30,000, F1 |
| BC25 | Provisional acceptance record within 15 days (ERD 92 § 2); one-year default warranty; final record in the last 15 days (§ 3) | OK; the contractor's own notice is missing, F10 |
| BC25 | E-invoice above €3,000 from 1 March 2024 (PPA 14/1; decree of 2022, 1 and 2) | OK |
| BC25 | Calendar days and weekends | FAULT, F4 |
| BC43 | 30 days to report facts, with effect on time and cost (ERD 38/14, 38/15) | OK |
| BC43 | Figures: 90 days after notification of provisional acceptance, 90 days after the warranty, or before the term ends (ERD 38/16) | OK |
| BC43 | 48 hours for an oral order; three working days to refute (ERD 80 § 1) | OK; addressee, F11 |
| BC43 | What follows an order: new unit prices, effect on time and cost (ERD 80 § 3, 38/15) | Missing, F5 |
| BC43 | 15 days to answer a record of failure, from its sending; shorter in two cases (ERD 44 § 2) | OK |
| BC43 | 15 days for remarks on the diary (ERD 83 § 4) | OK |
| BC43 | Which decree applies to small contracts | FAULT, F1 |
| BC54 | Brussels art. 90; Wallonia art. 31, seven days; Civil Code 3.67 § 2 | OK |
| BC54 | Ghent art. 27 | FAULT, F12 |
| BC54 | ERD 79, neighbouring property | OK |
| BC54 | Notices and privacy note beyond the quoted articles | NOT CHECKED (privacy law) |
| BC58 | Errors at least 10 days before the last day (AD 81), only open and restricted procedures (title 2) | OK; the exception for a shortened period is not shown, harmless |
| BC58 | Price question: 12 days, longer if the letter says so; shorter in two cases (AD 36 § 2); €500,000 (§ 6) | OK |
| BC58 | Price binds 90 days (AD 58); pause during the standstill (RA 8 § 2) | OK |
| BC58 | €140,000 from 1 January 2026 (RA 29); 30 days to ask reasons from sending (RA 29/1); authority answers in 15 days; not below €30,000 (§ 7) | OK for 2026 and 2027 |
| BC58 | Suspension 15 days, 10 with art. 18 (RA 23 § 3), from the last sending with reasons | Days OK, standstill missing, F6 |
| BC58 | Weekend and holiday rule (PPA 167, RA 68, Reg. 1182/71 art. 3) | OK |
| BC58 | Recognition above €75,000 / €50,000 and the class for the bid | FAULT, F8 |
| BC58 | Annulment (60 days), damages (5 years) | Not built; the ADR says so |
| BC81 | When an advance is due, exclusions, two months, €30,000 (PPA 12/1, 92) | OK |
| BC81 | 20 / 10 / 5%, 15% without publication, €225,000, 12-month share, set-off at 30 and 60% with VAT (PPA 12/2 to 12/8) | OK, recalculated |
| BC81 | Size limits in the company choice (PPA 12/3, 163 § 3) | OK |
| BC81 | Written, dated request (ERD 67 § 2) | OK |
| BC81 | Contracts tendered before 2024 | UNSURE, see section 3 |
| BC93 | Old art. 1794, new art. 7.4.32, date of 1 September 2027 (act, arts. 49 and 50) | OK |
| BC93 | Public contracts left out | OK; F7 gives what the decree offers instead |
| BC65 | Public works dates; ten years | FAULT, F13 |
| BC68 | Public guarantee stays on the contract card | OK, but F2 |
| All | Dutch, French and English of the texts above | Same meaning in the lines I compared. French law texts were not read |

Also not checked: the special sectors and defence; the Late Payment Act beyond arts. 2 to 4 and 6; the content of ADR 0094's e-invoice file; recognition category lists; the Breyne parts of BC65 and BC68.

## 2. Findings

No HIGH finding. The closest is F6; it stays MEDIUM because the same card says "Call a lawyer now. The periods are short".

### 07-F1 MEDIUM: below an estimate of €30,000 the execution decree does not apply, yet Flie shows its periods
- Where: `nl.ts:2044`, `fr.ts:2065`, `en.ts:2005`: "The decree applies only partly to small contracts." `pages/public-contract-rules.ts` (`claimPeriods`, `acceptancePeriods`) and `pages/public-event-rules.ts` never look at `estimatedValueCents`.
- Text: ERD art. 5: "is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt" (since 30 June 2017). The former part-regime for smaller contracts is gone. The documents may make it apply (art. 6 § 5).
- Why it matters: at €25,000 Flie still says "interest and €40 are due (art. 69)", "after that the claim lapses", and lets the office rely on 48 hours to turn an oral order into a written one. None of that follows from the decree there. For payment the Late Payment Act, arts. 3, 4 § 2 and 6, is then the source (30 days from the invoice, €40).
- Smallest correction: when the estimate is known and below €30,000, show "The royal decree of 14 January 2013 does not apply by itself; only what your documents say" on the contract and event cards, and drop the art. 69 line. When the estimate is empty, say that this fact is missing. Replace "only partly to small contracts" in three languages.
- Confidence: high.

### 07-F2 MEDIUM: the authority must release the guarantee itself within fifteen days; Flie does not say so
- Where: `nl.ts:2102`, `fr.ts:2123`, `en.ts:2061` (`publicContract.dueFirst`): "Guarantee to be returned after the provisional acceptance: …". No day, no right after it.
- Text: ERD art. 33 (since 1 November 2023): released "zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend", and "binnen vijftien dagen na de voorlopige en/of definitieve oplevering"; after that the contractor has a right to interest (cash) or to the cost of keeping the guarantee (bank or insurer).
- Correction: add "The authority releases it by {acceptance + 15 days}, also without a request. After that it owes interest or the cost of the guarantee (art. 33)". Name art. 33 in the source line. For BC68 a late public release could be counted on the Overview too.
- Confidence: high for the text. For cash, the text treats the request for return as the claim for interest, so asking stays useful.

### 07-F3 MEDIUM: the day by which the guarantee must be posted is missing
- Where: `pages/project-public-contract.ts:287-310` shows the percentage and amount only.
- Text: ERD art. 27 § 1: "binnen dertig dagen volgend op de dag waarop de opdracht wordt gesloten, tenzij de opdrachtdocumenten in een langere termijn voorzien", paused during annual closing. Art. 29: after a default notice and a last fifteen days the authority can withhold the sum with a penalty "ten belope van twee procent van het oorspronkelijke opdrachtbedrag", or take measures up to ending the contract.
- Why: Flie presents itself as following the guarantee; this is the only guarantee date where the contractor itself can pay a penalty.
- Correction: one line "Post the guarantee within 30 days after the contract is concluded (art. 27), unless the documents give longer". A computed day needs the conclusion day, which `orderedOn` (day of tender or order) is not.
- Confidence: high.

### 07-F4 MEDIUM: a period ending on a weekend or holiday is shown as passed too early
- Where: `pages/public-contract-rules.ts:4-5` ("Whether a period that ends on a weekend or public holiday runs on is not known here"), `pages/public-event-rules.ts:4`, ADR 0097 ("The text read does not say so for these periods"), `nl.ts:2027` "Termijn voorbij".
- Text: ERD art. 4 defines its day periods "Overeenkomstig artikel 167 van de wet". PPA art. 167 counts by Regulation 1182/71, whose art. 3(4) says that a last day on a holiday, Sunday or Saturday "dan loopt deze termijn af bij het einde van het laatste uur van de daaropvolgende werkdag". Flie already uses this rule for tenders (`frontend/src/app/shared/last-day.ts`).
- Why: a 30-day report due on Saturday shows "period passed" on Monday, next to "after that the claim lapses", while the letter can still go. In the other direction a payment is called late up to several days early.
- Correction: keep the earlier day as the safe day to send, but use `lastDayAfter` to decide "passed", "sent late" and the authority's lateness (payment and acceptance record). The 48 hours and the backward fifteen days before the end of the warranty do not move (art. 3(4), exceptions). Correct the ADR and the three source lines.
- Confidence: medium to high. Art. 4 names art. 167 for the meaning of "days"; a lawyer should confirm that the weekend rule comes with it, so the wording "check" can stay for contractor deadlines.

### 07-F5 MEDIUM: after an order to change the work, the thirty days for new unit prices are missing
- Where: `pages/public-event-rules.ts` (`oral-order` gives only the 48 hours; `figuresBy` returns null for it) and `nl.ts:2017-2022`.
- Text: ERD art. 80 § 3: a party that wants new unit prices must say so by registered or equivalent sending "binnen een termijn van dertig dagen vanaf de datum waarop de wijzigingsbevelen geldig werden gegeven" (cases in § 2: more than three times the quantity, supplements above 10% of the contract with a minimum of €2,000, or more than a fifth taken away). Art. 38/15, third paragraph: for written orders, including those of art. 80 § 1, the contractor informs the authority as soon as it knows the effect on time and cost.
- Why: a user who records the oral order and sends the confirmation sees nothing further to do.
- Correction: for an oral order add two sentences: "Want other unit prices (art. 80, § 2)? Say so within 30 days of the order, by {day}" and "Report the effect on time and cost as soon as you know it (art. 38/15)".
- Confidence: high for the text.

### 07-F6 MEDIUM: "Ask a court to suspend by …" is shown without saying that the contract may already be signed
- Where: `pages/tender-rules.ts` (`suspensionDate`), `nl.ts:1593`, `fr.ts:1610`, `en.ts:1567`: "Ask a court to suspend the decision by {date}", for every procedure and value.
- Text: RA art. 30 § 1: the standstill of art. 11 binds only works that must be published in Belgium and whose approved offer is above half the European amount, unless the authority applies it by choice. Half of €5,404,000 (AD art. 11, from 1 January 2026) is €2,702,000. RA art. 30 § 2, for contracts below the European amount: "Zodra de opdracht of de concessie is gesloten, kan deze niet meer geschorst … worden".
- Why: for most contracts of a small contractor the authority can sign the day after the decision. Someone who uses the fifteen days in full can find that suspension is no longer possible. The general advice to call a lawyer softens this but does not give the reason.
- Correction: under this date add "Unless a waiting period applies, the authority may sign at once, and then suspension is no longer possible (art. 30). Do not wait for this day". Where the award is at most half the European amount, say it without "unless", save that the authority can choose a waiting period.
- Confidence: high.

### 07-F7 LOW: less work by order gives a flat 10%, and Flie does not mention it
- Where: BC93, `nl.ts:10334`, `en.ts:10166`: "Flie prepares no sheet for a public contract: other rules apply there."
- Text: ERD art. 80 § 5: when changes ordered by the authority lower the contract sum, the contractor has a right to "een forfaitaire vergoeding van tien percent van deze vermindering", on a claim or written request. Art. 38/12 gives compensation for a suspension longer than one twentieth of the term and at least 10 working or 15 calendar days, in the contract's own unit, with further conditions.
- Correction: add to the public message "If the authority takes work away or stops it for a time, see arts. 38/12 and 80, § 5, of the royal decree of 14 January 2013". A full stop of the contract by the authority: see question 2.
- Confidence: high for the text; whether to add it is a product choice.

### 07-F8 LOW: the recognition class follows the bid, not the estimate
- Where: `pages/tender.ts:291` (`classFor(estimate)`), `nl.ts:1623`: "An estimate of this size needs class {class}".
- Text: royal decree of 26 September 1991, art. 3 § 4: the class "welke overeenstemt met het goed te keuren bedrag van de inschrijving". The estimate only decides whether a recognition is needed at all (Act of 20 March 1991, art. 3). The recognition must exist when the contract is concluded, not only on the last day to submit.
- Why: a bid of €340,000 on an estimate of €320,000 needs class 3; Flie says class 2.
- Correction: use the quotation's own total without VAT for the class, or say "the amount of your bid decides the class".
- Confidence: high.

### 07-F9 LOW: 60 days is offered only for health care
- Where: `nl.ts:2131`; `backend/src/domain/public-contracts.ts` accepts 30 or 60 only.
- Text: ERD art. 9 § 2 lets the documents set a longer period, at most sixty days, when expressly stated and justified. § 3/1 lets a recognised care authority use up to 30 days of checking plus 60 of payment.
- Correction: label 60 as "60 days, for health care or when the documents set it with reasons", and mention the 30 + 60 case as "not followed by Flie".
- Confidence: high.

### 07-F10 LOW: the contractor's own request for acceptance is not mentioned
- Where: `publicContract.provisionalBy` and the field "Works completed, or request for acceptance received".
- Text: ERD art. 92 § 2: when the work is finished before or after the set day, the contractor tells the leading official by registered or equivalent sending and asks for the provisional acceptance; the fifteen days then run from receipt. After a refused final acceptance it must also send a notice (§ 3).
- Why: typing the completion day starts Flie's clock although no legal period runs without the request.
- Correction: add to the field hint "Finished earlier or later than planned? Ask for acceptance by registered post; the period runs from its receipt".
- Confidence: high.

### 07-F11 LOW: the confirmation of an oral order goes to the leading official
- Where: `pages/public-event-letter.ts` (only "Aan: {authority}").
- Text: ERD art. 80 § 1: notice "aan de leidend ambtenaar", by registered or equivalent sending. The screen line "Confirm the order in writing" does not name the form; the hint and the letter do.
- Correction: for this kind print "For the attention of the leading official: [to complete]", and add "by registered post or equivalent" to the screen line.
- Confidence: high.

### 07-F12 LOW: Ghent: the exception for category 3 is missing, and inviting the city is optional
- Where: `nl.ts:1698`, `fr.ts:1718`, `en.ts:1670`: "Invite the city at least one week ahead. Without a record accepted by all, the place is presumed to have been in good condition".
- Text: `ghent-infrastructure-works-regulation-2021`, art. 27: the utility "kan de Stad Gent uitnodigen"; the week applies if it does. "Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de werfzone in dezelfde staat verkeert als het omliggende domein."
- Correction: "If you invite the city, do so at least one week ahead"; add "for works of category 3: in the same condition as its surroundings".
- Confidence: high.

### 07-F13 MEDIUM: for public works the ten years run from the provisional acceptance
- Where: `pages/project-acceptance.ts:337-350` uses the public contract's days in `liability()` (`pages/acceptance-rules.ts:67`). Text shown: `nl.ts:9029` "The old Civil Code does not say from which acceptance: ask your adviser"; for contracts from 1 September 2027 (`nl.ts:9031`) it counts only from the final acceptance.
- Text: ERD art. 84 § 2: "Vanaf de voorlopige oplevering … is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270".
- Why: on a public contract the answer that Flie calls unknown is in the decree; under the new law Flie shows a later start, about a year, without naming the conflict.
- Correction: when the page has a public contract, show the period from the provisional acceptance with "royal decree of 14 January 2013, art. 84, § 2". For contracts from 1 September 2027 add that the decree and Book 7 (art. 7.4.57, from "aanvaarding") differ and an adviser must say which counts. The documents can depart from art. 84 with reasons (ERD art. 9 § 4).
- Confidence: high for old contracts, open for new ones (question 1).

## 3. Questions for a lawyer or authority

1. For public works concluded from 1 September 2027: do the ten years run from the provisional acceptance (ERD art. 84 § 2, which still names old arts. 1792 and 2270) or from the final one (Civil Code arts. 7.4.56 and 7.4.57)?
2. Can a public authority end a works contract at will under old art. 1794 or new art. 7.4.32, and is the lost profit then due in full? I found no article in the execution decree that says it.
3. Does the weekend rule of Regulation 1182/71 apply to forfeiture periods under the execution decree (arts. 38/14 to 38/16, 44, 83) through its art. 4, or only to periods of the Act?
4. Transitional rules I could not read, so UNKNOWN: to which running contracts the payment rules of 1 January 2025 (royal decree of 12 August 2024), the guarantee rules of 1 November 2023 (royal decree of 4 September 2023), the advance duty of 1 January 2024 (Act of 22 December 2023, Gazette 8 January 2024) and the €140,000 of 1 January 2026 (royal decree of 12 January 2026) apply. The consolidated texts give only the day of entry into force. The acts as published would settle it. I could not establish their exact Gazette addresses, so they are named here and not in the download list, except the parliamentary text of the Act.
5. Advance: the taxes in the reference value when the authority accounts for the VAT, and whether linked companies count for the size. The Act does not say.
6. The payment period for an advance. I found none either.
