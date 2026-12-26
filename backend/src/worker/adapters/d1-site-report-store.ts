import type { SiteReportLine, SiteReportStore } from '../../application/site-reports';

/**
 * Which accidents and damage files came from a site (ADR 0200). The audit event of the entry says
 * who and when, so neither register stores it a second time.
 */
export class D1SiteReportStore implements SiteReportStore {
  constructor(private readonly db: D1Database) {}

  accidents(): Promise<SiteReportLine[]> {
    return this.lines('accident', 'accident_log', "r.handling = 'undecided'");
  }

  damage(): Promise<SiteReportLine[]> {
    return this.lines('damage-file', 'damage_files', 'r.version = 1 AND r.closed_on IS NULL');
  }

  private async lines(resource: string, table: string, open: string): Promise<SiteReportLine[]> {
    const { results } = await this.db
      .prepare(
        `SELECT r.id, u.display_name AS "by", e.occurred_at AS at, ${open} AS open
         FROM audit_events e JOIN ${table} r ON r.id = e.resource_id
         JOIN users u ON u.id = e.actor_user_id
         WHERE e.action = ? ORDER BY e.occurred_at DESC, r.id LIMIT 1000`,
      )
      .bind(`${resource}.reported`)
      .all<Omit<SiteReportLine, 'open'> & { open: number }>();
    return results.map((row) => ({ ...row, open: row.open === 1 }));
  }
}
