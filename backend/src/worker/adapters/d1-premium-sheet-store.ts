import type {
  PremiumCertificate,
  PremiumInvoice,
  PremiumSheetStore,
  PremiumSources,
  PremiumStatement,
} from '../../application/premium-sheets';
import type {
  PremiumContent,
  PremiumFacts,
  PremiumLine,
  PremiumSheet,
} from '../../domain/premium-sheets';
import type { SiteRegion } from '../../domain/sites';

interface SheetRow {
  worksite_id: string | null;
  applied: PremiumFacts['applied'];
  applicant_named: PremiumFacts['applicantNamed'];
  works_done_on: string | null;
  lines: string;
  version: number;
}

interface StatementRow {
  id: string;
  invoice_id: string;
  rules_version: number;
  content: string;
  issued_at: string;
}

const toStatement = (r: StatementRow): PremiumStatement => ({
  id: r.id,
  rulesVersion: r.rules_version,
  content: JSON.parse(r.content) as PremiumContent,
  issuedAt: r.issued_at,
});

/** Rows of each kind offered as a source; a project with more shows its latest. */
const SOURCE_LIMIT = 100;

/**
 * Premium sheets and issued statements per invoice (BC17, ADR 0088). Audit events name versions
 * only, never a fact, an amount or the text of a statement.
 */
export class D1PremiumSheetStore implements PremiumSheetStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: string,
    invoiceId: string,
    version: number,
    now: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'invoice', ?, ?, json_object('version', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, invoiceId, now, version);
  }

  async invoice(id: string): Promise<PremiumInvoice | null> {
    const row = await this.db
      .prepare(
        `SELECT i.id, i.project_id, i.kind, i.state,
           (SELECT json_group_array(l.id) FROM invoice_lines l WHERE l.invoice_id = i.id) AS line_ids
         FROM invoices i WHERE i.id = ?`,
      )
      .bind(id)
      .first<{
        id: string;
        project_id: string;
        kind: PremiumInvoice['kind'];
        state: PremiumInvoice['state'];
        line_ids: string;
      }>();
    return row === null
      ? null
      : {
          id: row.id,
          projectId: row.project_id,
          kind: row.kind,
          state: row.state,
          lineIds: JSON.parse(row.line_ids) as string[],
        };
  }

  async get(invoiceId: string): Promise<PremiumSheet | null> {
    const row = await this.db
      .prepare('SELECT * FROM premium_sheets WHERE invoice_id = ?')
      .bind(invoiceId)
      .first<SheetRow>();
    return row === null
      ? null
      : {
          worksiteId: row.worksite_id,
          applied: row.applied,
          applicantNamed: row.applicant_named,
          worksDoneOn: row.works_done_on,
          lines: JSON.parse(row.lines) as PremiumFacts['lines'],
          version: row.version,
        };
  }

  async save(
    actorId: string,
    invoiceId: string,
    facts: PremiumFacts,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const values = [
      facts.worksiteId,
      facts.applied,
      facts.applicantNamed,
      facts.worksDoneOn,
      JSON.stringify(facts.lines),
      now,
      invoiceId,
    ];
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO premium_sheets
                 (worksite_id, applied, applicant_named, works_done_on, lines, updated_at, invoice_id, version)
               VALUES (?, ?, ?, ?, ?, ?, ?, 1) ON CONFLICT (invoice_id) DO NOTHING`,
            )
            .bind(...values)
        : this.db
            .prepare(
              `UPDATE premium_sheets SET worksite_id = ?, applied = ?, applicant_named = ?,
                 works_done_on = ?, lines = ?, updated_at = ?, version = version + 1
               WHERE invoice_id = ? AND version = ?`,
            )
            .bind(...values, expectedVersion);
    const [written] = await this.db.batch([
      write,
      this.audit(actorId, 'invoice.premium-sheet-saved', invoiceId, expectedVersion + 1, now),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }

  async sources(projectId: string): Promise<Omit<PremiumSources, 'quoted' | 'certificates'>> {
    const ofProject = 'FROM worksites s WHERE s.project_id = ?1';
    const [sites, declarations, orders, photos] = await Promise.all([
      this.db
        .prepare(`SELECT s.id, s.label, s.address, s.region ${ofProject} ORDER BY s.label, s.id`)
        .bind(projectId)
        .all<{ id: string; label: string; address: string; region: SiteRegion | null }>(),
      this.db
        .prepare(
          `SELECT worksite_id AS worksiteId, declaration_reference AS reference, starts_on AS startsOn
           FROM site_declarations WHERE worksite_id IN (SELECT s.id ${ofProject})
           ORDER BY starts_on DESC, id LIMIT ${String(SOURCE_LIMIT)}`,
        )
        .bind(projectId)
        .all<{ worksiteId: string; reference: string; startsOn: string }>(),
      this.db
        .prepare(
          `SELECT id, worksite_id AS worksiteId, title, planned_on AS plannedOn FROM work_orders
           WHERE state IN ('completed', 'accepted') AND worksite_id IN (SELECT s.id ${ofProject})
           ORDER BY planned_on DESC, id LIMIT ${String(SOURCE_LIMIT)}`,
        )
        .bind(projectId)
        .all<{ id: string; worksiteId: string; title: string; plannedOn: string }>(),
      this.db
        .prepare(
          `SELECT p.id, o.id AS orderId, o.worksite_id AS worksiteId, o.title AS orderTitle,
             p.created_at AS addedAt
           FROM work_order_photos p JOIN work_orders o ON o.id = p.work_order_id
           WHERE p.state = 'stored' AND o.worksite_id IN (SELECT s.id ${ofProject})
           ORDER BY p.created_at DESC, p.id LIMIT ${String(SOURCE_LIMIT)}`,
        )
        .bind(projectId)
        .all<PremiumSources['photos'][number]>(),
    ]);
    return {
      sites: sites.results,
      declarations: declarations.results,
      orders: orders.results,
      photos: photos.results,
    };
  }

  async quoted(invoiceId: string): Promise<PremiumSources['quoted']> {
    const rows = await this.db
      .prepare(
        `SELECT l.id, q.premium FROM invoice_lines l JOIN quotation_lines q ON q.id = l.source_id
         WHERE l.invoice_id = ? AND l.source_kind = 'quotation-line' AND q.premium IS NOT NULL`,
      )
      .bind(invoiceId)
      .all<{ id: string; premium: string }>();
    return Object.fromEntries(
      rows.results.map((row) => [row.id, JSON.parse(row.premium) as PremiumLine]),
    );
  }

  /**
   * Certificates the company named itself: the fixed kinds (first aid, forklift and so on) are not
   * what a premium form asks, so they are not sent. One that ended stays: it may have been valid
   * when the works were done.
   */
  async certificates(): Promise<readonly PremiumCertificate[]> {
    const rows = await this.db
      .prepare(
        `SELECT q.reference AS number, q.label, w.display_name AS workerName,
           q.valid_until AS validUntil
         FROM safety_qualifications q JOIN workers w ON w.id = q.worker_id
         WHERE q.kind = 'other' AND q.reference IS NOT NULL AND q.withdrawn_on IS NULL
           AND w.active = 1
         ORDER BY w.display_name, q.label, q.id LIMIT 500`,
      )
      .all<PremiumCertificate>();
    return rows.results;
  }

  async statements(invoiceId: string): Promise<readonly PremiumStatement[]> {
    const rows = await this.db
      .prepare('SELECT * FROM premium_statements WHERE invoice_id = ? ORDER BY issued_at, id')
      .bind(invoiceId)
      .all<StatementRow>();
    return rows.results.map(toStatement);
  }

  async statement(id: string): Promise<(PremiumStatement & { readonly invoiceId: string }) | null> {
    const row = await this.db
      .prepare('SELECT * FROM premium_statements WHERE id = ?')
      .bind(id)
      .first<StatementRow>();
    return row === null ? null : { ...toStatement(row), invoiceId: row.invoice_id };
  }

  async issue(
    actorId: string,
    invoiceId: string,
    sheetVersion: number,
    statement: PremiumStatement,
  ): Promise<boolean> {
    const { id, rulesVersion, content, issuedAt } = statement;
    const [written] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO premium_statements (id, invoice_id, rules_version, content, issued_by, issued_at)
           SELECT ?, invoice_id, ?, ?, ?, ? FROM premium_sheets WHERE invoice_id = ? AND version = ?
           ON CONFLICT (id) DO NOTHING`,
        )
        .bind(
          id,
          rulesVersion,
          JSON.stringify(content),
          actorId,
          issuedAt,
          invoiceId,
          sheetVersion,
        ),
      this.audit(actorId, 'invoice.premium-statement-issued', invoiceId, sheetVersion, issuedAt),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }
}
