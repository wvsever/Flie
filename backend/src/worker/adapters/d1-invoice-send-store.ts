import type {
  InvoiceSendStore,
  ListedSend,
  SendFailure,
  SendState,
  StoredSend,
} from '../../application/e-invoice-ports';
import type { IssuedFacts } from '../../domain/e-invoice-file';

interface SendRow {
  id: string;
  invoice_id: string;
  provider: string;
  test: number;
  provider_reference: string | null;
  state: SendState;
  failure: SendFailure | null;
  created_at: string;
  updated_at: string;
}

const toSend = (row: SendRow): ListedSend => ({
  id: row.id,
  invoiceId: row.invoice_id,
  provider: row.provider,
  test: row.test === 1,
  providerReference: row.provider_reference,
  state: row.state,
  failure: row.failure,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

/**
 * Structured invoices handed to a provider (BC38, ADR 0184). Each change is written with its audit
 * event on the invoice, which holds the state only: no customer, amount or file.
 */
export class D1InvoiceSendStore implements InvoiceSendStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  issued(invoiceId: string): Promise<IssuedFacts | null> {
    return this.db
      .prepare(
        `SELECT kind, number, issued_on AS issuedOn, net_cents AS netCents, tax_cents AS taxCents,
           gross_cents AS grossCents, seller_vat_number AS sellerVatNumber,
           bill_to_vat_number AS billToVatNumber
         FROM invoices WHERE id = ? AND state = 'issued'`,
      )
      .bind(invoiceId)
      .first<IssuedFacts>();
  }

  async list(invoiceId: string): Promise<ListedSend[]> {
    const { results } = await this.db
      .prepare(
        `SELECT id, invoice_id, provider, test, provider_reference, state, failure, created_at, updated_at
         FROM invoice_sends WHERE invoice_id = ? ORDER BY created_at DESC, id`,
      )
      .bind(invoiceId)
      .all<SendRow>();
    return results.map(toSend);
  }

  async get(id: string): Promise<StoredSend | null> {
    const row = await this.db
      .prepare('SELECT * FROM invoice_sends WHERE id = ?')
      .bind(id)
      .first<SendRow & { file_xml: string }>();
    return row === null ? null : { ...toSend(row), xml: row.file_xml };
  }

  private audit(value: StoredSend, actorId: string): D1PreparedStatement {
    // Only when this write is the one that counted, so a lost race leaves no event.
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, 'invoice.e-invoice-sent', 'invoice', ?3, ?4, json_object('state', ?5, 'test', json(?6))
         WHERE changes() = 1`,
      )
      .bind(
        this.newId(),
        actorId,
        value.invoiceId,
        value.updatedAt,
        value.state,
        String(value.test),
      );
  }

  async add(value: StoredSend, actorId: string): Promise<'added' | 'taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO invoice_sends (id, invoice_id, provider, test, state, failure,
               provider_reference, file_xml, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.invoiceId,
            value.provider,
            value.test ? 1 : 0,
            value.state,
            value.failure,
            value.providerReference,
            value.xml,
            value.createdAt,
            value.updatedAt,
          ),
        this.audit(value, actorId),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'taken';
      throw error;
    }
  }

  async answer(value: StoredSend, was: SendState, actorId: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE invoice_sends SET state = ?, failure = ?, provider_reference = ?, updated_at = ?
           WHERE id = ? AND state = ?`,
        )
        .bind(value.state, value.failure, value.providerReference, value.updatedAt, value.id, was),
      this.audit(value, actorId),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
