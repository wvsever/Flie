import type { Recorded, RecordStore } from '../../application/records';
import { openRecord, UnreadableRecord, type RecordSealer } from '../../application/sealed-records';
import { D1Records, isDuplicate, type Cell, type Row } from './d1-records';

export interface SealedShape<Plain> {
  /** A fixed name, never from a request. */
  readonly table: string;
  /** The audit events' resource type; the actions are `<type>.added`, `.changed`, `.removed`. */
  readonly type: string;
  /** The few fields kept outside the encrypted text, each with its column. */
  readonly columns: Readonly<Record<keyof Plain & string, string>>;
}

/**
 * Records whose facts are one encrypted text (ADR 0153), beside the links and the day needed to
 * find and delete them. Every change is written with its audit event, which holds the version and
 * never what the record says. Without a key nothing can be read or saved; removing still works.
 */
export class D1SealedLetters<F extends object, Plain extends Partial<F>> implements RecordStore<F> {
  private readonly rows: D1Records<Plain>;
  private readonly plain: readonly (readonly [string, string])[];

  constructor(
    protected readonly db: D1Database,
    private readonly sealer: RecordSealer | null,
    private readonly shape: SealedShape<Plain>,
    protected readonly newId: () => string = () => crypto.randomUUID(),
  ) {
    this.rows = new D1Records<Plain>(db, shape, newId);
    this.plain = Object.entries<string>(shape.columns);
  }

  get unlocked(): boolean {
    return this.sealer !== null;
  }

  private key(): RecordSealer {
    if (this.sealer === null) throw new UnreadableRecord();
    return this.sealer;
  }

  private get scope(): string {
    return `${this.shape.table}.sealed`;
  }

  private async seal(value: Recorded<F>): Promise<string> {
    const outside = new Set(['id', 'version', ...this.plain.map(([field]) => field)]);
    return this.key().seal(
      this.scope,
      value.id,
      Object.fromEntries(Object.entries(value).filter(([field]) => !outside.has(field))),
    );
  }

  private cells(value: Recorded<F>): Cell[] {
    return this.plain.map(([field]) => (value as Record<string, unknown>)[field] as Cell);
  }

  protected async unseal(row: Row): Promise<Recorded<F>> {
    const id = String(row['id']);
    return {
      ...(await openRecord(this.key(), this.scope, id, String(row['sealed']))),
      ...this.rows.read(row),
    } as unknown as Recorded<F>;
  }

  /** The rows a query of this table finds, opened. */
  protected async found(statement: D1PreparedStatement): Promise<Recorded<F>[]> {
    const { results } = await statement.all<Row>();
    return Promise.all(results.map((row) => this.unseal(row)));
  }

  count(): Promise<number> {
    return this.rows.count();
  }

  async get(id: string): Promise<Recorded<F> | null> {
    const row = await this.db
      .prepare(`SELECT * FROM ${this.shape.table} WHERE id = ?`)
      .bind(id)
      .first<Row>();
    return row === null ? null : this.unseal(row);
  }

  /** Written only for a record at that version, so a refused change leaves no event. */
  private event(
    action: string,
    id: string,
    version: number,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, ?4, id, ?6, json_object('version', version)
         FROM ${this.shape.table} WHERE id = ?5 AND version = ?7 AND updated_at = ?6`,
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
    const columns = ['id', 'sealed', ...this.plain.map(([, column]) => column)];
    const sealed = await this.seal(value);
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO ${this.shape.table} (${columns.join(', ')}, created_at, updated_at)
             VALUES (${columns.map(() => '?').join(', ')}, ?, ?)`,
          )
          .bind(value.id, sealed, ...this.cells(value), at, at),
        this.event('added', value.id, 1, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async update(value: Recorded<F>, actorId: string, at: string): Promise<boolean> {
    const set = ['sealed', ...this.plain.map(([, column]) => column)].map((name) => `${name} = ?`);
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE ${this.shape.table} SET ${set.join(', ')}, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(await this.seal(value), ...this.cells(value), at, value.id, value.version),
      this.event('changed', value.id, value.version + 1, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  /** `first` deletes the rows that belong to the record, each bound to its id. */
  remove(id: string, actorId: string, at: string, first: readonly string[] = []): Promise<boolean> {
    return this.rows.remove(id, actorId, at, first);
  }

  /** Records that somebody read the records, with how many and nothing else. */
  async viewed(actorId: string, at: string, records: number): Promise<void> {
    const type = `${this.shape.type}s`;
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, ?, ?, '1', ?, json_object('records', ?))`,
      )
      .bind(this.newId(), actorId, `${type}.viewed`, type, at, records)
      .run();
  }
}
