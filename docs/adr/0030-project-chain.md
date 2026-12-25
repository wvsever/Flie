# ADR 0030 — The chain of companies on a project, recorded by hand

Status: accepted by the project owner on 3 December 2026 for the first slice of ticket [BC2](../belgian-construction-plan.md#ticket-bc2). Implemented locally with synthetic data. Register entry: [D-9687796e-9dfa-4ce2-beaf-a88a3fe5ac41](../decisions-details.md#d-9687796e-9dfa-4ce2-beaf-a88a3fe5ac41).

## Context

BC2 asks Flie to follow the declaration of works (aangifte van werken, art. 30bis) and its successor Catena from 1 April 2027: who hired whom on a project, for how much, and whether each contract was declared. Today a project records only its contract value, the company's place in the chain and a count of subcontracting levels ([ADR 0025 second amendment](0025-compliance-engine.md#amendment-site-region-and-project-scope-2-december-2026)). The [regulatory register](../regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819) records the thresholds but not the legal instrument or the date they apply from, so the declaration of works must stay unknown in the compliance engine. The [integration register](../government-integrations-details.md#int-6b83ce63-751f-442b-82f9-627a73c3e5a5) says to start with the official link and recorded evidence, and to build a Catena adapter only once authorised.

## Decision

- **The chain, by hand.** An administrator records, per project, the companies in the chain: the client, the main contractor and each subcontractor, with who hired whom. Each party has a name, an optional Belgian company number (10 digits, checked with its mod-97 check digits), its role, the contract value excluding VAT with the party that hired it (optional) and the dates the contract runs. Flie's own company is one of the parties. A party is ended, never deleted while anything refers to it.
- **The declaration, as recorded evidence.** For each contract, a person records what they know: not declared yet, declared (with the declaration reference and the day), or not required according to their adviser (with a one-line reason). Flie never sets it itself and never says a declaration was accepted. A link opens the official online declaration service.
- **What the page works out.** The number of levels below the company follows from the chain. The page shows it beside the project's recorded subcontracting levels and says so when they differ, so the administrator can correct one; the server does not change either.
- **No rule yet.** The declaration of works stays unknown in the compliance engine until its instrument and effective date are recorded. These facts are stored so that the rule, and a Catena adapter, can be added later without asking for them again.
- **Who sees it.** Administrators only, like a project's contract and chain. Supervisors and workers see none of it.
- **Personal data.** A company number is not personal data, but a self-employed person's is, and so is their name. Parties go with their project under ended-record retention, and none is in a worker's data export.

## Consequences

One new table (`project_chain_parties`, migration 0038), where each party's row also holds its contract with the party above it and what is known of that contract's declaration, and a **Chain of companies** section in each active project's row on the Sites page, read only when opened. At most 100 parties per project. The declaration of works can later be evaluated per contract from these facts. Not in this slice: any rule, a Catena or 30bis adapter, deadlines for declarations, the posted-worker dossier (BC4), and withholding checks (BC3).

## Amendment: why a declaration is not required is optional (4 December 2026)

Status: proposed on 4 December 2026 and accepted by the project owner on 5 December 2026. Built locally with synthetic data. It applies the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that legal features advise, never block, and ask only what a duty or the job needs.

A contract marked *not required* no longer needs the reason typed with it: no duty asks Flie for it, and the field is labelled optional. A reason given is kept and shown; without one the line says *Not required.* The declared status still needs its reference and day, which are the declaration's own record. No migration: the column was already nullable.

## Amendment: one reference rule, the chain decides, and a site's declaration starts from it (4 December 2026)

Status: accepted by the project owner on 5 December 2026. Built locally with synthetic data. Follows the owner's rule that legal features reuse what Flie holds instead of asking again ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).

The same facts of a declaration of works could be typed in three places: the project's **Contract and chain** (contract value, the company's role, subcontracting levels), this chain (role, contract values, each contract's declaration reference and day) and a site's **Declaration of works** card (amount, levels, reference, start, nothing filled in). Changed:

- **One rule for a declaration reference.** The chain accepted free text of up to 40 characters and a site's declaration RSZ's 13 characters, digits or letters without I or O, as the CIaO contract records them ([belgium.md](../belgium.md), [open questions analysis](../open-questions-analysis-2026-12-03.md)). Both now apply the 13-character rule, with spaces removed and letters in capitals. The chain checks it only for a contract recorded as declared; a reference stored before this change stays until it is typed again. CIaO has verified a check digit since its release 1.4, but its algorithm is not recorded, so Flie does not check it and the server's refusal is the only one that counts.
- **The chain decides, the project does not ask again.** The decision above showed the chain's levels beside the project's and asked the administrator to correct one when they differed. Instead, once a project has a chain, **Contract and chain** shows the levels it gives and no longer asks for them; once the chain marks the company, it shows the company's role too, and no longer asks for it. Those fields are then not sent, so a value left in them is not changed, and the server does not read it ([ADR 0042 amendment](0042-declaration-of-works-rule.md#amendment-the-chain-decides-the-role-4-december-2026)). The message about differing levels is gone: it no longer names a real conflict. Where the chain does not mark the company, the page says so once and the role is still asked.
- **A site's declaration starts from what Flie holds.** On a site with a project, the **Declaration of works** card fills its empty fields from the project's contract value, and from the company's own line in the chain its declaration reference (when recorded as declared and in the 13-character form), its contract's first and last day, and the levels below it. It says the fields were filled in and asks to check them before saving; nothing is saved without the administrator. Only administrators see the card, the projects and the chain, so nothing of another site is filled in for a supervisor; the API tests check that a supervisor is refused both reads.
- **Adding the company itself** to the chain fills in the project's contract value.

No migration and no new route. The API's chain refusal for a malformed reference is now `format` instead of `length`, recorded in the OpenAPI contract.

## Update, 5 December 2026: the chain and joint liability

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

Art. 30bis of the Act of 27 June 1969 makes liability run down the chain: when a subcontractor does not pay sums claimed from it under joint liability, the contractor that hired it is liable first, then each earlier contractor in turn and the principal last, each after 30 days from a registered notice (§ 3/2). The partners of a temporary partnership are jointly liable (§ 6), and the article applies in bankruptcy (§ 11) ([legal sources](../legal-sources.md#joint-liability-up-the-chain-act-of-27-june-1969)). The recorded chain is what a later slice would read to show, as information, which companies below the own company it could answer for ([BC2](../belgian-construction-plan.md#ticket-bc2)).

## Update, 5 December 2026 (second reading): the chain on public works

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

For works contracts placed by a contracting authority, the royal decree of 14 January 2013 limits the chain to three subcontracting levels when the works are classed in a category and two in a subcategory (art. 12/3, § 2, for contracts in a fraud-sensitive sector, which art. 1, 25° defines to include every works contract; one more level only with the authority's prior written consent, or after unforeseeable circumstances reported to it in writing within 30 days; corrected 5 December 2026, law check: the text allows one extra level, not more), has the contractor give the authority every subcontractor's name, contact details and legal representatives at the latest when execution starts (art. 12/1), and has every subcontractor meet the recognition rules for its share (art. 78/1) ([legal sources](../legal-sources.md#contractor-recognition-amounts-and-classes-royal-decree-of-26-september-1991)). The recorded chain is what [BC31](../belgian-construction-plan.md#ticket-bc31), proposed and awaiting the owner, would read to show this.

## Amendment, 24 December 2026: whose social debts the company could be called on for

Status: accepted by the agent on 24 December 2026, as the slice [D-3387ca1a-0698-488e-9ad2-d585cd0c9594](../decisions-details.md#d-3387ca1a-0698-488e-9ad2-d585cd0c9594) allows. No migration and no new data. Synthetic data only; no legal validation.

- **Where.** A closed block in a project's **Chain of companies**, for administrators, once the chain marks the own company and has a company below it.
- **A company the own company hired** can lead to it directly, up to the price of the works given to that company without VAT (art. 30bis, § 3). The recorded contract value is shown as that price.
- **A company further down:** the companies in between are named in the order they are called on, starting with the one that hired it, and the own company after them, each after 30 days from a registered notice (§ 3/2). No amount is shown there, because the texts read do not settle which contract's price then limits the own company.
- **What avoids it:** correct withholding and payment to the RSZ at each payment (§ 4), with a pointer to the withholding checks.
- **Limits named on the page:** works on immovable property only, the 65% when the same liability for tax debts was applied, and that tax debts have their own rules (Recovery Code, arts. 53 to 59), which this block does not work out.
- **Nothing is decided.** Flie does not know whether a company has debts, does not read the withholding checks into this block, stores nothing and refuses nothing.

The text under the chain also said that the declaration of works stays unknown until its law is recorded. That was out of date since [ADR 0042](0042-declaration-of-works-rule.md) and now points to the Obligations page.

## Amendment, 24 December 2026: the copy of the declaration on the site

Accepted by the agent within the ticket; no migration and no new data. The agreement of joint committee 124 of 4 December 2014 (125599/CO/124, art. 4), made generally binding by royal decree of 2 July 2015, asks the company that declared the works to keep a copy on the site, easy to reach, from the start to the end. When a company outside the committee declared them, the first PC 124 company named in the declaration gets the copy and keeps it. An active site whose project records a main contractor's declaration now shows this to its supervisors and administrators, with the reference and the day. The server leaves the contract value out, and Flie does not record whether the copy is there. The page names the committee, because the rule binds only its companies.

## Amendment, 24 December 2026: the clauses in a subcontractor's contract

Accepted by the agent within [BC4](../belgian-construction/bc4.md); migration 0257. Evidence: [EV-64fcc592-eda5-4c85-a63d-18672c0e1c0a](../evidence/ev-64fcc592-eda5-4c85-a63d-18672c0e1c0a.md).

For each subcontractor the office ticks which of four clauses the written contract holds: following the duties on welfare at work, the contractor's right to take the measures itself at the subcontractor's cost (Welfare Act, art. 29, 2°, a and b), registering attendance, and the means for it (royal decree of 11 February 2014, arts. 12 and 16). The list is kept in `project_chain_parties.contract_clauses` and its changes are audited. A clause that is not ticked reads as not recorded, never as missing, and nothing is blocked. Whether the wording is good enough is not judged. This is an AI reading; no lawyer checked it.
