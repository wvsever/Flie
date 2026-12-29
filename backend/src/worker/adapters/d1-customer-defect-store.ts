import type {
  CustomerDefectStore,
  DefectSite,
  StoredDefectReport,
} from '../../application/customer-defects';
import { isDuplicate } from './d1-records';

/** Defects customers report themselves (BC64, ADR 0193); each opens a complaint file. */
export class D1CustomerDefectStore implements CustomerDefectStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async sites(projectId: string): Promise<DefectSite[]> {
    const { results } = await this.db
      .prepare(
        `SELECT id, label FROM worksites WHERE project_id = ? AND state <> 'archived'
         ORDER BY label, id`,
      )
      .bind(projectId)
      .all<DefectSite>();
    return results;
  }

  async reports(customerId: string): Promise<StoredDefectReport[]> {
    const { results } = await this.db
      .prepare(
        `SELECT f.id, s.project_id AS projectId, f.worksite_id AS worksiteId, s.label AS siteLabel,
           r.note, f.reported_on AS reportedOn, f.state,
           (SELECT count(*) FROM after_sales_photos p
            WHERE p.file_id = f.id AND p.by_customer = 1) AS photos
         FROM customer_defect_reports r JOIN after_sales_files f ON f.id = r.file_id
           LEFT JOIN worksites s ON s.id = f.worksite_id
         WHERE r.customer_id = ? ORDER BY r.created_at DESC, f.id`,
      )
      .bind(customerId)
      .all<StoredDefectReport>();
    return results;
  }

  async countFiles(): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM after_sales_files')
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async add(
    customerId: string,
    report: {
      readonly id: string;
      readonly worksiteId: string;
      readonly note: string;
      readonly reportedOn: string;
    },
    at: string,
  ): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO after_sales_files (id, worksite_id, reported_on, description, basis, state,
               created_at, updated_at) VALUES (?, ?, ?, ?, 'undecided', 'new', ?, ?)`,
          )
          .bind(report.id, report.worksiteId, report.reportedOn, report.note, at, at),
        this.db
          .prepare(
            'INSERT INTO customer_defect_reports (file_id, customer_id, note, created_at) VALUES (?, ?, ?, ?)',
          )
          .bind(report.id, customerId, report.note, at),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, NULL, 'after-sales-file.reported-by-customer', 'after-sales-file', ?, ?,
               json_object('customerId', ?))`,
          )
          .bind(this.newId(), report.id, at, customerId),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }
}
