import type {
  AnsweredInvoice,
  InvoiceAnswer,
  InvoiceAnswerFacts,
  InvoiceAnswerStore,
} from '../../application/invoice-answers';
import { OPEN_DOCUMENT_CENTS, DISPUTED_DOCUMENT_CENTS } from './d1-settlement-store';

/**
 * Whether supplier invoice `d` waits for an answer (BC124, ADR 0226): still something to pay,
 * neither approved nor answered, and recorded before the moment in `before`. A draft letter was
 * not sent, so it answers nothing.
 */
const waits = (before: string): string => `(d.kind = 'invoice' AND d.recorded_at < ${before}
  AND NOT EXISTS (SELECT 1 FROM supplier_invoice_answers w
    WHERE w.invoice_id = d.id AND w.answered_on IS NOT NULL)
  AND NOT EXISTS (SELECT 1 FROM supplier_invoice_orders o
    WHERE o.invoice_id = d.id AND o.state = 'approved')
  AND ${OPEN_DOCUMENT_CENTS} > 0)`;

/** ?3 is empty while the company chose no days: nothing was recorded before that. */
export const INVOICES_UNANSWERED = `(SELECT count(*) FROM supplier_invoices d WHERE ${waits('?3')})`;

/**
 * Answers to supplier invoices (BC124, ADR 0226). Each change is written with an audit event of the
 * invoice that names the kind of answer: never the letter, a day or an amount.
 */
export class D1InvoiceAnswerStore implements InvoiceAnswerStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(invoiceId: string): Promise<InvoiceAnswer | null> {
    return this.db
      .prepare(
        `SELECT answer, answered_on AS answeredOn, disputed_cents AS disputedCents, letter,
           solved_on AS solvedOn, version
         FROM supplier_invoice_answers WHERE invoice_id = ?`,
      )
      .bind(invoiceId)
      .first<InvoiceAnswer>();
  }

  async list(before: string, limit: number): Promise<AnsweredInvoice[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM (
           SELECT d.id, d.supplier_name AS supplierName, d.number, d.issued_on AS issuedOn,
             d.recorded_at AS recordedAt, d.net_cents + d.vat_cents AS totalCents,
             ${OPEN_DOCUMENT_CENTS} AS openCents, ${DISPUTED_DOCUMENT_CENTS} AS disputedCents,
             (SELECT o.state FROM supplier_invoice_orders o WHERE o.invoice_id = d.id) AS approval,
             ${waits('?1')} AS waiting,
             (SELECT json_object('answer', a.answer, 'answeredOn', a.answered_on,
                 'disputedCents', a.disputed_cents, 'solvedOn', a.solved_on, 'version', a.version)
               FROM supplier_invoice_answers a WHERE a.invoice_id = d.id) AS answer
           FROM supplier_invoices d WHERE d.kind = 'invoice')
         WHERE waiting = 1 OR answer IS NOT NULL
         ORDER BY waiting DESC, recordedAt DESC, id LIMIT ?2`,
      )
      .bind(before, limit)
      .all<
        Omit<AnsweredInvoice, 'waiting' | 'answer' | 'disputedNowCents'> & {
          waiting: number;
          answer: string | null;
          disputedCents: number;
        }
      >();
    return rows.results.map(({ waiting, answer, disputedCents, ...row }) => ({
      ...row,
      disputedNowCents: Math.max(0, Math.min(row.openCents, disputedCents)),
      waiting: waiting === 1,
      answer: answer === null ? null : (JSON.parse(answer) as AnsweredInvoice['answer']),
    }));
  }

  /** After its change, only when that change happened. */
  private audit(
    action: string,
    metadata: Readonly<Record<string, string>>,
    id: string,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'supplier-invoice', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, id, at, JSON.stringify(metadata));
  }

  async save(
    invoiceId: string,
    version: number,
    facts: InvoiceAnswerFacts,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const { answer, answeredOn, disputedCents, letter, solvedOn } = facts;
    const contestedAt = answer === 'contested' && answeredOn !== null ? at : null;
    const write =
      version === 0
        ? this.db.prepare(
            `INSERT INTO supplier_invoice_answers (invoice_id, answer, answered_on, disputed_cents,
               letter, solved_on, contested_at, updated_at)
             SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8 WHERE ?9 = 0 ON CONFLICT DO NOTHING`,
          )
        : this.db.prepare(
            // The first moment stays while it is contested: credit notes since then count.
            `UPDATE supplier_invoice_answers SET answer = ?2, answered_on = ?3,
               disputed_cents = ?4, letter = ?5, solved_on = ?6,
               contested_at = CASE WHEN ?7 IS NULL THEN NULL ELSE COALESCE(contested_at, ?7) END,
               updated_at = ?8, version = version + 1
             WHERE invoice_id = ?1 AND version = ?9`,
          );
    const [changed] = await this.db.batch([
      write.bind(
        invoiceId,
        answer,
        answeredOn,
        disputedCents,
        letter,
        solvedOn,
        contestedAt,
        at,
        version,
      ),
      this.audit('supplier-invoice.answered', { answer }, invoiceId, actorId, at),
    ]);
    return (changed?.meta.changes ?? 0) === 1;
  }

  async remove(invoiceId: string, version: number, actorId: string, at: string): Promise<boolean> {
    const [changed] = await this.db.batch([
      this.db
        .prepare('DELETE FROM supplier_invoice_answers WHERE invoice_id = ? AND version = ?')
        .bind(invoiceId, version),
      this.audit('supplier-invoice.answer-removed', {}, invoiceId, actorId, at),
    ]);
    return (changed?.meta.changes ?? 0) === 1;
  }
}
