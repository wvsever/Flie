# ADR 0069 — Ground works: the KLIP plans note and the Walloon 24-hour notice (BC27)

Status: **accepted by the project owner on 16 December 2026** ([D-6b0ae46c-f56d-497e-996a-5f12097b712d](../decisions-details.md#d-6b0ae46c-f56d-497e-996a-5f12097b712d); for ADR 0064, Part A only; Part B stays behind its gate). Earlier: proposed by the agent on 15 December 2026 for ticket [BC27](../belgian-construction-plan.md#ticket-bc27). **Built locally on 16 December 2026** (see *Built*), with synthetic data; nothing deployed, no migration. It was owner checklist item 192 ([owner decisions](../owner-decisions.md#4-older-designs-still-marked-proposed)). When proposed, the agent did not accept it itself under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), for two reasons. First, [D-9adaa761-e128-4acb-9d71-4ce982a5802a](../decisions-details.md#d-9adaa761-e128-4acb-9d71-4ce982a5802a) requires each regional rule to have "its own ADR accepted by the owner". Second, the same decision held back the Walloon 24-hour countdown, so proposing a Walloon note would reverse an owner decision (point 4 of D-5976a360). Register: [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](../regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362). Feature: [FEAT-66a7f551-9e76-4549-9673-01c9322f1074](../feature-details.md#feat-66a7f551-9e76-4549-9673-01c9322f1074). It builds on [ADR 0066](0066-ground-works-and-utility-plans.md), BC27's first slice (records only), and on the ready-to-start check of [ADR 0032](0032-ready-to-start-check.md). This is an AI reading of the saved copies. It is not legal advice, and no specialist has validated it.

## Context

ADR 0066 built the records: a work order marked **Mechanical ground works**, the KLIP plan request reference, the request day and the day the plans were received, typed by the office, and findings of an unexpected cable or pipe, recorded offline. It deferred three things. The first is the note "ground works planned, no plans recorded as received", which D-9adaa761 accepts in principle once its legal text and effective date are recorded, under an ADR the owner accepts. The second is the warning for a request made too early. The third is the Walloon 24-hour countdown. D-9adaa761 held back the countdown "because the saved copy is a Dutch translation, not the authentic French", and held back exact penalty wording "because the date art. 17, 3°/1 was inserted into the KLIP decree is unknown".

What the saved texts settle:

- **Flanders: start only after the plans.** KLIP decree of 14 March 2008, art. 11, § 2 (`flemish-klip-decree-2008`, Codex Vlaanderen, article version from 1 January 2016): "Elke persoon die overeenkomstig dit decreet een planaanvraag moet indienen, mag slechts een aanvang nemen met de uitvoering van de desbetreffende grondwerken nadat hij in antwoord op zijn planaanvraag de in paragraaf 1 bedoelde informatie ontvangen heeft."
- **Since when.** The amending decree of 17 January 2014 (`klip-amendment-decree-2014-01-17`, Gazette 10 February 2014) has an art. 8 that replaces only § 1 of art. 11, "gewijzigd bij het decreet van 10 december 2010". Its art. 11 amends art. 17, first paragraph, and changes a word in an existing point 3°/1. So § 2 and 3°/1 both existed before 17 January 2014. The 2014 decree entered into force on 1 January 2016 (`klip-delegation-decree-2014`, art. 2). The decree of 10 December 2010 is not saved, so the day § 2 and 3°/1 were inserted, and the day they entered into force, are unknown. What the copies show is that § 2 has been in force at least since 1 January 2016.
- **Penalty.** Art. 17 in its version from 8 September 2026 (`flemish-enforcement-second-implementation-decree-2026`, art. 17) punishes in 3°/1 whoever must request plans and "die de verplichting uit artikel 11, § 2 miskent" with a level 1 penalty of the Criminal Code, maximum fine €800,000.
- **Terms.** Art. 8: the plan request is made "ten vroegste veertig werkdagen op voorhand", except for force majeure, works done by hand, and works on the requester's own land when nothing has changed since the previous request. Art. 11, § 1: the plans are made available "uiterlijk de zevende werkdag na de indiening van de planaanvraag". Art. 2, 9°: a *werkdag* is a weekday other than Saturday, Sunday and statutory, decretal or regulatory public holidays. No saved text sets how long plans stay valid.
- **Wallonia: tell within 24 hours.** Walloon decree of 30 April 2009 on information, coordination and organisation of sites under, on or above roads and waterways (`walloon-road-works-decree-2009`). The copy is the French text consolidated on Wallex; French is the authentic language of a Walloon decree, and the official publication remains the Moniteur belge. Art. 34, § 1, as amended by the decree of 28 November 2013, says that when the person doing the works finds an installation that no document mentions, or that is not where the documents show, "elle en avise (...) au plus tard dans les 24 heures, le maître de l'ouvrage, le coordinateur-pilote et le bénéficiaire de l'autorisation d'exécution de chantier". Art. 52 puts arts. 29 to 42 into force on 1 April 2018. Art. 46, § 1, 6° fines only the failure of the network operator (the person of art. 8) to establish the position on site and take measures under art. 34. It sets no fine for the 24-hour notice by the person doing the works.

A correction to D-9adaa761's reason: the saved copy of the Walloon decree has always been the French Wallex text. The file has had the same hash (`95ff8cdf…`) and `lang="fr"` since it was saved on 5 December 2026, and its row in [legal sources](../legal-sources.md#sources) says "French". The reason given for holding back the Walloon note does not hold.

What stays unknown: when art. 11, § 2 and art. 17, 3°/1 were inserted (the decree of 10 December 2010 is not saved); how long plans stay valid; the exact wording a level 1 penalty should take in an advice line (art. 17/1 applies the enforcement framework decree, read by no specialist); and whether a company's finding on a Walloon site falls under art. 34 at all. Art. 34 applies to "chantiers" under the decree, which covers works under, on or above roads and waterways, so works on private land may be outside it.

## Options

1. **Keep waiting** (ADR 0066's deferral): nothing changes.
2. **(a) only**: the KLIP note on the ready-to-start check.
3. **(a) and (b)**: the KLIP note and the Walloon notice note on a finding.
4. **(a), (b) and (c)**: also the early-request note on the office's ground-works form.

The agent recommends option 4 with the penalty left out. Each part is one advice line, each refuses nothing, and each rests on a saved text whose effective date is recorded.

## Proposed decision

### (a) Ready-to-start: "Ground works planned, no plans recorded as received"

- **When.** On the ready-to-start check ([ADR 0032](0032-ready-to-start-check.md)) for the day shown, an item appears for each work order that meets all of these: the order is planned that day (`plannedOn`); it is marked as mechanical ground works; its site's region is recorded as Flanders; it has no day for plans received; and it is not accepted or cancelled. Typing a receipt day on the order's ground-works page clears the item.
- **Text.** "Ground works planned, no plans recorded as received. In Flanders, ground works may start only after the KLIP plans are received (KLIP decree, art. 11, § 2, in force at least since 1 January 2016). Not validated by a specialist." It links to the order's ground-works page. It gives no penalty and decides no exemption: one line adds "Works done by hand and force majeure need no plan request (art. 8); Flie does not decide this."
- **Other regions.** A Brussels or Walloon site shows nothing new. A marked order on a site with no recorded region shows an item of the *unknown* kind: "Site region not recorded; in Flanders, ground works start only after the plans are received".
- **Data.** The work order in the API gains an optional `groundPlansReceived` (true when a receipt day is recorded), read from the existing `work_order_ground_works` table. The ready-to-start check, which today reads no work orders, also reads the day's work orders per site (`GET /worksites/{id}/work-orders`, which administrators and supervisors already read) and the sites' regions it already receives with the sites. Everyone who can see a work order can already read its ground-works record (ADR 0066), so nobody learns anything new. No migration and no new endpoint.
- **Who sees it.** Administrators and supervisors, on the check as it stands. Workers' screens do not change.

### (b) Walloon finding: "Notify within 24 hours"

- **When.** On a finding (ADR 0066) on a work order whose site's region is recorded as Wallonia, shown on the ground-works page to administrators and supervisors. Workers' screens do not change: the link a worker sees and the finding form stay as they are.
- **Text.** "Wallonia: the company doing the works tells the client (maître de l'ouvrage), the coordinator-pilot and the holder of the site execution permit at the latest within 24 hours of finding an installation not on the documents or not where they show it (decree of 30 April 2009, art. 34, § 1, in force since 1 April 2018). Applies to sites under, on or above roads and waterways. Not validated by a specialist." It also shows the time Flie received the finding, labelled as such, because the 24 hours run from the discovery, which Flie does not know.
- **No countdown and no "late" state.** The note stays the same before and after 24 hours, and it is not cleared by "whom the office told". That field holds one organisation, while art. 34 names three recipients. Flie does not judge whether all three were told.

### (c) Optional: the early-request note

- On the office's ground-works form, when both the request day and the work order's planned day are known and the request day is more than forty working days before the planned day, counted with art. 2, 9° and the company's recorded public holidays: "Requested more than 40 working days before the planned day; the KLIP decree asks for the request at the earliest 40 working days before (art. 8). Not validated by a specialist." Saving is never refused.

### In every part

- All counting is done in the browser, as pure functions with unit tests. Nothing blocks planning, publishing, starting work, accepting an order or recording time ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). Texts are in English, Dutch and French. Each line carries its source and the label "not validated by a specialist", as D-9adaa761 asks.
- No new personal data. The notes read records ADR 0066 already keeps, and no retention, export or erasure rule changes.

## Acceptance criteria

- A synthetic Flemish work order marked as ground works and planned for tomorrow, with no receipt day, appears on tomorrow's ready-to-start check with the text and source above. Typing a receipt day clears it. The same order on a Brussels site shows nothing new. The plan still publishes and the order can still start.
- A finding on a synthetic Walloon site shows the 24-hour note and the time Flie received it, to an administrator and to the site's supervisor. The assigned worker's screens are unchanged. The note reads the same after 24 hours.
- With (c): a request day 45 working days before the planned day shows the early-request note, a request day 30 working days before shows nothing, and both save.
- A worker of another order and a supervisor of another site still get 404 (ADR 0066). The work order's new field is visible only where the order is.
- Unit tests for each condition and the working-day count; the browser test for the check and the ground-works page is extended; the demo guide shows a Flemish order without plans and a Walloon finding; the first download does not grow.

## Deferred

- Any penalty wording, until a specialist reads art. 17, 3°/1 with art. 17/1.
- A countdown or "late" state for the Walloon notice, and any rule for the Walloon network operator's duties (art. 34, §§ 2 to 5).
- Plan validity: no saved text sets it.
- The help-text line on suspending a KLIP registration, the transport-pipeline records and the gas checklist (ADR 0066, *Deferred*).

## Built

16 December 2026, by the agent, all three parts, locally with synthetic data. No migration and no new endpoint.

- **(a) Ready-to-start.** `GET /ready-check` gains `groundWorks`: the work orders planned that day (`plannedOn`) marked as mechanical ground works and not accepted, in the caller's scope (an administrator every site; a supervisor the sites they supervise that day, from their own assignments), each with its title, site, the site's region and country and `plansReceived`; never the plans day, the KLIP reference or a finding. Workers still get 403. Instead of the browser reading `GET /worksites/{id}/work-orders` per site, as *Data* above proposed, the server adds this to the answer it already scopes: one read, and an order on a site with no shift that day is not missed. A work order in the API also gains `groundPlansReceived`, from `work_order_ground_works`. The check (`ready-check-rules.ts`) gives a gap *ground-plans-missing* on a Flemish site, an unknown *ground-region-unknown* where no region is recorded, and nothing for Brussels, Wallonia or a site outside Belgium; the line links to the order's ground-works page and a site holding such an order is no longer listed as ready. The text is the one above, with the site's name.
- **(b) Walloon note.** The ground-works page gives `workOrder.region` to administrators and the site's supervisor only; the assigned worker's answer has no such field, so their page cannot show it. On a site recorded as in Wallonia, each finding that reached the server shows the note above and "Flie received this finding on …", with no countdown and no late state.
- **(c) Early-request note.** On the office's form, on a site recorded as in Flanders, when the request day is more than forty working days before the order's planned day. Working days are counted after the request day up to and including the planned day (the agent's reading of "veertig werkdagen op voorhand"), leaving out Saturdays, Sundays, Belgium's ten statutory public holidays and the company calendar's public holidays (art. 2, 9°: "wettelijke, decretale of reglementaire feestdagen"). Saving is never refused.
- **Who sees what.** Administrators and supervisors only; workers' screens are unchanged. The texts are in English, Dutch and French, each with its source and "not validated by a specialist"; no penalty wording.
- **Tests.** Rules (`ready-check-rules.spec.ts`, `ground-works-notes.spec.ts`), the check's screen (`ready-check.spec.ts`), API (`ready-check-api.test.ts`, `ground-works-api.test.ts`) and browser (`tests/e2e/ground-works.spec.ts`); results in [EV-377ea40a-f1b0-427b-94b6-542d278b83c4](../test-and-release-evidence-details.md#ev-377ea40a-f1b0-427b-94b6-542d278b83c4). The demo shows (a) at Appartementen Gent tomorrow and (b) at Kantoren Namen ([demo guide](../demo-guide.md)).
- **Cost.** The day's orders are read with one query on `work_orders.planned_on`, which has no index of its own (the existing indexes lead with the site or the assignee); at a small company's volume a scan is cheap, and an index can be added in a later migration if measurements ask for it.

- **Since 23 December 2026** a company can switch note (a) off under **Settings → Company choices** ([ADR 0090](0090-works-near-pipelines.md)). The transport-pipeline records and the gas text are built there too.

## Consequences

- The office sees the commonest KLIP gap the day before and on the day, and a Walloon finding carries its 24-hour duty, without Flie claiming a validated rule or deciding an exemption.
- Each line names its saved text and effective date. What the copies do not show stays out, or is shown as unknown.

## Alternatives considered

- **The agent accepting (a) alone.** D-9adaa761 asks for an ADR accepted by the owner, so the agent may not.
- **A Walloon countdown from the time recorded.** The server's receipt time is not the discovery time, so a countdown would claim more than Flie knows. The plain note avoids that.
- **Citing the penalty now.** Art. 17's level 1 penalty is in force from 8 September 2026, but what it means in practice depends on the enforcement framework decree, which no specialist has read. D-9adaa761 held back exact penalty wording.
- **Showing the KLIP note for every region.** KLIP is Flemish; Brussels and Wallonia have their own systems, which no saved text ties to a rule here.
