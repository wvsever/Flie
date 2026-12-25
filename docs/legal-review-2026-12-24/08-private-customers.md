# Private customers and guarantees: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Reviewer: AI specialist reading, not legal validation. The code and the screen texts were read, not only the pages.
Lines refer to `frontend/src/app/`. `msg.en` is `i18n/messages.pages.en.ts`; `msg.nl` and `msg.fr` are the same names in Dutch and French.

## 1. What was checked

| Ticket | Rules checked | Result |
|---|---|---|
| BC17 | Flemish categories and limits (Rd 4.5/3/2/2, Ug 1.0, U 2.0, lambda 0.065, cavity 50 mm), €1,000 minimum, rule change on 1 March 2026, invoice of at most two years | OK |
| BC17 | Last application day for heat pumps and heat-pump boilers | FAULT, 08-F1 |
| BC17 | Statements asked by the 2026 ministerial decree | FAULT, 08-F7 |
| BC17 | Brussels: 12 months after the final invoice, suspension note | OK for the 12 months; the suspension itself NOT CHECKED again |
| BC17 | Wallonia: "no text" message and the 31 December 2026 limit | FAULT, 08-F3 |
| BC17 | Not reached: German-speaking Community; amounts and income limits (Flie shows none); Brussels annex I codes one by one; whether the Flemish adaptation premium is still open | NOT CHECKED |
| BC18 | Customer access is an own design (ADR 0029) without a legal number. Only the ADR was skimmed, not the code. GDPR belongs to another reviewer | NOT CHECKED |
| BC19 | Visible or known defects at provisional acceptance fall outside the ten-year insurance (Act of 31 May 2017, art. 3, 5°) | OK |
| BC24 | Breyne: deposit 5%, art. 7 list, instalments not above work done, proof within 30 days, 5% security, two halves, 15 days, final acceptance after one year | OK |
| BC24 | Insurance Act of 2017, arts. 2, 5 and 12 | OK |
| BC24 | 14 days, weekend shift, 12 months without information, new building excluded | OK for contracts signed away from the premises; FAULT for distance contracts, 08-F4 |
| BC64 | Follow-up after the job, 1 to 11 years kept; no legal duty is claimed | OK |
| BC65 | Ten-year liability: old law, new law (arts. 7.4.56 and 7.4.57) for contracts from 1 September 2027 | OK |
| BC68 | Release of Breyne security: halves, 15 days, interest | OK; wording 08-F10 |
| BC68 | Retention limit in an "Act of 3 August 2024" | UNSURE, question 1 |
| BC76 | Consumer: renewal, end at any time with at most two months' notice, reminder from 1 May 2027 (art. VI.91) | OK |
| BC76 | Businesses and owners' associations (arts. VI.91/1 and VI.91/5) | FAULT, 08-F8 |
| BC79 | Written request, proportional amount, market value, refund within 14 days | OK |
| BC79 | Late withdrawal; early start without information; work before the request | FAULT, 08-F5 and 08-F6 |
| BC83 | Flanders: quotation of 6 or 12 months, invoices from the application | OK |
| BC83 | Wallonia SWCS: when work, payment and contract may start | FAULT, 08-F2 |
| BC83 | Other Walloon time limits | FAULT, 08-F9 |
| BC83 | Three-year retention | OK as an own choice; no legal period found, see below |
| BC86 | Notice, remedies, replacement, price reduction, termination (Civil Code arts. 1.5, 5.83, 5.85, 5.231 to 5.233, 5.239) | OK |
| BC93 | Private side: old art. 1794, new art. 7.4.32 from 1 September 2027, costs, work and lost profit | OK. The last part of `project-stop-rules.ts` was not opened |

**The three-year retention (BC83).** I searched the four SWCS and Walloon Housing Fund credit rules, the Renopack decree and the Flemish energy decree. None binds a contractor to a retention period.
The app does not present three years as law: `msg.en` says "Deleted after three whole calendar years without a change", and ADR 0148:37 says "The three years are a choice of the agent. No law read sets a period." The gap is settled on the texts read: it is a company choice under the GDPR storage-limitation principle, to be justified in the privacy records.

## 2. Findings

### 08-F1 HIGH: the heat-pump premium can close before the day Flie shows
- **Where:** `pages/premium-rules.ts:502-509`; text at `msg.en:7200`, `msg.nl:7329`, `msg.fr:7398`.
- **Flie says:** "The invoice may be at most two years old when the customer applies: until {date}." The date is the invoice date plus 24 months for every kind of work. The test at `premium-rules.spec.ts:69` expects 30 November 2028 for an invoice of November 2026.
- **The text says:** for heat pumps and heat-pump boilers the general table only covers "Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend" (`flemish-energy-decree-2010`, art. 6.4.1/1/1, first paragraph).
- **Who it binds:** the government's page says: "Bent u eigenaar-bewoner uit inkomenscategorie 1of 2, of bent u een investeerder in de woning? Dan kunt u de premie voor warmtepomp en warmtepompboiler aanvragen tot en met 31 december 2027. Voor de andere doelgroepen is er geen uiterste datum" (`mvp-guidance-heat-pump-boiler`, the same in `mvp-guidance-heat-pump`).
- **Why it differs:** an invoice dated from 1 January 2026 gets a day in 2028. An investor or an owner in category 1 or 2 who relies on it loses the premium. I tried to disprove this: other target groups have no end date, so the fault is limited to these groups. Flie does not ask the group.
- **Smallest correction:** when a line is `heat-pump` or `heat-pump-boiler` and the date falls after 31 December 2027, add: "For heat pumps, owner-occupiers in income category 1 or 2 and investors apply by 31 December 2027 at the latest." Do not ask the income.
- **Confidence:** high.

### 08-F2 HIGH: SWCS loans: Flie stops warning once the customer has applied, but the lender's limit is the signing of the loan
- **Where:** `pages/renovation-loan-rules.ts:94-104`; texts at `msg.en:10213` and `msg.en:10229` (`msg.nl:10383`, `msg.fr:10487`).
- **Flie says:** "At the application the work has not begun, nothing was paid to the contractor and no contract was made." Work planned or invoiced after the application gets no note for SWCS.
- **The regulation says:** the investments "n'ont pas encore été réalisés, même partiellement, et aucune somme n'a été versée à l'entrepreneur au titre de ces investissements ni aucun engagement contractuel quelconque n'a été pris" (`walloon-swcs-general-credit-rules-2026-10-08`, art. III-5, § 1, 5°; the same in Title IV). It does not contain the words "at the application".
- **The lender says:** "travaux ne peuvent pas débuter avant la signature du contrat de crédit. De même, aucun acompte ne peut être versé avant cette date. Le lancement ou le financement anticipé d'un poste de travaux peut avoir des conséquences sur l'éligibilité du projet" (`swcs-renovation-regime-news-2026-09-30`, not law).
- **Why it differs:** Flie added a moment the rule does not name. A contractor who takes a deposit or starts between the application and the loan's signature can cost the customer the loan, and Flie stays silent.
- **Attempt to disprove:** the regulation alone leaves the reference day open. The lender's own page closes it for work and deposits. For the signing of the works contract the day stays open.
- **Smallest correction:** for `swcs`, compare `invoiced` and `planned` with the loan's `signedOn`, and warn while it is empty. Replace "At the application" by "Until the loan is signed, the work does not begin and no deposit is paid. Ask SWCS when the works contract may be signed." Add the lender's page as source.
- **Confidence:** high on the lender's position, medium on the regulation alone.

### 08-F3 MEDIUM, urgent: Wallonia: outdated "no text" message, and the 31 December 2026 limit is not in the app
- **Where:** `pages/premium-rules.ts:567`; `msg.en:7179`, `msg.nl:7308`, `msg.fr:7377`; comment at `premium-rules.ts:9-10`.
- **Flie says:** "Not supported: Flie has no text of the Walloon rules that apply since 1 October 2026. Use the region's own forms."
- **The register says:** the texts are saved, and the new regime is a loan scheme, not premiums (`docs/legal-sources.md:121`).
- **The old premiums still run for some customers:** those who ordered before 14 February 2025. For works under arts. 7/1 to 7/5, "les investissements sont réalisés et facturés au plus tard pour le 31 décembre 2026", and the application is due "pour le 30 septembre 2027 au plus tard" (`walloon-premiums-amendment-decree-2026-09-24`, art. 1). Arts. 7/1 to 7/4 are heat pumps, biomass boilers, biomass stoves and solar water heaters (`walloon-premiums-government-decree-2022-05-12`).
- **Why it matters:** seven days are left to finish and invoice such work. The app user sees nothing about it. This is not HIGH because Flie says it does not support Wallonia.
- **Smallest correction:** replace the message by: "Since 1 October 2026 Wallonia gives loans, not premiums, for new files. Did the customer order before 14 February 2025? Then an old premium may still be possible: apply by 30 September 2027. Heat pumps, biomass heating and solar water heaters must be done and invoiced by 31 December 2026."
- **Confidence:** high.

### 08-F4 MEDIUM: a contract accepted by e-mail or online is treated as having no withdrawal right
- **Where:** `pages/contract-check-rules.ts:199-203` and `:416-417`; question at `msg.en:1136`, note at `msg.en:1234` (`msg.nl:1254`, `msg.fr:1271`).
- **Flie says:** after "no" to "Signed away from your premises": "Signed at your premises: the withdrawal right for contracts signed elsewhere does not come in."
- **The text says:** "beschikt de consument over een termijn van 14 dagen om de overeenkomst op afstand zonder opgave van redenen te herroepen" (`economic-law-code-2013`, art. VI.47, § 1). A distance contract is one made "zonder gelijktijdige fysieke aanwezigheid" with only means of distance communication, "in het kader van een georganiseerd systeem voor verkoop of dienstverlening op afstand" (art. I.8, 15°).
- **Why it differs:** there are three cases, and Flie knows two. A quotation accepted by e-mail is signed neither at the premises nor at the customer's home. No screen text mentions distance contracts. A firm could start at once and, after a withdrawal, receive nothing for the work.
- **Limit:** a single e-mail does not prove an "organised system". That is for an adviser.
- **Smallest correction:** add to the hint and to the "no" note: "Accepted by e-mail, telephone or online? Then the customer may also have 14 days (art. VI.47). Choose 'ask the adviser'."
- **Confidence:** high that the case is missing; medium on how often it applies.

### 08-F5 MEDIUM: after a late withdrawal the printed sheet still says to pay back
- **Where:** `pages/contract-check-rules.ts:249-263` (no test for a late day) and `pages/early-start.ts:36-38`; `msg.en:9979` against `msg.en:10006`.
- **Flie says:** the note says "Ask your adviser before you refuse or pay back", while the sheet on the same page prints "Pay back what the customer paid by {due}".
- **The text says:** the right exists for "een termijn van 14 dagen" (art. VI.67, § 1). It is also lost for "dienstenovereenkomsten na volledige uitvoering van de dienst", begun with prior express consent and with the customer's acknowledgement (art. VI.73, 1°).
- **Why it differs:** the two texts contradict each other, and the firm could repay money it does not owe. At 100% done with a recorded request, the sheet gives no hint of art. VI.73, 1° either.
- **Smallest correction:** when the withdrawal is late, or the work is 100% done, print "Ask your adviser first whether the customer can still withdraw" instead of the repayment line.
- **Confidence:** high.

### 08-F6 MEDIUM: "in order" for an early start while the information was not given
- **Where:** `pages/contract-check-rules.ts:460-466` (tone `ok`) and `pages/early-start-rules.ts:41-47`; `msg.en:9975`.
- **Flie says:** "The customer asked on {asked} to start before the period ends. Keep the signed page with the contract." The planning warning disappears on the request alone.
- **The text says:** under art. VI.71, § 4, 1°, the consumer bears no cost for the service when the firm did not give the information on the withdrawal right or on the cost, and also when the consumer did not ask for an early start. Flie's own code says this at `contract-check-rules.ts:255`.
- **Why it differs:** both conditions are needed to be paid. A separate note "No day is recorded for the withdrawal information" does appear on the quotation, but it does not mention pay, and the planning shows nothing.
- **Also:** the sheet compares the request only with the withdrawal day. Work done before the request is counted in the percentage.
- **Smallest correction:** keep the planning line while `withdrawalInfoOn` is empty; add to the note "Without the withdrawal information the customer pays nothing for this work". Add to the percentage hint: "Count only work done after the customer's request."
- **Confidence:** high on the first part, medium on the second.

### 08-F7 MEDIUM: two statements of the 2026 premium decree are not mentioned
- **Where:** `pages/premium-rules.ts:132-146` (asbestos) and `:483` (heat pump); `msg.en:7224`.
- **Flie says:** for heat pumps only "the rules also ask a statement that the heating runs at 55 °C at most". For asbestos it asks areas and the notice.
- **The text says:** the asbestos evidence includes "de kostprijs van de asbestverwijdering"; the heat-pump evidence includes "voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw" (`mvp-technical-ministerial-decree-2026`).
- **Why it matters:** the sheet looks complete while something is missing. The region's own heat-pump form (`mvp-contractor-certificate-heat-pump-residential`) does ask the second point, so the risk is a delay, not a lost premium.
- **Smallest correction:** ask the cost of the asbestos removal from March 2026; add the "only central heating" sentence for air-water pumps.
- **Confidence:** high.

### 08-F8 MEDIUM: "The rules on tacit renewal protect consumers" is incomplete
- **Where:** `msg.en:9089`, `msg.nl:9242`, `msg.fr:9328`; `pages/contract-rules.ts:66-67`.
- **Flie says:** "The rules on tacit renewal protect consumers." A business customer gets no advice.
- **The text says:** between businesses a clause is presumed unlawful, unless proven otherwise, when it serves "een overeenkomst van bepaalde duur stilzwijgend te verlengen of te vernieuwen, zonder opgave van een redelijke opzegtermijn" (`economic-law-code-2013`, art. VI.91/5, 2°).
- **Owners' associations:** the same title applies when more than 25% of the shares belong to lots that can have a professional use (art. VI.91/1, § 3). Flie leaves the association wholly open.
- **Smallest correction:** "The reminder rule protects consumers. Between businesses, a renewal clause without a reasonable notice period is presumed unlawful (art. VI.91/5, 2°)."
- **Confidence:** high.

### 08-F9 LOW: Walloon and Flemish loan limits that are not shown
- **Where:** `pages/renovation-loan-rules.ts:104-117`; `msg.en:10213-10218`.
- **SWCS documents:** they "datent de moins de six mois", and an updated version is due when they reach that age before the decision (`walloon-swcs-specific-credit-rules-2026-10-08`, art. III-7, § 1). Flie checks the age of a quotation only for Flanders.
- **Walloon Housing Fund:** the work must be done "endéans les deux années qui suivent la signature du contrat de crédit", with one possible extra year (`walloon-flw-specific-credit-rules-2026-10-08`, art. 3). Flie shows a last day only for SWCS.
- **Flanders:** the last drawdown is "zesendertig maanden na de ondertekening" (`flemish-energy-decree-2010`, art. 7.9.2/0/16).
- **Smallest correction:** show the two-year day for the Housing Fund too; name the other two in the rule texts.
- **Confidence:** high.

### 08-F10 LOW: Breyne security: who may use it, and through whom it is released
- **Where:** `msg.en:9030`, `msg.nl:9182`, `msg.fr:9268`; letter text at `msg.en:9068`.
- **Flie says:** "The Breyne rule is for a recognised contractor". Dutch and French say "erkende" and "agréé".
- **The text says:** the contractor who "voldoet aan de eisen van (de wet van 20 maart 1991)" (`breyne-act-1971`, art. 12). Meeting the requirements is enough. The contract check at `msg.en:1209` says it correctly.
- **Letter:** the release goes through the Deposit and Consignment Office (`breyne-royal-decree-1971`, art. 3). The letter only asks the customer to "release {amount}".
- **Smallest correction:** use the wording of `msg.en:1209`; ask the customer to give the release to the Deposit and Consignment Office.
- **Confidence:** high.

### 08-F11 LOW: urgent maintenance and extra goods
- **Where:** `msg.en:9958-9968`.
- **Flie says:** "Urgent repair the customer called you for"; "Other work ordered at the same visit keeps it."
- **The text says:** "dringende herstellingen of onderhoud", and goods other than the necessary spare parts also keep the right (`economic-law-code-2013`, art. VI.73, 8°).
- **Smallest correction:** "urgent repair or maintenance"; "Other work, and goods other than the parts needed, keep it."
- **Confidence:** high.

## 3. Questions for a lawyer or an authority

1. **"Act of 3 August 2024" and retention money.** It is not in the repository, and one web search did not find it. UNKNOWN whether such an act limits retention in private contracts. Flie states no such limit, so nothing built is wrong because of it. The coordinator should check where the date came from.
2. **Breyne guarantee after the Court of Justice.** A legal news site reports a judgment of 26 February 2026 (C-824/24): the heavier completion guarantee for non-recognised builders breaches the freedom to provide services, while the Belgian rule stays in the statute book. I did not read the judgment: EUR-Lex gave no text. Must a non-recognised contractor still give the full guarantee? This touches `msg.en:1209-1214`.
3. **SWCS:** may the customer sign the works contract after the application but before the loan, for example under the condition that the loan is granted?
4. **Quotation accepted by e-mail:** when does a small contractor have an "organised system" for distance contracts?
5. **Brussels:** are the RENOLUTION premiums still suspended on 1 January 2027? Only the administration can say.
6. **Early request:** does the amount due count from the request or from the first work? The code compares neither with the start of the work.
