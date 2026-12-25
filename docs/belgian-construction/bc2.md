# BC2 — Aangifte van werken and Catena

[Back to the delivery queue](../belgian-construction-plan.md#ticket-bc2)

**Priority** P0 · **Depends on** BC1, BE1

## Scope and status

Extend projects with contract scope/value, chain graph, declaration IDs and deadlines; manual link and reference first, qualified REST adapter second; migration plan and reconciliation to BE2/BE3. A Catena adapter is designed in [ADR 0043](../adr/0043-catena-adapter.md) (accepted 5 December 2026, not built): off by default, reading first, then explicit declarations, qualified by a company in simulation.

**Status:** first slice done locally ([ADR 0030](../adr/0030-project-chain.md), accepted 3 December 2026): administrators record each project's chain of companies, who hired whom, company numbers with their check digits, contract values, and per contract what is known of its declaration (not declared yet, declared with reference and day, not required per adviser), with a link to the official service; the page compares the chain's depth with the project's recorded levels. Second slice built locally ([ADR 0042](../adr/0042-declaration-of-works-rule.md), accepted 3 December 2026): the declaration of works is a validated rule from that day, counting the subcontractors in the chain, with a prior-notice fact per project; unclear counting stays unknown and it awaits a specialist's check. No adapter or filing yet.

**Legal review, 24 December 2026:** an AI specialist agent compared the built rules with the official texts and a second one checked its findings; no lawyer did. What was checked, corrected and left open: [first check](../legal-review-2026-12-24/05-chain.md), [second check](../legal-review-2026-12-24/05-second-check.md).

**From the 5 December 2026 reading (accepted by the agent on 6 December 2026, built locally on 24 December 2026: [amendment](../adr/0030-project-chain.md#amendment-24-december-2026-whose-social-debts-the-company-could-be-called-on-for), [EV-4b1f965f-95e6-4eef-8a29-83b806f5f626](../test-and-release-evidence-details.md#ev-4b1f965f-95e6-4eef-8a29-83b806f5f626); [D-3387ca1a-0698-488e-9ad2-d585cd0c9594](../decisions-details.md#d-3387ca1a-0698-488e-9ad2-d585cd0c9594)):** joint liability runs down the chain: when a subcontractor does not pay what is claimed from it, the contractor that hired it, then each earlier contractor and the principal last, can be called on in turn, each after 30 days from a registered notice (Act of 27 June 1969, art. 30bis § 3/2). The project's chain now shows which companies below the own company it could answer for, as information only ([legal sources](../legal-sources.md#joint-liability-up-the-chain-act-of-27-june-1969)).

**From the 6 December 2026 second reading (proposed):** the own-account contractor's declaration duty excludes public bodies without economic activity and cleaning or maintenance work that is also work in immovable property (Act of 15 May 2024, art. 205, with effect from 1 April 2022, amending art. 30bis, § 7, fifth paragraph, b); any own-account note names both exceptions ([ADR 0042 update](../adr/0042-declaration-of-works-rule.md#update-6-december-2026-second-reading-the-own-account-exceptions), [analysis](../legal-analysis-2026-12-06.md)).

**Third reading, 6 December 2026** (AI reading, proposed, not built then, see *Checked against the code* below; [analysis](../legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved)): the PC 124 agreement of 4 December 2014 on informing Constructiv (125599/CO/124) asks the PC 124 company that declares the works to keep a copy of the declaration available on site, in a place easy to reach for staff and others concerned, from the start to the end of the works (art. 4, § 1); when the declarant is not a PC 124 company, the first PC 124 company named in the declaration gets a copy and keeps it the same way (§ 2). Constructiv takes its information from the declaration, so there is nothing separate to send (art. 3). A site with a recorded declaration could show this as a frontend note and allow the copy as a site document. Whether the agreement is generally binding is not in the copy.

**24 December 2026:** the site page reminds supervisors and administrators of the copy of a recorded declaration ([amendment](../adr/0030-project-chain.md#amendment-24-december-2026-the-copy-of-the-declaration-on-the-site)). The agreement is generally binding: its royal decree of 2 July 2015 is saved.

**Checked against the code, 24 December 2026:** joint liability in the chain ([ADR 0030](../adr/0030-project-chain.md)) and the site's note about the copy of the declaration are built. The Catena adapter is separate work. Older "not built" notes on this page describe the day they were written.

## Acceptance evidence

Synthetic threshold and chain changes, 2027 cutover, rejected and unknown response; no duplicate declaration after lost response.
