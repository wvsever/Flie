import type { SiteReportLine, SiteReportStore } from '../../application/site-reports';

/**
 * Which accidents and damage files came from a site (ADR 0200). The audit event of the entry says
 * who and when, so neither register stores it a second time.
 */
export class D1SiteReportStore implements SiteReportStore {
  constructor(private readonly db: D1Database) {}

  async accidents(): Promise<Omit<SiteReportLine, 'open'>[]> {
    const { results } = await this.db
      .prepare(
        `SELECT e.resource_id AS id, u.display_name AS "by", e.occurred_at AS at
         FROM audit_events e JOIN users u ON u.id = e.actor_user_id
         WHERE e.action = 'accident.reported'
           AND (EXISTS (SELECT 1 FROM accident_records r WHERE r.id = e.resource_id)
             OR EXISTS (SELECT 1 FROM accident_log r WHERE r.id = e.resource_id))
         ORDER BY e.occurred_at DESC, e.resource_id LIMIT 1000`,
      )
      .all<Omit<SiteReportLine, 'open'>>();
    return results;
  }

  async damage(): Promise<SiteReportLine[]> {
    const { results } = await this.db
      .prepare(
        `SELECT r.id, u.display_name AS "by", e.occurred_at AS at,
           r.version = 1 AND r.closed_on IS NULL AS open
         FROM audit_events e JOIN damage_files r ON r.id = e.resource_id
         JOIN users u ON u.id = e.actor_user_id
         WHERE e.action = 'damage-file.reported' ORDER BY e.occurred_at DESC, r.id LIMIT 1000`,
      )
      .all<Omit<SiteReportLine, 'open'> & { open: number }>();
    return results.map((row) => ({ ...row, open: row.open === 1 }));
  }
}
