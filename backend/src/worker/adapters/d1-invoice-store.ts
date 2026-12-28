import type {
  AddLineOutcome,
  ApprovedWeekFacts,
  BillableQuotationLine,
  BillableSources,
  BillingProject,
  BookingFacts,
  Cap,
  EarlierDocument,
  Invoice,
  InvoiceLine,
  InvoiceOrigin,
  InvoiceLineView,
  InvoiceSettings,
  InvoiceStore,
  VatBefore,
  InvoiceSummary,
  Issue,
  QuotationLineFacts,
  RegisterEntry,
  VatConfirmation,
  WorkOrderFacts,
} from '../../application/invoice-ports';
import {
  MAX_LINES,
  type InvoiceKind,
  type InvoiceState,
  type LineKind,
  type SourceKind,
} from '../../domain/invoices';
import type { VatTreatment } from '../../domain/invoice-vat';
import { mirrorTaxCodes } from './d1-tax-code-store';
import { INVOICE_ARCHIVE_YEARS, issuedInvoiceArchiveUntilSql } from '../../domain/company-choices';

interface InvoiceRow {
  id: string;
  kind: InvoiceKind;
  project_id: string;
  credits_invoice_id: string | null;
  bill_to_name: string;
  bill_to_address: string;
  bill_to_vat_number: string | null;
  customer_reference: string | null;
  note: string | null;
  payment_term_days: number | null;
  state: InvoiceState;
  number: string | null;
  issued_on: string | null;
  due_on: string | null;
  issued_at: string | null;
  net_cents: number | null;
  tax_cents: number | null;
  gross_cents: number | null;
  seller_name: string | null;
  seller_address: string | null;
  seller_vat_number: string | null;
  seller_bank_account: string | null;
  archive_until: string | null;
  version: number;
  created_at: string;
  updated_at: string;
}

interface LineRow {
  id: string;
  invoice_id: string;
  position: number;
  kind: LineKind;
  description: string;
  quantity_thousandths: number;
  unit: string;
  unit_price_cents: number;
  net_cents: number;
  tax_code_id: string | null;
  tax_label: string;
  tax_rate_basis_points: number;
  tax_note: string | null;
  source_kind: SourceKind | null;
  source_id: string | null;
  source_key: string | null;
  source_quantity: number | null;
  source_revision: number | null;
  credits_line_id: string | null;
  released_by_line_id: string | null;
  created_at: string;
}

const toInvoice = (r: InvoiceRow): Invoice => ({
  id: r.id,
  kind: r.kind,
  projectId: r.project_id,
  creditsInvoiceId: r.credits_invoice_id,
  billToName: r.bill_to_name,
  billToAddress: r.bill_to_address,
  billToVatNumber: r.bill_to_vat_number,
  customerReference: r.customer_reference,
  note: r.note,
  paymentTermDays: r.payment_term_days,
  state: r.state,
  number: r.number,
  issuedOn: r.issued_on,
  dueOn: r.due_on,
  issuedAt: r.issued_at,
  netCents: r.net_cents,
  taxCents: r.tax_cents,
  grossCents: r.gross_cents,
  sellerName: r.seller_name,
  sellerAddress: r.seller_address,
  sellerVatNumber: r.seller_vat_number,
  sellerBankAccount: r.seller_bank_account,
  archiveUntil: r.archive_until,
  version: r.version,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

const toLine = (r: LineRow): InvoiceLine => ({
  id: r.id,
  invoiceId: r.invoice_id,
  position: r.position,
  kind: r.kind,
  description: r.description,
  quantityThousandths: r.quantity_thousandths,
  unit: r.unit,
  unitPriceCents: r.unit_price_cents,
  netCents: r.net_cents,
  taxCodeId: r.tax_code_id,
  taxLabel: r.tax_label,
  taxRateBasisPoints: r.tax_rate_basis_points,
  taxNote: r.tax_note,
  sourceKind: r.source_kind,
  sourceId: r.source_id,
  sourceKey: r.source_key,
  sourceQuantity: r.source_quantity,
  sourceRevision: r.source_revision,
  creditsLineId: r.credits_line_id,
  releasedByLineId: r.released_by_line_id,
  createdAt: r.created_at,
});

/** The invoice number that bills a source while no issued credit note released it. */
const BILLED_ON = (kind: string, key: string): string => `(
  SELECT COALESCE(i.number, 'draft') FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id
  WHERE l.source_kind = '${kind}' AND l.source_key = ${key} AND l.released_by_line_id IS NULL
  LIMIT 1)`;

/** The project a work order's site belongs to. */
const ORDER_PROJECT = `(SELECT s.project_id FROM worksites s WHERE s.id = o.worksite_id)`;

/** The highest accepted version of the quotation that `quotation` names, or null. */
const CURRENT_REVISION = (quotation: string): string => `(
  SELECT MAX(n.number) FROM quotation_revisions n
  WHERE n.quotation_id = ${quotation} AND n.state = 'accepted')`;

/** Whether invoice `alias` still bills what it was started from: a draft, or not all credited. */
export const liveOrigin = (alias: string): string =>
  `(${alias}.state = 'draft' OR EXISTS (SELECT 1 FROM invoice_lines l
    WHERE l.invoice_id = ${alias}.id AND l.released_by_line_id IS NULL))`;

/**
 * Invoices and credit notes (B3, ADR 0068). Every change writes an audit event in the same batch
 * with the kind, state, version and number only: no customer, amount, description or worker.
 */
export class D1InvoiceStore implements InvoiceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<InvoiceSummary[]> {
    const rows = await this.db
      .prepare(
        `SELECT i.*, p.label AS project_label, c.number AS credits_invoice_number,
           (SELECT COUNT(*) FROM invoice_lines l WHERE l.invoice_id = i.id) AS line_count
         FROM invoices i JOIN projects p ON p.id = i.project_id
           LEFT JOIN invoices c ON c.id = i.credits_invoice_id
         ORDER BY i.state = 'issued', i.issued_at DESC, i.created_at DESC LIMIT 1000`,
      )
      .all<
        InvoiceRow & {
          project_label: string;
          credits_invoice_number: string | null;
          line_count: number;
        }
      >();
    return rows.results.map((r) => ({
      ...toInvoice(r),
      projectLabel: r.project_label,
      creditsInvoiceNumber: r.credits_invoice_number,
      lineCount: r.line_count,
    }));
  }

  async register(
    kind: InvoiceKind,
    year: number,
    after: number,
    limit: number,
  ): Promise<RegisterEntry[]> {
    const rows = await this.db
      .prepare(
        `SELECT i.id, i.number_sequence, i.number, i.issued_on, i.bill_to_name, i.bill_to_vat_number,
           i.net_cents, i.tax_cents, i.gross_cents, p.label AS project_label,
           c.number AS credits_number, c.issued_on AS credits_issued_on
         FROM invoices i JOIN projects p ON p.id = i.project_id
           LEFT JOIN invoices c ON c.id = i.credits_invoice_id
         WHERE i.kind = ? AND i.number_year = ? AND i.number_sequence > ?
         ORDER BY i.number_sequence LIMIT ?`,
      )
      .bind(kind, year, after, limit)
      .all<{
        id: string;
        number_sequence: number;
        number: string;
        issued_on: string;
        bill_to_name: string;
        bill_to_vat_number: string | null;
        net_cents: number;
        tax_cents: number;
        gross_cents: number;
        project_label: string;
        credits_number: string | null;
        credits_issued_on: string | null;
      }>();
    return rows.results.map((r) => ({
      id: r.id,
      sequence: r.number_sequence,
      number: r.number,
      issuedOn: r.issued_on,
      customer: r.bill_to_name,
      customerVatNumber: r.bill_to_vat_number,
      projectLabel: r.project_label,
      creditsNumber: r.credits_number,
      creditsIssuedOn: r.credits_issued_on,
      netCents: r.net_cents,
      taxCents: r.tax_cents,
      grossCents: r.gross_cents,
    }));
  }

  async get(id: string): Promise<Invoice | null> {
    const row = await this.db
      .prepare('SELECT * FROM invoices WHERE id = ?')
      .bind(id)
      .first<InvoiceRow>();
    return row === null ? null : toInvoice(row);
  }

  async lines(invoiceId: string): Promise<InvoiceLineView[]> {
    const rows = await this.db
      .prepare(
        `SELECT l.*, c.invoice_id AS credited_invoice_id, ci.number AS credited_number,
           ci.state AS credited_state, v.treatment, v.rules_version, v.confirmed_at
         FROM invoice_lines l
           LEFT JOIN invoice_line_vat v ON v.line_id = COALESCE(l.credits_line_id, l.id)
           LEFT JOIN invoice_lines c ON c.credits_line_id = l.id
           LEFT JOIN invoices ci ON ci.id = c.invoice_id
         WHERE l.invoice_id = ? ORDER BY l.position`,
      )
      .bind(invoiceId)
      .all<
        LineRow & {
          credited_invoice_id: string | null;
          credited_number: string | null;
          credited_state: InvoiceState | null;
          treatment: VatTreatment | null;
          rules_version: number | null;
          confirmed_at: string | null;
        }
      >();
    return rows.results.map((r) => ({
      ...toLine(r),
      creditedBy:
        r.credited_invoice_id === null
          ? null
          : {
              invoiceId: r.credited_invoice_id,
              number: r.credited_number,
              state: r.credited_state ?? 'draft',
            },
      vat:
        r.treatment === null
          ? null
          : {
              treatment: r.treatment,
              rulesVersion: r.rules_version ?? 1,
              confirmedAt: r.confirmed_at ?? '',
            },
    }));
  }

  async getLine(id: string): Promise<InvoiceLine | null> {
    const row = await this.db
      .prepare('SELECT * FROM invoice_lines WHERE id = ?')
      .bind(id)
      .first<LineRow>();
    return row === null ? null : toLine(row);
  }

  async creditNotesOf(
    invoiceId: string,
  ): Promise<{ id: string; number: string | null; state: InvoiceState }[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, number, state FROM invoices WHERE credits_invoice_id = ? ORDER BY created_at`,
      )
      .bind(invoiceId)
      .all<{ id: string; number: string | null; state: InvoiceState }>();
    return rows.results;
  }

  async previousProgress(
    projectId: string,
    invoiceId: string,
    before: string | null,
  ): Promise<number> {
    const row = await this.db
      .prepare(
        `SELECT COALESCE(SUM(l.source_quantity), 0) AS claimed
         FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id
         WHERE l.source_kind = 'progress' AND l.source_key = ?1 AND l.released_by_line_id IS NULL
           AND i.id <> ?2 AND i.state = 'issued' AND (?3 IS NULL OR i.issued_at < ?3)`,
      )
      .bind(projectId, invoiceId, before)
      .first<{ claimed: number }>();
    return row?.claimed ?? 0;
  }

  async vatBefore(invoiceId: string): Promise<VatBefore | null> {
    // Another customer of the same project can be treated differently, so the name must match.
    const { results } = await this.db
      .prepare(
        `SELECT DISTINCT p.number, p.issued_on AS issuedOn, v.treatment
         FROM invoice_line_vat v JOIN invoice_lines l ON l.id = v.line_id
           JOIN invoices p ON p.id = l.invoice_id
         WHERE p.id = (
           SELECT e.id FROM invoices i JOIN invoices e ON e.project_id = i.project_id
           WHERE i.id = ?1 AND e.id <> i.id AND e.kind = 'invoice' AND e.state = 'issued'
             AND lower(trim(e.bill_to_name)) = lower(trim(i.bill_to_name))
             AND EXISTS (SELECT 1 FROM invoice_line_vat x JOIN invoice_lines m ON m.id = x.line_id
               WHERE m.invoice_id = e.id)
           ORDER BY e.issued_at DESC, e.id LIMIT 1)
         ORDER BY v.treatment`,
      )
      .bind(invoiceId)
      .all<{ number: string; issuedOn: string; treatment: VatTreatment }>();
    const [first] = results;
    return first === undefined
      ? null
      : {
          number: first.number,
          issuedOn: first.issuedOn,
          treatments: results.map(({ treatment }) => treatment),
        };
  }

  async earlierProgressDocuments(
    projectId: string,
    invoiceId: string,
    before: string | null,
  ): Promise<EarlierDocument[]> {
    const rows = await this.db
      .prepare(
        `SELECT i.id, i.kind, i.number, i.issued_on FROM invoices i
         WHERE i.project_id = ?1 AND i.id <> ?2 AND i.state = 'issued'
           AND (?3 IS NULL OR i.issued_at < ?3)
           AND EXISTS (
             SELECT 1 FROM invoice_lines l LEFT JOIN invoice_lines o ON o.id = l.credits_line_id
             WHERE l.invoice_id = i.id
               AND ((l.source_kind = 'progress' AND l.source_key = ?1)
                 OR (o.source_kind = 'progress' AND o.source_key = ?1)))
         ORDER BY i.issued_at, i.number
         LIMIT 200`,
      )
      .bind(projectId, invoiceId, before)
      .all<{ id: string; kind: InvoiceKind; number: string; issued_on: string }>();
    return rows.results.map((r) => ({
      id: r.id,
      kind: r.kind,
      number: r.number,
      issuedOn: r.issued_on,
    }));
  }

  async wasRemoved(
    action: 'invoice.discarded' | 'invoice.line-removed',
    id: string,
  ): Promise<boolean> {
    const row = await this.db
      .prepare('SELECT 1 AS found FROM audit_events WHERE action = ? AND resource_id = ? LIMIT 1')
      .bind(action, id)
      .first<{ found: number }>();
    return row !== null;
  }

  async project(id: string): Promise<BillingProject | null> {
    const row = await this.db
      .prepare(
        'SELECT id, label, contract_value_excl_vat_cents AS value FROM projects WHERE id = ?',
      )
      .bind(id)
      .first<{ id: string; label: string; value: number | null }>();
    return row === null ? null : { id: row.id, label: row.label, contractValueCents: row.value };
  }

  async booking(id: string): Promise<BookingFacts | null> {
    const row = await this.db
      .prepare(
        `SELECT m.id, m.item, m.quantity_thousandths, m.unit, ${ORDER_PROJECT} AS project_id,
           EXISTS (SELECT 1 FROM work_order_materials r WHERE r.reverses_id = m.id) AS reversed
         FROM work_order_materials m JOIN work_orders o ON o.id = m.work_order_id
         WHERE m.id = ? AND m.reverses_id IS NULL`,
      )
      .bind(id)
      .first<{
        id: string;
        item: string;
        quantity_thousandths: number;
        unit: string;
        project_id: string | null;
        reversed: number;
      }>();
    return row === null
      ? null
      : {
          id: row.id,
          item: row.item,
          quantityThousandths: row.quantity_thousandths,
          unit: row.unit,
          projectId: row.project_id,
          reversed: row.reversed === 1,
        };
  }

  async workOrder(id: string): Promise<WorkOrderFacts | null> {
    const row = await this.db
      .prepare(
        `SELECT o.id, o.title, o.state, ${ORDER_PROJECT} AS project_id,
           (SELECT MAX(g.order_version) FROM work_order_signatures g WHERE g.work_order_id = o.id)
             AS signed_version
         FROM work_orders o WHERE o.id = ?`,
      )
      .bind(id)
      .first<{
        id: string;
        title: string;
        state: string;
        project_id: string | null;
        signed_version: number | null;
      }>();
    return row === null
      ? null
      : {
          id: row.id,
          title: row.title,
          state: row.state,
          projectId: row.project_id,
          signedVersion: row.signed_version,
        };
  }

  async quotationLine(id: string): Promise<QuotationLineFacts | null> {
    const row = await this.db
      .prepare(
        `WITH RECURSIVE origin (id, source_id) AS (
           SELECT id, source_line_id FROM quotation_lines WHERE id = ?1
           UNION ALL
           SELECT p.id, p.source_line_id FROM origin o JOIN quotation_lines p ON p.id = o.source_id)
         SELECT l.id, (SELECT o.id FROM origin o WHERE o.source_id IS NULL) AS key, q.project_id,
           r.number, r.state, ${CURRENT_REVISION('q.id')} AS current_revision,
           l.description, l.unit, l.unit_price_cents
         FROM quotation_lines l JOIN quotation_revisions r ON r.id = l.revision_id
           JOIN quotations q ON q.id = r.quotation_id
         WHERE l.id = ?1`,
      )
      .bind(id)
      .first<{
        id: string;
        key: string;
        project_id: string;
        number: number;
        state: string;
        current_revision: number | null;
        description: string;
        unit: string;
        unit_price_cents: number;
      }>();
    return row === null
      ? null
      : {
          id: row.id,
          key: row.key,
          projectId: row.project_id,
          revision: row.number,
          accepted: row.state === 'accepted',
          currentRevision: row.current_revision,
          description: row.description,
          unit: row.unit,
          unitPriceCents: row.unit_price_cents,
        };
  }

  async approvedWeek(workerId: string, weekStart: string): Promise<ApprovedWeekFacts | null> {
    const row = await this.db
      .prepare(
        `SELECT t.snapshot,
           (SELECT MAX(a.sequence) FROM timesheet_approvals a
            WHERE a.worker_id = t.worker_id AND a.week_start = t.week_start) AS sequence
         FROM timesheets t WHERE t.worker_id = ? AND t.week_start = ? AND t.state = 'approved'`,
      )
      .bind(workerId, weekStart)
      .first<{ snapshot: string | null; sequence: number | null }>();
    if (row === null) return null;
    return { approvedMinutes: approvedMinutes(row.snapshot), sequence: row.sequence ?? 1 };
  }

  async billable(projectId: string): Promise<Omit<BillableSources, 'project'>> {
    // Time at the project's sites: a start recorded there, linked there later, or added there.
    const atProject = `(
      EXISTS (SELECT 1 FROM time_events e JOIN worksites s ON s.id = e.worksite_id
              WHERE e.worker_id = t.worker_id AND s.project_id = ?1
                AND e.occurred_at >= t.week_start AND e.occurred_at < date(t.week_start, '+8 days'))
      OR EXISTS (SELECT 1 FROM time_events e JOIN time_corrections k ON k.event_id = e.id
                   JOIN worksites s ON s.id = k.worksite_id
                 WHERE e.worker_id = t.worker_id AND s.project_id = ?1
                   AND e.occurred_at >= t.week_start AND e.occurred_at < date(t.week_start, '+8 days'))
      OR EXISTS (SELECT 1 FROM time_adjustments d JOIN worksites s ON s.id = d.worksite_id
                 WHERE d.worker_id = t.worker_id AND s.project_id = ?1 AND d.kind = 'add'
                   AND d.occurred_at >= t.week_start AND d.occurred_at < date(t.week_start, '+8 days')))`;
    const [weeks, materials, orders, progress, quoted] = await this.db.batch([
      this.db
        .prepare(
          `SELECT t.worker_id, w.display_name, t.week_start, t.snapshot,
             (SELECT COALESCE(SUM(l.source_quantity), 0) FROM invoice_lines l
              WHERE l.source_kind = 'approved-week' AND l.source_key = t.worker_id || '/' || t.week_start
                AND l.released_by_line_id IS NULL) AS billed
           FROM timesheets t JOIN workers w ON w.id = t.worker_id
           WHERE t.state = 'approved' AND ${atProject}
           ORDER BY t.week_start DESC, w.display_name LIMIT 300`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT m.id, m.work_order_id, o.title, m.item, m.quantity_thousandths, m.unit, m.booked_at,
             EXISTS (SELECT 1 FROM work_order_materials r WHERE r.reverses_id = m.id) AS reversed,
             ${BILLED_ON('material-booking', 'm.id')} AS billed_on
           FROM work_order_materials m JOIN work_orders o ON o.id = m.work_order_id
           WHERE m.reverses_id IS NULL AND ${ORDER_PROJECT} = ?1
           ORDER BY m.booked_at DESC LIMIT 500`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT o.id, o.title, o.planned_on, o.state,
             (SELECT MAX(g.order_version) FROM work_order_signatures g WHERE g.work_order_id = o.id)
               AS signed_version,
             ${BILLED_ON('work-order', 'o.id')} AS billed_on
           FROM work_orders o
           WHERE o.state = 'accepted' AND ${ORDER_PROJECT} = ?1
           ORDER BY o.planned_on DESC LIMIT 300`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT COALESCE(SUM(source_quantity), 0) AS claimed FROM invoice_lines
           WHERE source_kind = 'progress' AND source_key = ?1 AND released_by_line_id IS NULL`,
        )
        .bind(projectId),
      // Each quotation's current accepted version. What was billed is counted over the versions a
      // line was copied through, by the first line of that chain.
      this.db
        .prepare(
          `WITH RECURSIVE accepted (id, quotation_id, number, title, created_at) AS (
             SELECT r.id, r.quotation_id, r.number, r.title, q.created_at
             FROM quotations q JOIN quotation_revisions r ON r.quotation_id = q.id
             WHERE q.project_id = ?1 AND r.state = 'accepted'
               AND r.number = ${CURRENT_REVISION('q.id')}),
           origin (line_id, id, source_id) AS (
             SELECT l.id, l.id, l.source_line_id
             FROM accepted a JOIN quotation_lines l ON l.revision_id = a.id
             UNION ALL
             SELECT o.line_id, p.id, p.source_line_id
             FROM origin o JOIN quotation_lines p ON p.id = o.source_id)
           SELECT l.id, a.quotation_id, a.title, a.number, o.id AS key,
             EXISTS (SELECT 1 FROM quotation_extras e WHERE e.quotation_id = a.quotation_id) AS extra,
             (SELECT s.answered_on FROM quotation_answers s
              WHERE s.revision_id = a.id AND s.answer = 'approved') AS approved_on, l.description,
             l.quantity_thousandths, l.unit, l.unit_price_cents, l.tax_code_id,
             (SELECT COALESCE(SUM(b.source_quantity), 0) FROM invoice_lines b
              WHERE b.source_kind = 'quotation-line' AND b.source_key = o.id
                AND b.released_by_line_id IS NULL AND b.unit = l.unit) AS billed,
             EXISTS (SELECT 1 FROM invoice_lines b
              WHERE b.source_kind = 'quotation-line' AND b.source_key = o.id
                AND b.released_by_line_id IS NULL AND b.unit <> l.unit) AS other_unit
           FROM accepted a JOIN quotation_lines l ON l.revision_id = a.id
             JOIN origin o ON o.line_id = l.id AND o.source_id IS NULL
           ORDER BY a.created_at, a.quotation_id, l.position LIMIT 2000`,
        )
        .bind(projectId),
    ]);
    type WeekRow = {
      worker_id: string;
      display_name: string;
      week_start: string;
      snapshot: string | null;
      billed: number;
    };
    type MaterialRow = {
      id: string;
      work_order_id: string;
      title: string;
      item: string;
      quantity_thousandths: number;
      unit: string;
      booked_at: string;
      reversed: number;
      billed_on: string | null;
    };
    type OrderRow = {
      id: string;
      title: string;
      planned_on: string;
      state: string;
      signed_version: number | null;
      billed_on: string | null;
    };
    type QuotedRow = {
      id: string;
      quotation_id: string;
      title: string;
      number: number;
      key: string;
      description: string;
      quantity_thousandths: number;
      unit: string;
      unit_price_cents: number;
      tax_code_id: string;
      billed: number;
      other_unit: number;
      extra: number;
      approved_on: string | null;
    };
    return {
      weeks: ((weeks?.results ?? []) as WeekRow[]).map((r) => ({
        workerId: r.worker_id,
        workerName: r.display_name,
        weekStart: r.week_start,
        approvedMinutes: approvedMinutes(r.snapshot),
        billedMinutes: r.billed,
      })),
      materials: ((materials?.results ?? []) as MaterialRow[]).map((r) => ({
        id: r.id,
        workOrderId: r.work_order_id,
        workOrderTitle: r.title,
        item: r.item,
        quantityThousandths: r.quantity_thousandths,
        unit: r.unit,
        bookedAt: r.booked_at,
        reversed: r.reversed === 1,
        billedOn: r.billed_on,
      })),
      workOrders: ((orders?.results ?? []) as OrderRow[]).map((r) => ({
        id: r.id,
        title: r.title,
        plannedOn: r.planned_on,
        state: r.state,
        signedVersion: r.signed_version,
        billedOn: r.billed_on,
      })),
      quotationLines: ((quoted?.results ?? []) as QuotedRow[]).map((r): BillableQuotationLine => ({
        id: r.id,
        quotationId: r.quotation_id,
        quotationTitle: r.title,
        quotationRevision: r.number,
        key: r.key,
        description: r.description,
        quantityThousandths: r.quantity_thousandths,
        unit: r.unit,
        unitPriceCents: r.unit_price_cents,
        taxCodeId: r.tax_code_id,
        billedThousandths: r.billed,
        billedInOtherUnit: r.other_unit === 1,
        extra: r.extra === 1 ? { approvedOn: r.approved_on } : null,
      })),
      progressClaimedCents: ((progress?.results ?? []) as { claimed: number }[])[0]?.claimed ?? 0,
    };
  }

  /** An audit event about an invoice, written only when the statement before it changed a row. */
  private audit(
    actorId: string,
    action: string,
    resourceType: 'invoice' | 'invoice-line' | 'invoice-settings',
    resourceId: string,
    now: string,
    metadata: Readonly<Record<string, string | number | null>>,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, ? WHERE changes() >= 1`,
      )
      .bind(this.newId(), actorId, action, resourceType, resourceId, now, JSON.stringify(metadata));
  }

  async hasOrigin(origin: InvoiceOrigin, projectId: string): Promise<boolean> {
    const found =
      origin.kind === 'project-stop'
        ? this.db.prepare('SELECT 1 FROM project_stops WHERE project_id = ?').bind(projectId)
        : this.db
            .prepare(
              `SELECT 1 FROM maintenance_contracts c JOIN worksites s ON s.id = c.worksite_id
               WHERE c.id = ? AND s.project_id = ?`,
            )
            .bind(origin.contractId, projectId);
    return (await found.first()) !== null;
  }

  async create(
    actorId: string,
    invoice: Invoice,
    origin: InvoiceOrigin | null,
    now: string,
  ): Promise<'created' | 'duplicate' | 'already-billed'> {
    const period = origin?.kind === 'contract-period' ? origin : null;
    // One statement checks and writes, so two requests cannot both bill the same period or stop.
    const taken = `SELECT 1 FROM invoice_origins o JOIN invoices i ON i.id = o.invoice_id
      WHERE o.kind = ?14 AND ${liveOrigin('i')} AND CASE ?14
        WHEN 'project-stop' THEN i.project_id = ?3
        ELSE o.contract_id = ?15 AND o.period_from <= ?17 AND o.period_to >= ?16 END`;
    try {
      const [created] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO invoices (id, kind, project_id, credits_invoice_id, bill_to_name, bill_to_address,
               bill_to_vat_number, customer_reference, note, payment_term_days, state, created_by,
               version, created_at, updated_at)
             SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 'draft', ?11, 1, ?12, ?13
             WHERE NOT EXISTS (${taken})`,
          )
          .bind(
            invoice.id,
            invoice.kind,
            invoice.projectId,
            invoice.creditsInvoiceId,
            invoice.billToName,
            invoice.billToAddress,
            invoice.billToVatNumber,
            invoice.customerReference,
            invoice.note,
            invoice.paymentTermDays,
            actorId,
            now,
            now,
            origin?.kind ?? null,
            period?.contractId ?? null,
            period?.from ?? null,
            period?.to ?? null,
          ),
        this.audit(actorId, 'invoice.created', 'invoice', invoice.id, now, {
          kind: invoice.kind,
          version: 1,
        }),
        ...(origin === null
          ? []
          : [
              this.db
                .prepare(
                  `INSERT INTO invoice_origins (invoice_id, kind, contract_id, period_from, period_to)
                   SELECT id, ?2, ?3, ?4, ?5 FROM invoices WHERE id = ?1`,
                )
                .bind(
                  invoice.id,
                  origin.kind,
                  period?.contractId ?? null,
                  period?.from ?? null,
                  period?.to ?? null,
                ),
            ]),
      ]);
      return (created?.meta.changes ?? 0) === 1 ? 'created' : 'already-billed';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    invoice: Invoice,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE invoices SET bill_to_name = ?, bill_to_address = ?, bill_to_vat_number = ?,
             customer_reference = ?, note = ?, payment_term_days = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ? AND state = 'draft'`,
        )
        .bind(
          invoice.billToName,
          invoice.billToAddress,
          invoice.billToVatNumber,
          invoice.customerReference,
          invoice.note,
          invoice.paymentTermDays,
          now,
          invoice.id,
          expectedVersion,
        ),
      this.audit(actorId, 'invoice.changed', 'invoice', invoice.id, now, {
        kind: invoice.kind,
        version: expectedVersion + 1,
      }),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async discard(
    actorId: string,
    id: string,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const draft = `EXISTS (SELECT 1 FROM invoices WHERE id = ?1 AND version = ?2 AND state = 'draft')`;
    // A draft credit note's lines go too; the lines they named were never released by a draft.
    // So does a premium sheet started on the draft (BC17); statements exist for issued ones only.
    // What it was started from can be invoiced again (ADR 0173).
    const [, , , , deleted] = await this.db.batch([
      this.db
        .prepare(`DELETE FROM invoice_origins WHERE invoice_id = ?1 AND ${draft}`)
        .bind(id, expectedVersion),
      this.db
        .prepare(`DELETE FROM premium_sheets WHERE invoice_id = ?1 AND ${draft}`)
        .bind(id, expectedVersion),
      this.db
        .prepare(
          `DELETE FROM invoice_line_vat WHERE ${draft}
             AND line_id IN (SELECT id FROM invoice_lines WHERE invoice_id = ?1)`,
        )
        .bind(id, expectedVersion),
      this.db
        .prepare(`DELETE FROM invoice_lines WHERE invoice_id = ?1 AND ${draft}`)
        .bind(id, expectedVersion),
      this.db
        .prepare(`DELETE FROM invoices WHERE id = ?1 AND version = ?2 AND state = 'draft'`)
        .bind(id, expectedVersion),
      this.audit(actorId, 'invoice.discarded', 'invoice', id, now, { version: expectedVersion }),
    ]);
    return (deleted?.meta.changes ?? 0) === 1;
  }

  async addLine(
    actorId: string,
    line: InvoiceLine,
    expectedVersion: number,
    cap: Cap | null,
    now: string,
  ): Promise<AddLineOutcome> {
    // One statement checks the draft's version and, for a capped source, what is billed already;
    // SQLite runs a batch as one transaction, so two requests cannot both pass the same cap.
    const capped =
      cap === null
        ? '1'
        : `(SELECT COALESCE(SUM(source_quantity), 0) FROM invoice_lines
            WHERE source_kind = ?22 AND source_key = ?23 AND released_by_line_id IS NULL) + ?24 <= ?25`;
    // A quotation line is billed at the version stated only while that is the accepted one, so a
    // version accepted at the same moment is not passed by.
    const quoted =
      line.sourceKind === 'quotation-line'
        ? `EXISTS (SELECT 1 FROM quotation_lines ql JOIN quotation_revisions qr ON qr.id = ql.revision_id
            WHERE ql.id = ?14 AND qr.number = ?17 AND qr.number = ${CURRENT_REVISION('qr.quotation_id')})`
        : '1';
    try {
      const [, , inserted] = await this.db.batch([
        ...mirrorTaxCodes(this.db),
        this.db
          .prepare(
            `INSERT INTO invoice_lines (id, invoice_id, position, kind, description, quantity_thousandths,
               unit, unit_price_cents, net_cents, tax_code_id, tax_label, tax_rate_basis_points, tax_note,
               source_kind, source_id, source_key, source_quantity, source_revision, credits_line_id,
               created_at)
             SELECT ?1, ?2, (SELECT COALESCE(MAX(position), 0) + 1 FROM invoice_lines WHERE invoice_id = ?2),
               ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, ?19
             WHERE EXISTS (SELECT 1 FROM invoices WHERE id = ?2 AND version = ?20 AND state = 'draft')
               AND (SELECT COUNT(*) FROM invoice_lines WHERE invoice_id = ?2) < ?21
               AND ${capped} AND ${quoted}`,
          )
          .bind(
            line.id,
            line.invoiceId,
            line.kind,
            line.description,
            line.quantityThousandths,
            line.unit,
            line.unitPriceCents,
            line.netCents,
            line.taxCodeId,
            line.taxLabel,
            line.taxRateBasisPoints,
            line.taxNote,
            line.sourceKind,
            line.sourceId,
            line.sourceKey,
            line.sourceQuantity,
            line.sourceRevision,
            line.creditsLineId,
            now,
            expectedVersion,
            MAX_LINES,
            ...(cap === null ? [] : [cap.kind, cap.key, line.sourceQuantity ?? 0, cap.cap]),
          ),
        this.db
          .prepare(
            `UPDATE invoices SET version = version + 1, updated_at = ?
             WHERE id = ? AND version = ? AND changes() = 1`,
          )
          .bind(now, line.invoiceId, expectedVersion),
        this.audit(actorId, 'invoice.line-added', 'invoice-line', line.id, now, {
          invoice: line.invoiceId,
          kind: line.kind,
          version: expectedVersion + 1,
        }),
      ]);
      if ((inserted?.meta.changes ?? 0) === 1) return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) {
        if (/invoice_lines\.id\b/.test(error.message) || (await this.getLine(line.id)) !== null)
          return 'duplicate-id';
        return 'already-billed';
      }
      throw error;
    }
    const invoice = await this.get(line.invoiceId);
    if (invoice === null || invoice.version !== expectedVersion || invoice.state !== 'draft')
      return 'stale';
    return line.sourceKind === 'quotation-line' ? 'stale-quotation' : 'over-cap';
  }

  async confirmVat(
    actorId: string,
    invoiceId: string,
    confirmations: readonly VatConfirmation[],
    rulesVersion: number,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    // The version moves on first; the lines change only when it did, in the same transaction.
    const moved = `EXISTS (SELECT 1 FROM invoices WHERE id = ?1 AND version = ?2 + 1
      AND updated_at = ?3 AND state = 'draft')`;
    const chosen = JSON.stringify(confirmations);
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE invoices SET version = version + 1, updated_at = ?3
           WHERE id = ?1 AND version = ?2 AND state = 'draft'`,
        )
        .bind(invoiceId, expectedVersion, now),
      this.audit(actorId, 'invoice.vat-confirmed', 'invoice', invoiceId, now, {
        version: expectedVersion + 1,
        lines: confirmations.length,
      }),
      ...mirrorTaxCodes(this.db),
      this.db
        .prepare(
          `UPDATE invoice_lines SET tax_code_id = c.value ->> 'taxCodeId',
             tax_label = c.value ->> 'taxLabel', tax_note = c.value ->> 'taxNote',
             tax_rate_basis_points = c.value ->> 'taxRateBasisPoints'
           FROM json_each(?4) c
           WHERE invoice_lines.id = c.value ->> 'lineId' AND invoice_lines.invoice_id = ?1
             AND ${moved}`,
        )
        .bind(invoiceId, expectedVersion, now, chosen),
      this.db
        .prepare(
          `INSERT INTO invoice_line_vat (line_id, treatment, rules_version, confirmed_by, confirmed_at)
           SELECT l.id, c.value ->> 'treatment', ?5, ?6, ?3
           FROM json_each(?4) c JOIN invoice_lines l ON l.id = c.value ->> 'lineId'
           WHERE l.invoice_id = ?1 AND ${moved}
           ON CONFLICT (line_id) DO UPDATE SET treatment = excluded.treatment,
             rules_version = excluded.rules_version, confirmed_by = excluded.confirmed_by,
             confirmed_at = excluded.confirmed_at`,
        )
        .bind(invoiceId, expectedVersion, now, chosen, rulesVersion, actorId),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async removeLine(
    actorId: string,
    invoiceId: string,
    lineId: string,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [, deleted] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM invoice_line_vat
           WHERE line_id = (SELECT id FROM invoice_lines WHERE id = ?1 AND invoice_id = ?2)
             AND EXISTS (SELECT 1 FROM invoices WHERE id = ?2 AND version = ?3 AND state = 'draft')`,
        )
        .bind(lineId, invoiceId, expectedVersion),
      this.db
        .prepare(
          `DELETE FROM invoice_lines WHERE id = ?1 AND invoice_id = ?2
             AND EXISTS (SELECT 1 FROM invoices WHERE id = ?2 AND version = ?3 AND state = 'draft')`,
        )
        .bind(lineId, invoiceId, expectedVersion),
      this.db
        .prepare(
          `UPDATE invoices SET version = version + 1, updated_at = ?
           WHERE id = ? AND version = ? AND changes() = 1`,
        )
        .bind(now, invoiceId, expectedVersion),
      this.audit(actorId, 'invoice.line-removed', 'invoice-line', lineId, now, {
        invoice: invoiceId,
        version: expectedVersion + 1,
      }),
    ]);
    return (deleted?.meta.changes ?? 0) === 1;
  }

  async issue(
    actorId: string,
    issue: Issue,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const series = issue.kind;
    const prefix = issue.kind === 'credit-note' ? 'C' : '';
    const isDraft = `EXISTS (SELECT 1 FROM invoices WHERE id = ?3 AND version = ?4 AND state = 'draft')`;
    const results = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO invoice_number_series (series, year, last_number) VALUES (?, ?, 0)
           ON CONFLICT (series, year) DO NOTHING`,
        )
        .bind(series, issue.year),
      // The series moves on only if this very draft, at this version, is still to be issued.
      this.db
        .prepare(
          `UPDATE invoice_number_series SET last_number = last_number + 1
           WHERE series = ?1 AND year = ?2 AND ${isDraft}`,
        )
        .bind(series, issue.year, issue.invoiceId, expectedVersion),
      this.db
        .prepare(
          `UPDATE invoices SET state = 'issued', number_year = ?1,
             number_sequence = (SELECT last_number FROM invoice_number_series WHERE series = ?2 AND year = ?1),
             number = ?3 || ?17 || '-' || printf('%04d',
               (SELECT last_number FROM invoice_number_series WHERE series = ?2 AND year = ?1)),
             issued_on = ?4, due_on = ?5, issued_by = ?6, issued_at = ?7,
             net_cents = ?8, tax_cents = ?9, gross_cents = ?10,
             seller_name = ?11, seller_address = ?12, seller_vat_number = ?13, seller_bank_account = ?14,
             -- Issued while the company keeps its invoice archive in Flie (ADR 0045 choice 6): kept
             -- until 31 December of the seventh year after the year of issue (VAT Code art. 60).
             archive_until = CASE
               WHEN EXISTS (SELECT 1 FROM company_choices WHERE id = 1 AND invoice_archive = 1)
               THEN ${issuedInvoiceArchiveUntilSql('?1', '?18')}
               ELSE NULL END,
             version = version + 1, updated_at = ?7
           WHERE id = ?15 AND version = ?16 AND state = 'draft' AND changes() = 1`,
        )
        .bind(
          issue.year,
          series,
          prefix,
          issue.issuedOn,
          issue.dueOn,
          actorId,
          now,
          issue.netCents,
          issue.taxCents,
          issue.grossCents,
          issue.seller.sellerName,
          issue.seller.sellerAddress,
          issue.seller.sellerVatNumber,
          issue.seller.sellerBankAccount,
          issue.invoiceId,
          expectedVersion,
          // Bound as text: a number would print as "2026.0" when joined to text.
          String(issue.year),
          INVOICE_ARCHIVE_YEARS,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'invoice.issued', 'invoice', id, ?, json_object('kind', kind, 'number', number,
             'version', version)
           FROM invoices WHERE id = ? AND changes() = 1`,
        )
        .bind(this.newId(), actorId, now, issue.invoiceId),
      // A credit note, once issued, releases the lines it corrects: their sources may be billed again.
      this.db
        .prepare(
          `UPDATE invoice_lines SET released_by_line_id = (
             SELECT c.id FROM invoice_lines c WHERE c.credits_line_id = invoice_lines.id AND c.invoice_id = ?1)
           WHERE released_by_line_id IS NULL AND id IN (
             SELECT c.credits_line_id FROM invoice_lines c WHERE c.invoice_id = ?1 AND c.credits_line_id IS NOT NULL)
             AND EXISTS (SELECT 1 FROM invoices WHERE id = ?1 AND state = 'issued' AND version = ?2 + 1
               AND issued_at = ?3)`,
        )
        .bind(issue.invoiceId, expectedVersion, now),
    ]);
    return (results[2]?.meta.changes ?? 0) === 1;
  }

  async settings(): Promise<InvoiceSettings | null> {
    const row = await this.db.prepare('SELECT * FROM invoice_settings WHERE id = 1').first<{
      seller_name: string;
      seller_address: string;
      seller_vat_number: string | null;
      seller_bank_account: string | null;
      version: number;
    }>();
    return row === null
      ? null
      : {
          sellerName: row.seller_name,
          sellerAddress: row.seller_address,
          sellerVatNumber: row.seller_vat_number,
          sellerBankAccount: row.seller_bank_account,
          version: row.version,
        };
  }

  async saveSettings(
    actorId: string,
    settings: InvoiceSettings,
    expectedVersion: number | null,
    now: string,
  ): Promise<boolean> {
    const write =
      expectedVersion === null
        ? this.db
            .prepare(
              `INSERT INTO invoice_settings (id, seller_name, seller_address, seller_vat_number, seller_bank_account, version, updated_at)
               VALUES (1, ?, ?, ?, ?, 1, ?) ON CONFLICT (id) DO NOTHING`,
            )
            .bind(
              settings.sellerName,
              settings.sellerAddress,
              settings.sellerVatNumber,
              settings.sellerBankAccount,
              now,
            )
        : this.db
            .prepare(
              `UPDATE invoice_settings SET seller_name = ?, seller_address = ?, seller_vat_number = ?,
                 seller_bank_account = ?, version = version + 1, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(
              settings.sellerName,
              settings.sellerAddress,
              settings.sellerVatNumber,
              settings.sellerBankAccount,
              now,
              expectedVersion,
            );
    const [written] = await this.db.batch([
      write,
      this.audit(actorId, 'invoice-settings.changed', 'invoice-settings', '1', now, {
        version: settings.version,
      }),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }
}

/** Approved minutes from a week's approval snapshot, rounded once as the T3 export does. */
function approvedMinutes(snapshot: string | null): number {
  const totalMs = (JSON.parse(snapshot ?? '{}') as { totalMs?: number }).totalMs ?? 0;
  return Math.round(totalMs / 60_000);
}
