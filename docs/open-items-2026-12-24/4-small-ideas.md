# Small ideas, the left-out list and owner items 38, 42, 92 and 94

[Back to the analysis of 24 December 2026](../open-items-analysis-2026-12-24.md)

One of seven subagent reports, kept as written. An AI reading, not legal advice, and not checked by a specialist. Only the points listed in the analysis were checked a second time.


Checked on `main` f645009c, 24 December 2026. Quoted text = fact read at the source. Paths: `P/` = `frontend/src/app/pages/`, `D/` = `backend/src/domain/`, `L/` = `legal-sources/`. New records copy migration 0144 (setting, off by default).

## 1. Already built

| Idea | Where | Left |
|---|---|---|
| BC27 finds | `P/site-finds.ts`, migration 0152 | Day found, day reported (S) |
| BC39 soil | `P/site-soil.ts` has the notice, client's statement and 3.5 t exception | "Client's statement received on" (S) |
| 38: three weather cases, notice checklist | Migration 0151; `P/weather-notice.ts` | Readings page still says "proposed" |
| 94: eight days, light accident, "worsened on" | Migration 0145; `P/accident-rules.ts` | Access list, section 4 |
| 42: "really posted?" | `ready.limosa.*`, migration 0146 | Dimona, section 4 |
| BC35 vouchers | Rules on `P/sector-allowances` | The count, 2.5 |

## 2. All BUILD NOW

**2.1 Scaffold check (BC37), M.** Royal decree 25 January 2001, annex III: by "een bevoegd persoon", "voor hun ingebruikname", "op gezette tijden", after "wijziging, periode van niet-gebruiken, blootstelling aan weer en wind". Only an office register of reports exists (0144). Supervisor's phone, offline: scaffold, day, reason, result (in order / remark / do not use), inspecting company, next check typed. A weather stop prompts a check. Print a site list. Extend `D/site-safety-records.ts`.

**2.2 Foreign worker's permit (BC36), S.** `ENDING_DAYS = 30` in `P/dossier-rules.ts` is too late.
- Flanders: "uiterlijk twee maanden voor het verstrijken"; seasonal one month.
- Wallonia, decree 16 May 2019, art. 45: "au plus tôt trois mois et au plus tard deux mois avant l'échéance" (2019 version; the region's page now says four to two). Art. 74: one month for one group.
- Brussels: only a December 2025 training slide (ADDE) says two months, citing Residence Act art. 61/25-3. Article unread: Justel returned an empty page.

For `work-permit` only: warn 120 days ahead, show "apply by" two calendar months before (some permits: one month). `safety-rules.ts` shares the constant, so add a new one.

**2.3 Brussels road works (BC16), M.** Ordinance 3 May 2018: start notice "ten laatste vijf werkdagen vóór de start" (art. 56); residents "drie werkdagen vóór" (art. 57); cleared within three working days, road manager told (art. 65). `P/start-notices-rules.ts` lacks these and counts calendar days. Add working-day terms, the dates on `site_permits`, and a printed residents' letter. Only for a permit marked "2018 ordinance".

**2.4 Ghent tax (BC16), M, starts 1 January 2027.** Payer: "die de vergunning aanvraagt". Days × m² × rate × hindrance + days × places × surcharge; 2027: €0.58, €11.00, minimum €52. Cancel "ten laatste vier werkdagen vóór" the start. Fields: area, places, two hindrance levels, charged on. Show an estimate and the last cancel day. *Tests:* one day exempt; adjoining one-day permits count together; round up; rate of the start year.

**2.5 Days-worked list (BC35), S.** Agreement 199088, art. 12: vouchers equal days "effectief" worked. Monthly list from approved weeks, CSV and print. Leave out students and flexi-jobs; not for companies using the hours method.

**2.6 Hours statement (BC22), M.** Royal decree 18 January 1984, arts. 1 to 3ter: hours per day, rest granted, rest due at start and end, with each pay statement. `P/catch-up-ledger.ts` reads only six weeks, so the office types an opening balance, or it prints "not known". The office chooses the regime; first slice is art. 3.

**2.7 Contract facts (BC44), M.** Engagements hold only start and end. Add kind, signed on. Show "not signed before the start" (Employment Contracts Act, art. 9), an end reminder, and the art. 10bis count (four contracts, three months each, two years); replacement two years (art. 11ter). "Ask your payroll office", no conclusion.

**2.8 Seniority (BC29), S.** Agreement 181714: one, two, three days from 15, 25, 30 years, no carry-over. Agreement 93291: €500 at 25, €700 at 35. Add "seniority counts from", a yearly list and a reminder.

**2.9 Subcontractor during economic unemployment (BC42), S. The page cites art. 51; the rule is art. 30quinquies.** "uitbesteedt aan derden" leads to "het normale loon". When a subcontractor or agency crew is planned on such a day, ask: "Is this the work your own workers normally do?" Extend `P/economic-unemployment-plan-rules.ts`.

**2.10 Public-works guarantee (BC25), S.** Royal decree 14 January 2013, art. 27: "binnen dertig dagen volgend op de dag waarop de opdracht wordt gesloten", unless documents give longer; suspended during annual closure. Add concluded on, own term, suspended days, lodged on to `P/public-contract-rules.ts`.

**2.11 Withheld on our own invoice (BC10), M.** Social Security Act 1969, art. 30bis § 4; Recovery Code, art. 55 § 5: from €7,143, certificate within a month; else 35% (RSZ) and 15% excluding VAT (tax). Per issued invoice: asked, last day, sent, withheld per service, received; open amount = the rest. Invoices store no payments yet.

**2.12 Technicians (BC8), M, Flanders.** VLAREL: refresher every five years or the recognition lapses; yearly fee by 31 May (€25 technician, €100 cooling company). Add kinds to `D/safety.ts`, dates typed from the certificate, one fee reminder.

**2.13 Tachograph (BC45), M.** Inspection "minstens om de twee jaar" (royal decree 2016, art. 27); card five years; downloads at most 90 days (vehicle), 28 (card): Regulation 581/2010, read in Spain's official copy, still to be saved. Extend `D/vehicle-papers.ts`; card date per driver. The office switches it on per vehicle, because Regulation 561/2006, art. 3 exempts some craft transport; Flie shows that text and decides nothing.

## 3. "Left out", reconsidered

**Constructiv refunds: BUILD NOW, M.** The agreement (198497) ends 31 December 2026; I found no 2027 successor. But Constructiv's site shows €25 per hour (weekday, in-company) and for winter €10 per hour plus €55 a day to the worker, names winter 2026-2027, and has a 2026-2027 plan form. The approved plan (1 September to 31 August) is "absoluut noodzakelijk". Claim deadline: UNKNOWN; not on the pages read or in agreement 181722. Record plan sent/approved, training, hours, workers, attendance proof, asked, received. Print a claim list. Rates are dated rows marked "published rate, read on"; from 1 January add "extension not confirmed".

**Maintenance contracts: BUILD NOW beside BC57, M. The page is incomplete:** only the *reminder* starts on 1 May 2027 (Economic Law Code, VI.91 § 1/1: fifteen days before the last objection day). Already today a consumer's renewal clause is bold, boxed, on page one, with that day (§ 1), and after renewal the consumer may leave with at most two months' notice (§ 2). Fields: customer, consumer, start, end, renews, last objection day, notice sent. Print clause and letter.

**Bankrupt customer or subcontractor: BUILD WITH LIMITS, M.** Code XX.155: claim in the register by the day the judgment sets. XX.165: later claims share only in what is not yet paid out, at own cost, within one year. Flie prints open invoices, unfinished work and material on site. Nothing on priority, set-off or stopping work; administrators only.

**Dangerous goods in the van: BUILD WITH LIMITS, M.** Text found: ADR 2025, 1.1.3.1(c) (UN document ECE/TRANS/352): carriage ancillary to the main activity, such as supplying sites, "ne dépassant pas 450 litres par emballage", within the 1.1.3.6 totals; not for the company's own supply or distribution. First slice: load list per van from the safety sheets (BC49), printed. The total waits for the ADR 2027 table, which changes. Never say "exempt".

**Health checks: BUILD WITH LIMITS, S.** Next appointment day only; no reason or result. Reintegration waits for BC50.

**"Permit needed?", "truck exempt?", "price abnormal?", notice period: BUILD WITH LIMITS, S.** Print a question sheet with the facts Flie holds; record who answered, when, reference. No answer or calculation by Flie.

**Cameras:** one line in BC63. **Consumer credit, product files, chemical registration: NOT FEASIBLE** usefully.

## 4. Owner items

- **38 / 92:** the notice is built. Add a review line in `P/timesheets.ts` when time falls on an unemployment or whole weather day (S); today only the weather month page marks the latter. "Driver alone" is built (`travelDays.role.driver-alone`).
- **42:** Dimona "uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat"; exit by the next working day (royal decree 5 November 2002, arts. 8, 9). Add "seen on" days like `limosa_seen`, with a ready-to-start line (S). BC11 promises this; it is not in the code.
- **94:** Privacy Act 2018, art. 9: list who has access, their role, confidentiality. Print it from the real roles in BC63 (S).

## 5. NEEDS SPECIALIST (neither blocks a first slice)

1. Privacy adviser: "On which ground of GDPR article 9(2) may a construction employer keep a named accident log without injury details for ten years?"
2. Payroll office: "In PC 124, is a day on which a worker arrived but could not start because of the weather paid, unpaid or temporary unemployment, by trade?"

## 6. Ranked

Permit warning; Ghent; Constructiv; Dimona and time warning; days-worked list; Brussels road works; subcontractor question; guarantee; scaffold; withheld invoices; maintenance contracts; contract facts; seniority; hours statement; technicians and tachograph; bankruptcy; dangerous goods; question sheets.

**New personal data, so a setting:** 2.7, 2.8, card date, training, appointment day, Dimona days.
**Read only through stored copies (October 2026):** Wallonia's decree and page.
