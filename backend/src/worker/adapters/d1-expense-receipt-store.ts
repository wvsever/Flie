import { INVOICE_ARCHIVE_YEARS, invoiceArchiveUntilSql } from '../../domain/company-choices';
import type {
  ExpenseReceipt,
  ExpenseReceiptRow,
  ExpenseReceiptStore,
  InvoiceCursor,
  Repayment,
  InvoiceFieldCorrection,
  InvoiceFile,
  ReceiptRejection,
  ResubmissionChange,
} from '../../application/expense-receipts';
import type { LocalDate } from '../../domain/dates';
import type { ExpenseCategory, ExpenseReceiptState } from '../../domain/expense-receipts';
import type { PhotoType } from '../../domain/photos';
import type { ComparedInvoice } from '../../domain/receipt-matches';

interface Row {
  id: string;
  submitted_by: string;
  worksite_id: string;
  work_order_id: string | null;
  spent_on: string;
  amount_cents: number;
  category: ExpenseCategory;
  note: string | null;
  supplier_name: string | null;
  invoice_number: string | null;
  object_key: string | null;
  content_type: PhotoType | null;
  size_bytes: number | null;
  sha256: string | null;
  state: ExpenseReceiptState;
  decision_reason: string | null;
  decided_by: string | null;
  decided_at: string | null;
  version: number;
  created_at: string;
  submitted_at: string | null;
}

interface JoinedRow extends Row {
  submitter_name: string;
  worker_id: string | null;
  worksite_label: string;
  project_id: string | null;
  project_label: string | null;
  work_order_title: string | null;
  decided_by_name: string | null;
  rejections: string | null;
  repaid_on: string | null;
  repayment_not_needed: number;
}

const toReceipt = (r: Row): ExpenseReceipt => ({
  id: r.id,
  submittedBy: r.submitted_by,
  worksiteId: r.worksite_id,
  workOrderId: r.work_order_id,
  spentOn: r.spent_on,
  amountCents: r.amount_cents,
  category: r.category,
  note: r.note,
  supplierName: r.supplier_name,
  invoiceNumber: r.invoice_number,
  objectKey: r.object_key,
  contentType: r.content_type,
  sizeBytes: r.size_bytes,
  sha256: r.sha256,
  state: r.state,
  decisionReason: r.decision_reason,
  decidedBy: r.decided_by,
  decidedAt: r.decided_at,
  version: r.version,
  createdAt: r.created_at,
  submittedAt: r.submitted_at,
});

const toRow = (r: JoinedRow): ExpenseReceiptRow => ({
  ...toReceipt(r),
  submitterName: r.submitter_name,
  workerId: r.worker_id,
  worksiteLabel: r.worksite_label,
  projectId: r.project_id,
  projectLabel: r.project_label,
  workOrderTitle: r.work_order_title,
  decidedByName: r.decided_by_name,
  repaidOn: r.repaid_on,
  repaymentNotNeeded: r.repayment_not_needed === 1,
  rejections: (JSON.parse(r.rejections ?? '[]') as ReceiptRejection[]).sort(
    (a, b) => a.round - b.round,
  ),
});

/** Receipts with the names a reader needs; the project is the site's project. */
const JOINED = `SELECT e.*, u.display_name AS submitter_name, w.id AS worker_id,
    s.label AS worksite_label, s.project_id, p.label AS project_label, o.title AS work_order_title,
    d.display_name AS decided_by_name,
    (SELECT json_group_array(json_object('round', r.round, 'worksiteLabel', rs.label,
        'spentOn', r.spent_on, 'amountCents', r.amount_cents, 'category', r.category,
        'reason', r.decision_reason, 'decidedByName', ru.display_name, 'decidedAt', r.decided_at,
        'resubmittedAt', r.resubmitted_at))
      FROM expense_receipt_rejections r JOIN worksites rs ON rs.id = r.worksite_id
        LEFT JOIN users ru ON ru.id = r.decided_by
      WHERE r.receipt_id = e.id) AS rejections
  FROM expense_receipts e
  JOIN users u ON u.id = e.submitted_by
  LEFT JOIN workers w ON w.user_id = e.submitted_by
  JOIN worksites s ON s.id = e.worksite_id
  LEFT JOIN projects p ON p.id = s.project_id
  LEFT JOIN work_orders o ON o.id = e.work_order_id
  LEFT JOIN users d ON d.id = e.decided_by`;

/** Expense receipts (BC14, ADR 0037); each change writes its audit event in the same batch. */
export class D1ExpenseReceiptStore implements ExpenseReceiptStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<ExpenseReceiptRow | null> {
    const row = await this.db.prepare(`${JOINED} WHERE e.id = ?`).bind(id).first<JoinedRow>();
    return row === null ? null : toRow(row);
  }

  async listBySubmitter(userId: string, limit: number): Promise<ExpenseReceiptRow[]> {
    const rows = await this.db
      .prepare(
        `${JOINED} WHERE e.submitted_by = ? AND e.state <> 'reserved'
         ORDER BY e.spent_on DESC, e.created_at DESC LIMIT ?`,
      )
      .bind(userId, limit)
      .all<JoinedRow>();
    return rows.results.map(toRow);
  }

  async listForReview(
    sites: readonly string[] | 'all',
    from: LocalDate,
    to: LocalDate,
    limit: number,
  ): Promise<ExpenseReceiptRow[]> {
    const scope = sites === 'all' ? '1' : 'e.worksite_id IN (SELECT value FROM json_each(?4))';
    const statement = this.db.prepare(
      `${JOINED} WHERE ${scope} AND (e.state = 'submitted'
         OR (e.state IN ('approved', 'rejected') AND e.spent_on BETWEEN ?1 AND ?2))
       ORDER BY e.spent_on DESC, e.created_at DESC LIMIT ?3`,
    );
    const rows = await (
      sites === 'all'
        ? statement.bind(from, to, limit)
        : statement.bind(from, to, limit, JSON.stringify(sites))
    ).all<JoinedRow>();
    return rows.results.map(toRow);
  }

  async listInvoices(
    from: LocalDate,
    to: LocalDate,
    after: InvoiceCursor | null,
    limit: number,
  ): Promise<InvoiceFile[]> {
    const rows = await this.db
      .prepare(
        `SELECT e.id, e.spent_on, u.display_name AS submitter_name, w.id AS worker_id, e.category,
           e.amount_cents, s.label AS worksite_label, p.label AS project_label, e.supplier_name,
           e.invoice_number, e.object_key,
           e.content_type, e.size_bytes, e.sha256, e.archive_until, e.decided_at
         FROM expense_receipts e
         JOIN users u ON u.id = e.submitted_by
         LEFT JOIN workers w ON w.user_id = e.submitted_by
         JOIN worksites s ON s.id = e.worksite_id
         LEFT JOIN projects p ON p.id = s.project_id
         WHERE e.state = 'approved' AND e.spent_on BETWEEN ?1 AND ?2
           AND (?3 IS NULL OR e.spent_on > ?3 OR (e.spent_on = ?3 AND e.id > ?4))
         ORDER BY e.spent_on, e.id LIMIT ?5`,
      )
      .bind(from, to, after?.afterDay ?? null, after?.afterId ?? '', limit)
      .all<{
        id: string;
        spent_on: string;
        submitter_name: string;
        worker_id: string | null;
        category: ExpenseCategory;
        amount_cents: number;
        worksite_label: string;
        project_label: string | null;
        supplier_name: string | null;
        invoice_number: string | null;
        object_key: string | null;
        content_type: PhotoType | null;
        size_bytes: number | null;
        sha256: string | null;
        archive_until: string | null;
        decided_at: string | null;
      }>();
    return rows.results.map((r) => ({
      id: r.id,
      spentOn: r.spent_on,
      submitterName: r.submitter_name,
      workerId: r.worker_id,
      category: r.category,
      amountCents: r.amount_cents,
      worksiteLabel: r.worksite_label,
      projectLabel: r.project_label,
      supplierName: r.supplier_name,
      invoiceNumber: r.invoice_number,
      hasFile: r.object_key !== null,
      contentType: r.object_key === null ? null : r.content_type,
      sizeBytes: r.object_key === null ? null : r.size_bytes,
      sha256: r.sha256,
      archiveUntil: r.archive_until,
      decidedAt: r.decided_at,
    }));
  }

  async invoiceTotals(from: LocalDate, to: LocalDate): Promise<{ count: number; bytes: number }> {
    const row = await this.db
      .prepare(
        `SELECT count(*) AS n,
           coalesce(sum(CASE WHEN object_key IS NULL THEN 0 ELSE size_bytes END), 0) AS bytes
         FROM expense_receipts WHERE state = 'approved' AND spent_on BETWEEN ? AND ?`,
      )
      .bind(from, to)
      .first<{ n: number; bytes: number }>();
    return { count: row?.n ?? 0, bytes: row?.bytes ?? 0 };
  }

  async recordInvoiceExport(
    actorId: string,
    at: string,
    from: LocalDate,
    to: LocalDate,
    count: number,
  ): Promise<void> {
    // A company event, kept like other exports: the period and how many invoices it listed.
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, 'invoices.export', 'invoice-export', ?, ?,
           json_object('from', ?, 'to', ?, 'count', ?))`,
      )
      .bind(this.newId(), actorId, `${from}/${to}`, at, from, to, count)
      .run();
  }

  async countOpen(userId: string): Promise<number> {
    const row = await this.db
      .prepare(
        "SELECT count(*) AS n FROM expense_receipts WHERE submitted_by = ? AND state IN ('reserved', 'submitted')",
      )
      .bind(userId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async countToFollow(userId: string): Promise<number> {
    const row = await this.db
      .prepare(
        "SELECT count(*) AS n FROM expense_receipts WHERE submitted_by = ? AND state IN ('submitted', 'rejected')",
      )
      .bind(userId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async reserve(receipt: ExpenseReceipt): Promise<'reserved' | 'duplicate-id'> {
    try {
      await this.db
        .prepare(
          `INSERT INTO expense_receipts (id, submitted_by, worksite_id, work_order_id, spent_on,
             amount_cents, category, note, supplier_name, invoice_number, object_key, content_type,
             size_bytes, sha256, state, version, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'reserved', 1, ?)`,
        )
        .bind(
          receipt.id,
          receipt.submittedBy,
          receipt.worksiteId,
          receipt.workOrderId,
          receipt.spentOn,
          receipt.amountCents,
          receipt.category,
          receipt.note,
          receipt.supplierName,
          receipt.invoiceNumber,
          receipt.objectKey,
          receipt.contentType,
          receipt.sizeBytes,
          receipt.sha256,
          receipt.createdAt,
        )
        .run();
      return 'reserved';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return 'duplicate-id';
      throw error;
    }
  }

  async markSubmitted(id: string, actorId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'expense-receipt.submitted', 'expense-receipt', id, ?,
             json_object('worksiteId', worksite_id, 'amountCents', amount_cents, 'category', category)
           FROM expense_receipts WHERE id = ? AND state = 'reserved'`,
        )
        .bind(this.newId(), actorId, at, id),
      this.db
        .prepare(
          "UPDATE expense_receipts SET state = 'submitted', submitted_at = ? WHERE id = ? AND state = 'reserved'",
        )
        .bind(at, id),
    ]);
  }

  async decide(
    id: string,
    expectedVersion: number,
    state: 'approved' | 'rejected',
    reason: string | null,
    actorId: string,
    at: string,
    corrections: readonly InvoiceFieldCorrection[],
  ): Promise<boolean> {
    const set = (field: InvoiceFieldCorrection['field']): boolean =>
      corrections.some((change) => change.field === field);
    const value = (field: InvoiceFieldCorrection['field']): string | null =>
      corrections.find((change) => change.field === field)?.to ?? null;
    // The approver's corrections of the invoice fields, each with its value before and after
    // (ADR 0037 amendment of 6 December 2026); absent when nothing was corrected.
    const corrected =
      corrections.length === 0
        ? null
        : JSON.stringify(
            Object.fromEntries(
              corrections.map((change) => [change.field, { from: change.from, to: change.to }]),
            ),
          );
    const [, updated] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'expense-receipt', id, ?,
             CASE WHEN ?7 IS NULL THEN json_object('version', version + 1)
               ELSE json_object('version', version + 1, 'corrected', json(?7)) END
           FROM expense_receipts WHERE id = ?5 AND state = 'submitted' AND version = ?6`,
        )
        .bind(
          this.newId(),
          actorId,
          state === 'approved' ? 'expense-receipt.approved' : 'expense-receipt.rejected',
          at,
          id,
          expectedVersion,
          corrected,
        ),
      this.db
        .prepare(
          `UPDATE expense_receipts SET state = ?, decision_reason = ?, decided_by = ?, decided_at = ?,
             version = version + 1,
             supplier_name = CASE WHEN ?8 THEN ?9 ELSE supplier_name END,
             invoice_number = CASE WHEN ?10 THEN ?11 ELSE invoice_number END,
             -- Approved while the company keeps its invoice archive in Flie (ADR 0045): kept until
             -- 31 December of the seventh year after the later of the year it was paid and the
             -- year it was sent in (ADR 0037, D-470ba215-7ab8-42d4-859a-212bd28412c4).
             archive_until = CASE
               WHEN ?1 = 'approved' AND object_key IS NOT NULL
                 AND EXISTS (SELECT 1 FROM company_choices WHERE id = 1 AND invoice_archive = 1)
               THEN ${invoiceArchiveUntilSql('?7')}
               ELSE archive_until END
           WHERE id = ?5 AND state = 'submitted' AND version = ?6`,
        )
        .bind(
          state,
          reason,
          actorId,
          at,
          id,
          expectedVersion,
          INVOICE_ARCHIVE_YEARS,
          set('supplierName') ? 1 : 0,
          value('supplierName'),
          set('invoiceNumber') ? 1 : 0,
          value('invoiceNumber'),
        ),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async statesOf(
    ids: readonly string[],
  ): Promise<{ id: string; state: ExpenseReceiptState; spentOn: LocalDate }[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, state, spent_on FROM expense_receipts
         WHERE id IN (SELECT value FROM json_each(?))`,
      )
      .bind(JSON.stringify(ids))
      .all<{ id: string; state: ExpenseReceiptState; spent_on: string }>();
    return rows.results.map((r) => ({ id: r.id, state: r.state, spentOn: r.spent_on }));
  }

  async listToRepay(limit: number): Promise<ExpenseReceiptRow[]> {
    const rows = await this.db
      .prepare(
        `${JOINED} WHERE e.state = 'approved' AND e.repaid_on IS NULL
           AND e.repayment_not_needed = 0 ORDER BY e.spent_on, e.id LIMIT ?`,
      )
      .bind(limit)
      .all<JoinedRow>();
    return rows.results.map(toRow);
  }

  async listRepaidSince(since: LocalDate, limit: number): Promise<ExpenseReceiptRow[]> {
    const rows = await this.db
      .prepare(
        `${JOINED} WHERE e.state = 'approved' AND e.repaid_on >= ?
           ORDER BY e.repaid_on DESC, e.id LIMIT ?`,
      )
      .bind(since, limit)
      .all<JoinedRow>();
    return rows.results.map(toRow);
  }

  async supplierInvoicesSince(since: LocalDate): Promise<ComparedInvoice[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, supplier_name AS supplierName, number, issued_on AS issuedOn,
           net_cents + vat_cents AS totalCents
         FROM supplier_invoices WHERE kind = 'invoice' AND issued_on >= ?
         ORDER BY issued_on DESC, id LIMIT 5000`,
      )
      .bind(since)
      .all<ComparedInvoice>();
    return rows.results;
  }

  async setRepaid(
    ids: readonly string[],
    { repaidOn, repaymentNotNeeded }: Repayment,
    actorId: string,
    at: string,
  ): Promise<void> {
    const list = JSON.stringify(ids);
    const events = JSON.stringify(ids.map((id) => ({ id, event: this.newId() })));
    const notNeeded = repaymentNotNeeded ? 1 : 0;
    const changes = "state = 'approved' AND (repaid_on IS NOT ?1 OR repayment_not_needed <> ?5)";
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT json_extract(j.value, '$.event'), ?2, 'expense-receipt.repaid', 'expense-receipt',
             e.id, ?3, json_object('repaidOn', ?1, 'before', e.repaid_on, 'notNeeded', ?5,
               'notNeededBefore', e.repayment_not_needed)
           FROM json_each(?4) j JOIN expense_receipts e ON e.id = json_extract(j.value, '$.id')
           WHERE ${changes}`,
        )
        .bind(repaidOn, actorId, at, events, notNeeded),
      this.db
        .prepare(
          `UPDATE expense_receipts SET repaid_on = ?1, repayment_not_needed = ?5,
             repaid_by = CASE WHEN ?1 IS NULL AND ?5 = 0 THEN NULL ELSE ?2 END,
             repaid_at = CASE WHEN ?1 IS NULL AND ?5 = 0 THEN NULL ELSE ?3 END
           WHERE ${changes} AND id IN (SELECT value FROM json_each(?4))`,
        )
        .bind(repaidOn, actorId, at, list, notNeeded),
    ]);
  }

  async findResubmission(
    mutationId: string,
  ): Promise<{ receiptId: string; requestSha256: string } | null> {
    const row = await this.db
      .prepare(
        'SELECT receipt_id, request_sha256 FROM expense_receipt_rejections WHERE mutation_id = ?',
      )
      .bind(mutationId)
      .first<{ receipt_id: string; request_sha256: string }>();
    return row === null ? null : { receiptId: row.receipt_id, requestSha256: row.request_sha256 };
  }

  async resubmit(change: ResubmissionChange): Promise<boolean> {
    const { details, image } = change;
    const guard = "WHERE id = ? AND submitted_by = ? AND state = 'rejected' AND version = ?";
    const guardValues = [change.id, change.submittedBy, change.expectedVersion] as const;
    try {
      const [, , updated] = await this.db.batch([
        // The rejection as it stood, with the resubmission that ended it.
        this.db
          .prepare(
            `INSERT INTO expense_receipt_rejections (receipt_id, round, worksite_id, spent_on,
               amount_cents, category, decision_reason, decided_by, decided_at, mutation_id,
               request_sha256, resubmitted_at)
             SELECT id, (SELECT count(*) + 1 FROM expense_receipt_rejections WHERE receipt_id = expense_receipts.id),
               worksite_id, spent_on, amount_cents, category, decision_reason, decided_by, decided_at,
               ?, ?, ?
             FROM expense_receipts ${guard}`,
          )
          .bind(change.mutationId, change.requestSha256, change.at, ...guardValues),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, submitted_by, 'expense-receipt.resubmitted', 'expense-receipt', id, ?,
               json_object('version', version + 1, 'worksiteId', ?, 'amountCents', ?, 'category', ?,
                 'newImage', json(?))
             FROM expense_receipts ${guard}`,
          )
          .bind(
            this.newId(),
            change.at,
            details.worksiteId,
            details.amountCents,
            details.category,
            image === null ? 'false' : 'true',
            ...guardValues,
          ),
        this.db
          .prepare(
            `UPDATE expense_receipts SET worksite_id = ?1, work_order_id = ?2, spent_on = ?3,
               amount_cents = ?4, category = ?5, note = ?6, supplier_name = ?15,
               invoice_number = ?16,
               object_key = CASE WHEN ?7 IS NULL THEN object_key ELSE ?7 END,
               content_type = CASE WHEN ?7 IS NULL THEN content_type ELSE ?8 END,
               size_bytes = CASE WHEN ?7 IS NULL THEN size_bytes ELSE ?9 END,
               sha256 = CASE WHEN ?7 IS NULL THEN sha256 ELSE ?10 END,
               state = 'submitted', decision_reason = NULL, decided_by = NULL, decided_at = NULL,
               version = version + 1, submitted_at = ?11
             WHERE id = ?12 AND submitted_by = ?13 AND state = 'rejected' AND version = ?14`,
          )
          .bind(
            details.worksiteId,
            details.workOrderId,
            details.spentOn,
            details.amountCents,
            details.category,
            details.note,
            image?.objectKey ?? null,
            image?.contentType ?? null,
            image?.sizeBytes ?? null,
            image?.sha256 ?? null,
            change.at,
            ...guardValues,
            details.supplierName,
            details.invoiceNumber,
          ),
      ]);
      return (updated?.meta.changes ?? 0) === 1;
    } catch (error: unknown) {
      // The same mutation id raced in from another request: nothing was written by this one.
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return false;
      throw error;
    }
  }

  async withdraw(id: string, expectedVersion: number): Promise<boolean> {
    const waiting = `id = ?1 AND state = 'submitted' AND version = ?2
      AND NOT EXISTS (SELECT 1 FROM expense_receipt_rejections WHERE receipt_id = ?1)`;
    const [, updated] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'expense-receipt'
             AND resource_id IN (SELECT id FROM expense_receipts WHERE ${waiting})`,
        )
        .bind(id, expectedVersion),
      // Older than any reservation still in use, so the next sweep finishes an interrupted one.
      this.db
        .prepare(
          `UPDATE expense_receipts SET state = 'reserved', submitted_at = NULL,
             created_at = '2000-01-01T00:00:00.000Z' WHERE ${waiting}`,
        )
        .bind(id, expectedVersion),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async staleReservations(before: string, limit: number): Promise<ExpenseReceipt[]> {
    const rows = await this.db
      .prepare(
        "SELECT * FROM expense_receipts WHERE state = 'reserved' AND created_at < ? ORDER BY created_at LIMIT ?",
      )
      .bind(before, limit)
      .all<Row>();
    return rows.results.map(toReceipt);
  }

  async deleteReservation(id: string): Promise<void> {
    await this.db
      .prepare("DELETE FROM expense_receipts WHERE id = ? AND state = 'reserved'")
      .bind(id)
      .run();
  }

  async expired(before: string, today: string, limit: number): Promise<ExpenseReceipt[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM expense_receipts WHERE state IN ('approved', 'rejected') AND decided_at < ?
           -- The company's invoice archive keeps it until its last day (ADR 0045).
           AND (archive_until IS NULL OR archive_until < ?)
         ORDER BY decided_at LIMIT ?`,
      )
      .bind(before, today, limit)
      .all<Row>();
    return rows.results.map(toReceipt);
  }

  async deleteReceipts(ids: readonly string[]): Promise<void> {
    if (ids.length === 0) return;
    const list = JSON.stringify(ids);
    await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'expense-receipt'
             AND resource_id IN (SELECT value FROM json_each(?))`,
        )
        .bind(list),
      this.db
        .prepare(
          `DELETE FROM expense_receipt_rejections WHERE receipt_id IN (
             SELECT id FROM expense_receipts WHERE state IN ('approved', 'rejected')
               AND id IN (SELECT value FROM json_each(?)))`,
        )
        .bind(list),
      this.db
        .prepare(
          `DELETE FROM expense_receipts WHERE state IN ('approved', 'rejected')
             AND id IN (SELECT value FROM json_each(?))`,
        )
        .bind(list),
    ]);
  }
}
