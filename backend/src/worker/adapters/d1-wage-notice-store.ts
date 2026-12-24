import type {
  ChainCompany,
  EmployedWorker,
  NoticeEmployer,
  WageNoticeStore,
} from '../../application/wage-notices';
import type { WageNotice } from '../../domain/wage-notices';

interface Row {
  id: string;
  company_name: string;
  company_number: string | null;
  received_on: string;
  liability_from: string | null;
  liability_until: string | null;
  reference: string | null;
  posted_on: string | null;
  version: number;
}

const toNotice = (r: Row): WageNotice => ({
  id: r.id,
  companyName: r.company_name,
  companyNumber: r.company_number,
  receivedOn: r.received_on,
  liabilityFrom: r.liability_from,
  liabilityUntil: r.liability_until,
  reference: r.reference,
  postedOn: r.posted_on,
  version: r.version,
});

/** Notices about unpaid wages (BC46, ADR 0098); the audit names no company. */
export class D1WageNoticeStore implements WageNoticeStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<WageNotice[]> {
    const rows = await this.db
      .prepare('SELECT * FROM wage_notices ORDER BY received_on DESC, id LIMIT 200')
      .all<Row>();
    return rows.results.map(toNotice);
  }

  async get(id: string): Promise<WageNotice | null> {
    const row = await this.db
      .prepare('SELECT * FROM wage_notices WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toNotice(row);
  }

  private async write(
    statement: D1PreparedStatement,
    action: string,
    id: string,
    version: number | null,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      statement,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'wage-notice', ?, ?, ? WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, action, id, at, JSON.stringify({ version })),
    ]);
    return result?.meta.changes === 1;
  }

  save(value: WageNotice, actorId: string, at: string): Promise<boolean> {
    const statement = this.db
      .prepare(
        `INSERT INTO wage_notices (id, company_name, company_number, received_on, liability_from,
           liability_until, reference, posted_on, version, updated_at)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10
         WHERE ?9 = 1 OR EXISTS (SELECT 1 FROM wage_notices WHERE id = ?1)
         ON CONFLICT (id) DO UPDATE SET company_name = excluded.company_name,
           company_number = excluded.company_number, received_on = excluded.received_on,
           liability_from = excluded.liability_from, liability_until = excluded.liability_until,
           reference = excluded.reference, posted_on = excluded.posted_on,
           version = excluded.version, updated_at = excluded.updated_at
         WHERE wage_notices.version = excluded.version - 1`,
      )
      .bind(
        value.id,
        value.companyName,
        value.companyNumber,
        value.receivedOn,
        value.liabilityFrom,
        value.liabilityUntil,
        value.reference,
        value.postedOn,
        value.version,
        at,
      );
    return this.write(statement, 'wage-notice.saved', value.id, value.version, actorId, at);
  }

  remove(id: string, actorId: string, at: string): Promise<boolean> {
    const statement = this.db.prepare('DELETE FROM wage_notices WHERE id = ?').bind(id);
    return this.write(statement, 'wage-notice.removed', id, null, actorId, at);
  }

  async chainCompanies(): Promise<ChainCompany[]> {
    const rows = await this.db
      .prepare(
        `SELECT p.name, p.company_number, p.project_id, pr.label,
           coalesce(parent.own_company, 0) AS direct
         FROM project_chain_parties p
         JOIN projects pr ON pr.id = p.project_id
         LEFT JOIN project_chain_parties parent ON parent.id = p.parent_id
         WHERE p.own_company = 0 AND p.role <> 'client' AND pr.state = 'active'
         ORDER BY p.name COLLATE NOCASE, pr.label COLLATE NOCASE, p.id LIMIT 5000`,
      )
      .all<{
        name: string;
        company_number: string | null;
        project_id: string;
        label: string;
        direct: number;
      }>();
    return rows.results.map((r) => ({
      name: r.name,
      companyNumber: r.company_number,
      projectId: r.project_id,
      projectLabel: r.label,
      direct: r.direct === 1,
    }));
  }

  async employers(): Promise<NoticeEmployer[]> {
    // Archived ones too: a notice can come after the works ended.
    const rows = await this.db
      .prepare(
        `SELECT e.id, e.display_name, o.number FROM employers e
         LEFT JOIN employer_official_ids o ON o.employer_id = e.id AND o.kind = 'enterprise'
         WHERE e.own_company = 0 ORDER BY e.display_name COLLATE NOCASE, e.id LIMIT 5000`,
      )
      .all<{ id: string; display_name: string; number: string | null }>();
    return rows.results.map((r) => ({
      id: r.id,
      name: r.display_name,
      companyNumber: r.number,
    }));
  }

  async employed(employerId: string, from: string, to: string): Promise<EmployedWorker[]> {
    const rows = await this.db
      .prepare(
        `SELECT w.id, w.display_name, e.starts_on, e.ends_on
         FROM engagements e JOIN workers w ON w.id = e.worker_id
         JOIN employers m ON m.id = e.employer_id AND m.own_company = 0
         WHERE e.employer_id = ?1 AND e.starts_on <= ?3 AND (e.ends_on IS NULL OR e.ends_on >= ?2)
         ORDER BY w.display_name COLLATE NOCASE, w.id LIMIT 2000`,
      )
      .bind(employerId, from, to)
      .all<{ id: string; display_name: string; starts_on: string; ends_on: string | null }>();
    return rows.results.map((r) => ({
      workerId: r.id,
      workerName: r.display_name,
      startsOn: r.starts_on,
      endsOn: r.ends_on,
    }));
  }

  async siteLabels(ids: readonly string[]): Promise<ReadonlyMap<string, string>> {
    if (ids.length === 0) return new Map();
    const rows = await this.db
      .prepare('SELECT id, label FROM worksites WHERE id IN (SELECT value FROM json_each(?))')
      .bind(JSON.stringify(ids))
      .all<{ id: string; label: string }>();
    return new Map(rows.results.map(({ id, label }) => [id, label]));
  }
}
