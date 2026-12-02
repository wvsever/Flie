import type { Signature, SignatureStore } from '../../application/signatures';

interface Row {
  id: string;
  work_order_id: string;
  order_version: number;
  signer_name: string;
  strokes: string;
  snapshot: string;
  digest: string;
  captured_by: string;
  signed_at: string;
}

const toSignature = (r: Row): Signature => ({
  id: r.id,
  workOrderId: r.work_order_id,
  orderVersion: r.order_version,
  signerName: r.signer_name,
  strokes: r.strokes,
  snapshot: r.snapshot,
  digest: r.digest,
  capturedBy: r.captured_by,
  signedAt: r.signed_at,
});

/** Customer signatures on work orders (E1, ADR 0027); rows are only ever inserted. */
export class D1SignatureStore implements SignatureStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<Signature | null> {
    const row = await this.db
      .prepare('SELECT * FROM work_order_signatures WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toSignature(row);
  }

  async listForOrder(workOrderId: string): Promise<(Signature & { capturedByName: string })[]> {
    const rows = await this.db
      .prepare(
        `SELECT s.*, u.display_name AS captured_by_name FROM work_order_signatures s
         JOIN users u ON u.id = s.captured_by
         WHERE s.work_order_id = ? ORDER BY s.order_version LIMIT 100`,
      )
      .bind(workOrderId)
      .all<Row & { captured_by_name: string }>();
    return rows.results.map((row) => ({
      ...toSignature(row),
      capturedByName: row.captured_by_name,
    }));
  }

  async lastCompletedVersion(workOrderId: string): Promise<number | null> {
    const row = await this.db
      .prepare(
        `SELECT max(version_after) AS version FROM work_order_changes
         WHERE work_order_id = ? AND action = 'complete'`,
      )
      .bind(workOrderId)
      .first<{ version: number | null }>();
    return row?.version ?? null;
  }

  async photoChecksums(workOrderId: string): Promise<string[]> {
    const rows = await this.db
      .prepare(
        `SELECT sha256 FROM work_order_photos WHERE work_order_id = ? AND state = 'stored'
         ORDER BY created_at, id`,
      )
      .bind(workOrderId)
      .all<{ sha256: string }>();
    return rows.results.map((row) => row.sha256);
  }

  async create(s: Signature): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO work_order_signatures
               (id, work_order_id, order_version, signer_name, strokes, snapshot, digest, captured_by, signed_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            s.id,
            s.workOrderId,
            s.orderVersion,
            s.signerName,
            s.strokes,
            s.snapshot,
            s.digest,
            s.capturedBy,
            s.signedAt,
          ),
        // The audit event names the order, so it goes with it under retention; no customer data.
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, 'work-order.signed', 'work-order', ?, ?, json_object('signatureId', ?, 'version', ?, 'digest', ?))`,
          )
          .bind(
            this.newId(),
            s.capturedBy,
            s.workOrderId,
            s.signedAt,
            s.id,
            s.orderVersion,
            s.digest,
          ),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }
}
