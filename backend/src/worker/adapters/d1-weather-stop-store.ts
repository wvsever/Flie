import type {
  NewWeatherStop,
  StopChange,
  StopWorker,
  WeatherStop,
  WeatherStopStore,
} from '../../application/weather-stops-ports';
import type { LocalDate } from '../../domain/dates';
import type { TimeRange } from '../../domain/planning';
import type { StopAction, StopKind, StopState, StopWeather } from '../../domain/weather-stops';

interface Row {
  id: string;
  worksite_id: string;
  site_label: string;
  stop_date: string;
  kind: StopKind;
  weather: StopWeather;
  stopped_at: string;
  resumed_at: string | null;
  kept_available: number;
  withdrawn: number;
  version: number;
  recorded_by: string;
  recorded_by_name: string;
  recorded_at: string;
  workers: string;
}

/**
 * One row per stop with its crew as JSON, so a list costs one query. Names, the employer and the
 * staff group are those of the stop's day, read on each request.
 */
const SELECT = `SELECT t.id, t.worksite_id, s.label AS site_label, t.stop_date, t.kind, t.weather,
    t.stopped_at, t.resumed_at, t.kept_available, t.withdrawn, t.version, t.recorded_by,
    u.display_name AS recorded_by_name, t.recorded_at,
    (SELECT json_group_array(json_object('workerId', c.worker_id, 'workerName', c.display_name,
        'employerName', c.employer_name, 'otherStaff', c.worker_category = 'other',
        'planned', json(c.planned)))
      FROM (SELECT m.worker_id, w.display_name, m.planned, p.display_name AS employer_name,
          e.worker_category
        FROM weather_stop_workers m JOIN workers w ON w.id = m.worker_id
        LEFT JOIN engagements e ON e.worker_id = m.worker_id AND e.starts_on <= t.stop_date
          AND (e.ends_on IS NULL OR e.ends_on >= t.stop_date)
        LEFT JOIN employers p ON p.id = e.employer_id
        WHERE m.stop_id = t.id ORDER BY w.display_name, m.worker_id) c) AS workers
  FROM weather_stops t JOIN worksites s ON s.id = t.worksite_id JOIN users u ON u.id = t.recorded_by`;

const toStop = (r: Row): WeatherStop => ({
  id: r.id,
  worksiteId: r.worksite_id,
  siteLabel: r.site_label,
  date: r.stop_date,
  kind: r.kind,
  weather: r.weather,
  stoppedAt: r.stopped_at,
  resumedAt: r.resumed_at,
  keptAvailable: r.kept_available === 1,
  withdrawn: r.withdrawn === 1,
  version: r.version,
  recordedBy: r.recorded_by,
  recordedByName: r.recorded_by_name,
  recordedAt: r.recorded_at,
  workers: (
    JSON.parse(r.workers) as (Omit<StopWorker, 'otherStaff' | 'planned'> & {
      otherStaff: number | null;
      planned: TimeRange[];
    })[]
  ).map((worker) => ({ ...worker, otherStaff: worker.otherStaff === 1 })),
});

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

/** Weather stops in D1 (BC6, ADR 0091). Audit events name the stop and the change, never people. */
export class D1WeatherStopStore implements WeatherStopStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<WeatherStop | null> {
    const row = await this.db.prepare(`${SELECT} WHERE t.id = ?`).bind(id).first<Row>();
    return row === null ? null : toStop(row);
  }

  async between(from: LocalDate, to: LocalDate, worksiteId?: string): Promise<WeatherStop[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE t.stop_date BETWEEN ?1 AND ?2 AND (?3 IS NULL OR t.worksite_id = ?3)
         ORDER BY t.stop_date, t.stopped_at, t.id`,
      )
      .bind(from, to, worksiteId ?? null)
      .all<Row>();
    return rows.results.map(toStop);
  }

  async lastWholeDay(
    workerId: string,
    from: LocalDate,
    before: LocalDate,
  ): Promise<LocalDate | null> {
    const row = await this.db
      .prepare(
        `SELECT MAX(t.stop_date) AS day FROM weather_stop_workers m
         JOIN weather_stops t ON t.id = m.stop_id
         WHERE m.worker_id = ?1 AND t.stop_date >= ?2 AND t.stop_date < ?3
           AND t.kind <> 'stopped' AND t.withdrawn = 0
           AND NOT EXISTS (SELECT 1 FROM engagements e WHERE e.worker_id = m.worker_id
             AND e.starts_on <= t.stop_date AND (e.ends_on IS NULL OR e.ends_on >= t.stop_date)
             AND e.worker_category = 'other')`,
      )
      .bind(workerId, from, before)
      .first<{ day: LocalDate | null }>();
    return row?.day ?? null;
  }

  async create(stop: NewWeatherStop): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO weather_stops (id, worksite_id, stop_date, kind, weather, stopped_at,
               kept_available, recorded_by, recorded_at, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?9)`,
          )
          .bind(
            stop.id,
            stop.worksiteId,
            stop.date,
            stop.kind,
            stop.weather,
            stop.stoppedAt,
            stop.keptAvailable ? 1 : 0,
            stop.recordedBy,
            stop.recordedAt,
          ),
        this.db
          .prepare(
            `INSERT INTO weather_stop_workers (stop_id, worker_id, planned)
             SELECT ?1, json_extract(value, '$.workerId'), json_extract(value, '$.planned')
             FROM json_each(?2)`,
          )
          .bind(stop.id, JSON.stringify(stop.workers)),
        this.audit(stop.recordedBy, 'record', stop.id, stop.recordedAt, 1, stop.workers.length),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  private audit(
    actorId: string,
    action: StopAction | 'record',
    stopId: string,
    at: string,
    version: number,
    workers: number | null,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'weather-stop', ?, ?, json_object('version', ?, 'workers', ?)
         WHERE changes() > 0`,
      )
      .bind(this.newId(), actorId, `weather-stop.${action}`, stopId, at, version, workers);
  }

  async getChange(id: string): Promise<StopChange | null> {
    const row = await this.db
      .prepare(
        `SELECT id, stop_id AS stopId, action, actor_user_id AS actorUserId,
           version_after AS versionAfter, occurred_at AS occurredAt
         FROM weather_stop_changes WHERE id = ?`,
      )
      .bind(id)
      .first<StopChange>();
    return row;
  }

  async change(change: StopChange, next: StopState): Promise<'updated' | 'stale' | 'duplicate-id'> {
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE weather_stops SET resumed_at = ?, kept_available = ?, withdrawn = ?,
               version = ?, updated_at = ? WHERE id = ? AND version = ?`,
          )
          .bind(
            next.resumedAt,
            next.keptAvailable ? 1 : 0,
            next.withdrawn ? 1 : 0,
            change.versionAfter,
            change.occurredAt,
            change.stopId,
            change.versionAfter - 1,
          ),
        this.db
          .prepare(
            `INSERT INTO weather_stop_changes (id, stop_id, action, actor_user_id, version_after, occurred_at)
             SELECT ?, ?, ?, ?, ?, ? WHERE changes() = 1`,
          )
          .bind(
            change.id,
            change.stopId,
            change.action,
            change.actorUserId,
            change.versionAfter,
            change.occurredAt,
          ),
        this.audit(
          change.actorUserId,
          change.action,
          change.stopId,
          change.occurredAt,
          change.versionAfter,
          null,
        ),
      ]);
      return (result?.meta.changes ?? 0) === 1 ? 'updated' : 'stale';
    } catch (error: unknown) {
      // A reused mutation id fails the history insert, which rolls the whole batch back.
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }
}
