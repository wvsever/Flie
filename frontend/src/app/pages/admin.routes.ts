import type { Routes } from '@angular/router';

/**
 * Pages only administrators open, loaded together on first use so their routes stay out of the
 * first download. The parent route in app.routes.ts checks the role for each of them.
 */
export const ADMIN_ROUTES: Routes = [
  // The estimate against what was recorded for a project (BC10, ADR 0191).
  { path: 'projects/:id/costs', loadComponent: () => import('./project-costs') },
  { path: 'project-costs', loadComponent: () => import('./project-cost-list') },
  {
    path: 'official-identifiers',
    loadComponent: () => import('./official-identifiers').then((m) => m.OfficialIdentifiers),
  },
  { path: 'workers', loadComponent: () => import('./workers').then((m) => m.Workers) },
  // A worker leaves: dates and loose ends (BC53, ADR 0095).
  {
    path: 'workers/leaving/:id',
    loadComponent: () => import('./worker-leaving').then((m) => m.WorkerLeaving),
  },
  // Everybody from another company, and whose nine points were answered (BC85, ADR 0212).
  {
    path: 'workers/nine-points',
    loadComponent: () => import('./nine-points-list').then((m) => m.NinePointsList),
  },
  // The nine points for a self-employed person in the crew (BC85, ADR 0160).
  {
    path: 'workers/nine-points/:id',
    loadComponent: () => import('./nine-points').then((m) => m.NinePoints),
  },
  { path: 'people', loadComponent: () => import('./people').then((m) => m.People) },
  { path: 'dossier', loadComponent: () => import('./dossier').then((m) => m.Dossier) },
  // Part-time workers: notice and deviations, a company choice (BC55, ADR 0124).
  { path: 'part-time', loadComponent: () => import('./part-time').then((m) => m.PartTimePage) },
  // The register of equipment inspections, a company choice (BC37, ADR 0111).
  {
    path: 'equipment-inspections',
    loadComponent: () => import('./equipment-inspections').then((m) => m.EquipmentInspections),
  },
  // Acceptance and guarantee dates of a project (BC65, ADR 0129).
  {
    path: 'projects/:id/acceptance',
    loadComponent: () => import('./project-acceptance').then((m) => m.ProjectAcceptance),
  },
  // Who owes the Flemish energy declaration (BC101, ADR 0217).
  { path: 'projects/:id/energy-declaration', loadComponent: () => import('./energy-declaration') },
  { path: 'projects/:id/roof-premium', loadComponent: () => import('./roof-premium') },
  // The advance on a public works contract (BC81, ADR 0157).
  {
    path: 'projects/:id/public-advance',
    loadComponent: () => import('./public-advance').then((m) => m.PublicAdvancePage),
  },
  // The days of the term in a contract with a private customer (BC97).
  {
    path: 'projects/:id/term',
    loadComponent: () => import('./project-term').then((m) => m.ProjectTermPage),
  },
  // The term of a public contract, and when the authority is late (BC97 and BC117).
  {
    path: 'projects/:id/public-term',
    loadComponent: () => import('./public-term').then((m) => m.PublicTermPage),
  },
  // A changed levy or a cost that jumped on a public contract (BC118, ADR 0223).
  {
    path: 'projects/:id/public-levy',
    loadComponent: () => import('./public-levy').then((m) => m.PublicLevyPage),
  },
  // Toilets, washing place, canteen and first aid on a site (BC80, ADR 0149).
  // Pumped groundwater of a calendar year (BC88, ADR 0152).
  { path: 'pumping-years', loadComponent: () => import('./pumping-year') },
  // Complaints and repairs after handover, a company choice (BC64, ADR 0130).
  {
    path: 'after-sales',
    loadComponent: () => import('./after-sales').then((m) => m.AfterSales),
  },
  {
    path: 'after-sales/:id',
    loadComponent: () => import('./after-sales-file').then((m) => m.AfterSalesFilePage),
  },
  // A product the company supplied, inside a complaint file (BC95, ADR 0220).
  { path: 'after-sales/:id/product', loadComponent: () => import('./supplied-product') },
  // Money held back and guarantees (BC68, ADR 0131).
  {
    path: 'held-amounts',
    loadComponent: () => import('./held-amounts').then((m) => m.HeldAmounts),
  },
  // Maintenance contracts and their renewal (BC76, ADR 0132); before the page of one appliance.
  {
    path: 'maintenance/contracts',
    loadComponent: () => import('./maintenance-contracts').then((m) => m.MaintenanceContracts),
  },
  // The office's plain registers (BC67, BC72, BC73, BC78; ADRs 0137 to 0140), linked from the
  // Dossier, Vehicles, Workers and Hazardous products pages.
  {
    path: 'company-papers',
    loadComponent: () => import('./company-papers').then((m) => m.CompanyPapers),
  },
  { path: 'office-year', loadComponent: () => import('./office-year').then((m) => m.OfficeYear) },
  // The company's own buildings with their fire file, its pay days, and what may change at 20 and
  // 50 people (BC100, BC120, BC105, BC115; ADRs 0230 to 0233).
  { path: 'own-premises', loadComponent: () => import('./own-premises') },
  { path: 'own-premises/:id/fire', loadComponent: () => import('./premise-fire') },
  { path: 'pay-days', loadComponent: () => import('./pay-days') },
  { path: 'headcount', loadComponent: () => import('./headcount') },
  { path: 'tools', loadComponent: () => import('./tools').then((m) => m.Tools) },
  {
    path: 'worker-items',
    loadComponent: () => import('./worker-items').then((m) => m.WorkerItems),
  },
  {
    path: 'damage-files',
    loadComponent: () => import('./damage-files').then((m) => m.DamageFiles),
  },
  {
    path: 'vehicle-loads',
    loadComponent: () => import('./vehicle-loads').then((m) => m.VehicleLoads),
  },
  // Boilers and cooling in service for customers, a company choice (BC57, ADR 0116).
  {
    path: 'maintenance',
    loadComponent: () => import('./maintenance').then((m) => m.Maintenance),
  },
  {
    path: 'maintenance/:id',
    loadComponent: () => import('./appliance-detail').then((m) => m.ApplianceDetail),
  },
  // Evidence for the energy performance declaration, a company choice (BC62, ADR 0117).
  {
    path: 'projects/:id/energy',
    loadComponent: () => import('./project-energy').then((m) => m.ProjectEnergy),
  },
  // The inspection's notices about unpaid wages (BC46, ADR 0098).
  {
    path: 'wage-notices',
    loadComponent: () => import('./wage-notices').then((m) => m.WageNotices),
  },
  // Hazardous products and their safety data sheets (BC49, ADR 0114).
  {
    path: 'hazardous-products',
    loadComponent: () => import('./hazardous-products').then((m) => m.HazardousProducts),
  },
  // The log of accidents and first aid, a company choice (BC37, ADR 0112).
  {
    path: 'accidents',
    loadComponent: () => import('./accidents').then((m) => m.Accidents),
  },
  // Installed devices and the installer's notices, a company choice (BC56, ADR 0122).
  {
    path: 'work-orders/:id/installed-devices',
    loadComponent: () => import('./installed-devices'),
  },
  { path: 'installer-notices', loadComponent: () => import('./installer-notices') },
  // What each vehicle costs per year (BC45, ADR 0215).
  // Finished works kept as references (BC114, ADR 0224).
  { path: 'references', loadComponent: () => import('./project-references') },
  { path: 'delivery-damages', loadComponent: () => import('./delivery-damages') },
  { path: 'vehicle-costs', loadComponent: () => import('./vehicle-costs') },
  { path: 'vehicle-costs/file', loadComponent: () => import('./vehicle-fuel-file') },
  // Own equipment sent to a site in another EU country (BC122, ADR 0249).
  { path: 'equipment-abroad', loadComponent: () => import('./equipment-abroad') },
  // Letters about vehicles' traffic fines, a company choice (BC60, ADR 0128).
  {
    path: 'vehicle-letters',
    loadComponent: () => import('./vehicle-letters').then((m) => m.VehicleLetters),
  },
  // An inspection dossier per site (BC37, ADR 0110), opened from the site page.
  // Older crew messages and who confirmed them (BC20, ADR 0034), opened from the site page.
  { path: 'sites/:id/messages', loadComponent: () => import('./site-messages') },
  {
    path: 'sites/:id/inspection',
    loadComponent: () => import('./site-inspection').then((m) => m.SiteInspection),
  },
  // What the company's agents proposed (ADR 0071).
  { path: 'to-review', loadComponent: () => import('./to-review').then((m) => m.ToReview) },
  // Counterparty withholding checks (BC3, ADR 0041), linked from the dossier.
  {
    path: 'withholding-checks',
    loadComponent: () => import('./withholding-checks').then((m) => m.WithholdingChecks),
  },
  // Advice before a payment to a counterparty (BC3, ADR 0053), linked from the withholding checks.
  {
    path: 'withholding-checks/before-payment',
    loadComponent: () => import('./payment-advice').then((m) => m.PaymentAdvicePage),
  },
  // Creditors' claims on what the company owes, a company choice (BC82, ADR 0158).
  // Where a faulty product is, and whom the company told (BC106, ADR 0228).
  { path: 'recycled-loads', loadComponent: () => import('./recycled-loads') },
  { path: 'product-recalls', loadComponent: () => import('./product-recalls') },
  {
    path: 'payment-holds',
    loadComponent: () => import('./payment-holds').then((m) => m.PaymentHoldsPage),
  },
  // Visits by an inspectorate, a company choice (BC92, ADR 0159), linked from the sites.
  {
    path: 'inspection-visits',
    loadComponent: () => import('./inspection-visits').then((m) => m.InspectionVisitsPage),
  },
  // The obligation inventory and coverage matrix (BC32, ADR 0072), linked from Obligations.
  {
    path: 'obligations/inventory',
    loadComponent: () => import('./obligation-inventory').then((m) => m.ObligationInventoryPage),
  },
  // Payments to counterparties recorded by hand (BC3, ADR 0053 amendment), linked from both.
  {
    path: 'withholding-checks/payments',
    loadComponent: () => import('./counterparty-payments').then((m) => m.CounterpartyPaymentsPage),
  },
  // Invoices received from suppliers (BC38, ADR 0080), linked from the withholding checks.
  {
    path: 'withholding-checks/supplier-invoices',
    loadComponent: () => import('./supplier-invoices').then((m) => m.SupplierInvoicesPage),
  },
  // Which of them to pay this week, and what settled them (BC70, ADR 0135).
  {
    path: 'withholding-checks/supplier-invoices/to-pay',
    loadComponent: () => import('./supplier-to-pay').then((m) => m.SupplierToPay),
  },
  // A payment file for the bank (BC70, ADR 0179).
  {
    path: 'withholding-checks/supplier-invoices/payment-file',
    loadComponent: () => import('./payment-file').then((m) => m.PaymentFilePage),
  },
  // Which of them the bank paid, by its statement file (BC70, ADR 0178).
  {
    path: 'withholding-checks/supplier-invoices/bank-file',
    loadComponent: () => import('./supplier-bank-file').then((m) => m.SupplierBankFile),
  },
  // Which of them to approve or contest, and the letter (BC124, ADR 0226).
  {
    path: 'withholding-checks/supplier-invoices/answers',
    loadComponent: () => import('./invoice-answers'),
  },
  {
    path: 'withholding-checks/supplier-invoices/:id/contest',
    loadComponent: () => import('./invoice-contest'),
  },
  // One of them against its purchase order (BC13, ADR 0086), linked from both lists.
  {
    path: 'withholding-checks/supplier-invoices/:id/order',
    loadComponent: () => import('./supplier-invoice-order'),
  },
  { path: 'customers', loadComponent: () => import('./customers').then((m) => m.Customers) },
  // Itemised quotations (B1, ADR 0067); one quotation is linked from the list.
  { path: 'quotations', loadComponent: () => import('./quotations').then((m) => m.Quotations) },
  // Quotations without an answer (BC69, ADR 0134); before the one by id.
  {
    path: 'quotations/follow-up',
    loadComponent: () => import('./quotation-follow-up').then((m) => m.QuotationFollowUp),
  },
  // Heat pumps and air conditioners the company offers (BC98, ADR 0219); before the one by id.
  { path: 'quotations/heat-pumps', loadComponent: () => import('./heat-pump-models') },
  {
    path: 'quotations/:id',
    loadComponent: () => import('./quotation').then((m) => m.QuotationPage),
  },
  // Invoices and credit notes to customers (B3, ADR 0068).
  { path: 'invoices', loadChildren: () => import('./invoices.routes') },
  { path: 'settings', loadComponent: () => import('./settings').then((m) => m.Settings) },
  // Questions the law leaves open, answered by the company (ADR 0045), linked from Settings.
  {
    path: 'settings/choices',
    loadComponent: () => import('./company-choices').then((m) => m.CompanyChoicesPage),
  },
  // The company's Peppol provider (BC38, ADR 0205), linked from Settings and from an e-invoice.
  { path: 'settings/peppol', loadComponent: () => import('./peppol-provider') },
  // The company's privacy papers, and its log of requests and incidents (BC63, ADR 0119).
  {
    path: 'settings/privacy-papers',
    loadComponent: () => import('./privacy-papers').then((m) => m.PrivacyPapersPage),
  },
  {
    path: 'settings/privacy-log',
    loadComponent: () => import('./privacy-log').then((m) => m.PrivacyLogPage),
  },
  {
    path: 'settings/privacy-log/:id',
    loadComponent: () => import('./privacy-incident').then((m) => m.PrivacyIncidentPage),
  },
  // A public claim's detailed statement (BC25, ADR 0094), linked from the claim.
  {
    path: 'projects/:id/claims/:claimId/statement',
    loadComponent: () => import('./claim-statement').then((m) => m.ClaimStatementPage),
  },
  // A project's handover dossier (BC40, ADR 0085), linked from Projects & sites.
  {
    path: 'projects/:id/handover',
    loadComponent: () => import('./project-handover').then((m) => m.ProjectHandover),
  },
  // References to the company's prevention documents (BC37, ADR 0084), linked from Settings.
  {
    path: 'settings/prevention',
    loadComponent: () => import('./prevention-documents').then((m) => m.PreventionDocuments),
  },
  // The external prevention service's bill (BC107, ADR 0234), linked from the page above.
  { path: 'settings/prevention-service', loadComponent: () => import('./prevention-service') },
  // The yearly notice about the company doctor, a company choice (BC110, ADR 0235).
  { path: 'settings/dust', loadComponent: () => import('./dust-work') },
  { path: 'settings/competent-persons', loadComponent: () => import('./competent-persons') },
  { path: 'settings/prevention-notice', loadComponent: () => import('./prevention-notice') },
  // The company's contractor recognitions (BC31, ADR 0083), linked from Settings and from a
  // public works contract.
  {
    path: 'settings/recognitions',
    loadComponent: () => import('./company-recognitions').then((m) => m.CompanyRecognitions),
  },
  // What the first-aid card on the worker's phone says (BC44, ADR 0065), linked from the choices.
  {
    path: 'settings/first-aid-card',
    loadComponent: () => import('./first-aid-settings').then((m) => m.FirstAidSettings),
  },
  // The company's working-time arrangements (BC22, ADR 0044 amendment), linked from Settings
  // and from the working-time notes on Hours.
  {
    path: 'settings/working-time',
    loadComponent: () =>
      import('./working-time-arrangements').then((m) => m.WorkingTimeArrangements),
  },
  // The hours the work rules state (BC41, ADR 0063), linked from Settings and from the Plan notes.
  {
    path: 'settings/work-rules',
    loadComponent: () => import('./work-rules-hours').then((m) => m.WorkRulesHoursPage),
  },
  // What the work rules must hold, and the steps of a change (BC108, ADR 0236).
  { path: 'settings/work-rules-text', loadComponent: () => import('./work-rules-text') },
  // The joint committee per staff group, from a date (BC29, ADR 0050), linked from Settings.
  {
    path: 'settings/joint-committee',
    loadComponent: () => import('./joint-committees').then((m) => m.JointCommittees),
  },
  // The collective agreements behind Flie's figures (BC30, ADR 0074), linked from Settings.
  {
    path: 'settings/agreements',
    loadComponent: () => import('./agreement-sources').then((m) => m.AgreementSources),
  },
  // What construction agreements add to the wage (BC35, ADR 0074), linked from the page above.
  {
    path: 'settings/agreements/allowances',
    loadComponent: () => import('./sector-allowances').then((m) => m.SectorAllowances),
  },
  // Permit expiry reminders by e-mail (BC16, ADR 0052), linked from the permit reminder card
  // on Settings.
  {
    path: 'settings/permit-reminders',
    loadComponent: () => import('./permit-reminders').then((m) => m.PermitRemindersPage),
  },
  // The company's own agents and their keys (ADR 0071), linked from Settings.
  {
    path: 'settings/agents',
    loadComponent: () => import('./agents').then((m) => m.Agents),
  },
  // Where an administrator agrees to connect an assistant (ADR 0076); the Worker sends them here.
  {
    path: 'settings/agents/connect',
    loadComponent: () => import('./agent-connect').then((m) => m.AgentConnect),
  },
  // The yearly counts of royal decree no. 213, art. 7 for construction (BC22, ADR 0044), linked
  // from Hours and from the working-time arrangements.
  {
    path: 'yearly-hours',
    loadComponent: () => import('./yearly-hours').then((m) => m.YearlyHoursPage),
  },
  // The invoices for a period, for an inspector's request (ADR 0045 amendment), linked from the
  // invoice archive card and from the receipts page.
  {
    path: 'settings/invoices',
    loadComponent: () => import('./invoice-export').then((m) => m.InvoiceExportPage),
  },
  // The payroll export and agency invoices (BC15, ADR 0038).
  { path: 'payroll', loadChildren: () => import('./payroll.routes') },
  {
    path: 'official-attendance',
    loadComponent: () => import('./official-attendance').then((m) => m.OfficialAttendance),
  },
  { path: 'vehicles', loadComponent: () => import('./vehicles').then((m) => m.Vehicles) },
];
