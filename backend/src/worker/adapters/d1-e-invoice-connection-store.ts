import type {
  ConnectionSettings,
  ConnectionStore,
  StoredConnection,
} from '../../application/e-invoice-connection';

interface Row {
  provider: string;
  name: string;
  label: string;
  test: number;
  settings: string;
  sealed: string | null;
  version: number;
  updated_at: string;
}

/**
 * The company's Peppol connection (BC38, ADR 0206). The audit event names the provider and its
 * environment only: no account, address or key.
 */
export class D1EInvoiceConnectionStore implements ConnectionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(): Promise<StoredConnection | null> {
    const row = await this.db
      .prepare(
        `SELECT provider, name, label, test, settings, sealed, version, updated_at
         FROM e_invoice_connection WHERE id = 1`,
      )
      .first<Row>();
    return row === null
      ? null
      : {
          provider: row.provider,
          name: row.name,
          label: row.label,
          test: row.test === 1,
          settings: JSON.parse(row.settings) as ConnectionSettings,
          sealed: row.sealed,
          version: row.version,
          updatedAt: row.updated_at,
        };
  }

  private audit(
    action: 'saved' | 'removed',
    actorId: string,
    at: string,
    facts: Readonly<Record<string, unknown>>,
  ): D1PreparedStatement {
    // Only when the write before it counted.
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'e-invoice-connection', 'company', ?4, ?5 WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, `e-invoice-connection.${action}`, at, JSON.stringify(facts));
  }

  async save(value: StoredConnection, expected: number, actorId: string): Promise<boolean> {
    const facts = [
      value.provider,
      value.name,
      value.label,
      value.test ? 1 : 0,
      JSON.stringify(value.settings),
      value.sealed,
      value.version,
      value.updatedAt,
    ];
    const write =
      expected === 0
        ? this.db
            .prepare(
              `INSERT INTO e_invoice_connection
                 (id, provider, name, label, test, settings, sealed, version, updated_at)
               VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(...facts)
        : this.db
            .prepare(
              // Another provider or account has an inbox nobody looked at yet.
              `UPDATE e_invoice_connection SET provider = ?1, name = ?2, label = ?3, test = ?4,
                 settings = ?5, sealed = ?6, version = ?7, updated_at = ?8,
                 inbox_read_at = CASE WHEN name = ?2 THEN inbox_read_at END
               WHERE id = 1 AND version = ?9`,
            )
            .bind(...facts, expected);
    const [result] = await this.db.batch([
      write,
      this.audit('saved', actorId, value.updatedAt, { provider: value.provider, test: value.test }),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(expected: number, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare('DELETE FROM e_invoice_connection WHERE id = 1 AND version = ?')
        .bind(expected),
      this.audit('removed', actorId, at, {}),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
