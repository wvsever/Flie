# Paperwork no ticket covers

[Back to the analysis of 24 December 2026](../open-items-analysis-2026-12-24.md)

One of seven subagent reports, kept as written. An AI reading, not legal advice, and not checked by a specialist. Only the points listed in the analysis were checked a second time.


Read on 24 December 2026, commit `f645009c`. **F** = fact, **U** = unknown. AI reading, checked by no specialist. Legal quotes come from saved copies in `legal-sources/`.

## A. The 16 rows marked "not covered"

| # | Row | Covered now? | What Flie could do; correction |
|---|---|---|---|
| 1 | Worker without Limosa receipt | **Yes, row outdated:** ready-to-start check (`ready-check-rules.ts:442`), "receipt seen" day (migration 0146) | Change to *advice*. Add "own report made on". S |
| 2 | Passing on the whole contract | **Partly, row outdated:** dossier warning (`dossier.ts:169`) | Change to *advice*. Add "what it does itself". S |
| 3 | Partners and helpers in the KBO | No; BC36 names it, only a link exists | Registered on, start, end, last day to report the end (15 days); ready-check line. Setting. S |
| 4 | Health surveillance | No; BC37 names it | "Assessed on / next by", decision only, never the form; plus the yearly name list (Code, arts. I.4-5, I.4-7). Health data: setting, administrators only. M |
| 5 | Serious accident | No; the log only says "ask your prevention service" | Print the facts for the immediate notice (art. I.6-3: employer, victim, date, place, likely consequences, circumstances); ten-day line for the detailed report. Flie does not judge seriousness. S |
| 6 | Safety data sheets | BC49 | Update when merged |
| 7 | Fire precautions | BC61 | Note outdated: Code art. III.3-28 is quoted there |
| 8 | Machinery conformity | No | Gap 7. **Add:** Directive 2006/42 is repealed "met ingang van 20 januari 2027" (Regulation 2023/1230, art. 51) |
| 9 | Accessibility norms | No | Checklist of figures where a permit imposes them. M, low value |
| 10 | Municipal noise and hours | No | Site note "allowed hours, source", compared with the plan (reuse ADR 0063). S |
| 11 | Own contaminated land | No | Rare: a dated line in gap 4 |
| 12 | Tachograph | No; idea under BC45 | Last download, next by. S. **Note outdated:** Regulation 561/2006, art. 3, a bis, leaves out vehicles up to 7.5 tonnes carrying material the driver needs for the job, within 100 km, if driving is not the main activity. Never say "exempt" |
| 13 | Dangerous goods | No | Blocked: the ADR annex is not saved |
| 14 | Declarations of performance | Partly: BC13, BC62 | "Declaration received" per delivery line. S. **Note outdated:** applies from 8 January 2026, parts from 7 January 2025 and 8 January 2027 (Regulation 2024/3110, art. 96) |
| 15 | F-gas certificates | BC57 covers appliances, not people | Technician and company certificate kinds. S. **Note outdated:** art. 10 is saved: "Natuurlijke personen worden gecertificeerd". Regional rules U |
| 16 | GDPR record | BC63 | Update when merged |

Rows 1, 2, 7, 8, 12, 14 and 15 fit one small correction.

## B. Real gaps, ranked

Times are **estimates** for 10 to 20 people; nothing was measured.

### 1. Customer invoices: paid, late, reminded — BUILD NOW, M (4–8 hours a month)
**F:** an invoice has a due date but no payment; ADR 0068 lists payments and reminders as not built. BC10 only names them.

- **Receipts:** invoice, day, amount, "withheld for RSZ/tax". **Reminders:** step, sent on, post or electronic. **Invoice:** customer kind (consumer, business, authority, unknown), "disputed since".
- **Screen:** "Open" tab: not due, 1–30, 31–60, over 60 days. **Printout:** reminder letter; the office sends it.
- **Consumer law** (`economic-law-code-2013`, art. XIX.2): a penalty clause works only after a free first reminder and "veertien kalenderdagen die ingaat op de derde werkdag na verzending" (electronic: the next calendar day). Required content: balance and penalty, creditor and company number, product and due day, the term. Caps (art. XIX.4): €20 up to €150; €30 + 10% from €150.01 to €500; €65 + 5% above, at most €2,000.
- **Business law** (`late-payment-act-2002`, arts. 5, 6): interest "van rechtswege en zonder ingebrekestelling", plus €40. Rate typed from the official notice.
- **First slice:** receipts, list, letters without interest. **Later:** interest, bank file matched on the device.
- **Tests:** part payment, credit note after payment, withheld part, reminder posted before a holiday, €150, €500 and €2,000 boundaries, unknown customer kind shows no charge.
- **Data:** private people's payments: setting, off by default.
- **Extend:** `invoices.ts`, `application/invoices.ts`, `belgian-holidays.ts`.

### 2. After-sales file — BUILD NOW, M (3–6 hours a month)
**F:** a snag is refused on an archived site (`application/snags.ts:196`) and has no customer report day.

- **Fields:** project or address, reported on, description, photos, guarantee / paid / undecided, next step by, state (new, planned, waiting, done, refused with reason).
- **One tap** makes a visit, work order, or snag on the subcontractor's link. Optional link to the supplier's invoice for a faulty product.
- **Screens:** list, oldest first; Overview count. **Printouts:** receipt, signed visit report, letter to subcontractor or supplier.
- **Trap:** photos of accepted snags go after the photo period (`snags.ts:437`), far shorter than ten years. Give this file its own end day.
- **Law:** I found no duty to keep such a file. For contracts under the new Book 7, the customer must report "binnen een redelijke termijn" (art. 7.4.18), so the day matters. Flie never decides whether the guarantee applies.
- **Tests:** archived site, repeat defect, report after the guarantee, refused then reopened.

### 3. Acceptance and guarantee dates on every project — BUILD NOW, S (1–2 hours a month, avoids large losses)
**F:** BC9 says these are "not built" outside Breyne and public works; a recorded warranty has no end day.

- **Fields:** provisional acceptance, reservations, final acceptance, contract guarantee end, end day per warranty.
- **Printout:** acceptance record with the snag list. **Overview:** "guarantee ends in 60 days: plan a last visit".
- **Law:** old Civil Code, art. 1792: "gedurende tien jaren". Book 7, for contracts from 1 September 2027: stability defects appearing within ten years "vanaf de aanvaarding", the right lapsing after ten years and three months (art. 7.4.57); with two acceptances, the *final* one counts (art. 7.4.56). Say "counted from …, ask your adviser".
- **Tests:** contracts of 31 August and 1 September 2027, no final acceptance, 29 February.
- **Extend:** `project-handover.ts`, `project-certificates.ts`.

### 4. Company papers with an end or notice day — BUILD NOW, S (1–2 hours a month)
**F:** the ten-year insurance has no end day; the company's other policies, leases and approvals have no place.

- **One list:** kind, name, other party, reference, starts, ends, notice by, where kept, "sent to". Copy `vehicle-paper-reminder.ts`; e-mail through `reminder-mail.ts`.
- **Law:** insurance certificate to client and architect before the work (Act of 31 May 2017, art. 12, within its scope). Public works: proof "Binnen een termijn van dertig dagen na het sluiten van de opdracht", and within fifteen days of a request (`procurement-execution-rules-2013`, art. 24). The public-contract page lacks both days.

### 5. To pay this week — BUILD NOW, S (1–2 hours a month)
**F:** ADR 0080 lists "which payment paid which document" as missing. Link them; list open supplier invoices by due day beside the withholding check. No bank transfer.

### 6. Leave taken and left — BUILD WITH LIMITS, M (1–3 hours a month)
**F:** "Flie counts no holiday days". The office types yearly days; Flie subtracts approved leave and closures and lists who has days left. No entitlement calculated. **Law:** taken within twelve months after the reference year, with exceptions (`annual-holidays-royal-decree-1967`, art. 64). Setting; never the reason.

### 7. Tools and hired machines — BUILD WITH LIMITS, M (1–3 hours a month, plus hire saved)
**F:** the inspection register has no reminder; C5 covers machine hours only. Record item, own/hired/leased, site or van (not person), hire end, day cost, conformity declaration, next inspection. Weekly list: "still on hire". **Law:** periodic checks (Code, art. IV.2-14); intervals not read, so typed. First slice: hired items and the reminder.

### 8. Money held back and guarantees — BUILD NOW, S (under 1 hour a month, frees cash)
**F:** built for public works only. Record who holds what, release condition, asked, received; print the request. **Law:** Breyne: released by halves, customer acts within fifteen days of the request (royal decree of 21 October 1971). Otherwise the contract decides. Needs gap 3.

### 9. Quotations without an answer — BUILD NOW, S (1–2 hours a month)
**F:** no validity or follow-up day. Add "valid until", "ask again on", reason lost, and a message to copy.

### 10. Damage and theft file — BUILD NOW, S (1–2 hours per case)
Day, place, photos, police reference, claim number, answer due, amounts; printed summary. Notice term typed from the policy. No suspects' names or health facts.

### 11. Things handed to workers — BUILD WITH LIMITS, S (under 1 hour a month)
Protective equipment, keys, phone, tools: given, returned, printed receipt; BC53's page lists what is still out. **Law:** the equipment is free and replaced in time (Code, arts. IX.2-3, IX.2-20). I found no duty to keep signed receipts. Setting.

### 12. Apprentices and under-18s — BUILD WITH LIMITS, M (2–4 hours per person a year)
Mark, mentor, school days in the plan, agreement end; note when no mentor is planned that day. **Law:** dangerous work prohibited (Code, art. X.3-8), exceptions with training and an experienced worker present (X.3-10), prior health assessment under 18 (X.3-12; § 3 postpones it for some pupils). **U:** regional apprenticeship rules; Flemish sites refused automated reading. Minors' data: setting and own ADR.

### 13. Training plan and days — BUILD WITH LIMITS, S (4–8 hours a year)
Days per worker from recorded qualifications, plus a draft plan. **Law (labour ministry site):** from 20 workers, a plan "uiterlijk op 31 maart van het jaar", copy deposited within a month; five days per full-time worker. With 10 to 19 workers, days are set before 30 September. The federal register "verdwijnt vanaf 1 januari 2026". **U:** how PC 124 sets the days.

### 14. The office year on one page — BUILD NOW, S (2–4 hours a year)
Yearly ticks with proof: replacement holidays (built), training plan, prevention plan, the internal prevention service's yearly report kept for inspectors (Code, art. I.2-22), lines typed by the company. **U:** yearly VAT customer list and statistics surveys: both official sites showed a robot check, so I state no duty or date.

### 15. Service contracts, other installations — AFTER BC57, S (installers only)
Let BC57's record take "other" with a typed next visit, plus contract renewal and notice day. **U:** legal intervals; the renewal rules from 1 May 2027 named on 23 December were not reopened.

**Not proposed:** annual accounts, tax and register filings (accountant's work); notice periods, bankruptcies and training refunds (left out on 23 December).

## Recommended order
1. Correct the rows.
2. Gap 3, then 2, then 1.
3. Gaps 4, 5, 8, 9.
4. Rows 5 and 3; gaps 7, 6, 10, 11, 14, 13.
5. Gap 12 after research; 15 after BC57.

No gap needs an owner decision first if "make them all configuration settings" is read to cover these too. Gaps 1, 2, 6, 11, 12 and rows 3 and 4 store new personal data: own ADR, setting off by default.
