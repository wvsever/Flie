# What is not built in BC1 to BC47

[Back to the analysis of 24 December 2026](../open-items-analysis-2026-12-24.md)

One of seven subagent reports, kept as written. An AI reading, not legal advice, and not checked by a specialist. Only the points listed in the analysis were checked a second time.


Checked on 24 December 2026 against the code at `f645009c` by text search. I ran no app and no tests. Office time saved is my estimate; nothing in the repo measures it. Left out because another thread builds them: BC48, 49, 52, 53, 57, 62, 63 and the BC35 special-work hours.

## Main findings

1. **Two tickets with "nothing built" can start now: BC43 and BC46.** The texts they waited for are saved. What is left for a lawyer can be shown as an open question.
2. **The largest office gap is money coming in.** Flie issues invoices with a due day (`backend/src/application/invoices.ts:839`) but has no paid state, no open-invoice list and no reminder letter. BC10 names payment ageing, reminders and disputes; none exist.
3. **One useful paper is in no ticket and not in the obligation list:** the signed wage statement that takes away a contractor's liability for its direct subcontractor's wages (item 2 below).
4. **Most other gaps are small** and were only postponed.

"Company setting" below means off by default under **Settings → Company choices** (`backend/src/domain/company-choices.ts`).

## A. Can be built now, ranked by office work saved

| # | Gap (ticket) | What Flie would do for the office | Why not built; does it still hold? | Size |
|---|---|---|---|---|
| 1 | **Customer payments and reminders** (BC10) | List of open invoices by age; record a payment, part payment, credit or dispute; print a reminder letter | Not reached. No blocker for the list and a neutral letter. Interest and costs come later | M |
| 2 | **Wage statement per direct subcontractor** (new; belongs in BC36) | Print the two-party statement, record "signed on", show who has none | Never noticed. Text is saved | S |
| 3 | **Public-works events and letters** (BC43) | Record an event on site; show the last day to write; fill in the letter; record the sending day | Gate: lawyer. Mostly lifted, see below | L |
| 4 | **Payroll file: time facts** (BC5, BC35) | Extra columns: minutes above 8/9 a day and 40 a week, Saturday, Sunday, public holiday, night; the month's travel in the same download | Partly built on 24 December 2026: the columns except night; the travel download is still apart. Facts, never pay | M |
| 5 | **Extra works approved by the customer** (BC10, BC18) | Send a priced extra to the customer's area; approval with day and version; then an invoice line | Not reached. Customer access and quotation versions exist; the customer side has no approval route | L |
| 6 | **VAT treatment per line** (BC10) | Ask the few facts, suggest rate and statement, office confirms | Not reached; rules read. Today the company types its own tax codes and statement. Unknown stays unknown and keeps the normal rate as the suggestion | M |
| 7 | **Accident entry on site** (BC8, BC37) | Foreman records the facts once, offline; office gets the insurer worksheet pre-filled | Kept to administrators because of health data. Company setting: supervisor writes facts, no injury field, cannot read back. The absence link stays out, see D | M |
| 8 | **Dimona reference, KBO working partners, work-permit dates, contact person** (BC4, BC11, BC36) | One list of what is missing per person or subcontractor; a check line; a request letter | Not reached, and new personal data. The owner's answer on settings covers it. `work-permit` exists as a document kind; the others are absent | M |
| 9 | **E-mail reminders for all dated papers** (BC4, BC8, BC24, BC31, BC37) | One weekly mail to the company's own mailbox: dossier papers, training, equipment inspections, recognitions, contract dates | Not reached. The mailer covers permits and vehicle papers only (`reminder-mail.ts`). Send no worker names, only a count and a link | S/M |
| 10 | **An inspector's unpaid-wages notice** (BC46) | Two dates, projects involved, hours of that employer's workers on your sites, poster reminder | Gate: a decree and a lawyer. The decree is saved. Rare, but saves days when it happens | M |
| 11 | **Upload the permit or paper itself** (BC16) | Office and supervisor open it on site instead of phoning | Deferred: "needs file storage". Storage now exists for receipts and photos. PDF support must be added. Permits only; not workers' papers | M |
| 12 | **Bad-weather notice number** (BC6) | Type the RVA number per worker and month; the list shows what has none | Not reached. The economic-unemployment page already has this field (`rvaNumber`) | S |
| 13 | **Expense money back** (BC14) | Mark receipts as repaid; list per worker and period for payroll or bank | Built on 24 December 2026 without a bank file | S |
| 14 | **Posting past 12 or 18 months** (BC36) | Date per posting and a question to the posting employer; adds up a replacement when the office links it | Not reached. Rule is saved | S |
| 15 | **Acceptance dates on every project** (BC9) | Provisional and final day, printed minutes with the snag list, warranty end | Only Breyne contracts and public works have them. No legal effect stated | S |
| 16 | **Overtime counters** (BC22) | Voluntary hours against 360; PC 124 recovery year from 1 April | Flie says it does not count them. It cannot know which extra hours were voluntary, so the office ticks them. The clock-in never asks | M |
| 17 | **Wage-category reminder dates** (BC29, BC35) | "Evaluation due after 9 months", "II A within 24 months" | Built on 24 December 2026: the page shows the dates | S |
| 18 | **Claims from recorded quantities** (BC25) | Propose claim lines from work orders and booked material | Not reached. Hours alone give no quantity, so the office confirms each line | M |
| 19 | **Premium sheet from the quotation line** (BC17) | Fills brand, type, m² and Rd once; adds the certificate number | Not reached; now typed per sheet | S/M |
| 20 | **Regional rules left over** (BC39, BC16, BC27) | Discharge of pumped water, Brussels road-works notices, Ghent help text, signal-person checklist | One rule at a time by the owner's method. Each needs its text read first | S each |
| 21 | **Diary: deliveries and offline writing** (BC7) | Shows the day's deliveries already recorded; note works without signal | Not reached. Delivery records exist since BC13 | S |
| 22 | **Handover file in the customer's area** (BC40) | Fewer "please send it again" mails | Not reached. The office picks what is shared | M |
| 23 | **Payroll periods a later agreement changes** (BC30) | Lists months to re-check with the payroll office | Built on 24 December 2026 as a line on the agreement, by month | S |
| 24 | **Low-emission derogations and permits** (BC21) | Record the paper and its end; answers the plan warning | Not reached. Add the newer Euro steps at the same time | S |
| 25 | **Small wording and view gaps** | Copy of the declaration on site (BC2); an "outside scope" check result (BC3); catch-up rest on the worker's Today (BC22); more than one work window a day (BC41); French withdrawal text (BC24); recording "no sheet" (BC44) | Not reached. Save the official French text first | S each |

### First slices of the top items

**1. Customer payments.** New table: invoice, day, amount, note, version; append-only with a correction. The browser derives open, partly paid, paid, overdue, disputed. Extend `invoices.ts`, `invoice.ts` and `d1-invoice-store.ts`; use `counterparty-payments.ts` as the pattern. Tests: part payment, overpayment, credit note after payment, no due day, the due day itself, dispute hides the reminder. *Later:* legal wording for consumers and businesses; matching a bank file.

**2. Wage statement.** FACT, Wage Protection Act art. 35/6/3 § 2 (`legal-sources/wage-protection-act-1965.html`): the contractor is not liable "indien zij in het bezit zijn van een schriftelijke verklaring, ondertekend door hen en door hun onderaannemer". It must (a) give the address of the federal employment service's website on wages due and (b) have the subcontractor confirm "dat hij het verschuldigd loon aan zijn werknemers betaalt en zal betalen". Liability returns for work done after 14 working days from learning of non-payment. The service names `https://www.minimumlonen.be/index.html` and says a contract clause also works ([page](https://werk.belgie.be/nl/themas/verloning/loonbescherming/bijzondere-regeling-van-hoofdelijke-aansprakelijkheid-inzake-lonen), read 24 December 2026). Extend `chain-request-text.ts`, `chain-statement.ts` and migration 0142's pattern on `project_chain_parties`. Fields: signed on, where kept. It covers construction activities as defined in art. 35/6/1, so Flie asks and does not decide. No worker data, so no setting.

**3. BC43.** FACTS from `procurement-execution-rules-2013`:
- art. 38/14: facts in writing "binnen de dertig dagen"; art. 38/15: "op straffe van verval";
- art. 38/16: figures before the contract term ends, or within 90 days after notice of the provisional-acceptance record; for facts during the warranty, 90 days after the warranty ends (**the ticket misses this third case**);
- art. 80 § 1: oral order confirmed within 48 hours by registered or equivalent dated sending; it then counts as a written order if the authority does not refute it within three working days;
- art. 44 § 2: 15 days from *sending* of the record of failure; the authority may shorten this after an unpaid-wages notice;
- art. 83 § 4: 15 days for diary remarks.

The ticket's unknown "art. 9 not read" is answered: § 1 forbids departing from arts. 38/11 to 38/18; § 4 allows departing from arts. 44 and 79 to 81 only with express reasons in the contract documents. Art. 83 is in neither list. So the 30- and 90-day clocks can be fixed for contracts the decree covers in full. The 48-hour and 15-day clocks say "check your contract documents". Contracts combining financing, design and works are excepted; show unknown.

Reuse `public-contracts.ts`, the offline outbox and `photos.ts`. First slice: office entry, days and letters. Second: supervisor entry offline, as a company setting. Tests: clock change within 48 hours, sending versus receipt day, day 30, private project, repeated entry.

**4. Payroll facts.** Reuse `working-time.ts` and `yearly-hours.ts`. Overlapping facts must not be added up, so put them in columns, not extra lines, and make them optional because offices import the current layout. Tests: midnight, Sunday that is also a public holiday, agency days, old mapping versions. Reuse `travel-days.ts` for the travel part.

**8. Missing references.** Dates and references only: no copies, no nationality, no reason for a permit. Dimona is due "uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat" (royal decree of 5 November 2002, art. 8). Say "no reference recorded", never "not declared".

**10. BC46.** The page says the activities decree is "not saved". It is (`joint-liability-construction-royal-decree-2013-08-17`): art. 1 takes the works in the royal decree on PC 124's scope; art. 2 the agreement wage; art. 3 a one-year reference period. The Act, art. 35/3 § 4, says the period "vangt aan na het verstrijken van 14 werkdagen na de kennisgeving en kan niet langer zijn dan één jaar". Neither it nor the [official page](https://werk.belgie.be/nl/themas/verloning/loonbescherming/de-hoofdelijke-aansprakelijkheid-algemene-regeling/betrokken) says whether Saturday counts. Show both dates, earliest first, as BC42 does. **Correction:** art. 35/4 also makes the *recipient* of the notice post a copy where the works are done, not only the employer named in it. Art. 35/6/2 gives direct contracts their own regime, so this record covers levels further down; item 2 covers the direct one.

**14. Posting.** `posting-act-2002` art. 5 § 2: more terms apply past twelve months, or eighteen after a reasoned notice in time; replaced workers' periods add up.

## B. Needs access or registration only the owner or a company can get

| Gap | What is ready | What only they can do | Then |
|---|---|---|---|
| **CIaO attendance** (BC33) | Adapter, test command, `docs/ciao-qualification.md` | Ask RSZ for simulation access and run `npm run qualify:ciao`. **Most urgent:** the repo records CIaO as the construction duty from 1 January 2027 (ADR 0017); until qualified, use RSZ's own service | Production needs separate approval |
| **Catena: declare works** (BC2, BC33) | Reading, off by default | Simulation access. The write step can be built against a mock now, but is not proven without it | L; saves retyping each declaration |
| **BillRetainment** (BC34) | Search, `npm run qualify:billretainment` | Simulation run; it may also answer the payment-reference questions in C | S/M |
| **Peppol send and receive** (BC38, BC13, BC15) | The invoice file, received-file reading, order matching | Choose a provider, accept its cost, give test credentials. The neutral interface and mock can be built now | L; large saving |
| **Payroll layout check** (BC35) | The CSV and mappings | One anonymous sample layout and expected result from the payroll provider | S per provider |

## C. Needs a specialist: the exact question

| Gap | Ask whom, what | Meanwhile |
|---|---|---|
| BC42 count | Social secretariat: "For a full suspension in PC 124, does Saturday count in the four working days, and do holidays interrupt the four weeks?" | Both notice counts are already shown |
| BC46, item 2 | Labour lawyer: "In arts. 35/3 § 4 and 35/6/3, is Saturday a working day, and does ending the subcontract within the 14 days end the exposure?" | Show both dates; stay silent on ending it |
| BC43 | Procurement lawyer: "Which of arts. 44, 80 and 83 can contract documents change, and is the 15 days in art. 44 counted from sending also for electronic records?" | Build with the "check your contract" line |
| BC34 payment reference | RSZ: "Is `amount` with or without VAT, and how do we send a part payment?" | Office takes the reference from RSZ's site |
| BC44 | FOD WASO or prevention adviser: "May the welcome statement be signed electronically?" | Printed for signature |
| BC40 gas, Brussels | Network operator: "Which papers do you ask before opening a new gas meter?" | Stays unknown |
| BC22 road works | Social secretariat: "Which reference period applies to the 280-hour limit of agreement 155213?" | Not shown |

No saved text answers: the new Walloon premium regime (BC17), the deposited travel scales (BC5), and Brussels works-signalling from June 2027 (BC16).

## D. Not worth it

| Item | Why |
|---|---|
| Computed vehicle-inspection interval (BC45) | The certificate states the date; regions differ |
| Countdown for the Walloon 24-hour notice, plan validity, penalty wording (BC27) | The note says "at once, within 24 hours"; no saved text sets a plan validity |
| Euro amounts for normal wage, unemployment or fines (BC6, BC38, BC42) | The payroll office does this; a wrong figure costs more than it saves |
| Fitness status and accident-to-absence link (BC8, BC37) | Health data for little office gain. Offer only as a setting if a pilot asks: decision and date, nothing else |
| Foreign declarations per country (BC28) | A new rule set per country; Belgium is the project's scope |

## Ticket pages to correct

- **BC46:** decree saved; both posting duties; "nothing built" is right, the gate is not.
- **BC43:** art. 9 is readable; add the warranty case of art. 38/16 and the authority's three working days.
- **BC42:** the 6 December "nothing built" paragraph contradicts the later built slices. Corrected on 24 December 2026.
- **BC27:** the fifth reading calls the gas lines "not built"; they are built (`groundWorks.gas.*`). Corrected on 24 December 2026.
- **BC4:** the "not built" notes on the Flemish statement are out of date (migrations 0142, 0146, 0148). Corrected on 24 December 2026.
- **BC29:** the wage category is called "not built"; it is built (migration 0129). *Corrected on 24 December 2026.*
- **Obligation list (BC32):** add the wage liability of arts. 35/1 to 35/6/5; no row exists.

## Order I recommend

First 2, 12, 13 and 15 (small), with 1 beside them. Then 4, 3 and 8. Then 9, 10, 6 and 7; item 5 after 1. Meanwhile the owner asks RSZ for simulation access and picks a Peppol provider.
