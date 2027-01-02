# Documentation index

For agent startup, use the compact [tier-one task context router](agent-context.md) and [global instructions](../AGENTS.md). This directory is tier-two reference material; select the relevant detail pages rather than reading every linked document. [Detailed agent policy](agent-guidance.md).
> [Authenticated shared demo — accepted target and delivery plan](implementation-plan.md#ticket-demo-auth) · [Architecture decision](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026).


[Back to the README](../README.md)

Start here. Choose a topic for the task at hand. Each governance register opens on a compact ID index. Select an ID to read its matching entry on the details page. Most capabilities are still planned; each feature's details page states what is implemented. Application code uses strict TypeScript throughout.

| Topic | Detail page |
|---|---|
| Feature index and acceptance scenarios, with one page per feature in `docs/features/` | [docs/features.md](features.md) |
| Daily worker and supervisor workflows | [docs/functional-specification.md](functional-specification.md) |
| Crew entry, shared clocks, NFC/QR badges, equipment and site operations | [docs/crew-and-site-operations.md](crew-and-site-operations.md) |
| Quotations, cost versus budget, invoices, payments and hosting options | [docs/commercial-and-hosting-options.md](commercial-and-hosting-options.md) |
| Belgian government attendance adapters | [docs/belgium.md](belgium.md) |
| Belgian contract sources (BE1 manifest) | [docs/belgium-sources.md](belgium-sources.md) |
| Legal sources for the top complaints, with a download script | [docs/legal-sources.md](legal-sources.md) |
| Edited reference texts, not official sources and not citable | [docs/reference-texts/README.md](reference-texts/README.md) |
| Legal knowledge navigation by source, topic, article and paragraph | [docs/legal-knowledge/README.md](legal-knowledge/README.md) |
| Belgian legal knowledge scope, quality dimensions and rejection remediation (LR7-A/B validated; LR7-E retrieval implemented; LR7-G audits and end tests run; further phases open) | [ADR 0061](adr/0061-belgian-legal-knowledge-quality.md) · [LR7 implementation contract](legal-knowledge/review/quality-dimensions.md) · [Assessment tooling and execution](legal-knowledge/review/lr7-b-quality-assessments.md) · [Retrieval modes](legal-knowledge/review/lr7-e-retrieval.md) · [Scenario audit](legal-knowledge/review/lr7-g-scenario-audit.md) |
| Custom merge queue (personal GitHub account) | [Merge queue](merge-queue.md) |
| CI routing of dispatched runs and recovery from infrastructure failures | [ADR 0062](adr/0062-ci-routing-and-infrastructure-recovery.md) · [CI/CD](deployment.md#cicd) · [Merge queue](merge-queue.md#ci-failures-and-recovery) |
| Running the legal review factory through GitHub Actions (for sessions with only GitHub access) | [docs/legal-knowledge/review/remote-execution.md](legal-knowledge/review/remote-execution.md) |
| Independent QA stabilization audit (29 corrected propositions) | [QA audit, 11 December 2026](qa-stabilization-audit-2026-12-11.md) |
| Construction dispute prevention and management (proposed) | [docs/construction-disputes.md](construction-disputes.md) |
| Construction disputes legal research backlog | [docs/legal-knowledge/disputes/README.md](legal-knowledge/disputes/README.md) |
| Construction dispute synthetic acceptance scenarios | [docs/legal-knowledge/disputes/scenarios.md](legal-knowledge/disputes/scenarios.md) |
| Construction disputes source register (DSP-R1) | [docs/legal-knowledge/disputes/sources.md](legal-knowledge/disputes/sources.md) |
| Construction disputes progress dashboard | [docs/legal-knowledge/disputes/progress.md](legal-knowledge/disputes/progress.md) |
| Construction disputes case-law proposal | [docs/legal-knowledge/disputes/jurisprudence.md](legal-knowledge/disputes/jurisprudence.md) |
| Construction disputes benchmark (DSP-R3) | [docs/legal-knowledge/disputes/benchmark/README.md](legal-knowledge/disputes/benchmark/README.md) |
| Standards in structured form (EN 16931 for invoicing) | [docs/legal-knowledge/standards/README.md](legal-knowledge/standards/README.md) |
| Monthly regulatory watch: official sources to check each month | [docs/regulatory-watch.md](regulatory-watch.md) |
| Texts still to download, with where to get each and what it unblocks | [docs/texts-to-download.md](texts-to-download.md) |
| Paid standards the saved texts cite, for a company that wants to buy them | [docs/texts-to-buy.md](texts-to-buy.md) |
| Photo capture and private uploads | [docs/photos.md](photos.md) |
| What works today and what is next, with one page per area in `docs/status/` | [STATUS.md](../STATUS.md); superseded notes in the [status history](status-history.md) |
| Release scope and sequencing | [ROADMAP.md](../ROADMAP.md) |
| Implementation tickets, dependencies and release gates, with one page per ticket in `docs/implementation-plan/` | [docs/implementation-plan.md](implementation-plan.md); earlier tasks and notes in the [plan history](implementation-plan-history.md) |
| Architecture and runtime boundaries | [ARCHITECTURE.md](../ARCHITECTURE.md) |
| Project decisions and their status, with one page per decision in `docs/decisions/` | [docs/decisions.md](decisions.md) |
| Open questions, owners and resolution criteria | [docs/open-questions.md](open-questions.md) |
| Open questions: analysis of 3 December 2026 (evidence, options and recommendations) | [docs/open-questions-analysis-2026-12-03.md](open-questions-analysis-2026-12-03.md) |
| Open questions: analysis of 5 December 2026 (options at no cost, decisions awaiting the owner, questions ready to send) | [docs/open-questions-analysis-2026-12-05.md](open-questions-analysis-2026-12-05.md) |
| Open questions: reading of the saved law texts, 6 December 2026 (what the texts settle for thirteen questions and owner items 52 to 62) | [docs/open-questions-analysis-2026-12-06.md](open-questions-analysis-2026-12-06.md) |
| Legal texts saved on 5 December 2026: what they say and what Flie should do | [docs/legal-analysis-2026-12-05.md](legal-analysis-2026-12-05.md) |
| Legal texts read on 6 December 2026: second reading, what they say and what Flie should do | [docs/legal-analysis-2026-12-06.md](legal-analysis-2026-12-06.md) |
| Second legal reading, 24 December 2026: more business cases, BC79 to BC93, and what was left out | [docs/legal-analysis-2026-12-24.md](legal-analysis-2026-12-24.md) |
| Third legal reading, 29 December 2026: more business cases, BC94 to BC126, points in what is built, and what was left out | [docs/legal-analysis-2026-12-29.md](legal-analysis-2026-12-29.md) |
| Legal reading of 23 December 2026: new business cases BC48 to BC63 and what was left out | [docs/legal-analysis-2026-12-23.md](legal-analysis-2026-12-23.md) |
| Analysis of the open items of 24 December 2026: how far Flie can go, and BC64 to BC78 | [docs/open-items-analysis-2026-12-24.md](open-items-analysis-2026-12-24.md) |
| Legal review of the BC tickets by AI specialist agents, 24 December 2026: findings, corrections and what stays open | [docs/legal-review-2026-12-24.md](legal-review-2026-12-24.md) |
| Decisions awaiting the owner: what is open now, with the full items in `docs/owner-decisions/` | [docs/owner-decisions.md](owner-decisions.md) |
| Questions for RSZ, to ask and record (open) | [docs/questions-for-rsz.md](questions-for-rsz.md) |
| Declined proposals and rationale | [docs/refusals.md](refusals.md) |
| Delivery and operational risks | [docs/risks.md](risks.md) |
| Test and release evidence: index, with one page per entry in `docs/evidence/` | [docs/test-and-release-evidence.md](test-and-release-evidence.md) |
| Initial platform decision | [docs/adr/0001-initial-platform.md](adr/0001-initial-platform.md) |
| Single-company installation decision | [docs/adr/0002-single-company-installation.md](adr/0002-single-company-installation.md) |
| Scaffold toolchain decision | [docs/adr/0003-scaffold-toolchain.md](adr/0003-scaffold-toolchain.md) |
| Sign-in and sessions decision | [docs/adr/0004-provider-neutral-sign-in.md](adr/0004-provider-neutral-sign-in.md) |
| Worksite access and effective dates decision | [docs/adr/0005-worksite-access-and-effective-dates.md](adr/0005-worksite-access-and-effective-dates.md) |
| Internal time events decision | [docs/adr/0006-internal-time-events.md](adr/0006-internal-time-events.md) |
| Offline outbox decision (proposed) | [docs/adr/0007-offline-outbox.md](adr/0007-offline-outbox.md) |
| Timesheet approval and export decision | [docs/adr/0008-timesheet-approval.md](adr/0008-timesheet-approval.md) |
| Work orders decision | [docs/adr/0009-work-orders.md](adr/0009-work-orders.md) |
| Work-order photos decision | [docs/adr/0010-work-order-photos.md](adr/0010-work-order-photos.md) |
| Shift planning decision | [docs/adr/0011-shift-planning.md](adr/0011-shift-planning.md) |
| Record retention decision | [docs/adr/0012-record-retention.md](adr/0012-record-retention.md) |
| Erasure decision | [docs/adr/0013-erasure.md](adr/0013-erasure.md) |
| Personal data inventory and export | [docs/privacy-inventory.md](privacy-inventory.md) |
| Release notes (0.1.0 draft) | [docs/release-notes.md](release-notes.md) |
| Several sign-in providers decision | [docs/adr/0014-several-sign-in-providers.md](adr/0014-several-sign-in-providers.md) |
| Public demo mode decision | [docs/adr/0016-public-demo-mode.md](adr/0016-public-demo-mode.md) |
| Official attendance ports decision | [docs/adr/0017-official-attendance-ports.md](adr/0017-official-attendance-ports.md) |
| Qualify the CIaO connection in simulation (runbook) | [docs/ciao-qualification.md](ciao-qualification.md) |
| Qualify the Catena connection in simulation (runbook) | [docs/catena-qualification.md](catena-qualification.md) |
| Qualify the BillRetainment connection in simulation (runbook) | [docs/billretainment-qualification.md](billretainment-qualification.md) |
| CIaO adapter decision | [docs/adr/0018-ciao-adapter.md](adr/0018-ciao-adapter.md) |
| Restricted official identifiers decision | [docs/adr/0019-official-identifiers.md](adr/0019-official-identifiers.md) |
| CIAW signing decision | [docs/adr/0020-ciaw-signing.md](adr/0020-ciaw-signing.md) |
| Vehicles and mileage decision | [docs/adr/0021-vehicles-and-mileage.md](adr/0021-vehicles-and-mileage.md) |
| Node.js host decision | [docs/adr/0022-node-host.md](adr/0022-node-host.md) |
| Payroll mappings decision | [docs/adr/0023-payroll-mappings.md](adr/0023-payroll-mappings.md) |
| Compliance engine decision | [docs/adr/0025-compliance-engine.md](adr/0025-compliance-engine.md) |
| Customer access decision | [docs/adr/0029-customer-access.md](adr/0029-customer-access.md) |
| Snag list decision | [docs/adr/0040-snag-list.md](adr/0040-snag-list.md) |
| Agency workers decision | [docs/adr/0038-agency-workers.md](adr/0038-agency-workers.md) |
| Safety qualifications decision | [docs/adr/0039-safety-qualifications.md](adr/0039-safety-qualifications.md) |
| Expense receipts decision | [docs/adr/0037-expense-receipts.md](adr/0037-expense-receipts.md) |
| Counterparty withholding checks decision | [docs/adr/0041-counterparty-withholding-checks.md](adr/0041-counterparty-withholding-checks.md) |
| Advice before a payment decision | [docs/adr/0053-advice-before-a-payment.md](adr/0053-advice-before-a-payment.md) |
| Working hours from the work rules decision | [docs/adr/0063-work-rules-hours-in-planning.md](adr/0063-work-rules-hours-in-planning.md) |
| Itemised quotations decision | [docs/adr/0067-itemised-quotations.md](adr/0067-itemised-quotations.md) |
| Invoices decision | [docs/adr/0068-invoices.md](adr/0068-invoices.md) |
| Declaration of works rule decision | [docs/adr/0042-declaration-of-works-rule.md](adr/0042-declaration-of-works-rule.md) |
| Catena adapter decision | [docs/adr/0043-catena-adapter.md](adr/0043-catena-adapter.md) |
| Working-time advice decision | [docs/adr/0044-working-time-advice.md](adr/0044-working-time-advice.md) |
| Company choices decision | [docs/adr/0045-company-choices.md](adr/0045-company-choices.md) |
| Joint committee per staff group decision | [docs/adr/0050-joint-committee-per-staff-group.md](adr/0050-joint-committee-per-staff-group.md) |
| Economic unemployment in PC 124 decision (proposed) | [docs/adr/0064-economic-unemployment-pc124.md](adr/0064-economic-unemployment-pc124.md) |
| Ground works and utility plans decision | [docs/adr/0066-ground-works-and-utility-plans.md](adr/0066-ground-works-and-utility-plans.md) |
| Ground works plans note and Walloon notice decision (accepted, built) | [docs/adr/0069-ground-works-gap-and-walloon-notice.md](adr/0069-ground-works-gap-and-walloon-notice.md) |
| Company agents decision (accepted, first three steps built) | [docs/adr/0071-company-agents.md](adr/0071-company-agents.md) |
| Connecting an agent by web address decision (accepted, built) | [docs/adr/0076-remote-agent-connection.md](adr/0076-remote-agent-connection.md) |
| Site diary decision | [docs/adr/0051-site-diary.md](adr/0051-site-diary.md) |
| Permit reminders by e-mail decision | [docs/adr/0052-permit-reminders-by-email.md](adr/0052-permit-reminders-by-email.md) |
| Another company's crew decision | [docs/adr/0047-another-companys-crew.md](adr/0047-another-companys-crew.md) |
| Crews abroad decision | [docs/adr/0048-crews-abroad.md](adr/0048-crews-abroad.md) |
| Obligation inventory and coverage matrix decision | [docs/adr/0072-obligation-inventory.md](adr/0072-obligation-inventory.md) |
| Proposed withholding on a payment decision | [docs/adr/0073-proposed-withholding.md](adr/0073-proposed-withholding.md) |
| Works near a transport pipeline or a gas pipe decision | [docs/adr/0090-works-near-pipelines.md](adr/0090-works-near-pipelines.md) |
| Risk assessments and toolbox talks per site decision | [docs/adr/0089-site-safety-records.md](adr/0089-site-safety-records.md) |
| Inspection dossier decision | [docs/adr/0110-inspection-dossier.md](adr/0110-inspection-dossier.md) |
| Equipment inspection register decision | [docs/adr/0111-equipment-inspections.md](adr/0111-equipment-inspections.md) |
| Accident and first-aid log decision | [docs/adr/0112-accident-log.md](adr/0112-accident-log.md) |
| Boilers and cooling in service decision | [docs/adr/0116-maintenance-register.md](adr/0116-maintenance-register.md) |
| Energy performance evidence decision | [docs/adr/0117-energy-evidence.md](adr/0117-energy-evidence.md) |
| Sick-pay refund dates decision | [docs/adr/0123-sick-pay-refund-dates.md](adr/0123-sick-pay-refund-dates.md) |
| Sick-pay list per worker decision | [docs/adr/0141-sick-pay-list.md](adr/0141-sick-pay-list.md) |
| Leave taken and left decision | [docs/adr/0142-leave-balances.md](adr/0142-leave-balances.md) |
| Trainings and refunds decision | [docs/adr/0143-trainings.md](adr/0143-trainings.md) |
| Apprentices and young workers decision | [docs/adr/0144-apprentices.md](adr/0144-apprentices.md) |
| Encrypted personal records decision | [docs/adr/0153-encrypted-personal-records.md](adr/0153-encrypted-personal-records.md) |
| Flexi-jobs decision | [docs/adr/0154-flexi-jobs.md](adr/0154-flexi-jobs.md) |
| Student contracts decision | [docs/adr/0155-student-contracts.md](adr/0155-student-contracts.md) |
| Written requests of workers decision | [docs/adr/0156-worker-requests.md](adr/0156-worker-requests.md) |
| Toilets, canteen and first aid on a site decision | [docs/adr/0149-site-facilities.md](adr/0149-site-facilities.md) |
| Pollution on a site decision | [docs/adr/0150-pollution-log.md](adr/0150-pollution-log.md) |
| Signs around the work decision | [docs/adr/0151-signs-around-the-work.md](adr/0151-signs-around-the-work.md) |
| Pumping groundwater decision | [docs/adr/0152-pumping-log.md](adr/0152-pumping-log.md) |
| Part-time schedules decision | [docs/adr/0124-part-time-schedules.md](adr/0124-part-time-schedules.md) |
| Team work on site decision | [docs/adr/0125-team-work-list.md](adr/0125-team-work-list.md) |
| Hazardous products and safety data sheets decision | [docs/adr/0114-hazardous-products.md](adr/0114-hazardous-products.md) |
| Site records without a signal decision | [docs/adr/0175-site-records-without-a-signal.md](adr/0175-site-records-without-a-signal.md) |
| Technician's page on the work order decision | [docs/adr/0176-technicians-job-page.md](adr/0176-technicians-job-page.md) |
| Waste removals per site decision | [docs/adr/0115-waste-removals.md](adr/0115-waste-removals.md) |
| Collective agreements behind Flie's figures decision | [docs/adr/0074-collective-agreement-sources.md](adr/0074-collective-agreement-sources.md) |
| Dust rules on Flemish sites decision | [docs/adr/0075-flemish-dust-rules.md](adr/0075-flemish-dust-rules.md) |
| Regional site rules as company choices decision | [docs/adr/0093-regional-rules-as-choices.md](adr/0093-regional-rules-as-choices.md) |
| Wage categories in the payroll file decision | [docs/adr/0077-wage-categories.md](adr/0077-wage-categories.md) |
| Hours with a supplement and own tools decision | [docs/adr/0118-pay-records-per-worker.md](adr/0118-pay-records-per-worker.md) |
| Privacy papers and log of requests decision | [docs/adr/0119-privacy-papers.md](adr/0119-privacy-papers.md) |
| Certificate checklist per project decision | [docs/adr/0079-project-certificates.md](adr/0079-project-certificates.md) |
| Events on public works and their deadlines decision | [docs/adr/0097-public-works-events.md](adr/0097-public-works-events.md) |
| Notices about unpaid wages decision | [docs/adr/0098-unpaid-wages-notice.md](adr/0098-unpaid-wages-notice.md) |
| Public works contracts decision | [docs/adr/0082-public-works-contracts.md](adr/0082-public-works-contracts.md) |
| Public tender dates decision | [docs/adr/0126-public-tender-dates.md](adr/0126-public-tender-dates.md) |
| Street and neighbour photos decision | [docs/adr/0127-street-and-neighbour-photos.md](adr/0127-street-and-neighbour-photos.md) |
| Office registers, company papers and office year decision | [docs/adr/0137-office-registers.md](adr/0137-office-registers.md) |
| Tools and things handed to workers decision | [docs/adr/0138-tools-and-items.md](adr/0138-tools-and-items.md) |
| Damage and theft files decision | [docs/adr/0139-damage-files.md](adr/0139-damage-files.md) |
| Dangerous products in a van decision | [docs/adr/0140-vehicle-loads.md](adr/0140-vehicle-loads.md) |
| Vehicle fine letters decision | [docs/adr/0128-vehicle-fine-letters.md](adr/0128-vehicle-fine-letters.md) |
| Customers' payments and reminders decision | [docs/adr/0133-customer-payments-and-reminders.md](adr/0133-customer-payments-and-reminders.md) |
| Quotation follow-up decision | [docs/adr/0134-quotation-follow-up.md](adr/0134-quotation-follow-up.md) |
| Supplier invoices to pay decision | [docs/adr/0135-supplier-invoices-to-pay.md](adr/0135-supplier-invoices-to-pay.md) |
| Bankruptcy claim files decision | [docs/adr/0136-bankruptcy-claim-files.md](adr/0136-bankruptcy-claim-files.md) |
| Early start within the withdrawal period decision | [docs/adr/0145-early-start-within-withdrawal-period.md](adr/0145-early-start-within-withdrawal-period.md) |
| Parties who do not deliver decision | [docs/adr/0146-shortcomings.md](adr/0146-shortcomings.md) |
| Stopped jobs decision | [docs/adr/0147-stopped-jobs.md](adr/0147-stopped-jobs.md) |
| Renovation loans decision | [docs/adr/0148-renovation-loans.md](adr/0148-renovation-loans.md) |
| Advance on a public contract decision | [docs/adr/0157-public-contract-advance.md](adr/0157-public-contract-advance.md) |
| Claims on a payment decision | [docs/adr/0158-claims-on-a-payment.md](adr/0158-claims-on-a-payment.md) |
| Visits by an inspectorate decision | [docs/adr/0159-inspection-visits.md](adr/0159-inspection-visits.md) |
| Nine points for a self-employed person decision | [docs/adr/0160-nine-points-sheet.md](adr/0160-nine-points-sheet.md) |
| Extra work approved by the customer decision | [docs/adr/0163-extra-work-approved-by-the-customer.md](adr/0163-extra-work-approved-by-the-customer.md) |
| Handover file shared with the customer decision | [docs/adr/0164-handover-file-shared-with-the-customer.md](adr/0164-handover-file-shared-with-the-customer.md) |
| VAT treatment per invoice line decision | [docs/adr/0165-vat-treatment-per-invoice-line.md](adr/0165-vat-treatment-per-invoice-line.md) |
| Reduced VAT rates for special buildings decision | [docs/adr/0174-reduced-vat-rates-for-special-buildings.md](adr/0174-reduced-vat-rates-for-special-buildings.md) |
| Premium facts on a quotation line decision | [docs/adr/0166-premium-facts-on-a-quotation-line.md](adr/0166-premium-facts-on-a-quotation-line.md) |
| Permit file and checklist for guiding traffic decision | [docs/adr/0167-permit-file-and-signal-checklist.md](adr/0167-permit-file-and-signal-checklist.md) |
| Voluntary overtime and recovery year decision | [docs/adr/0168-overtime-counters.md](adr/0168-overtime-counters.md) |
| Reminders for open paperwork decision | [docs/adr/0171-open-paperwork-reminders.md](adr/0171-open-paperwork-reminders.md) |
| Links between papers decision | [docs/adr/0172-links-between-papers.md](adr/0172-links-between-papers.md) |
| Invoices started from a contract period or a stop sheet decision | [docs/adr/0173-invoices-started-from-a-paper.md](adr/0173-invoices-started-from-a-paper.md) |
| Interest and costs on a late payment decision | [docs/adr/0177-interest-and-costs-on-late-payment.md](adr/0177-interest-and-costs-on-late-payment.md) |
| Matching a bank file decision | [docs/adr/0178-matching-a-bank-file.md](adr/0178-matching-a-bank-file.md) |
| Handing invoices to a Peppol provider decision | [docs/adr/0184-handing-invoices-to-a-peppol-provider.md](adr/0184-handing-invoices-to-a-peppol-provider.md) |
| Invoices waiting at the Peppol provider decision | [docs/adr/0185-invoices-waiting-at-the-peppol-provider.md](adr/0185-invoices-waiting-at-the-peppol-provider.md) |
| Every Peppol provider decision | [docs/adr/0205-every-peppol-provider.md](adr/0205-every-peppol-provider.md) |
| Keys of the Peppol provider decision | [docs/adr/0206-keys-of-the-peppol-provider.md](adr/0206-keys-of-the-peppol-provider.md) |
| Declaring subcontractors in Catena decision | [docs/adr/0187-declaring-subcontractors-in-catena.md](adr/0187-declaring-subcontractors-in-catena.md) |
| Documents of a project decision | [docs/adr/0188-documents-of-a-project.md](adr/0188-documents-of-a-project.md) |
| Photos of events and signed papers decision | [docs/adr/0189-photos-of-events-and-signed-papers.md](adr/0189-photos-of-events-and-signed-papers.md) |
| Letters e-mailed from Flie decision | [docs/adr/0190-letters-by-email.md](adr/0190-letters-by-email.md) |
| Handover files in one download decision | [docs/adr/0195-handover-files-in-one-download.md](adr/0195-handover-files-in-one-download.md) |
| Later orders of a prevention measure decision | [docs/adr/0196-later-orders-of-a-prevention-measure.md](adr/0196-later-orders-of-a-prevention-measure.md) |
| Payment file for the bank decision | [docs/adr/0179-payment-file-for-the-bank.md](adr/0179-payment-file-for-the-bank.md) |
| One worker record fills in another decision | [docs/adr/0180-links-between-worker-records.md](adr/0180-links-between-worker-records.md) |
| Visits planned from a maintenance contract decision | [docs/adr/0181-visits-planned-from-a-contract.md](adr/0181-visits-planned-from-a-contract.md) |
| Worksheet for catch-up rest and the limit of 143 hours decision | [docs/adr/0182-recovery-worksheet.md](adr/0182-recovery-worksheet.md) |
| Estimate of a job against its recorded cost decision | [docs/adr/0191-estimate-against-cost.md](adr/0191-estimate-against-cost.md) |
| Defects reported by customers decision | [docs/adr/0193-defects-reported-by-customers.md](adr/0193-defects-reported-by-customers.md) |
| Dimona reference and permit renewal decision | [docs/adr/0202-papers-beside-an-engagement.md](adr/0202-papers-beside-an-engagement.md) |
| Working partners and contact persons decision | [docs/adr/0203-people-at-a-company.md](adr/0203-people-at-a-company.md) |
| Saved answers of the nine points decision | [docs/adr/0212-saved-nine-points-answers.md](adr/0212-saved-nine-points-answers.md) |
| Building holiday, days not covered decision | [docs/adr/0239-closure-days-not-covered.md](adr/0239-closure-days-not-covered.md) |
| Temporary contracts decision | [docs/adr/0240-temporary-contracts.md](adr/0240-temporary-contracts.md) |
| Long service decision | [docs/adr/0241-long-service.md](adr/0241-long-service.md) |
| Claims on a worker's wage decision | [docs/adr/0250-claims-on-a-wage.md](adr/0250-claims-on-a-wage.md) |
| Work away from home decision | [docs/adr/0214-work-away-from-home.md](adr/0214-work-away-from-home.md) |
| When the authority is late on public works decision | [docs/adr/0221-authority-late-on-public-works.md](adr/0221-authority-late-on-public-works.md) |
| Days of the contract term used decision | [docs/adr/0222-days-of-the-contract-term.md](adr/0222-days-of-the-contract-term.md) |
| A new levy or a price shock on public works decision | [docs/adr/0223-levy-or-price-shock.md](adr/0223-levy-or-price-shock.md) |
| Finished works as references decision | [docs/adr/0224-finished-works-as-references.md](adr/0224-finished-works-as-references.md) |
| What is still open before archiving | [docs/adr/0216-open-before-archiving.md](adr/0216-open-before-archiving.md) |
| Who owes the Flemish energy declaration | [docs/adr/0217-energy-declaration-builder.md](adr/0217-energy-declaration-builder.md) |
| Premium for an asbestos roof with solar panels | [docs/adr/0218-asbestos-roof-premium.md](adr/0218-asbestos-roof-premium.md) |
| Heating and cooling on a quotation | [docs/adr/0219-heating-and-cooling-on-a-quotation.md](adr/0219-heating-and-cooling-on-a-quotation.md) |
| Supplied products decision | [docs/adr/0220-supplied-products.md](adr/0220-supplied-products.md) |
| Taking something off a wage | [docs/adr/0242-taking-something-off-a-wage.md](adr/0242-taking-something-off-a-wage.md) |
| A crew that cannot work | [docs/adr/0243-crew-cannot-work.md](adr/0243-crew-cannot-work.md) |
| Statement of hours | [docs/adr/0244-statement-of-hours.md](adr/0244-statement-of-hours.md) |
| Vehicle costs decision | [docs/adr/0215-vehicle-costs.md](adr/0215-vehicle-costs.md) |
| Own yards and buildings decision | [docs/adr/0230-own-premises.md](adr/0230-own-premises.md) |
| Own pay days decision | [docs/adr/0231-own-pay-days.md](adr/0231-own-pay-days.md) |
| Nearing 20 or 50 people decision | [docs/adr/0232-near-20-or-50-people.md](adr/0232-near-20-or-50-people.md) |
| Fire file decision | [docs/adr/0233-fire-file.md](adr/0233-fire-file.md) |
| Damaged deliveries and the letter to the carrier decision | [docs/adr/0225-damaged-deliveries.md](adr/0225-damaged-deliveries.md) |
| Contesting a supplier's invoice decision | [docs/adr/0226-contested-supplier-invoices.md](adr/0226-contested-supplier-invoices.md) |
| Finished work not invoiced yet decision | [docs/adr/0227-work-not-invoiced-yet.md](adr/0227-work-not-invoiced-yet.md) |
| Where a recalled product was installed decision | [docs/adr/0228-product-recalls.md](adr/0228-product-recalls.md) |
| Recycled material on site decision | [docs/adr/0229-recycled-material-on-site.md](adr/0229-recycled-material-on-site.md) |
| The external prevention service's bill decision | [docs/adr/0234-prevention-service-bill.md](adr/0234-prevention-service-bill.md) |
| The yearly notice about the company doctor decision | [docs/adr/0235-yearly-notice-company-doctor.md](adr/0235-yearly-notice-company-doctor.md) |
| Keeping the work rules up to date decision | [docs/adr/0236-keeping-work-rules-up-to-date.md](adr/0236-keeping-work-rules-up-to-date.md) |
| Risky work, competent people and scaffold inspections decision | [docs/adr/0237-competent-person-and-scaffolds.md](adr/0237-competent-person-and-scaffolds.md) |
| Quartz, hardwood and diesel: the yearly dust instruction decision | [docs/adr/0238-dust-instruction.md](adr/0238-dust-instruction.md) |
| Letters to the neighbours decision | [docs/adr/0245-letter-to-the-neighbours.md](adr/0245-letter-to-the-neighbours.md) |
| Parking signs decision | [docs/adr/0246-parking-signs.md](adr/0246-parking-signs.md) |
| Site power decision | [docs/adr/0247-site-power.md](adr/0247-site-power.md) |
| Tachographs and drivers' cards decision | [docs/adr/0248-tachographs.md](adr/0248-tachographs.md) |
| Own equipment in another EU country decision | [docs/adr/0249-equipment-abroad.md](adr/0249-equipment-abroad.md) |
| Encrypted work permits decision | [docs/adr/0209-encrypted-work-permits.md](adr/0209-encrypted-work-permits.md) |
| Fitness decisions decision | [docs/adr/0210-fitness-decisions.md](adr/0210-fitness-decisions.md) |
| Certificate numbers on the premium sheet decision | [docs/adr/0211-certificate-numbers-on-the-premium-sheet.md](adr/0211-certificate-numbers-on-the-premium-sheet.md) |
| Weeks given to payroll decision | [docs/adr/0199-weeks-given-to-payroll.md](adr/0199-weeks-given-to-payroll.md) |
| Acceptance records per phase and signed on screen decision | [docs/adr/0194-acceptance-records.md](adr/0194-acceptance-records.md) |
| Asbestos, pumped water, working hours and dewatering per region decision | [docs/adr/0197-more-regional-rules.md](adr/0197-more-regional-rules.md) |
| Own asbestos removal and the coordinator's file decision | [docs/adr/0198-own-asbestos-removal-and-coordinator-file.md](adr/0198-own-asbestos-removal-and-coordinator-file.md) |
| Encrypted accident log decision | [docs/adr/0201-encrypted-accident-log.md](adr/0201-encrypted-accident-log.md) |
| Accidents, damage and theft entered from the site decision | [docs/adr/0200-entered-from-the-site.md](adr/0200-entered-from-the-site.md) |
| Acceptance and guarantee dates decision | [docs/adr/0129-acceptance-dates.md](adr/0129-acceptance-dates.md) |
| Complaints and repairs after handover decision | [docs/adr/0130-after-sales.md](adr/0130-after-sales.md) |
| Money held back and guarantees decision | [docs/adr/0131-held-amounts.md](adr/0131-held-amounts.md) |
| Maintenance contracts decision | [docs/adr/0132-maintenance-contracts.md](adr/0132-maintenance-contracts.md) |
| Detailed statement of a public claim decision | [docs/adr/0094-claim-detailed-statement.md](adr/0094-claim-detailed-statement.md) |
| Contractor recognition decision | [docs/adr/0083-contractor-recognition.md](adr/0083-contractor-recognition.md) |
| Prevention documents decision | [docs/adr/0084-prevention-documents.md](adr/0084-prevention-documents.md) |
| Handover dossier decision | [docs/adr/0085-handover-dossier.md](adr/0085-handover-dossier.md) |
| Structured invoice file decision | [docs/adr/0092-structured-invoice-file.md](adr/0092-structured-invoice-file.md) |
| Supplier invoices decision | [docs/adr/0080-supplier-invoices.md](adr/0080-supplier-invoices.md) |
| Asking RSZ's withholding service | [docs/adr/0081-billretainment-consultation.md](adr/0081-billretainment-consultation.md) |
| Private-customer contract checks decision | [docs/adr/0087-private-customer-contract-checks.md](adr/0087-private-customer-contract-checks.md) |
| Weather stops decision | [docs/adr/0091-weather-stops.md](adr/0091-weather-stops.md) |
| Purchases and deliveries decision | [docs/adr/0086-purchases-and-deliveries.md](adr/0086-purchases-and-deliveries.md) |
| Renovation premium sheet decision | [docs/adr/0088-renovation-premium-sheet.md](adr/0088-renovation-premium-sheet.md) |
| Vehicle papers decision | [docs/adr/0049-vehicle-papers.md](adr/0049-vehicle-papers.md) |
| Welcome record and workstation sheet decision | [docs/adr/0065-welcome-record.md](adr/0065-welcome-record.md) |
| Prior notice and safety coordination decision | [docs/adr/0046-site-coordination.md](adr/0046-site-coordination.md) |
| Safety-plan papers with a quotation decision | [docs/adr/0120-quotation-safety-plan.md](adr/0120-quotation-safety-plan.md) |
| Fire permission and safety information in a customer's business (BC61) | [docs/adr/0121-fire-permission.md](adr/0121-fire-permission.md) |
| Installed equipment and the installer's notices (BC56) | [docs/adr/0122-installer-notices.md](adr/0122-installer-notices.md) |
| API contract | [contracts/openapi.yaml](../contracts/openapi.yaml) |
| Data model | [docs/data-model.md](data-model.md) |
| Security and privacy | [SECURITY.md](../SECURITY.md) |
| Try Flie with the demo company, with one page per role (for evaluators) | [docs/demo-guide.md](demo-guide.md) |
| Connecting a company's own AI agent, with invented test papers | [docs/agent-connector.md](agent-connector.md) |
| Company deployment with an AI agent | [docs/company-deployment.md](company-deployment.md) |
| Local development and deployment engineering | [docs/deployment.md](deployment.md) |
| Node.js host with SQLite and S3-compatible storage (experimental) | [docs/node-host.md](node-host.md) |
| Shared agent instructions | [AGENTS.md](../AGENTS.md) |
| Claude Code entry point | [CLAUDE.md](../CLAUDE.md) |
| Contribution workflow | [CONTRIBUTING.md](../CONTRIBUTING.md) |
| Branch rules and required reviews | [docs/repository-protection.md](repository-protection.md) |
| Pull request checklist | [.github/pull_request_template.md](../.github/pull_request_template.md) |
| Belgian construction expansion (BC1–BC93): queue and gates, with one page per ticket in `docs/belgian-construction/` | [docs/belgian-construction-plan.md](belgian-construction-plan.md) |
| Belgian market evidence and pilot hypotheses | [docs/market-research.md](market-research.md) |
| Competitor review and discovery | [docs/competitors.md](competitors.md) |
| Belgian regulatory applicability and research | [docs/regulations.md](regulations.md) |
| Regulatory dates: legal effect versus service availability | [docs/regulatory-dates.md](regulatory-dates.md) |
| Government and external integration research | [docs/government-integrations.md](government-integrations.md) |
