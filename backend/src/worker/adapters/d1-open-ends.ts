import type { OpenEndCounts } from '../../application/open-ends';

/** Counts over the sites in `s`; ?1 is the project, or null for one site. */
const COUNTS = `SELECT
  (SELECT count(*) FROM worksites w WHERE w.project_id = ?1 AND w.state = 'active') AS "sites",
  (SELECT count(*) FROM work_orders o JOIN s ON s.id = o.worksite_id
    WHERE o.state <> 'accepted') AS "work-orders",
  (SELECT count(*) FROM snags n JOIN s ON s.id = n.worksite_id
    WHERE n.state <> 'accepted') AS "snags",
  (SELECT count(*) FROM purchase_requests r JOIN s ON s.id = r.worksite_id
    WHERE r.state = 'open') AS "purchase-requests",
  (SELECT count(*) FROM purchase_orders p JOIN s ON s.id = p.worksite_id
    WHERE p.state = 'ordered') AS "purchase-orders",
  (SELECT count(*) FROM tools t JOIN s ON s.id = t.worksite_id
    WHERE t.gone_on IS NULL) AS "tools",
  (SELECT count(*) FROM expense_receipts e JOIN s ON s.id = e.worksite_id
    WHERE e.state = 'submitted') AS "receipts",
  (SELECT count(*) FROM invoices i WHERE i.project_id = ?1 AND i.state = 'draft')
    AS "draft-invoices",
  (SELECT count(*) FROM held_amounts h WHERE h.project_id = ?1 AND h.amount_cents >
    (SELECT coalesce(sum(r.amount_cents), 0) FROM held_releases r
      WHERE r.held_id = h.id AND r.released_on IS NOT NULL)) AS "held-amounts",
  (SELECT count(*) FROM site_power_cards c JOIN s ON s.id = c.worksite_id
    WHERE c.connected_on IS NOT NULL AND c.ended_on IS NULL) AS "site-power"`;

/** Reads what is still open on a project or a site (BC40, ADR 0216). */
export class D1OpenEnds {
  constructor(private readonly db: D1Database) {}

  ofProject(id: string): Promise<OpenEndCounts> {
    return this.count("SELECT id FROM worksites WHERE project_id = ?1 AND state = 'active'", [id]);
  }

  ofSite(id: string): Promise<OpenEndCounts> {
    return this.count('SELECT id FROM worksites WHERE id = ?2', [null, id]);
  }

  private async count(sites: string, values: (string | null)[]): Promise<OpenEndCounts> {
    const row = await this.db
      .prepare(`WITH s AS (${sites}) ${COUNTS}`)
      .bind(...values)
      .first<OpenEndCounts>();
    if (row === null) throw new Error('No counts');
    return row;
  }
}
