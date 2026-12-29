import type { FromSite } from '../../application/site-crew-entry';
import type { TravelDayStore, WorkerYear } from '../../application/travel-days';
import { ALLOWANCE_FROM_KM, type TravelDay, type TravelRole } from '../../domain/travel-days';

interface Row {
  id: string;
  worker_id: string;
  travel_date: string;
  role: TravelRole;
  kilometre_tenths: number;
}

const toDay = (r: Row): TravelDay => ({
  id: r.id,
  workerId: r.worker_id,
  date: r.travel_date,
  role: r.role,
  kilometres: r.kilometre_tenths / 10,
});

/**
 * Daily travel per worker (BC35, ADR 0077 amendment). Each change is written with its audit event
 * in one batch; the audit names the worker and the date, never the role or the distance.
 */
export class D1TravelDayStore implements TravelDayStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  month(month: string): Promise<TravelDay[]> {
    return this.between(`${month}-01`, `${month}-31`);
  }

  async between(from: string, to: string): Promise<TravelDay[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM travel_days WHERE travel_date BETWEEN ? AND ?
         ORDER BY travel_date, worker_id, role LIMIT 20000`,
      )
      .bind(from, to)
      .all<Row>();
    return rows.results.map(toDay);
  }

  async fromSite(month: string): Promise<FromSite[]> {
    const { results } = await this.db
      .prepare(
        `SELECT d.id, u.display_name AS "by"
         FROM travel_days d
         JOIN audit_events e ON e.resource_type = 'travel-day' AND e.resource_id = d.id
         JOIN users u ON u.id = e.actor_user_id
         WHERE d.travel_date BETWEEN ?1 || '-01' AND ?1 || '-31'
           AND e.action = 'travel-day.reported'
         ORDER BY d.id LIMIT 20000`,
      )
      .bind(month)
      .all<FromSite>();
    return results;
  }

  async get(id: string): Promise<TravelDay | null> {
    const row = await this.db
      .prepare('SELECT * FROM travel_days WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toDay(row);
  }

  async of(workerId: string, from: string): Promise<TravelDay[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM travel_days WHERE worker_id = ? AND travel_date >= ?
         ORDER BY travel_date DESC, role LIMIT 500`,
      )
      .bind(workerId, from)
      .all<Row>();
    return rows.results.map(toDay);
  }

  async year(year: number, workerId?: string): Promise<WorkerYear[]> {
    const rows = await this.db
      .prepare(
        `SELECT worker_id, SUM(CASE WHEN total >= ?2 THEN total ELSE staff END) AS tenths
         FROM (
           SELECT worker_id, SUM(kilometre_tenths) AS total,
             SUM(CASE WHEN role = 'driver-staff' THEN kilometre_tenths ELSE 0 END) AS staff
           FROM travel_days
           WHERE travel_date BETWEEN ?1 || '-01-01' AND ?1 || '-12-31' AND role <> 'bicycle'
             AND (?3 IS NULL OR worker_id = ?3)
           GROUP BY worker_id, travel_date
         )
         GROUP BY worker_id HAVING tenths > 0
         ORDER BY tenths DESC, worker_id`,
      )
      .bind(String(year), ALLOWANCE_FROM_KM * 10, workerId ?? null)
      .all<{ worker_id: string; tenths: number }>();
    return rows.results.map((r) => ({ workerId: r.worker_id, kilometres: r.tenths / 10 }));
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'travel-day', ?4, ?5,
           json_object('workerId', worker_id, 'date', travel_date)
         FROM travel_days WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: TravelDay,
    actorId: string,
    at: string,
    how: 'add' | 'reported' = 'add',
  ): Promise<'added' | 'duplicate' | 'role-taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO travel_days (id, worker_id, travel_date, role, kilometre_tenths, created_at)
             VALUES (?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.workerId,
            value.date,
            value.role,
            Math.round(value.kilometres * 10),
            at,
          ),
        this.audit(`travel-day.${how}`, value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return /travel_date/.test(error.message) ? 'role-taken' : 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says whose it was.
    const [, result] = await this.db.batch([
      this.audit('travel-day.remove', id, actorId, at),
      this.db.prepare('DELETE FROM travel_days WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
