import type { CollectedInvoice, CustomerPaymentStore } from '../../application/customer-payments';
import type {
  Channel,
  Collection,
  CustomerKind,
  EntryKind,
  PaymentEntry,
} from '../../domain/customer-payments';
import type { LocalDate } from '../../domain/dates';

interface EntryRow {
  id: string;
  invoice_id: string;
  kind: EntryKind;
  happened_on: string;
  amount_cents: number | null;
  channel: Channel | null;
  recorded_at: string;
}
type InvoiceRow = Omit<CollectedInvoice, 'entries'>;

const toEntry = (r: EntryRow): PaymentEntry => ({
  id: r.id,
  invoiceId: r.invoice_id,
  kind: r.kind,
  happenedOn: r.happened_on,
  amountCents: r.amount_cents,
  channel: r.channel,
  recordedAt: r.recorded_at,
});

/** The issued invoices whose payments are followed: from day ?1 on, or with an entry left. */
const FOLLOWED = `i.kind = 'invoice' AND i.state = 'issued' AND (i.issued_on >= ?1
  OR EXISTS (SELECT 1 FROM invoice_payment_entries e WHERE e.invoice_id = i.id))`;

/** What issued credit notes took off invoice `i`; a credit note's own amounts are negative. */
const CREDITED = `COALESCE((SELECT -SUM(c.gross_cents) FROM invoices c
  WHERE c.credits_invoice_id = i.id AND c.state = 'issued'), 0)`;

/** Money the customer holds back from invoice `i` and has not released yet (BC68, ADR 0172). */
export const HELD_INVOICE_CENTS = `COALESCE((
  SELECT SUM(h.amount_cents - COALESCE((SELECT SUM(r.amount_cents) FROM held_releases r
    WHERE r.held_id = h.id AND r.released_on IS NOT NULL), 0))
  FROM held_amounts h WHERE h.invoice_id = i.id), 0)`;

/** What is left of invoice `i` after its credit notes and entries. */
export const OPEN_INVOICE_CENTS = `(i.gross_cents - ${CREDITED} - COALESCE((
  SELECT SUM(CASE e.kind WHEN 'refund' THEN -e.amount_cents ELSE e.amount_cents END)
  FROM invoice_payment_entries e WHERE e.invoice_id = i.id AND e.kind <> 'reminder'), 0))`;

/**
 * Customers' payments and the reminders sent (BC66, ADR 0133). Each change is written with its audit
 * event on the invoice, which holds the kind of entry only: never an amount, a day or the customer.
 */
export class D1CustomerPaymentStore implements CustomerPaymentStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(since: LocalDate, limit: number): Promise<CollectedInvoice[]> {
    const listed = `SELECT i.id FROM invoices i WHERE ${FOLLOWED}
      ORDER BY i.issued_on DESC, i.number DESC LIMIT ?2`;
    const [invoices, entries] = await this.db.batch([
      this.db
        .prepare(
          `SELECT i.id, i.number, p.label AS projectLabel, i.bill_to_name AS billToName,
             i.bill_to_address AS billToAddress, i.bill_to_vat_number AS billToVatNumber,
             i.customer_reference AS customerReference, i.issued_on AS issuedOn, i.due_on AS dueOn,
             i.gross_cents AS grossCents, ${CREDITED} AS creditedCents,
             ${HELD_INVOICE_CENTS} AS heldCents,
             i.seller_name AS sellerName, i.seller_address AS sellerAddress,
             i.seller_vat_number AS sellerVatNumber, i.seller_bank_account AS sellerBankAccount,
             COALESCE(s.customer_kind, 'unknown') AS customerKind,
             s.disputed_since AS disputedSince, COALESCE(s.version, 0) AS version
           FROM invoices i JOIN projects p ON p.id = i.project_id
           LEFT JOIN invoice_collections s ON s.invoice_id = i.id
           WHERE ${FOLLOWED} ORDER BY i.issued_on DESC, i.number DESC LIMIT ?2`,
        )
        .bind(since, limit),
      this.db
        .prepare(
          `SELECT * FROM invoice_payment_entries WHERE invoice_id IN (${listed})
           ORDER BY happened_on, recorded_at, id`,
        )
        .bind(since, limit),
    ]);
    const byInvoice = new Map<string, PaymentEntry[]>();
    for (const row of (entries?.results ?? []) as EntryRow[]) {
      const own = byInvoice.get(row.invoice_id) ?? [];
      own.push(toEntry(row));
      byInvoice.set(row.invoice_id, own);
    }
    return ((invoices?.results ?? []) as InvoiceRow[]).map((row) => ({
      ...row,
      entries: byInvoice.get(row.id) ?? [],
    }));
  }

  async issuedOn(invoiceId: string): Promise<LocalDate | null> {
    const row = await this.db
      .prepare(
        "SELECT issued_on FROM invoices WHERE id = ? AND kind = 'invoice' AND state = 'issued'",
      )
      .bind(invoiceId)
      .first<{ issued_on: string }>();
    return row?.issued_on ?? null;
  }

  async entry(id: string): Promise<PaymentEntry | null> {
    const row = await this.db
      .prepare('SELECT * FROM invoice_payment_entries WHERE id = ?')
      .bind(id)
      .first<EntryRow>();
    return row === null ? null : toEntry(row);
  }

  async entryCount(invoiceId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM invoice_payment_entries WHERE invoice_id = ?')
      .bind(invoiceId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  private entryAudit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'invoice', invoice_id, ?5, json_object('kind', kind)
         FROM invoice_payment_entries WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(value: PaymentEntry, actorId: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO invoice_payment_entries
               (id, invoice_id, kind, happened_on, amount_cents, channel, recorded_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.invoiceId,
            value.kind,
            value.happenedOn,
            value.amountCents,
            value.channel,
            value.recordedAt,
          ),
        this.entryAudit('invoice.payment-entry-added', value.id, actorId, value.recordedAt),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.entryAudit('invoice.payment-entry-removed', id, actorId, at),
      this.db.prepare('DELETE FROM invoice_payment_entries WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async collection(invoiceId: string): Promise<Collection | null> {
    const row = await this.db
      .prepare('SELECT * FROM invoice_collections WHERE invoice_id = ?')
      .bind(invoiceId)
      .first<{
        invoice_id: string;
        customer_kind: CustomerKind;
        disputed_since: string | null;
        version: number;
      }>();
    return row === null
      ? null
      : {
          invoiceId: row.invoice_id,
          customerKind: row.customer_kind,
          disputedSince: row.disputed_since,
          version: row.version,
        };
  }

  async saveCollection(value: Collection, actorId: string, at: string): Promise<boolean> {
    const statement =
      value.version === 1
        ? this.db
            .prepare(
              `INSERT INTO invoice_collections
                 (customer_kind, disputed_since, updated_at, invoice_id, version)
               VALUES (?, ?, ?, ?, 1) ON CONFLICT (invoice_id) DO NOTHING`,
            )
            .bind(value.customerKind, value.disputedSince, at, value.invoiceId)
        : this.db
            .prepare(
              `UPDATE invoice_collections SET customer_kind = ?, disputed_since = ?, updated_at = ?,
                 version = version + 1 WHERE invoice_id = ? AND version = ?`,
            )
            .bind(value.customerKind, value.disputedSince, at, value.invoiceId, value.version - 1);
    const [result] = await this.db.batch([
      statement,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'invoice.collection-saved', 'invoice', ?, ?, json_object('version', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, value.invoiceId, at, value.version),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
