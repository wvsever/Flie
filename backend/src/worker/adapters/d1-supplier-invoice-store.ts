import type { ReceivedFrom, SupplierInvoiceStore } from '../../application/supplier-invoices';
import type { SupplierInvoice, SupplierInvoiceKind } from '../../domain/supplier-invoices';

interface Row {
  id: string;
  kind: SupplierInvoiceKind;
  company_number: string;
  supplier_name: string;
  number: string;
  issued_on: string;
  due_on: string | null;
  net_cents: number;
  vat_cents: number;
  project_id: string | null;
  recorded_by: string;
  recorded_at: string;
}

const toInvoice = (r: Row): SupplierInvoice => ({
  id: r.id,
  kind: r.kind,
  companyNumber: r.company_number,
  supplierName: r.supplier_name,
  number: r.number,
  issuedOn: r.issued_on,
  dueOn: r.due_on,
  netCents: r.net_cents,
  vatCents: r.vat_cents,
  projectId: r.project_id,
  recordedBy: r.recorded_by,
  recordedAt: r.recorded_at,
});

/**
 * Invoices received from suppliers (BC38, ADR 0080). Each change is written with its audit event,
 * which holds the kind of document only: never the supplier, the number or an amount.
 */
export class D1SupplierInvoiceStore implements SupplierInvoiceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(limit: number): Promise<SupplierInvoice[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM supplier_invoices ORDER BY issued_on DESC, recorded_at DESC, id LIMIT ?',
      )
      .bind(limit)
      .all<Row>();
    return rows.results.map(toInvoice);
  }

  async get(id: string): Promise<SupplierInvoice | null> {
    const row = await this.db
      .prepare('SELECT * FROM supplier_invoices WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toInvoice(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'supplier-invoice', id, ?5, json_object('kind', kind)
         FROM supplier_invoices WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: SupplierInvoice,
    received: ReceivedFrom | null,
  ): Promise<'added' | 'duplicate' | 'already-recorded'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO supplier_invoices (id, kind, company_number, supplier_name, number,
               issued_on, due_on, net_cents, vat_cents, project_id, recorded_by, recorded_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.kind,
            value.companyNumber,
            value.supplierName,
            value.number,
            value.issuedOn,
            value.dueOn,
            value.netCents,
            value.vatCents,
            value.projectId,
            value.recordedBy,
            value.recordedAt,
          ),
        this.audit('supplier-invoice.recorded', value.id, value.recordedBy, value.recordedAt),
        // The provider's document it came from is not offered again (ADR 0185).
        ...(received === null
          ? []
          : [
              this.db
                .prepare(
                  `INSERT INTO e_invoice_receipts (provider, reference, invoice_id, handled_at)
                   VALUES (?1, ?2, ?3, ?4)
                   ON CONFLICT DO UPDATE SET invoice_id = ?3, handled_at = ?4`,
                )
                .bind(received.provider, received.reference, value.id, value.recordedAt),
            ]),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return /company_number|supplier_invoices_document/.test(error.message)
          ? 'already-recorded'
          : 'duplicate';
      throw error;
    }
  }

  async setProject(
    id: string,
    projectId: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare('UPDATE supplier_invoices SET project_id = ? WHERE id = ?')
        .bind(projectId, id),
      this.audit('supplier-invoice.linked', id, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    // Its order and what settled it go first: a cascade would count in the number of rows
    // deleted, as the link of an amount held back from it does (ADR 0172).
    const [, , , , , , , , result] = await this.db.batch([
      this.audit('supplier-invoice.removed', id, actorId, at),
      this.db.prepare('DELETE FROM supplier_invoice_order_lines WHERE invoice_id = ?').bind(id),
      this.db.prepare('DELETE FROM supplier_invoice_more_lines WHERE invoice_id = ?').bind(id),
      this.db.prepare('DELETE FROM supplier_invoice_orders WHERE invoice_id = ?').bind(id),
      this.db
        .prepare(
          'DELETE FROM supplier_invoice_settlements WHERE invoice_id = ?1 OR credit_note_id = ?1',
        )
        .bind(id),
      this.db.prepare('DELETE FROM supplier_payment_file_lines WHERE invoice_id = ?').bind(id),
      this.db.prepare('DELETE FROM supplier_invoice_answers WHERE invoice_id = ?').bind(id),
      // The provider's document it came from is offered again (ADR 0185).
      this.db.prepare('DELETE FROM e_invoice_receipts WHERE invoice_id = ?').bind(id),
      this.db.prepare('DELETE FROM supplier_invoices WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
