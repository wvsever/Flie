import type {
  FiledInvoice,
  ListedSettlement,
  PayableDocument,
  SettlementStore,
  UnlinkedPayment,
} from '../../application/supplier-settlements';
import type { ComparedReceipt } from '../../domain/receipt-matches';
import type { Settlement } from '../../domain/supplier-settlements';

/** What a recorded payment came to, by its latest correction, with what was withheld. */
const paymentTotal = (paymentId: string): string => `(SELECT p.amount_cents
    + COALESCE(p.withheld_rsz_cents, 0) + COALESCE(p.withheld_tax_cents, 0)
    + COALESCE(p.withheld_rsvz_cents, 0)
  FROM counterparty_payments p WHERE p.payment_id = ${paymentId}
  ORDER BY p.revision DESC LIMIT 1)`;
/** A link to a payment that was corrected to "not made" settles nothing. */
const COUNTS = `(s.payment_id IS NULL OR ${paymentTotal('s.payment_id')} > 0)`;

/**
 * What document `d` still asks (an invoice) or still has to set off (a credit note). A link on a
 * credit note itself says that the supplier paid it back.
 */
export const OPEN_DOCUMENT_CENTS = `(d.net_cents + d.vat_cents - COALESCE((
  SELECT SUM(s.amount_cents) FROM supplier_invoice_settlements s
  WHERE (s.invoice_id = d.id OR s.credit_note_id = d.id)
    AND ${COUNTS}), 0))`;

/** Money the company holds back from the supplier on invoice `d` and has not released (BC68). */
export const HELD_DOCUMENT_CENTS = `COALESCE((
  SELECT SUM(h.amount_cents - COALESCE((SELECT SUM(r.amount_cents) FROM held_releases r
    WHERE r.held_id = h.id AND r.released_on IS NOT NULL), 0))
  FROM held_amounts h WHERE h.supplier_invoice_id = d.id), 0)`;

/**
 * What the company contested on invoice `d` and is still in dispute (BC124), with VAT: nothing once
 * the two agreed or a person approved the invoice, and less by each credit note set off since.
 */
export const DISPUTED_DOCUMENT_CENTS = `COALESCE((
  SELECT max(0, a.disputed_cents - COALESCE((SELECT SUM(s.amount_cents)
    FROM supplier_invoice_settlements s WHERE s.invoice_id = d.id
      AND s.credit_note_id IS NOT NULL AND s.recorded_at >= a.contested_at), 0))
  FROM supplier_invoice_answers a WHERE a.invoice_id = d.id AND a.contested_at IS NOT NULL
    AND a.solved_on IS NULL AND NOT EXISTS (SELECT 1 FROM supplier_invoice_orders o
      WHERE o.invoice_id = d.id AND o.state = 'approved')), 0)`;

const LEFT = (paymentId: string): string => `(${paymentTotal(paymentId)} - COALESCE((
  SELECT SUM(s.amount_cents) FROM supplier_invoice_settlements s
  WHERE s.payment_id = ${paymentId}), 0))`;

/** The newest entry of each payment `n`, with what no invoice names yet. */
const PAYMENTS = `SELECT n.payment_id AS paymentId, n.company_number AS companyNumber,
    n.paid_on AS paidOn, n.invoice_reference AS invoiceReference,
    ${paymentTotal('n.payment_id')} AS totalCents, ${LEFT('n.payment_id')} AS leftCents
  FROM counterparty_payments n
  WHERE n.revision = (SELECT max(m.revision) FROM counterparty_payments m
    WHERE m.payment_id = n.payment_id)`;

const FIELDS = `s.id, s.invoice_id AS invoiceId, s.payment_id AS paymentId,
  s.credit_note_id AS creditNoteId, s.paid_on AS paidOn, s.amount_cents AS amountCents,
  s.recorded_at AS recordedAt`;

const FILE_LINES = `SELECT f.file_id AS fileId, f.invoice_id AS invoiceId,
  f.amount_cents AS amountCents, f.pay_on AS payOn, f.made_at AS madeAt
  FROM supplier_payment_file_lines f`;

/**
 * What settled a supplier's invoice (BC70, ADR 0135). Each change is written with its audit event on
 * the invoice, which holds what kind of link it is only: never a company, a day or an amount.
 */
export class D1SettlementStore implements SettlementStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async documents(limit: number): Promise<PayableDocument[]> {
    const rows = await this.db
      .prepare(
        `SELECT d.id, d.kind, d.company_number AS companyNumber, d.supplier_name AS supplierName,
           d.number, d.issued_on AS issuedOn, d.due_on AS dueOn, d.project_id AS projectId,
           d.net_cents AS netCents, d.vat_cents AS vatCents, ${OPEN_DOCUMENT_CENTS} AS openCents,
           ${HELD_DOCUMENT_CENTS} AS heldCents,
           ${DISPUTED_DOCUMENT_CENTS} AS disputedCents,
           o.state AS approval
         FROM supplier_invoices d LEFT JOIN supplier_invoice_orders o ON o.invoice_id = d.id
         ORDER BY d.issued_on DESC, d.recorded_at DESC, d.id LIMIT ?`,
      )
      .bind(limit)
      .all<PayableDocument>();
    return rows.results;
  }

  async settlements(): Promise<ListedSettlement[]> {
    const rows = await this.db
      .prepare(
        `SELECT ${FIELDS}, NOT ${COUNTS} AS cancelled,
           COALESCE(s.paid_on, (SELECT c.issued_on FROM supplier_invoices c
             WHERE c.id = s.credit_note_id), (SELECT p.paid_on FROM counterparty_payments p
             WHERE p.payment_id = s.payment_id ORDER BY p.revision DESC LIMIT 1)) AS "on"
         FROM supplier_invoice_settlements s ORDER BY s.recorded_at DESC, s.id LIMIT 5000`,
      )
      .all<Omit<ListedSettlement, 'cancelled'> & { cancelled: number }>();
    return rows.results.map((row) => ({ ...row, cancelled: row.cancelled === 1 }));
  }

  async unlinkedPayments(): Promise<UnlinkedPayment[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM (${PAYMENTS}) WHERE leftCents > 0
         ORDER BY paidOn DESC, paymentId LIMIT 1000`,
      )
      .all<UnlinkedPayment>();
    return rows.results;
  }

  async receipts(since: string): Promise<ComparedReceipt[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, spent_on AS spentOn, amount_cents AS amountCents,
           supplier_name AS supplierName, invoice_number AS invoiceNumber, repaid_on AS repaidOn
         FROM expense_receipts WHERE state IN ('submitted', 'approved') AND spent_on >= ?
         ORDER BY spent_on DESC, id LIMIT 5000`,
      )
      .bind(since)
      .all<ComparedReceipt>();
    return rows.results;
  }

  async get(id: string): Promise<Settlement | null> {
    return this.db
      .prepare(`SELECT ${FIELDS} FROM supplier_invoice_settlements s WHERE s.id = ?`)
      .bind(id)
      .first<Settlement>();
  }

  async openCents(documentId: string): Promise<number | null> {
    const row = await this.db
      .prepare(`SELECT ${OPEN_DOCUMENT_CENTS} AS cents FROM supplier_invoices d WHERE d.id = ?`)
      .bind(documentId)
      .first<{ cents: number }>();
    return row?.cents ?? null;
  }

  async payment(paymentId: string): Promise<Omit<UnlinkedPayment, 'paymentId'> | null> {
    return this.db
      .prepare(`${PAYMENTS} AND n.payment_id = ?`)
      .bind(paymentId)
      .first<UnlinkedPayment>();
  }

  async filed(): Promise<FiledInvoice[]> {
    const rows = await this.db
      .prepare(`${FILE_LINES} ORDER BY f.made_at DESC, f.file_id, f.invoice_id LIMIT 2000`)
      .all<FiledInvoice>();
    return rows.results;
  }

  async file(fileId: string): Promise<FiledInvoice[]> {
    const rows = await this.db
      .prepare(`${FILE_LINES} WHERE f.file_id = ?`)
      .bind(fileId)
      .all<FiledInvoice>();
    return rows.results;
  }

  /** On each invoice of the file, without an amount or a day. */
  private auditFile(
    action: string,
    fileId: string,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1 || ':' || f.invoice_id, ?2, ?3, 'supplier-invoice', f.invoice_id, ?5,
           json_object('fileId', f.file_id)
         FROM supplier_payment_file_lines f WHERE f.file_id = ?4`,
      )
      .bind(this.newId(), actorId, action, fileId, at);
  }

  async addFile(lines: readonly FiledInvoice[], actorId: string): Promise<boolean> {
    const [first] = lines;
    if (first === undefined) return false;
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO supplier_payment_file_lines
               (file_id, invoice_id, amount_cents, pay_on, made_at)
             SELECT ?1, json_extract(value, '$.invoiceId'), json_extract(value, '$.amountCents'),
               ?2, ?3 FROM json_each(?4)`,
          )
          .bind(first.fileId, first.payOn, first.madeAt, JSON.stringify(lines)),
        this.auditFile('supplier-invoice.payment-file', first.fileId, actorId, first.madeAt),
      ]);
      return true;
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY|FOREIGN KEY/i.test(error.message))
        return false;
      throw error;
    }
  }

  async removeFile(fileId: string, actorId: string, at: string): Promise<boolean> {
    const [, result] = await this.db.batch([
      this.auditFile('supplier-invoice.payment-file-removed', fileId, actorId, at),
      this.db.prepare('DELETE FROM supplier_payment_file_lines WHERE file_id = ?').bind(fileId),
    ]);
    return (result?.meta.changes ?? 0) > 0;
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'supplier-invoice', invoice_id, ?5, json_object('by',
           CASE WHEN payment_id IS NOT NULL THEN 'payment'
             WHEN credit_note_id IS NOT NULL THEN 'credit-note' ELSE 'day' END)
         FROM supplier_invoice_settlements WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(value: Settlement, actorId: string): Promise<'added' | 'duplicate' | 'refused'> {
    try {
      // Checked again while writing, so two people linking at once cannot settle more than there is.
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO supplier_invoice_settlements
               (id, invoice_id, payment_id, credit_note_id, paid_on, amount_cents, recorded_at)
             SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7
             WHERE ?6 <= (SELECT ${OPEN_DOCUMENT_CENTS} FROM supplier_invoices d WHERE d.id = ?2)
               AND (?4 IS NULL
                 OR ?6 <= (SELECT ${OPEN_DOCUMENT_CENTS} FROM supplier_invoices d WHERE d.id = ?4))
               AND (?3 IS NULL OR ?6 <= ${LEFT('?3')})`,
          )
          .bind(
            value.id,
            value.invoiceId,
            value.paymentId,
            value.creditNoteId,
            value.paidOn,
            value.amountCents,
            value.recordedAt,
          ),
        this.audit('supplier-invoice.settled', value.id, actorId, value.recordedAt),
      ]);
      return (result?.meta.changes ?? 0) === 1 ? 'added' : 'refused';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('supplier-invoice.settlement-removed', id, actorId, at),
      this.db.prepare('DELETE FROM supplier_invoice_settlements WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
