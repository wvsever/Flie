import type {
  Counterparty,
  WithholdingCheckSettings,
  WithholdingCheckStore,
} from '../../application/withholding-checks';
import type { CheckOutcome, WithholdingCheck } from '../../domain/withholding-checks';

interface Row {
  id: string;
  company_number: string;
  counterparty_name: string | null;
  checked_at: string;
  outcome: CheckOutcome;
  evidence_reference: string | null;
  checked_by: string;
  checked_by_name: string;
  recorded_at: string;
}

const toCheck = (r: Row): WithholdingCheck => ({
  id: r.id,
  companyNumber: r.company_number,
  counterpartyName: r.counterparty_name,
  checkedAt: r.checked_at,
  outcome: r.outcome,
  evidenceReference: r.evidence_reference,
  checkedBy: r.checked_by,
  checkedByName: r.checked_by_name,
  recordedAt: r.recorded_at,
});

const SELECT = `SELECT c.*, u.display_name AS checked_by_name
  FROM withholding_checks c JOIN users u ON u.id = c.checked_by`;
const NEWEST_FIRST = 'c.checked_at DESC, c.recorded_at DESC, c.id DESC';

/**
 * Counterparty withholding checks (BC3, ADR 0041). Append-only: there is no update or delete,
 * and each record is written with its audit event in one batch.
 */
export class D1WithholdingCheckStore implements WithholdingCheckStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async latest(): Promise<WithholdingCheck[]> {
    const rows = await this.db
      .prepare(
        `${SELECT}
         WHERE c.id = (SELECT l.id FROM withholding_checks l WHERE l.company_number = c.company_number
           ORDER BY l.checked_at DESC, l.recorded_at DESC, l.id DESC LIMIT 1)
         ORDER BY c.company_number LIMIT 5000`,
      )
      .all<Row>();
    return rows.results.map(toCheck);
  }

  async history(companyNumber: string, limit: number): Promise<WithholdingCheck[]> {
    const rows = await this.db
      .prepare(`${SELECT} WHERE c.company_number = ? ORDER BY ${NEWEST_FIRST} LIMIT ?`)
      .bind(companyNumber, limit)
      .all<Row>();
    return rows.results.map(toCheck);
  }

  async get(id: string): Promise<WithholdingCheck | null> {
    const row = await this.db.prepare(`${SELECT} WHERE c.id = ?`).bind(id).first<Row>();
    return row === null ? null : toCheck(row);
  }

  async counterparties(): Promise<Counterparty[]> {
    // The companies the company itself hired: chain parties whose parent is the own company,
    // and every other active employer with a Belgian enterprise number recorded for official
    // attendance (ADR 0041 amendment of 4 December 2026), so a number is typed once.
    const rows = await this.db
      .prepare(
        `SELECT company_number, min(name) AS name FROM (
           SELECT p.company_number AS company_number, p.name AS name
           FROM project_chain_parties p JOIN project_chain_parties parent ON parent.id = p.parent_id
           WHERE parent.own_company = 1 AND p.own_company = 0 AND p.company_number IS NOT NULL
           UNION ALL
           SELECT o.number AS company_number, e.display_name AS name
           FROM employer_official_ids o JOIN employers e ON e.id = o.employer_id
           WHERE o.kind = 'enterprise' AND e.own_company = 0 AND e.state = 'active')
         GROUP BY company_number ORDER BY name, company_number LIMIT 5000`,
      )
      .all<{ company_number: string; name: string }>();
    return rows.results.map((r) => ({ companyNumber: r.company_number, name: r.name }));
  }

  async create(check: WithholdingCheck): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO withholding_checks (id, company_number, counterparty_name, checked_at,
               outcome, evidence_reference, checked_by, recorded_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            check.id,
            check.companyNumber,
            check.counterpartyName,
            check.checkedAt,
            check.outcome,
            check.evidenceReference,
            check.checkedBy,
            check.recordedAt,
          ),
        // The company number and the outcome; never the evidence, the name or the times.
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, ?, 'withholding-check.recorded', 'withholding-check', ?, ?,
               json_object('companyNumber', ?, 'outcome', ?)
             WHERE changes() = 1`,
          )
          .bind(
            this.newId(),
            check.checkedBy,
            check.id,
            check.recordedAt,
            check.companyNumber,
            check.outcome,
          ),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async settings(): Promise<WithholdingCheckSettings | null> {
    const row = await this.db
      .prepare('SELECT stale_after_days, version FROM withholding_check_settings WHERE id = 1')
      .first<{ stale_after_days: number; version: number }>();
    return row === null ? null : { staleAfterDays: row.stale_after_days, version: row.version };
  }

  async saveSettings(
    actorId: string,
    staleAfterDays: number,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO withholding_check_settings (id, stale_after_days, version, updated_at)
               VALUES (1, ?, 1, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(staleAfterDays, now)
        : this.db
            .prepare(
              `UPDATE withholding_check_settings SET stale_after_days = ?, version = version + 1,
                 updated_at = ? WHERE id = 1 AND version = ?`,
            )
            .bind(staleAfterDays, now, expectedVersion);
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'withholding-check-settings.update', 'withholding-check-settings', '1', ?,
             json_object('staleAfterDays', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, now, staleAfterDays),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async memberName(userId: string): Promise<string | null> {
    const row = await this.db
      .prepare('SELECT display_name FROM users WHERE id = ?')
      .bind(userId)
      .first<{ display_name: string }>();
    return row?.display_name ?? null;
  }
}
