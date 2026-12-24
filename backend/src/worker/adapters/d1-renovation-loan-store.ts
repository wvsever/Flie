import type {
  RenovationLoanStore,
  SealedLoan,
  StoredLoanFacts,
} from '../../application/renovation-loans';

/**
 * Renovation loans (BC83, ADR 0148), as the encrypted text the application sealed. Each change is
 * written with an audit event on the quotation that holds the version and nothing of the record.
 */
export class D1RenovationLoanStore implements RenovationLoanStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(quotationId: string): Promise<SealedLoan | null> {
    return this.db
      .prepare('SELECT sealed, version FROM renovation_loans WHERE quotation_id = ?')
      .bind(quotationId)
      .first<SealedLoan>();
  }

  async facts(quotationId: string): Promise<StoredLoanFacts> {
    const row = await this.db
      .prepare(
        `SELECT
           (SELECT json_group_array(at) FROM (SELECT r.sent_at AS at FROM quotation_revisions r
             WHERE r.quotation_id = q.id AND r.sent_at IS NOT NULL ORDER BY r.sent_at)) AS sentAt,
           (SELECT min(r.decided_at) FROM quotation_revisions r
             WHERE r.quotation_id = q.id AND r.state = 'accepted') AS acceptedAt,
           (SELECT c.signed_on FROM quotation_contract_checks c
             WHERE c.quotation_id = q.id) AS signedOn,
           (SELECT min(i.issued_on) FROM invoices i WHERE i.project_id = q.project_id
             AND i.kind = 'invoice' AND i.state = 'issued') AS invoicedOn,
           (SELECT min(s.shift_date) FROM shifts s JOIN worksites w ON w.id = s.worksite_id
             WHERE w.project_id = q.project_id) AS plannedOn
         FROM quotations q WHERE q.id = ?`,
      )
      .bind(quotationId)
      .first<Omit<StoredLoanFacts, 'sentAt'> & { sentAt: string }>();
    return row === null
      ? { sentAt: [], acceptedAt: null, signedOn: null, invoicedOn: null, plannedOn: null }
      : { ...row, sentAt: JSON.parse(row.sentAt) as string[] };
  }

  /** Written only when the statement before it changed a row. */
  private audit(
    action: string,
    quotationId: string,
    metadata: object,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'quotation', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, quotationId, at, JSON.stringify(metadata));
  }

  async save(
    quotationId: string,
    value: SealedLoan,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO renovation_loans (quotation_id, sealed, version, created_at, updated_at)
           SELECT ?1, ?2, ?3, ?4, ?4
           WHERE ?3 = 1 OR EXISTS (SELECT 1 FROM renovation_loans WHERE quotation_id = ?1)
           ON CONFLICT (quotation_id) DO UPDATE SET sealed = excluded.sealed,
             version = excluded.version, updated_at = excluded.updated_at
           WHERE renovation_loans.version = excluded.version - 1`,
        )
        .bind(quotationId, value.sealed, value.version, at),
      this.audit(
        'quotation.renovation-loan-saved',
        quotationId,
        { version: value.version },
        actorId,
        at,
      ),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(quotationId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM renovation_loans WHERE quotation_id = ?').bind(quotationId),
      this.audit('quotation.renovation-loan-removed', quotationId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
