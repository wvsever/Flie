import { env } from 'cloudflare:workers';
import seedSql from '../../../database/seed/demo.sql?raw';
import worker from '../../src/worker/index';
import type { Env } from '../../src/worker/env';

export const ORIGIN = 'http://127.0.0.1:8787';
export const DEMO = {
  admin: '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a01',
  supervisor: '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a02',
  employee: '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a03',
  deactivated: '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a04',
} as const;

/** D1 exec() runs one statement per line, so drop comments and join each statement onto one line. */
export function execStatements(sql: string): string {
  return sql
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('--'))
    .join(' ')
    .split(';')
    .map((statement) => statement.trim())
    .filter((statement) => statement !== '')
    .join(';\n');
}

/** Restore the synthetic demo state between tests. */
export async function resetDatabase(): Promise<void> {
  await env.DB.batch(
    [
      'sealed_permit_proposals',
      'agent_proposals',
      'damage_photos',
      'damage_files',
      'vehicle_loads',
      'prevention_service_years',
      'prevention_notices',
      'work_rules_items',
      'work_rules_changes',
      'work_rules_copies',
      'dust_kinds',
      'heat_pump_models',
      'vehicle_cards',
      'vehicle_costs',
      'premise_checks',
      'fire_parts',
      'fire_drills',
      'own_premises',
      'pay_days',
      'pay_lines',
      'headcount_ticks',
      'project_references',
      'project_reference_refusals',
      'equipment_abroad',
      'vehicle_tachographs',
      'tool_places',
      'tools',
      'worker_items',
      'office_mails',
      'office_ticks',
      'office_tasks',
      'office_line_days',
      'company_paper_copies',
      'company_papers',
      'waste_removals',
      'waste_invoices',
      'hazardous_product_sites',
      'hazardous_products',
      'supplier_invoice_settlements',
      'supplier_payment_file_lines',
      'interest_rates',
      'e_invoice_receipts',
      'supplier_invoices',
      'shortcomings',
      'renovation_loans',
      'quotation_answers',
      'quotation_extras',
      'handover_receipts',
      'handover_shares',
      'acceptance_records',
      'bankruptcy_lines',
      'bankruptcy_files',
      'invoice_sends',
      'e_invoice_connection',
      'catena_submissions',
      'letter_mails',
      'customer_defect_reports',
      'invoice_payment_entries',
      'invoice_collections',
      'oauth_records',
      'audit_events',
      'agents',
      'snag_links',
      'supplied_products',
      'after_sales_photos',
      'after_sales_files',
      'snag_photos',
      'snag_changes',
      'snags',
      'work_order_asbestos',
      'work_order_asbestos_removals',
      'asbestos_finding_outcomes',
      'ground_finding_photos',
      'ground_finding_changes',
      'ground_findings',
      'work_order_ground_works',
      'work_order_fire_permissions',
      'installed_devices',
      'site_log_photos',
      'pollution_notices',
      'pollution_events',
      'scaffold_inspections',
      'work_order_risks',
      'sign_records',
      'street_records',
      'site_power_cards',
      'pumping_readings',
      'pumping_jobs',
      'site_facilities',
      'condition_photos',
      'condition_places',
      'condition_rounds',
      'site_access_notices',
      'crew_message_recipients',
      'crew_message_versions',
      'crew_messages',
      'site_diary_entries',
      'weekend_work_notices',
      'weather_stop_changes',
      'weather_stop_workers',
      'weather_stops',
      'attached_files',
      'company_paper_files',
      'appliance_visit_files',
      'equipment_inspection_files',
      'vehicle_paper_files',
      'waste_removal_files',
      'supplier_invoice_files',
      'damage_papers',
      'recycled_load_files',
      'fire_part_files',
      'quotation_signed_copies',
      'economic_unemployment_notice_workers',
      'economic_unemployment_notices',
      'delivery_damages',
      'recycled_loads',
      'purchase_delivery_lines',
      'purchase_deliveries',
      'purchase_order_lines',
      'purchase_orders',
      'purchase_request_lines',
      'purchase_requests',
      'expense_receipt_rejections',
      'expense_receipts',
      'shared_photos',
      'project_links',
      'visit_flags',
      'visit_changes',
      'visits',
      'customer_project_access',
      'customer_sessions',
      'safety_qualifications',
      'worksite_safety_requirements',
      'worksite_temporary_mobile',
      'site_coordination',
      'site_safety_records',
      'equipment_inspections',
      'accident_records',
      'accident_log',
      'contract_visits',
      'invoice_origins',
      'maintenance_contracts',
      'held_releases',
      'held_amounts',
      'project_stops',
      'public_advances',
      'public_terms',
      'project_terms',
      'project_term_requests',
      'payment_holds',
      'inspection_visit_photos',
      'inspection_visits',
      'project_acceptances',
      'project_energy_declarations',
      'project_roof_premiums',
      'appliance_visits',
      'maintained_appliances',
      'recall_notices',
      'project_energy_links',
      'project_energy_parts',
      'project_energy_files',
      'worker_safety_profiles',
      'low_emission_day_passes',
      'low_emission_derogations',
      'low_emission_exceptions',
      'low_emission_zone_rules',
      'low_emission_zone_sites',
      'vehicle_letters',
      'sick_pay_claims',
      'leave_allowances',
      'training_attendance',
      'trainings',
      'apprentices',
      'sealed_worker_records',
      'sealed_company_records',
      'sealed_employer_records',
      'sealed_work_permits',
      'vehicle_paper_reminders',
      'vehicle_papers',
      'quotation_tenders',
      'quotation_follow_ups',
      'quotation_contract_checks',
      'liability_insurance',
      'quotation_lines',
      'quotation_revisions',
      'quotations',
      'quotation_tax_codes',
      'lending_notes',
      'first_aid_card_workers',
      'first_aid_card',
      'welcome_records',
      'workstation_sheets',
      'vehicle_trip_corrections',
      'vehicle_trips',
      'vehicle_assignments',
      'vehicles',
      'compliance_evidence',
      'official_submissions',
      'site_declarations',
      'site_permit_reminders',
      'site_permits',
      'site_permit_settings',
      'company_choice_values',
      'company_choice_cards',
      'company_choices',
      'counterparty_payments',
      'withholding_checks',
      'withholding_check_settings',
      'worker_official_ids',
      'employer_official_ids',
      'site_official_places',
      'retention_policy',
      'rate_limit_refusals',
      'erasure_labels',
      'photo_policy',
      'compliance_policy',
      'payroll_policy',
      'schedule_revision_parts',
      'schedule_revisions',
      'calendar_entries',
      'working_time_arrangements',
      'wage_categories',
      'travel_days',
      'supplement_hours',
      'own_tools',
      'privacy_log',
      'privacy_papers',
      'team_work_members',
      'team_work_days',
      'joint_committees',
      'work_rules_hours',
      'absences',
      'payroll_mappings',
      'absence_request_changes',
      'absence_request_days',
      'absence_requests',
      'shifts',
      'signature_emails',
      'work_order_signatures',
      'work_order_materials',
      'work_order_photos',
      'work_order_changes',
      'work_orders',
      'timesheet_approvals',
      'time_adjustments',
      'timesheets',
      'time_corrections',
      'time_events',
      'assignments',
      'engagements',
      'worksites',
      'low_emission_zones',
      'project_chain_parties',
      'project_certificates',
      'public_claim_lines',
      'wage_notices',
      'public_events',
      'public_claims',
      'public_contracts',
      'company_agreements',
      'company_recognitions',
      'prevention_documents',
      'dossier_documents',
      'agency_invoice_lines',
      'premium_statements',
      'premium_sheets',
      'invoice_line_vat',
      'invoice_lines',
      'invoices',
      'invoice_number_series',
      'invoice_tax_codes',
      'invoice_settings',
      'projects',
      'workers',
      'employers',
      'demo_sessions',
      'demo_reviewers',
      'sessions',
      'auth_flows',
      'customer_invitations',
      'customers',
      'invitations',
      'users',
      'company_settings',
    ].map((table) => env.DB.prepare(`DELETE FROM ${table}`)),
  );
  await env.DB.exec(execStatements(seedSql));
}

/** Overrides may set a variable to undefined to simulate it being absent. */
export type EnvOverrides = { [K in keyof Env]?: Env[K] | undefined };

/** A rate-limit binding that never refuses, so suites that sign in and write quickly are not limited. */
export const UNLIMITED: RateLimit = { limit: () => Promise.resolve({ success: true }) };

export function workerEnv(overrides: EnvOverrides = {}): Env {
  const assets = {
    fetch: () => Promise.resolve(new Response('<flie-root></flie-root>')),
  } as unknown as Fetcher;
  return {
    DB: env.DB,
    FILES: env.FILES,
    FILES_KV: env.FILES_KV,
    ASSETS: assets,
    DEV_SIGN_IN: 'enabled',
    AUTH_RATE_LIMIT: UNLIMITED,
    MUTATION_RATE_LIMIT: UNLIMITED,
    AGENT_RATE_LIMIT: UNLIMITED,
    ...overrides,
  } as Env;
}

export interface CallOptions {
  readonly method?: string;
  readonly body?: unknown;
  readonly cookie?: string | null;
  readonly headers?: Record<string, string>;
  readonly env?: EnvOverrides;
  readonly origin?: string;
}

/** Calls the Worker the way a same-origin browser fetch would. */
export async function call(path: string, options: CallOptions = {}): Promise<Response> {
  const method = options.method ?? 'GET';
  const headers: Record<string, string> = { ...options.headers };
  if (method !== 'GET' && headers['sec-fetch-site'] === undefined)
    headers['sec-fetch-site'] = 'same-origin';
  // A form (expense receipts, BC14) sets its own multipart content type with the boundary.
  const form = options.body instanceof FormData;
  if (options.body !== undefined && !form) headers['content-type'] ??= 'application/json';
  if (options.cookie !== undefined && options.cookie !== null) headers['cookie'] = options.cookie;
  const request = new Request(`${options.origin ?? ORIGIN}${path}`, {
    method,
    headers,
    ...(options.body === undefined
      ? {}
      : {
          body:
            options.body instanceof FormData || typeof options.body === 'string'
              ? options.body
              : JSON.stringify(options.body),
        }),
  });
  return worker.fetch(
    request as Request<unknown, IncomingRequestCfProperties>,
    workerEnv(options.env),
  );
}

/** Signs in through the development route and returns the cookie pair to send back. */
export async function signIn(userId: string): Promise<string> {
  const response = await call('/api/v1/dev/sign-in', { method: 'POST', body: { userId } });
  if (response.status !== 204) throw new Error(`sign-in failed with ${response.status}`);
  const setCookie = response.headers.get('set-cookie') ?? '';
  return setCookie.split(';')[0] ?? '';
}

export async function json<T = Record<string, unknown>>(response: Response): Promise<T> {
  return await response.json();
}
