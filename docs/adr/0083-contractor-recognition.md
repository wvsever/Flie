# ADR 0083 — Contractor recognition and the chain on a public works contract

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it holds company and project data, blocks nothing and sends nothing. The owner accepted the ticket on 6 December 2026. Register entry: [D-2bbd86f5-66fd-4be8-a2a2-49d5a20fc1f1](../decisions-details.md#d-2bbd86f5-66fd-4be8-a2a2-49d5a20fc1f1). Built locally with synthetic data; nothing is deployed.

## Context

[BC31](../belgian-construction-plan.md#ticket-bc31) asks Flie to compare the company's recognitions with what a public contract needs, and to look at its subcontracting chain. [ADR 0082](0082-public-works-contracts.md) marks a project as a public works contract; the chain ([ADR 0030](0030-project-chain.md)) and the recognition document of a subcontractor ([ADR 0031](0031-subcontractor-dossier.md)) already exist. The texts are summarised under [legal sources](../legal-sources.md#contractor-recognition-amounts-and-classes-royal-decree-of-26-september-1991).

## Decision

- **The company's recognitions** (`company_recognitions`, migration 0117) are typed by administrators under **Settings → Contractor recognitions**: category or subcategory from the list of the royal decree of 26 September 1991, art. 4, class 1 to 8, register number, and for a provisional one its last day. One line per category; correcting is removing and recording again.
- **The contract names its category.** The office copies it from the contract documents into the public works contract. Flie decides no category.
- **Two amounts, two rules.** Whether a recognition is needed looks at the estimated value (Act of 20 March 1991, art. 3; decree, art. 2); without one, the contract value stands in. The class looks at the contract value (decree, art. 3, §§ 2 and 4).
- **Class amounts from 1 June 2024.** For a contract tendered or ordered earlier the page says it does not know the amounts.
- **What one recognition brings for another** follows art. 5, §§ 2 to 5: D brings D1, and E and G with three classes less; a provisional one brings nothing else.
- **The extension of a provisional recognition** is asked three months before its last day (art. 14, § 6). The settings page shows that day from a month before.
- **Subcontractors.** Each shows its level under the main contractor and the recognition recorded in its dossier, matched on the company number, or *not recorded*. No class is judged for them, because the category of their share is not known.
- **Depth.** More than three levels for a category or two for a subcategory shows a note with both exceptions of the royal decree of 14 January 2013, art. 12/3, § 2. The page says the limit is for a fraud-sensitive sector and a contracting authority.
- **A list to print** names every subcontractor, its number, level and who hired it. Contact details and legal representatives stay blank to fill in by hand, so Flie stores no new personal data.

## Consequences

One comparison the office made by hand is now on the page. Not in this slice: a supervisor's view, a reminder on the overview or by e-mail, the cap on works a company runs at the same time (art. 3, § 3), temporary partnerships, and equivalence shown without a recognition (Act, art. 3, § 1, 2°).

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Reading the official list.** The ticket excludes it, and no interface to it is recorded.
- **Storing contacts and representatives.** They are personal data that no other part of Flie needs.
- **Parsing the class from the dossier's free text.** A wrong reading would look like a checked fact.

## Amendment, 23 December 2026: the supervisor's view and the Overview's reminder

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Both parts are named in the ticket the owner accepted on 6 December 2026, which says a supervisor sees no amounts and a worker sees nothing. No migration.

- **For a site's supervisors.** The site page's **Public works contract** card lists the project's subcontractors: name, level, and whether a recognition is recorded, ended or not recorded in their dossier today. A company below the levels allowed for the contract's category shows the same note as for the office. The card asks the supervisor to tell the office when another company is working there.
- **What stays with administrators:** company numbers, amounts, the document's category, class and reference, who hired whom, and the class the contract needs, because it follows from the value.
- **Personal data.** A subcontractor can be a sole trader, so its name can be personal data. Until now only administrators saw the chain. The supervisor sees it for a site they supervise today, on a public works contract only; another site is not found and a worker is refused.
- **On the Overview,** administrators see a provisional recognition whose extension must be asked soon, from a month before the last day to ask (art. 14, § 6), and one that has ended. Nothing is e-mailed.

Still not built: the cap on works run at the same time, temporary partnerships, equivalence without a recognition, and a reminder by e-mail.

## Amendment, 23 December 2026: works at the same time

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Worked out in the browser from what administrators already see; no migration and nothing stored.

- **The limit.** Art. 3, § 3 of the royal decree of 26 September 1991 sets, per class, the most works without VAT one contractor may carry out at the same time when a contract is awarded: public and private, in Belgium and abroad. The page uses the amounts from 1 June 2024 and the class held for the contract's category.
- **The sum** adds the recorded contract values of the company's active projects and says how many it counted and how many have no value. Above the limit it says so; it does not block.
- **A rough sum, and the page says it.** Flie does not know how much of each project is still to be carried out, works outside Flie, or the company's share in a temporary partnership. An active project can also be one that is not yet awarded.
- **Not shown** without a class for the category, for a contract ordered before 1 June 2024, or below the recognition threshold.
- **The exemption** an authority can ask for when the limit is exceeded (the decree's derogation procedure) is not explained on the page (built since: see the amendment of 27 December 2026).

Still not built: temporary partnerships and equivalence without a recognition. The weekly office e-mail has counted recognitions that end since [ADR 0137](0137-office-registers.md).

## Amendment, 27 December 2026: asking for an exemption

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Text on the page only: no migration, nothing stored or sent.

- **When it shows.** Only when no recorded recognition covers the class needed, or when the sum of works is above the limit; each names its own cases. It stays folded.
- **The cases** are those of art. 17 of the royal decree of 26 September 1991: too little competition, always so below six recognised companies; craft restoration of heritage; no regular tender by a sufficiently recognised contractor; and a contract that takes the contractor above the limit for works at the same time.
- **The request goes with the tender** (art. 17, last paragraphs), and who decides follows art. 21 of the Act of 20 March 1991. The page says so because it is too late once the tender is in.
- **Not on the page:** the separate rule for Proximus. An AI reading of the saved texts; no lawyer checked it.

Evidence: [EV-c81c234b-36e0-4e63-a65a-a1a697a1d120](../evidence/ev-c81c234b-36e0-4e63-a65a-a1a697a1d120.md).

## Amendment, 27 December 2026: a temporary partnership

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Text on the page only: no migration, nothing stored or sent.

- **When it shows.** Only when no recorded recognition covers the class needed, folded, before the text about an exemption.
- **What the Act of 20 March 1991, art. 11 says.** A partnership may do the works when one partner has the class and category needed and the others meet art. 4, § 1, 1° to 4° and 7°. Two partners of the same class and category count as one class higher, except from the lowest class. The page names that second way only when the class recorded is exactly one below the class needed and is not class 1.
- **Works at the same time** now say that only the company's own share in a partnership counts (royal decree of 26 September 1991, art. 3, § 3). Flie still counts the whole recorded value, because it does not know the share.
- Flie does not look for partners and records none.

Still not built: equivalence without a recognition, and the share in a partnership.

Evidence: [EV-391eb0a4-b869-494c-a176-6a4222491fc6](../evidence/ev-391eb0a4-b869-494c-a176-6a4222491fc6.md).

## Amendment, 28 December 2026: the company's own share

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Migration 0300.

- **One more fact on the public contract:** the company's share in a temporary partnership, as a percentage of the project's recorded contract value. It is optional; without it the whole value counts, as before.
- **Works at the same time** count only that share (royal decree of 26 September 1991, art. 3, § 3), and the page says for how many projects it did so. The class needed and the guarantee still follow the whole contract.
- **Only on a project marked public.** The decree also counts private works; a private partnership's share cannot be recorded, so its whole value counts and the sum can be too high.
- **The partners are not recorded**, only the share. Administrators alone read it; a supervisor's site page does not receive it.
- The office must record the partnership's whole contract value on the project. If it recorded only its own part, it leaves the share empty.

Still not built: equivalence without a recognition.

Evidence: [EV-386d30af-464c-4d05-8cfa-b6baa6b74ca3](../evidence/ev-386d30af-464c-4d05-8cfa-b6baa6b74ca3.md).

## Amendment, 28 December 2026: what a class asks, and proving it without the recognition

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Text on the page only: no migration, nothing stored or sent.

- **What a class asks** stands folded under the chosen category and class on the recognitions page, and on a public contract whose class is too low: own equity, turnover, references, and workers and managers (royal decree of 26 September 1991, arts. 10 and 11). Works in a subcategory count from 30% less, and some categories ask fewer workers. The lowest class asks only the general conditions (Act of 20 March 1991, art. 8, § 2).
- **U, V and D23** may be lower still (art. 12). The page says so in words and does not work the amounts out, because the text does not say how the reductions combine.
- **Without the recognition** a contractor can prove to the authority that it meets the conditions (Act, arts. 3 to 6). The contract can then be concluded only after the regional government has decided so. The page says this on a contract only.
- Flie holds none of these figures about the company and judges nothing.

An AI reading of the saved texts; no lawyer checked it. Of the points this ADR listed as not built, none is left.

Evidence: [EV-45c15f5c-bbf9-4da5-884c-5fc661abdd62](../evidence/ev-45c15f5c-bbf9-4da5-884c-5fc661abdd62.md).
