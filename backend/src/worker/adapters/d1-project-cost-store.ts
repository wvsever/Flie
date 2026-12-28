import type {
  EstimatedKind,
  HiredTool,
  ProjectCostList,
  ProjectCosts,
  ProjectCostSummary,
  ProjectCostStore,
} from '../../application/project-costs';

/** The sums of BC10's cost comparison (ADR 0191), in one batch. Nothing is stored. */
export class D1ProjectCostStore implements ProjectCostStore {
  constructor(private readonly db: D1Database) {}

  async read(projectId: string): Promise<ProjectCosts> {
    const [estimated, recorded] = await this.db.batch([
      // The current accepted version of each quotation, as the stop sheet reads it.
      this.db
        .prepare(
          `SELECT l.kind, count(*) AS lines, sum(l.unit_cost_cents IS NULL) AS withoutCost,
             CAST(COALESCE(sum(round(l.quantity_thousandths * l.unit_cost_cents / 1000.0)), 0)
               AS INTEGER) AS costCents,
             sum(CASE WHEN l.unit = 'hour' THEN l.quantity_thousandths ELSE 0 END) AS hoursThousandths
           FROM quotation_lines l JOIN quotation_revisions r ON r.id = l.revision_id
           JOIN quotations q ON q.id = r.quotation_id
           WHERE q.project_id = ? AND r.state = 'accepted' AND r.number = (
             SELECT max(n.number) FROM quotation_revisions n
             WHERE n.quotation_id = q.id AND n.state = 'accepted')
           GROUP BY l.kind`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT
             (SELECT count(*) FROM supplier_invoices WHERE project_id = ?1) AS invoices,
             (SELECT COALESCE(sum(CASE kind WHEN 'credit-note' THEN -net_cents ELSE net_cents END), 0)
              FROM supplier_invoices WHERE project_id = ?1) AS invoicedCents,
             (SELECT count(*) FROM expense_receipts e JOIN worksites s ON s.id = e.worksite_id
              WHERE s.project_id = ?1 AND e.state = 'approved') AS receipts,
             (SELECT COALESCE(sum(e.amount_cents), 0) FROM expense_receipts e
              JOIN worksites s ON s.id = e.worksite_id
              WHERE s.project_id = ?1 AND e.state = 'approved') AS receiptCents,
             (SELECT count(*) FROM purchase_orders o JOIN worksites s ON s.id = o.worksite_id
              WHERE s.project_id = ?1 AND o.state <> 'cancelled' AND NOT EXISTS (
                SELECT 1 FROM supplier_invoice_orders m WHERE m.order_id = o.id)
                AND NOT EXISTS (
                SELECT 1 FROM supplier_invoice_more_lines m WHERE m.order_id = o.id)) AS orders`,
        )
        .bind(projectId),
    ]);
    const row = (recorded?.results[0] ?? {}) as Partial<Record<string, number>>;
    return {
      estimated: (estimated?.results ?? []) as EstimatedKind[],
      invoices: { count: row['invoices'] ?? 0, netCents: row['invoicedCents'] ?? 0 },
      receipts: { count: row['receipts'] ?? 0, amountCents: row['receiptCents'] ?? 0 },
      ordersWithoutInvoice: row['orders'] ?? 0,
    };
  }

  async hired(projectId: string | null): Promise<HiredTool[]> {
    const { results } = await this.db
      .prepare(
        `SELECT t.id, t.name, t.identifier, t.owner, t.hired_on AS hiredOn, t.gone_on AS goneOn,
           t.day_cost_cents AS dayCostCents, p.placed_on AS placedOn, p.recorded_at AS recordedAt,
           s.project_id AS projectId
         FROM tools t JOIN tool_places p ON p.tool_id = t.id
         LEFT JOIN worksites s ON s.id = p.worksite_id
         WHERE t.ownership <> 'own' AND t.hired_on IS NOT NULL AND t.id IN (
           SELECT h.tool_id FROM tool_places h JOIN worksites w ON w.id = h.worksite_id
           WHERE w.project_id = ?1 OR (
             ?1 IS NULL AND w.project_id IN (SELECT id FROM projects WHERE state = 'active')))
         ORDER BY t.name COLLATE NOCASE, t.id, p.recorded_at, p.rowid`,
      )
      .bind(projectId)
      .all<Omit<HiredTool, 'places'> & HiredTool['places'][number]>();
    const tools = new Map<string, HiredTool & { places: HiredTool['places'][number][] }>();
    for (const { placedOn, recordedAt, projectId, ...tool } of results) {
      const known = tools.get(tool.id) ?? { ...tool, places: [] };
      known.places.push({ projectId, placedOn, recordedAt });
      tools.set(tool.id, known);
    }
    return [...tools.values()];
  }

  async list(): Promise<ProjectCostList> {
    const [projects, unlinked] = await this.db.batch([
      this.db.prepare(
        `WITH current AS (
           SELECT q.project_id, r.id, r.net_cents FROM quotation_revisions r
           JOIN quotations q ON q.id = r.quotation_id
           WHERE r.state = 'accepted' AND r.number = (
             SELECT max(n.number) FROM quotation_revisions n
             WHERE n.quotation_id = q.id AND n.state = 'accepted')),
         quoted AS (SELECT project_id, sum(net_cents) AS cents FROM current GROUP BY project_id),
         planned AS (
           SELECT c.project_id, count(l.unit_cost_cents) AS costed,
             sum(l.unit_cost_cents IS NULL) AS withoutCost,
             CAST(COALESCE(sum(round(l.quantity_thousandths * l.unit_cost_cents / 1000.0)), 0)
               AS INTEGER) AS cents
           FROM current c JOIN quotation_lines l ON l.revision_id = c.id
           WHERE l.kind <> 'labour' GROUP BY c.project_id),
         -- A credit note's own total is negative on the company's invoices, not on a supplier's.
         invoiced AS (SELECT project_id, sum(net_cents) AS cents FROM invoices
           WHERE state = 'issued' GROUP BY project_id),
         bought AS (
           SELECT project_id,
             sum(CASE kind WHEN 'credit-note' THEN -net_cents ELSE net_cents END) AS cents
           FROM supplier_invoices WHERE project_id IS NOT NULL GROUP BY project_id),
         paid AS (SELECT s.project_id, sum(e.amount_cents) AS cents
           FROM expense_receipts e JOIN worksites s ON s.id = e.worksite_id
           WHERE e.state = 'approved' GROUP BY s.project_id)
         SELECT p.id AS projectId, p.label AS projectLabel,
           COALESCE(quoted.cents, 0) AS quotedCents,
           COALESCE(invoiced.cents, 0) AS invoicedCents,
           CASE WHEN planned.costed > 0 THEN planned.cents END AS estimatedCents,
           COALESCE(planned.withoutCost, 0) AS withoutCost,
           COALESCE(bought.cents, 0) + COALESCE(paid.cents, 0) AS recordedCents
         FROM projects p
         LEFT JOIN quoted ON quoted.project_id = p.id
         LEFT JOIN planned ON planned.project_id = p.id
         LEFT JOIN invoiced ON invoiced.project_id = p.id
         LEFT JOIN bought ON bought.project_id = p.id
         LEFT JOIN paid ON paid.project_id = p.id
         WHERE p.state = 'active' ORDER BY p.label COLLATE NOCASE, p.id`,
      ),
      this.db.prepare('SELECT count(*) AS count FROM supplier_invoices WHERE project_id IS NULL'),
    ]);
    return {
      projects: (projects?.results ?? []) as ProjectCostSummary[],
      unlinkedInvoices: (unlinked?.results[0] as { count: number } | undefined)?.count ?? 0,
    };
  }
}
