/**
 * The part of a KV namespace the OAuth library uses, on D1 (ADR 0076): nothing extra to set up,
 * and an ended connection is gone at once rather than after KV's delay of up to a minute.
 */
interface PutOptions {
  readonly expiration?: number;
  readonly expirationTtl?: number;
  readonly metadata?: unknown;
}
interface ListOptions {
  readonly prefix?: string;
  readonly limit?: number;
  readonly cursor?: string | null;
}
interface ListedKey {
  readonly name: string;
  readonly metadata?: unknown;
  readonly expiration?: number;
}

const MAX_PAGE = 1000;

export class D1OAuthStore {
  constructor(
    private readonly db: D1Database,
    private readonly now: () => number = () => Math.floor(Date.now() / 1000),
  ) {}

  async get(key: string, options?: { readonly type?: 'json' | 'text' }): Promise<unknown> {
    const row = await this.db
      .prepare(
        'SELECT value FROM oauth_records WHERE key = ?1 AND (expires_at IS NULL OR expires_at > ?2)',
      )
      .bind(key, this.now())
      .first<{ value: string }>();
    if (row === null) return null;
    return options?.type === 'json' ? (JSON.parse(row.value) as unknown) : row.value;
  }

  async put(key: string, value: string, options: PutOptions = {}): Promise<void> {
    const expiresAt =
      options.expiration ??
      (options.expirationTtl === undefined ? null : this.now() + options.expirationTtl);
    await this.db
      .prepare(
        `INSERT INTO oauth_records (key, value, metadata, expires_at) VALUES (?1, ?2, ?3, ?4)
         ON CONFLICT (key) DO UPDATE SET value = excluded.value, metadata = excluded.metadata,
           expires_at = excluded.expires_at`,
      )
      .bind(
        key,
        value,
        options.metadata === undefined ? null : JSON.stringify(options.metadata),
        expiresAt,
      )
      .run();
  }

  async delete(key: string): Promise<void> {
    await this.db.prepare('DELETE FROM oauth_records WHERE key = ?1').bind(key).run();
  }

  async list(
    options: ListOptions = {},
  ): Promise<{ keys: ListedKey[]; list_complete: boolean; cursor?: string }> {
    const prefix = options.prefix ?? '';
    const limit = Math.min(options.limit ?? MAX_PAGE, MAX_PAGE);
    const { results } = await this.db
      .prepare(
        `SELECT key, metadata, expires_at FROM oauth_records
         WHERE key >= ?1 AND substr(key, 1, length(?1)) = ?1 AND key > ?2
           AND (expires_at IS NULL OR expires_at > ?3)
         ORDER BY key LIMIT ?4`,
      )
      .bind(prefix, options.cursor ?? '', this.now(), limit + 1)
      .all<{ key: string; metadata: string | null; expires_at: number | null }>();
    const page = results.slice(0, limit);
    const last = page.at(-1);
    return {
      keys: page.map((row) => ({
        name: row.key,
        ...(row.metadata === null ? {} : { metadata: JSON.parse(row.metadata) as unknown }),
        ...(row.expires_at === null ? {} : { expiration: row.expires_at }),
      })),
      ...(results.length > limit && last !== undefined
        ? { list_complete: false, cursor: last.key }
        : { list_complete: true }),
    };
  }
}

/** Nightly: what expired is already unusable, so this only frees the rows. */
export async function deleteExpiredOAuthRecords(db: D1Database, now: number): Promise<number> {
  const result = await db
    .prepare(
      `DELETE FROM oauth_records WHERE key IN (
         SELECT key FROM oauth_records WHERE expires_at <= ?1 LIMIT 5000)`,
    )
    .bind(now)
    .run();
  return result.meta.changes;
}
