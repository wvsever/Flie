import type {
  ExpenseReceipt,
  ExpenseReceiptRow,
  ExpenseReceiptStore,
} from '../../application/expense-receipts';
import type { LocalDate } from '../../domain/dates';
import type { ExpenseCategory, ExpenseReceiptState } from '../../domain/expense-receipts';
import type { PhotoType } from '../../domain/photos';

interface Row {
  id: string;
  submitted_by: string;
  worksite_id: string;
  work_order_id: string | null;
  spent_on: string;
  amount_cents: number;
  category: ExpenseCategory;
  note: string | null;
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
});

/** Receipts with the names a reader needs; the project is the site's project. */
const JOINED = `SELECT e.*, u.display_name AS submitter_name, w.id AS worker_id,
    s.label AS worksite_label, s.project_id, p.label AS project_label, o.title AS work_order_title,
    d.display_name AS decided_by_name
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

  async countOpen(userId: string): Promise<number> {
    const row = await this.db
      .prepare(
        "SELECT count(*) AS n FROM expense_receipts WHERE submitted_by = ? AND state IN ('reserved', 'submitted')",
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
             amount_cents, category, note, object_key, content_type, size_bytes, sha256, state,
             version, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'reserved', 1, ?)`,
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
  ): Promise<boolean> {
    const [, updated] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'expense-receipt', id, ?, json_object('version', version + 1)
           FROM expense_receipts WHERE id = ? AND state = 'submitted' AND version = ?`,
        )
        .bind(
          this.newId(),
          actorId,
          state === 'approved' ? 'expense-receipt.approved' : 'expense-receipt.rejected',
          at,
          id,
          expectedVersion,
        ),
      this.db
        .prepare(
          `UPDATE expense_receipts SET state = ?, decision_reason = ?, decided_by = ?, decided_at = ?,
             version = version + 1
           WHERE id = ? AND state = 'submitted' AND version = ?`,
        )
        .bind(state, reason, actorId, at, id, expectedVersion),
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

  async expired(before: string, limit: number): Promise<ExpenseReceipt[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM expense_receipts WHERE state IN ('approved', 'rejected') AND decided_at < ?
         ORDER BY decided_at LIMIT ?`,
      )
      .bind(before, limit)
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
          `DELETE FROM expense_receipts WHERE state IN ('approved', 'rejected')
             AND id IN (SELECT value FROM json_each(?))`,
        )
        .bind(list),
    ]);
  }
}
