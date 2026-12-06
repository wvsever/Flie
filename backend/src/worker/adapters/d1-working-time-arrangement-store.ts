import type { ArrangementStore } from '../../application/working-time-arrangements';
import type { Arrangement, ArrangementKind } from '../../domain/working-time-arrangements';

interface Row {
  id: string;
  kind: ArrangementKind;
  worker_id: string | null;
  starts_on: string;
  ends_on: string | null;
  weekly_minutes: number | null;
  reference: string | null;
}

const toArrangement = (r: Row): Arrangement => ({
  id: r.id,
  kind: r.kind,
  workerId: r.worker_id,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  weeklyMinutes: r.weekly_minutes,
  reference: r.reference,
});

/**
 * The company's working-time arrangements (BC22, ADR 0044 amendment of 6 December 2026). Each
 * change is written with its audit event in one batch; the audit names the kind and the worker,
 * never the reference.
 */
export class D1WorkingTimeArrangementStore implements ArrangementStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<Arrangement[]> {
    const rows = await this.db
      .prepare('SELECT * FROM working_time_arrangements ORDER BY starts_on, kind, id LIMIT 5000')
      .all<Row>();
    return rows.results.map(toArrangement);
  }

  async get(id: string): Promise<Arrangement | null> {
    const row = await this.db
      .prepare('SELECT * FROM working_time_arrangements WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toArrangement(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'working-time-arrangement', ?4, ?5,
           json_object('kind', kind, 'workerId', worker_id)
         FROM working_time_arrangements WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(arrangement: Arrangement, actorId: string, at: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO working_time_arrangements (id, kind, worker_id, starts_on, ends_on,
               weekly_minutes, reference, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            arrangement.id,
            arrangement.kind,
            arrangement.workerId,
            arrangement.startsOn,
            arrangement.endsOn,
            arrangement.weeklyMinutes,
            arrangement.reference,
            at,
          ),
        this.audit('working-time-arrangement.add', arrangement.id, actorId, at),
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
      this.audit('working-time-arrangement.remove', id, actorId, at),
      this.db.prepare('DELETE FROM working_time_arrangements WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
