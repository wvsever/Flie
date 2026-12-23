import type {
  CheckProject,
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
  project_id: string | null;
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
  projectId: r.project_id,
  checkedBy: r.checked_by,
  checkedByName: r.checked_by_name,
  recordedAt: r.recorded_at,
});

const SELECT = `SELECT c.*, u.display_name AS checked_by_name
  FROM withholding_checks c JOIN users u ON u.id = c.checked_by`;
const NEWEST_FIRST = 'c.checked_at DESC, c.recorded_at DESC, c.id DESC';

/**
 * True for a check the retention run keeps past its period (ADR 0045): the latest check of its
 * company, by the same order the page reads it, while it names a project that is still active,
 * a contract still running with that company. The page's latest check never changes otherwise:
 * every earlier check of the company is older, so past its period too. Also held: a check that a
 * recorded payment relies on, until the payment itself is deleted (ADR 0053 amendment).
 */
export const CHECK_HELD = `(
  EXISTS (SELECT 1 FROM counterparty_payments cp WHERE cp.check_id = c.id)
  OR c.project_id IS NOT NULL
  AND EXISTS (SELECT 1 FROM projects p WHERE p.id = c.project_id AND p.state = 'active')
  AND c.id = (SELECT l.id FROM withholding_checks l WHERE l.company_number = c.company_number
    ORDER BY l.checked_at DESC, l.recorded_at DESC, l.id DESC LIMIT 1))`;

/** At most this many cutoffs are counted in one query: one per choosable number of years. */
export const MAX_PREVIEW_CUTOFFS = 30;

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
    // attendance (ADR 0041 amendment of 4 December 2026), so a number is typed once. With each,
    // the active projects whose chain holds it other than as the client, which a check can name
    // as its purpose (ADR 0041 update of 5 December 2026).
    const rows = await this.db
      .prepare(
        `SELECT company_number, min(name) AS name,
           (SELECT group_concat(DISTINCT q.project_id)
            FROM project_chain_parties q JOIN projects pr ON pr.id = q.project_id
            WHERE q.company_number = counterparty.company_number AND q.own_company = 0
              AND q.role <> 'client' AND pr.state = 'active') AS project_ids
         FROM (
           SELECT p.company_number AS company_number, p.name AS name
           FROM project_chain_parties p JOIN project_chain_parties parent ON parent.id = p.parent_id
           WHERE parent.own_company = 1 AND p.own_company = 0 AND p.company_number IS NOT NULL
           UNION ALL
           SELECT o.number AS company_number, e.display_name AS name
           FROM employer_official_ids o JOIN employers e ON e.id = o.employer_id
           WHERE o.kind = 'enterprise' AND e.own_company = 0 AND e.state = 'active') AS counterparty
         GROUP BY company_number ORDER BY name, company_number LIMIT 5000`,
      )
      .all<{ company_number: string; name: string; project_ids: string | null }>();
    return rows.results.map((r) => ({
      companyNumber: r.company_number,
      name: r.name,
      projectIds: r.project_ids === null ? [] : r.project_ids.split(',').sort(),
    }));
  }

  async projects(): Promise<CheckProject[]> {
    const rows = await this.db
      .prepare('SELECT id, label, state FROM projects ORDER BY label, id LIMIT 5000')
      .all<{ id: string; label: string; state: string }>();
    return rows.results.map((r) => ({ id: r.id, label: r.label, active: r.state === 'active' }));
  }

  async projectExists(id: string): Promise<boolean> {
    return (await this.db.prepare('SELECT 1 FROM projects WHERE id = ?').bind(id).first()) !== null;
  }

  async create(check: WithholdingCheck): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO withholding_checks (id, company_number, counterparty_name, checked_at,
               outcome, evidence_reference, project_id, checked_by, recorded_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            check.id,
            check.companyNumber,
            check.counterpartyName,
            check.checkedAt,
            check.outcome,
            check.evidenceReference,
            check.projectId,
            check.checkedBy,
            check.recordedAt,
          ),
        // The company number, the outcome and the project that justifies the consultation;
        // never the evidence, the name or the times.
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, ?, 'withholding-check.recorded', 'withholding-check', ?, ?,
               json_object('companyNumber', ?, 'outcome', ?, 'projectId', ?)
             WHERE changes() = 1`,
          )
          .bind(
            this.newId(),
            check.checkedBy,
            check.id,
            check.recordedAt,
            check.companyNumber,
            check.outcome,
            check.projectId,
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

  async countPastPeriod(cutoffs: readonly string[]): Promise<number[]> {
    if (cutoffs.length === 0 || cutoffs.length > MAX_PREVIEW_CUTOFFS)
      throw new RangeError('cutoffs');
    // One read of the checks before the latest cutoff, by the index on checked_at, however many
    // cutoffs: a SUM per cutoff.
    const sums = cutoffs
      .map((_, index) => `COALESCE(SUM(c.checked_at < ?${index + 1}), 0) AS n${index}`)
      .join(', ');
    const latest = cutoffs.reduce((a, b) => (a > b ? a : b));
    const row = await this.db
      .prepare(
        `SELECT ${sums} FROM withholding_checks c
         WHERE c.checked_at < ?${cutoffs.length + 1} AND NOT ${CHECK_HELD}`,
      )
      .bind(...cutoffs, latest)
      .first<Record<string, number>>();
    return cutoffs.map((_, index) => row?.[`n${index}`] ?? 0);
  }

  async memberName(userId: string): Promise<string | null> {
    const row = await this.db
      .prepare('SELECT display_name FROM users WHERE id = ?')
      .bind(userId)
      .first<{ display_name: string }>();
    return row?.display_name ?? null;
  }
}
