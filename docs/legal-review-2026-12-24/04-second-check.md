# Safety and wellbeing: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Commit `986aba0e` on branch `fix-c`. "Messages" means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`. An AI reading of the texts, not legal advice and not a legal approval.

| Id | Verdict | Reason and article read | Changed |
| --- | --- | --- | --- |
| F1 HIGH | CONFIRMED | Royal decree 12-3-2003, art. 2: a new period only for a light accident that gets worse; otherwise eight days from the accident | Label and hint of "learned later" (messages, `accidents.ts`). The calculation was right for the light case |
| F2 | CONFIRMED | Welfare Act, art. 94ter; Code, arts. I.6-2 to I.6-5 | `accidents.serious` names the report within ten days |
| F3 | CORRECTED | Royal decree 25-1-2001, art. 46. The check reads only planned sites for the chosen day, so the text alone does not make it early | Gap about the notice from 30 days before the start (`ready-check-rules.ts`, spec), text, ADR 0046. Sites not yet planned: open point |
| F4 | CORRECTED | Code, art. I.5-9: yearly, but two-yearly is possible after a risk analysis | Only a record without an end date stops answering after a year (`ready-check-rules.ts`, spec); hint in the form; ADR 0149 |
| F5 | CONFIRMED | Code, art. I.5-6, § 3 | Line under "first aid only" (`accidents.ts`) |
| F6 | CONFIRMED | REACH, annex XVII, entry 74, point 3 names supervisors | Two messages |
| F7 | CONFIRMED | Agreement 10-3-2016, art. 30: very exceptional, short and materially impossible. Whether both "short works" and "small site" are needed is unclear | `facilities.small`, ADR 0149 |
| F8 | CONFIRMED | Flemish Materials Decree, art. 33/1, § 1, 2° and § 2 last paragraph | `quoteAsbestos.question` and `.fix` |
| F9 | CONFIRMED | Royal decree 25-1-2001, art. 45 | Who sends the notice, in three messages |
| F10 | CONFIRMED | Agreement 10-3-2016, art. 31: in addition, road works and large sites | `facilities.chemical`, ADR 0149 |
| F11 | CONFIRMED | Same agreement, arts. 2, 14 and 15 | Line on the page and on the printed agreement (`site-facilities.ts`). A stored item needs a migration: open point |
| F12 | CORRECTED | Decree 14-7-2023, art. 67, § 2 (not for supervisors the government exempts) and art. 102/2: 45 days from the notice of the order or of the ratification | Line for a Flemish order that is not lifted (`inspection-visit-text.ts`, spec). Flie still never says that an order lapsed |
| F13 | CONFIRMED | Act 2-6-2010, art. 3: "Dit beroep schorst de uitvoering van de beslissing" | No payment day after an appeal in time (`backend/src/domain/inspection-visits.ts`, test), a line that says so, ADR 0159 |
| F14 | CONFIRMED | Agreement 12-5-2022, arts. 4 to 6 | Hint in the qualification form for PC 124 workers |
| F15 | CONFIRMED | ARAB, arts. 280 and 281, on the site of FPS Employment | Hint for lifting equipment (`equipment-inspections.ts`). The text is not in `legal-sources/` |
| F16 | CONFIRMED | Agreement 10-3-2016, art. 32 | Source added to two diary lines; no temperature, by owner decision |
| F17 | CONFIRMED | Code, art. VI.3-10, § 2: also the management programme and the work plan | `siteAsbestos.resume`, `asbestos.notice.ask` |
| F18 | CONFIRMED | Code, arts. VI.3-50, VI.4-20 and VI.4-23, § 2 | `siteAsbestos.who`: check that the list names the material |
| F19 | CONFIRMED | REACH, annex XVII, entry 74, point 1(a) | `products.diisocyanatesHint` names 0.1% |
| F20 | CONFIRMED | Agreement 9-11-2017, art. 30bis | `facilities.moving` |
