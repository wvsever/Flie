import type { Recorded, RecordStore } from '../../application/records';

export type Cell = string | number | null;
export type Row = Record<string, Cell>;

export interface RecordTable<F> {
  /** A fixed name, never from a request. */
  readonly table: string;
  /** The audit events' resource type; the actions are `<type>.added`, `.changed`, `.removed`. */
  readonly type: string;
  /** Each field with its column. */
  readonly columns: Readonly<Record<keyof F & string, string>>;
}

export const isDuplicate = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

/**
 * A table of records the office types, each with an id the browser chose and a version. Every
 * change is written with its audit event, which holds the version and never what was typed.
 */
export class D1Records<F extends object> implements RecordStore<F> {
  private readonly fields: readonly (keyof F & string)[];

  constructor(
    protected readonly db: D1Database,
    private readonly shape: RecordTable<F>,
    protected readonly newId: () => string = () => crypto.randomUUID(),
  ) {
    this.fields = Object.keys(shape.columns) as (keyof F & string)[];
  }

  /** The table's checks allow only known values, so a row reads back as it was written. */
  read(row: Row): Recorded<F> {
    return {
      ...Object.fromEntries(this.fields.map((field) => [field, row[this.shape.columns[field]]])),
      id: row['id'],
      version: row['version'],
    } as unknown as Recorded<F>;
  }

  private values(value: F): Cell[] {
    return this.fields.map((field) => value[field] as Cell);
  }

  async count(): Promise<number> {
    const row = await this.db
      .prepare(`SELECT count(*) AS n FROM ${this.shape.table}`)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async get(id: string): Promise<Recorded<F> | null> {
    const row = await this.db
      .prepare(`SELECT * FROM ${this.shape.table} WHERE id = ?`)
      .bind(id)
      .first<Row>();
    return row === null ? null : this.read(row);
  }

  /** Written only for a record at that version, so a refused change leaves no event. */
  protected audit(
    action: string,
    id: string,
    actorId: string,
    at: string,
    version: number | null = null,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, ?4, id, ?6, json_object('version', version)
         FROM ${this.shape.table} WHERE id = ?5 AND (?7 IS NULL OR (version = ?7 AND updated_at = ?6))`,
      )
      .bind(
        this.newId(),
        actorId,
        `${this.shape.type}.${action}`,
        this.shape.type,
        id,
        at,
        version,
      );
  }

  async add(value: Recorded<F>, actorId: string, at: string): Promise<'added' | 'duplicate'> {
    const { table, columns } = this.shape;
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO ${table} (id, ${Object.values(columns).join(', ')}, created_at, updated_at)
             VALUES (?, ${this.fields.map(() => '?').join(', ')}, ?, ?)`,
          )
          .bind(value.id, ...this.values(value), at, at),
        this.audit('added', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async update(value: Recorded<F>, actorId: string, at: string): Promise<boolean> {
    const { table, columns } = this.shape;
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE ${table} SET ${this.fields.map((field) => `${columns[field]} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...this.values(value), at, value.id, value.version),
      this.audit('changed', value.id, actorId, at, value.version + 1),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  /** `first` deletes the rows that belong to the record, each bound to its id. */
  async remove(
    id: string,
    actorId: string,
    at: string,
    first: readonly string[] = [],
  ): Promise<boolean> {
    const deletes = [...first, `DELETE FROM ${this.shape.table} WHERE id = ?`];
    // The audit event is written first, while the record is still there.
    const results = await this.db.batch([
      this.audit('removed', id, actorId, at),
      ...deletes.map((sql) => this.db.prepare(sql).bind(id)),
    ]);
    return (results.at(-1)?.meta.changes ?? 0) >= 1;
  }
}
