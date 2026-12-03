import type { AgencyInvoiceLineView, AgencyInvoiceStore } from '../../application/agency-invoices';
import type { AgencyInvoiceLine, Decision } from '../../domain/agency-invoices';

interface Row {
  id: string;
  employer_id: string;
  week_start: string;
  worker_id: string;
  invoice_reference: string;
  invoiced_minutes: number;
  decision: Decision;
  decision_note: string | null;
  decided_approved_minutes: number | null;
  decided_by: string | null;
  decided_at: string | null;
  withdrawn_at: string | null;
  version: number;
  decided_by_name?: string | null;
}

const toLine = (r: Row): AgencyInvoiceLine => ({
  id: r.id,
  employerId: r.employer_id,
  weekStart: r.week_start,
  workerId: r.worker_id,
  invoiceReference: r.invoice_reference,
  invoicedMinutes: r.invoiced_minutes,
  decision: r.decision,
  decisionNote: r.decision_note,
  decidedApprovedMinutes: r.decided_approved_minutes,
  decidedBy: r.decided_by,
  decidedAt: r.decided_at,
  withdrawnAt: r.withdrawn_at,
  version: r.version,
});

/** Agency invoice lines (BC15, ADR 0038); every change writes an audit event without the values. */
export class D1AgencyInvoiceStore implements AgencyInvoiceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async listWeek(weekStart: string): Promise<AgencyInvoiceLineView[]> {
    // At most one current line per agency and worker, so a week stays small.
    const rows = await this.db
      .prepare(
        `SELECT l.*, u.display_name AS decided_by_name FROM agency_invoice_lines l
         LEFT JOIN users u ON u.id = l.decided_by
         WHERE l.week_start = ? AND l.withdrawn_at IS NULL
         ORDER BY l.employer_id, l.worker_id LIMIT 2000`,
      )
      .bind(weekStart)
      .all<Row>();
    return rows.results.map((r) => ({ ...toLine(r), decidedByName: r.decided_by_name ?? null }));
  }

  async get(id: string): Promise<AgencyInvoiceLine | null> {
    const row = await this.db
      .prepare('SELECT * FROM agency_invoice_lines WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toLine(row);
  }

  async findCurrent(
    employerId: string,
    weekStart: string,
    workerId: string,
  ): Promise<string | null> {
    const row = await this.db
      .prepare(
        `SELECT id FROM agency_invoice_lines
         WHERE employer_id = ? AND week_start = ? AND worker_id = ? AND withdrawn_at IS NULL`,
      )
      .bind(employerId, weekStart, workerId)
      .first<{ id: string }>();
    return row?.id ?? null;
  }

  private audit(
    actorId: string,
    action: string,
    line: AgencyInvoiceLine,
    now: string,
  ): D1PreparedStatement {
    // No reference, hours, note or week in the audit trail: the decision and the version.
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'agency-invoice-line', ?, ?, json_object('decision', ?, 'version', ?)
         WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, line.id, now, line.decision, line.version);
  }

  async create(
    actorId: string,
    line: AgencyInvoiceLine,
    now: string,
  ): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO agency_invoice_lines
               (id, employer_id, week_start, worker_id, invoice_reference, invoiced_minutes, version, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`,
          )
          .bind(
            line.id,
            line.employerId,
            line.weekStart,
            line.workerId,
            line.invoiceReference,
            line.invoicedMinutes,
            now,
            now,
          ),
        this.audit(actorId, 'agency-invoice.line-added', line, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    action: string,
    line: AgencyInvoiceLine,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE agency_invoice_lines SET invoice_reference = ?, invoiced_minutes = ?, decision = ?,
             decision_note = ?, decided_approved_minutes = ?, decided_by = ?, decided_at = ?,
             withdrawn_at = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ? AND withdrawn_at IS NULL`,
        )
        .bind(
          line.invoiceReference,
          line.invoicedMinutes,
          line.decision,
          line.decisionNote,
          line.decidedApprovedMinutes,
          line.decidedBy,
          line.decidedAt,
          line.withdrawnAt,
          now,
          line.id,
          expectedVersion,
        ),
      this.audit(actorId, action, line, now),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }
}
