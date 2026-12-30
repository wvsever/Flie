import type { HoursStatementStore, StatementFacts } from '../../application/hours-statement';
import type { LocalDate } from '../../domain/dates';
import { weekStart } from '../../domain/timesheets';

/** One worker's figures for a statement of hours (BC125, ADR 0244), in three reads. */
export class D1HoursStatementStore implements HoursStatementStore {
  constructor(private readonly db: D1Database) {}

  async facts(workerId: string, from: LocalDate, to: LocalDate): Promise<StatementFacts> {
    const [employments, approved, weather] = await this.db.batch([
      this.db
        .prepare(
          `SELECT e.starts_on, e.ends_on, e.part_time_schedule IS NOT NULL AS part_time
           FROM engagements e JOIN employers m ON m.id = e.employer_id
           WHERE m.own_company = 1 AND e.worker_id = ?1
             AND e.starts_on <= ?3 AND (e.ends_on IS NULL OR e.ends_on >= ?2)
           ORDER BY e.starts_on`,
        )
        .bind(workerId, from, to),
      // The figures taken at approval, the same as in the payroll file.
      this.db
        .prepare(
          `SELECT week_start, json_extract(snapshot, '$.dailyMs') AS daily FROM timesheets
           WHERE worker_id = ?1 AND state = 'approved' AND week_start BETWEEN ?2 AND ?3
           ORDER BY week_start`,
        )
        .bind(workerId, weekStart(from), to),
      this.db
        .prepare(
          `SELECT t.stop_date, MAX(t.kind <> 'stopped') AS whole_day FROM weather_stop_workers m
           JOIN weather_stops t ON t.id = m.stop_id
           WHERE m.worker_id = ?1 AND t.stop_date BETWEEN ?2 AND ?3 AND t.withdrawn = 0
           GROUP BY t.stop_date ORDER BY t.stop_date`,
        )
        .bind(workerId, from, to),
    ]);
    type Employment = { starts_on: string; ends_on: string | null; part_time: number };
    type Week = { week_start: string; daily: string | null };
    type Weather = { stop_date: string; whole_day: number };
    return {
      employments: ((employments?.results ?? []) as Employment[]).map((row) => ({
        startsOn: row.starts_on,
        endsOn: row.ends_on,
        partTime: row.part_time === 1,
      })),
      approved: ((approved?.results ?? []) as Week[]).map((row) => {
        const daily = JSON.parse(row.daily ?? '[]') as number[];
        return {
          monday: row.week_start,
          dailyMs: [0, 1, 2, 3, 4, 5, 6].map((day) => daily[day] ?? 0),
        };
      }),
      weather: ((weather?.results ?? []) as Weather[]).map((row) => ({
        date: row.stop_date,
        wholeDay: row.whole_day === 1,
      })),
    };
  }

  async starts(workerId: string, fromIso: string, toIso: string): Promise<string[]> {
    const rows = await this.db
      .prepare(
        `SELECT e.occurred_at AS at FROM time_events e
         WHERE e.worker_id = ?1 AND e.occurred_at >= ?2 AND e.occurred_at < ?3
           AND e.event_type = 'start' AND NOT EXISTS (
             SELECT 1 FROM time_adjustments v WHERE v.kind = 'void' AND v.target_event_id = e.id)
         UNION ALL
         SELECT a.occurred_at FROM time_adjustments a
         WHERE a.worker_id = ?1 AND a.occurred_at >= ?2 AND a.occurred_at < ?3
           AND a.kind = 'add' AND a.event_type = 'start'`,
      )
      .bind(workerId, fromIso, toIso)
      .all<{ at: string }>();
    return rows.results.map(({ at }) => at);
  }
}
