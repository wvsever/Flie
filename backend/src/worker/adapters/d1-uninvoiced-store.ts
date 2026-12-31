import {
  COUNTED_MONTHS,
  type OrderWithoutInvoice,
  type UninvoicedFound,
  type UninvoicedStore,
} from '../../application/uninvoiced-work';
import { localDateIn, type LocalDate } from '../../domain/dates';
import { monthsLater } from '../../domain/maintenance-dates';
import {
  monthStart,
  openPeriods,
  projectsToInvoice,
  subcontractWithoutInvoice,
  type BilledContract,
  type LatestInvoice,
  type OpenWork,
  type SubcontractStart,
} from '../../domain/uninvoiced-work';
import { liveOrigin } from './d1-invoice-store';

/** What issued invoices, or drafts, bill of a source and no credit note took back. */
const billed = (kind: string, key: string, state: 'issued' | 'draft'): string => `
  FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id
  WHERE l.source_kind = '${kind}' AND l.source_key = ${key} AND l.released_by_line_id IS NULL
    AND i.state = '${state}'`;
const minutes = (state: 'issued' | 'draft'): string =>
  `(SELECT COALESCE(SUM(l.source_quantity), 0)
    ${billed('approved-week', "t.worker_id || '/' || t.week_start", state)})`;

/**
 * Approved weeks with hours no issued invoice bills, per project and week and never per worker. An
 * approved week holds one total, so a week on two projects is listed under both, marked as shared.
 */
const HOURS = `WITH weeks AS (
    SELECT * FROM (
      SELECT t.worker_id, t.week_start,
        CAST(round(COALESCE(json_extract(t.snapshot, '$.totalMs'), 0) / 60000.0) AS INTEGER)
          - ${minutes('issued')} AS open,
        ${minutes('draft')} AS draft
      FROM timesheets t
      WHERE t.state = 'approved' AND t.week_start >= ?1 AND t.week_start < ?2)
    WHERE open > 0),
  places AS (
    SELECT w.worker_id, w.week_start, s.project_id
    FROM weeks w JOIN time_events e ON e.worker_id = w.worker_id
      AND e.occurred_at >= w.week_start AND e.occurred_at < date(w.week_start, '+7 days')
      JOIN worksites s ON s.id = e.worksite_id
    UNION SELECT w.worker_id, w.week_start, s.project_id
    FROM weeks w JOIN time_events e ON e.worker_id = w.worker_id
      AND e.occurred_at >= w.week_start AND e.occurred_at < date(w.week_start, '+7 days')
      JOIN time_corrections k ON k.event_id = e.id JOIN worksites s ON s.id = k.worksite_id
    UNION SELECT w.worker_id, w.week_start, s.project_id
    FROM weeks w JOIN time_adjustments d ON d.worker_id = w.worker_id AND d.kind = 'add'
      AND d.occurred_at >= w.week_start AND d.occurred_at < date(w.week_start, '+7 days')
      JOIN worksites s ON s.id = d.worksite_id)
  SELECT project_id AS projectId, week_start AS day, count(*) AS count, sum(open) AS minutes,
    sum(draft > 0) AS onDraft, sum(projects > 1) AS shared
  FROM (SELECT p.project_id, w.week_start, w.open, w.draft,
      count(*) OVER (PARTITION BY w.worker_id, w.week_start) AS projects
    FROM places p JOIN weeks w ON w.worker_id = p.worker_id AND w.week_start = p.week_start
    WHERE p.project_id IS NOT NULL)
  GROUP BY project_id, week_start`;

/**
 * Accepted work orders and booked material without an issued invoice, with the moment of each. The
 * day is worked out in the company's time zone afterwards, so the bounds are a day wider here.
 */
const ITEMS = `SELECT s.project_id AS projectId, 'work-orders' AS kind, a.at,
    EXISTS (SELECT 1 ${billed('work-order', 'a.id', 'draft')}) AS onDraft
  FROM (SELECT o.id, o.worksite_id, COALESCE((SELECT max(c.occurred_at) FROM work_order_changes c
      WHERE c.work_order_id = o.id AND c.action = 'accept'), o.updated_at) AS at
    FROM work_orders o WHERE o.state = 'accepted' AND o.updated_at >= date(?1, '-1 day')) a
    JOIN worksites s ON s.id = a.worksite_id
  WHERE s.project_id IS NOT NULL AND a.at >= date(?1, '-1 day') AND a.at < date(?2, '+1 day')
    AND NOT EXISTS (SELECT 1 ${billed('work-order', 'a.id', 'issued')})
  UNION ALL SELECT s.project_id, 'material', m.booked_at,
    EXISTS (SELECT 1 ${billed('material-booking', 'm.id', 'draft')})
  FROM work_order_materials m JOIN work_orders o ON o.id = m.work_order_id
    JOIN worksites s ON s.id = o.worksite_id
  WHERE s.project_id IS NOT NULL AND m.reverses_id IS NULL
    AND m.booked_at >= date(?1, '-1 day') AND m.booked_at < date(?2, '+1 day')
    AND NOT EXISTS (SELECT 1 FROM work_order_materials r WHERE r.reverses_id = m.id)
    AND NOT EXISTS (SELECT 1 ${billed('material-booking', 'm.id', 'issued')})`;

/** Maintenance contracts invoiced per period, with the periods on an invoice or a draft. */
const CONTRACTS = `SELECT s.project_id AS projectId, c.starts_on AS startsOn, c.ends_on AS endsOn,
    c.ended_on AS endedOn, c.renewal_months AS renewalMonths, c.billing_months AS billingMonths,
    c.price_cents AS priceCents,
    (SELECT json_group_array(json_object('from', o.period_from, 'to', o.period_to,
        'issued', i.state = 'issued'))
      FROM invoice_origins o JOIN invoices i ON i.id = o.invoice_id
      WHERE o.contract_id = c.id AND ${liveOrigin('i')}) AS invoices
  FROM maintenance_contracts c JOIN worksites s ON s.id = c.worksite_id
  WHERE c.billing_months IS NOT NULL AND s.project_id IS NOT NULL`;

/** Extra work the customer approved, at the prices of that version, less what was invoiced. */
const EXTRAS = `WITH RECURSIVE approved (id, project_id, answered_on) AS (
    SELECT r.id, q.project_id, a.answered_on
    FROM quotation_extras e JOIN quotations q ON q.id = e.quotation_id
      JOIN quotation_revisions r ON r.quotation_id = q.id AND r.state = 'accepted'
      JOIN quotation_answers a ON a.revision_id = r.id AND a.answer = 'approved'
    WHERE r.number = (SELECT max(n.number) FROM quotation_revisions n
      WHERE n.quotation_id = q.id AND n.state = 'accepted')),
  origin (line_id, id, source_id) AS (
    SELECT l.id, l.id, l.source_line_id
    FROM approved a JOIN quotation_lines l ON l.revision_id = a.id
    UNION ALL SELECT o.line_id, p.id, p.source_line_id
    FROM origin o JOIN quotation_lines p ON p.id = o.source_id)
  SELECT projectId, day, count(*) AS count, sum(onDraft) AS onDraft,
    CAST(sum(round(open * price / 1000.0)) AS INTEGER) AS cents
  FROM (SELECT a.project_id AS projectId, a.answered_on AS day, l.unit_price_cents AS price,
      l.quantity_thousandths - (SELECT COALESCE(SUM(l.source_quantity), 0)
        ${billed('quotation-line', 'k.id', 'issued')}) AS open,
      EXISTS (SELECT 1 ${billed('quotation-line', 'k.id', 'draft')}) AS onDraft
    FROM approved a JOIN quotation_lines l ON l.revision_id = a.id
      JOIN origin k ON k.line_id = l.id AND k.source_id IS NULL)
  WHERE open > 0 GROUP BY projectId, day`;

/** What issued invoices did not claim yet of an active project's contract value. */
const CONTRACT_VALUE = `SELECT * FROM (SELECT p.id AS projectId,
      p.contract_value_excl_vat_cents - (SELECT COALESCE(SUM(l.source_quantity), 0)
        ${billed('progress', 'p.id', 'issued')}) AS cents,
      EXISTS (SELECT 1 ${billed('progress', 'p.id', 'draft')}) AS onDraft
    FROM projects p WHERE p.state = 'active' AND p.contract_value_excl_vat_cents IS NOT NULL)
  WHERE cents > 0`;

/**
 * The hours in which somebody of another company started on a site, never who: the site as linked
 * later, without voided starts, with the starts a supervisor added. Agencies are left out: their
 * hours are compared per week on their own page (BC15).
 */
const SUBCONTRACT = `WITH starts AS (
    SELECT e.worker_id, e.occurred_at, COALESCE(k.worksite_id, e.worksite_id) AS worksite_id
    FROM time_events e LEFT JOIN time_corrections k ON k.event_id = e.id
    WHERE e.event_type = 'start' AND e.occurred_at >= date(?1, '-1 day')
      AND e.occurred_at < date(?2, '+1 day')
      AND NOT EXISTS (SELECT 1 FROM time_adjustments v
        WHERE v.target_event_id = e.id AND v.kind = 'void')
    UNION ALL SELECT d.worker_id, d.occurred_at, d.worksite_id FROM time_adjustments d
    WHERE d.kind = 'add' AND d.event_type = 'start' AND d.occurred_at >= date(?1, '-1 day')
      AND d.occurred_at < date(?2, '+1 day'))
  SELECT DISTINCT m.id AS employerId, m.display_name AS employerName, o.number AS companyNumber,
    p.id AS projectId, p.label AS projectLabel, s.label AS worksiteLabel,
    substr(t.occurred_at, 1, 13) || ':00:00Z' AS at
  FROM starts t JOIN worksites s ON s.id = t.worksite_id
    JOIN engagements g ON g.worker_id = t.worker_id AND g.starts_on <= substr(t.occurred_at, 1, 10)
      AND (g.ends_on IS NULL OR g.ends_on >= substr(t.occurred_at, 1, 10))
    JOIN employers m ON m.id = g.employer_id AND m.own_company = 0 AND m.temporary_agency = 0
    LEFT JOIN projects p ON p.id = s.project_id
    LEFT JOIN employer_official_ids o ON o.employer_id = m.id AND o.kind = 'enterprise'
  LIMIT 20000`;

/** The last invoice of each supplier, per project it was linked to. */
const LAST_INVOICES = `SELECT company_number AS companyNumber, project_id AS projectId,
    max(issued_on) AS issuedOn
  FROM supplier_invoices WHERE kind = 'invoice' AND issued_on >= ?1
  GROUP BY company_number, project_id`;

const DISMISSALS = `SELECT project_id AS projectId, kind, through, reason
  FROM uninvoiced_dismissals`;

/**
 * The work with a day of its own, in the order `readDatedWork` reads it. ?1 is the first day, ?2 the
 * day it stops before.
 */
export const datedWorkStatements = (
  db: D1Database,
  from: LocalDate,
  before: LocalDate,
): D1PreparedStatement[] => [
  db.prepare(HOURS).bind(from, before),
  db.prepare(ITEMS).bind(from, before),
  db.prepare(CONTRACTS),
  db.prepare(DISMISSALS),
  // A company that makes its invoices elsewhere is not asked for them here.
  db.prepare("SELECT EXISTS (SELECT 1 FROM invoices WHERE state = 'issued') AS used"),
];

/** Work of the last months that ended: from when, and the running month it stops before. */
export const uninvoicedDays = (today: LocalDate): readonly [LocalDate, LocalDate] => [
  monthsLater(monthStart(today), -COUNTED_MONTHS),
  monthStart(today),
];

const NOTHING = { count: 1, minutes: 0, cents: 0, onDraft: 0, shared: 0 };

export function readDatedWork(
  results: readonly (D1Result | undefined)[],
  from: LocalDate,
  before: LocalDate,
  timeZone: string,
): UninvoicedFound & { readonly used: boolean } {
  const [hours, items, contracts, dismissals, used] = results;
  type Item = Pick<OpenWork, 'projectId' | 'kind' | 'onDraft'> & { at: string };
  return {
    work: [
      ...((hours?.results ?? []) as Partial<OpenWork>[]).map(
        (row) => ({ ...NOTHING, ...row, kind: 'hours' }) as OpenWork,
      ),
      ...((items?.results ?? []) as Item[])
        .map(({ at, ...row }) => ({
          ...NOTHING,
          ...row,
          day: localDateIn(new Date(at), timeZone),
        }))
        .filter(({ day }) => day >= from && day < before),
      ...(
        (contracts?.results ?? []) as (Omit<BilledContract, 'invoices'> & { invoices: string })[]
      ).flatMap((row) =>
        openPeriods(
          { ...row, invoices: JSON.parse(row.invoices) as BilledContract['invoices'] },
          from,
          before,
        ),
      ),
    ],
    dismissals: (dismissals?.results ?? []) as UninvoicedFound['dismissals'][number][],
    used: (used?.results[0] as { used: number } | undefined)?.used === 1,
  };
}

/** Projects to invoice, counted alike on the Overview and in the weekly office e-mail. */
export function uninvoicedCount(
  results: readonly (D1Result | undefined)[],
  today: LocalDate,
  timeZone: string,
): number {
  const { used, work, dismissals } = readDatedWork(results, ...uninvoicedDays(today), timeZone);
  return used ? projectsToInvoice(work, dismissals, today) : 0;
}

/** Finished work without an invoice (BC96, ADR 0227). Only what is dismissed is stored. */
export class D1UninvoicedStore implements UninvoicedStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async read(
    from: LocalDate,
    today: LocalDate,
    timeZone: string,
  ): ReturnType<UninvoicedStore['read']> {
    // Work of today counts too.
    const before = new Date(Date.parse(`${today}T00:00:00Z`) + 86_400_000)
      .toISOString()
      .slice(0, 10);
    const dated = datedWorkStatements(this.db, from, before);
    const results = await this.db.batch([
      ...dated,
      this.db.prepare(EXTRAS),
      this.db.prepare(CONTRACT_VALUE),
      this.db.prepare(
        "SELECT id, label, state = 'archived' AS archived FROM projects ORDER BY label COLLATE NOCASE, id",
      ),
      this.db
        .prepare(
          `SELECT count(*) AS n FROM work_orders o JOIN worksites s ON s.id = o.worksite_id
           WHERE o.state = 'accepted' AND o.updated_at >= ?1 AND s.project_id IS NULL`,
        )
        .bind(from),
      this.db
        .prepare(
          `SELECT o.id, o.supplier_name AS supplierName, o.reference, o.ordered_on AS orderedOn,
             s.label AS worksiteLabel, p.label AS projectLabel,
             max(d.delivered_on) AS lastDeliveredOn
           FROM purchase_deliveries d JOIN purchase_orders o ON o.id = d.order_id
             JOIN worksites s ON s.id = o.worksite_id LEFT JOIN projects p ON p.id = s.project_id
           WHERE d.state = 'recorded' AND d.delivered_on >= ?1 AND o.state <> 'cancelled'
             AND NOT EXISTS (SELECT 1 FROM supplier_invoice_orders m WHERE m.order_id = o.id)
             AND NOT EXISTS (SELECT 1 FROM supplier_invoice_more_lines m WHERE m.order_id = o.id)
           GROUP BY o.id ORDER BY lastDeliveredOn, o.id LIMIT 500`,
        )
        .bind(from),
      this.db.prepare(SUBCONTRACT).bind(from, monthStart(today)),
      this.db.prepare(LAST_INVOICES).bind(from),
    ]);
    const [extras, values, projects, without, orders, starts, invoices] = results.slice(
      dated.length,
    );
    const { work, dismissals } = readDatedWork(results, from, before, timeZone);
    const undated = (kind: OpenWork['kind'], rows: D1Result | undefined): OpenWork[] =>
      ((rows?.results ?? []) as Partial<OpenWork>[]).map(
        (row) => ({ ...NOTHING, day: null, ...row, kind }) as OpenWork,
      );
    return {
      work: [...work, ...undated('extras', extras), ...undated('contract', values)],
      dismissals,
      projects: (
        (projects?.results ?? []) as { id: string; label: string; archived: number }[]
      ).map((row) => ({ ...row, archived: row.archived === 1 })),
      ordersWithoutProject: (without?.results[0] as { n: number } | undefined)?.n ?? 0,
      orders: (orders?.results ?? []) as OrderWithoutInvoice[],
      subcontractors: subcontractWithoutInvoice(
        (starts?.results ?? []) as unknown as SubcontractStart[],
        (invoices?.results ?? []) as unknown as LatestInvoice[],
        from,
        monthStart(today),
        (at) => localDateIn(new Date(at), timeZone),
      ),
    };
  }

  /** Names the project and the kind of work, not the reason. */
  private audit(
    action: string,
    projectId: string,
    kind: string,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'project', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, projectId, at, JSON.stringify({ kind }));
  }

  async dismiss(
    { projectId, kind, through, reason }: Parameters<UninvoicedStore['dismiss']>[0],
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO uninvoiced_dismissals (project_id, kind, through, reason, updated_at)
           SELECT id, ?2, ?3, ?4, ?5 FROM projects WHERE id = ?1
           ON CONFLICT (project_id, kind)
             DO UPDATE SET through = ?3, reason = ?4, updated_at = ?5`,
        )
        .bind(projectId, kind, through, reason, at),
      this.audit('project.work-not-invoiced', projectId, kind, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async restore(projectId: string, kind: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare('DELETE FROM uninvoiced_dismissals WHERE project_id = ? AND kind = ?')
        .bind(projectId, kind),
      this.audit('project.work-to-invoice', projectId, kind, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
