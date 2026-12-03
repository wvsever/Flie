# ADR 0042 — Declaration of works: the first validated rule

Status: proposed on 3 December 2026 for the next slice of tickets [BC1](../belgian-construction-plan.md#ticket-bc1) and [BC2](../belgian-construction-plan.md#ticket-bc2); awaiting the project owner's acceptance. Nothing is built. Register entry: [D-74173963-02d4-4a0b-adfe-f83b3eda837c](../decisions-details.md#d-74173963-02d4-4a0b-adfe-f83b3eda837c).

## Context

The compliance engine ([ADR 0025](0025-compliance-engine.md)) lists the declaration of works (*aangifte van werken*) as an unvalidated rule, so it is always **unknown** with "check with your adviser". The reason was that the register recorded RSZ's thresholds but not the legal instrument or the date they apply from.

Both are now recorded in [REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](../regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819), read in the texts listed in [legal sources](../legal-sources.md#the-declaration-threshold):

- **The duty:** art. 30bis, § 7, of the Act of 27 June 1969. Before the works start, the contractor engaged by the principal gives RSZ the information to assess the works and identify the principal and every subcontractor, then the start and end dates, later subcontractors and withdrawn ones. A subcontractor who engages another must tell the contractor in writing first.
- **Who counts as the contractor:** also a contractor who is its own principal and sells afterwards, and one who does such works for its own account (§ 7).
- **The scope:** works in immovable property as defined for VAT and the delivery of ready-mixed concrete (§ 1, 1°, a); for §§ 7 to 9 also works that need a prior notice under the Welfare Act (§ 1, 1°, b).
- **The exemptions:** art. 31 of the royal decree of 27 December 2007, as amended by the royal decree of 21 December 2013, art. 3, from 1 January 2014. No declaration by a contractor without a subcontractor for works entrusted to it below €30,000 excluding VAT, nor by one with one single subcontractor below €5,000. With two or more there is no exemption (§ 9 allows none), and none applies to works that need a prior notice (§ 9).
- **Private customers:** art. 30bis does not apply to a natural person who orders works only for private purposes (§ 10).
- **Catena:** RSZ replaces the online service on 1 April 2027 and states that the legal conditions do not change.

The facts the rule needs are mostly stored already:

- **Contract value excluding VAT:** the project's (ADR 0025, second amendment).
- **The company's place in the chain:** the project's contract role, main contractor or subcontractor.
- **Who the company hired:** each project's chain of companies ([ADR 0030](0030-project-chain.md)), with the declaration status a person recorded per contract.

## Decision

- **Version 2 of `declaration-of-works`.** A validated version citing art. 30bis, §§ 1, 7, 9 and 10, and art. 31 of the royal decree of 27 December 2007 as amended. Its `validFrom` is the day the version ships; version 1 ends that day. Kept evaluations under version 1 go stale, and earlier days stay as version 1 decided them, unknown. The rule does not reach back to 2014: the exemptions were checked against 2014 to 2026 texts only for the current wording.
- **Who has a duty.**
  - **Main contractor:** "declare the works before they start" (new next action `declare-works-before-start`, timing `before-works-start`).
  - **Subcontractor:** "tell your contractor in writing before you engage a subcontractor" (`inform-contractor-before-subcontracting`), only when the chain shows it engaged one; otherwise not applicable.
  - **Person on site:** no duty.
- **How it decides, for the company on a project** (each line wins over the ones below):
  1. Site activity is not construction or ready-mixed concrete: unknown (`activity-not-modelled`), not "not applicable". Flie does not model other works the VAT definition covers.
  2. Client recorded as a private person ordering only for private purposes: not applicable (`private-client`).
  3. Contract role not recorded: unknown, next action "record the company's place in the chain".
  4. Subcontractor role: the subcontractor duty above.
  5. Main contractor, counting the subcontractors below the company in the chain:
     - two or more: required;
     - otherwise €30,000 or more: required;
     - otherwise one subcontractor and €5,000 or more: required;
     - otherwise below the exemption amount: not applicable (`below-threshold`) only if the works are recorded as needing no prior notice under the Welfare Act; unknown when that is not recorded.

     "Lager is dan" means an amount of exactly €30,000 or €5,000 is required.
- **Counting subcontractors.** From the project's chain: every subcontractor party below the company's own party, not ended. When no chain is recorded, the project's subcontracting levels decide only where they are unambiguous: none means zero, and two or more levels means at least two subcontractors. One level without a chain is unknown, because one level may hold several subcontractors.
  - **When the count stays unknown:** exactly one direct subcontractor with subcontractors of its own. Read narrowly, that is one subcontractor; read as RSZ's table counts the chain, it is two or more. Below €30,000 it stays unknown with "check with your adviser" until the question below is answered.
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

## Open points

- **What "één enkel onderaannemer" counts.** The contractor's direct subcontractors or every subcontractor in the chain. To be asked of RSZ ([questions for RSZ](../questions-for-rsz.md)) and kept unknown until answered.
- **Works beyond construction and ready-mixed concrete** that the VAT definition covers, and the works needing a prior notice, are recorded by a person, not derived. Their legal list is not modelled.
- **Own-account and builder-seller contractors** record themselves as main contractor; Flie adds no separate role.
- **The 5% sum and its reduction** (art. 30bis, § 8; art. 30 ff. of the 2007 decree) are not shown as amounts.
- **Specialist validation.** The table and the counting must be checked by a social secretariat or labour lawyer with real cases before a company relies on them, as every rule's release gate requires.

## Consequences

- **Migration:** two nullable columns on `projects`.
- **Code:** one rule version, two next actions and one timing in the catalogue.
- **Screens:** the two facts on **Contract and chain**, and reasons on the Obligations card, in English, Dutch and French.
- **Demo data:** one project of each case (required, below threshold, unknown count).
- **Tests:** as listed above.

The ready-to-start check (BC11) today skips the declaration of works per site and notes it once on the page as unvalidated. Changing that, to list it as a gap where version 2 says required and the chain records it as not declared yet, is left to a BC11 amendment.

Not in this decision:

- deadlines beyond "before the works start";
- a Catena adapter;
- the subcontracting ban (Act of 15 May 2024);
- withholding amounts ([ADR 0041](0041-counterparty-withholding-checks.md)).
