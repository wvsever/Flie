import type { CompanySettings, Locale } from '../../domain/company';
import type { Invitation, InvitationState } from '../../domain/invitations';
import type { Member, MemberStatus } from '../../domain/members';
import type { Role } from '../../domain/roles';
import type {
  Actor,
  AuditEntry,
  AuthFlow,
  CompanyPatch,
  IdentityStore,
} from '../../application/identity-ports';

interface UserRow {
  id: string;
  display_name: string;
  role: Role;
  status: MemberStatus;
  version: number;
  erased_at: string | null;
}

interface InvitationRow {
  id: string;
  display_name: string;
  role: Role;
  state: InvitationState;
  expires_at: string;
  created_at: string;
}

const USER_COLUMNS = 'id, display_name, role, status, version, erased_at';
const INVITATION_COLUMNS = 'id, display_name, role, state, expires_at, created_at';
const MAX_LIST = 500;

function toMember(row: UserRow): Member {
  return {
    id: row.id,
    displayName: row.display_name,
    role: row.role,
    status: row.status,
    version: row.version,
    ...(row.erased_at === null ? {} : { erased: true }),
  };
}

function toInvitation(row: InvitationRow): Invitation {
  return {
    id: row.id,
    displayName: row.display_name,
    role: row.role,
    state: row.state,
    expiresAt: row.expires_at,
    createdAt: row.created_at,
  };
}

/** D1 implementation of the identity store. SQL stays snake_case; mapping is explicit. */
export class D1IdentityStore implements IdentityStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(actorId: string | null, entry: AuditEntry, now: string): D1PreparedStatement {
    return this.db
      .prepare(
        'INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, ?, ?, ?, ?, ?)',
      )
      .bind(
        this.newId(),
        actorId,
        entry.action,
        entry.resourceType,
        entry.resourceId,
        now,
        JSON.stringify(entry.metadata ?? {}),
      );
  }

  async findActor(sessionHash: string, now: string): Promise<Actor | null> {
    const row = await this.db
      .prepare(
        `SELECT u.id, u.display_name, u.role FROM sessions s JOIN users u ON u.id = s.user_id
         WHERE s.id_hash = ? AND s.revoked_at IS NULL AND s.expires_at > ? AND u.status = 'active'`,
      )
      .bind(sessionHash, now)
      .first<{ id: string; display_name: string; role: Role }>();
    return row === null
      ? null
      : { userId: row.id, displayName: row.display_name, role: row.role, sessionHash };
  }

  async createSession(
    sessionHash: string,
    userId: string,
    now: string,
    expiresAt: string,
  ): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          'INSERT INTO sessions (id_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)',
        )
        .bind(sessionHash, userId, now, expiresAt),
      this.audit(
        userId,
        { action: 'session.created', resourceType: 'user', resourceId: userId },
        now,
      ),
    ]);
  }

  async revokeSession(sessionHash: string, now: string): Promise<void> {
    await this.db
      .prepare('UPDATE sessions SET revoked_at = ? WHERE id_hash = ? AND revoked_at IS NULL')
      .bind(now, sessionHash)
      .run();
  }

  async getMember(id: string): Promise<Member | null> {
    const row = await this.db
      .prepare(`SELECT ${USER_COLUMNS} FROM users WHERE id = ?`)
      .bind(id)
      .first<UserRow>();
    return row === null ? null : toMember(row);
  }

  async findMemberByIdentity(issuer: string, subject: string): Promise<Member | null> {
    const row = await this.db
      .prepare(`SELECT ${USER_COLUMNS} FROM users WHERE oidc_issuer = ? AND oidc_subject = ?`)
      .bind(issuer, subject)
      .first<UserRow>();
    return row === null ? null : toMember(row);
  }

  async listMembers(order: 'name' | 'joined' = 'name'): Promise<Member[]> {
    const sort = order === 'name' ? 'display_name COLLATE NOCASE' : 'created_at, rowid';
    const rows = await this.db
      .prepare(`SELECT ${USER_COLUMNS} FROM users ORDER BY status, ${sort} LIMIT ?`)
      .bind(MAX_LIST)
      .all<UserRow>();
    return rows.results.map(toMember);
  }

  async countActiveAdmins(): Promise<number> {
    const row = await this.db
      .prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin' AND status = 'active'")
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async changeRole(
    actorId: string,
    id: string,
    role: Role,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [update] = await this.db.batch([
      this.db
        .prepare(
          'UPDATE users SET role = ?, version = version + 1, updated_at = ? WHERE id = ? AND version = ?',
        )
        .bind(role, now, id, expectedVersion),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'member.role-changed', 'user', ?, ?, json_object('role', ?) WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, id, now, role),
    ]);
    return (update?.meta.changes ?? 0) === 1;
  }

  async setStatus(
    actorId: string,
    id: string,
    status: MemberStatus,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const deactivatedAt = status === 'deactivated' ? now : null;
    const [update] = await this.db.batch([
      this.db
        .prepare(
          'UPDATE users SET status = ?, deactivated_at = ?, version = version + 1, updated_at = ? WHERE id = ? AND version = ?',
        )
        .bind(status, deactivatedAt, now, id, expectedVersion),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'user', ?, ?, '{}' WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          actorId,
          status === 'active' ? 'member.reactivated' : 'member.deactivated',
          id,
          now,
        ),
      // Deactivation ends every session immediately.
      this.db
        .prepare(
          "UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL AND ? = 'deactivated'",
        )
        .bind(now, id, status),
    ]);
    return (update?.meta.changes ?? 0) === 1;
  }

  async acceptInvitation(
    invitationId: string,
    issuer: string,
    subject: string,
    userId: string,
    now: string,
  ): Promise<Member | null> {
    const [insert] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO users (id, display_name, role, status, oidc_issuer, oidc_subject, created_at, updated_at)
           SELECT ?, display_name, role, 'active', ?, ?, ?, ? FROM invitations
           WHERE id = ? AND state = 'pending' AND expires_at > ?`,
        )
        .bind(userId, issuer, subject, now, now, invitationId, now),
      this.db
        .prepare(
          "UPDATE invitations SET state = 'accepted', accepted_user_id = ?, updated_at = ? WHERE id = ? AND state = 'pending' AND expires_at > ?",
        )
        .bind(userId, now, invitationId, now),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'invitation.accepted', 'invitation', ?, ?, '{}' WHERE changes() = 1`,
        )
        .bind(this.newId(), userId, invitationId, now),
    ]);
    if ((insert?.meta.changes ?? 0) !== 1) return null;
    return this.getMember(userId);
  }

  async createInvitation(
    actorId: string,
    invitation: Invitation,
    tokenHash: string,
  ): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO invitations (id, token_hash, display_name, role, state, expires_at, invited_by, created_at, updated_at)
           VALUES (?, ?, ?, ?, 'pending', ?, ?, ?, ?)`,
        )
        .bind(
          invitation.id,
          tokenHash,
          invitation.displayName,
          invitation.role,
          invitation.expiresAt,
          actorId,
          invitation.createdAt,
          invitation.createdAt,
        ),
      this.audit(
        actorId,
        {
          action: 'invitation.created',
          resourceType: 'invitation',
          resourceId: invitation.id,
          metadata: { role: invitation.role },
        },
        invitation.createdAt,
      ),
    ]);
  }

  async listInvitations(): Promise<Invitation[]> {
    const rows = await this.db
      .prepare(`SELECT ${INVITATION_COLUMNS} FROM invitations ORDER BY created_at DESC LIMIT ?`)
      .bind(MAX_LIST)
      .all<InvitationRow>();
    return rows.results.map(toInvitation);
  }

  async findInvitationByTokenHash(tokenHash: string): Promise<Invitation | null> {
    const row = await this.db
      .prepare(`SELECT ${INVITATION_COLUMNS} FROM invitations WHERE token_hash = ?`)
      .bind(tokenHash)
      .first<InvitationRow>();
    return row === null ? null : toInvitation(row);
  }

  async getInvitation(id: string): Promise<Invitation | null> {
    const row = await this.db
      .prepare(`SELECT ${INVITATION_COLUMNS} FROM invitations WHERE id = ?`)
      .bind(id)
      .first<InvitationRow>();
    return row === null ? null : toInvitation(row);
  }

  async revokeInvitation(actorId: string, id: string, now: string): Promise<boolean> {
    const [update] = await this.db.batch([
      this.db
        .prepare(
          "UPDATE invitations SET state = 'revoked', updated_at = ? WHERE id = ? AND state = 'pending'",
        )
        .bind(now, id),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'invitation.revoked', 'invitation', ?, ?, '{}' WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, id, now),
    ]);
    return (update?.meta.changes ?? 0) === 1;
  }

  async saveAuthFlow(flow: AuthFlow): Promise<void> {
    await this.db.batch([
      // Housekeeping: drop expired flows so the table stays small.
      this.db
        .prepare('DELETE FROM auth_flows WHERE expires_at <= ?')
        .bind(new Date().toISOString()),
      this.db
        .prepare(
          'INSERT INTO auth_flows (state_hash, provider_id, code_verifier, nonce, invitation_id, customer_invitation_id, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        )
        .bind(
          flow.stateHash,
          flow.providerId,
          flow.codeVerifier,
          flow.nonce,
          flow.invitationId,
          flow.customerInvitationId,
          flow.expiresAt,
        ),
    ]);
  }

  async takeAuthFlow(stateHash: string): Promise<AuthFlow | null> {
    const row = await this.db
      .prepare(
        'DELETE FROM auth_flows WHERE state_hash = ? RETURNING provider_id, code_verifier, nonce, invitation_id, customer_invitation_id, expires_at',
      )
      .bind(stateHash)
      .first<{
        provider_id: string;
        code_verifier: string;
        nonce: string;
        invitation_id: string | null;
        customer_invitation_id: string | null;
        expires_at: string;
      }>();
    return row === null
      ? null
      : {
          stateHash,
          providerId: row.provider_id,
          codeVerifier: row.code_verifier,
          nonce: row.nonce,
          invitationId: row.invitation_id,
          customerInvitationId: row.customer_invitation_id,
          expiresAt: row.expires_at,
        };
  }

  async getCompany(): Promise<CompanySettings | null> {
    const row = await this.db
      .prepare('SELECT display_name, locale, timezone, version FROM company_settings WHERE id = 1')
      .first<{ display_name: string; locale: Locale; timezone: string; version: number }>();
    return row === null
      ? null
      : {
          displayName: row.display_name,
          locale: row.locale,
          timezone: row.timezone,
          version: row.version,
        };
  }

  async updateCompany(
    actorId: string,
    patch: CompanyPatch,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [update] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE company_settings SET
             display_name = COALESCE(?, display_name),
             locale = COALESCE(?, locale),
             timezone = COALESCE(?, timezone),
             version = version + 1,
             updated_at = ?
           WHERE id = 1 AND version = ?`,
        )
        .bind(
          patch.displayName ?? null,
          patch.locale ?? null,
          patch.timezone ?? null,
          now,
          expectedVersion,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'company.updated', 'company', '1', ?, ? WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, now, JSON.stringify({ fields: Object.keys(patch).join(',') })),
    ]);
    return (update?.meta.changes ?? 0) === 1;
  }
}
