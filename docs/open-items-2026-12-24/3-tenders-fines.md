# Tenders and fines: BC58, BC59 and BC60

[Back to the analysis of 24 December 2026](../open-items-analysis-2026-12-24.md)

One of seven subagent reports, kept as written. An AI reading, not legal advice, and not checked by a specialist. Only the points listed in the analysis were checked a second time.


Labels: **F** fact, **I** inference, **U** unknown. "Saved" = `legal-sources/`. None of the three is built. Take the next free migration number (last: 0154). No specialist has checked this.

Refused me: ejustice.just.fgov.be, justice.belgium.be, eur-lex. Most texts were already saved.

## BC58 Public tenders: BUILD NOW (size M; two slices)

### Unknowns resolved (all F, saved)
- **Counting.** Act of 17 June 2016, art. 167: "Behoudens indien anders is bepaald gebeurt de berekening van de krachtens deze wet bepaalde termijnen overeenkomstig de verordening 1182/71". Remedies Act, art. 68: same. Regulation 1182/71 (`regulation-1182-71-time-limits.txt`), art. 3:
  - the day of the event is not counted; a last day on a weekend or holiday moves to the next working day;
  - "Deze bepaling is niet van toepassing op termijnen die met terugwerkende kracht … worden berekend": the ten days *before* a tender deadline never move.
- **Amounts since 1 January 2026:** €140,000 (remedies Act, art. 29); €5,404,000 European threshold for works (decree, art. 11); €30,000 low-value limit (2016 Act, art. 92, with remedies Act, art. 29/1, § 7).

| Date | Applies to |
|---|---|
| Report errors, 10 days before (art. 81) | Open and restricted procedures (I: art. 81 sits in Title 2, which covers only those) |
| Price question, 12 days (art. 36) | Open and restricted always; the three negotiated types for works from €500,000, or if the documents say so. Can be shorter for a repeat question |
| Bound 90 days (art. 58) | All except negotiated without prior publication; the documents may differ |
| Ask for reasons, 30 days from sending (art. 29/1) | **Award** amount up to €140,000 and **estimate** from €30,000 |
| Suspension claim, 15 days, or 10 under art. 18 (art. 23) | From the last sending, and only once reasons were given |

### Corrections to the page
- **The acceptance example is wrong.** Awarded at €220,000, the authority must send its reasoned decision itself (arts. 29 and 8). Use €120,000 for "ask by 12 May"; at €220,000 show "the reasons should come with the letter".
- 28 February 2027 is a Sunday: keep it, add "last working day: Friday 26 February".
- The binding period can pause during a standstill (art. 8, § 2, at most 45 days). Label the date "at the earliest".
- **Also fixes BC25:** the execution decree, art. 4, refers to art. 167, so the weekend rule applies there too (I); `public-contract-rules.ts` calls it unknown.

### Design
- **Table `quotation_tenders`:** authority, reference, procedure (5 choices plus unknown), closing day, estimate, binding days (90), documents apply art. 36 (yes/no/unknown), price question received on, days given (12), refusal sent on, reasons received on, award amount, version. No personal data and no setting; administrators only.
- **Start day.** Sending or receipt? The decree does not say (U). Use the letter's date, the earlier and safe one.
- **Screen:** a "Public tender" card on `frontend/src/app/pages/quotation.ts`; new `tender-rules.ts` using `shared/today.ts` and `shared/belgian-holidays.ts`. Each date shows its article or why it is missing.
- **Printouts** (pattern: `claim-statement-print.ts`):
  1. Letter about errors.
  2. Price justification: chosen lines with quantity, cost and margin, then the four grounds of art. 36, § 2, plus social, labour and environmental duties. Warn that it reveals cost.
  3. Request for reasons.
- **Before submitting:** recognition (`recognition-rules.ts`), last debt check (`withholding-check-rules.ts`), BC59 papers.
- **Slice 1:** table, card, dates. **Slice 2:** printouts, checklist, Overview reminder, and prefilling `project-public-contract.ts` when won.
- **Boundary tests:** last day on Saturday, Sunday, Easter Monday; backward date on a Sunday; award €140,000 and €140,000.01; estimate €29,999.99 and €30,000; works €499,999.99 and €500,000; unknown procedure; supervisor and worker refused.
- Amounts change every two years: show "not known" from 1 January 2028.

## BC59 Safety-plan papers: BUILD NOW (size S to M)

### Unknowns
- **Current text, partly resolved.** The saved print runs to 14 April 2023. The labour ministry's [page on arts. 29 and 30](https://werk.belgie.be/nl/themas/welzijn-op-het-werk/arbeidsplaatsen/tijdelijke-mobiele-bouwplaatsen/artikelen-29-en-30-van) describes the same text; a search found no later change to art. 30. Today's consolidated text was not readable (U).
- **Public buyers (F).** Since 1 July 2013, papers only where the design coordinator shows the need "en voor zover hij de onderdelen verduidelijkt". So record *which parts* are asked. (The print labels this future law.)
- **Annex I read (F, saved).** Part A: work description, risk results, prevention measures, duration, parties, coordinators. It binds the plan, **not the bidder's answer**: optional headings only.
- **Missing papers.** Art. 30 names no consequence. In public tenders, breaking a requirement the documents call substantial is a substantial irregularity (award decree, art. 76). Say: "check whether the documents make these papers compulsory."

### Design
- **On `quotation_revisions`:** `safety_plan` (0/1), plan reference (60), parts asked (300), approach text (4,000).
- **On `quotation_lines`:** `prevention` (0/1). Copied to amendments, frozen on acceptance.
- **Extend** `backend/src/domain/quotations.ts` (`readLines`), `d1-quotation-store.ts`, `frontend/src/app/shared/quotations.ts` and `pages/quotation.ts`. Reuse `quotationTotals` on tagged lines.
- **Page 1:** tagged lines with their total before tax, headed "included in the quotation price".
- **Page 2:** project, plan reference, tagged measures, coordinator's *company* (from `site_coordination`), then optional headings: order of work, measures per risk, access, coordination, communication. Text can be copied from an earlier quotation.
- Sending always works. No new personal data, no setting.
- **Slice 1:** all of this. **Later:** extras on a tagged line (BC10).
- **Tests:** 3 of 12 lines to the cent; none or all tagged; mark switched off; amendment copies; no cost printed.

## BC60 Fine on a company vehicle: BUILD WITH LIMITS (size M; setting, off by default)

### Unknowns resolved

| Letter | Last day shown | Source |
|---|---|---|
| Federal, company plate | sent + 15 | Road Traffic Act, art. 67ter |
| Federal, sole trader's own plate | No date: 15 days from when they "kan bewijzen" not to have driven. Say "answer at once" | art. 67bis |
| Wallonia | received + 15 | decree, art. 38 |
| Flemish zone | notified + 30, pay or defend; a company must name the driver | decree 2015, arts. 8/1 and 10 |
| **Brussels zone** | Object: 30 days "te rekenen vanaf de zevende dag" after sending. Pay: two months from that day; **objecting does not pause payment** | Brussels Code, arts. 3.2.21, 3.2.23 (saved) |
| Flemish municipal speeding | notified + 30, pay or defend | Road Traffic Act, art. 29quater |
| Municipal parking fine | notified + 30 | [Constitutional Court 16/2017](https://www.const-court.be/public/n/2017/2017-016n.pdf); [Putte rules, arts. 91/1 and 92](https://www.putte.be/sites/default/files/2026-03/GAS_4_bijzondere_politieverordening-GR_2026-02-26.pdf). The 2013 Act itself was not readable |
| Parking charge | No date; type the letter's own day | A municipal charge, set locally |

- **Municipal speeding** fines only natural persons, so a company normally gets the driver question first (I).
- **Weekends:** no extension rule read for fines, so never move the date.
- **Paying is not answering (F).** Justice ministry notice, 15 May 2023 ([copy](https://www.frixis.be/files/ckfinder/files/20230515_communicatie_67ter_nieuwe%20boetebrief.pdf)): name the driver for every fine, at justonweb.be/fines, logged in as a company with eID or itsme. The driver then gets a separate payment letter.
- **Formalities decree:** none found (U).
- **Leased vans:** the lessor, as plate holder, gets the first letter. If the usual driver is registered in the vehicle register, art. 67bis applies. Add plate holder: company, lessor, own name. For a forwarded letter, type the original sending date.
- **Paying for the worker** may cost the employer a 33% contribution ([RSZ](https://www.socialsecurity.be/employer/instructions/dmfappl/nl/latest/instructions/special_contributions/other_specialcontributions/traffic_fine.html)). Show "ask your social secretariat". Recovery from pay was not read.

### Personal data
- **GDPR art. 10 applies (F/I).** EU Court, C-439/19, para. 93: traffic offences that can bring penalty points are "offences".
- **Ground (I).** Act of 30 July 2018, art. 10, § 1, 1°: processing "noodzakelijk … voor het beheer van hun eigen geschillen". No authority text found confirming this for driver records.
- **Art. 10, § 2 (F)** requires a list of who has access, and confidentiality. The setting prints that list for the administrator to confirm.

**Table `vehicle_letters`:** vehicle; facts day and time; sender type; plate holder; sent, received and notified days; reference (60); worker confirmed (nullable); outcome (open, driver named, responsible person named, passed on, contested); answered on; version.
**Never:** offence, speed, place, amount, photo, free text, guilt, payment, count or search per worker.

**Retention**
- The worker link is erased 90 days after answering (setting: 30 to 365).
- The rest goes three years after the facts (setting: 1 to 3). Prosecution lapses after three years (art. 68). The periods are my proposal, not law.
- A contested letter keeps the link until the office closes it. No row outlives three years.

**Design**
- Model everything on the accident log: ADR 0112, migration 0145, `accident-log.ts`, `accidents.ts`, `d1-retention-store.ts`, `d1-privacy-store.ts` (export and erasure). Audit each viewing.
- Reminder (`vehicle-paper-reminder.ts` pattern): vehicle and date only.
- "Assigned to" is read live from `vehicle_assignments`. Zone letters link to `low-emission-zones.ts`.
- **Slice 1:** setting, record, dates, "assigned to", retention, export, erasure. **Slice 2:** draft answer (driver, or person responsible), Justonweb steps, reminder, lessor note.
- **Tests:** federal 10 November gives 25 November; Walloon receipt 14 November gives 29 November; Brussels sent 10 November 2026 gives object by 16 December (counting day seven itself, the safe reading); no assignment; setting off; day 90 and 91; three-year edge; supervisor and worker 403.

**What remains:** AGENTS.md requires human authorization for personal-data handling. The brief reports the owner's acceptance; confirm and record it in the ADR, with the periods.

## Ranking
1. BC59: smallest, no blocker.
2. BC58 slice 1: date rules sourced; fix the example first.
3. BC60 slice 1: real penalty risk (€1,600 to €32,000, art. 29ter), but needs an ADR.
4. BC58 slice 2.
5. BC60 slice 2.
