import type {
  RefusalKind,
  RefusalStore,
  RefusalSummary,
} from '../../application/rate-limit-alerts';

export class D1RefusalStore implements RefusalStore {
  constructor(private readonly db: D1Database) {}

  async record(minute: string, kind: RefusalKind, subject: string): Promise<void> {
    await this.db
      .prepare(
        'INSERT INTO rate_limit_refusals (minute, kind, subject) VALUES (?, ?, ?) ON CONFLICT DO NOTHING',
      )
      .bind(minute, kind, subject)
      .run();
  }

  async summary(since: string, limit: number): Promise<RefusalSummary[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.kind, r.subject, count(*) AS minutes, max(r.minute) AS last_at, u.display_name
         FROM rate_limit_refusals r LEFT JOIN users u ON u.id = r.subject
         WHERE r.minute >= ?
         GROUP BY r.kind, r.subject ORDER BY last_at DESC LIMIT ?`,
      )
      .bind(since, limit)
      .all<{
        kind: RefusalKind;
        subject: string;
        minutes: number;
        last_at: string;
        display_name: string | null;
      }>();
    return rows.results.map((row) => ({
      kind: row.kind,
      userId: row.subject === '' ? null : row.subject,
      memberName: row.subject === '' ? null : row.display_name,
      minutes: row.minutes,
      lastAt: row.last_at,
    }));
  }

  async deleteBefore(before: string, limit: number): Promise<number> {
    const result = await this.db
      .prepare(
        `DELETE FROM rate_limit_refusals WHERE (minute, kind, subject) IN (
           SELECT minute, kind, subject FROM rate_limit_refusals WHERE minute < ? LIMIT ?)`,
      )
      .bind(before, limit)
      .run();
    return result.meta.changes;
  }
}
