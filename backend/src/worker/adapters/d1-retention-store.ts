import { RECEIPT_YEARS_DEFAULT } from '../../domain/expense-receipts';
import { COORDINATOR_LINK_DAYS } from '../../domain/retention';
import { DEFAULT_CHOICES } from '../../domain/company-choices';
import { CHECK_HELD } from './d1-withholding-check-store';
import { OLD_PAYMENTS } from './d1-counterparty-payment-store';
import type { LocalDate } from '../../domain/dates';
import {
  AUDIT_OCCURRENCE_ACTIONS,
  AUDIT_RECORD_TYPES,
  type AuditRecordType,
} from '../../domain/retention';
import type { EventType } from '../../domain/time';
import type {
  AuditSweep,
  DeletedEndedRecords,
  DeletedSubmissions,
  DeletedTrips,
  DeletedLendingNotes,
  DeletedWithholdingChecks,
  DeletedAccidents,
  DeletedSickPayClaims,
  DeletedPrivacyLog,
  DeletedInstalledDevices,
  DeletedCounterpartyPayments,
  DeletedSupplierInvoices,
  DeletedPlans,
  DeletedTime,
  DeletedWorkOrders,
  OldTime,
  OldWorkOrder,
  RecordsSweepRecord,
  RetentionPolicy,
  DeletedSnags,
  OldSnag,
  RetentionStore,
  RetentionYears,
  SweepRecord,
} from '../../application/retention-ports';
import { CLEAR_PROPOSAL } from './d1-agent-proposal-store';
import { CLEAR_SEALED_PROPOSALS } from './d1-work-permits';

/** Where the record an audit event describes lives; looked up by primary key. */
const AUDIT_RECORD_TABLES: Readonly<Record<AuditRecordType, string>> = {
  user: 'SELECT 1 FROM users r WHERE r.id = a.resource_id',
  invitation: 'SELECT 1 FROM invitations r WHERE r.id = a.resource_id',
  employer: 'SELECT 1 FROM employers r WHERE r.id = a.resource_id',
  worker: 'SELECT 1 FROM workers r WHERE r.id = a.resource_id',
  engagement: 'SELECT 1 FROM engagements r WHERE r.id = a.resource_id',
  project: 'SELECT 1 FROM projects r WHERE r.id = a.resource_id',
  worksite: 'SELECT 1 FROM worksites r WHERE r.id = a.resource_id',
  assignment: 'SELECT 1 FROM assignments r WHERE r.id = a.resource_id',
  shift: 'SELECT 1 FROM shifts r WHERE r.id = a.resource_id',
  absence: 'SELECT 1 FROM absences r WHERE r.id = a.resource_id',
  'absence-request': 'SELECT 1 FROM absence_requests r WHERE r.id = a.resource_id',
  schedule: 'SELECT 1 FROM schedule_revisions r WHERE r.number = CAST(a.resource_id AS INTEGER)',
  'work-order': 'SELECT 1 FROM work_orders r WHERE r.id = a.resource_id',
  'work-order-material': 'SELECT 1 FROM work_order_materials r WHERE r.id = a.resource_id',
  'time-event': 'SELECT 1 FROM time_events r WHERE r.id = a.resource_id',
  declaration: 'SELECT 1 FROM site_declarations r WHERE r.id = a.resource_id',
  'official-submission': 'SELECT 1 FROM official_submissions r WHERE r.id = a.resource_id',
  vehicle: 'SELECT 1 FROM vehicles r WHERE r.id = a.resource_id',
  'vehicle-assignment': 'SELECT 1 FROM vehicle_assignments r WHERE r.id = a.resource_id',
  trip: 'SELECT 1 FROM vehicle_trips r WHERE r.id = a.resource_id',
  agent: 'SELECT 1 FROM agents r WHERE r.id = a.resource_id',
  'agent-proposal': 'SELECT 1 FROM agent_proposals r WHERE r.id = a.resource_id',
  'project-link': 'SELECT 1 FROM project_links r WHERE r.id = a.resource_id',
  'handover-share': 'SELECT 1 FROM handover_shares r WHERE r.id = a.resource_id',
  customer: 'SELECT 1 FROM customers r WHERE r.id = a.resource_id',
  'customer-invitation': 'SELECT 1 FROM customer_invitations r WHERE r.id = a.resource_id',
  'customer-access': 'SELECT 1 FROM customer_project_access r WHERE r.id = a.resource_id',
  visit: 'SELECT 1 FROM visits r WHERE r.id = a.resource_id',
  'visit-flag': 'SELECT 1 FROM visit_flags r WHERE r.id = a.resource_id',
  'low-emission-zone': 'SELECT 1 FROM low_emission_zones r WHERE r.id = a.resource_id',
  'low-emission-exception': 'SELECT 1 FROM low_emission_exceptions r WHERE r.id = a.resource_id',
  'low-emission-day-pass': 'SELECT 1 FROM low_emission_day_passes r WHERE r.id = a.resource_id',
  'low-emission-derogation': 'SELECT 1 FROM low_emission_derogations r WHERE r.id = a.resource_id',
  'crew-message': 'SELECT 1 FROM crew_messages r WHERE r.id = a.resource_id',
  'site-diary': 'SELECT 1 FROM site_diary_entries r WHERE r.id = a.resource_id',
  'weather-stop': 'SELECT 1 FROM weather_stops r WHERE r.id = a.resource_id',
  'weekend-notice': 'SELECT 1 FROM weekend_work_notices r WHERE r.letter_id = a.resource_id',
  'calendar-entry': 'SELECT 1 FROM calendar_entries r WHERE r.id = a.resource_id',
  'working-time-arrangement':
    'SELECT 1 FROM working_time_arrangements r WHERE r.id = a.resource_id',
  'wage-category': 'SELECT 1 FROM wage_categories r WHERE r.id = a.resource_id',
  'payroll-week': 'SELECT 1 FROM timesheet_approvals r WHERE r.week_start = a.resource_id',
  'team-work-day': 'SELECT 1 FROM team_work_days r WHERE r.id = a.resource_id',
  'travel-day': 'SELECT 1 FROM travel_days r WHERE r.id = a.resource_id',
  'supplement-hours': 'SELECT 1 FROM supplement_hours r WHERE r.id = a.resource_id',
  'own-tools': 'SELECT 1 FROM own_tools r WHERE r.id = a.resource_id',
  'work-rules-hours': 'SELECT 1 FROM work_rules_hours r WHERE r.id = a.resource_id',
  snag: 'SELECT 1 FROM snags r WHERE r.id = a.resource_id',
  'snag-link': 'SELECT 1 FROM snag_links r WHERE r.id = a.resource_id',
  'site-permit': 'SELECT 1 FROM site_permits r WHERE r.id = a.resource_id',
  'site-safety-record': 'SELECT 1 FROM site_safety_records r WHERE r.id = a.resource_id',
  'equipment-inspection': 'SELECT 1 FROM equipment_inspections r WHERE r.id = a.resource_id',
  'company-paper': 'SELECT 1 FROM company_papers r WHERE r.id = a.resource_id',
  'company-paper-copy': 'SELECT 1 FROM company_paper_copies r WHERE r.id = a.resource_id',
  'office-task': 'SELECT 1 FROM office_tasks r WHERE r.id = a.resource_id',
  'office-line-day': 'SELECT 1 FROM office_line_days r WHERE r.id = a.resource_id',
  'office-tick': 'SELECT 1 FROM office_ticks r WHERE r.id = a.resource_id',
  tool: 'SELECT 1 FROM tools r WHERE r.id = a.resource_id',
  'worker-item': 'SELECT 1 FROM worker_items r WHERE r.id = a.resource_id',
  'damage-file': 'SELECT 1 FROM damage_files r WHERE r.id = a.resource_id',
  'vehicle-load': 'SELECT 1 FROM vehicle_loads r WHERE r.id = a.resource_id',
  'vehicle-cost': 'SELECT 1 FROM vehicle_costs r WHERE r.id = a.resource_id',
  'own-premise': 'SELECT 1 FROM own_premises r WHERE r.id = a.resource_id',
  'premise-check': 'SELECT 1 FROM premise_checks r WHERE r.id = a.resource_id',
  'pay-line': 'SELECT 1 FROM pay_lines r WHERE r.id = a.resource_id',
  'pay-day': 'SELECT 1 FROM pay_days r WHERE r.id = a.resource_id',
  'headcount-tick': 'SELECT 1 FROM headcount_ticks r WHERE r.id = a.resource_id',
  'fire-part': 'SELECT 1 FROM fire_parts r WHERE r.id = a.resource_id',
  'fire-drill': 'SELECT 1 FROM fire_drills r WHERE r.id = a.resource_id',
  'term-request': 'SELECT 1 FROM project_term_requests r WHERE r.id = a.resource_id',
  'project-reference': 'SELECT 1 FROM project_references r WHERE r.id = a.resource_id',
  'prevention-service-year': 'SELECT 1 FROM prevention_service_years r WHERE r.id = a.resource_id',
  'prevention-notice': 'SELECT 1 FROM prevention_notices r WHERE r.id = a.resource_id',
  'work-rules-item': 'SELECT 1 FROM work_rules_items r WHERE r.id = a.resource_id',
  'work-rules-change': 'SELECT 1 FROM work_rules_changes r WHERE r.id = a.resource_id',
  'work-rules-copy': 'SELECT 1 FROM work_rules_copies r WHERE r.id = a.resource_id',
  'dust-kind': 'SELECT 1 FROM dust_kinds r WHERE r.id = a.resource_id',
  'vehicle-card': 'SELECT 1 FROM vehicle_cards r WHERE r.id = a.resource_id',
  'heat-pump-model': 'SELECT 1 FROM heat_pump_models r WHERE r.id = a.resource_id',
  'vehicle-tachograph': 'SELECT 1 FROM vehicle_tachographs r WHERE r.vehicle_id = a.resource_id',
  'equipment-abroad': 'SELECT 1 FROM equipment_abroad r WHERE r.id = a.resource_id',
  'hazardous-product': 'SELECT 1 FROM hazardous_products r WHERE r.id = a.resource_id',
  'waste-removal': 'SELECT 1 FROM waste_removals r WHERE r.id = a.resource_id',
  // The second table holds lines that were not sealed yet (ADR 0201).
  accident: `SELECT 1 FROM accident_records r WHERE r.id = a.resource_id
    UNION ALL SELECT 1 FROM accident_log r WHERE r.id = a.resource_id`,
  'privacy-log': 'SELECT 1 FROM privacy_log r WHERE r.id = a.resource_id',
  'maintained-appliance': 'SELECT 1 FROM maintained_appliances r WHERE r.id = a.resource_id',
  'condition-round': 'SELECT 1 FROM condition_rounds r WHERE r.id = a.resource_id',
  'pollution-event': 'SELECT 1 FROM pollution_events r WHERE r.id = a.resource_id',
  'pollution-notice': 'SELECT 1 FROM pollution_notices r WHERE r.id = a.resource_id',
  'sign-record': 'SELECT 1 FROM sign_records r WHERE r.id = a.resource_id',
  'street-record': 'SELECT 1 FROM street_records r WHERE r.id = a.resource_id',
  'site-power': 'SELECT 1 FROM site_power_cards r WHERE r.id = a.resource_id',
  'pumping-job': 'SELECT 1 FROM pumping_jobs r WHERE r.id = a.resource_id',
  'pumping-reading': 'SELECT 1 FROM pumping_readings r WHERE r.id = a.resource_id',
  'access-notice': 'SELECT 1 FROM site_access_notices r WHERE r.id = a.resource_id',
  'sick-pay-claim': 'SELECT 1 FROM sick_pay_claims r WHERE r.id = a.resource_id',
  'leave-allowance': 'SELECT 1 FROM leave_allowances r WHERE r.id = a.resource_id',
  training: 'SELECT 1 FROM trainings r WHERE r.id = a.resource_id',
  apprentice: 'SELECT 1 FROM apprentices r WHERE r.id = a.resource_id',
  'flexi-job': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'student-contract': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'worker-request': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'weather-notice-number': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'dimona-reference': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'permit-renewal': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'nine-points': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'fitness-decision': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'away-stay': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'wage-claim': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'competent-person': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'scaffold-inspection': 'SELECT 1 FROM scaffold_inspections r WHERE r.id = a.resource_id',
  'prevention-contact': 'SELECT 1 FROM sealed_company_records r WHERE r.id = a.resource_id',
  'contract-kind': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'long-service': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'driver-card': 'SELECT 1 FROM sealed_worker_records r WHERE r.id = a.resource_id',
  'working-partner': 'SELECT 1 FROM sealed_employer_records r WHERE r.id = a.resource_id',
  'company-contact': 'SELECT 1 FROM sealed_employer_records r WHERE r.id = a.resource_id',
  'vehicle-letter': 'SELECT 1 FROM vehicle_letters r WHERE r.id = a.resource_id',
  'bankruptcy-file': 'SELECT 1 FROM bankruptcy_files r WHERE r.id = a.resource_id',
  shortcoming: 'SELECT 1 FROM shortcomings r WHERE r.id = a.resource_id',
  'payment-hold': 'SELECT 1 FROM payment_holds r WHERE r.id = a.resource_id',
  'recall-notice': 'SELECT 1 FROM recall_notices r WHERE r.id = a.resource_id',
  'inspection-visit': 'SELECT 1 FROM inspection_visits r WHERE r.id = a.resource_id',
  'letter-mail': 'SELECT 1 FROM letter_mails r WHERE r.id = a.resource_id',
  'after-sales-file': 'SELECT 1 FROM after_sales_files r WHERE r.id = a.resource_id',
  'held-amount': 'SELECT 1 FROM held_amounts r WHERE r.id = a.resource_id',
  'maintenance-contract': 'SELECT 1 FROM maintenance_contracts r WHERE r.id = a.resource_id',
  'expense-receipt': 'SELECT 1 FROM expense_receipts r WHERE r.id = a.resource_id',
  'purchase-request': 'SELECT 1 FROM purchase_requests r WHERE r.id = a.resource_id',
  'purchase-order': 'SELECT 1 FROM purchase_orders r WHERE r.id = a.resource_id',
  'purchase-delivery': 'SELECT 1 FROM purchase_deliveries r WHERE r.id = a.resource_id',
  'withholding-check': 'SELECT 1 FROM withholding_checks r WHERE r.id = a.resource_id',
  'counterparty-payment': 'SELECT 1 FROM counterparty_payments r WHERE r.id = a.resource_id',
  'supplier-invoice': 'SELECT 1 FROM supplier_invoices r WHERE r.id = a.resource_id',
  'vehicle-paper': 'SELECT 1 FROM vehicle_papers r WHERE r.id = a.resource_id',
  'lending-note': 'SELECT 1 FROM lending_notes r WHERE r.id = a.resource_id',
  'welcome-record': 'SELECT 1 FROM welcome_records r WHERE r.id = a.resource_id',
  'workstation-sheet': 'SELECT 1 FROM workstation_sheets r WHERE r.engagement_id = a.resource_id',
  'tax-code': 'SELECT 1 FROM invoice_tax_codes r WHERE r.id = a.resource_id',
  'quotation-tax-code': 'SELECT 1 FROM invoice_tax_codes r WHERE r.id = a.resource_id',
  quotation: 'SELECT 1 FROM quotations r WHERE r.id = a.resource_id',
  'quotation-revision': 'SELECT 1 FROM quotation_revisions r WHERE r.id = a.resource_id',
  invoice: 'SELECT 1 FROM invoices r WHERE r.id = a.resource_id',
  'invoice-line': 'SELECT 1 FROM invoice_lines r WHERE r.id = a.resource_id',
};
const OCCURRENCES = AUDIT_OCCURRENCE_ACTIONS.map((action) => `'${action}'`).join(', ');
/** 1 when the event may go: an occurrence, or about a record that no longer exists. */
const AUDIT_GONE = `CASE
  WHEN a.action IN (${OCCURRENCES}) THEN 1
  ${AUDIT_RECORD_TYPES.map((type) => `WHEN a.resource_type = '${type}' THEN NOT EXISTS (${AUDIT_RECORD_TABLES[type]})`).join('\n  ')}
  ELSE 0 END`;

interface PolicyRow {
  time_record_years: number | null;
  plan_years: number | null;
  work_order_years: number | null;
  audit_years: number | null;
  ended_record_years: number | null;
  official_submission_years: number | null;
  mileage_years: number | null;
  receipt_years: number;
  coordinator_link_days: number;
  version: number;
}

/*
 * Ended-record retention (ADR 0012, amendment of 30 November 2026). ?1 is the cutoff day,
 * ?2 its start as an instant and ?3 the limit per kind. A worker or site still "has kept
 * records" while a time record, plan or work order dated before the cutoff refers to it:
 * those are the records an ended engagement or assignment could still be needed to explain.
 */
const WORKER_HAS_OLD = (worker: string): string => `(
  EXISTS (SELECT 1 FROM time_events t WHERE t.worker_id = ${worker} AND t.occurred_at < ?2)
  OR EXISTS (SELECT 1 FROM time_adjustments t WHERE t.worker_id = ${worker} AND t.occurred_at < ?2)
  OR EXISTS (SELECT 1 FROM timesheets t WHERE t.worker_id = ${worker} AND t.week_start < ?1)
  OR EXISTS (SELECT 1 FROM timesheet_approvals t WHERE t.worker_id = ${worker} AND t.week_start < ?1)
  OR EXISTS (SELECT 1 FROM shifts t WHERE t.worker_id = ${worker} AND t.shift_date < ?1)
  OR EXISTS (SELECT 1 FROM absences t WHERE t.worker_id = ${worker} AND t.absence_date < ?1)
  OR EXISTS (SELECT 1 FROM absence_requests t WHERE t.worker_id = ${worker} AND t.first_date < ?1)
  OR EXISTS (SELECT 1 FROM agency_invoice_lines t WHERE t.worker_id = ${worker} AND t.week_start < ?1)
  OR EXISTS (SELECT 1 FROM travel_days t WHERE t.worker_id = ${worker} AND t.travel_date < ?1)
  OR EXISTS (SELECT 1 FROM supplement_hours t WHERE t.worker_id = ${worker} AND t.work_date < ?1)
  OR EXISTS (SELECT 1 FROM team_work_members m JOIN team_work_days d ON d.id = m.team_work_id
    WHERE m.worker_id = ${worker} AND d.work_date < ?1)
  OR EXISTS (SELECT 1 FROM work_orders t WHERE t.assignee_worker_id = ${worker} AND t.planned_on < ?1))`;
const SITE_HAS_OLD = (site: string): string => `(
  EXISTS (SELECT 1 FROM time_events t WHERE t.worksite_id = ${site} AND t.occurred_at < ?2)
  OR EXISTS (SELECT 1 FROM time_adjustments t WHERE t.worksite_id = ${site} AND t.occurred_at < ?2)
  OR EXISTS (SELECT 1 FROM shifts t WHERE t.worksite_id = ${site} AND t.shift_date < ?1)
  OR EXISTS (SELECT 1 FROM work_orders t WHERE t.worksite_id = ${site} AND t.planned_on < ?1))`;
/** A worker or site row goes only when nothing at all refers to it any more. */
// Two groups in each list below: SQLite refuses an expression more than 100 levels deep, and every
// OR of one long chain is a level. Add a new table to the shorter group.
const WORKER_REFERENCED = `((
  EXISTS (SELECT 1 FROM engagements t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM accident_log t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM privacy_log t WHERE t.worker_id = w.id)
  -- Work on a refrigerant is kept five years at least (BC57), with who did it.
  OR EXISTS (SELECT 1 FROM appliance_visits t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM vehicle_letters t WHERE t.worker_id = w.id)
  -- Things handed to them (BC72) go first, once returned or once they left before the cutoff.
  OR EXISTS (SELECT 1 FROM worker_items t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM sick_pay_claims t WHERE t.worker_id = w.id)
  -- Encrypted records (ADR 0153) go with their engagement or by the year of the request.
  OR EXISTS (SELECT 1 FROM sealed_worker_records t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM sealed_company_records t WHERE t.worker_id = w.id)
  -- A training goes whole, with everybody who followed it (BC74).
  OR EXISTS (SELECT 1 FROM training_attendance t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM assignments t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM time_events t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM time_adjustments t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM timesheets t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM timesheet_approvals t WHERE t.worker_id = w.id)
  ) OR (EXISTS (SELECT 1 FROM shifts t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM absences t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM absence_requests t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM work_orders t WHERE t.assignee_worker_id = w.id)
  OR EXISTS (SELECT 1 FROM official_submissions t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM vehicle_assignments t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM vehicle_trips t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM crew_message_recipients t WHERE t.worker_id = w.id)
  -- Economic-unemployment notices (BC42 Part B) go under plan retention first.
  OR EXISTS (SELECT 1 FROM economic_unemployment_notice_workers t WHERE t.worker_id = w.id)
  -- Agency invoice lines (BC15), daily travel and hours with a supplement (BC35) and confirmed team work (BC51) go with the
  -- worker's time under time-record retention.
  OR EXISTS (SELECT 1 FROM agency_invoice_lines t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM travel_days t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM supplement_hours t WHERE t.worker_id = w.id)
  OR EXISTS (SELECT 1 FROM team_work_members t WHERE t.worker_id = w.id)
  -- The accident log (BC37) follows the company's own number of years.
  OR EXISTS (SELECT 1 FROM accident_records t WHERE t.worker_id = w.id)))`;
const SITE_REFERENCED = `((
  EXISTS (SELECT 1 FROM assignments t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM time_events t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM time_adjustments t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM time_corrections t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM shifts t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM work_orders t WHERE t.worksite_id = s.id)
  -- Confirmed team work (BC51) goes with its members' time records first.
  OR EXISTS (SELECT 1 FROM team_work_days t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM official_submissions t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM compliance_evidence t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM vehicle_trips t WHERE t.worksite_id = s.id)
  -- Waste removals (BC52, ADR 0115) go in their own step once their period has passed.
  OR EXISTS (SELECT 1 FROM waste_removals t WHERE t.worksite_id = s.id)
  -- Plans kept against a low-emission warning (BC21) go first, below, once their day is past.
  OR EXISTS (SELECT 1 FROM low_emission_exceptions t WHERE t.worksite_id = s.id)
  -- Customer visits (BC18) dated before the cutoff go first, below; a later one keeps the site.
  OR EXISTS (SELECT 1 FROM visits t WHERE t.worksite_id = s.id)
  -- Crew messages (BC20) go under plan retention first; a later one keeps the site.
  OR EXISTS (SELECT 1 FROM crew_messages t WHERE t.worksite_id = s.id)
  -- Site diary entries (BC7) go under plan retention first; a later one keeps the site.
  OR EXISTS (SELECT 1 FROM site_diary_entries t WHERE t.worksite_id = s.id)
  -- Weather stops (BC6) go under plan retention first; a later one keeps the site.
  OR EXISTS (SELECT 1 FROM weather_stops t WHERE t.worksite_id = s.id)
  -- So do the letters on weekend work (BC22).
  OR EXISTS (SELECT 1 FROM weekend_work_notices n WHERE n.worksite_id = s.id)
  -- Economic-unemployment notices posted at the site (BC42 Part B) likewise.
  ) OR (EXISTS (SELECT 1 FROM economic_unemployment_notices t WHERE t.worksite_id = s.id)
  -- Snags (BC19) go under work-order retention once accepted; an unaccepted one keeps the site.
  OR EXISTS (SELECT 1 FROM snags t WHERE t.worksite_id = s.id)
  -- Read-only snag links (BC19) go within weeks of the archive (deleteSpentSnagLinks).
  OR EXISTS (SELECT 1 FROM snag_links t WHERE t.worksite_id = s.id)
  ) OR (
  -- Photos of the street and neighbours, and access notices (BC54), go after their own years.
  EXISTS (SELECT 1 FROM condition_rounds t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM site_access_notices t WHERE t.worksite_id = s.id)
  -- Pollution (BC84) and signs (BC87) of an archived site go earlier the same night, with their photos.
  OR EXISTS (SELECT 1 FROM pollution_events t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM sign_records t WHERE t.worksite_id = s.id)
  -- Ground findings (BC27) go with their work order, which keeps the site already.
  OR EXISTS (SELECT 1 FROM ground_findings t WHERE t.worksite_id = s.id)) OR (
  -- Expense receipts (BC14) keep their site until the photo retention period removes them.
  EXISTS (SELECT 1 FROM expense_receipts t WHERE t.worksite_id = s.id)
  -- An earlier rejection may name another site than its receipt does now (ADR 0037 amendment).
  OR EXISTS (SELECT 1 FROM expense_receipt_rejections t WHERE t.worksite_id = s.id)
  -- Purchase requests and orders (BC13) keep their site until their own period removes them.
  OR EXISTS (SELECT 1 FROM purchase_requests t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM purchase_orders t WHERE t.worksite_id = s.id)
  -- A file about a party who did not deliver (BC86) goes after its own years, once closed.
  OR EXISTS (SELECT 1 FROM shortcomings t WHERE t.worksite_id = s.id)
  -- An appliance in service (BC57) keeps its address; one that ended goes first, below.
  OR EXISTS (SELECT 1 FROM maintained_appliances t WHERE t.worksite_id = s.id)
  -- So do a maintenance contract that runs (BC76) and a complaint after handover (BC64), which
  -- goes after the years on Company choices.
  OR EXISTS (SELECT 1 FROM maintenance_contracts t WHERE t.worksite_id = s.id)
  OR EXISTS (SELECT 1 FROM after_sales_files t WHERE t.worksite_id = s.id)
  -- And a visit by an inspectorate (BC92), which goes after its own years there.
  OR EXISTS (SELECT 1 FROM inspection_visits t WHERE t.worksite_id = s.id)
  -- And whom the company told about a faulty product there (BC106), solved or not.
  OR EXISTS (SELECT 1 FROM recall_notices t WHERE t.worksite_id = s.id)
  -- Workers' plans and "what changed" are read from the newest two published schedules,
  -- which hold shifts as JSON; a site named in one of them stays.
  OR EXISTS (SELECT 1 FROM schedule_revisions r
    WHERE r.number >= (SELECT max(number) - 1 FROM schedule_revisions) AND instr(r.shifts, s.id) > 0)
  OR EXISTS (SELECT 1 FROM schedule_revision_parts p
    WHERE p.revision_number >= (SELECT max(number) - 1 FROM schedule_revisions)
      AND instr(p.shifts, s.id) > 0)))`;
/** Days of team work before a date that have no member left. */
const EMPTY_TEAM_DAYS = `SELECT d.id FROM team_work_days d WHERE d.work_date < ?1
  AND NOT EXISTS (SELECT 1 FROM team_work_members m WHERE m.team_work_id = d.id)`;
/*
 * Customers (BC18, ADR 0029 amendment): deactivated before the cutoff instant. The same ordered
 * query picks them in every statement of the batch, so their rows go first and the customer last.
 */
const OLD_CUSTOMERS = `SELECT c.id FROM customers c
  WHERE c.state = 'deactivated' AND c.deactivated_at < ?2 ORDER BY c.deactivated_at, c.id LIMIT ?3`;
/*
 * Customer visits dated before the cutoff day, on a site or project archived before the cutoff
 * instant. Five times the per-kind limit, since a site can hold many visits.
 */
const OLD_VISITS = `SELECT v.id FROM visits v
  JOIN worksites s ON s.id = v.worksite_id JOIN projects p ON p.id = v.project_id
  WHERE v.visit_date < ?1
    AND ((s.state = 'archived' AND s.updated_at < ?2) OR (p.state = 'archived' AND p.updated_at < ?2))
  ORDER BY v.visit_date, v.id LIMIT ?3 * 5`;

/** One statement of the ended-record batch; `count` names the total its changes add to. */
interface EndedDelete {
  readonly count?: keyof DeletedEndedRecords;
  readonly sql: string;
}

const OLD_TRAININGS = `SELECT t.id FROM trainings t WHERE t.ends_on < ?1 AND ?2 IS NOT NULL
  ORDER BY t.ends_on, t.id LIMIT ?3`;

const ENDED_DELETES: readonly EndedDelete[] = [
  // Plans kept against a low-emission warning (BC21, ADR 0035) dated before the cutoff day, so
  // they no longer keep their vehicle or site.
  {
    sql: `DELETE FROM low_emission_exceptions WHERE id IN (
     SELECT id FROM low_emission_exceptions WHERE day < ?1 ORDER BY day LIMIT ?3 * 5)`,
  },
  // Day passes recorded for a vehicle (ADR 0035 amendment of 5 December 2026) dated before the
  // cutoff day, so they no longer keep their vehicle.
  {
    sql: `DELETE FROM low_emission_day_passes WHERE id IN (
     SELECT id FROM low_emission_day_passes WHERE day < ?1 ORDER BY day LIMIT ?3 * 5)`,
  },
  // Derogations and permits whose last day lies before the cutoff day (migration 0214).
  {
    sql: `DELETE FROM low_emission_derogations WHERE id IN (
     SELECT id FROM low_emission_derogations WHERE last_day < ?1 ORDER BY last_day LIMIT ?3 * 5)`,
  },
  {
    count: 'assignments',
    sql: `DELETE FROM assignments WHERE id IN (
     SELECT a.id FROM assignments a
     WHERE a.ends_on IS NOT NULL AND a.ends_on < ?1
       AND NOT ${WORKER_HAS_OLD('a.worker_id')} AND NOT ${SITE_HAS_OLD('a.worksite_id')}
     LIMIT ?3)`,
  },
  // A new worker's welcome and an agency worker's workstation sheet (BC44, ADR 0065) go with
  // their engagement, just before it.
  ...['welcome_records', 'workstation_sheets'].map((table) => ({
    sql: `DELETE FROM ${table} WHERE engagement_id IN (
     SELECT e.id FROM engagements e
     WHERE e.ends_on IS NOT NULL AND e.ends_on < ?1 AND NOT ${WORKER_HAS_OLD('e.worker_id')}
     LIMIT ?3)`,
  })),
  // Encrypted records (ADR 0153): what belongs to an engagement with it, a written
  // request by the end of its year; also while the choice is off.
  {
    sql: `DELETE FROM sealed_worker_records WHERE engagement_id IN (
     SELECT e.id FROM engagements e
     WHERE e.ends_on IS NOT NULL AND e.ends_on < ?1 AND NOT ${WORKER_HAS_OLD('e.worker_id')}
     LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM sealed_worker_records WHERE id IN (
     SELECT r.id FROM sealed_worker_records r WHERE r.kept_from < ?1 AND ?2 IS NOT NULL
     ORDER BY r.kept_from, r.id LIMIT ?3)`,
  },
  // An own worker on the notice about the company doctor (ADR 0235), once their work here ended
  // before the cutoff day.
  {
    sql: `DELETE FROM sealed_company_records WHERE id IN (
     SELECT r.id FROM sealed_company_records r JOIN engagements e ON e.worker_id = r.worker_id
     GROUP BY r.id HAVING MAX(COALESCE(e.ends_on, '9999')) < ?1 LIMIT ?3)`,
  },
  // People at a company (ADR 0203): a working partner whose activity ended before the cutoff, and
  // everybody at a company archived before it.
  {
    sql: `DELETE FROM sealed_employer_records WHERE id IN (
     SELECT r.id FROM sealed_employer_records r JOIN employers e ON e.id = r.employer_id
     WHERE r.kept_from < ?1 OR (e.state = 'archived' AND e.updated_at < ?2)
     ORDER BY r.id LIMIT ?3)`,
  },
  {
    count: 'engagements',
    sql: `DELETE FROM engagements WHERE id IN (
     SELECT e.id FROM engagements e
     WHERE e.ends_on IS NOT NULL AND e.ends_on < ?1 AND NOT ${WORKER_HAS_OLD('e.worker_id')}
     LIMIT ?3) AND NOT EXISTS (
       SELECT 1 FROM sealed_worker_records r WHERE r.engagement_id = engagements.id)`,
  },
  // Things handed to a worker (BC72, ADR 0138): returned before the cutoff day, or never returned
  // by somebody whose last engagement ended before it; also while the choice is off.
  {
    sql: `DELETE FROM worker_items WHERE id IN (
     SELECT i.id FROM worker_items i
     WHERE i.returned_on < ?1 OR (i.given_on < ?1 AND NOT EXISTS (
       SELECT 1 FROM engagements e WHERE e.worker_id = i.worker_id
         AND (e.ends_on IS NULL OR e.ends_on >= ?1)))
     ORDER BY i.given_on, i.id LIMIT ?3 * 5)`,
  },
  // Trainings (BC74, ADR 0143) and apprenticeships (BC75, ADR 0144) that ended before the cutoff.
  { sql: `DELETE FROM training_attendance WHERE training_id IN (${OLD_TRAININGS})` },
  { sql: `DELETE FROM trainings WHERE id IN (${OLD_TRAININGS})` },
  {
    sql: `DELETE FROM apprentices WHERE id IN (
     SELECT p.id FROM apprentices p WHERE p.ends_on < ?1 AND ?2 IS NOT NULL
     ORDER BY p.ends_on, p.id LIMIT ?3)`,
  },
  // A former worker: no login, deactivated before the cutoff, and nothing left that refers to
  // them. Their name goes with the row; no snapshot or audit detail holds it (ADR 0013).
  // A former worker's restricted national number and dossier documents (BC4, ADR 0031) go with
  // them; the worker follows once they are gone.
  {
    sql: `DELETE FROM dossier_documents WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM worker_official_ids WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  // Their safety qualifications (BC8, ADR 0039) go the same way, with their safety profile.
  {
    sql: `DELETE FROM safety_qualifications WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM worker_safety_profiles WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  // Their overtime and Saturday agreements (BC22, ADR 0044) and wage categories (BC35, ADR 0077).
  {
    sql: `DELETE FROM working_time_arrangements WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM wage_categories WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM own_tools WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  // Their yearly holiday days (BC71, ADR 0142), and their apprenticeship without a last day or as
  // somebody's mentor (BC75, ADR 0144).
  {
    sql: `DELETE FROM leave_allowances WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM apprentices WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  {
    sql: `UPDATE apprentices SET mentor_worker_id = NULL, version = version + 1
     WHERE mentor_worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  // Their lending notes (BC26, ADR 0047 amendment) lose the link and keep the company facts,
  // which go under their own period (deleteOldLendingNotes).
  {
    sql: `UPDATE lending_notes SET worker_id = NULL WHERE worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
     LIMIT ?3)`,
  },
  // A former worker deleted next takes a site coordinator's link to them along (BC23); the
  // company and the dates stay.
  {
    sql: `UPDATE site_coordination SET coordinator_worker_id = NULL, version = version + 1
     WHERE coordinator_worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
       AND NOT EXISTS (SELECT 1 FROM lending_notes t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM worker_official_ids t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM dossier_documents t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM safety_qualifications t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM worker_safety_profiles t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM working_time_arrangements t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM wage_categories t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM own_tools t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM leave_allowances t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM apprentices t WHERE w.id IN (t.worker_id, t.mentor_worker_id))
       AND EXISTS (SELECT 1 FROM site_coordination t WHERE t.coordinator_worker_id = w.id)
     LIMIT ?3)`,
  },
  // A former worker about to be deleted no longer gives first aid (BC44); the phone's card already
  // leaves out anyone inactive.
  {
    sql: `DELETE FROM first_aid_card_workers WHERE worker_id IN (
     SELECT f.worker_id FROM first_aid_card_workers f JOIN workers w ON w.id = f.worker_id
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2
     LIMIT ?3)`,
  },
  // A former worker deleted next takes their name off a welcome where they accompanied a
  // newcomer (BC44); the newcomer's welcome and its day stay.
  {
    sql: `UPDATE welcome_records SET accompanied_by_worker_id = NULL WHERE accompanied_by_worker_id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
       AND NOT EXISTS (SELECT 1 FROM lending_notes t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM worker_official_ids t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM dossier_documents t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM safety_qualifications t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM worker_safety_profiles t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM working_time_arrangements t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM wage_categories t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM own_tools t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM leave_allowances t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM apprentices t WHERE w.id IN (t.worker_id, t.mentor_worker_id))
       AND EXISTS (SELECT 1 FROM welcome_records t WHERE t.accompanied_by_worker_id = w.id)
     LIMIT ?3)`,
  },
  {
    count: 'workers',
    sql: `DELETE FROM workers WHERE id IN (
     SELECT w.id FROM workers w
     WHERE w.user_id IS NULL AND w.active = 0 AND w.updated_at < ?2 AND NOT ${WORKER_REFERENCED}
       AND NOT EXISTS (SELECT 1 FROM lending_notes t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM worker_official_ids t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM dossier_documents t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM safety_qualifications t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM worker_safety_profiles t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM working_time_arrangements t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM wage_categories t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM own_tools t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM leave_allowances t WHERE t.worker_id = w.id)
       AND NOT EXISTS (SELECT 1 FROM apprentices t WHERE w.id IN (t.worker_id, t.mentor_worker_id))
       AND NOT EXISTS (SELECT 1 FROM site_coordination t WHERE t.coordinator_worker_id = w.id)
     LIMIT ?3)`,
  },
  // Customer visits go before their site: flags and history first, then the visit.
  { sql: `DELETE FROM visit_flags WHERE visit_id IN (${OLD_VISITS})` },
  { sql: `DELETE FROM visit_changes WHERE visit_id IN (${OLD_VISITS})` },
  {
    count: 'visits',
    sql: `DELETE FROM visits WHERE id IN (${OLD_VISITS})
       AND NOT EXISTS (SELECT 1 FROM visit_flags t WHERE t.visit_id = visits.id)
       AND NOT EXISTS (SELECT 1 FROM visit_changes t WHERE t.visit_id = visits.id)`,
  },
  // Site permits (BC16, ADR 0036) whose last day is before the cutoff day; a site keeps the
  // permits still in their period, and goes once none is left. A permit waits for its file, which
  // the site's own nightly run removes first (ADR 0167). Their e-mailed reminders
  // (ADR 0052) go first, with any whose permit is already gone.
  {
    sql: `DELETE FROM site_permit_reminders WHERE permit_id IN (
     SELECT p.id FROM site_permits p WHERE p.valid_until < ?1 AND p.object_key IS NULL ORDER BY p.valid_until, p.id LIMIT ?3)
     OR NOT EXISTS (SELECT 1 FROM site_permits p WHERE p.id = site_permit_reminders.permit_id)`,
  },
  {
    count: 'sitePermits',
    sql: `DELETE FROM site_permits WHERE id IN (
     SELECT p.id FROM site_permits p WHERE p.valid_until < ?1 AND p.object_key IS NULL ORDER BY p.valid_until, p.id LIMIT ?3)`,
  },
  // Appliances (BC57, ADR 0116) that ended before the cutoff day, with their visits, and never
  // within five years: Regulation (EU) 2024/573, art. 7, keeps records of refrigerants that long.
  // For one still in service, old visits go once two newer ones of their kind exist, so the last
  // service and the one before it stay readable. Also while the register is switched off.
  {
    sql: `DELETE FROM appliance_visits WHERE appliance_id IN (
     SELECT a.id FROM maintained_appliances a
     WHERE a.ended_on < ?1 AND a.ended_on < date('now', '-5 years')
       AND NOT EXISTS (SELECT 1 FROM appliance_visits n WHERE n.appliance_id = a.id
         AND (n.done_on >= ?1 OR n.done_on >= date('now', '-5 years')))
     ORDER BY a.ended_on, a.id LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM maintained_appliances WHERE id IN (
     SELECT a.id FROM maintained_appliances a
     WHERE a.ended_on < ?1 AND a.ended_on < date('now', '-5 years')
       AND NOT EXISTS (SELECT 1 FROM appliance_visits n WHERE n.appliance_id = a.id
         AND (n.done_on >= ?1 OR n.done_on >= date('now', '-5 years')))
     ORDER BY a.ended_on, a.id LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM appliance_visits WHERE id IN (
     SELECT v.id FROM appliance_visits v
     WHERE v.done_on < ?1 AND v.done_on < date('now', '-5 years')
       AND (SELECT COUNT(*) FROM appliance_visits n WHERE n.appliance_id = v.appliance_id
         AND n.kind = v.kind AND n.done_on > v.done_on) >= 2
     ORDER BY v.done_on, v.id LIMIT ?3)`,
  },
  // Maintenance contracts (BC76, ADR 0132) somebody ended, or whose period ended without a renewal,
  // before the cutoff day.
  {
    sql: `DELETE FROM maintenance_contracts WHERE id IN (
     SELECT c.id FROM maintenance_contracts c
     WHERE COALESCE(c.ended_on, CASE WHEN c.renewal_months IS NULL THEN c.ends_on END) < ?1
     ORDER BY c.id LIMIT ?3)`,
  },
  // A site's declarations of works go with it; the site follows once none is left.
  {
    sql: `DELETE FROM site_declarations WHERE worksite_id IN (
     SELECT s.id FROM worksites s
     WHERE s.state = 'archived' AND s.updated_at < ?2 AND NOT ${SITE_REFERENCED}
     LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM site_official_places WHERE worksite_id IN (
     SELECT s.id FROM worksites s
     WHERE s.state = 'archived' AND s.updated_at < ?2 AND NOT ${SITE_REFERENCED}
     LIMIT ?3)`,
  },
  // Which low-emission zone the site lies in (BC21) goes with it.
  {
    sql: `DELETE FROM low_emission_zone_sites WHERE worksite_id IN (
     SELECT s.id FROM worksites s
     WHERE s.state = 'archived' AND s.updated_at < ?2 AND NOT ${SITE_REFERENCED}
     LIMIT ?3)`,
  },
  // The safety qualifications the company required there (BC8) go with it.
  {
    sql: `DELETE FROM worksite_safety_requirements WHERE worksite_id IN (
     SELECT s.id FROM worksites s
     WHERE s.state = 'archived' AND s.updated_at < ?2 AND NOT ${SITE_REFERENCED}
     LIMIT ?3)`,
  },
  // Whether it was a temporary or mobile construction site (BC8) goes with it.
  {
    sql: `DELETE FROM worksite_temporary_mobile WHERE worksite_id IN (
     SELECT s.id FROM worksites s
     WHERE s.state = 'archived' AND s.updated_at < ?2 AND NOT ${SITE_REFERENCED}
     LIMIT ?3)`,
  },
  // Its prior notice and coordination facts (BC23, ADR 0046) go with it.
  {
    sql: `DELETE FROM site_coordination WHERE worksite_id IN (
     SELECT s.id FROM worksites s
     WHERE s.state = 'archived' AND s.updated_at < ?2 AND NOT ${SITE_REFERENCED}
     LIMIT ?3)`,
  },
  // So do the references to its risk assessments and toolbox talks (BC37, ADR 0089).
  {
    sql: `DELETE FROM site_safety_records WHERE worksite_id IN (
     SELECT s.id FROM worksites s
     WHERE s.state = 'archived' AND s.updated_at < ?2 AND NOT ${SITE_REFERENCED}
     LIMIT ?3)`,
  },
  {
    count: 'worksites',
    sql: `DELETE FROM worksites WHERE id IN (
     SELECT s.id FROM worksites s
     WHERE s.state = 'archived' AND s.updated_at < ?2 AND NOT ${SITE_REFERENCED}
       AND NOT EXISTS (SELECT 1 FROM site_declarations t WHERE t.worksite_id = s.id)
       AND NOT EXISTS (SELECT 1 FROM site_official_places t WHERE t.worksite_id = s.id)
       AND NOT EXISTS (SELECT 1 FROM low_emission_zone_sites t WHERE t.worksite_id = s.id)
       AND NOT EXISTS (SELECT 1 FROM worksite_safety_requirements t WHERE t.worksite_id = s.id)
       AND NOT EXISTS (SELECT 1 FROM worksite_temporary_mobile t WHERE t.worksite_id = s.id)
       AND NOT EXISTS (SELECT 1 FROM site_permits t WHERE t.worksite_id = s.id)
       AND NOT EXISTS (SELECT 1 FROM site_coordination t WHERE t.worksite_id = s.id)
       AND NOT EXISTS (SELECT 1 FROM site_safety_records t WHERE t.worksite_id = s.id)
     LIMIT ?3)`,
  },
  // A customer deactivated before the cutoff goes with everything held about them: their
  // notes, sessions, invitations (and sign-in attempts naming one) and access rows.
  { sql: `DELETE FROM visit_flags WHERE customer_id IN (${OLD_CUSTOMERS})` },
  { sql: `DELETE FROM customer_sessions WHERE customer_id IN (${OLD_CUSTOMERS})` },
  {
    sql: `DELETE FROM auth_flows WHERE customer_invitation_id IN (
     SELECT id FROM customer_invitations WHERE customer_id IN (${OLD_CUSTOMERS}))`,
  },
  { sql: `DELETE FROM customer_invitations WHERE customer_id IN (${OLD_CUSTOMERS})` },
  // An extra they approved (BC10, ADR 0163) stays with the quotation, without a link to them; that
  // they received a handover file (BC40, ADR 0164) goes.
  {
    sql: `UPDATE quotation_extras SET customer_id = NULL WHERE customer_id IN (${OLD_CUSTOMERS})`,
  },
  {
    sql: `UPDATE quotation_answers SET customer_id = NULL WHERE customer_id IN (${OLD_CUSTOMERS})`,
  },
  { sql: `DELETE FROM handover_receipts WHERE customer_id IN (${OLD_CUSTOMERS})` },
  // The signed copies of quotations (BC69, ADR 0067) hold a customer's name and signature. They
  // go with a customer of the project, before the access rows that say who that is, and once the
  // project was archived before the cutoff. The next sweep of files deletes them.
  {
    sql: `UPDATE quotation_signed_copies SET revision_id = NULL WHERE id IN (
     SELECT s.id FROM quotation_signed_copies s
       JOIN quotation_revisions r ON r.id = s.revision_id
       JOIN quotations q ON q.id = r.quotation_id JOIN projects p ON p.id = q.project_id
     WHERE (p.state = 'archived' AND p.updated_at < ?2)
       OR p.id IN (SELECT a.project_id FROM customer_project_access a
         WHERE a.customer_id IN (${OLD_CUSTOMERS})))`,
  },
  // Access rows of those customers, and any access that ended before the cutoff day or is to a
  // project archived before the cutoff, so it no longer keeps that project.
  {
    count: 'customerAccess',
    sql: `DELETE FROM customer_project_access WHERE id IN (
     SELECT a.id FROM customer_project_access a JOIN projects p ON p.id = a.project_id
     WHERE a.customer_id IN (${OLD_CUSTOMERS})
       OR (a.ends_on IS NOT NULL AND a.ends_on < ?1)
       OR (p.state = 'archived' AND p.updated_at < ?2)
     LIMIT ?3 * 5)`,
  },
  {
    count: 'customers',
    sql: `DELETE FROM customers WHERE id IN (${OLD_CUSTOMERS})
       AND NOT EXISTS (SELECT 1 FROM visit_flags t WHERE t.customer_id = customers.id)
       AND NOT EXISTS (SELECT 1 FROM customer_sessions t WHERE t.customer_id = customers.id)
       AND NOT EXISTS (SELECT 1 FROM customer_invitations t WHERE t.customer_id = customers.id)
       AND NOT EXISTS (SELECT 1 FROM quotation_extras t WHERE t.customer_id = customers.id)
       AND NOT EXISTS (SELECT 1 FROM quotation_answers t WHERE t.customer_id = customers.id)
       AND NOT EXISTS (SELECT 1 FROM handover_receipts t WHERE t.customer_id = customers.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.customer_id = customers.id)`,
  },
  // Photos shared with an archived project's customers (BC18) stop being shared once the project
  // was archived before the cutoff: no customer sees an archived project. Usually the photos
  // went before with their work orders; a site moved to another project leaves rows like these.
  {
    sql: `DELETE FROM shared_photos WHERE project_id IN (
     SELECT p.id FROM projects p WHERE p.state = 'archived' AND p.updated_at < ?2 LIMIT ?3)`,
  },
  // What was declared in Catena goes just before the chain it names (BC33, ADR 0187).
  {
    sql: `DELETE FROM catena_submissions WHERE project_id IN (
     SELECT p.id FROM projects p
     WHERE p.state = 'archived' AND p.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM worksites t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_links t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM visits t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM shared_photos t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM withholding_checks t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM quotations t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM invoices t WHERE t.project_id = p.id)
     LIMIT ?3)`,
  },
  // The chain of an archived project goes with it (BC2, ADR 0030), only when the project itself
  // goes in this run: nothing else still names it.
  {
    sql: `DELETE FROM project_chain_parties WHERE project_id IN (
     SELECT p.id FROM projects p
     WHERE p.state = 'archived' AND p.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM worksites t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_links t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM visits t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM shared_photos t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM withholding_checks t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM quotations t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM invoices t WHERE t.project_id = p.id)
     LIMIT ?3)`,
  },
  // Its certificate checklist (BC40, ADR 0079), on the same terms.
  {
    sql: `DELETE FROM project_certificates WHERE project_id IN (
     SELECT p.id FROM projects p
     WHERE p.state = 'archived' AND p.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM worksites t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_links t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM visits t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM shared_photos t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM withholding_checks t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM quotations t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM invoices t WHERE t.project_id = p.id)
     LIMIT ?3)`,
  },
  // Its energy evidence (BC62, ADR 0117), links and parts first, on the same terms.
  ...['project_energy_links', 'project_energy_parts', 'project_energy_files'].map((table) => ({
    sql: `DELETE FROM ${table} WHERE project_id IN (
     SELECT p.id FROM projects p
     WHERE p.state = 'archived' AND p.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM worksites t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_links t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM visits t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM shared_photos t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM withholding_checks t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM quotations t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM invoices t WHERE t.project_id = p.id)
     ORDER BY p.id LIMIT ?3)`,
  })),
  // Its acceptance dates (BC65, ADR 0129) and the money held back with the requests to release it
  // (BC68, ADR 0131), requests first, on the same terms.
  ...[
    'held_releases WHERE held_id IN (SELECT id FROM held_amounts WHERE project_id IN',
    'held_amounts WHERE (project_id IN',
    'project_acceptances WHERE (project_id IN',
    // Who owes the energy declaration (BC101, ADR 0217).
    'project_energy_declarations WHERE (project_id IN',
    // The asbestos roof premium (BC111, ADR 0218).
    'project_roof_premiums WHERE (project_id IN',
    // The acceptance records, signatures included (ADR 0194).
    'acceptance_records WHERE (project_id IN',
    // How a job stopped (BC93, ADR 0147).
    'project_stops WHERE (project_id IN',
    // The handover file as it was shared (BC40, ADR 0164), with who received it.
    'handover_shares WHERE (project_id IN',
  ].map((from) => ({
    sql: `DELETE FROM ${from} (
     SELECT p.id FROM projects p
     WHERE p.state = 'archived' AND p.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM worksites t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_links t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM visits t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM shared_photos t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM withholding_checks t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM quotations t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM invoices t WHERE t.project_id = p.id)
     ORDER BY p.id LIMIT ?3))`,
  })),
  // Its public contract's claims, then the contract (BC25, ADR 0082), on the same terms.
  {
    sql: `DELETE FROM public_claims WHERE project_id IN (
     SELECT p.id FROM projects p
     WHERE p.state = 'archived' AND p.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM worksites t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_links t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM visits t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM shared_photos t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM withholding_checks t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM quotations t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM invoices t WHERE t.project_id = p.id)
     LIMIT ?3)`,
  },
  // The contract itself.
  {
    sql: `DELETE FROM public_contracts WHERE project_id IN (
     SELECT p.id FROM projects p
     WHERE p.state = 'archived' AND p.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM worksites t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_links t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM visits t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM shared_photos t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM withholding_checks t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM quotations t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM invoices t WHERE t.project_id = p.id)
       -- Only without claims: one not reached in this run waits for the next.
       AND NOT EXISTS (SELECT 1 FROM public_claims t WHERE t.project_id = p.id)
     LIMIT ?3)`,
  },
  {
    count: 'projects',
    sql: `DELETE FROM projects WHERE id IN (
     SELECT p.id FROM projects p
     WHERE p.state = 'archived' AND p.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM worksites t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM customer_project_access t WHERE t.project_id = p.id)
       -- Read-only links (BC18) go first, within weeks of the archive (deleteSpentProjectLinks).
       AND NOT EXISTS (SELECT 1 FROM project_links t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM visits t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM shared_photos t WHERE t.project_id = p.id)
       -- These went just before; one not reached in this run waits for the next.
       AND NOT EXISTS (SELECT 1 FROM project_chain_parties t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_certificates t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_energy_files t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM public_contracts t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_acceptances t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_energy_declarations t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_roof_premiums t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM acceptance_records t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM project_stops t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM handover_shares t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM held_amounts t WHERE t.project_id = p.id)
       -- A withholding check names it as the purpose of the consultation (ADR 0041 update of
       -- 5 December 2026), so the project and its chain stay until the check's own years have
       -- passed and the nightly run deleted it (ADR 0045).
       AND NOT EXISTS (SELECT 1 FROM withholding_checks t WHERE t.project_id = p.id)
       AND NOT EXISTS (SELECT 1 FROM quotations t WHERE t.project_id = p.id)
       -- An invoice names it (B3, ADR 0068); Flie deletes no invoice, so the project stays.
       AND NOT EXISTS (SELECT 1 FROM invoices t WHERE t.project_id = p.id)
     LIMIT ?3)`,
  },
  // Vehicle assignments (E3) ended before the cutoff, once no trip of that worker on that
  // vehicle remains in their range; then archived vehicles nothing refers to any more.
  {
    count: 'vehicleAssignments',
    sql: `DELETE FROM vehicle_assignments WHERE id IN (
     SELECT a.id FROM vehicle_assignments a
     WHERE a.ends_on IS NOT NULL AND a.ends_on < ?1
       AND NOT EXISTS (SELECT 1 FROM vehicle_trips t WHERE t.vehicle_id = a.vehicle_id
         AND t.worker_id = a.worker_id AND t.trip_date BETWEEN a.starts_on AND a.ends_on)
     LIMIT ?3)`,
  },
  // The company's papers (BC67, ADR 0137) with their copies: closed, ended or renewed before the cutoff day, unless a
  // damage file still names them; the ticks and e-mails of those years; and tools gone by then.
  {
    sql: `DELETE FROM company_papers WHERE id IN (
     SELECT p.id FROM company_papers p
     WHERE (COALESCE(p.closed_on, p.ends_on) < ?1
         OR EXISTS (SELECT 1 FROM company_papers n WHERE n.replaces_id = p.id AND n.starts_on < ?1))
       AND NOT EXISTS (SELECT 1 FROM damage_files d WHERE d.paper_id = p.id)
     ORDER BY p.created_at, p.id LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM office_ticks WHERE id IN (
     SELECT k.id FROM office_ticks k WHERE k.done_on < ?1 AND k.year < CAST(substr(?1, 1, 4) AS INTEGER)
     ORDER BY k.done_on, k.id LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM office_mails WHERE id IN (
     SELECT m.id FROM office_mails m WHERE m.week_start < ?1 ORDER BY m.week_start LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM tools WHERE id IN (
     SELECT t.id FROM tools t
     WHERE t.gone_on < ?1 AND NOT EXISTS (SELECT 1 FROM damage_files d WHERE d.tool_id = t.id)
     ORDER BY t.gone_on, t.id LIMIT ?3)`,
  },
  // Equipment inspections (BC37, ADR 0111) whose next day, or own day when none is named, is
  // before the cutoff day; also while the register is switched off.
  {
    sql: `DELETE FROM equipment_inspections WHERE id IN (
     SELECT e.id FROM equipment_inspections e WHERE COALESCE(e.next_on, e.inspected_on) < ?1
     ORDER BY e.inspected_on, e.id LIMIT ?3)`,
  },
  // A year of the prevention service's bill (BC107, ADR 0234) that ended before the cutoff day.
  {
    sql: `DELETE FROM prevention_service_years WHERE id IN (
     SELECT y.id FROM prevention_service_years y WHERE y.year < CAST(substr(?1, 1, 4) AS INTEGER)
     ORDER BY y.year, y.id LIMIT ?3)`,
  },
  // A printed notice about the company doctor (BC110, ADR 0235) before the cutoff day.
  {
    sql: `DELETE FROM prevention_notices WHERE id IN (
     SELECT n.id FROM prevention_notices n WHERE n.printed_on < ?1
     ORDER BY n.printed_on, n.id LIMIT ?3)`,
  },
  // A scaffold inspected (BC102, ADR 0237) before the cutoff day; the rest goes with its site.
  {
    sql: `DELETE FROM scaffold_inspections WHERE id IN (
     SELECT i.id FROM scaffold_inspections i WHERE i.inspected_on < ?1
     ORDER BY i.inspected_on, i.id LIMIT ?3)`,
  },
  // Own equipment sent abroad (BC122, ADR 0249) that is back, or will not come back: a VAT record,
  // so never before ten years. With a reason but no day of return, the last change closed the line.
  {
    sql: `DELETE FROM equipment_abroad WHERE id IN (
     SELECT e.id FROM equipment_abroad e
     WHERE CASE
         WHEN e.not_returned IS NOT NULL THEN COALESCE(e.returned_on, substr(e.updated_at, 1, 10))
         WHEN COALESCE(e.returned_quantity, e.quantity) >= e.quantity THEN e.returned_on
       END < MIN(?1, date('now', '-10 years'))
     ORDER BY e.left_on, e.id LIMIT ?3)`,
  },
  // What a vehicle cost (BC45, ADR 0215) before the cutoff day; the rest goes with its vehicle.
  {
    sql: `DELETE FROM vehicle_costs WHERE id IN (
     SELECT c.id FROM vehicle_costs c WHERE c.cost_on < ?1 ORDER BY c.cost_on, c.id LIMIT ?3)`,
  },
  // Own buildings the company left before the cutoff day, with all their lines (BC100, BC120); of
  // the others, checks and exercises that a later one followed; and old pay days (BC105).
  {
    sql: `DELETE FROM own_premises WHERE id IN (
     SELECT p.id FROM own_premises p WHERE p.closed_on < ?1 ORDER BY p.closed_on, p.id LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM premise_checks WHERE id IN (
     SELECT c.id FROM premise_checks c WHERE c.last_on < ?1
       AND EXISTS (SELECT 1 FROM premise_checks n WHERE n.premise_id = c.premise_id AND n.kind = c.kind
         AND lower(COALESCE(n.name, '')) = lower(COALESCE(c.name, '')) AND n.last_on > c.last_on)
     ORDER BY c.last_on, c.id LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM fire_drills WHERE id IN (
     SELECT d.id FROM fire_drills d WHERE d.held_on < ?1
       AND EXISTS (SELECT 1 FROM fire_drills n WHERE n.premise_id = d.premise_id AND n.held_on > d.held_on)
     ORDER BY d.held_on, d.id LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM pay_days WHERE id IN (
     SELECT d.id FROM pay_days d WHERE d.due_on < ?1 AND d.outcome IS NOT NULL
     ORDER BY d.due_on, d.id LIMIT ?3)`,
  },
  // A vehicle's papers (BC45, ADR 0049) whose last day is before the cutoff day, and every
  // paper of an archived vehicle that goes next: they describe the vehicle, not a person. Their
  // e-mailed reminders (ADR 0049 amendment of 7 December 2026) go first, with any whose paper
  // is already gone.
  {
    sql: `DELETE FROM vehicle_paper_reminders WHERE paper_id IN (
     SELECT p.id FROM vehicle_papers p WHERE p.valid_until < ?1 ORDER BY p.valid_until, p.id LIMIT ?3)
     OR NOT EXISTS (SELECT 1 FROM vehicle_papers p WHERE p.id = vehicle_paper_reminders.paper_id)`,
  },
  {
    sql: `DELETE FROM vehicle_papers WHERE id IN (
     SELECT p.id FROM vehicle_papers p WHERE p.valid_until < ?1 ORDER BY p.valid_until, p.id LIMIT ?3)`,
  },
  {
    sql: `DELETE FROM vehicle_papers WHERE vehicle_id IN (
     SELECT v.id FROM vehicles v
     WHERE v.state = 'archived' AND v.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM vehicle_assignments t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM vehicle_trips t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM low_emission_exceptions t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM low_emission_day_passes t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM low_emission_derogations t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM vehicle_letters t WHERE t.vehicle_id = v.id)
     LIMIT ?3)`,
  },
  {
    count: 'vehicles',
    sql: `DELETE FROM vehicles WHERE id IN (
     SELECT v.id FROM vehicles v
     WHERE v.state = 'archived' AND v.updated_at < ?2
       AND NOT EXISTS (SELECT 1 FROM vehicle_assignments t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM vehicle_trips t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM low_emission_exceptions t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM low_emission_day_passes t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM low_emission_derogations t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM vehicle_letters t WHERE t.vehicle_id = v.id)
       AND NOT EXISTS (SELECT 1 FROM vehicle_papers t WHERE t.vehicle_id = v.id)
     LIMIT ?3)`,
  },
];

const changes = (result: D1Result | undefined): number => result?.meta.changes ?? 0;

/**
 * Workers the time sweep looks at per run: this many from a random identifier and this many from
 * the start, so at most 50. A crew up to that size is looked at whole every night; a larger one
 * over a few nights, at a cost that no longer grows with every former worker.
 */
const TIME_WORKER_WINDOW = 25;

export class D1RetentionStore implements RetentionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async getPolicy(): Promise<RetentionPolicy> {
    const row = (
      await this.db
        .prepare(
          'SELECT time_record_years, plan_years, work_order_years, audit_years, ended_record_years, official_submission_years, mileage_years, receipt_years, coordinator_link_days, version FROM retention_policy WHERE id = 1',
        )
        .all<PolicyRow>()
    ).results[0];
    return row === undefined
      ? {
          timeRecordYears: null,
          planYears: null,
          workOrderYears: null,
          auditYears: null,
          endedRecordYears: null,
          officialSubmissionYears: null,
          mileageYears: null,
          receiptYears: RECEIPT_YEARS_DEFAULT,
          coordinatorLinkDays: COORDINATOR_LINK_DAYS,
          version: 0,
        }
      : {
          timeRecordYears: row.time_record_years,
          planYears: row.plan_years,
          workOrderYears: row.work_order_years,
          auditYears: row.audit_years,
          endedRecordYears: row.ended_record_years,
          officialSubmissionYears: row.official_submission_years,
          mileageYears: row.mileage_years,
          receiptYears: row.receipt_years,
          coordinatorLinkDays: row.coordinator_link_days,
          version: row.version,
        };
  }

  async savePolicy(
    years: RetentionYears,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const values = [
      years.timeRecordYears,
      years.planYears,
      years.workOrderYears,
      years.auditYears,
      years.endedRecordYears,
      years.officialSubmissionYears,
      years.mileageYears,
      years.receiptYears,
      years.coordinatorLinkDays,
    ];
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO retention_policy (id, time_record_years, plan_years, work_order_years, audit_years, ended_record_years,
                 official_submission_years, mileage_years, receipt_years, coordinator_link_days, version, updated_by, updated_at)
               VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(...values, actorId, at)
        : this.db
            .prepare(
              `UPDATE retention_policy SET time_record_years = ?, plan_years = ?, work_order_years = ?, audit_years = ?,
                 ended_record_years = ?, official_submission_years = ?, mileage_years = ?, receipt_years = ?,
                 coordinator_link_days = ?, version = version + 1,
                 updated_by = ?, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(...values, actorId, at, expectedVersion);
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'retention-policy.update', 'retention-policy', '1', ?,
             json_object('timeRecordYears', ?, 'planYears', ?, 'workOrderYears', ?, 'auditYears', ?,
               'endedRecordYears', ?, 'officialSubmissionYears', ?, 'mileageYears', ?,
               'receiptYears', ?, 'coordinatorLinkDays', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, at, ...values),
    ]);
    return changes(result) === 1;
  }

  async deleteSpentSessions(now: string, limit: number): Promise<number> {
    const [, sessions, customerSessions] = await this.db.batch([
      this.db.prepare('DELETE FROM auth_flows WHERE expires_at < ?').bind(now),
      this.db
        .prepare(
          `DELETE FROM sessions WHERE id_hash IN (
             SELECT id_hash FROM sessions WHERE expires_at < ?1
             UNION SELECT id_hash FROM sessions WHERE revoked_at IS NOT NULL LIMIT ?2)`,
        )
        .bind(now, limit),
      // Customers' sessions (BC18) go the same way.
      this.db
        .prepare(
          `DELETE FROM customer_sessions WHERE id_hash IN (
             SELECT id_hash FROM customer_sessions WHERE expires_at < ?1
             UNION SELECT id_hash FROM customer_sessions WHERE revoked_at IS NOT NULL LIMIT ?2)`,
        )
        .bind(now, limit),
    ]);
    return changes(sessions) + changes(customerSessions);
  }

  async deleteSpentInvitations(before: string, limit: number): Promise<number> {
    const [result, customerResult] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM invitations WHERE id IN (
             SELECT id FROM invitations
             WHERE ((state = 'pending' AND expires_at < ?1) OR (state IN ('accepted', 'revoked') AND updated_at < ?1))
               AND id NOT IN (SELECT invitation_id FROM auth_flows WHERE invitation_id IS NOT NULL)
             LIMIT ?2)`,
        )
        .bind(before, limit),
      // Customers' invitation links (BC18) under the same rule.
      this.db
        .prepare(
          `DELETE FROM customer_invitations WHERE id IN (
             SELECT id FROM customer_invitations
             WHERE ((state = 'pending' AND expires_at < ?1) OR (state IN ('accepted', 'revoked') AND updated_at < ?1))
               AND id NOT IN (SELECT customer_invitation_id FROM auth_flows WHERE customer_invitation_id IS NOT NULL)
             LIMIT ?2)`,
        )
        .bind(before, limit),
    ]);
    return changes(result) + changes(customerResult);
  }

  async deleteSpentProjectLinks(
    beforeIso: string,
    beforeDate: LocalDate,
    limit: number,
  ): Promise<number> {
    const result = await this.db
      .prepare(
        `DELETE FROM project_links WHERE id IN (
           SELECT id FROM project_links WHERE revoked_at < ?1
           UNION SELECT id FROM project_links WHERE expires_on < ?2
           UNION SELECT l.id FROM project_links l JOIN projects p ON p.id = l.project_id
             WHERE p.state = 'archived' AND p.updated_at < ?1
           LIMIT ?3)`,
      )
      .bind(beforeIso, beforeDate, limit)
      .run();
    return changes(result);
  }

  async endAgentProposals(
    waitingBefore: string,
    decidedBefore: string | null,
    now: string,
    limit: number,
  ): Promise<number> {
    const [expired] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE agent_proposals SET state = 'expired', decided_at = ?1, ${CLEAR_PROPOSAL}
           WHERE id IN (SELECT id FROM agent_proposals
                        WHERE state = 'waiting' AND created_at < ?2 LIMIT ?3)`,
        )
        .bind(now, waitingBefore, limit),
      // What an encrypted one said goes too (ADR 0209).
      this.db.prepare(CLEAR_SEALED_PROPOSALS),
      // A null cutoff matches nothing.
      this.db
        .prepare(
          `DELETE FROM agent_proposals WHERE id IN (
             SELECT id FROM agent_proposals WHERE state <> 'waiting' AND decided_at < ?1 LIMIT ?2)`,
        )
        .bind(decidedBefore, limit),
    ]);
    return expired === undefined ? 0 : changes(expired);
  }

  async clearSpentCoordinatorLinks(beforeIso: string, now: string, limit: number): Promise<number> {
    const result = await this.db
      .prepare(
        `UPDATE site_coordination SET coordinator_worker_id = NULL, coordinator_user_id = NULL,
           version = version + 1, updated_at = ?3
         WHERE worksite_id IN (
           SELECT c.worksite_id FROM site_coordination c JOIN worksites s ON s.id = c.worksite_id
           WHERE s.state = 'archived' AND s.updated_at < ?1
             AND (c.coordinator_worker_id IS NOT NULL OR c.coordinator_user_id IS NOT NULL)
           LIMIT ?2)`,
      )
      .bind(beforeIso, limit, now)
      .run();
    return changes(result);
  }

  async deleteSpentSnagLinks(
    beforeIso: string,
    beforeDate: LocalDate,
    limit: number,
  ): Promise<number> {
    const result = await this.db
      .prepare(
        `DELETE FROM snag_links WHERE id IN (
           SELECT id FROM snag_links WHERE revoked_at < ?1
           UNION SELECT id FROM snag_links WHERE expires_on < ?2
           UNION SELECT l.id FROM snag_links l JOIN worksites s ON s.id = l.worksite_id
             WHERE s.state = 'archived' AND s.updated_at < ?1
           LIMIT ?3)`,
      )
      .bind(beforeIso, beforeDate, limit)
      .run();
    return changes(result);
  }

  async workersWithOldTime(
    beforeIso: string,
    firstKeptWeek: LocalDate,
    limit: number,
  ): Promise<string[]> {
    // Indexed existence checks on a window of workers from a random point, so the rows read stay
    // bounded however many former workers accumulate; random order, so a worker whose unapproved
    // old week blocks deletion does not hold up everyone else.
    const rows = await this.db
      .prepare(
        `SELECT w.id FROM workers w
         WHERE w.id IN (SELECT id FROM (SELECT id FROM workers WHERE id >= ?4 ORDER BY id LIMIT ?5)
                        UNION ALL SELECT id FROM (SELECT id FROM workers WHERE id < ?4 ORDER BY id LIMIT ?5))
           AND (EXISTS (SELECT 1 FROM time_events e WHERE e.worker_id = w.id AND e.occurred_at < ?1)
            OR EXISTS (SELECT 1 FROM time_adjustments a WHERE a.worker_id = w.id AND a.occurred_at < ?1)
            OR EXISTS (SELECT 1 FROM timesheets t WHERE t.worker_id = w.id AND t.week_start < ?2 AND t.state = 'approved')
            OR EXISTS (SELECT 1 FROM agency_invoice_lines l WHERE l.worker_id = w.id AND l.week_start < ?2)
            OR EXISTS (SELECT 1 FROM travel_days d WHERE d.worker_id = w.id AND d.travel_date < ?2)
            OR EXISTS (SELECT 1 FROM supplement_hours h WHERE h.worker_id = w.id AND h.work_date < ?2)
            OR EXISTS (SELECT 1 FROM team_work_members m JOIN team_work_days k ON k.id = m.team_work_id
              WHERE m.worker_id = w.id AND k.work_date < ?2))
         ORDER BY random() LIMIT ?3`,
      )
      .bind(beforeIso, firstKeptWeek, limit, crypto.randomUUID(), TIME_WORKER_WINDOW)
      .all<{ id: string }>();
    return rows.results.map((row) => row.id);
  }

  async oldTime(
    workerId: string,
    beforeIso: string,
    firstKeptWeek: LocalDate,
    limit: number,
  ): Promise<OldTime> {
    const [events, added, approved] = await this.db.batch([
      this.db
        .prepare(
          'SELECT sequence, event_type, occurred_at FROM time_events WHERE worker_id = ? AND occurred_at < ? ORDER BY sequence LIMIT ?',
        )
        .bind(workerId, beforeIso, limit + 1),
      this.db
        .prepare(
          "SELECT occurred_at FROM time_adjustments WHERE worker_id = ? AND kind = 'add' AND occurred_at < ? LIMIT ?",
        )
        .bind(workerId, beforeIso, limit),
      this.db
        .prepare(
          // The oldest approved weeks only: a week missing here counts as not approved, which can
          // only keep more, never delete more.
          "SELECT week_start FROM timesheets WHERE worker_id = ? AND week_start < ? AND state = 'approved' ORDER BY week_start LIMIT 60",
        )
        .bind(workerId, firstKeptWeek),
    ]);
    const rows = (events?.results ?? []) as {
      sequence: number;
      event_type: EventType;
      occurred_at: string;
    }[];
    return {
      events: rows.slice(0, limit).map((row) => ({
        sequence: row.sequence,
        type: row.event_type,
        occurredAt: row.occurred_at,
      })),
      more: rows.length > limit,
      addedAt: ((added?.results ?? []) as { occurred_at: string }[]).map((row) => row.occurred_at),
      approvedWeeks: new Set(
        ((approved?.results ?? []) as { week_start: string }[]).map((row) => row.week_start),
      ),
    };
  }

  async deleteOldTime(
    workerId: string,
    throughSequence: number | null,
    beforeWeek: LocalDate,
    beforeWeekIso: string,
  ): Promise<DeletedTime> {
    const through = throughSequence ?? 0;
    const deletedEvents = 'SELECT id FROM time_events WHERE worker_id = ?1 AND sequence <= ?2';
    const approvedWeeks =
      "SELECT week_start FROM timesheets WHERE worker_id = ?1 AND week_start < ?3 AND state = 'approved'";
    // Agency invoice lines (BC15, ADR 0038) of the weeks that go: the hours an invoice listed.
    const oldInvoiceLines =
      'SELECT id FROM agency_invoice_lines WHERE worker_id = ?1 AND week_start < ?3';
    // Daily travel of the same weeks (BC35, ADR 0077).
    const oldTravel = 'SELECT id FROM travel_days WHERE worker_id = ?1 AND travel_date < ?3';
    // Hours with a supplement of the same weeks (BC35, ADR 0118).
    const oldHours = 'SELECT id FROM supplement_hours WHERE worker_id = ?1 AND work_date < ?3';
    // Children first, for the foreign keys; every statement is bounded by this one worker.
    const results = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE
             (resource_type = 'time-event' AND resource_id IN (${deletedEvents}))
             OR (resource_type = 'worker-time' AND resource_id = ?1 AND json_extract(metadata, '$.occurredAt') < ?4)
             OR (resource_type = 'timesheet' AND resource_id IN (SELECT ?1 || '/' || week_start FROM (${approvedWeeks})))
             OR (resource_type = 'agency-invoice-line' AND resource_id IN (${oldInvoiceLines}))
             OR (resource_type = 'travel-day' AND resource_id IN (${oldTravel}))
             OR (resource_type = 'supplement-hours' AND resource_id IN (${oldHours}))`,
        )
        .bind(workerId, through, beforeWeek, beforeWeekIso),
      this.db
        .prepare(`DELETE FROM time_corrections WHERE event_id IN (${deletedEvents})`)
        .bind(workerId, through),
      this.db
        .prepare(
          `DELETE FROM time_adjustments WHERE worker_id = ?1 AND (
             (kind = 'void' AND target_event_id IN (${deletedEvents})) OR (kind = 'add' AND occurred_at < ?3))`,
        )
        .bind(workerId, through, beforeWeekIso),
      this.db
        .prepare('DELETE FROM time_events WHERE worker_id = ?1 AND sequence <= ?2')
        .bind(workerId, through),
      this.db
        .prepare(
          `DELETE FROM timesheet_approvals WHERE worker_id = ?1 AND week_start IN (${approvedWeeks})`,
        )
        .bind(workerId, through, beforeWeek),
      this.db
        .prepare(
          "DELETE FROM timesheets WHERE worker_id = ?1 AND week_start < ?3 AND state = 'approved'",
        )
        .bind(workerId, through, beforeWeek),
      this.db
        .prepare('DELETE FROM agency_invoice_lines WHERE worker_id = ?1 AND week_start < ?3')
        .bind(workerId, through, beforeWeek),
      this.db
        .prepare('DELETE FROM travel_days WHERE worker_id = ?1 AND travel_date < ?3')
        .bind(workerId, through, beforeWeek),
      this.db
        .prepare('DELETE FROM supplement_hours WHERE worker_id = ?1 AND work_date < ?3')
        .bind(workerId, through, beforeWeek),
      // Confirmed team work of the same weeks (BC51, ADR 0125): this worker's part, then a day
      // that has nobody left, with its audit events.
      this.db
        .prepare(
          `DELETE FROM team_work_members WHERE worker_id = ?1 AND team_work_id IN (
             SELECT id FROM team_work_days WHERE work_date < ?2)`,
        )
        .bind(workerId, beforeWeek),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'team-work-day' AND resource_id IN (
             ${EMPTY_TEAM_DAYS})`,
        )
        .bind(beforeWeek),
      this.db
        .prepare(`DELETE FROM team_work_days WHERE id IN (${EMPTY_TEAM_DAYS})`)
        .bind(beforeWeek),
    ]);
    const [
      audit,
      corrections,
      adjustments,
      events,
      approvals,
      timesheets,
      invoiceLines,
      travel,
      supplementHours,
      teamWork,
      teamAudit,
    ] = results.map(changes);
    return {
      auditEvents: (audit ?? 0) + (teamAudit ?? 0),
      corrections: corrections ?? 0,
      adjustments: adjustments ?? 0,
      events: events ?? 0,
      approvals: approvals ?? 0,
      timesheets: timesheets ?? 0,
      agencyInvoiceLines: invoiceLines ?? 0,
      travelDays: travel ?? 0,
      supplementHours: supplementHours ?? 0,
      teamWork: teamWork ?? 0,
    };
  }

  async recordSweep(record: SweepRecord, at: string): Promise<void> {
    // Counts only: no worker identifiers or times beyond the week boundary.
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, NULL, 'retention.sweep', 'retention-policy', '1', ?, ?)`,
      )
      .bind(this.newId(), at, JSON.stringify(record))
      .run();
  }

  async deleteOldPlans(
    beforeDate: LocalDate,
    beforeIso: string,
    keptRevisions: number,
    limit: number,
  ): Promise<DeletedPlans> {
    // The same ordered, limited selections in every statement, so the audit events deleted are
    // exactly those of the records deleted after them in the same batch.
    // Parameters are passed by name, as D1 wants exactly the parameters each statement uses.
    const shifts = (date: string, max: string): string =>
      `SELECT id FROM shifts WHERE shift_date < ${date} ORDER BY shift_date, id LIMIT ${max}`;
    const absences = (date: string, max: string): string =>
      `SELECT id FROM absences WHERE absence_date < ${date} ORDER BY absence_date, id LIMIT ${max}`;
    // A request goes once its last day is past the cutoff and none of its days is left on the
    // plan; its days and history go with it.
    const requests = (date: string, max: string): string =>
      `SELECT id FROM absence_requests r WHERE last_date < ${date}
         AND NOT EXISTS (SELECT 1 FROM absences t WHERE t.request_id = r.id)
       ORDER BY last_date, id LIMIT ${max}`;
    const messages = (date: string, max: string): string =>
      `SELECT id FROM crew_messages WHERE message_date < ${date} ORDER BY message_date, id LIMIT ${max}`;
    const messageLimit = Math.max(1, Math.floor(limit / 4));
    // Economic-unemployment notices (BC42 Part B, ADR 0064) go with the plan once their last day
    // is before the cutoff, with their workers and audit events.
    const notices = (date: string, max: string): string =>
      `SELECT id FROM economic_unemployment_notices WHERE last_day < ${date} ORDER BY last_day, id LIMIT ${max}`;
    const diaries = (date: string, max: string): string =>
      `SELECT id FROM site_diary_entries WHERE diary_date < ${date} ORDER BY diary_date, id LIMIT ${max}`;
    // Weather stops (BC6, ADR 0091) go with the plan of their day, with their crew and history.
    const stops = (date: string, max: string): string =>
      `SELECT id FROM weather_stops WHERE stop_date < ${date} ORDER BY stop_date, id LIMIT ${max}`;
    // A letter on weekend work (BC22, ADR 0044) goes whole, once its last day is before the cutoff.
    const letters = (date: string, max: string): string =>
      `SELECT letter_id FROM weekend_work_notices GROUP BY letter_id
       HAVING max(work_date) < ${date} ORDER BY max(work_date), letter_id LIMIT ${max}`;
    const allowances = (date: string, max: string): string =>
      `SELECT id FROM leave_allowances WHERE year < CAST(substr(${date}, 1, 4) AS INTEGER)
       ORDER BY year, id LIMIT ${max}`;
    const revisions = (iso: string, max: string, kept: string): string =>
      `SELECT number FROM schedule_revisions
       WHERE published_at < ${iso} AND number <= (SELECT coalesce(max(number), 0) FROM schedule_revisions) - ${kept}
       ORDER BY number LIMIT ${max}`;
    // First and not counted: the further parts of large plans, before the revisions they belong to.
    const [, ...results] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM schedule_revision_parts WHERE revision_number IN (${revisions('?1', '?2', '?3')})`,
        )
        .bind(beforeIso, limit, keptRevisions),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE
             (resource_type = 'shift' AND resource_id IN (${shifts('?1', '?3')}))
             OR (resource_type = 'absence' AND resource_id IN (${absences('?1', '?3')}))
             OR (resource_type = 'schedule'
                 AND resource_id IN (SELECT CAST(number AS TEXT) FROM (${revisions('?2', '?3', '?4')})))`,
        )
        .bind(beforeDate, beforeIso, limit, keptRevisions),
      this.db
        .prepare(`DELETE FROM shifts WHERE id IN (${shifts('?1', '?2')})`)
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM absences WHERE id IN (${absences('?1', '?2')})`)
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM schedule_revisions WHERE number IN (${revisions('?1', '?2', '?3')})`)
        .bind(beforeIso, limit, keptRevisions),
      // After the absences, so a request whose last planned day went just now can go too.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'absence-request'
             AND resource_id IN (${requests('?1', '?2')})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(
          `DELETE FROM absence_request_changes WHERE request_id IN (${requests('?1', '?2')})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM absence_request_days WHERE request_id IN (${requests('?1', '?2')})`)
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM absence_requests WHERE id IN (${requests('?1', '?2')})`)
        .bind(beforeDate, limit),
      // Crew messages (ADR 0034), a quarter as many: each holds its versions and recipients.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'crew-message'
             AND resource_id IN (${messages('?1', '?2')})`,
        )
        .bind(beforeDate, messageLimit),
      this.db
        .prepare(
          `DELETE FROM crew_message_recipients WHERE message_id IN (${messages('?1', '?2')})`,
        )
        .bind(beforeDate, messageLimit),
      this.db
        .prepare(`DELETE FROM crew_message_versions WHERE message_id IN (${messages('?1', '?2')})`)
        .bind(beforeDate, messageLimit),
      this.db
        .prepare(`DELETE FROM crew_messages WHERE id IN (${messages('?1', '?2')})`)
        .bind(beforeDate, messageLimit),
      // Site diary entries (ADR 0051): one row each, with their audit events first.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'site-diary'
             AND resource_id IN (${diaries('?1', '?2')})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM site_diary_entries WHERE id IN (${diaries('?1', '?2')})`)
        .bind(beforeDate, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'economic-notice'
             AND resource_id IN (${notices('?1', '?2')})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(
          `DELETE FROM economic_unemployment_notice_workers WHERE notice_id IN (${notices('?1', '?2')})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM economic_unemployment_notices WHERE id IN (${notices('?1', '?2')})`)
        .bind(beforeDate, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'weather-stop'
             AND resource_id IN (${stops('?1', '?2')})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM weather_stop_changes WHERE stop_id IN (${stops('?1', '?2')})`)
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM weather_stop_workers WHERE stop_id IN (${stops('?1', '?2')})`)
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM weather_stops WHERE id IN (${stops('?1', '?2')})`)
        .bind(beforeDate, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'weekend-notice'
             AND resource_id IN (${letters('?1', '?2')})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM weekend_work_notices WHERE letter_id IN (${letters('?1', '?2')})`)
        .bind(beforeDate, limit),
      // The typed holiday days of a year (BC71, ADR 0142), once the whole year is before the cutoff.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'leave-allowance'
             AND resource_id IN (${allowances('?1', '?2')})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM leave_allowances WHERE id IN (${allowances('?1', '?2')})`)
        .bind(beforeDate, limit),
    ]);
    const [auditEvents, deletedShifts, deletedAbsences, deletedRevisions, requestAudit] =
      results.map(changes);
    return {
      shifts: deletedShifts ?? 0,
      absences: deletedAbsences ?? 0,
      revisions: deletedRevisions ?? 0,
      absenceRequests: changes(results[7]),
      crewMessages: changes(results[11]),
      siteDiaryEntries: changes(results[13]),
      economicNotices: changes(results[16]),
      weatherStops: changes(results[20]),
      weekendNotices: changes(results[22]),
      auditEvents:
        (auditEvents ?? 0) +
        (requestAudit ?? 0) +
        changes(results[8]) +
        changes(results[12]) +
        changes(results[14]) +
        changes(results[17]) +
        changes(results[21]),
    };
  }

  async oldAcceptedWorkOrders(beforeIso: string, limit: number): Promise<OldWorkOrder[]> {
    const rows = await this.db
      .prepare(
        `SELECT w.id,
           (SELECT json_group_array(k.object_key) FROM (
              SELECT p.object_key FROM work_order_photos p WHERE p.work_order_id = w.id
              -- Photos of ground findings (BC27, ADR 0066) go with the order they belong to.
              UNION ALL SELECT q.object_key FROM ground_finding_photos q
                JOIN ground_findings f ON f.id = q.finding_id WHERE f.work_order_id = w.id) k) AS keys,
           EXISTS (SELECT 1 FROM work_order_materials m WHERE m.work_order_id = w.id) AS materials
         FROM work_orders w WHERE w.state = 'accepted' AND w.updated_at < ?
           AND NOT EXISTS (SELECT 1 FROM snags n WHERE n.work_order_id = w.id)
         ORDER BY w.updated_at LIMIT ?`,
      )
      .bind(beforeIso, limit)
      .all<{ id: string; keys: string; materials: number }>();
    return rows.results.map((row) => ({
      id: row.id,
      objectKeys: JSON.parse(row.keys) as string[],
      materials: row.materials,
    }));
  }

  async oldAcceptedSnags(beforeIso: string, limit: number): Promise<OldSnag[]> {
    const rows = await this.db
      .prepare(
        `SELECT n.id,
           (SELECT json_group_array(p.object_key) FROM snag_photos p WHERE p.snag_id = n.id) AS keys
         FROM snags n WHERE n.state = 'accepted' AND n.updated_at < ? ORDER BY n.updated_at LIMIT ?`,
      )
      .bind(beforeIso, limit)
      .all<{ id: string; keys: string }>();
    return rows.results.map((row) => ({
      id: row.id,
      objectKeys: JSON.parse(row.keys) as string[],
    }));
  }

  async deleteSnags(
    ids: readonly string[],
    beforeIso: string,
  ): Promise<Omit<DeletedSnags, 'objects'>> {
    // Checked again here: a snag reopened since it was read is left alone.
    const old = `SELECT n.id FROM json_each(?1) j CROSS JOIN snags n ON n.id = j.value
      WHERE n.state = 'accepted' AND n.updated_at < ?2`;
    const bind = (statement: string): D1PreparedStatement =>
      this.db.prepare(statement).bind(JSON.stringify(ids), beforeIso);
    const results = await this.db.batch([
      bind(`DELETE FROM audit_events WHERE resource_type = 'snag' AND resource_id IN (${old})`),
      bind(`DELETE FROM snag_photos WHERE snag_id IN (${old})`),
      bind(`DELETE FROM snag_changes WHERE snag_id IN (${old})`),
      bind(`DELETE FROM snags WHERE id IN (${old})`),
    ]);
    const [auditEvents, photos, history, deleted] = results.map(changes);
    return {
      snags: deleted ?? 0,
      changes: history ?? 0,
      photos: photos ?? 0,
      auditEvents: auditEvents ?? 0,
    };
  }

  async deleteWorkOrders(ids: readonly string[], beforeIso: string): Promise<DeletedWorkOrders> {
    // Checked again here: an order changed since it was read is left for another night.
    // CROSS JOIN keeps the given ids as the outer loop, so each is found by its key instead of
    // scanning every old accepted order for each statement.
    const orders = `SELECT w.id FROM json_each(?1) j CROSS JOIN work_orders w ON w.id = j.value
      WHERE w.state = 'accepted' AND w.updated_at < ?2
        AND NOT EXISTS (SELECT 1 FROM snags n WHERE n.work_order_id = w.id)`;
    const bind = (statement: string): D1PreparedStatement =>
      this.db.prepare(statement).bind(JSON.stringify(ids), beforeIso);
    const results = await this.db.batch([
      bind(
        `DELETE FROM audit_events WHERE resource_type = 'work-order' AND resource_id IN (${orders})`,
      ),
      // Share rows (BC18) go before their photos, in the same batch.
      bind(
        `DELETE FROM shared_photos WHERE photo_id IN (
           SELECT id FROM work_order_photos WHERE work_order_id IN (${orders}))`,
      ),
      bind(`DELETE FROM work_order_photos WHERE work_order_id IN (${orders})`),
      bind(`DELETE FROM work_order_materials WHERE work_order_id IN (${orders})`),
      bind(`DELETE FROM signature_emails WHERE work_order_id IN (${orders})`),
      bind(`DELETE FROM work_order_signatures WHERE work_order_id IN (${orders})`),
      // Ground works and utility plans (BC27, ADR 0066): the office's record and the findings,
      // with their photos and history; their audit events are the order's, deleted above.
      bind(`DELETE FROM work_order_ground_works WHERE work_order_id IN (${orders})`),
      // The asbestos check (BC48, ADR 0096): the office's answer, and what followed a find.
      bind(`DELETE FROM work_order_asbestos WHERE work_order_id IN (${orders})`),
      bind(`DELETE FROM work_order_asbestos_removals WHERE work_order_id IN (${orders})`),
      bind(
        `DELETE FROM asbestos_finding_outcomes WHERE finding_id IN (
           SELECT id FROM ground_findings WHERE work_order_id IN (${orders}))`,
      ),
      bind(
        `DELETE FROM ground_finding_photos WHERE finding_id IN (
           SELECT id FROM ground_findings WHERE work_order_id IN (${orders}))`,
      ),
      bind(
        `DELETE FROM ground_finding_changes WHERE finding_id IN (
           SELECT id FROM ground_findings WHERE work_order_id IN (${orders}))`,
      ),
      bind(`DELETE FROM ground_findings WHERE work_order_id IN (${orders})`),
      bind(`DELETE FROM work_order_changes WHERE work_order_id IN (${orders})`),
      // An expense receipt (BC14, ADR 0037) keeps its site and amount; only the order goes.
      bind(`UPDATE expense_receipts SET work_order_id = NULL WHERE work_order_id IN (${orders})`),
      // Purchases (BC13, ADR 0086) likewise keep their site.
      bind(`UPDATE purchase_requests SET work_order_id = NULL WHERE work_order_id IN (${orders})`),
      bind(`UPDATE purchase_orders SET work_order_id = NULL WHERE work_order_id IN (${orders})`),
      // Fire permission (BC61, ADR 0121): the paper itself was never in Flie.
      bind(`DELETE FROM work_order_fire_permissions WHERE work_order_id IN (${orders})`),
      // Installed devices (BC56, ADR 0122), when their order goes before their own years.
      bind(`DELETE FROM installed_devices WHERE work_order_id IN (${orders})`),
      bind(`DELETE FROM work_orders WHERE id IN (${orders})`),
    ]);
    const [
      auditEvents,
      ,
      photos,
      materials,
      ,
      signatures,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      history,
      ,
      ,
      ,
      ,
      ,
      workOrders,
    ] = results.map(changes);
    return {
      workOrders: workOrders ?? 0,
      changes: history ?? 0,
      photos: photos ?? 0,
      materials: materials ?? 0,
      signatures: signatures ?? 0,
      auditEvents: auditEvents ?? 0,
    };
  }

  async deleteMaterialsOf(
    orderIds: readonly string[],
    beforeIso: string,
    limit: number,
  ): Promise<{ rows: number; auditEvents: number }> {
    // One order at a time, found by its index; reversals first, so a row is deleted only once
    // nothing refers to it any more.
    const [order] = orderIds;
    if (order === undefined) return { rows: 0, auditEvents: 0 };
    const chosen = await this.db
      .prepare(
        `SELECT id FROM work_order_materials WHERE work_order_id = ?1
         ORDER BY reverses_id IS NULL, id LIMIT ?2`,
      )
      .bind(order, limit)
      .all<{ id: string }>();
    if (chosen.results.length === 0) return { rows: 0, auditEvents: 0 };
    const ids = JSON.stringify(chosen.results.map((row) => row.id));
    // Checked again here: an order changed since it was read keeps its rows for another night.
    const still = `EXISTS (SELECT 1 FROM work_orders WHERE id = ?2 AND state = 'accepted' AND updated_at < ?3)`;
    const [audit, rows] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'work-order-material'
             AND resource_id IN (SELECT value FROM json_each(?1)) AND ${still}`,
        )
        .bind(ids, order, beforeIso),
      this.db
        .prepare(
          `DELETE FROM work_order_materials WHERE id IN (SELECT value FROM json_each(?1)) AND ${still}`,
        )
        .bind(ids, order, beforeIso),
    ]);
    return { rows: changes(rows), auditEvents: changes(audit) };
  }

  async sweepAudit(
    beforeIso: string,
    window: number,
    occurrenceLimit: number,
  ): Promise<AuditSweep> {
    const [occurrences, cursor] = await this.db.batch([
      // Sign-ins and sweep records are most of the volume; the index finds them by action.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE id IN (
             SELECT id FROM audit_events WHERE action IN (${OCCURRENCES}) AND occurred_at < ?1 LIMIT ?2)`,
        )
        .bind(beforeIso, occurrenceLimit),
      this.db.prepare(
        'SELECT audit_cursor_at AS at, audit_cursor_id AS id FROM retention_policy WHERE id = 1',
      ),
    ]);
    const from = (cursor?.results[0] ?? {}) as { at?: string | null; id?: string | null };
    const rows = await this.db
      .prepare(
        `SELECT a.id, a.occurred_at, ${AUDIT_GONE} AS gone FROM audit_events a
         WHERE a.occurred_at >= ?2 AND a.occurred_at < ?1 AND (a.occurred_at > ?2 OR a.id > ?3)
         ORDER BY a.occurred_at, a.id LIMIT ?4`,
      )
      .bind(beforeIso, from.at ?? '', from.id ?? '', window)
      .all<{ id: string; occurred_at: string; gone: number }>();
    const gone = rows.results.filter((row) => row.gone === 1).map((row) => row.id);
    const last = rows.results.at(-1);
    // A short window reached the end: the next run starts a new pass from the oldest event.
    const passComplete = rows.results.length < window;
    const [deleted] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE id IN (SELECT value FROM json_each(?1)) AND occurred_at < ?2`,
        )
        .bind(JSON.stringify(gone), beforeIso),
      this.db
        .prepare(
          'UPDATE retention_policy SET audit_cursor_at = ?, audit_cursor_id = ? WHERE id = 1',
        )
        .bind(
          passComplete ? null : (last?.occurred_at ?? null),
          passComplete ? null : (last?.id ?? null),
        ),
    ]);
    return {
      deleted: changes(occurrences) + changes(deleted),
      scanned: rows.results.length,
      passComplete,
    };
  }

  async deleteSettledSubmissions(beforeIso: string, limit: number): Promise<DeletedSubmissions> {
    const old = `SELECT id FROM official_submissions
      WHERE state IN ('received', 'rejected') AND updated_at < ?1 ORDER BY updated_at LIMIT ?2`;
    // Kept compliance evaluations (BC1) share this period: evidence about the same obligations.
    const kept = `SELECT id FROM compliance_evidence WHERE updated_at < ?1 ORDER BY updated_at LIMIT ?2`;
    // Audit events first, chosen by the same query, then the records themselves.
    const [auditEvents, submissions, keptAudit, keptEvidence] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'official-submission' AND resource_id IN (${old})`,
        )
        .bind(beforeIso, limit),
      this.db
        .prepare(`DELETE FROM official_submissions WHERE id IN (${old})`)
        .bind(beforeIso, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'compliance-evidence' AND resource_id IN (${kept})`,
        )
        .bind(beforeIso, limit),
      this.db
        .prepare(`DELETE FROM compliance_evidence WHERE id IN (${kept})`)
        .bind(beforeIso, limit),
    ]);
    return {
      submissions: changes(submissions),
      auditEvents: changes(auditEvents) + changes(keptAudit),
      complianceEvidence: changes(keptEvidence),
    };
  }

  async deleteEndedRecords(
    cutoff: LocalDate,
    cutoffIso: string,
    limit: number,
  ): Promise<DeletedEndedRecords> {
    // One batch, in this order: an assignment or engagement deleted first can free its worker
    // or site in the same run, visits free their site, and a site or customer deleted first can
    // free its project.
    const results = await this.db.batch(
      ENDED_DELETES.map((statement) =>
        this.db.prepare(statement.sql).bind(cutoff, cutoffIso, limit),
      ),
    );
    const totals: { -readonly [K in keyof DeletedEndedRecords]: number } = {
      assignments: 0,
      engagements: 0,
      workers: 0,
      worksites: 0,
      projects: 0,
      vehicleAssignments: 0,
      vehicles: 0,
      visits: 0,
      customers: 0,
      customerAccess: 0,
      sitePermits: 0,
    };
    ENDED_DELETES.forEach((statement, index) => {
      if (statement.count !== undefined) totals[statement.count] += changes(results[index]);
    });
    return totals;
  }

  async deleteOldTrips(beforeDate: LocalDate, limit: number): Promise<DeletedTrips> {
    const old = 'SELECT id FROM vehicle_trips WHERE trip_date < ?1 ORDER BY trip_date LIMIT ?2';
    // Audit events and corrections first, chosen by the same query, then the trips.
    const [auditEvents, corrections, trips] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'trip' AND resource_id IN (${old})`,
        )
        .bind(beforeDate, limit),
      this.db
        .prepare(`DELETE FROM vehicle_trip_corrections WHERE trip_id IN (${old})`)
        .bind(beforeDate, limit),
      this.db.prepare(`DELETE FROM vehicle_trips WHERE id IN (${old})`).bind(beforeDate, limit),
    ]);
    return {
      trips: changes(trips),
      corrections: changes(corrections),
      auditEvents: changes(auditEvents),
    };
  }

  async withholdingCheckYears(): Promise<number> {
    const row = await this.db
      .prepare('SELECT withholding_years FROM company_choices WHERE id = 1')
      .first<{ withholding_years: number }>();
    return row?.withholding_years ?? DEFAULT_CHOICES.withholdingYears;
  }

  async deleteOldWithholdingChecks(
    beforeIso: string,
    limit: number,
  ): Promise<DeletedWithholdingChecks> {
    // A check a payment names is held (CHECK_HELD); otherwise only its audit events refer to it.
    // Its project and member stay; ended-record retention and erasure look after them.
    const old = `SELECT c.id FROM withholding_checks c
      WHERE c.checked_at < ?1 AND NOT ${CHECK_HELD} ORDER BY c.checked_at, c.id LIMIT ?2`;
    // Audit events first, chosen by the same query, then the checks.
    const [auditEvents, checks] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'withholding-check' AND resource_id IN (${old})`,
        )
        .bind(beforeIso, limit),
      this.db.prepare(`DELETE FROM withholding_checks WHERE id IN (${old})`).bind(beforeIso, limit),
    ]);
    return { checks: changes(checks), auditEvents: changes(auditEvents) };
  }

  async counterpartyPaymentYears(): Promise<number> {
    const row = await this.db
      .prepare('SELECT payment_years FROM company_choices WHERE id = 1')
      .first<{ payment_years: number }>();
    return row?.payment_years ?? DEFAULT_CHOICES.paymentYears;
  }

  async deleteOldCounterpartyPayments(
    beforeDay: LocalDate,
    limit: number,
  ): Promise<DeletedCounterpartyPayments> {
    // Whole payments: the ids are read once, so both deletions cover the same revisions.
    const old = await this.db
      .prepare(OLD_PAYMENTS)
      .bind(beforeDay, limit)
      .all<{ payment_id: string }>();
    if (old.results.length === 0) return { payments: 0, entries: 0, auditEvents: 0 };
    const ids = JSON.stringify(old.results.map((row) => row.payment_id));
    const [, auditEvents, entries] = await this.db.batch([
      // Which supplier invoices they settled (BC70, ADR 0135).
      this.db
        .prepare(
          `DELETE FROM supplier_invoice_settlements
           WHERE payment_id IN (SELECT value FROM json_each(?))`,
        )
        .bind(ids),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'counterparty-payment'
             AND resource_id IN (SELECT p.id FROM counterparty_payments p
               WHERE p.payment_id IN (SELECT value FROM json_each(?)))`,
        )
        .bind(ids),
      this.db
        .prepare(
          `DELETE FROM counterparty_payments
           WHERE payment_id IN (SELECT value FROM json_each(?))`,
        )
        .bind(ids),
    ]);
    return {
      payments: old.results.length,
      entries: changes(entries),
      auditEvents: changes(auditEvents),
    };
  }

  async deleteOldSupplierInvoices(
    beforeDay: LocalDate,
    limit: number,
  ): Promise<DeletedSupplierInvoices> {
    const old = `SELECT i.id FROM supplier_invoices i
      WHERE i.issued_on < ?1 ORDER BY i.issued_on, i.id LIMIT ?2`;
    // Their orders go first (BC13): a cascade would count in the number of rows deleted.
    const matches = [
      'supplier_invoice_order_lines',
      'supplier_invoice_more_lines',
      'supplier_invoice_orders',
    ].map((table) =>
      this.db.prepare(`DELETE FROM ${table} WHERE invoice_id IN (${old})`).bind(beforeDay, limit),
    );
    // Which payment files they went into (BC70, ADR 0179).
    matches.push(
      this.db
        .prepare(`DELETE FROM supplier_payment_file_lines WHERE invoice_id IN (${old})`)
        .bind(beforeDay, limit),
    );
    // Which document at the provider they came from, and the ones set aside that long ago (ADR 0185).
    matches.push(
      this.db
        .prepare(
          `DELETE FROM e_invoice_receipts WHERE invoice_id IN (${old})
             OR (invoice_id IS NULL AND substr(handled_at, 1, 10) < ?1)`,
        )
        .bind(beforeDay, limit),
    );
    // An amount held back from one keeps standing without the link (BC68, ADR 0172).
    matches.push(
      this.db
        .prepare(
          `UPDATE held_amounts SET supplier_invoice_id = NULL WHERE supplier_invoice_id IN (${old})`,
        )
        .bind(beforeDay, limit),
    );
    // The invoice itself (ADR 0080): let go first, as a detached row would count as a deleted one. The
    // file and its row go with the next sweep of files.
    matches.push(
      this.db
        .prepare(`UPDATE supplier_invoice_files SET invoice_id = NULL WHERE invoice_id IN (${old})`)
        .bind(beforeDay, limit),
    );
    // Customers' payments go once the invoice and its last entry are that old (BC66, ADR 0133), and
    // a bankruptcy file once it was closed before it (BC77, ADR 0136): the same years and the same
    // call, as a run may make fewer than 50 to D1.
    const paid = `SELECT i.id FROM invoices i WHERE i.issued_on < ?1
      AND (EXISTS (SELECT 1 FROM invoice_payment_entries e WHERE e.invoice_id = i.id)
        OR EXISTS (SELECT 1 FROM invoice_collections c WHERE c.invoice_id = i.id))
      AND NOT EXISTS (SELECT 1 FROM invoice_payment_entries e
        WHERE e.invoice_id = i.id AND e.happened_on >= ?1)
      ORDER BY i.issued_on, i.id LIMIT ?2`;
    const closed = `SELECT b.id FROM bankruptcy_files b WHERE b.closed_on < ?1
      ORDER BY b.closed_on, b.id LIMIT ?2`;
    // Closed files about a party who did not deliver (BC86, ADR 0146), the same years again.
    const settled = `SELECT f.id FROM shortcomings f WHERE f.closed_on < ?1
      ORDER BY f.closed_on, f.id LIMIT ?2`;
    const statement = (sql: string): D1PreparedStatement =>
      this.db.prepare(sql).bind(beforeDay, limit);
    const [, , , , , , , auditEvents, invoices, , entries, , , files, , shortcomings] =
      await this.db.batch([
        ...matches,
        statement(`DELETE FROM supplier_invoice_settlements
        WHERE invoice_id IN (${old}) OR credit_note_id IN (${old})`),
        this.db
          .prepare(
            `DELETE FROM audit_events WHERE resource_type = 'supplier-invoice'
             AND resource_id IN (${old})`,
          )
          .bind(beforeDay, limit),
        this.db
          .prepare(`DELETE FROM supplier_invoices WHERE id IN (${old})`)
          .bind(beforeDay, limit),
        // What was said about the invoice first: it is found by its entries.
        statement(`DELETE FROM invoice_collections WHERE invoice_id IN (${paid})`),
        statement(`DELETE FROM invoice_payment_entries WHERE invoice_id IN (${paid})`),
        statement(`DELETE FROM audit_events
        WHERE resource_type = 'bankruptcy-file' AND resource_id IN (${closed})`),
        statement(`DELETE FROM bankruptcy_lines WHERE file_id IN (${closed})`),
        statement(`DELETE FROM bankruptcy_files WHERE id IN (${closed})`),
        statement(`DELETE FROM audit_events
        WHERE resource_type = 'shortcoming' AND resource_id IN (${settled})`),
        statement(`DELETE FROM shortcomings WHERE id IN (${settled})`),
        // Reminders e-mailed from Flie, counted from their own day (BC66, ADR 0190).
        statement(`DELETE FROM letter_mails WHERE id IN (SELECT m.id FROM letter_mails m
          WHERE m.invoice_id IS NOT NULL AND m.written_on < ?1 ORDER BY m.written_on, m.id LIMIT ?2)`),
      ]);
    return {
      invoices: changes(invoices),
      auditEvents: changes(auditEvents),
      customerPaymentEntries: changes(entries),
      bankruptcyFiles: changes(files),
      shortcomings: changes(shortcomings),
    };
  }

  async deleteOldHealthRecords(
    accidentsBefore: LocalDate,
    sickPayBefore: LocalDate,
    today: LocalDate,
    limit: number,
  ): Promise<{ accidentLog: DeletedAccidents; sickPayClaims: DeletedSickPayClaims }> {
    const old = `SELECT a.id FROM accident_records a WHERE a.kept_from < ?1
      ORDER BY a.kept_from, a.id LIMIT ?2`;
    // Lines that were not sealed yet, for want of a key (ADR 0201).
    const unsealed = `SELECT a.id FROM accident_log a WHERE a.happened_on < ?1
      ORDER BY a.happened_on, a.id LIMIT ?2`;
    const oldClaims = `SELECT c.id FROM sick_pay_claims c WHERE c.first_day < ?1
      ORDER BY c.first_day, c.id LIMIT ?2`;
    const [auditEvents, accidents, oldEvents, oldLines, claimEvents, claims] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'accident' AND resource_id IN (${old})`,
        )
        .bind(accidentsBefore, limit),
      this.db
        .prepare(`DELETE FROM accident_records WHERE id IN (${old})`)
        .bind(accidentsBefore, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'accident' AND resource_id IN (${unsealed})`,
        )
        .bind(accidentsBefore, limit),
      this.db
        .prepare(`DELETE FROM accident_log WHERE id IN (${unsealed})`)
        .bind(accidentsBefore, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events
           WHERE resource_type = 'sick-pay-claim' AND resource_id IN (${oldClaims})`,
        )
        .bind(sickPayBefore, limit),
      this.db
        .prepare(`DELETE FROM sick_pay_claims WHERE id IN (${oldClaims})`)
        .bind(sickPayBefore, limit),
      // An eighteenth birthday that has passed says only when someone was born (ADR 0144).
      this.db.prepare('UPDATE apprentices SET adult_on = NULL WHERE adult_on <= ?').bind(today),
    ]);
    return {
      accidentLog: {
        accidents: changes(accidents) + changes(oldLines),
        auditEvents: changes(auditEvents) + changes(oldEvents),
      },
      sickPayClaims: { claims: changes(claims), auditEvents: changes(claimEvents) },
    };
  }

  async deleteOldPrivacyLog(
    beforeDay: LocalDate,
    limit: number,
    holdsBefore: LocalDate,
    recallsBefore: LocalDate,
  ): Promise<DeletedPrivacyLog> {
    // Only closed lines: an open one still needs an answer, however old it is.
    const old = `SELECT p.id FROM privacy_log p WHERE p.closed_on < ?1
      ORDER BY p.closed_on, p.id LIMIT ?2`;
    const holds = `SELECT h.id FROM payment_holds h WHERE h.closed_on < ?1
      ORDER BY h.closed_on, h.id LIMIT ?2`;
    const recalls = `SELECT n.id FROM recall_notices n WHERE n.solved_on < ?1
      ORDER BY n.solved_on, n.id LIMIT ?2`;
    const [auditEvents, entries, , paymentHolds, , recallNotices] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'privacy-log' AND resource_id IN (${old})`,
        )
        .bind(beforeDay, limit),
      this.db.prepare(`DELETE FROM privacy_log WHERE id IN (${old})`).bind(beforeDay, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'payment-hold' AND resource_id IN (${holds})`,
        )
        .bind(holdsBefore, limit),
      this.db.prepare(`DELETE FROM payment_holds WHERE id IN (${holds})`).bind(holdsBefore, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'recall-notice' AND resource_id IN (${recalls})`,
        )
        .bind(recallsBefore, limit),
      this.db
        .prepare(`DELETE FROM recall_notices WHERE id IN (${recalls})`)
        .bind(recallsBefore, limit),
    ]);
    return {
      entries: changes(entries),
      auditEvents: changes(auditEvents),
      paymentHolds: changes(paymentHolds),
      recallNotices: changes(recallNotices),
    };
  }

  async deleteOldInstalledDevices(
    beforeDay: LocalDate,
    loansBefore: LocalDate,
    limit: number,
  ): Promise<DeletedInstalledDevices> {
    // Without a day, the day it was typed counts: a customer's contact facts always have a period.
    const day = 'coalesce(installed_on, in_service_on, substr(created_at, 1, 10))';
    const oldLoans = `SELECT l.quotation_id FROM renovation_loans l WHERE l.updated_at < ?1
      ORDER BY l.updated_at, l.quotation_id LIMIT ?2`;
    const [devices, , loans] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM installed_devices WHERE id IN (
             SELECT id FROM installed_devices WHERE ${day} < ?1 ORDER BY ${day}, id LIMIT ?2)`,
        )
        .bind(beforeDay, limit),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'quotation'
             AND action LIKE 'quotation.renovation-loan-%' AND resource_id IN (${oldLoans})`,
        )
        .bind(loansBefore, limit),
      this.db
        .prepare(`DELETE FROM renovation_loans WHERE quotation_id IN (${oldLoans})`)
        .bind(loansBefore, limit),
    ]);
    return { devices: changes(devices), renovationLoans: changes(loans) };
  }

  async deleteOldLendingNotes(beforeDay: string, limit: number): Promise<DeletedLendingNotes> {
    // Nothing refers to a note but its audit events, which go with it.
    const old = `SELECT n.id FROM lending_notes n
      WHERE n.ends_on < ?1 ORDER BY n.ends_on, n.id LIMIT ?2`;
    const [auditEvents, notes] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'lending-note' AND resource_id IN (${old})`,
        )
        .bind(beforeDay, limit),
      this.db.prepare(`DELETE FROM lending_notes WHERE id IN (${old})`).bind(beforeDay, limit),
    ]);
    return { notes: changes(notes), auditEvents: changes(auditEvents) };
  }

  async recordRecordsSweep(record: RecordsSweepRecord, at: string): Promise<void> {
    // Counts only: no record identifiers or personal data.
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, NULL, 'retention.records-sweep', 'retention-policy', '1', ?, ?)`,
      )
      .bind(this.newId(), at, JSON.stringify(record))
      .run();
  }
}
