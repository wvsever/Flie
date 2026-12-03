import type { MailFailure } from '../../application/mail-ports';
import type { Signature, SignatureEmail, SignatureStore } from '../../application/signatures';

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
  signer_email: string | null;
}

interface EmailRow {
  id: string;
  signature_id: string;
  work_order_id: string;
  recipient: string;
  state: 'sent' | 'failed';
  provider: string;
  provider_message_id: string | null;
  error: MailFailure | null;
  requested_by: string;
  requested_at: string;
}

const toEmail = (r: EmailRow): SignatureEmail => ({
  id: r.id,
  signatureId: r.signature_id,
  workOrderId: r.work_order_id,
  recipient: r.recipient,
  state: r.state,
  provider: r.provider,
  providerMessageId: r.provider_message_id,
  error: r.error,
  requestedBy: r.requested_by,
  requestedAt: r.requested_at,
});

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
  signerEmail: r.signer_email,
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
               (id, work_order_id, order_version, signer_name, strokes, snapshot, digest, captured_by, signed_at, signer_email)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
            s.signerEmail,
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

  async lastEmailAtSite(worksiteId: string): Promise<string | null> {
    const row = await this.db
      .prepare(
        `SELECT s.signer_email FROM work_order_signatures s
         JOIN work_orders o ON o.id = s.work_order_id
         WHERE o.worksite_id = ? AND s.signer_email IS NOT NULL
         ORDER BY s.signed_at DESC LIMIT 1`,
      )
      .bind(worksiteId)
      .first<{ signer_email: string }>();
    return row?.signer_email ?? null;
  }

  async getEmail(id: string): Promise<SignatureEmail | null> {
    const row = await this.db
      .prepare('SELECT * FROM signature_emails WHERE id = ?')
      .bind(id)
      .first<EmailRow>();
    return row === null ? null : toEmail(row);
  }

  async listEmails(workOrderId: string): Promise<SignatureEmail[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM signature_emails WHERE work_order_id = ? ORDER BY requested_at, id LIMIT 200',
      )
      .bind(workOrderId)
      .all<EmailRow>();
    return rows.results.map(toEmail);
  }

  async recordEmail(e: SignatureEmail): Promise<boolean> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO signature_emails
               (id, signature_id, work_order_id, recipient, state, provider, provider_message_id, error, requested_by, requested_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            e.id,
            e.signatureId,
            e.workOrderId,
            e.recipient,
            e.state,
            e.provider,
            e.providerMessageId,
            e.error,
            e.requestedBy,
            e.requestedAt,
          ),
        // The audit event names the order and the outcome, not the customer's address.
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, 'work-order.copy-emailed', 'work-order', ?, ?, json_object('signatureId', ?, 'state', ?, 'provider', ?))`,
          )
          .bind(
            this.newId(),
            e.requestedBy,
            e.workOrderId,
            e.requestedAt,
            e.signatureId,
            e.state,
            e.provider,
          ),
      ]);
      return true;
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return false;
      throw error;
    }
  }
}
