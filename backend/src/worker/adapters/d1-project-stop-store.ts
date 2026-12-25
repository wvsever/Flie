import type {
  ProjectStop,
  ProjectStopStore,
  StopGoods,
  StopLine,
  StopOffice,
  StopOrder,
  StopShift,
  StopWork,
} from '../../application/project-stops';
import { liveOrigin } from './d1-invoice-store';

interface Row {
  project_id: string;
  reason: ProjectStop['reason'];
  stopped_on: string;
  told: ProjectStop['told'];
  contract_on: string | null;
  fixed_price: ProjectStop['fixedPrice'];
  done: string;
  materials: string;
  received_cents: number | null;
  version: number;
}

/**
 * A job that stops (BC93, ADR 0147). Each change is written with an audit event on the project,
 * which holds the version and never a day, a reason or an amount.
 */
export class D1ProjectStopStore implements ProjectStopStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(projectId: string): Promise<ProjectStop | null> {
    const row = await this.db
      .prepare('SELECT * FROM project_stops WHERE project_id = ?')
      .bind(projectId)
      .first<Row>();
    return row === null
      ? null
      : {
          projectId: row.project_id,
          reason: row.reason,
          stoppedOn: row.stopped_on,
          told: row.told,
          contractOn: row.contract_on,
          fixedPrice: row.fixed_price,
          done: JSON.parse(row.done) as ProjectStop['done'],
          materials: JSON.parse(row.materials) as ProjectStop['materials'],
          receivedCents: row.received_cents,
          version: row.version,
        };
  }

  async siteIds(projectId: string): Promise<string[]> {
    const rows = await this.db
      .prepare('SELECT id FROM worksites WHERE project_id = ? ORDER BY id')
      .bind(projectId)
      .all<{ id: string }>();
    return rows.results.map((row) => row.id);
  }

  async work(siteIds: readonly string[], after: string): Promise<StopWork> {
    const sites = JSON.stringify(siteIds);
    const [booked, delivered, shifts] = await this.db.batch([
      this.db
        .prepare(
          `SELECT 'booked' AS source, m.item, m.unit, sum(m.quantity_thousandths) AS quantityThousandths
           FROM work_order_materials m JOIN work_orders o ON o.id = m.work_order_id
           WHERE o.worksite_id IN (SELECT value FROM json_each(?)) AND m.reverses_id IS NULL
             AND NOT EXISTS (SELECT 1 FROM work_order_materials r WHERE r.reverses_id = m.id)
           GROUP BY m.item, m.unit ORDER BY m.item LIMIT 300`,
        )
        .bind(sites),
      this.db
        .prepare(
          `SELECT 'delivered' AS source, l.item, l.unit,
             sum(d.quantity_thousandths) AS quantityThousandths,
             -- One line without a price leaves the whole amount unknown.
             CASE WHEN count(l.unit_price_cents) = count(*) THEN CAST(round(sum(
               d.quantity_thousandths * l.unit_price_cents) / 1000.0) AS INTEGER) END AS amountCents
           FROM purchase_delivery_lines d
           JOIN purchase_deliveries v ON v.id = d.delivery_id AND v.state = 'recorded'
           JOIN purchase_orders o ON o.id = v.order_id
           JOIN purchase_order_lines l ON l.order_id = o.id AND l.position = d.order_line
           WHERE o.worksite_id IN (SELECT value FROM json_each(?)) AND d.quantity_thousandths > 0
           GROUP BY l.item, l.unit ORDER BY l.item LIMIT 300`,
        )
        .bind(sites),
      this.db
        .prepare(
          `SELECT h.shift_date AS date, s.id AS worksiteId, s.label AS worksiteLabel,
             count(DISTINCT h.worker_id) AS people
           FROM shifts h JOIN worksites s ON s.id = h.worksite_id
           WHERE h.worksite_id IN (SELECT value FROM json_each(?)) AND h.shift_date > ?
           GROUP BY h.shift_date, s.id ORDER BY h.shift_date, s.label LIMIT 200`,
        )
        .bind(sites, after),
    ]);
    return {
      goods: [...(booked?.results ?? []), ...(delivered?.results ?? [])] as StopGoods[],
      shifts: (shifts?.results ?? []) as StopShift[],
    };
  }

  async office(projectId: string): Promise<StopOffice> {
    const [lines, invoiced, orders, contract, own] = await this.db.batch([
      this.db
        .prepare(
          `SELECT l.id, r.title AS quotationTitle, l.description, l.net_cents AS netCents,
             CAST(round(l.quantity_thousandths * l.unit_cost_cents / 1000.0) AS INTEGER) AS costCents,
             l.tax_code_id AS taxCodeId
           FROM quotation_lines l JOIN quotation_revisions r ON r.id = l.revision_id
           JOIN quotations q ON q.id = r.quotation_id
           WHERE q.project_id = ? AND r.state = 'accepted' AND r.number = (
             SELECT max(n.number) FROM quotation_revisions n
             WHERE n.quotation_id = q.id AND n.state = 'accepted')
           ORDER BY q.created_at, q.id, l.position LIMIT 400`,
        )
        .bind(projectId),
      // The net of a credit note is stored below zero.
      this.db
        .prepare(
          `SELECT l.tax_code_id AS taxCodeId, sum(l.net_cents) AS netCents
           FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id
           WHERE i.project_id = ? AND i.state = 'issued'
           GROUP BY l.tax_code_id ORDER BY l.tax_code_id`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT o.id, o.supplier_name AS supplierName, o.reference, o.expected_on AS expectedOn
           FROM purchase_orders o JOIN worksites s ON s.id = o.worksite_id
           WHERE s.project_id = ? AND o.state = 'ordered' ORDER BY o.ordered_on, o.id LIMIT 200`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT COALESCE((SELECT contract_on FROM project_acceptances WHERE project_id = ?1),
             (SELECT min(c.signed_on) FROM quotation_contract_checks c
              JOIN quotations q ON q.id = c.quotation_id WHERE q.project_id = ?1)) AS signed,
             EXISTS (SELECT 1 FROM public_contracts WHERE project_id = ?1) AS public`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT i.id, i.number FROM invoice_origins o JOIN invoices i ON i.id = o.invoice_id
           WHERE o.kind = 'project-stop' AND i.project_id = ? AND ${liveOrigin('i')} LIMIT 1`,
        )
        .bind(projectId),
    ]);
    const invoicedByTax = (invoiced?.results ?? []) as StopOffice['invoicedByTax'];
    const known = contract?.results[0] as { signed: string | null; public: number } | undefined;
    return {
      lines: (lines?.results ?? []) as StopLine[],
      invoicedCents: invoicedByTax.reduce((sum, { netCents }) => sum + netCents, 0),
      invoicedByTax,
      invoice: (own?.results[0] as { id: string; number: string | null } | undefined) ?? null,
      orders: (orders?.results ?? []) as StopOrder[],
      knownContractOn: known?.signed ?? null,
      publicContract: known?.public === 1,
    };
  }

  async approvedSpan(siteIds: readonly string[]): Promise<{ first: string; last: string } | null> {
    // Time at the sites: a start recorded there, linked there later, or added there.
    const row = await this.db
      .prepare(
        `WITH sites AS (SELECT value AS id FROM json_each(?)), found AS (
           SELECT e.worker_id, e.occurred_at FROM time_events e
             WHERE e.worksite_id IN (SELECT id FROM sites)
           UNION ALL SELECT e.worker_id, e.occurred_at FROM time_events e
             JOIN time_corrections k ON k.event_id = e.id WHERE k.worksite_id IN (SELECT id FROM sites)
           UNION ALL SELECT d.worker_id, d.occurred_at FROM time_adjustments d
             WHERE d.kind = 'add' AND d.worksite_id IN (SELECT id FROM sites))
         SELECT min(t.week_start) AS first, max(t.week_start) AS last FROM timesheets t
         WHERE t.state = 'approved' AND EXISTS (SELECT 1 FROM found f
           WHERE f.worker_id = t.worker_id AND f.occurred_at >= date(t.week_start, '-1 day')
             AND f.occurred_at < date(t.week_start, '+8 days'))`,
      )
      .bind(JSON.stringify(siteIds))
      .first<{ first: string | null; last: string | null }>();
    return row?.first != null && row.last !== null ? { first: row.first, last: row.last } : null;
  }

  async approvedWeeks(
    first: string,
    last: string,
  ): Promise<{ workerId: string; weekStart: string }[]> {
    const rows = await this.db
      .prepare(
        `SELECT worker_id AS workerId, week_start AS weekStart FROM timesheets
         WHERE state = 'approved' AND week_start BETWEEN ? AND ?`,
      )
      .bind(first, last)
      .all<{ workerId: string; weekStart: string }>();
    return rows.results;
  }

  /** Written only when the statement before it changed a row. */
  private audit(
    action: string,
    projectId: string,
    metadata: object,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'project', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, projectId, at, JSON.stringify(metadata));
  }

  async save(value: ProjectStop, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO project_stops (project_id, reason, stopped_on, told, contract_on, fixed_price,
             done, materials, received_cents, version, created_at, updated_at)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?11
           WHERE ?10 = 1 OR EXISTS (SELECT 1 FROM project_stops WHERE project_id = ?1)
           ON CONFLICT (project_id) DO UPDATE SET reason = excluded.reason,
             stopped_on = excluded.stopped_on, told = excluded.told,
             contract_on = excluded.contract_on, fixed_price = excluded.fixed_price,
             done = excluded.done, materials = excluded.materials,
             received_cents = excluded.received_cents, version = excluded.version,
             updated_at = excluded.updated_at
           WHERE project_stops.version = excluded.version - 1`,
        )
        .bind(
          value.projectId,
          value.reason,
          value.stoppedOn,
          value.told,
          value.contractOn,
          value.fixedPrice,
          JSON.stringify(value.done),
          JSON.stringify(value.materials),
          value.receivedCents,
          value.version,
          at,
        ),
      this.audit('project.stop-saved', value.projectId, { version: value.version }, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(projectId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM project_stops WHERE project_id = ?').bind(projectId),
      this.audit('project.stop-removed', projectId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
