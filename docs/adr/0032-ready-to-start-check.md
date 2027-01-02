# ADR 0032 — A ready-to-start check, worked out in the browser

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC11](../belgian-construction-plan.md#ticket-bc11). Implemented locally with synthetic data the same day; see the implementation notes below. Register entry: [D-651b038f-534c-4a7f-9411-3d4cd458559d](../decisions-details.md#d-651b038f-534c-4a7f-9411-3d4cd458559d). The [amendment for a supervisor's view and a count on the Overview](#amendment-a-supervisors-view-and-a-count-on-the-overview-3-december-2026) and the amendment of 4 December 2026 were accepted by the owner on 5 December 2026, and so was the [amendment on the next action for a posted worker without a Limosa reference](#proposed-amendment-next-action-for-a-posted-worker-without-a-limosa-reference-5-december-2026), built locally the same day.

## Context

BC11 asks Flie to show the office, the evening before and on the day, every planned worker and site that is not ready to start, with the gap and the next action, from what is recorded in the installation only. Everything it needs is already stored and already readable by an administrator: the draft plan (`GET /plan`, [ADR 0011](0011-shift-planning.md)), workers with their engagements and posting status (`GET /workers`, [ADR 0005](0005-worksite-access-and-effective-dates.md), [ADR 0031](0031-subcontractor-dossier.md)), the dossier (`GET /dossier`), each site's official registration link (`GET /worksites`, BE2) and each site's evaluated obligations for any day with its recorded declaration (`GET /compliance?date=`, [ADR 0025](0025-compliance-engine.md)).

Two constraints shape the slice. Flie's rule is frontend first: a summary and its warnings belong in the browser, and the server's own checks stay where they are. And the first download is at 299.96 of 300 kB: a new route and menu entry cost about 110 bytes, more than is left.

## Decision

- **Where.** A **Ready to start** section on the **Plan** page, for administrators, closed until opened and read only then, with a choice of **Today** and **Tomorrow** (tomorrow by default, for the evening before). It needs no new route, menu entry, endpoint, table or migration.
- **What it reads.** The draft plan for that day, the people, the dossier, the sites and the obligations evaluated for that day: five requests the page already may make, once per opening or day switch. It says when the draft differs from the published plan.
- **Three kinds of item, each naming what is recorded and what to do next, with a link to the page where it is done:**
  - **Gap**, from the installation's own records: the planned worker is deactivated or has no engagement on that day (*extend the engagement on Workers, or move the shift*); the site has no declaration recorded for that day, so the obligations for it cannot be decided (*record the declaration on the site page*); a rule that is validated in the catalogue makes CIaO required there and the site has no official registration link (*add the link on the site page*); a qualification recorded for the worker ended before that day and no later one with the same name is current (*record the new one in the Dossier, or check with the worker*).
  - **Unknown**, where the project could not validate the rule: how the worker is engaged is not recorded; or the worker is recorded as posted to Belgium with no Limosa declaration or A1 certificate current that day (*ask your adviser whether one applies, and record the reference in the Dossier*); or the catalogue evaluates an obligation for that site as unknown for a reason other than a missing declaration. These are never shown as ready and never as a breach.
  - **Ready**: a planned worker and site with neither. The page lists them by name, so the office sees who was checked.
- **Read from the catalogue, not repeated.** Site items use the evaluations the server returns, with their reasons and next actions; the page adds no rule of its own about what the law requires. The declaration of works itself stays unknown everywhere until its instrument is recorded ([REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](../regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819)); the section says so once, not on every site.
- **What it never says.** That a government declaration, a Limosa notification or a Dimona exists or was accepted. It checks references recorded in Flie, not with any service. A CIAW registration is made in the official service each day and is not recorded in Flie ([ADR 0020](0020-ciaw-signing.md)), so the check cannot see it and does not list it.
- **Who sees it.** Administrators only, like the Plan page and the Dossier. A supervisor or worker sees nothing of it; the server's existing scopes refuse them every request it makes.
- **Filling a gap clears it.** The section reads everything again when reopened or when the day is switched, so a reference recorded meanwhile removes its item.

## Consequences

A component on the Plan page and a pure function that turns the five answers into items, with unit tests for each kind of item, a screen test of the acceptance scenario (three workers planned for tomorrow: one ready, one posted without a Limosa reference, one on a site without a declaration; the first not listed as a gap, the second unknown, the third a gap, and recording the reference clearing it) and a browser test that a supervisor cannot reach it. Screens in English, Dutch and French. Demo data plans that scenario for tomorrow and records the company's own crew as employed in Belgium, so the demo shows meaningful items. No server cost beyond the requests an administrator already makes, all within Cloudflare's free tier.

Not in this slice: Dimona references (not recorded in Flie yet; BC4's remaining work), a supervisor's view of their own sites, a count on the Overview, a notification the evening before, and any rule on posted workers or onward subcontracting.

## Implementation notes (3 December 2026)

Where the build differs in detail from the decision above, as accepted:

- **One more gap.** A planned site that is no longer open (archived, so the day's evaluation does not list it) is a gap of its own: *move the shift or reopen the site*.
- **A missing declaration is said once.** Where the site has no declaration, the catalogue's own *declaration unknown* evaluations are not repeated as unknowns under the gap, and the catalogue's unknowns are listed once per reason per site.
- **What clears an item.** Switching between **Today** and **Tomorrow** reads all five answers again, and so does closing and reopening the section; the page does not watch for changes made elsewhere.
- **The demo.** The company's own crew is recorded as employed in Belgium. On a working day the demo shows a site without a declaration of works, a cleaning site where CIaO is required without its official link and a site waiting for the CIaO start date; from Tuesday to Thursday the posted roofer with no Limosa recorded is an open question.
- **The first download** stays at 299.88 of 300.00 kB: the section, its rules and its messages load with the Plan page.

## Amendment: permits recorded for a site (3 December 2026)

Accepted by the project owner on 3 December 2026 with [ADR 0036](0036-site-permits.md) for BC16's first slice; the decision above is unchanged. The check reads one more answer, the site permits (`GET /site-permits`), and adds one more gap: a planned site where a permit recorded for it ended before the day and no permit of the same kind is valid that day (*extend the permit on the site page, or move the shift*), linking to the site page. A site with no permit recorded, or a kind never recorded for it, gives nothing: the check adds no rule on when a permit is needed. The section still loads with the Plan page, so the first download does not grow.

## Amendment: a supervisor's view and a count on the Overview (3 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data for BC11's second slice. The decision above stays in force for administrators except where this section says otherwise.

**Context.** BC11 asks that a supervisor sees the check for their own scope and that the office sees at a glance whether anything is open. A supervisor could read the sites they supervise today, the obligations evaluated for a day and those sites' permits, but not the plan, the people or the dossier (`GET /plan`, `GET /workers` and `GET /dossier` answer 403). An Overview count for administrators built from the first slice's six requests would cost twelve requests for two days on every visit to Today.

**Decision.**

- **One narrow read, `GET /ready-check?date=`,** for today or tomorrow in the company's time zone only (any other day is 422; workers get 403). It returns what the check reads and nothing more: the shifts planned that day, the planned workers with whether they are active and only the engagements that cover the day (start, end and posting status), their Limosa, A1 and qualification entries with only the kind, the qualification's name and the first and last day (never the reference, country, note or who checked it, and no other kind), the planned sites and those sites' permits, and for BC8's safety gaps ([ADR 0039](0039-safety-qualifications.md)) the planned workers' current safety records with only the kind, the day obtained and the last day (never the issuer, reference or reason for an exemption) and the kinds the company requires at the planned sites. The check is still worked out in the browser with the same rules; the page reads this answer and `GET /compliance?date=`, two requests instead of six.
- **Scope from the server.** An administrator reads the draft for every site, with whether it differs from the published plan, as before. A supervisor reads the **published** plan, the one the crew was told, and only shifts at the sites they supervise on that day according to their own assignments (the same rule as `GET /compliance?date=`). The draft stays the office's: a shift planned but not yet published does not show. Nothing in the request widens the scope; a parameter such as a site or a role is ignored.
- **Where a supervisor sees it.** The same **Ready to start** section, on the **Obligations** page, which supervisors already open and which holds the same day's obligations. It says that it reads the published plan for the sites they supervise. Site items link to the site page; items about a person name the gap and the action without a link, since engagements and the dossier are the office's pages, and the section says once to ask the office.
- **The count on the Overview.** Administrators and supervisors see on **Today**, when anything is open, *Not ready to start yet* with today's and tomorrow's gaps and open questions, each a link that opens the section on that day: on the Plan page for an administrator, on Obligations for a supervisor (`#ready-today` and `#ready`). It makes the same reads as the section for both days, so it shows what the section would show. A failure leaves the count out; the rest of the Overview does not depend on it.
- **Unchanged.** No rule about what the law requires is added; the check still never says that a declaration, Limosa notification or Dimona exists, and checks nothing with a government service. No table or migration.

**Consequences.** A supervisor learns, for the people planned at their own sites, whether how they are engaged is recorded, whether a posted worker has a current Limosa or A1 entry, whether a named qualification has ended, and whether they hold the safety qualifications the company requires at those sites (a supervisor already reads the latter for a site's crew under ADR 0039); the privacy inventory records this. The Overview makes four more requests (two days, two reads each), all small D1 reads within the free tier. The first download does not grow (298.95 kB): the section, its rules and the count load with the pages that show them.

**Not in this slice.** The reminder the evening before: it would need a scheduled job and a way to send it (e-mail or a notification), which is server scheduling this slice does not add; the Overview count is what a supervisor or the office sees when they open Flie. Dimona references remain BC4's remaining work.

## Implementation note: the declaration of works as a validated rule (4 December 2026)

Since [ADR 0042](0042-declaration-of-works-rule.md), the compliance catalogue decides whether the company must declare the works on a site's project. The check followed the first slice in reporting every planned site without a recorded declaration as a gap, which would now contradict that rule for works below the thresholds. A site without a recorded declaration is no longer a gap when the declaration of works is *not applicable* for the company; it stays a gap when the rule answers *required* or *unknown*, or gives no answer. Where no declaration is expected, any other rule that still lacks one is shown as an open question instead of being hidden behind the gap. This changes only which gaps are shown, for administrators and supervisors alike; the check still never states that a declaration exists.

## Amendment: fewer repeated questions (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data. It follows the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that an unclear rule is flagged once with a next step and that Flie must not add to the administrative burden.

- **No posting question about the company's own employees.** `GET /ready-check` now says for each engagement whether its employer is the company itself (`ownCompany`, from the stored employer, for administrators and supervisors alike; it reveals no more than the employer the office already records). The check no longer reports *how this person is engaged is not recorded* for those engagements, so an engagement recorded as unknown before new ones started as domestic ([ADR 0031](0031-subcontractor-dossier.md) amendment of the same day) is not flagged daily either. Workers of other employers keep the question, and a posted worker without a current Limosa or A1 keeps theirs.
- **Installation-wide unknowns are not repeated per site.** An obligation that is not decided because the project has not validated a rule or period, or because the CIaO start date is not set, is the same on every site and every day. The check leaves it out; the Obligations page says it once with its next step ([ADR 0025](0025-compliance-engine.md) amendment of the same day). Unknowns from a site's own facts stay.
- **Only the days with something to say.** The Overview count lists today and tomorrow only when that day has a gap or an open question, so it never shows *Today: 0 gaps and 0 open questions*.
- **Unchanged.** Gaps from the installation's own records, the scope rules, and the rule that the check never blocks planning, publishing or time recording.

## Proposed amendment: next action for a posted worker without a Limosa reference (5 December 2026)

Status: proposed on 5 December 2026 from a reading of the texts in `legal-sources/` and accepted by the project owner the same day; corrected on 5 December 2026 after an AI second reading, and the correction accepted by the owner on 5 December 2026 ([D-f0be888f-bab7-47b0-828a-bc6b86b3f780](../decisions-details.md#d-f0be888f-bab7-47b0-828a-bc6b86b3f780)). Built locally with synthetic data on 5 December 2026; see the [implementation note](#implementation-note-the-limosa-next-action-5-december-2026). Nothing here has been validated by a specialist; see [legal sources](../legal-sources.md#ai-second-reading-5-december-2026).

This is an AI reading of the saved texts, not legal validation. The project owner has no human legal adviser. The texts read are the Programme Act (I) of 27 December 2006, arts. 137 to 141 and 153 to 156 (`programme-act-2006-12-27`, text to 4 June 2024), its royal decree of 20 March 2007 (`limosa-royal-decree-2007-03-20`, text to 10 November 2022) and the Social Penal Code, arts. 182 and 183 (`social-penal-code-2010`). A later change to any of them is unknown.

**What changes.** Only the next action of one open question: a planned worker recorded as *posted to Belgium* with no Limosa declaration current that day. Today it reads *ask your adviser whether one applies, and record the reference in the Dossier*. It stays an open question, never a gap, a breach or a block, and it still clears when a current Limosa reference is recorded. The A1 item keeps its own wording, and an A1 certificate never clears the Limosa question: the check lists each missing document separately (`dossier-rules.ts`).

**The new wording.** Flie does not record whether a person is an employee or self-employed, and it adds no field to ask. So one item covers both, and a note under the list says the rest once.

- **On the item, for a worker of another employer:** *Ask for this person's Limosa receipt before the first day, and record its reference in the Dossier. If no receipt is shown before work starts, your company reports this person's identity data itself.*
- **On the item, where the employer is the company itself (`ownCompany`):** *Your company is this person's employer. Make the Limosa declaration before the work starts, and record its reference in the Dossier.*
- **Once under the list, for an employee:** *This also covers workers of subcontractors further down* (art. 141, "rechtstreeks of via onderaanneming")*. Your report does not replace the employer's declaration.* The last sentence is an inference from arts. 139 and 141 being separate duties, not a quotation.
- **Once under the list, for a self-employed person:** *A self-employed person, or their agent, makes the declaration* (art. 153, "deze of zijn lasthebber")*. Construction and cleaning work are risk sectors, so the same applies, with RSVZ in place of RSZ. For other work Limosa may not apply: check before relying on it.*
- **Once under the list, on exemptions:** *The 8-day exemption for installing delivered goods does not cover construction work. Other exemptions are narrow, for example a technician of a foreign supplier doing an urgent repair on a machine that supplier delivered, staying at most 5 days in a calendar month: check the conditions, then set the engagement to exempt in the Dossier.* (Decree of 20 March 2007, art. 1, 2° and 3°.) The wording, the `ownCompany` item and these notes were accepted by the owner on 5 December 2026 ([D-f7c4af95-289d-4999-aaf3-792c8f543e82](../decisions-details.md#d-f7c4af95-289d-4999-aaf3-792c8f543e82)).

Flie never writes *not required*, and never writes that a declaration exists, was accepted or is in order.

**What the texts say about the duty.**

- **The employer declares** (art. 139): before a posted worker starts, "moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen". A longer posting needs a new declaration "voorafgaand aan het einde van de gemelde duur". Flie already shows the question again when the recorded declaration has ended.
- **The company reports identity data** (art. 141): every person "bij wie of voor wie" posted workers work, "rechtstreeks of via onderaanneming", reports, "voorafgaand aan het begin van de tewerkstelling", "de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs [...] voor te leggen". This is not the employer's declaration. So the wording says *reports this person's identity data* and never suggests that the posting is then in order.
- **What the report holds** (decree, art. 7): the declarant, the posted person and the worker's employer. A company number, or the person's national register or Crossroads Bank number, "volstaat". The report is made in the official service, not in Flie, so Flie asks for none of this.
- **Self-employed** (arts. 153 and 155): the self-employed person declares to RSVZ, and the company has the same reporting duty towards RSVZ. Since 1 January 2019 this covers only self-employed activities "behorende tot de in punt 6° beoogde risicosectoren" (art. 137, 8°).
- **Sanction** (Social Penal Code, art. 183): a company that does not report is punished "met een sanctie van niveau 3", multiplied by the number of persons. Flie shows no amount.
- **The company is never exempt itself** (decree, art. 8): the only person freed from the reporting duty is a natural person, where the work is "voor strikt private doeleinden". A company that plans workers in Flie is not that person.

**Which exemptions exist** (decree, arts. 1 and 2, under art. 138 of the Act). The decree defines "activiteiten in de bouwsector" widely (art. 10): everything on immovable property that aims at "de verwezenlijking, het herstel, het onderhoud, de wijziging of de vernietiging van bouwwerken", including assembly of prefabricated parts, fitting out, renovation, repair, maintenance, painting and cleaning.

- **Initial assembly or first installation of delivered goods, at most eight days** (art. 1, 2° for employees; art. 2, 1° for self-employed). "Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector". The text is unambiguous, so Flie says that this exemption does not cover construction work.
- **Urgent repair or maintenance of a machine by its supplier** (art. 1, 3°; art. 2, 2°): specialised technicians doing "dringende onderhoudswerken of dringende reparatiewerken" on "machines of apparatuur die door hun werkgever geleverd werden" to the Belgian company where the repair takes place, with a stay of "niet meer dan 5 dagen per kalendermaand". The text has no construction exclusion. This is the one exemption a construction office may meet, for example a technician of a foreign machine supplier.
- **Meetings in a limited circle** (art. 1, 5°; art. 2, 4°): at most 60 days a calendar year and 20 consecutive days a meeting. It covers attending a meeting, not work on a site.
- **Self-employed only:** "de zakenlui" whose stay is at most 5 days a calendar month (art. 2, 8°), and company directors attending board or general meetings (art. 2, 9°). The decree does not define "zakenlui". Flie does not treat a planned site worker as one.
- **Not relevant to a site crew:** international transport other than cabotage (art. 1, 1°), scientific congresses (4°), public servants (6°), international institutions (7°), diplomatic staff (8°), sports (9°), artists (10°) and researchers (11°).
- **No yearly declaration in construction** (art. 5): the declaration for up to 12 months, for people who work regularly in Belgium and elsewhere, does "niet voor activiteiten in de bouwsector of in de sector van de uitzendarbeid".

**Can Flie suggest an exemption from what it holds? No.** Flie holds the posting status, the employer, the planned days and the site. Every exemption above turns on facts it does not hold: whether the employer supplied the machine, whether the repair is urgent, whether the person is a specialised technician, how long the stay in Belgium is (a stay is not the same as planned shifts), and whether the task is construction work as art. 10 defines it. Asking for these facts would add questions that no duty of the company needs. So Flie works out no exemption and makes no suggestion per person. It names the repair exemption once, as *may be exempt: check the conditions*, and the office records the outcome with the existing status *exempt according to the adviser* ([ADR 0031](0031-subcontractor-dossier.md)), which a person sets and which ends the question. Flie makes one firm statement, and it narrows an exemption instead of widening one: the assembly exemption does not cover construction work.

**Which risk sectors apply to the self-employed** (decree, art. 3). There are three: construction, meat and cleaning. They are defined by the activity and by the scope of joint committees, not by NACE codes.

- **Construction** (art. 3, 1°): the works listed in art. 20, § 2 of royal decree no. 1 of 29 December 1992 (work in immovable state and the works treated like it, saved as `vat-royal-decree-1-art-20`), "voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen valt". Those provisions are the scope articles of four decrees that set up joint committees: 18 May 1973 (upholstery and woodworking), 4 March 1975 (construction, which art. 4 of the decree calls "het Paritair Comité voor het bouwbedrijf nr. 124"), 5 July 1978, art. 1, § 1, 1), and 13 March 1985, art. 1, 1) (sub-committees for sectors related to metal, machine and electrical construction). The decree gives no committee number for the other three, and those four decrees are not saved, so their exact scope is not read.
- **Cleaning** (art. 3, 3°): the works in art. 1, § 1, fifth paragraph of the royal decree of 9 February 1971. Not saved either.
- **Meat** (art. 3, 2°): not relevant here.

A self-employed person has no joint committee, so the test is whether the activity falls in a committee's scope. Flie cannot decide that. For a person planned on a construction company's site it is likely to be met, so the note says that construction and cleaning work are risk sectors and that the same steps apply through RSVZ. For other work it says *Limosa may not apply: check*, never *not required*.

**Unchanged.** The check adds no rule of its own and reads nothing from a government service. The question is shown once per person per day, to administrators with a link to the Dossier and to supervisors without one. It blocks nothing: planning, publishing and time recording go on. No table, migration or new field.

**Not read, so still unknown.** The four joint-committee decrees and the cleaning decree named above; the official RSZ and RSVZ instructions on how the company makes its own report and what the receipt looks like; any change to the decree after 10 November 2022 or to the Act after 4 June 2024. The wording above names no screen, form or document number of the official service for that reason.

**New in this correction, for the owner to confirm.** The separate wording where the company itself is the employer, and the three notes shown once under the list. The owner accepted the earlier, shorter wording, and accepted this correction on 5 December 2026.

## Implementation note: the Limosa next action (5 December 2026)

Built as the amendment above says, in the browser only: no endpoint, field, table or migration. Where the build adds detail:

- **Two items where two documents are missing.** A posted worker with neither a current Limosa reference nor a current A1 certificate now gives two open questions, one per document, where the first slice gave one naming both; the Overview's count of open questions grows by one for such a worker. The Limosa item has its own code (`limosa-missing`) and wording; the A1 item keeps *ask your adviser whether one applies*. An A1 certificate never clears the Limosa question, and a current Limosa reference, or the status *exempt according to the adviser*, ends it as before.
- **Which wording.** The item uses the wording for the company as employer when the engagement's employer is the company itself (`ownCompany`, already returned by `GET /ready-check`), and the wording for a worker of another employer otherwise.
- **The notes, once under the list, under *About Limosa*.** Only when the list holds a Limosa item. The notes on subcontractors further down and on the self-employed are shown when at least one such item concerns another employer's worker; the note on exemptions whenever there is one. Administrators and supervisors read the same notes; workers read nothing of the check.
- **Bundle.** The words and rules load with the Plan, Obligations and Today pages, never with the first download; the first download stays at 298.95 kB.
- **The demo.** The demo data did not change: from Tuesday to Thursday the roofer posted to Belgium by a subcontractor, with an A1 certificate and no Limosa reference, shows the new next action and the notes.

## Update, 5 December 2026 (second reading): the joint-committee decrees

A research note. It records facts and changes no decision; nothing here has been validated by a specialist.

The four joint-committee decrees and the cleaning decree named above, recorded as not saved, are now saved and read (`joint-committee-pc124-royal-decree-1975`, `joint-committee-royal-decree-1973-05-18`, `joint-committees-royal-decree-1978-07-05`, `joint-subcommittees-royal-decree-1985-03-13`, `joint-committees-royal-decree-1971-02-09`; [legal sources](../legal-sources.md#joint-committee-scopes-royal-decrees-of-4-march-1975-18-may-1973-5-july-1978-13-march-1985-and-9-february-1971)). Their scope articles list trades: building, converting, finishing, maintaining, repairing and demolishing structures, among them heating, sanitary, roofing, insulation, painting, scaffolding and ground works (1975); placing wooden building items (1973, art. 1, 3°); making and placing metal joinery (1978, art. 1, § 1, 1); electrical installation (1985, art. 1, 1); cleaning, which excludes construction work (1971). The note stays as it is: Flie cannot decide whether an activity falls in a scope and never says *not required*. The saved copy of the 1975 decree does not show the number 124.

## Update, 6 December 2026: the RSZ instructions and a proposed check on the company-as-employer wording

A research note from an AI reading of the saved texts ([legal analysis, 6 December 2026](../legal-analysis-2026-12-06.md)). It changes no decision and no code; nothing here has been validated by a specialist.

- **The official channel is now partly known.** The RSZ administrative instructions (`limosa-rsz-instructions-*`, quarter 2026/4, **not law**) name what *Not read, so still unknown* above left open for RSZ. The foreign employer's receipt is the **L-1 document**, which "moet voorafgaand aan elke tewerkstelling aan de Belgische gebruiker worden voorgelegd". If it is not shown, the Belgian client, or its agent, makes a report named "**ontbreken van (het) formulier L-1**" through the social security portal, Limosa section, and gets a receipt at once. RSZ adds that making this report "bevrijdt de Belgische klant van zijn aansprakelijkheid inzake de meldingsplicht"; that is RSZ's statement, not a provision of the Act. What the receipt looks like, and RSVZ's channel for the art. 155 report, are still unknown. The item wording could name the L-1 and the report by these names, cited as RSZ instructions. *Built, see below.*
- **The client's duty is arts. 141 and 155.** Confirmed against the consolidated Act (`programme-act-2006-12-27`): art. 141 for employees (to RSZ), art. 155 for the self-employed (to RSVZ). Art. 152 only amends art. 13ter of the Act of 30 June 1971 and is not the client's duty.
- **Cancellation.** Decree of 20 March 2007, art. 6: if the posting does not take place in the declared period, "moet de aangever zijn melding annuleren". This is the declarant's duty, not the company's; at most a note. The decree sets no deadline.
- **Timing for a worker already at work today.** The company's report is due "voorafgaand aan het begin van de tewerkstelling". For an item on today where the work has already started, the wording *before work starts* stays right, but the office could be told to report without delay. Wording only, never a breach statement. *Built, see below.*
- **The `ownCompany` wording is doubtful.** RSZ describes the declaration as the foreign employer's ("de buitenlandse werkgever") and the scheme as "in principe" for workers not subject to Belgian social security. A Belgian company recorded as the employer of a person posted to Belgium is more likely a recording error, or the rare case of a worker who stays insured abroad. **Proposed:** the `ownCompany` item first asks the office to check that the person really is posted to Belgium (Limosa is for workers who stay insured abroad), and only then says to make the declaration. A frontend wording change; no field, rule or server change.

**Accepted by the agent and built, 6 December 2026** ([D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6)). Frontend wording only, in English, Dutch and French; no endpoint, field or migration.

- **Another employer's worker** (`limosa-missing`): the receipt is named "the L-1 document", and the company's own report is named as the RSZ instructions name it, "ontbreken van formulier L-1" (in English and French with a translation in brackets), made in the social security portal under Limosa. Flie still never says that a declaration exists or that the report frees the client of liability.
- **Today's check:** on the **Today** day of the check the item adds "The report was due before the work began. If work has already started without a receipt, make it at once." Tomorrow's check is unchanged. (Corrected after the [Fable review](../legal-sources.md#fable-review-6-december-2026): the first wording could read as if a late report were on time.)
- **The company as employer** (`ownCompany`): "recorded as posted to Belgium with your company as employer … According to the RSZ, Limosa in principle concerns workers not subject to Belgian social security; the Act covers a person who usually works in, or was recruited in, another country. First check that this person really is posted to Belgium; if so, make the Limosa declaration before the work starts". Corrected after the [Fable review](../legal-sources.md#fable-review-6-december-2026): the first wording, "stays insured abroad", made a condition of what the Act (art. 137, 2°) does not require, and could lead a company to skip a declaration.
- **Tests:** `ready-check.spec.ts` (the new texts, and the today line only on today) and `tests/e2e/ready-check.spec.ts`.

## Note, 6 December 2026 (third reading): the RSZ pages on the client's report

An AI reading of two saved RSZ portal pages (`rsz-client-report-about`, `rsz-client-report-who`), undated information pages and **not law**; they cite no article ([third reading](../legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved); [Limosa: RSZ instructions](../legal-sources.md#limosa-rsz-instructions-and-the-clients-l-1-duty)). It changes no decision and no code.

- **When to ask.** "U moet naar de Limosa-1 meldingsbewijzen vragen vóór aanvang van de activiteiten in België." This matches the item's *before work starts*.
- **When none is shown.** "Als iemand geen Limosa-1 kan voorleggen, moet u dit meteen melden" (report at once), through the online *meldingsplichttoepassing* after asking for a user name and password. This supports the proposed *report without delay* wording above.
- **Keep the company's own receipt.** Each report gives a specific Limosa receipt, and "dit document moet u kunnen tonen aan de inspectiediensten". Proposed, not built: the item could say to keep that receipt and record its reference by hand in the Dossier. Flie files nothing.
- **Self-employed people.** The pages describe one client report for employees and for self-employed people in a risk sector ("bouw, vlees- of schoonmaaksector"). That confirms the note on risk sectors above, adds meat, and partly answers RSVZ's channel, as an RSZ page statement only; no RSVZ text is saved.
- **The `ownCompany` doubt is supported.** The duty is described for workers employed "door een niet-Belgische werkgever". The proposed check-first wording stands.
- **Still unknown:** the data asked, the sanctions, validity and exemptions, which sit on linked pages that are not saved. *Partly answered 6 December 2026 (fifth reading): see the note below.*

## Note, 6 December 2026 (fifth reading): what a Limosa declaration holds and who can be sanctioned

An AI reading of two saved RSZ portal pages, `limosa-client-report-before-you-start` and `limosa-client-report-if-not-reported`, undated information pages and **not law** ([fifth reading](../legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)). It changes no decision and no code.

- **The first page describes the declaration, not the client's report.** Per declaration: up to 20 places of work, up to 10 Belgian clients and up to 10 workers; "maximum 24 maand per melding"; the work schedule; for an employee also the employer's details and a liaison person. For PC 124 it asks whether the employer pays a premium comparable to the loyalty stamps.
- **Who can be sanctioned.** Not declaring can bring criminal or administrative sanctions for the employer (or its agent) and the posted self-employed person. The person for whom the work is done "kan vervolgd worden. Tenminste, als hij het ontbreken van een Limosa-1 niet aan de overheid meldt." The amounts are not on the pages.
- **For the item.** The `limosa-missing` wording stands: Flie still does not say that reporting frees the client. Proposed, not built: when a recorded L-1 period runs longer than 24 months, an advice line "a declaration covers at most 24 months (RSZ page, not law)". This cap is per Limosa declaration and is a different rule from the A1's 24 months under Regulation (EC) No 883/2004, art. 12 ([ADR 0048](0048-crews-abroad.md)); the two are never merged.
- **Still unknown:** the sanction amounts (Social Criminal Code, not saved) and the RSVZ's instructions for self-employed people.

## Note, 7 December 2026: prior notice and coordinator gaps from BC23

Accepted by the agent on 7 December 2026 with the [ADR 0046 amendment of 7 December 2026](0046-site-coordination.md#amendment-figures-from-the-plan-and-the-chain-and-gaps-in-the-ready-to-start-check-7-december-2026), which owns the detail. The check's read also returns the planned sites' prior notice and coordination facts, within the same scope and without the notice's reference, the coordinator's company or a linked person, and the check adds two site gaps: a prior notice that the site page's advice says appears to be needed, and a coordinator that appears to be needed, with none recorded, on a site whose recorded start is that day or earlier, or not recorded. Advice in the office's records only; nothing is blocked.

## Note, 23 December 2026: direct subcontractors in Flanders

While the company's choice is on, `GET /ready-check` also returns `chainChecks` to administrators, and the check adds one open question per direct subcontractor with no day recorded for its statement or documents. The [ADR 0031 amendment](0031-subcontractor-dossier.md#amendment-23-december-2026-the-flemish-chain-check-as-a-company-choice) owns the detail; the owner accepted it.

## Amendment, 24 December 2026: one countdown of the notices before a start

Built from the extension of [BC11](../belgian-construction-plan.md#ticket-bc11) that the owner accepted on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)); the choices below were accepted by the agent.

- **What it reads.** `GET /ready-check` also returns `starts`, to administrators only: the open sites in Belgium with a recorded region and at least one permit, whose first planned day in the draft is after today and at most 60 days ahead, with no shift there before today. The browser works out the terms from the permit dates of [ADR 0036](0036-site-permits.md). No new record type and no migration.
- **Which terms.** Only those already read and recorded in [regional permits and road works](../regulations-details.md): Flanders, entered in GIPOD four weeks before; Brussels, the notice on site and the start letter eight days before; Wallonia, the start letter fifteen days before and the notice before the opening (shown as due the day before). The days are calendar days, which can only be too early, never too late, compared with a count that skips the first day.
- **No applicability is decided.** A planning permit has no kind of its own, so the Brussels and Walloon lines show for a permit of kind *other* and say "if … is a planning permit". The GIPOD line shows for a road closure or signalling permit, or for another kind of permit on which something about GIPOD is recorded, and names the works the four weeks hold for.
- **Late, due or done.** Each line reads "was due by", "due by" or "done on". **Done today** writes today's date on the permit through the existing `PATCH /site-permits/{id}`, with its version check and audit; another day is typed on the site page.
- **Shown for the office only,** on the Plan page's check, also when nobody is planned that day. It is not counted among the gaps and open questions, blocks no planning and sends nothing.
- **What stays where it is.** The phone call to pipeline operators and the Flemish chain check remain items of the same check, because they do not hang on a site's first planned day in the same way. GIPOD's sixty-day project request is not counted down: it depends on facts Flie does not record.
- **Limits.** A site planned further ahead than 60 days, with no region or with no permit recorded, shows nothing. The [BC12](../belgian-construction-plan.md#ticket-bc12) calendar is not used, because none of these terms is in working days.
- **Not validated** by a specialist; the Dutch and French texts need a native speaker's review.

## Amendment, 26 December 2026: no Dimona reference, and an ended work permit

Two more lines for administrators, each only while its company choice is on ([ADR 0202](0202-papers-beside-an-engagement.md)): an own worker without a recorded Dimona reference, and a work permit on file that ended with no later paper recorded. `GET /ready-check` then also returns `dimonaMissing`, `permitRenewals` and the work permits.

## Amendment, 28 December 2026: a health decision that asks for a look

One more line for administrators, only while the company records health decisions ([ADR 0210](0210-fitness-decisions.md)). `GET /ready-check` then also returns `fitnessLook`, worker ids without an outcome.

## Amendment, 2 January 2027: two Limosa hints proposed on 6 December 2026

Accepted by the agent within [BC36](../belgian-construction/bc36.md). Both rest on RSZ portal pages, which are **not law**, read by an AI; no lawyer checked them. No migration, no new record.

- **At most 24 months per declaration** (`limosa-client-report-before-you-start`). In the dossier, a Limosa declaration recorded for longer, or without a last day, names the latest day it can cover and asks to check the receipt. It stays valid in Flie until the day the office recorded: the hint changes no status.
- **Keep your own receipt** (`rsz-client-report-about`). The line about a missing Limosa receipt in the ready-to-start check adds that the company must be able to show the receipt of its own report. Flie records no reference for it.

Evidence: [EV-6af63335-2b0a-42ef-8100-89ac35b833b5](../evidence/ev-6af63335-2b0a-42ef-8100-89ac35b833b5.md).
