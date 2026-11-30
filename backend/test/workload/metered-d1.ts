/**
 * A D1 binding wrapper that adds up the rows each query reads and writes, as
 * D1 reports them in the result metadata. Used only by the cost workload, so
 * production code carries no metering.
 */
export interface Meter {
  /** Statements run, each statement of a batch counted. */
  queries: number;
  /** Calls to D1: one per statement run on its own, one per batch. */
  calls: number;
  rowsRead: number;
  rowsWritten: number;
  /** Database size in bytes after the last query, when D1 reports it. */
  sizeAfter: number | null;
}

export function newMeter(): Meter {
  return { queries: 0, calls: 0, rowsRead: 0, rowsWritten: 0, sizeAfter: null };
}

function tally(meter: Meter, meta: D1Meta | undefined): void {
  meter.queries += 1;
  meter.rowsRead += meta?.rows_read ?? 0;
  meter.rowsWritten += meta?.rows_written ?? 0;
  if (typeof meta?.size_after === 'number') meter.sizeAfter = meta.size_after;
}

class MeteredStatement {
  constructor(
    readonly inner: D1PreparedStatement,
    private readonly meter: Meter,
  ) {}

  bind(...values: unknown[]): MeteredStatement {
    return new MeteredStatement(this.inner.bind(...values), this.meter);
  }

  async all<T>(): Promise<D1Result<T>> {
    const result = await this.inner.all<T>();
    this.meter.calls += 1;
    tally(this.meter, result.meta);
    return result;
  }

  async run<T>(): Promise<D1Result<T>> {
    const result = await this.inner.run<T>();
    this.meter.calls += 1;
    tally(this.meter, result.meta);
    return result;
  }

  /** first() returns no metadata, so read through all(). */
  async first<T>(column?: string): Promise<T | null> {
    const row = (await this.all<Record<string, unknown>>()).results[0];
    if (row === undefined) return null;
    return (column === undefined ? row : row[column]) as T;
  }

  raw(): never {
    throw new Error('raw() is not metered; the adapters do not use it');
  }
}

export function meteredD1(db: D1Database, meter: Meter): D1Database {
  const wrapper = {
    prepare: (query: string) => new MeteredStatement(db.prepare(query), meter),
    batch: async (statements: MeteredStatement[]) => {
      const results = await db.batch(statements.map((statement) => statement.inner));
      meter.calls += 1;
      for (const result of results) tally(meter, result.meta);
      return results;
    },
    exec: () => {
      throw new Error('exec() is not metered; the adapters do not use it');
    },
    withSession: () => {
      throw new Error('withSession() is not metered');
    },
  };
  return wrapper as unknown as D1Database;
}
