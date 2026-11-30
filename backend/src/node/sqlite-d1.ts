/**
 * The part of Cloudflare's D1Database binding that Flie calls, over a SQLite file opened with
 * Node's built-in `node:sqlite` (REL2, ADR 0020). The Worker's D1 adapters run on it unchanged.
 *
 * Semantics kept from D1:
 * - a statement outside a batch commits on its own;
 * - `batch()` runs every statement in one transaction and rolls all of them back on any error;
 * - booleans bind as 1 and 0, `undefined` is refused, and blobs come back as arrays of bytes;
 * - foreign keys are enforced, and `PRAGMA defer_foreign_keys` works inside a batch;
 * - constraint errors keep SQLite's message ("UNIQUE constraint failed: ..."), which the
 *   adapters match on.
 *
 * `meta.rows_read` is not tracked (always 0) and `meta.rows_written` counts changed rows only,
 * not index writes as D1 does. Nothing in Flie's behaviour depends on either.
 * `node:sqlite` is synchronous, so each call holds the process until it finishes: requests are
 * served one statement at a time, as D1 serves one database.
 */
import { DatabaseSync, type SQLInputValue, type StatementSync } from 'node:sqlite';

type Row = Record<string, unknown>;

function bindable(value: unknown, index: number): SQLInputValue {
  if (value === null) return null;
  if (typeof value === 'boolean') return value ? 1 : 0;
  if (typeof value === 'number' || typeof value === 'string' || typeof value === 'bigint')
    return value;
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value))
    return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  throw new TypeError(
    `D1_TYPE_ERROR: Type '${typeof value}' not supported for value at position ${String(index + 1)}`,
  );
}

/** D1 returns plain objects, and blobs as arrays of byte values. */
function plain(value: unknown): unknown {
  return value instanceof Uint8Array ? Array.from(value) : value;
}

function plainRow(row: Row): Row {
  const out: Row = {};
  for (const [key, value] of Object.entries(row)) out[key] = plain(value);
  return out;
}

interface Execution {
  readonly rows: Row[];
  readonly columns: string[];
  readonly meta: D1Meta & Record<string, unknown>;
}

export class SqliteD1PreparedStatement {
  readonly #database: SqliteD1Database;
  readonly #sql: string;
  readonly #values: readonly SQLInputValue[];

  constructor(database: SqliteD1Database, sql: string, values: readonly SQLInputValue[] = []) {
    this.#database = database;
    this.#sql = sql;
    this.#values = values;
  }

  bind(...values: unknown[]): SqliteD1PreparedStatement {
    return new SqliteD1PreparedStatement(
      this.#database,
      this.#sql,
      values.map((value, index) => bindable(value, index)),
    );
  }

  /** Runs the statement now, inside whatever transaction is open. */
  execute(): Execution {
    const started = performance.now();
    const statement = this.#database.statement(this.#sql);
    const before = this.#database.totalChanges();
    const columns = statement.columns().map((column) => column.name);
    let rows: Row[] = [];
    let lastRowId = 0;
    if (columns.length > 0) {
      rows = (statement.all(...this.#values) as Row[]).map(plainRow);
    } else {
      const result = statement.run(...this.#values);
      lastRowId = Number(result.lastInsertRowid);
    }
    const changes = this.#database.totalChanges() - before;
    return {
      rows,
      columns,
      meta: {
        duration: performance.now() - started,
        size_after: 0,
        rows_read: 0,
        rows_written: changes,
        last_row_id: lastRowId,
        changed_db: changes > 0,
        changes,
      },
    };
  }

  first<T = Row>(column?: string): Promise<T | null> {
    try {
      const row = this.execute().rows[0];
      if (row === undefined) return Promise.resolve(null);
      if (column === undefined) return Promise.resolve(row as T);
      if (!(column in row)) throw new Error(`D1_COLUMN_NOTFOUND: Column not found (${column})`);
      return Promise.resolve(row[column] as T);
    } catch (error: unknown) {
      return Promise.reject(asError(error));
    }
  }

  all<T = Row>(): Promise<D1Result<T>> {
    try {
      return Promise.resolve(toResult<T>(this.execute()));
    } catch (error: unknown) {
      return Promise.reject(asError(error));
    }
  }

  run<T = Row>(): Promise<D1Result<T>> {
    return this.all<T>();
  }

  raw<T = unknown[]>(options?: { columnNames?: boolean }): Promise<T[]> {
    try {
      const execution = this.execute();
      const values = execution.rows.map((row) => execution.columns.map((name) => row[name]) as T);
      return Promise.resolve(
        options?.columnNames === true ? [execution.columns as T, ...values] : values,
      );
    } catch (error: unknown) {
      return Promise.reject(asError(error));
    }
  }
}

function toResult<T>(execution: Execution): D1Result<T> {
  return { success: true, results: execution.rows as T[], meta: execution.meta };
}

function asError(error: unknown): Error {
  return error instanceof Error ? error : new Error(String(error));
}

export class SqliteD1Database {
  readonly handle: DatabaseSync;
  readonly #totalChanges: StatementSync;
  /** Prepared statements by SQL text; the adapters reuse a small set of fixed statements. */
  readonly #statements = new Map<string, StatementSync>();

  /** Opens (or creates) a SQLite file; `:memory:` for a throwaway database. */
  constructor(path: string) {
    this.handle = new DatabaseSync(path);
    // D1 enforces foreign keys; node:sqlite turns them on too, but say so explicitly.
    this.handle.exec('PRAGMA foreign_keys = ON');
    if (path !== ':memory:') {
      // One writer process; WAL lets readers (a backup, an inspection) work alongside it.
      this.handle.exec('PRAGMA journal_mode = WAL');
      this.handle.exec('PRAGMA synchronous = FULL');
      this.handle.exec('PRAGMA busy_timeout = 5000');
    }
    this.#totalChanges = this.handle.prepare('SELECT total_changes() AS n');
  }

  totalChanges(): number {
    const row = this.#totalChanges.get() as { n: number } | undefined;
    return row?.n ?? 0;
  }

  /** A compiled statement for this SQL, reused across calls. */
  statement(sql: string): StatementSync {
    let statement = this.#statements.get(sql);
    if (statement === undefined) {
      statement = this.handle.prepare(sql);
      if (this.#statements.size >= 500) this.#statements.clear();
      this.#statements.set(sql, statement);
    }
    return statement;
  }

  prepare(sql: string): SqliteD1PreparedStatement {
    return new SqliteD1PreparedStatement(this, sql);
  }

  batch<T = unknown>(statements: SqliteD1PreparedStatement[]): Promise<D1Result<T>[]> {
    try {
      this.handle.exec('BEGIN IMMEDIATE');
      try {
        const results = statements.map((statement) => toResult<T>(statement.execute()));
        this.handle.exec('COMMIT');
        return Promise.resolve(results);
      } catch (error: unknown) {
        this.handle.exec('ROLLBACK');
        throw error;
      }
    } catch (error: unknown) {
      return Promise.reject(asError(error));
    }
  }

  exec(sql: string): Promise<D1ExecResult> {
    const started = performance.now();
    try {
      // D1 counts one statement per line; this counts statements separated by semicolons.
      this.handle.exec(sql);
      const count = sql.split(';').filter((part) => part.trim() !== '').length;
      return Promise.resolve({ count, duration: performance.now() - started });
    } catch (error: unknown) {
      return Promise.reject(asError(error));
    }
  }

  close(): void {
    this.handle.close();
  }

  /** The Worker's `DB` binding type; the methods Flie does not call are absent. */
  asBinding(): D1Database {
    return this as unknown as D1Database;
  }
}
