import type {
  HandoverContent,
  HandoverReceipt,
  HandoverShare,
  HandoverShareStore,
  SharedHandover,
} from '../../application/handover-shares';
import { isDuplicate } from './d1-records';

interface ShareRow {
  id: string;
  project_id: string;
  number: number;
  sections: string;
  lines: string;
  line_count: number;
  shared_at: string;
  withdrawn_at: string | null;
}

const content = (row: Pick<ShareRow, 'sections' | 'lines'>): HandoverContent => ({
  sections: JSON.parse(row.sections) as HandoverContent['sections'],
  lines: JSON.parse(row.lines) as HandoverContent['lines'],
});

/**
 * Handover files shared with customers (BC40, BC18, ADR 0164). Each change is written with an
 * audit event that names the version and never what it holds.
 */
export class D1HandoverShareStore implements HandoverShareStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  /** Written only when the statement before it changed a row. */
  private audit(
    action: string,
    id: string,
    customerId: string | null,
    actorId: string | null,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'handover-share', s.id, ?5,
           json_patch(json_object('projectId', s.project_id, 'number', s.number),
             json_object('customerId', ?6))
         FROM handover_shares s WHERE s.id = ?4 AND changes() = 1`,
      )
      .bind(this.newId(), actorId, `handover-share.${action}`, id, at, customerId);
  }

  async list(projectId: string): Promise<{ shares: HandoverShare[]; receipts: HandoverReceipt[] }> {
    const [shares, receipts] = await this.db.batch([
      this.db
        .prepare(
          `SELECT id, number, shared_at AS sharedAt, withdrawn_at AS withdrawnAt,
             line_count AS lineCount
           FROM handover_shares WHERE project_id = ? ORDER BY number DESC`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT r.share_id AS shareId, c.display_name AS customerName, r.received_at AS receivedAt
           FROM handover_receipts r JOIN handover_shares s ON s.id = r.share_id
             JOIN customers c ON c.id = r.customer_id
           WHERE s.project_id = ? ORDER BY r.received_at, c.id LIMIT 1000`,
        )
        .bind(projectId),
    ]);
    return {
      shares: (shares?.results ?? []) as HandoverShare[],
      receipts: (receipts?.results ?? []) as HandoverReceipt[],
    };
  }

  async get(id: string): Promise<(HandoverContent & HandoverShare & { projectId: string }) | null> {
    const row = await this.db
      .prepare('SELECT * FROM handover_shares WHERE id = ?')
      .bind(id)
      .first<ShareRow>();
    return row === null
      ? null
      : {
          ...content(row),
          id: row.id,
          projectId: row.project_id,
          number: row.number,
          sharedAt: row.shared_at,
          withdrawnAt: row.withdrawn_at,
          lineCount: row.line_count,
        };
  }

  async add(
    share: HandoverContent & { readonly id: string; readonly projectId: string },
    actorId: string,
    at: string,
  ): Promise<'added' | 'refused'> {
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO handover_shares (id, project_id, number, sections, lines, line_count,
               shared_by, shared_at)
             SELECT ?1, p.id, 1 + COALESCE(
                 (SELECT MAX(s.number) FROM handover_shares s WHERE s.project_id = p.id), 0),
               ?3, ?4, ?5, ?6, ?7
             FROM projects p WHERE p.id = ?2 AND p.state = 'active'`,
          )
          .bind(
            share.id,
            share.projectId,
            JSON.stringify(share.sections),
            JSON.stringify(share.lines),
            share.lines.length,
            actorId,
            at,
          ),
        this.audit('shared', share.id, null, actorId, at),
      ]);
      return (result?.meta.changes ?? 0) >= 1 ? 'added' : 'refused';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'refused';
      throw error;
    }
  }

  async withdraw(id: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE handover_shares SET withdrawn_at = ?, lines = '[]'
           WHERE id = ? AND withdrawn_at IS NULL`,
        )
        .bind(at, id),
      this.audit('withdrawn', id, null, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async latest(projectId: string): Promise<SharedHandover[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM handover_shares WHERE project_id = ? AND withdrawn_at IS NULL
         ORDER BY number DESC LIMIT 2`,
      )
      .bind(projectId)
      .all<ShareRow>();
    return rows.results.map((row) => ({
      id: row.id,
      number: row.number,
      sharedAt: row.shared_at,
      ...content(row),
    }));
  }

  async receivedAt(shareId: string, customerId: string): Promise<string | null> {
    const row = await this.db
      .prepare('SELECT received_at FROM handover_receipts WHERE share_id = ? AND customer_id = ?')
      .bind(shareId, customerId)
      .first<{ received_at: string }>();
    return row?.received_at ?? null;
  }

  async receive(shareId: string, customerId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO handover_receipts (share_id, customer_id, received_at) VALUES (?, ?, ?)
           ON CONFLICT DO NOTHING`,
        )
        .bind(shareId, customerId, at),
      this.audit('received', shareId, customerId, null, at),
    ]);
  }
}
