# Special workers and work abroad: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Review of 24 December 2026 of BC14, BC15, BC20, BC26, BC28, BC44, BC89, BC90 and BC91. This is an AI reading, not legal advice. No repository file was changed. Message lines are in `frontend/src/app/i18n/messages.pages.{nl,en,fr}.ts`, given as nl / en / fr.

Counts: 14 findings: 1 HIGH, 9 MEDIUM, 4 LOW. The LOW findings group several small points.

## 1. Rules checked

| Ticket | Rule | Result | Note |
|---|---|---|---|
| BC14 | Invoice evidence kept for 7 years | OK | VAT Code art. 60 § 3: "zeven jaar", from 1 January following. |
| BC14 | Accounting and income tax retention | NOT CHECKED | I saw only the quotes in the ADR. |
| BC15 | No agency work in place of workers on temporary unemployment | OK | Act of 24 July 1987 art. 1 § 2; agreement 125614 art. 12. |
| BC15 | Other reminders shown (arts. 10, 11, 13 of the agreement; art. 19 of the Act; 16-hour safety pass) | OK | Same in three languages. |
| BC15 | When a PC 124 company may use agency work, with what consent | FAULT | 03-F5. |
| BC15 | Agreement still in force | OK | The FOD WASO register file of 24 December 2026 lists 125614 with no end date and no later agency agreement. |
| BC20 | Language an employer must use towards workers | FAULT | 03-F6 (Flanders). Brussels, Wallonia and the German-speaking area: NOT CHECKED. |
| BC26 | Art. 32 of the 1987 Act: permission, 24-hour notice, writing | OK | What is said is right, but it is incomplete. |
| BC26 | Sector conditions for lending workers in PC 124 | FAULT | 03-F1. |
| BC26 | "Two crews, one site" note, art. 31 § 1 | OK | Works council duty is right too. |
| BC28 | 24-month limit and replacement of a posted worker | OK | Regulation 883/2004 art. 12, version of 1 November 2026. |
| BC28 | Change of Regulation (EU) 2026/2359 from 2 November 2028 | OK | Construction is outside the new 3-day exemption. |
| BC28 | Limosa kept apart from the A1 | OK | |
| BC28 | When an A1 clears the question | UNSURE | 03-F13. |
| BC28 | Belgian document before work abroad of more than four weeks | FAULT | 03-F8. |
| BC28 | Notification duty in the host country, in general | FAULT | 03-F9. |
| BC28 | Notification rules per country (NL, FR, DE, LU and others) | NOT CHECKED | Flie builds none and no national text is saved. |
| BC44 | Welcome, experienced worker, written record | OK | Code arts. I.2-11 and I.2-15. |
| BC44 | Workstation sheet due only where health surveillance applies | OK | Art. X.2-3 § 2. |
| BC44 | What happens without the sheet | FAULT | 03-F7. |
| BC44 | 30 and 31 day periods | OK | Flie's own choice, and declared as such. |
| BC89 | Sector agreement 1 July 2026 to 30 June 2027; pensioners with basic safety training | OK | Agreement 202768/CO/124. |
| BC89 | Framework agreement before the first work | OK | Act of 16 November 2015 art. 6. |
| BC89 | Whom the sector agreement binds | FAULT | 03-F2. |
| BC89 | Time recording and the presumption of full-time work | OK, incomplete | 03-F11. |
| BC89 | No decree excludes PC 124 | OK | Decrees of 30 August and 29 November 2026 do not name PC 124, also not from 1 January 2027. |
| BC89 | 150 % wage cap | NOT CHECKED | Flie declares it unknown. |
| BC90 | Written contract at the latest when work starts | OK | Employment Contracts Act art. 123. |
| BC90 | 650 hours a year | OK | Royal decree of 28 November 1969 art. 17bis. |
| BC90 | Dimona hours per quarter; keeping documents 5 years | OK | |
| BC90 | Saturday work: letter, risk talk, week-of-and-after rule | OK, incomplete | 03-F10. |
| BC90 | "Only construction students" | OK | Dropped from 1 July 2023 by agreement 181723; Flie rightly does not ask it. |
| BC90 | Forbidden tasks for young workers | NOT CHECKED | Not built, and declared. |
| BC91 | Predictable work: 1 month, or 2 months under 20 workers | OK | Act of 7 October 2022. |
| BC91 | Time credit: end of the next month, up to 10 workers | OK | Agreement 103 art. 11 § 4; 103ter and 103/4 to 103/7 do not change it. |
| BC91 | Which day the headcount is taken | FAULT | 03-F3. |
| BC91 | Time credit in a larger company | FAULT | 03-F4. |
| BC91 | Dismissal reasons, two months from the third working day | FAULT | 03-F12: the day is hidden. |
| BC91 | Sector time-credit agreement of 5 February 2026 | OK | Ends 31 December 2026, as Flie says. |

## 2. Findings

### 03-F1 HIGH. BC26: the lending hint leaves out the binding sector conditions
- Where: `planLending.hint` 4922 / 4839 / 4966, `planLending.noteHint` 4957 / 4871 / 5001; `backend/src/domain/lending-notes.ts` accepts any length.
- Flie says: "Lending your own workers to another company needs prior permission … or, in two narrow cases, a notice by the user company at least 24 hours before, and a writing signed before the lending starts (Act of 24 July 1987, art. 32)."
- The text: PC 124 agreement of 12 June 2014 (123029/CO/124, source `pc124-staffing-cao-2014-06-12-binding-2015-04-10`, unlimited duration):
  - art. 4: "kan enkel gebeuren tussen ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en die niet het voorwerp uitmaken van een inhoudingplicht";
  - art. 5: only "bij een tijdelijk toename van werk of voor een technische bijstand";
  - art. 6: "beperkt tot een periode van drie maanden";
  - art. 8: not on days when work is not allowed;
  - arts. 10 to 12: request through the local employers' organisation, on the annexed model, signed also by the worker and the user's union delegation;
  - art. 13: "kan ten vroegste ingaan na de vereiste toestemming van de Inspectie van Sociale Wetten".
- Why they differ: a user who follows the hint can lend for six months, to a company of another committee, or on a 24-hour notice alone. The hint also omits the sanction of art. 31 §§ 3 and 4 of the Act (a permanent contract with the user, joint liability) and equal pay (art. 32 § 4).
- Attempt to disprove: the app and ADR 0047 mention none of this. `docs/legal-analysis-2026-12-24.md:62` knows the agreement only as an idea to build. The hint's caveat ("not been checked by a specialist") does not tell the user that conditions are missing.
- Correction: add the sector conditions to the hint, and a non-blocking note when a lending note is longer than three months.
- Confidence: high that the conditions are missing; medium on whether art. 13 rules out the 24-hour cases (question 1).

### 03-F2 MEDIUM. BC89: the flexi-job sector agreement already binds more companies than Flie suggests
- Where: `flexiJobs.sector` 9971 / 9813 / 10069; `docs/belgian-construction/bc89.md` (Unknown).
- Flie says: "Flie found no decree that makes it binding on every company."
- The text: Act of 5 December 1968 (`collective-agreements-act-1968`), art. 19 (members of signing organisations are bound from entry into force) and art. 26 (other employers of the committee are bound for the individual clauses 15 days after the Gazette notice, unless a written individual contract deviates). The FOD WASO register shows the notice for 202768 on 16 November 2026, so about 1 December 2026.
- Why they differ: the sentence is true, but reads as if a company without a decree is free. Flie explains this rule correctly for another agreement at nl:2502.
- Correction: add "It already binds members of the signing organisations, and since about 1 December 2026 in principle the other PC 124 employers, unless a written individual contract deviates."
- Confidence: high for members; medium for others (question 2).

### 03-F3 MEDIUM. BC91: the headcount for time credit is the one of 30 June of the year before
- Where: `workerRequests.size` 10042 / 9882 / 10140 and its hint.
- Flie asks: "How many workers does your company have?"
- The text: agreement 103 art. 11 § 4 (`nar-cao-103-time-credit-coordinated`): "wanneer deze ten hoogste 10 werknemers tewerkstelt op 30 juni van het jaar voorafgaand aan" the year of the written notice.
- Why they differ: a company that grew from 9 to 12 picks the larger size, and Flie then hides the answer day it still has.
- Correction: say in the hint, for time credit, "count the workers on 30 June of last year".
- Confidence: high.

### 03-F4 MEDIUM. BC91: a larger company sees only a postponement date
- Where: `frontend/src/app/pages/worker-request-rules.ts:75`; `workerRequests.rule.credit-postpone` 10064 / 9904 / 10164.
- Flie says: "Only if you want to postpone the time credit: within a month after the request."
- The text: agreement 103 art. 16 § 1: when users exceed "5 % van het totale aantal", "wordt voor de afwezigheden een voorkeur- en planningsmechanisme toegepast". Art. 20 § 1: "De werkgever brengt de werknemers aan het einde van de maand … op de hoogte van de datum vanaf wanneer zij het recht … kunnen uitoefenen".
- Why they differ: above the 5 % threshold the employer also has to tell the worker a start date at the end of the month. Flie says nothing about it.
- Correction: add one sentence on the 5 % threshold and the end-of-month notice. Also mention art. 15, a longer postponement for some workers over 55 in a key function.
- Confidence: high.

### 03-F5 MEDIUM. BC15: the list "before you ask" leaves out when agency work is allowed at all
- Where: `agency.limits` 3142 / 3083 / 3174 and the items under it; `agency.limits.source` 3153 / 3094 / 3185.
- Flie shows: "Before you ask for agency workers", with the limits of arts. 10 to 13 and 19.
- The text: `pc124-agency-work-binding-2015-10-26`, art. 3: "Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen" (replacing a permanent worker unfit for work, temporary increase of work, a vacancy). Art. 5: for an increase "de toestemming … van de meerderheid van de syndicale afvaardiging". Art. 6: inform and consult for a vacancy. Arts. 7 and 8: no withholding duty, only a recognised construction agency. Art. 15: a breach of arts. 3, 5, 7, 8, 11 or 12 gives "een arbeidsovereenkomst van onbepaalde duur" with the user, and no agency work for 12 months.
- Why they differ: the most important conditions and the sanction are missing, so the list looks complete when it is not.
- Correction: add three reminders (the three cases, the union delegation, the recognised agency) and the sanction. The "not verified after 2015" caveat can cite the register of 24 December 2026.
- Confidence: high.

### 03-F6 MEDIUM. BC20: no word that a company with a Flemish seat must write to its workers in Dutch
- Where: `crewMessages.intro` 3721 / 3654 / 3758, `crewMessages.translateHint` 3744 / 3677 / 3781; `backend/src/domain/crew-messages.ts:103` accepts any listed language as the original.
- Flie says: "Send an instruction or safety note … Add the versions your crew reads".
- The text: Flemish decree of 19 July 1973 (codex.vlaanderen.be, document 1000236, read today). Art. 2: it applies to those "die een exploitatiezetel in het Nederlandse taalgebied hebben". Art. 4 § 1: social relations include "bevelen, mededelingen". Art. 5 § 1: the language "voor alle documenten die bestemd zijn voor het personeel, is het Nederlands". Art. 5 § 3: translations are added on a unanimous request of the workers' representatives. Art. 10: documents against the decree "zijn nietig".
- Why they differ: a supervisor can send a safety note in Polish or French only. In that case the instruction is void, although this may not harm the worker (art. 10). ADR 0034 does not mention the decree.
- Correction: add one hint: "If your company's seat is in the Dutch-language area, include a Dutch version (decree of 19 July 1973, art. 5)." Do not block. A Dutch version beside others serves the crew and the decree.
- Confidence: high on the text; medium on the effect for extra translations nobody formally asked for (question 3).

### 03-F7 MEDIUM. BC44: Flie says the work goes on without a workstation sheet, the Code forbids it
- Where: `ready.code.sheet-due` 5287 / 5196 / 5334.
- Flie says: "The user company draws up the sheet before the work starts … Planning and time recording go on without it."
- The text: Code on well-being at work art. X.2-17 (`wellbeing-at-work-code-2017`): "Het is de gebruiker en het uitzendbureau verboden een uitzendkracht tewerk te stellen aan een werkpost of functie waarvoor geen werkpostfiche werd opgesteld", when a sheet is due. Art. X.2-18 forbids another post with other risks. Under art. X.2-10, 4° the user also checks the worker's fitness for the post.
- Why they differ: the last sentence is about Flie, but it can be read as permission. ADR 0065 line 54 knows the ban; the user does not see it. I rated it MEDIUM because the text does say "before the work starts".
- Correction: "Without the sheet the worker may not work at that post (arts. X.2-17 and X.2-18). Flie does not block the plan." Add the fitness check.
- Confidence: high.

### 03-F8 MEDIUM. BC28: the Belgian document before a long stay abroad is missing
- Where: `ready.abroad` 5340 / 5246 / 5384 and `ready.code.a1-abroad` 5281 / 5190 / 5328 name no such duty.
- Flie says: "Flie's obligations are written for sites in Belgium, so none are shown for these sites".
- The text: Act of 7 October 2022 art. 6 (`work-transparency-directive-transposition-act-2022-10-07`): "Wanneer de werknemer in een ander land langer dan vier opeenvolgende weken moet werken, moet de werkgever in elk geval voor het vertrek … het document of de documenten … bezorgen", with country, duration, currency, benefits and return; for an EU posting also the host-country wage, allowances and the official national website.
- Why they differ: this is a Belgian duty of the employer that arises because the site is abroad. Flie already counts months abroad, so it can point to it.
- Correction: add one sentence to the months-abroad block.
- Confidence: high.

### 03-F9 MEDIUM. BC28: Flie does not say that the host country may require a declaration before the start
- Where: `ready.abroad` 5340 / 5246 / 5384.
- Flie says: "Flie checks no rule of the country where the work is done."
- The text: Directive 2014/67/EU art. 9(1)(a) (publications.europa.eu, CELEX 32014L0067): member states may impose the duty that the service provider "uiterlijk bij aanvang van de dienstverrichting een eenvoudige verklaring aan de verantwoordelijke nationale bevoegde instanties doet toekomen". The other points of art. 9(1) cover documents and a contact person.
- Why they differ: the disclaimer is honest, but a user who records the A1 sees the question clear and may think the posting is in order.
- Correction: "Most likely you must also declare the posting in that country before the work starts, and keep documents ready there. Ask the authority of that country." Name no country rule until its text is saved.
- Confidence: high that it is missing; the actual duty per country is UNKNOWN.

### 03-F12 MEDIUM. BC91: the answer day for dismissal reasons is hidden for a reason that has lapsed
- Where: `frontend/src/app/pages/worker-request-rules.ts:89`; `workerRequests.askAdviser` 10074 / 9914 / 10174.
- Flie says: "Ask your adviser now whether the answer day of agreement no. 109 applies. Tick it here once confirmed; then Flie shows the day."
- The text: agreement 109 art. 2 § 5 excluded only workers under art. 70 § 4 of the Act of 26 December 2013. Constitutional Court 116/2015 (`constitutional-court-2015-116`) annulled that rule and "handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017". Office staff were never in that group.
- Why they differ: the two-month term runs whether or not the box is ticked, and a missed answer costs two weeks' wages (art. 7). I rated it MEDIUM and not HIGH because Flie does say "now" and names the agreement, so the user is warned.
- Correction: always show the day, with the words "if agreement no. 109 applies; ask your adviser".
- Confidence: high for office staff; medium for site workers (question 4).

### 03-F10 LOW. BC90: small gaps in student Saturday work
- `studentWork.letterOn` 9990 / 9832 / 10088, `studentWork.know.saturday` 10012 / 9854 / 10110: not shown that a copy goes to the union delegation. Agreement of 11 September 2014 art. 4: "Een kopie van deze brief wordt ook bezorgd aan de syndicale afvaardiging wanneer die bestaat in het bedrijf."
- `studentWork.plan.saturday-safety` 10027 / 9867 / 10125: not shown that agreement 181723 art. 7 (`pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25`) sets a time: "moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen", without prejudice to the decree of 7 April 2023.
- `frontend/src/app/pages/student-rules.ts:111`: the risk talk must come before the first employment, but the code compares it with each Saturday. A talk held after the first Saturday therefore gives no note for later ones.
- The BC90 page cites only the 2014 agreement, not the 2023 change.
- Correction: two short sentences and one comparison with the first Saturday. Confidence: high.

### 03-F11 LOW. BC89: "electronic" is missing, and some sector duties
- `flexiJobs.know.record` 9975 / 9817 / 10073 says "The Act asks for a system that records the exact start and end". Since 1 July 2026 art. 24 asks for an "elektronisch" system (`flexi-job-amendment-act-2026-06-28` art. 9). A paper sheet is therefore not enough.
- The presumption of art. 25 can be rebutted and covers the quarter in which the worker is found at the workplace; Flie says only "is presumed".
- Not shown from agreement 202768: informing the union delegation (art. 7), no meal vouchers and no sector stamps (arts. 5 and 6).
- Correction: add "electronic", and one sentence for the sector duties. Confidence: high.

### 03-F13 LOW. BC28: one Belgian A1 clears the question for every country
- `frontend/src/app/pages/ready-check-rules.ts:709` clears on any valid A1 with issuer Belgium. The BC28 page asks for "no A1 recorded for this worker in this country".
- An A1 for a job in the Netherlands thus clears a site in France. Flie does not know which country the certificate covers. Its text "Ask … whether one is needed" is also weak: Regulation 987/2009 art. 15(1) has the employer inform the institution "indien mogelijk van tevoren".
- Correction: add "check that it covers this country" beside a recorded A1. Confidence: medium, since an A1 for work in several states can cover more than one country.

### 03-F14 LOW. BC91: details of the terms
- The month to postpone counts from the "schriftelijke kennisgeving" (agreement 103 art. 12). Flie counts from the day the request was made. Around a month end, posting and receipt can give different days (UNSURE).
- The dismissal term starts to run on the third working day after posting. Flie's end date, the same day number two months later, may be one day late on a strict count (UNSURE). Showing one day earlier is the safe choice.
- An agency worker may ask the user company for predictable work too (Act of 7 October 2022 art. 23, after 6 months, once in 12 months). Flie does not mention it.
- The caveat that an older coordinated text of agreement 103 was used can be closed for the terms checked here.

## 3. Questions for a lawyer or an authority

1. BC26: does art. 13 of agreement 123029 (permission first) exclude the two cases of art. 32 § 1 of the 1987 Act where a 24-hour notice is enough? The labour inspectorate (Toezicht op de Sociale Wetten) can answer.
2. BC89: is the ban on flexi-jobs in agreement 202768 a clause on "individual relations" in the sense of art. 26 of the Act of 5 December 1968, so that it binds non-members without a decree? And can a written individual contract deviate from it?
3. BC20: may an employer in the Dutch-language area add translations to a Dutch note without the request of art. 5 § 3 of the decree? What applies to a seat in Brussels or Wallonia? The texts that would settle the second part are the coordinated language laws of 18 July 1966 (art. 52) and the French Community decree of 30 June 1982. I read neither.
4. BC91: confirm that agreement 109 now fully applies to site workers of PC 124 after judgment 116/2015.
5. BC91: how is the two-month term of agreement 109 counted to the day?
6. BC28: for each country where Flie's users work, which declaration, documents and contact person are required? Only the national texts settle this.
