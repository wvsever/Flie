# Decisions awaiting the owner

[Back to the documentation index](README.md) · [Decision index](decisions.md) · [Open questions analysis of 5 December 2026](open-questions-analysis-2026-12-05.md)

Everything that waits for the project owner's decision, in one place, as of 5 December 2026. Nothing here blocks starting a BC; each item shapes how a ticket is built. Tick an item by telling Claude its number, for example "accept 1 to 26", "accept 40, reject 41" or "change 52: …". Claude then records the decision in the ADR or register that owns it and removes the item here. Nothing on this page is legal advice or validated by a specialist.

## 1. Already built and tested, still marked proposed

These amendments are in the code, with synthetic data and tests. Most apply the rule that legal features advise and never block ([D-935cac80-74d5-4432-a859-66e6421db681](decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). Accepting them changes nothing in the code; rejecting one means undoing it.

- [ ] **1.** ADR 0008: [approve all ready weeks](adr/0008-timesheet-approval.md#amendment-approve-all-ready-weeks-4-december-2026)
- [ ] **2.** ADR 0019: [filled in from what Flie holds](adr/0019-official-identifiers.md#amendment-filled-in-from-what-flie-holds-4-december-2026)
- [ ] **3.** ADR 0021: [an administrator records a missed trip](adr/0021-vehicles-and-mileage.md#amendment-an-administrator-records-a-missed-trip-4-december-2026)
- [ ] **4.** ADR 0023: [a missing code never holds the file back](adr/0023-payroll-mappings.md#amendment-a-missing-code-never-holds-the-file-back-4-december-2026)
- [ ] **5.** ADR 0023: [a whole month's file, and a next step when totals differ](adr/0023-payroll-mappings.md#amendment-a-whole-months-file-and-a-next-step-when-totals-differ-4-december-2026)
- [ ] **6.** ADR 0024: [approve and remove the overlapping shifts in one step](adr/0024-absence-requests.md#amendment-approve-and-remove-the-overlapping-shifts-in-one-step-4-december-2026)
- [ ] **7.** ADR 0025: [unknowns said once, and none to a worker](adr/0025-compliance-engine.md#amendment-unknowns-said-once-and-none-to-a-worker-4-december-2026)
- [ ] **8.** ADR 0030: [why a declaration is not required is optional](adr/0030-project-chain.md#amendment-why-a-declaration-is-not-required-is-optional-4-december-2026)
- [ ] **9.** ADR 0030: [one reference rule, the chain decides, and a site's declaration starts from it](adr/0030-project-chain.md#amendment-one-reference-rule-the-chain-decides-and-a-sites-declaration-starts-from-it-4-december-2026)
- [ ] **10.** ADR 0031: [the exemption's reason is optional](adr/0031-subcontractor-dossier.md#amendment-the-exemptions-reason-is-optional-4-december-2026)
- [ ] **11.** ADR 0031: [the company's own employees start as domestic](adr/0031-subcontractor-dossier.md#amendment-the-companys-own-employees-start-as-domestic-4-december-2026)
- [ ] **12.** ADR 0031: [before the first day, and the latest withholding check](adr/0031-subcontractor-dossier.md#amendment-before-the-first-day-and-the-latest-withholding-check-4-december-2026)
- [ ] **13.** ADR 0032: [a supervisor's view and a count on the Overview](adr/0032-ready-to-start-check.md#amendment-a-supervisors-view-and-a-count-on-the-overview-3-december-2026)
- [ ] **14.** ADR 0032: [fewer repeated questions](adr/0032-ready-to-start-check.md#amendment-fewer-repeated-questions-4-december-2026)
- [ ] **15.** ADR 0033: [a reason is optional on a day off](adr/0033-company-calendar.md#amendment-a-reason-is-optional-on-a-day-off-4-december-2026)
- [ ] **16.** ADR 0033: [public holidays as a suggestion, and an optional source](adr/0033-company-calendar.md#amendment-public-holidays-as-a-suggestion-and-an-optional-source-4-december-2026)
- [ ] **17.** ADR 0034: [fewer steps for the sender](adr/0034-crew-messages.md#amendment-fewer-steps-for-the-sender-4-december-2026)
- [ ] **18.** ADR 0035: [sites in no zone are not listed](adr/0035-low-emission-zones.md#amendment-sites-in-no-zone-are-not-listed-4-december-2026)
- [ ] **19.** ADR 0036: [who issued a permit is optional](adr/0036-site-permits.md#amendment-who-issued-a-permit-is-optional-4-december-2026)
- [ ] **20.** ADR 0037: [correcting a rejected receipt and other days on the phone](adr/0037-expense-receipts.md#amendment-correcting-a-rejected-receipt-and-other-days-on-the-phone-3-december-2026)
- [ ] **21.** ADR 0037: [a link to each photo in the accountant's file, and the retention question](adr/0037-expense-receipts.md#amendment-a-link-to-each-photo-in-the-accountants-file-and-the-retention-question-4-december-2026)
- [ ] **22.** ADR 0039: [one warning per gap, linked to the worker](adr/0039-safety-qualifications.md#amendment-one-warning-per-gap-linked-to-the-worker-4-december-2026)
- [ ] **23.** ADR 0041: [check on the day of payment, in one tap](adr/0041-counterparty-withholding-checks.md#amendment-check-on-the-day-of-payment-in-one-tap-4-december-2026)
- [ ] **24.** ADR 0041: [employers' numbers, and a link from the dossier](adr/0041-counterparty-withholding-checks.md#amendment-employers-numbers-and-a-link-from-the-dossier-4-december-2026)
- [ ] **25.** ADR 0042: [the chain decides the role](adr/0042-declaration-of-works-rule.md#amendment-the-chain-decides-the-role-4-december-2026)

## 2. From the reading of 5 December 2026, not built

Proposed changes to accepted designs, grounded in the texts in `legal-sources/`. Accepting one makes it part of the design for the next slice of its ticket.

- [ ] **26.** ADR 0012: [the periods read in the law, shown next to each setting](adr/0012-record-retention.md#proposed-amendment-the-periods-read-in-the-law-shown-next-to-each-setting-5-december-2026)
- [ ] **27.** ADR 0023: [a pay-period file of at most 16 days](adr/0023-payroll-mappings.md#proposed-amendment-a-pay-period-file-of-at-most-16-days-5-december-2026)
- [ ] **28.** ADR 0024: [days that are not holiday days](adr/0024-absence-requests.md#proposed-amendment-days-that-are-not-holiday-days-5-december-2026)
- [ ] **29.** ADR 0032: [next action for a posted worker without a Limosa reference](adr/0032-ready-to-start-check.md#proposed-amendment-next-action-for-a-posted-worker-without-a-limosa-reference-5-december-2026)
- [ ] **30.** ADR 0035: [day passes, weight classes and estimated standards](adr/0035-low-emission-zones.md#proposed-amendment-day-passes-weight-classes-and-estimated-standards-5-december-2026)
- [ ] **31.** ADR 0036: [the crew reads the site's permits on Today](adr/0036-site-permits.md#proposed-amendment-the-crew-reads-the-sites-permits-on-today-5-december-2026)
- [ ] **32.** ADR 0037: [a retention setting for decided receipts](adr/0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026)
- [ ] **33.** ADR 0039: [sourced kinds, advice only](adr/0039-safety-qualifications.md#proposed-amendment-sourced-kinds-advice-only-5-december-2026)

Extensions proposed in the [construction plan](belgian-construction-plan.md#delivery-queue) rows, marked *From the 5 December 2026 reading (proposed)*:

- [ ] **34.** [BC2](belgian-construction-plan.md#ticket-bc2): joint liability down the chain, shown as information
- [ ] **35.** [BC3](belgian-construction-plan.md#ticket-bc3): from 1 January 2027 a check names the project it is for
- [ ] **36.** [BC4](belgian-construction-plan.md#ticket-bc4): Limosa receipt seen, or the company's own art. 141 report; Flemish statement per direct subcontractor; ten-year insurance as a document kind; safety clause in subcontracts
- [ ] **37.** [BC5](belgian-construction-plan.md#ticket-bc5): mobility per worker and day, the monthly km detail and the 28,500 km count
- [ ] **38.** [BC6](belgian-construction-plan.md#ticket-bc6): told not to come or stopped after arrival, and the monthly notice as a next action
- [ ] **39.** [BC8](belgian-construction-plan.md#ticket-bc8): basic safety training from its decree; accident and first-aid log; equipment inspection register
- [ ] **40.** [BC9](belgian-construction-plan.md#ticket-bc9): provisional and final acceptance dates
- [ ] **41.** [BC10](belgian-construction-plan.md#ticket-bc10): VAT treatment per invoice line, the renovation rate's statement, reverse-charge wording
- [ ] **42.** [BC11](belgian-construction-plan.md#ticket-bc11): Dimona at the latest at the start; the Limosa next action
- [ ] **43.** [BC12](belgian-construction-plan.md#ticket-bc12): replacement days for public holidays and the notice due before 15 December
- [ ] **44.** [BC15](belgian-construction-plan.md#ticket-bc15): what an agency worker may not replace, as guidance text
- [ ] **45.** [BC16](belgian-construction-plan.md#ticket-bc16): start notices, the must-start-by date and permits on site
- [ ] **46.** [BC17](belgian-construction-plan.md#ticket-bc17): the invoice and attestation fields per region
- [ ] **47.** [BC19](belgian-construction-plan.md#ticket-bc19): the handover list as the record of defects known at provisional acceptance
- [ ] **48.** [BC21](belgian-construction-plan.md#ticket-bc21): day passes, weight classes and an estimated Euro standard

## 3. Decisions from the open questions analysis

Full texts in the [analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner). D-B is accepted as [ADR 0043](adr/0043-catena-adapter.md).

- [ ] **49.** D-P: General rule: Belgian tickets stop at the manual step (typed facts, advice, a link) until a company installs a release; pre-launch effort goes to install, upgrade and restore from the docs alone. Catena is the exception you chose. *Sets the depth of every BC.*
- [ ] **50.** D-H: Flie never computes a withholding amount. *Shapes BC3 and BC10.*
- [ ] **51.** D-I: Flie never ships a statutory pay amount; the payroll office does. *Shapes BC5 and BC22.*
- [ ] **52.** D-F: Count subcontractors at every level for the "one single subcontractor" exemption; a new rule version where some unknowns become required. *Before the declaration-of-works rule is released.*
- [ ] **53.** D-E: The Welfare Act's "other works" (art. 6ter) are the notices in other safety decrees. *Before the declaration-of-works rule is released.*
- [ ] **54.** D-A: Official attendance providers are off in the 2027 release, with RSZ's free services linked; drop the CIAW items made moot by ADR 0020.
- [ ] **55.** D-C: Agency and posted workers go by the official route until a simulation run.
- [ ] **56.** D-D: The cleaning registration keeps 1 September 2024, after the owner saves the royal decree of 15 May 2024.
- [ ] **57.** D-G: No regional rule; records only, as D-659ee5a9 says.
- [ ] **58.** D-J: Withholding checks kept 7 years by default; evidence optional.
- [ ] **59.** D-K: Decided receipts get their own retention, 8 years by default.
- [ ] **60.** D-L: Flie is not the invoice archive; the install guide sets Cloudflare's EU location at creation. *Before the first company installs.*
- [ ] **61.** D-M: Agency workers in the payroll file: the existing company setting answers it.
- [ ] **62.** D-N: Cite building-contract law by the contract's date (new Book 7 from 1 September 2027), after saving the Law of 22 July 2026.
- [ ] **63.** D-O: Before launch, a shared phone works only through the foreman's entry; badges wait for a company's request.
- [ ] **64.** D-Q: Close the demo sign-in question, stating the Microsoft work-account limit.
- [ ] **65.** D-R: Email codes for customers: record the cost, defer the staging run.
- [ ] **66.** D-S: Add the paid R2 subscription and its cap to the deployment guide and the root README. *Before the first company installs.*

## 4. Older designs still marked proposed

Built earlier and in use locally; their main decision was never formally accepted.

- [ ] **67.** [ADR 0001 — Initial platform](adr/0001-initial-platform.md)
- [ ] **68.** [ADR 0017 — Official attendance ports, policy and submission lifecycle](adr/0017-official-attendance-ports.md)
- [ ] **69.** [ADR 0018 — CIaO adapter](adr/0018-ciao-adapter.md)
- [ ] **70.** [ADR 0019 — Restricted official identifiers](adr/0019-official-identifiers.md)
- [ ] **71.** [ADR 0041 — Counterparty withholding checks, recorded by hand](adr/0041-counterparty-withholding-checks.md)

## 5. Gates you may want to change

- [ ] **72.** [D-659ee5a9-aba1-4633-b78f-e4f390e8a727](decisions-details.md#d-659ee5a9-aba1-4633-b78f-e4f390e8a727): regional obligations stay company-filled records without rules for now. Keep it, or relax it for KLIP so [BC27](belgian-construction-plan.md#ticket-bc27) can advise on plans before digging, not only record them.

## 6. Things only the owner can do

Not decisions, but nothing else can replace them. Save each text from a browser and upload it, or commit it under `legal-sources/`.

- [ ] **73.** Save the royal decree of 15 May 2024 (cleaning presence registration) from Justel. Needed for D-D.
- [ ] **74.** Save the Law of 22 July 2026 (Gazette of 23 September 2026) on special contracts. Needed for D-N.
- [ ] **75.** Save the Energiedecreet of 8 May 2009 (Codex Vlaanderen); the copy held is the Energiebesluit.
- [ ] **76.** Save royal decree no. 20 of 20 July 1970 on VAT rates with its articles; the copy held lists only amending acts.
- [ ] **77.** Save the PC 124 travel scales (barema A and B) and the current wage scales.
- [ ] **78.** Save Chamber documents DOC 53 3053/001 and DOC 56 0743/009, which the analysis used from a temporary folder.
- [ ] **79.** Optionally send question R6 (shared devices and badges) to RSZ; the analysis has it in Dutch and English.
