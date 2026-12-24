# Safety and wellbeing: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Read on 24 December 2026. Tickets: BC7, BC8, BC23, BC37, BC47, BC48, BC49, BC59, BC61, BC80, BC92. No file in the repository was changed.

Freshness, read on the official sites that day. Justel shows the same last update as the saved copy for the construction-sites decree of 25 January 2001 (14 April 2023), the Code of well-being (3 June 2026), the Welfare Act (1 June 2026) and the Social Penal Code (1 June 2026). Justel gave no answer, twice, for the decree of 12 March 2003 on accident declarations, so a change after the saved copy (May 2024) is **UNKNOWN**. No change on 1 January 2027 was seen in these texts; a text published but not yet consolidated was not searched for.

UI texts are in `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`, shortened below to `en:line`, `nl:line`, `fr:line`. Other files are under `frontend/src/app/pages/` unless a path is given.

## 1. What was checked

| Ticket | Rule | Result | Note |
|---|---|---|---|
| BC23 | List of risk activities | OK | Decree 25-1-2001, art. 26 § 1, 1° to 10° |
| BC23 | More than 5 working days with a risk; more than 30 days with more than 20 workers; more than 500 man-days | OK | Arts. 26 § 2 and 45; "more than" is right |
| BC23 | Send 15 calendar days before the start, post 10 days before | OK | Art. 46 |
| BC23 | Urgent works, communication on the first day | OK | Art. 47 |
| BC23 | When the ready check warns, and who must send | FAULT | F3, F9 |
| BC23 | The two ways to read "duration" in art. 45, 1° | UNSURE | Flie shows both and says so; see question 1 |
| BC23 | Coordinator from two contractors, 500 m² split, who appoints | OK | Arts. 4, 4decies, 4undecies, 4septiesdecies, 15 |
| BC23 | Twelve items of annex II, annex V list | OK | Same in three languages |
| BC8 | 8 hours, one month, 5 of 10 years, EU employers | OK | Arts. 50bis to 50septies |
| BC8 | Refresher every ten years, transition to 31 December 2035 | OK | PC 124 agreement of 19 March 2026 |
| BC8 | Kind of training where a coordinator is compulsory | FAULT | F14 |
| BC8, BC80 | First-aid record without an end date | FAULT | F4 |
| BC37 | Eight days from the day after the accident | OK | Decree 12-3-2003, art. 2 |
| BC37 | New eight days after "learned later" | FAULT | F1 |
| BC37 | What makes an accident light | OK | Decree 12-3-2003, arts. 1 and 2 |
| BC37 | Serious accident | FAULT | F2 |
| BC37 | First aid recorded in the log | FAULT | F5 |
| BC37 | Accident sheets kept ten years; log kept 10 years by default | OK | Code art. I.6-12; the log states that it replaces neither register |
| BC37 | Equipment inspections: no interval computed | OK | It says so; the periods for lifting gear exist, see F15 |
| BC37 | Prevention plan of five years, yearly plan, day for the committee | OK | Code arts. I.2-8 to I.2-10; a plan starting 1 January goes to the committee by 1 November |
| BC47, BC7 | Cold and heat measures and their articles | OK | Arts. V.1-4, 6, 11, 12. Flie shows no temperature by decision; F16 |
| BC7 | Other lines of the site diary | NOT CHECKED | They hold no legal number; not compared with the SIOD checklist |
| BC48 | Identify, inventory, doubt, stop, fence off | OK | Code art. VI.3-10 |
| BC48 | Notice 15 calendar days before removal, urgent works with written agreement | OK | Arts. VI.3-27 and 28, as amended from 22 December 2025 |
| BC48 | Training before the first time and yearly; health check; work plan | OK | Arts. VI.3-33, 37, 51, 67 |
| BC48 | Limit value | OK | Flie shows none. The text gives 0.01 fibre/cm³ until 20 December 2029, then 0.002 |
| BC48 | Restart; who may do simple operations | FAULT | F17, F18 |
| BC48 | Flemish bans in the quotation | FAULT | F8; the cleaning ban of art. 33/2 is right |
| BC49 | Training since 24 August 2023, renewed every five years | OK | REACH annex XVII, entry 74, points 1 and 8 |
| BC49 | Who needs the training | FAULT | F6 |
| BC49 | 0.1 % threshold | FAULT | F19, on the safe side only |
| BC49 | Workers' access to the safety data sheet | OK | REACH art. 35; Code art. VI.1-27 |
| BC59 | Two papers with a quotation, small sites, public buyers | OK | Arts. 29 and 30; three languages the same |
| BC61 | Fire permission: when, signatures, contents, outside firms | OK | Code arts. III.3-27 and 28; Welfare Act arts. 8 to 10 |
| BC80 | 1 toilet per 15, 1 urinal per 10, 1 tap per 3, 1 shower per 6, 1.5 m² canteen | OK | PC 124 agreement of 10 March 2016, arts. 3, 17, 23, 24 |
| BC80 | Small sites, chemical toilets, what is listed, moving sites | FAULT | F7, F10, F11, F20 |
| BC80 | First-aid question on a site | OK | Decree 25-1-2001, annex III, part A, 13 |
| BC92 | 30 days defence, three months to pay or appeal | OK | Social Penal Code arts. 77 and 88; Act of 2 June 2010 art. 3. Conservative count |
| BC92 | Second letter gives no new period | OK | Art. 77 |
| BC92 | Flemish order: five working days, appeal in 45 days | OK | Decree of 14 July 2023, arts. 67 § 1 and 102/2; a day early at most |
| BC92 | Flemish order that lapses without ratification | FAULT | F12 |
| BC92 | Payment day after an appeal | FAULT | F13 |
| BC92 | Walloon and Brussels periods | NOT CHECKED | Flie gives no day and asks the user to type it |
| BC92 | Privacy rules for data about offences | NOT CHECKED | Not in this field |

## 2. Findings

### High

**04-F1. The eight days restart for accidents that were never light. HIGH.**
- Where: `accident-rules.ts:57-64`; label `en:5991`, `nl:6104`, `fr:6154`; field at `accidents.ts:339`.
- Flie: "Learned later that it must be declared, on (optional)", "Later vernomen dat aangifte nodig is, op", "Appris plus tard qu'il faut le déclarer, le". Any day typed there replaces the day of the accident: `shiftDays(accident.worsenedOn ?? accident.happenedOn, 8)`. The field has no explanation, and is shown for every accident marked "Declare to the insurer".
- Text: decree of 12 March 2003, art. 2: "Als het licht ongeval nadien verergert, doet de werkgever [...] aangifte van het ongeval binnen de acht dagen te rekenen vanaf de dag die volgt op die waarop hij werd geïnformeerd over de verergering van het licht ongeval." (`legal-sources/accident-declaration-royal-decree-2003.html`). The ordinary count starts "vanaf de dag die volgt op die van het ongeval".
- Why it differs: the new count exists only for a light accident, recorded in the first-aid register, that later gets worse. An office that hears late of an ordinary accident, or that learns from its adviser that it had to declare, will naturally fill this field. Accident on 1 December, learned on 5 December: Flie shows 13 December, the law says 9 December.
- Tried to disprove: the code comment and ADR 0112 describe the right case ("first aid was not enough"), but nothing on the screen does.
- Correction: rename to "A light accident (first aid only) got worse; learned on". Add a hint: "Only for an accident first recorded in the first-aid register. In all other cases the eight days run from the accident."
- Confidence: high on the law; medium on how often users will fill it wrongly.

### Medium

**04-F2. Serious accident: the ten-day report is missing. MEDIUM.**
- Where: `en:5944`, `nl:6057`, `fr:6107`.
- Flie: "After a serious accident, ask your prevention service at once: some must be reported to the labour inspectorate immediately."
- Text: Welfare Act art. 94ter § 1: the employer "bezorgt [...] binnen de tien dagen volgend op het ongeval een omstandig verslag" to the inspectors. Code arts. I.6-2 to I.6-6 give the cases and a provisional report.
- Why it differs: Flie gives the last day for the insurer and no word of a second, equally hard day. Not HIGH, because Flie sends the user at once to the prevention service, which makes the report.
- Correction: add "A detailed report to the inspectorate is due within ten days after a serious accident (Welfare Act, art. 94ter)."
- Confidence: high.

**04-F3. The ready check reports a missing prior notice only when it is too late. MEDIUM.**
- Where: `ready-check-rules.ts:599` (`if (recorded.startsOn !== null && recorded.startsOn > inputs.date) return [];`).
- Text: decree of 25 January 2001, art. 46: the notice is sent "ten minste vijftien kalenderdagen vóór het begin van de werken".
- Why it differs: with a recorded start, the item first appears on the first day of the works, 15 days after the last day to send. The site page does show the right day (`en:4292`), so a user who opens it is not misled. A user who relies on the check is.
- Correction: give the notice item its own test, and show it from about 30 days before the start. Leave the coordinator item, or treat it alike.
- Confidence: high.

**04-F4. A first-aid record without an end date counts for ever. MEDIUM.**
- Where: `safety-rules.ts:60-66` (`if (record.validUntil === null) return 'valid'`); label `en:4160`, `nl:4233`, `fr:4277`; used at `ready-check-rules.ts:822`.
- Flie: "Valid until (optional)", with no hint for first aid. For diisocyanates Flie fills in five years.
- Text: Code art. I.5-9 asks "een jaarlijkse bijscholing". It may be every two years after a risk analysis and advice. After a missed session and 12 more months the worker is "niet langer geacht te beschikken over de kennis en de vaardigheden".
- Why it differs: an old certificate silences the question "who gives first aid here?" for good.
- Correction: for first aid, add the hint "A yearly refresher is asked (Code, art. I.5-9): type the last day of the current year of training". Treat a record without an end date, older than one year, as unknown.
- Confidence: high on the text; medium on which level a site first-aider needs (question 4).

**04-F5. The log offers "First aid only" without saying it is not the register. MEDIUM.**
- Where: page title and hints `en:5940-5941`, `nl:6052`, `fr:6102`; the warning exists only in Settings (`en:5921`).
- Flie: option "First aid only, not declared". The hint says a light accident "in the first-aid register is not declared".
- Text: decree of 12 March 2003, art. 2 frees only the light accident "dat wordt geregistreerd in het dossier bedoeld in artikel I.5-6, § 3". That register also names the first-aider, the care, its time and the witnesses, which Flie does not hold.
- Why it differs: the exemption depends on a register kept elsewhere. On the page titled "Accidents and first aid" the user can think that this line is enough.
- Correction: show under that option: "Also write it in your first-aid register (Code, art. I.5-6, § 3). This log is not that register."
- Confidence: high.

**04-F6. Supervisors are left out of the diisocyanate training. MEDIUM.**
- Where: `ready.code.diisocyanate-training` `en:7762`, `nl:7899`, `fr:7973`; `products.note.training` `en:7811`, `nl:7950`, `fr:8024`.
- Flie: "Only someone who works with it needs the training"; "Alleen wie ermee werkt, heeft de opleiding nodig"; "Seule la personne qui l'utilise a besoin de la formation".
- Text: REACH (`eu-reach-regulation-1907-2006`), annex XVII, entry 74, point 3: all workers and self-employed who work with diisocyanates "of toezicht houden op deze taken".
- Why it differs: "only" is wrong. A foreman who supervises the spraying also needs it.
- Correction: "Whoever works with it, or supervises that work, needs the training", in three languages.
- Confidence: high.

**04-F7. "Five people or fewer" is shown as an ordinary exception. MEDIUM.**
- Where: `en:10779`, `nl:10959`, `fr:11067`; `facility-rules.ts:68`.
- Flie: "With 5 people or fewer, or very short works, another arrangement may be possible: ask the occupational physician first." Dutch and French are firmer: "kan een andere regeling", "un autre arrangement est possible".
- Text: PC 124 agreement of 10 March 2016, art. 30: "Zéér uitzonderlijk kunnen, omwille van de kortstondigheid van de activiteiten en de materiële onmogelijkheid, de concrete toepassingsmodaliteiten [...] aangepast worden bij bouwwerken van zeer korte duur en kleine bouwplaatsen (5 arbeiders)."
- Why it differs: the text says very exceptional, and asks that the work is short **and** the normal facilities are materially impossible. Flie's "or" lets every small site hope for it. Advice of the physician beforehand is right.
- Correction: "Very exceptionally, on a site of at most 5 workers with very short works where the normal facilities are impossible, ...".
- Confidence: high on "exceptional" and "impossible"; medium on whether small size and short duration must both be met.

**04-F8. The Flemish asbestos ban is told only in part. MEDIUM.**
- Where: `en:4681`, `nl:4760`, `fr:4806`.
- Flie: "Fixing something on or over asbestos cladding is prohibited, for example solar panels, an over-roof or a sign".
- Text: Materials Decree art. 33/1 (in force since 20 July 2024). § 1, 2° also forbids it on "niet-asbesthoudende dak- en gevelbekleding als daarbij onderliggende asbesthoudende materialen beschadigd worden". § 2: "is het verboden asbesthoudende dak- en gevelbekleding in te sluiten of te bedekken met andere materialen".
- Why it differs: a contractor quoting insulation or new cladding over an asbestos facade, or panels on tiles above an asbestos under-roof, gets no warning. The first question asks only about the cladding itself.
- Correction: add "Covering or enclosing asbestos roof or facade cladding is prohibited too, and so is fixing something on other cladding when asbestos underneath gets damaged." Ask about the layer underneath as well.
- Confidence: high.

**04-F10. Chemical toilets look like a free choice. MEDIUM.**
- Where: `en:10783`, `nl:10963`, `fr:11071`.
- Flie: "Chemical toilets: one per 10 people (art. 31)."
- Text: art. 31: "Indien het onmogelijk is standaardtoiletten dicht bij de arbeidspost te installeren, kan aanvullend voor wegenwerken en omvangrijke bouwplaatsen geopteerd worden voor chemische toiletten". They need among others flushing, a urinal with running water, daily cleaning and weekly emptying.
- Why it differs: they come on top, only for road works and large sites, and only when a normal toilet is impossible near the work. The one other case is the moving or widely spread site of art. 30bis, which names "standaardtoiletten of chemische toiletten".
- Correction: add these conditions to the line.
- Confidence: high.

**04-F11. Changing rooms are missing from the facilities. MEDIUM.**
- Where: `facility-rules.ts:6-13` (list of items), page title `en:10765`, printed agreement `site-facilities.ts`.
- Flie lists toilets, urinals, taps, showers, canteen and first aid.
- Text: the same agreement has a chapter "Kleedkamers" (arts. 14 and 15, equipment and lockers), asks separate rooms for men and women (art. 14; also for washing places), and art. 2 names them with the canteen, washing places and toilets.
- Why it differs: a page headed "What the sector agreement asks for" and a paper that both parties sign leave out one of the main rooms, so nobody is made responsible for it.
- Correction: add "Changing room, with lockers" as an item without a number, or say on the page and the paper that it is not covered.
- Confidence: high.

**04-F12. A Flemish stop order may have lapsed or got a new decision. MEDIUM.**
- Where: `en:10549` and `en:10565` with the Dutch and French lines; `backend/src/domain/inspection-visits.ts` (`stopAppealBy`).
- Flie: confirmation on paper within five working days, appeal within 45 days from the paper.
- Text: decree of 14 July 2023, art. 67 § 2: "Een beveiligingsbeslissing die door een toezichthouder is opgelegd, vervalt als ze niet binnen veertien dagen na de datum waarop ze is genomen, wordt bekrachtigd door een bevoegde herstelinstantie." After it, the decision counts as one of the ratifying authority, and a copy follows.
- Why it differs: the user does not learn that a ratification must follow, and has no field for it. Flie's appeal day is on the safe side.
- Correction: add one sentence: "A supervisor's order needs ratification within fourteen days. Ask your adviser whether it came and from which paper the appeal runs. Do not resume work on your own."
- Confidence: high on the lapse; medium on the start of the appeal period.

### Low

**04-F9. Who sends the prior notice is not said.** `en:4292` and the lines after it say "Send it by {sendBy}". Art. 45: "De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving"; with several, "elke bouwdirectie die als eerste activiteiten op de bouwplaats uitvoert". A subcontractor may think it must send, or a main contractor that the client does. Correction: "The contractor in charge of the execution sends it". Confidence: high.

**04-F13. "Pay at the latest" stays after an appeal.** `en:10540`, `backend/src/domain/inspection-visits.ts` (`payBy`). Act of 2 June 2010, art. 3: "Dit beroep schorst de uitvoering van de beslissing." The user could pay too early. Correction: hide the pay day, or add "an appeal suspends payment", once an appeal is recorded. Confidence: high.

**04-F14. Basic training where a coordinator is compulsory.** Flie does not show that PC 124 (agreement of 12 May 2022, art. 4) asks for a VCA or equal training at a recognised centre there, so an in-house course is not enough. Correction: one hint at the basic-training record. Confidence: high.

**04-F15. Lifting equipment has legal periods that Flie does not name.** `en:5888`: "The day the report names. Flie works out none." That is honest. But ARAB art. 281 (read on the FPS site, not saved in the project) asks a full check by a recognised body "minstens om de twaalf maand" and of cables, chains and hooks "ten minste om de drie maanden". A register line without a next day never warns. Correction: a hint for lifting gear, once the text is saved. Confidence: high on the text.

**04-F16. Free drinks: a second source.** `en:6846` cites only art. V.1-4 of the Code. The PC 124 agreement of 10 March 2016, art. 32, has its own duty: warm drinks below 5 °C and cooled drinks in hot weather. Correction: cite it for PC 124. Confidence: high.

**04-F17. Restart after suspect material.** `en:4599`, `nl:4678`, `fr:4723` name the analysis, the inventory and protection. Art. VI.3-10 § 2 also asks that the management programme is updated and, if needed, the work plan adapted. Correction: add both. Confidence: high.

**04-F18. "Only recognised firms may demolish or remove asbestos".** `en:4602`. Annex VI.3-2 limits simple operations to seven listed cases, and a listed firm may do only what it notified (art. VI.4-23). Firms working on their own premises are treated apart. Correction: "may do only the simple operations it is listed for". Confidence: medium.

**04-F19. The 0.1 % threshold is not named.** `en:7778`. REACH entry 74, point 1: no training duty below "0,1 gewichtsprocent". Flie asks "contains diisocyanates", so it asks too much, never too little. Correction: name the threshold in the hint. Confidence: high.

**04-F20. Combined unit on a moving site.** `en:10787`. Art. 30bis (agreement of 9 November 2017) starts with "Uitzonderlijk", covers also widely spread sites, and speaks of a unit "met een kleedkamer en een refter"; the physician advises first. Correction: add "exceptionally". Confidence: high.

## 3. Questions for a lawyer or the authority

1. Art. 45, 1° of the decree of 25 January 2001: is it the risk work or the whole site that must take more than five working days? Flie shows both readings. FPS Employment can answer.
2. Does Code art. VI.3-10 bind a self-employed person without staff? The Code speaks of employers; Flie shows the steps to all.
3. Is the presentation day of a fine letter itself day 1? Flie counts it, which is the safe side.
4. Which level of first-aid training is enough on a small temporary site, and must every site have its own trained person? Annex III says only that the employer sees to it.
5. May the company's own log serve as the first-aid register if the missing fields are added? What is its keeping period? The Code names none.
6. Is a signature typed or drawn in an app enough for a fire permission (Code art. III.3-28)?
7. From which paper does the 45-day appeal run when a Flemish supervisor's order is ratified later?
8. Art. 30 of the PC 124 agreement: must a site be both small and short? The joint committee or Constructiv can answer.
