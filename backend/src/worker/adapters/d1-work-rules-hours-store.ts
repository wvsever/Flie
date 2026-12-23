import type { WorkRulesHoursStore } from '../../application/work-rules-hours';
import {
  daysToMask,
  maskToDays,
  type DayWindow,
  type WorkRulesHours,
} from '../../domain/work-rules-hours';

interface Row {
  id: string;
  starts_on: string;
  days_mask: number | null;
  window_start: string | null;
  window_end: string | null;
  min_daily_minutes: number | null;
  max_daily_minutes: number | null;
  normal_weekly_minutes: number | null;
  max_weekly_minutes: number | null;
  reference: string | null;
  day_windows: string | null;
}

const toValue = (r: Row): WorkRulesHours => ({
  id: r.id,
  startsOn: r.starts_on,
  hours:
    r.days_mask === null || r.window_start === null || r.window_end === null
      ? null
      : {
          days: maskToDays(r.days_mask),
          windowStart: r.window_start,
          windowEnd: r.window_end,
          // Written by this store only, after the domain checked it.
          dayWindows: r.day_windows === null ? [] : (JSON.parse(r.day_windows) as DayWindow[]),
          minDailyMinutes: r.min_daily_minutes,
          maxDailyMinutes: r.max_daily_minutes,
          normalWeeklyMinutes: r.normal_weekly_minutes,
          maxWeeklyMinutes: r.max_weekly_minutes,
        },
  reference: r.reference,
});

/**
 * The hours the company's work rules state, from a date (BC41, ADR 0063). Each change is written
 * with its audit event in one batch; the audit names the start date and whether hours are stated,
 * never where the work rules are kept.
 */
export class D1WorkRulesHoursStore implements WorkRulesHoursStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<WorkRulesHours[]> {
    const rows = await this.db
      .prepare('SELECT * FROM work_rules_hours ORDER BY starts_on LIMIT 1000')
      .all<Row>();
    return rows.results.map(toValue);
  }

  async get(id: string): Promise<WorkRulesHours | null> {
    const row = await this.db
      .prepare('SELECT * FROM work_rules_hours WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toValue(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'work-rules-hours', ?4, ?5,
           json_object('startsOn', starts_on, 'stated', json(CASE WHEN days_mask IS NULL THEN 'false' ELSE 'true' END))
         FROM work_rules_hours WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: WorkRulesHours,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'date-taken'> {
    const hours = value.hours;
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO work_rules_hours (id, starts_on, days_mask, window_start, window_end,
               min_daily_minutes, max_daily_minutes, normal_weekly_minutes, max_weekly_minutes,
               reference, created_at, day_windows)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.startsOn,
            hours === null ? null : daysToMask(hours.days),
            hours?.windowStart ?? null,
            hours?.windowEnd ?? null,
            hours?.minDailyMinutes ?? null,
            hours?.maxDailyMinutes ?? null,
            hours?.normalWeeklyMinutes ?? null,
            hours?.maxWeeklyMinutes ?? null,
            value.reference,
            at,
            hours === null || hours.dayWindows.length === 0
              ? null
              : JSON.stringify(hours.dayWindows),
          ),
        this.audit('work-rules-hours.add', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return /starts_on/.test(error.message) ? 'date-taken' : 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('work-rules-hours.remove', id, actorId, at),
      this.db.prepare('DELETE FROM work_rules_hours WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
