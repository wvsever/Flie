import type { WageCategoryStore } from '../../application/wage-categories';
import type { WageCategory, WorkerWageCategory } from '../../domain/wage-categories';

interface Row {
  id: string;
  worker_id: string;
  category: WageCategory | null;
  crew_leader: number;
  starts_on: string;
}

const toValue = (r: Row): WorkerWageCategory => ({
  id: r.id,
  workerId: r.worker_id,
  category: r.category,
  crewLeader: r.crew_leader === 1,
  startsOn: r.starts_on,
});

/**
 * Wage categories per worker, from a date (BC35, ADR 0077). Each change is written with its audit
 * event in one batch; the audit names the worker and the date, never the category.
 */
export class D1WageCategoryStore implements WageCategoryStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<WorkerWageCategory[]> {
    const rows = await this.db
      .prepare('SELECT * FROM wage_categories ORDER BY worker_id, starts_on LIMIT 10000')
      .all<Row>();
    return rows.results.map(toValue);
  }

  async between(from: string, to: string): Promise<WorkerWageCategory[]> {
    // The latest value on or before the first day still counts on it.
    const rows = await this.db
      .prepare(
        `SELECT c.* FROM wage_categories c
         WHERE c.starts_on <= ?2 AND (c.starts_on >= ?1 OR c.starts_on = (
           SELECT max(o.starts_on) FROM wage_categories o
           WHERE o.worker_id = c.worker_id AND o.starts_on <= ?1))
         ORDER BY c.worker_id, c.starts_on LIMIT 10000`,
      )
      .bind(from, to)
      .all<Row>();
    return rows.results.map(toValue);
  }

  async get(id: string): Promise<WorkerWageCategory | null> {
    const row = await this.db
      .prepare('SELECT * FROM wage_categories WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toValue(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'wage-category', ?4, ?5,
           json_object('workerId', worker_id, 'startsOn', starts_on)
         FROM wage_categories WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: WorkerWageCategory,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'date-taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO wage_categories (id, worker_id, category, crew_leader, starts_on, created_at)
             VALUES (?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.workerId,
            value.category,
            value.crewLeader ? 1 : 0,
            value.startsOn,
            at,
          ),
        this.audit('wage-category.add', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return /worker_id|starts_on/.test(error.message) ? 'date-taken' : 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says whose it was.
    const [, result] = await this.db.batch([
      this.audit('wage-category.remove', id, actorId, at),
      this.db.prepare('DELETE FROM wage_categories WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
