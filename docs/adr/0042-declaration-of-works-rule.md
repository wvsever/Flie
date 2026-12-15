# ADR 0042 — Declaration of works: the first validated rule

Status: proposed on 3 December 2026 for the next slice of tickets [BC1](../belgian-construction-plan.md#ticket-bc1) and [BC2](../belgian-construction-plan.md#ticket-bc2), accepted by the project owner the same day, and built locally with synthetic data, with the [amendment](#amendment-built-3-december-2026) below. It has not been checked by a specialist, which the release gate still requires. Register entry: [D-74173963-02d4-4a0b-adfe-f83b3eda837c](../decisions-details.md#d-74173963-02d4-4a0b-adfe-f83b3eda837c).

## Context

The compliance engine ([ADR 0025](0025-compliance-engine.md)) lists the declaration of works (*aangifte van werken*) as an unvalidated rule, so it is always **unknown** with "check with your adviser". The reason was that the register recorded RSZ's thresholds but not the legal instrument or the date they apply from.

Both are now recorded in [REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](../regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819), read in the texts listed in [legal sources](../legal-sources.md#the-declaration-threshold):

- **The duty:** art. 30bis, § 7, of the Act of 27 June 1969. Before the works start, the contractor engaged by the principal gives RSZ the information to assess the works and identify the principal and every subcontractor, then the start and end dates, later subcontractors and withdrawn ones. A subcontractor who engages another must tell the contractor in writing first.
- **Who counts as the contractor:** also a contractor who is its own principal and sells afterwards, and one who does such works for its own account (§ 7).
- **The scope:** works in immovable property as defined for VAT and the delivery of ready-mixed concrete, minus a list of agricultural and forestry activities (§ 1, 1°, a); for §§ 7 to 9 also the other works that need a prior notice under the Welfare Act (§ 1, 1°, b).
- **The exemptions:** art. 31 of the royal decree of 27 December 2007, as amended by the royal decree of 21 December 2013, art. 3, from 1 January 2014. No declaration by a contractor without a subcontractor for works entrusted to it below €30,000 excluding VAT, nor by one with one single subcontractor below €5,000. With two or more there is no exemption (§ 9 allows none), and none applies to the works of § 1, 1°, b), that need a prior notice (§ 9, third paragraph).
- **Private customers:** art. 30bis does not apply to a natural person who orders works only for private purposes (§ 10). As built, this exempts that principal only, not the contractor's declaration; see the [amendment](#amendment-built-3-december-2026).
- **Catena:** RSZ replaces the online service on 1 April 2027 and states that the legal conditions do not change.

The facts the rule needs are mostly stored already:

- **Contract value excluding VAT:** the project's (ADR 0025, second amendment).
- **The company's place in the chain:** the project's contract role, main contractor or subcontractor.
- **Who the company hired:** each project's chain of companies ([ADR 0030](0030-project-chain.md)), with each party's start and end dates and the declaration status a person recorded per contract.

One fact is not stored where the rule needs it: a site's activity is read today from the declaration of works recorded for that site, so a site without one has no activity.

## Decision

- **Version 2 of `declaration-of-works`.** A validated version citing art. 30bis, §§ 1, 7, 9 and 10, and art. 31 of the royal decree of 27 December 2007 as amended. Its `validFrom` is the day the version ships; version 1 ends that day. An evaluation kept for a day from then on goes stale, because another version decides that day; earlier days stay as version 1 decided them, unknown, and evaluations kept for them do not change. The rule does not reach back to 2014: the exemptions were checked against 2014 to 2026 texts only for the current wording.
- **Who has a duty.**
  - **Main contractor:** "declare the works before they start" (new next action `declare-works-before-start`, timing `before-works-start`).
  - **Subcontractor:** "tell your contractor in writing before you engage a subcontractor" (`inform-contractor-before-subcontracting`), only when the chain shows it engaged one; otherwise not applicable.
  - **Person on site:** no duty.
- **How it decides, for the company on a project** (each line wins over the ones below):
  1. Site activity not recorded: unknown (`activity-unknown`). Site activity is not construction or ready-mixed concrete: unknown (`activity-not-modelled`), not "not applicable". Flie does not model other works the VAT definition covers.
  2. Client recorded as a private person ordering only for private purposes: not applicable (`private-client`).
  3. Contract role not recorded: unknown, with a new next action "record the company's place in the chain".
  4. Subcontractor role: the subcontractor duty above.
  5. Main contractor, counting the subcontractors below the company in the chain:
     - two or more: required;
     - otherwise €30,000 or more: required;
     - otherwise one subcontractor and €5,000 or more: required;
     - otherwise below the exemption amount: not applicable (`below-threshold`) only if the works are recorded as needing no prior notice under the Welfare Act; unknown when that is not recorded.

     "Lager is dan" means an amount of exactly €30,000 or €5,000 is required.
- **Counting subcontractors.** From the project's chain: every subcontractor party below the company's own party whose contract has not ended on the day evaluated. The chain stores an end date per party (`endsOn`), not an ended flag; a party without one has not ended. When no chain is recorded, the project's subcontracting levels (none, one, or two or more) decide only where they are unambiguous: none means zero, and one or more means at least one subcontractor. That is enough from €5,000, where one subcontractor and several both give required. Below €5,000 it stays unknown, because one level may hold several subcontractors and two levels may be one direct subcontractor with one of its own.
  - **When the count stays unknown:** exactly one direct subcontractor with subcontractors of its own. Read narrowly, that is one subcontractor; read as RSZ's table counts the chain, it is two or more. From €5,000 both readings give required. Below €5,000 it stays unknown with "check with your adviser" until the question below is answered.
- **Two new project facts**, each yes, no or not recorded, set by administrators on the project's **Contract and chain**:
  - the client is a private person ordering only for private purposes;
  - the works need a prior notice under the Welfare Act.

  Neither is personal data: the first says nothing about who the client is. Missing stays unknown, as with every fact. The server reads them from the stored project, never from the request, and they join the evaluation inputs and the stale comparison.
- **Evidence stays separate from the duty.** A required declaration stays required after a person records it as declared in the chain. The Obligations card shows the recorded status, reference and day beside it, and a kept evaluation can cite it. Flie never says RSZ accepted a declaration and files nothing; the link to the official service stays, and switches to Catena's address when RSZ publishes it.
- **Frontend first.** The browser shows the reasons, the threshold table and which fact to record next. The server evaluates with the same pure function, and its result is the one that counts, as for the other rules.
- **Tests.**
  - Amounts of €4,999.99, €5,000.00, €29,999.99 and €30,000.00 with zero, one and two subcontractors.
  - A private client, works needing a prior notice and works not recorded either way.
  - The company as subcontractor, with and without its own subcontractor.
  - An ended subcontractor, the narrow-and-wide counting case, no chain with each levels value, and a missing role or value.
  - A day before version 2, and a kept evaluation going stale on a changed fact or version.
  - API tests that a supervisor sees only supervised sites and a worker is refused.

## Update: version 3 follows the company's choice (6 December 2026)

What "one single subcontractor" counts is now a company choice ([ADR 0045](0045-company-choices.md)): every level by default, the careful reading of art. 30bis, § 1, 4°, or direct subcontractors only. Version 3, from 6 December 2026, decides one direct subcontractor with its own below €5,000 by that choice instead of keeping it unknown; version 2 keeps the days before. The open point below is answered per company until RSZ answers.

## Open points

- **What "één enkel onderaannemer" counts.** The contractor's direct subcontractors or every subcontractor in the chain ([Q-411eada9-d388-4d58-9c13-15f98b6c0d40](../open-questions-details.md#q-411eada9-d388-4d58-9c13-15f98b6c0d40)). To be asked of RSZ ([question 14](../questions-for-rsz.md#declaration-of-works)) and kept unknown until answered.
- **A subcontractor whose contract ended.** Settled by the [AI review amendment](#amendment-ai-review-3-december-2026): it keeps counting.
- **Works of § 1, 1°, a), that also need a prior notice.** § 9, third paragraph, names the works of § 1, 1°, b), the other works that need a prior notice. Whether construction works that need one also lose the exemption is not said in the text. The rule treats every recorded prior notice as ending the exemption until a specialist confirms. The prior-notice criteria themselves are in arts. 45 and 26 of the royal decree of 25 January 2001, read on 3 December 2026 ([legal sources](../legal-sources.md#the-prior-notice-for-construction-sites)); a person still records the answer.
- **Where a site's activity is recorded** when it has no declaration of works yet. Until that is settled, such a site stays unknown under line 1.
- **Works beyond construction and ready-mixed concrete** that the VAT definition covers, and the works needing a prior notice, are recorded by a person, not derived. Their legal list is not modelled.
- **Own-account and builder-seller contractors** record themselves as main contractor; Flie adds no separate role.
- **The 5% sum and its reduction** (art. 30bis, § 8; art. 29 of the 2007 decree) are not shown as amounts.
- **Specialist validation.** The table and the counting must be checked by a social secretariat or labour lawyer with real cases before a company relies on them, as every rule's release gate requires.

## Consequences

- **Migration:** two nullable columns on `projects`.
- **Code:** one rule version, three next actions, one timing and the new reasons, such as `private-client`, in the catalogue.
- **Screens:** the two facts on **Contract and chain**, and reasons on the Obligations card, in English, Dutch and French.
- **Demo data:** one project of each case (required, below threshold, unknown count).
- **Tests:** as listed above.

The ready-to-start check (BC11) today skips the declaration of works per site and notes it once on the page as unvalidated. Changing that, to list it as a gap where version 2 says required and the chain records it as not declared yet, is left to a BC11 amendment.

Not in this decision:

- deadlines beyond "before the works start";
- a Catena adapter;
- the subcontracting ban (Act of 15 May 2024);
- withholding amounts ([ADR 0041](0041-counterparty-withholding-checks.md)).

## Amendment: built, 3 December 2026

Built as decided above, with these differences. Each one keeps a result unknown or required where the proposal would have given a less careful answer.

- **No private-client fact.** § 10 reads "Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren". It names the principal, not the contractor. RSZ's [declaration of works FAQ](https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/faq.htm), read on 3 December 2026, says such works "moeten eveneens gemeld worden door de aannemer": the contractor declares them and marks the principal as a private person, who owes no withholding. So decision line 2 is left out, and only one new fact is stored: **the works need a prior notice under the Welfare Act** (migration 0056, `projects.prior_notice`, yes, no or not recorded).
- **How the count is held.** The server reduces the chain to one of four values for the day: none, one, several (two or more direct subcontractors) or unclear (one direct subcontractor with its own, or only the project's levels recorded). Only the reduced value is kept with a kept evaluation, and a record kept before this version has none and is not compared on it.
- **Reasons and next actions.**
  - Required: `threshold-reached`, `several-subcontractors`, `prior-notice-works` and, for a subcontractor, `engaged-subcontractor`.
  - Not applicable: `below-threshold`, `no-subcontractor`.
  - Unknown: `activity-unknown`, `activity-not-modelled`, `contract-role-unknown`, `contract-value-unknown`, `subcontractors-unknown`, `subcontractor-count-unclear` and `prior-notice-unknown`.
  - Next actions: `declare-works-before-start` (timing `before-works-start`), `inform-contractor-before-subcontracting` (no timing recorded) and `record-contract-and-chain`, which links an administrator to **Sites**. An unclear count asks the adviser.
- **A value is needed only below €30,000.** Two or more subcontractors give required without a value, and €30,000 or more gives required without a count.
- **Version dates.** Version 2 decides from 3 December 2026; version 1 now ends that day.
- **Demo data.** The demo company shows two required cases: the Bruges house above €30,000 and the flats with two subcontractors in its chain. The other sites stay unknown for their own reasons: no declaration of works recorded, or cleaning, which this rule does not model. The [demo guide](../demo-guide.md) shows how to reach the below-threshold and unclear-count cases by changing the house's contract and chain.
- **Ready-to-start (BC11)** still skips the declaration of works; its note on the page now points to the Obligations page instead of saying the law is not recorded.

## Amendment: AI review, 3 December 2026

The project owner has no human adviser, so a second AI model reviewed the rule against the legal texts without seeing this design's reasoning. That review is a second reading, **not legal validation**. Each finding below was checked against the texts before anything changed, and every change makes Flie say "required" or "unknown" more often, never "not applicable".

- **An ended subcontractor keeps counting.** § 9 limits the exemption to works "waarvoor geen beroep is gedaan op een onderaannemer". RSZ's [FAQ](https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/faq.htm) says that when an exemption condition no longer holds during the works, the contractor must "alsnog de werken melden". The count now includes every subcontractor below the company in the chain, whatever its dates. This replaces the counting rule of the decision and of the built amendment.
- **The chain and the project must agree on the company's role.** Where the chain records the company, its role there is used. When it differs from the project's recorded role, or the company sits in the chain as the client, the rule is unknown (`contract-role-conflict`). A chain that does not record the company leaves the count unknown, instead of falling back to the project's levels.
- **At least 15 calendar days.** The FAQ asks for the declaration "tenminste 15 kalenderdagen voor aanvang van de werken" on a temporary or mobile construction site and for asbestos removal. The timing is now `fifteen-days-before-works-start`, worded as RSZ's request.
  - Correction, 5 December 2026 (law check): no saved text sets 15 days for the declaration of works. The law says only that it is made before the works start (art. 30bis, § 7, of the Act of 27 June 1969; art. 30 of the royal decree of 27 December 2007). The 15 calendar days in law belong to the prior notice (royal decree of 25 January 2001, art. 46) and the asbestos notification (Welfare at Work Code, art. VI.3-27, § 2). This timing therefore rests on RSZ's FAQ only, and Flie must word it as RSZ's request, not as the law.
- **What the contract value means.** The FAQ: "Het bedrag van de werken is de som van de bedragen van de contracten op de werkplaats", and for open-ended works the yearly amount. **Contract and chain** now says so under the value and warns against splitting one job over several projects. Flie does not add up several projects on one site.
- **What a prior notice means.** The field now explains the criteria of arts. 45 and 26 of the royal decree of 25 January 2001 and includes asbestos removal, which RSZ says must be mentioned in the declaration.

Recorded, not changed:

- **The literal reading of § 1, 1°, b)** ("de andere werken") may leave construction works with a prior notice inside the exemption. Welfare Act art. 6ter calls the 30bis declaration itself the "voorafgaande aangifte". The rule keeps treating a recorded prior notice as ending the exemption, which can only say "required" more often.
- **"Eén enkel onderaannemer":** § 1, 4°, defines a subcontractor "hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook", which leans to counting the whole chain. The case stays unknown.
- **Lot contractors and partnerships.** Several contractors hired separately by one principal each declare (§ 7). RSZ says a partnership's partners are declared as its subcontractors, and subcontractors without staff count. A company that records itself as a lot contractor's subcontractor gets a wrong answer; the guide on **Contract and chain** does not prompt for this yet.
- **Own-account and builder-seller contractors.** Art. 31 exempts works "die aan hen zijn toevertrouwd"; nothing is entrusted to them, so the thresholds may not apply. They should not rely on a "not applicable".
- **`validated`** means the instrument and its date are recorded (ADR 0025). It does not mean a specialist checked the rule; the release notes must say so.

## Amendment: the chain decides the role (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data. Follows the owner's rule that legal rules advise and reuse what Flie holds ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).

The AI review above made the rule unknown (`contract-role-conflict`) when the chain marks the company with another role than the project's own field. That asked the office to keep two records of one fact in step, and the project's field is now hidden once the chain marks the company ([ADR 0030 amendment](0030-project-chain.md#amendment-one-reference-rule-the-chain-decides-and-a-sites-declaration-starts-from-it-4-december-2026)), so the conflict could not be resolved on the page. Changed:

- **Where the chain marks the company, its role there is the company's role.** The server no longer reads the project's role field then: the evaluation's `contractRole` input is empty and `chainRole` decides. Only where no chain marks the company does the project's role speak, as before. The rule's code and version are unchanged; what changed is which stored fact feeds it, so a record kept with both roles goes stale and can be kept again.
- **What stays unknown.** A chain that marks the company as the client still leaves the rule unknown under `contract-role-conflict`, now worded as that case: the declaration is a contractor's duty, and the chain may be wrong. A chain that does not mark the company still leaves the subcontractor count unknown.
- **What it can change.** A project whose field said *subcontractor* while its chain marks the company as main contractor is now evaluated as main contractor, so it can read *required* or *not applicable* where it read *unknown*. The chain is the more detailed record of the two, and the obligations card names its source (*from the chain*).

## Update, 5 December 2026: the Welfare Act's prior notice is art. 6ter

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

The Welfare Act's *voorafgaande aangifte* is art. 6ter (from 1 January 2014): a declaration through the art. 30bis channel whose third paragraph lets the King name the cases where it is required for safety and health; art. 30 of the royal decree of 27 December 2007 refers to its implementing decrees. None was among the texts read. The fact *needs a prior notice* (royal decree of 25 January 2001, art. 45) may therefore not be what art. 30bis § 1, 1°, b) means. The rule's reading stays, because it can only say *required* more often; the specialist question now names art. 6ter ([legal sources](../legal-sources.md#safety-coordination-and-the-post-intervention-file-royal-decree-of-25-january-2001)).

## Update, 5 December 2026 (third reading): the Flemish chain check reuses this rule

A research note. It records facts and changes no decision; nothing here has been validated by a specialist. Accepted as a note by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

Accepted by the project owner on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)) as an AI reading, not legal validation.

The Flemish government decision of 4 September 2026, art. 2, limits construction as a risk sector for Flemish chain liability to works subject to the declaration of art. 30bis, § 7, within the § 9 thresholds, "om de wetgeving zoveel als mogelijk af te stemmen op bestaande verplichtingen" ([legal sources](../legal-sources.md#flemish-chain-liability-read-5-december-2026-third-reading)). The proposed chain check in [BC4](../belgian-construction-plan.md#ticket-bc4) would therefore read this rule's result for a Flemish site rather than ask a new question. Any later change to this rule's thresholds or unknowns changes that check too. The start date of the Flemish written-statement duty is unresolved ([ADR 0031](0031-subcontractor-dossier.md#update-5-december-2026-third-reading-who-is-liable-from-when-and-what-to-keep)).

## Update, 6 December 2026: the owner's reading of the "other works"

Decided by the project owner on 6 December 2026 (checklist item 53, [D-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed](../decisions-details.md#d-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed)), from the [reading of 6 December 2026](../open-questions-analysis-2026-12-06.md#works-covered-by-the-welfare-acts-prior-declaration). Not validated by a specialist; the rule and its versions do not change.

- **What the "other works" are.** The works of art. 30bis, § 1, 1°, b), which never get a threshold (§ 9), are read as the works that need a prior notice under other safety rules, not as a list under art. 6ter, which only enables the King and has no known implementing decree.
- **Who declares them.** For those works the person who owes the notice is treated as the contractor (art. 30bis, § 7, fifth paragraph, c)), for example the employer who owes it.
- **Two confirmed notices.** The saved Welfare at Work Code has two current notice duties: asbestos removal (art. VI.3-27, on the FOD's form since 22 December 2025) and the first use of biological agents of groups 2 to 4 (art. VII.1-77). The five cases of the explanatory memorandum (Chamber DOC 53 3053/001) are its examples ("bijvoorbeeld"), not a list. For hyperbaric work, ionising radiation and hydrogen cyanide no current notice duty was found in the saved Code; that is shown once as unknown, with the next step to ask FOD WASO.
- **The project fact.** "The works need a prior notice" also covers, on the careful side, a site that needs the notice of art. 45 of the royal decree of 25 January 2001; the open point above on works of § 1, 1°, a), stays. The hint under the fact on **Contract and chain** (`projectScope.priorNoticeHint`, in English, Dutch and French) now names the site criteria of the 2001 decree, asbestos removal and the first use of biological agents of groups 2 to 4, and says once that whether other work needs a notice is unknown, with FOD WASO as the place to ask.

## Update, 6 December 2026 (second reading): the own-account exceptions

A research note from an AI reading of the saved texts ([legal analysis, 6 December 2026](../legal-analysis-2026-12-06.md)). It changes no decision and no code; nothing here has been validated by a specialist.

*Who counts as the contractor* in the Context above is incomplete. The Act of 15 May 2024, art. 205 (`subcontracting-act-2024-05-15`), with effect from 1 April 2022 (art. 206), changed art. 30bis, § 7, fifth paragraph, b). The contractor doing such works for its own account now excludes "de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen", and excludes cleaning or maintenance activities in the sense of the royal decree of 9 February 1971 that are also works in immovable property. Checked against the saved copy. The rule has no own-account case, so nothing built changes; the wording of any future own-account note must include both exceptions.

## Rule check, 6 December 2026

A check of the rule against the saved texts, after the owner's instruction that the rules follow the law (D-9250cb00-9bef-487c-ad5d-1c6dd9ae7621). An AI reading, not legal validation.

- **A recorded prior notice below the thresholds: the saved texts do not settle it; the owner's reading stays until the owner decides.** Art. 30bis, § 9, third paragraph, of the Act of 27 June 1969 lifts the exemptions only for "de werken bedoeld in § 1, 1°, b)", the *other* works that need a prior notice; § 1, 1°, b) begins "de andere werken". The explanatory memorandum (Chamber DOC 53 3053/001, now saved and read; not law) counts the works of an art. 45 notice among the works in immovable property of a) (pp. 9 and 10) and describes the third paragraph more widely (p. 11). No saved text settles that construction works with a notice lose the exemption. The rule check proposed showing **unknown** (`prior-notice-works`, next step: ask the adviser) where versions 2 and 3 say required; because that would change the owner's decision [D-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed](../decisions-details.md#d-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed), the code keeps **required** and the question is put to the owner (owner checklist). From the thresholds up the notice changes nothing.
- **Confirmed unchanged.** The duty is due before the works start (art. 30bis, § 7: "Alvorens de werken aan te vatten"; royal decree of 27 December 2007, art. 30); the 15 days stay RSZ's request in the wording, though the timing's code name still reads `fifteen-days-before-works-start`. The exemptions are below €30,000 without a subcontractor and below €5,000 with one single subcontractor, the amount itself required, none with two or more (art. 31, as amended from 1 January 2014; § 9). § 10 exempts the private principal, not the contractor. The subcontractor's written notice before engaging another (§ 7, second paragraph). The ended subcontractor that keeps counting (§ 9, "is gedaan").

*Fable review, 7 December 2026.* The 15 days are in the royal decree of 25 January 2001, arts. 46 and 47, for the art. 45 prior notice only, so the timing is now `before-works-start` (formerly `fifteen-days-before-works-start`). A declaration below its amount has its own reason, `below-declaration-threshold`: art. 31 counts the works entrusted to the company, not the whole site. The prior-notice result stays *required* pending [item 179](../owner-decisions.md); its reason now says this is a careful-side choice ([review](../legal-sources.md#rule-check-review-7-december-2026)).

## Owner decision, 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4)

The owner answered [item 179](../owner-decisions.md): a main contractor's construction works below the exemption amounts whose project records a prior notice read **unknown**, no longer *required*, with the same reason `prior-notice-works` and the next step *ask your adviser*. This replaces the careful-side reading of [D-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed](../decisions-details.md#d-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed) for these works.

- **Why.** Art. 30bis, § 9, third paragraph, of the Act of 27 June 1969 lifts the exemptions only for the works of § 1, 1°, b), "de andere werken"; construction works and the delivery of ready-mixed concrete, the only activities the rule decides, are works of § 1, 1°, a). Only the explanatory memorandum (not law) reads the paragraph more widely, so the saved texts do not settle it.
- **What the reason says.** The texts read do not settle it; they set no charge for declaring, while a contractor that does not declare works it must declare owes 5% of the total amount of the undeclared works excluding VAT (art. 30bis, § 8, first paragraph, checked in the saved copy); the prior notice of the royal decree of 25 January 2001, arts. 45 and 46, is due either way.
- **Other works.** The rule does not model the "other works" of § 1, 1°, b): any other activity stays `activity-not-modelled`, so no *required* branch remains for a prior notice.
- **Versions.** The change applies to versions 2 and 3 in place, as the rule check's rewording did: it removes a *required* answer and adds no duty. A record kept before it keeps the result it was kept with.
- **Unchanged.** A prior notice not recorded stays `prior-notice-unknown`; from the amounts up, or with two or more subcontractors, the notice changes nothing.
