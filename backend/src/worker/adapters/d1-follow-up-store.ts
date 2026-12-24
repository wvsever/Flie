import type { FollowUpStore, ListedFollowUp } from '../../application/quotation-follow-ups';
import type { FollowUp, LostReason } from '../../domain/quotation-follow-ups';

/** Each quotation's newest version `r` while it waits for an answer or was refused. */
export const UNANSWERED = `r.number = (SELECT max(n.number) FROM quotation_revisions n
  WHERE n.quotation_id = r.quotation_id)`;

/**
 * Follow-up days per quotation version (BC69, ADR 0134). Each change is written with its audit event
 * on the version, which holds the follow-up's version only.
 */
export class D1FollowUpStore implements FollowUpStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<ListedFollowUp[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.id AS revisionId, r.quotation_id AS quotationId, p.label AS projectLabel,
           r.title, r.number, r.state, r.sent_at AS sentAt, r.decided_at AS decidedAt,
           r.gross_cents AS grossCents, f.valid_until AS validUntil, f.ask_again_on AS askAgainOn,
           f.lost_reason AS lostReason, COALESCE(f.version, 0) AS version
         FROM quotation_revisions r JOIN quotations q ON q.id = r.quotation_id
         JOIN projects p ON p.id = q.project_id
         LEFT JOIN quotation_follow_ups f ON f.revision_id = r.id
         WHERE r.state IN ('in-review', 'rejected') AND ${UNANSWERED}
         ORDER BY r.sent_at DESC, r.id LIMIT 1000`,
      )
      .all<ListedFollowUp>();
    return rows.results;
  }

  async get(revisionId: string): Promise<FollowUp | null> {
    const row = await this.db
      .prepare('SELECT * FROM quotation_follow_ups WHERE revision_id = ?')
      .bind(revisionId)
      .first<{
        valid_until: string | null;
        ask_again_on: string | null;
        lost_reason: LostReason | null;
        version: number;
      }>();
    return row === null
      ? null
      : {
          revisionId,
          validUntil: row.valid_until,
          askAgainOn: row.ask_again_on,
          lostReason: row.lost_reason,
          version: row.version,
        };
  }

  async save(value: FollowUp, actorId: string, at: string): Promise<boolean> {
    const fields = [value.validUntil, value.askAgainOn, value.lostReason, at, value.revisionId];
    const [result] = await this.db.batch([
      value.version === 1
        ? this.db
            .prepare(
              `INSERT INTO quotation_follow_ups
                 (valid_until, ask_again_on, lost_reason, updated_at, revision_id, version)
               VALUES (?, ?, ?, ?, ?, 1) ON CONFLICT (revision_id) DO NOTHING`,
            )
            .bind(...fields)
        : this.db
            .prepare(
              `UPDATE quotation_follow_ups SET valid_until = ?, ask_again_on = ?, lost_reason = ?,
                 updated_at = ?, version = version + 1 WHERE revision_id = ? AND version = ?`,
            )
            .bind(...fields, value.version - 1),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'quotation-revision.follow-up-saved', 'quotation-revision', ?, ?,
             json_object('version', ?) WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, value.revisionId, at, value.version),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
