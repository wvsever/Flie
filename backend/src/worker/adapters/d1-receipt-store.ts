import type { ReceiptStore } from '../../application/e-invoice-ports';

/** Which documents of the provider's inbox were dealt with (BC38, ADR 0185). */
export class D1ReceiptStore implements ReceiptStore {
  constructor(private readonly db: D1Database) {}

  async handled(provider: string, references: readonly string[]): Promise<ReadonlySet<string>> {
    const { results } = await this.db
      .prepare(
        `SELECT reference FROM e_invoice_receipts
         WHERE provider = ? AND reference IN (SELECT value FROM json_each(?))`,
      )
      .bind(provider, JSON.stringify(references))
      .all<{ reference: string }>();
    return new Set(results.map((row) => row.reference));
  }

  async setAside(provider: string, reference: string, at: string): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO e_invoice_receipts (provider, reference, invoice_id, handled_at)
         VALUES (?, ?, NULL, ?) ON CONFLICT DO NOTHING`,
      )
      .bind(provider, reference, at)
      .run();
  }

  async looked(provider: string, at: string): Promise<void> {
    await this.db
      .prepare('UPDATE e_invoice_connection SET inbox_read_at = ? WHERE id = 1 AND name = ?')
      .bind(at, provider)
      .run();
  }
}
