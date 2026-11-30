import type { Role } from '../../domain/roles';
import type { ReviewerSession, ReviewerStore } from '../../application/identity-ports';

interface SessionRow {
  reviewer_id: string;
  persona_version: number;
  user_id: string | null;
  display_name: string | null;
  role: Role | null;
}

/**
 * D1 store for demo reviewers (ADR 0016 amendment). Nothing here is written to the company's
 * audit log, which business users can read: reviewer activity goes to the operator's log only.
 */
export class D1ReviewerStore implements ReviewerStore {
  constructor(private readonly db: D1Database) {}

  async findReviewerSession(sessionHash: string, now: string): Promise<ReviewerSession | null> {
    // The persona counts only while it is still an active, unerased member.
    const row = await this.db
      .prepare(
        `SELECT s.reviewer_id, s.persona_version, u.id AS user_id, u.display_name, u.role
           FROM demo_sessions s
           LEFT JOIN users u
             ON u.id = s.persona_user_id AND u.status = 'active' AND u.erased_at IS NULL
          WHERE s.id_hash = ? AND s.revoked_at IS NULL AND s.expires_at > ?`,
      )
      .bind(sessionHash, now)
      .first<SessionRow>();
    if (row === null) return null;
    return {
      reviewerId: row.reviewer_id,
      sessionHash,
      personaVersion: row.persona_version,
      persona:
        row.user_id === null || row.display_name === null || row.role === null
          ? null
          : {
              userId: row.user_id,
              displayName: row.display_name,
              role: row.role,
              sessionHash,
            },
    };
  }

  async reviewerFor(identityHash: string, newId: string, now: string): Promise<string> {
    const row = await this.db
      .prepare(
        `INSERT INTO demo_reviewers (id, identity_hash, created_at) VALUES (?, ?, ?)
         ON CONFLICT (identity_hash) DO UPDATE SET identity_hash = excluded.identity_hash
         RETURNING id`,
      )
      .bind(newId, identityHash, now)
      .first<{ id: string }>();
    if (row === null) throw new Error('Reviewer was not stored');
    return row.id;
  }

  async createReviewerSession(
    sessionHash: string,
    reviewerId: string,
    now: string,
    expiresAt: string,
  ): Promise<void> {
    await this.db
      .prepare(
        'INSERT INTO demo_sessions (id_hash, reviewer_id, created_at, expires_at) VALUES (?, ?, ?, ?)',
      )
      .bind(sessionHash, reviewerId, now, expiresAt)
      .run();
  }

  async selectPersona(
    sessionHash: string,
    userId: string,
    expectedVersion: number,
    now: string,
  ): Promise<number | null> {
    const row = await this.db
      .prepare(
        `UPDATE demo_sessions SET persona_user_id = ?1, persona_version = persona_version + 1
          WHERE id_hash = ?2 AND persona_version = ?3 AND revoked_at IS NULL AND expires_at > ?4
          RETURNING persona_version`,
      )
      .bind(userId, sessionHash, expectedVersion, now)
      .first<{ persona_version: number }>();
    return row?.persona_version ?? null;
  }

  async revokeReviewerSession(sessionHash: string, now: string): Promise<void> {
    await this.db
      .prepare('UPDATE demo_sessions SET revoked_at = ? WHERE id_hash = ? AND revoked_at IS NULL')
      .bind(now, sessionHash)
      .run();
  }
}
