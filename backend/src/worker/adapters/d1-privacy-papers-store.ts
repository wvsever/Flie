import type { PrivacyPapersStore, StoredPapers } from '../../application/privacy-papers';
import {
  EMPTY_ANSWERS,
  readPrivacyAnswers,
  type PrivacyAnswers,
  type PrivacySettings,
} from '../../domain/privacy-papers';

/** The tables behind each kind of record the drafts list only when there is one. */
const HOLDS: Readonly<Record<string, readonly string[]>> = {
  otherWorkers: [
    `engagements g JOIN employers e ON e.id = g.employer_id
     WHERE e.own_company = 0 AND e.temporary_agency = 0`,
  ],
  agencyWorkers: [
    'engagements g JOIN employers e ON e.id = g.employer_id WHERE e.temporary_agency = 1',
  ],
  identifiers: ['worker_official_ids'],
  photos: ['work_order_photos', 'snag_photos', 'ground_finding_photos'],
  signatures: ['work_order_signatures'],
  acceptances: ['acceptance_records WHERE sealed IS NOT NULL'],
  receipts: ['expense_receipts'],
  purchases: ['purchase_requests', 'purchase_orders'],
  mileage: ['vehicle_trips'],
  vehicles: ['vehicle_assignments'],
  payRecords: [
    'wage_categories',
    'travel_days',
    'supplement_hours',
    'own_tools',
    "sealed_worker_records WHERE register = 'away-stay'",
    "sealed_worker_records WHERE register = 'wage-claim'",
  ],
  safety: ['safety_qualifications', 'welcome_records', 'workstation_sheets'],
  accidents: ['accident_records', 'accident_log'],
  dossier: ['dossier_documents', 'sealed_work_permits', 'lending_notes'],
  attendance: ['official_submissions'],
  customers: ['customers'],
  invoices: ['invoices'],
  installedDevices: ['installed_devices'],
  counterparties: ['withholding_checks', 'counterparty_payments', 'supplier_invoices'],
  messages: ['crew_messages'],
  agents: ['agents'],
  privacyLog: ['privacy_log'],
  sickPay: ['sick_pay_claims'],
  preventionContacts: ['sealed_company_records'],
  fitness: ["sealed_worker_records WHERE register = 'fitness-decision'"],
  competent: ["sealed_worker_records WHERE register = 'competent-person'", 'scaffold_inspections'],
  signs: ['sign_records'],
  street: ['street_records'],
  driverCards: ["sealed_worker_records WHERE register = 'driver-card'"],
  trainings: ['training_attendance'],
};

/** Fixed table names from above; each check stops at the first row. */
export const PRIVACY_HOLDS = `SELECT ${Object.entries(HOLDS)
  .map(
    ([name, tables]) =>
      `(${tables.map((from) => `EXISTS (SELECT 1 FROM ${from})`).join(' OR ')}) AS ${name}`,
  )
  .join(',\n')}`;
export const readHolds = (
  row: Readonly<Record<string, number>> | null | undefined,
): Readonly<Record<string, boolean>> =>
  Object.fromEntries(Object.keys(HOLDS).map((name) => [name, row?.[name] === 1]));

interface Row {
  answers: string;
  draft_settings: string | null;
  drafted_at: string | null;
  drafted_by_name: string | null;
  version: number;
}

/**
 * The company's answers for its privacy papers and the settings of its last draft (BC63, ADR
 * 0119). The audit names what was saved, never the answers.
 */
export class D1PrivacyPapersStore implements PrivacyPapersStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async holds(): Promise<Readonly<Record<string, boolean>>> {
    return readHolds(await this.db.prepare(PRIVACY_HOLDS).first<Record<string, number>>());
  }

  async get(): Promise<StoredPapers | null> {
    const row = await this.db
      .prepare(
        `SELECT p.answers, p.draft_settings, p.drafted_at, u.display_name AS drafted_by_name, p.version
         FROM privacy_papers p LEFT JOIN users u ON u.id = p.drafted_by WHERE p.id = 1`,
      )
      .first<Row>();
    if (row === null) return null;
    const read = readPrivacyAnswers(JSON.parse(row.answers));
    return {
      answers: read.ok ? read.answers : EMPTY_ANSWERS,
      draft:
        row.draft_settings === null || row.drafted_at === null
          ? null
          : {
              settings: JSON.parse(row.draft_settings) as PrivacySettings,
              at: row.drafted_at,
              byName: row.drafted_by_name,
            },
      version: row.version,
    };
  }

  async save(
    answers: PrivacyAnswers,
    draft: PrivacySettings | null,
    version: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const settings = draft === null ? null : JSON.stringify(draft);
    const [draftedAt, draftedBy] = draft === null ? [null, null] : [at, actorId];
    const write =
      version === 0
        ? this.db
            .prepare(
              `INSERT INTO privacy_papers (id, answers, draft_settings, drafted_at, drafted_by, updated_at)
               VALUES (1, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(JSON.stringify(answers), settings, draftedAt, draftedBy, at)
        : this.db
            .prepare(
              `UPDATE privacy_papers SET answers = ?1,
                 draft_settings = coalesce(?2, draft_settings),
                 drafted_at = coalesce(?3, drafted_at), drafted_by = coalesce(?4, drafted_by),
                 updated_at = ?5, version = version + 1
               WHERE id = 1 AND version = ?6`,
            )
            .bind(JSON.stringify(answers), settings, draftedAt, draftedBy, at, version);
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'privacy-papers', '1', ?, '{}' WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          actorId,
          draft === null ? 'privacy-papers.update' : 'privacy-papers.draft',
          at,
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
