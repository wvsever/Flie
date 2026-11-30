import type { LocalDate } from '../../domain/dates';
import type { EventType } from '../../domain/time';
import type {
  DeletedTime,
  OldTime,
  RetentionPolicy,
  RetentionStore,
  SweepRecord,
} from '../../application/retention-ports';

const changes = (result: D1Result | undefined): number => result?.meta.changes ?? 0;

export class D1RetentionStore implements RetentionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async getPolicy(): Promise<RetentionPolicy> {
    const row = (
      await this.db
        .prepare('SELECT time_record_years, version FROM retention_policy WHERE id = 1')
        .all<{ time_record_years: number | null; version: number }>()
    ).results[0];
    return row === undefined
      ? { timeRecordYears: null, version: 0 }
      : { timeRecordYears: row.time_record_years, version: row.version };
  }

  async savePolicy(
    years: number | null,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO retention_policy (id, time_record_years, version, updated_by, updated_at)
               VALUES (1, ?, 1, ?, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(years, actorId, at)
        : this.db
            .prepare(
              `UPDATE retention_policy SET time_record_years = ?, version = version + 1, updated_by = ?, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(years, actorId, at, expectedVersion);
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'retention-policy.update', 'retention-policy', '1', ?, json_object('timeRecordYears', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, at, years),
    ]);
    return changes(result) === 1;
  }

  async deleteSpentSessions(now: string, limit: number): Promise<number> {
    const [, sessions] = await this.db.batch([
      this.db.prepare('DELETE FROM auth_flows WHERE expires_at < ?').bind(now),
      this.db
        .prepare(
          `DELETE FROM sessions WHERE id_hash IN (
             SELECT id_hash FROM sessions WHERE expires_at < ?1
             UNION SELECT id_hash FROM sessions WHERE revoked_at IS NOT NULL LIMIT ?2)`,
        )
        .bind(now, limit),
    ]);
    return changes(sessions);
  }

  async deleteSpentInvitations(before: string, limit: number): Promise<number> {
    const result = await this.db
      .prepare(
        `DELETE FROM invitations WHERE id IN (
           SELECT id FROM invitations
           WHERE ((state = 'pending' AND expires_at < ?1) OR (state IN ('accepted', 'revoked') AND updated_at < ?1))
             AND id NOT IN (SELECT invitation_id FROM auth_flows WHERE invitation_id IS NOT NULL)
           LIMIT ?2)`,
      )
      .bind(before, limit)
      .run();
    return changes(result);
  }

  async workersWithOldTime(
    beforeIso: string,
    firstKeptWeek: LocalDate,
    limit: number,
  ): Promise<string[]> {
    // Indexed existence checks, about one row per worker; random order, so a worker whose
    // unapproved old week blocks deletion does not hold up everyone else.
    const rows = await this.db
      .prepare(
        `SELECT w.id FROM workers w
         WHERE EXISTS (SELECT 1 FROM time_events e WHERE e.worker_id = w.id AND e.occurred_at < ?1)
            OR EXISTS (SELECT 1 FROM time_adjustments a WHERE a.worker_id = w.id AND a.occurred_at < ?1)
            OR EXISTS (SELECT 1 FROM timesheets t WHERE t.worker_id = w.id AND t.week_start < ?2 AND t.state = 'approved')
         ORDER BY random() LIMIT ?3`,
      )
      .bind(beforeIso, firstKeptWeek, limit)
      .all<{ id: string }>();
    return rows.results.map((row) => row.id);
  }

  async oldTime(
    workerId: string,
    beforeIso: string,
    firstKeptWeek: LocalDate,
    limit: number,
  ): Promise<OldTime> {
    const [events, added, approved] = await this.db.batch([
      this.db
        .prepare(
          'SELECT sequence, event_type, occurred_at FROM time_events WHERE worker_id = ? AND occurred_at < ? ORDER BY sequence LIMIT ?',
        )
        .bind(workerId, beforeIso, limit + 1),
      this.db
        .prepare(
          "SELECT occurred_at FROM time_adjustments WHERE worker_id = ? AND kind = 'add' AND occurred_at < ? LIMIT ?",
        )
        .bind(workerId, beforeIso, limit),
      this.db
        .prepare(
          // The oldest approved weeks only: a week missing here counts as not approved, which can
          // only keep more, never delete more.
          "SELECT week_start FROM timesheets WHERE worker_id = ? AND week_start < ? AND state = 'approved' ORDER BY week_start LIMIT 60",
        )
        .bind(workerId, firstKeptWeek),
    ]);
    const rows = (events?.results ?? []) as {
      sequence: number;
      event_type: EventType;
      occurred_at: string;
    }[];
    return {
      events: rows.slice(0, limit).map((row) => ({
        sequence: row.sequence,
        type: row.event_type,
        occurredAt: row.occurred_at,
      })),
      more: rows.length > limit,
      addedAt: ((added?.results ?? []) as { occurred_at: string }[]).map((row) => row.occurred_at),
      approvedWeeks: new Set(
        ((approved?.results ?? []) as { week_start: string }[]).map((row) => row.week_start),
      ),
    };
  }

  async deleteOldTime(
    workerId: string,
    throughSequence: number | null,
    beforeWeek: LocalDate,
    beforeWeekIso: string,
  ): Promise<DeletedTime> {
    const through = throughSequence ?? 0;
    const deletedEvents = 'SELECT id FROM time_events WHERE worker_id = ?1 AND sequence <= ?2';
    const approvedWeeks =
      "SELECT week_start FROM timesheets WHERE worker_id = ?1 AND week_start < ?3 AND state = 'approved'";
    // Children first, for the foreign keys; every statement is bounded by this one worker.
    const results = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE
             (resource_type = 'time-event' AND resource_id IN (${deletedEvents}))
             OR (resource_type = 'worker-time' AND resource_id = ?1 AND json_extract(metadata, '$.occurredAt') < ?4)
             OR (resource_type = 'timesheet' AND resource_id IN (SELECT ?1 || '/' || week_start FROM (${approvedWeeks})))`,
        )
        .bind(workerId, through, beforeWeek, beforeWeekIso),
      this.db
        .prepare(`DELETE FROM time_corrections WHERE event_id IN (${deletedEvents})`)
        .bind(workerId, through),
      this.db
        .prepare(
          `DELETE FROM time_adjustments WHERE worker_id = ?1 AND (
             (kind = 'void' AND target_event_id IN (${deletedEvents})) OR (kind = 'add' AND occurred_at < ?3))`,
        )
        .bind(workerId, through, beforeWeekIso),
      this.db
        .prepare('DELETE FROM time_events WHERE worker_id = ?1 AND sequence <= ?2')
        .bind(workerId, through),
      this.db
        .prepare(
          `DELETE FROM timesheet_approvals WHERE worker_id = ?1 AND week_start IN (${approvedWeeks})`,
        )
        .bind(workerId, through, beforeWeek),
      this.db
        .prepare(
          "DELETE FROM timesheets WHERE worker_id = ?1 AND week_start < ?3 AND state = 'approved'",
        )
        .bind(workerId, through, beforeWeek),
    ]);
    const [audit, corrections, adjustments, events, approvals, timesheets] = results.map(changes);
    return {
      auditEvents: audit ?? 0,
      corrections: corrections ?? 0,
      adjustments: adjustments ?? 0,
      events: events ?? 0,
      approvals: approvals ?? 0,
      timesheets: timesheets ?? 0,
    };
  }

  async recordSweep(record: SweepRecord, at: string): Promise<void> {
    // Counts only: no worker identifiers or times beyond the week boundary.
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, NULL, 'retention.sweep', 'retention-policy', '1', ?, ?)`,
      )
      .bind(this.newId(), at, JSON.stringify(record))
      .run();
  }
}
