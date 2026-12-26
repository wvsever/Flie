# Absence, leave and training: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Read on 24 December 2026 by an AI reviewer. This is not legal advice and approves nothing. Sources are named by their id in `legal-sources/`.
"CAO" means a collective agreement of PC 124. "ECA" is the Employment Contracts Act (`employment-contracts-act-1978`, text to June 2026).
Message lines are given for English; the Dutch and French lines are given where they differ in number. The messages I read say the same in the three languages, except where a finding says otherwise.

## 1. What was checked

| Ticket | Rules checked | Result |
|---|---|---|
| BC6 | Wage after a stop (decree of 16 Dec 1981), wage for "arrived, could not start", whole days only, catch-up rest first | OK |
| BC6 | Monthly RVA message: first day or next working day, fields, receipt number | OK |
| BC6 | 24-day threshold since 1 October | FAULT (02-F3) |
| BC42 | Full suspension: four working days' notice, RVA count and Monday-to-Friday count | OK, tested against the examples in leaflet E21 |
| BC42 | Partial work: seven calendar days' notice; 28 days, three months, four weeks, no maximum for light work | OK |
| BC42 | Full working week between periods, sanction (normal wage), art. 30quinquies on outsourcing | OK |
| BC42 | Which absences count as work in that week | NOT CHECKED against the code: Flie says it does not work this out |
| BC42 | Monthly message: first day, next working day, five working days before, exemption | OK, one omission (02-F13) |
| BC42 | Service-year steps 24, 36, 45, 60 | FAULT (02-F2, 02-F3) |
| BC6, BC42, BC55 | Dutch and French wording of the `economic.*`, `weather*` and `partTime.*` texts | NOT CHECKED, apart from the lines quoted below |
| BC50 | 94.81%, fewer than 20 workers, joining, 30 June, five working days, one month, two working days | OK |
| BC50 | First sick day without a certificate, twice a year since 1 January 2026 | FAULT (02-F4) |
| BC50 | Relapse and the eight-week rule since 1 January 2026 | Missing (02-F7) |
| BC53 | C4, certificate, Dimona, wages, four days in PC 124, individual account, 14/30/60-day public holidays | OK, small gaps (02-F14) |
| BC53 | Notice periods themselves | NOT CHECKED: Flie computes none on this page |
| BC55 | Seven working days, three by CAO, one-year and five-year keeping, control rules | OK, one omission (02-F15) |
| BC71 | 31 December, carry-over, half days, public holidays not counted (decree of 30 March 1967, arts. 64, 66, 68) | OK |
| BC71 | Number of holiday days earned | NOT CHECKED: Flie asks the office for the number |
| BC74 | Refund rates €25 and €10, four hours, year from 1 September, winter dates, plan first | OK |
| BC74 | Training days per worker | FAULT (02-F1) |
| BC74 | Evening rate, 140 hours, short trainings, other conditions | FAULT (02-F5, F6, F11, F12) |
| BC74 | Yearly plan by 31 March from 20 workers | UNSURE: the Act of 3 October 2022 is not saved; only CAO and FPS page read |
| BC74 | Agreement after 31 December 2026 | Settled as far as possible: no successor registered (section 3) |
| BC75 | Hours, night, Sunday, 12 hours' rest for minors | OK, gaps (02-F8, F9) |
| BC75 | Flemish mentor conditions | OK (`flemish-workplace-recognition-sheet-2025-01-03.pdf`) |
| BC75 | Wallonia and Brussels | Partly settled (02-F10) |
| Sick list | Dates to send, two times a year, legal ground, two years | UNSURE (02-F4, F7, F16; section 3) |

## 2. Findings

### 02-F1. MEDIUM. Training days: Flie says 5 days, PC 124 has 3 in 2026 and 3.5 in 2027
- Where: `frontend/src/app/i18n/messages.pages.en.ts:9648` (nl 9805, fr 9901).
- Flie says: "If your company has at least 20 workers, a full-time worker has a right to 5 days a year".
- The text: CAO of 26 June 2023, 181689/CO/124 (`pc124-cao-2023-06-26-training-employment`), art. 17 § 2: "van 1 januari 2026 tot 31 december 2026: 3 dagen per jaar, van 1 januari 2027 tot 31 december 2027: 3,5 dagen per jaar", then 4 (2028), 4.5 (2029), "vanaf 1 januari 2030: 5 dagen". It is binding (royal decree of 12 August 2024). Art. 82 § 2 makes this chapter open-ended, so it does not stop on 31 December 2026.
- Why it differs: the Act's 5 days may be reached by a sector growth path (the CAO cites arts. 50 and 53 § 2 of the Act). Flie shows the end point to manual workers' employers now.
- Correction: "In PC 124, from 20 workers, a full-time manual worker has 3 days in 2026 and 3.5 in 2027, rising to 5 in 2030. Less for part-time work or part of a year. Other staff: ask your payroll office."
- Confidence: high for the CAO. The Act itself was not read. This also answers the open BC74 question how PC 124 sets the days.

### 02-F2. MEDIUM. Economic days: "Within the 24 days" can be wrong from day 21
- Where: `frontend/src/app/pages/economic-unemployment-plan-rules.ts:46-50`; text `messages.pages.en.ts:7635` and `7644`.
- Flie says: "Within the 24 days (agreement 199120/CO/124)", after comparing planned Monday-to-Friday days directly with 24, 36, 45 and 60.
- The text: `pc124-supplementary-unemployment-cao-binding-2026-10-22`, art. 12 § 1 b): "meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek)". Art. 14 shows that days in a six-day scheme are converted to the "overeenstemmend aantal dagen" in a five-day scheme.
- Why it differs: 24 days in a six-day week are 20 days in a five-day week. With 21 to 24 planned days Flie says "within", while the employer may already be over. The surcharges of €15 and €30 a day also start earlier (about day 30 and day 37.5). The weather card does say "Flie does not convert" (`messages.pages.en.ts:6967`); this card does not.
- Second point, lower confidence: line 7635 says "Constructiv counts all employers". Art. 12 § 1 speaks of workers "die tijdelijk werkloos werden gesteld door die werkgever". That reads as one employer's own days.
- Correction: at least show the sentence of the weather card and drop "within" above 20 days. Better: compare days x 6/5. Remove "all employers" or mark it unsure.
- Confidence: high that the count is six-day; medium on the exact rounding, which the CAO does not give.

### 02-F3. MEDIUM. Above 24 days Constructiv can also reclaim part of the first 24
- Where: `messages.pages.en.ts:6959` (nl 7086, fr 7155) and `7645` (nl 7781, fr 7850).
- Flie says (weather): "Constructiv may reclaim from the employer the allowances it paid for bad-weather days above 24, up to day 60."
- The text: same CAO, art. 15 § 2 a): for holders of a valid card Constructiv reclaims "de wettelijke vergoedingen (als gedeelte van de vergoeding-bouw) : a) Voor de eerste 24 dagen tijdelijke werkloosheid ingevolge weerverlet wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen". Art. 15 § 3: for workers without that card, "voor alle dagen [...] ook al werd slechts één van de twee voormelde drempels overschreden".
- Why it differs: once the threshold is passed, the legal allowance (€2 a day, art. 14) for the first 24 days is due too. For workers without a card both kinds of days count, even if only one threshold is passed. The cost of day 25 is therefore higher than Flie suggests. Legal allowances for accepted frost periods are left out (art. 15 § 1).
- Correction: add "and also the €2 a day of the first 24 days; for a worker without a valid card, €2 for every such day". Cite arts. 12 and 15 on both cards.
- Confidence: high.

### 02-F4. MEDIUM. The "no certificate twice a year" rule lacks the exception for companies under 50 workers
- Where: `messages.pages.en.ts:8266` (nl 8407, fr 8486); `messages.pages.en.ts:9541-9543` (nl 9699, fr 9790); `frontend/src/app/pages/sick-pay-list-rules.ts:65`.
- Flie says: "Since 1 January 2026 a worker needs no certificate for the first day of an illness twice a calendar year (Act of 3 July 1978, art. 31)."
- The text: ECA art. 31 § 2/1: "De ondernemingen die minder dan 50 werknemers tewerkstellen op 1 januari van het kalenderjaar [...] kunnen afwijken [...] door middel van een collectieve arbeidsovereenkomst of het arbeidsreglement." Art. 31/2: a worker who falls ill during annual leave must "steeds" give a certificate.
- Why it differs: the page is meant for companies with fewer than 20 workers. They are exactly the ones that may ask for a certificate every time.
- Correction: add "Your work rules may ask for a certificate every time if you had fewer than 50 workers on 1 January. During annual leave a certificate is always needed."
- Confidence: high. The number two and the date 1 January 2026 are right.

### 02-F5. MEDIUM. Evening training: Flie shows no refund, the CAO gives €10 an hour up to 40 hours
- Where: `frontend/src/app/pages/training-rules.ts:47-53`.
- Flie says: "Evening courses and `other` have no such rate." No amount is shown for an evening course.
- The text: CAO 181689, art. 43 § 1: "Constructiv betaalt de werkgever een forfaitair bedrag van € 10,00 per effectief gevolgd opleidingsuur terug. Als de opleiding 's avonds wordt georganiseerd, is deze terugbetaling beperkt tot 40 uur per werknemer en per jaar."
- Why it differs: the article covers evening and Saturday training. The condition is that the worker is entitled to the premium of art. 62 § 1. Constructiv's site names an evening contribution but no amount.
- Correction: set the evening rate to €10, warn above 40 hours a year, and state the condition.
- Confidence: high for the CAO; medium for practice, because the site gives no amount.

### 02-F6. MEDIUM. The 140-hour warning adds up hours that have their own limits
- Where: `training-rules.ts:108-116`; text `messages.pages.en.ts:9633` (nl 9790, fr 9885).
- Flie says: "More than 140 hours between 1 September and 31 August", adding every kind except "other".
- The text: CAO 181689, art. 21 puts the "plafond van 140 uur per werknemer en per jaar" in the chapter on weekday training. Art. 41 § 3 gives winter training its own cap: "met een maximum van 160 uur per winterperiode". Evening has 40 hours (art. 43). Constructiv's site says Saturday hours are unlimited.
- Why it differs: a worker with a 150-hour winter training gets a false warning, and the real 160 and 40-hour limits are never checked.
- Correction: count 140 hours for weekday and in-company only; 160 for winter; 40 for evening; none for Saturday.
- Confidence: high on the articles; medium on Saturday, which rests on the site.

### 02-F7. MEDIUM. A relapse within eight weeks may give nothing to refund
- Where: the BC50 page and the sick list say nothing about it (`messages.pages.en.ts:8266`, `9520`: "An extension is a new line, with the first day of the new certificate.").
- The text: ECA art. 52 § 2: the wage "is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste acht weken" after the former illness, with exceptions (first period not used up, another illness proven by certificate). It was 14 days until 31 December 2025.
- Why it differs: Flie asks to send a certificate and later "waiting for the refund" as if guaranteed wage were always due. An employer used to 14 days can pay twice without need, or expect a refund that cannot come.
- Correction: one sentence on both pages: "If the worker falls ill again within eight weeks, no new guaranteed wage may be due. Ask your payroll office."
- Confidence: high on the rule. The CAO still counts from the first day "zoals vermeld op het medisch attest"; which first day an extension carries is not stated.

### 02-F8. MEDIUM. Minors: public holidays and the rest day beside Sunday are not checked or named
- Where: `frontend/src/app/pages/apprentice-rules.ts:130-147`; text `messages.pages.en.ts:9686-9687` (`apprentices.know.minor`).
- Flie says: "no work on Sunday [...] and one rest day besides Sunday". The plan notes cover Sunday, night, hours and rest only.
- The text: Labour Act (`labour-act-1971`), art. 32 § 1: "een bijkomende rustdag [...] onmiddellijk volgend op of voorafgaand aan de zondag. Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen" of arts. 12 and 26.
- Why it differs: a minor planned Monday to Saturday, with the next Monday also worked, or on a public holiday, gets no note. A user can think the plan is fine.
- Correction: add "Saturday or Monday" and "public holidays" to the text, and two plan notes.
- Confidence: high.

### 02-F9. LOW. The 40-hour week of an apprentice counts only site shifts
- Where: `apprentice-rules.ts:65, 141, 145`; text line 9701.
- Flie counts planned shifts only.
- The text: Flemish decree of 10 June 2016, art. 15 (extract published by the Flemish government, `assets.vlaanderen.be/.../Bepalingen_bij_de_Overeenkomst_van_Alternerende_Opleiding.pdf`): the time for the agreement "in haar totaliteit" may not exceed the maximum of the Labour Act, the CAO or the work rules. The sheet of 14 July 2026 says this includes lessons. The French-speaking vade-mecum has at most 38 hours on average, site and courses together.
- Correction: say on the page that school hours count too and that Flie does not add them.
- Confidence: high for Flanders; medium for Wallonia and Brussels (text of 2017).

### 02-F10. LOW. Wallonia and Brussels: the page can now say more
- Where: `messages.pages.en.ts:9692` (nl 9849, fr 9946): "The recognition rules of Wallonia and Brussels were not read. Ask IFAPME or efp."
- The text: vade-mecum annexed to the ministerial decree of 3 May 2017 (`gallilex.cfwb.be/.../45029_000.pdf`), theme sheet on approval. The company must practise the trade, be "répertoriée à la Banque Carrefour des Entreprises", be "en ordre au niveau des obligations sociales et fiscales", have had no "retrait ou refus d'agrément endéans l'année", and "désigner un tuteur". For risky and itinerant trades "la norme d'encadrement est limitée à 2 apprenants par tuteur". The contract is the same for Wallonia and French-speaking Brussels.
- Correction: add these conditions with the date 2017, and say that a Dutch-speaking apprenticeship in Brussels follows the Flemish rules. Keep "ask IFAPME or efp".
- Confidence: medium. The text is a 2018 print; later changes were not found. The three alternative conditions for the tutor stand on the contract form, which I did not read.

### 02-F11. LOW. "Under 4 hours, so there is no refund" is too absolute
- Where: `training-rules.ts:54, 105-107`; text `messages.pages.en.ts:9632` (nl 9789, fr 9884).
- The text: CAO 181689, art. 34 § 1: a training that cannot be given in one day has a minimum of 8 hours, and "De minimale duur van elk onderdeel van deze opleiding is 2 uur." Art. 28 sets two hours for digital training.
- Correction: "Under 4 hours: usually no refund. Digital and split short trainings have other minimums."
- Confidence: high.

### 02-F12. LOW. Refund conditions that Flie does not name
- Where: `trainings.source` and the remarks, `messages.pages.en.ts:9625-9633`.
- The texts: no debts to Constructiv (CAO 181689, art. 38 § 3), recognised centre (art. 40), and first asking the workers or their delegation about the plan (CAO 181722, arts. 4 to 7).
- Correction: one line "Constructiv also asks: no debts, a recognised centre, and the workers' view on the plan."
- Confidence: high. A last day to ask the refund is in neither CAO; Flie rightly says it was not found.

### 02-F13. LOW. Economic unemployment: law cited as leaflet, and two gaps
- Where: `messages.pages.en.ts:7516-7517`: "tell the works council or, without one, the union delegation the economic reasons (leaflet E21)".
- The text: this duty is law, ECA art. 51 § 2bis: "Dezelfde dag [...] moet de werkgever aan de ondernemingsraad of, bij ontstentenis [...] aan de vakbondsafvaardiging de economische redenen mededelen".
- Gap 1: the monthly message is not needed if that month's message was already made for that worker for bad weather or a technical fault (art. 51 § 3quater). BC6 names the mirror rule; I did not see it at 7547.
- Gap 2: the page does not list what the prior message to the RVA must hold (art. 51 § 1: reasons, names or department).
- Correction: cite art. 51 § 2bis and add one sentence for each gap.
- Confidence: high on the citation, medium on the gaps.

### 02-F14. LOW. Leaving: catch-up rest days belong on the C4
- Where: `messages.pages.en.ts:2702-2703` and `2720`. Flie lists catch-up rest not given, but does not link it to the C4.
- The text: CAO of 2 July 2026 on rest days (`pc124-cao-2026-07-02-rest-days`), art. 8, last paragraph: "Bij beëindiging van de arbeidsovereenkomst, moet de werkgever het aantal niet-toegekende inhaalrustdagen vermelden op het bewijs van volledige werkloosheid C4." It covers the rest days of arts. 3 and 6.
- Correction: "Catch-up rest for sector rest days not given yet must be stated on the C4."
- Confidence: high. `docs/belgian-construction/bc53.md` already says it; the page does not.

### 02-F15. LOW. Part-time schedules: the attendance system as an alternative is not named
- Where: the `partTime.*` texts, `messages.pages.en.ts:8405-8450`.
- The text: Programme Act of 22 December 1989 (`programme-act-1989-12-22`), arts. 157, 159 and 164 as amended: since 1 January 2024 an attendance system under art. 24 of the Programme Act of 26 December 2022 may replace the copy or the document of deviations.
- Correction: name the alternative without claiming that Flie is such a system.
- Confidence: medium.

### 02-F16. LOW. Sick list: undercount, and another name for the same office
- Where: `sick-pay-list-rules.ts:73` counts only lines of the kind "one-day". ECA art. 31 § 2/1 speaks of "de eerste dag van een arbeidsongeschiktheid". A longer illness whose certificate starts on day 2 also uses one of the two times.
- Wording: `messages.pages.nl.ts:9671` says "compensatiekas" and `messages.pages.fr.ts:9762` "caisse de compensation". The BC50 page (nl 8391, 8462) and the CAO say "patronale vereveningsdienst"; the CAO's French is "office patronal de compensation".
- Correction: say "Flie counts only the days recorded here as one day without a certificate", and use the CAO's name in both languages (also in `frontend/src/app/pages/privacy-papers-data.ts:609-612`).
- Confidence: medium for the count, high for the name.

### 02-F17. LOW. Documentation: agreement 199120 is now binding
- Where: `docs/adr/0091-weather-stops.md:63`: "No binding decree is in the saved copy."
- The text: `pc124-supplementary-unemployment-cao-binding-2026-10-22`: royal decree of 22 October 2026, Gazette of 12 November 2026.
- Correction: a dated note there and in the BC6 and BC42 pages where they cite the CAO.
- Confidence: high.

## 3. Known gaps and questions for a person

**PC 124 training agreement after 31 December 2026 (BC74).** The FPS register of 24 December 2026 (`fps-register-pc124-2026-12-24.json`) shows no successor to the refund chapters, extended to 31 December 2026 by 198497/CO/124. Flie's warning is right and must stay. The training days of art. 17 continue. Question for Constructiv: do the refunds go on from 1 January 2027, on what terms, and until when can 2026 trainings be claimed?

**Legal ground for the sick-pay list (ADR 0141).** A candidate exists. GDPR art. 9(2)(b) allows processing that is "noodzakelijk met het oog op de uitvoering van verplichtingen en de uitoefening van specifieke rechten [...] op het gebied van het arbeidsrecht en het socialezekerheids- en socialebeschermingsrecht", if allowed by law "of bij een collectieve overeenkomst" with suitable safeguards. The refund rests on a binding CAO (179607/CO/124). A lawyer must say whether that CAO gives enough safeguards.
- The Belgian Act of 30 July 2018 (`privacy-act-2018`), art. 9, adds duties for health data: name the categories of persons with access, keep that list for the authority, and bind them to confidentiality. ADR 0141 limits reading to administrators but does not cite this article. The company needs that list.

**Two years of keeping (ADR 0141, `backend/src/domain/company-choices.ts:607`).** I found no rule that sets two years for the employer. CAO 179607, art. 9 makes the compensation office, not the employer, responsible for keeping certificates, "volgens de termijn voorzien in artikel 21 van de wet van 7 januari 1958". I did not read that Act (see downloads). Two years stays a choice that a person must justify under GDPR art. 5(1)(e).

**Other questions**
1. Compensation office: does the refund for one-day absences still exist, and is it for two or three days a year? The CAO still says three, the Act two.
2. Constructiv: how are five-day weeks converted for the 24-day threshold, with what rounding, and are days with another employer counted?
3. Compensation office: which first day counts for the extension of a certificate?
4. NSSO: is Saturday a working day for the Dimona exit? The decree does not define it. Flie counts Monday to Friday and says so; after a Friday end, Saturday would be earlier.
5. IFAPME, efp: are the approval rules of 2017 still in force on 1 January 2027?

**Sites that refused automated reading:** Justel (CAPTCHA) and Wallex (connection refused). I stopped there.
