import type {
  AccessFact,
  Customer,
  CustomerInvitation,
  CustomerInvitationState,
  CustomerProjectAccess,
  CustomerState,
} from '../../domain/customers';
import type { LocalDate } from '../../domain/dates';
import type {
  CustomerAccessView,
  CustomerActor,
  CustomerPatch,
  CustomerProject,
  CustomerStore,
  CustomerView,
} from '../../application/customer-ports';

interface CustomerRow {
  id: string;
  display_name: string;
  email: string;
  state: CustomerState;
  oidc_issuer: string | null;
  erased_at: string | null;
  version: number;
}

interface InvitationRow {
  id: string;
  customer_id: string;
  state: CustomerInvitationState;
  expires_at: string;
  created_at: string;
}

interface AccessRow {
  id: string;
  customer_id: string;
  project_id: string;
  project_label: string;
  starts_on: string;
  ends_on: string | null;
  version: number;
}

const CUSTOMER_COLUMNS = 'id, display_name, email, state, oidc_issuer, erased_at, version';
const INVITATION_COLUMNS = 'id, customer_id, state, expires_at, created_at';
const ACCESS_SELECT = `SELECT a.id, a.customer_id, a.project_id, p.label AS project_label,
  a.starts_on, a.ends_on, a.version
  FROM customer_project_access a JOIN projects p ON p.id = a.project_id`;
const MAX_LIST = 500;

function toCustomer(row: CustomerRow): Customer {
  return {
    id: row.id,
    displayName: row.display_name,
    // An erased customer's column holds a marker, never an address.
    email: row.erased_at === null ? row.email : '',
    state: row.state,
    signedIn: row.oidc_issuer !== null,
    erased: row.erased_at !== null,
    version: row.version,
  };
}

function toInvitation(row: InvitationRow): CustomerInvitation {
  return {
    id: row.id,
    customerId: row.customer_id,
    state: row.state,
    expiresAt: row.expires_at,
    createdAt: row.created_at,
  };
}

function toAccess(row: AccessRow): CustomerAccessView {
  return {
    id: row.id,
    customerId: row.customer_id,
    projectId: row.project_id,
    projectLabel: row.project_label,
    startsOn: row.starts_on,
    endsOn: row.ends_on,
    version: row.version,
  };
}

const changes = (result: D1Result | undefined): number => result?.meta.changes ?? 0;

/** An access row that lets the customer see an active project on ?2 or later. */
const ACCESS_LEFT = `EXISTS (SELECT 1 FROM customer_project_access a JOIN projects p ON p.id = a.project_id
  WHERE a.customer_id = c.id AND p.state = 'active' AND (a.ends_on IS NULL OR a.ends_on >= ?2))`;

function isUniqueViolation(error: unknown): boolean {
  return error instanceof Error && /UNIQUE constraint failed/i.test(error.message);
}

/**
 * D1 implementation of the customer store (BC18). Access-changing writes carry their audit
 * entry in the same batch; audit entries name the acting administrator, or no member at all
 * when the customer acted (accepting an invitation, signing in).
 */
export class D1CustomerStore implements CustomerStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  /** An audit entry written only when the statement just before it changed a row. */
  private auditAfterChange(
    actorId: string | null,
    action: string,
    resourceType: string,
    resourceId: string,
    now: string,
    metadata: Readonly<Record<string, string | null>> = {},
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, resourceType, resourceId, now, JSON.stringify(metadata));
  }

  async findCustomerActor(sessionHash: string, now: string): Promise<CustomerActor | null> {
    const row = await this.db
      .prepare(
        `SELECT c.id, c.display_name FROM customer_sessions s JOIN customers c ON c.id = s.customer_id
         WHERE s.id_hash = ? AND s.revoked_at IS NULL AND s.expires_at > ? AND c.state = 'active'`,
      )
      .bind(sessionHash, now)
      .first<{ id: string; display_name: string }>();
    return row === null ? null : { customerId: row.id, displayName: row.display_name, sessionHash };
  }

  async createCustomerSession(
    sessionHash: string,
    customerId: string,
    now: string,
    expiresAt: string,
  ): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          'INSERT INTO customer_sessions (id_hash, customer_id, created_at, expires_at) VALUES (?, ?, ?, ?)',
        )
        .bind(sessionHash, customerId, now, expiresAt),
      this.auditAfterChange(null, 'customer.session-created', 'customer', customerId, now),
    ]);
  }

  async revokeCustomerSession(sessionHash: string, now: string): Promise<void> {
    await this.db
      .prepare(
        'UPDATE customer_sessions SET revoked_at = ? WHERE id_hash = ? AND revoked_at IS NULL',
      )
      .bind(now, sessionHash)
      .run();
  }

  async getCustomer(id: string): Promise<Customer | null> {
    const row = await this.db
      .prepare(`SELECT ${CUSTOMER_COLUMNS} FROM customers WHERE id = ?`)
      .bind(id)
      .first<CustomerRow>();
    return row === null ? null : toCustomer(row);
  }

  async findCustomerByIdentity(issuer: string, subject: string): Promise<Customer | null> {
    const row = await this.db
      .prepare(
        `SELECT ${CUSTOMER_COLUMNS} FROM customers WHERE oidc_issuer = ? AND oidc_subject = ?`,
      )
      .bind(issuer, subject)
      .first<CustomerRow>();
    return row === null ? null : toCustomer(row);
  }

  private async views(rows: readonly CustomerRow[], now: string): Promise<CustomerView[]> {
    if (rows.length === 0) return [];
    const ids = JSON.stringify(rows.map((row) => row.id));
    const [invitations, access] = await this.db.batch([
      this.db
        .prepare(
          `SELECT ${INVITATION_COLUMNS} FROM customer_invitations
           WHERE customer_id IN (SELECT value FROM json_each(?)) AND state = 'pending' AND expires_at > ?
           ORDER BY created_at DESC`,
        )
        .bind(ids, now),
      this.db
        .prepare(
          `${ACCESS_SELECT} WHERE a.customer_id IN (SELECT value FROM json_each(?))
           ORDER BY a.starts_on, p.label COLLATE NOCASE, a.id`,
        )
        .bind(ids),
    ]);
    const pending = new Map<string, InvitationRow>();
    for (const row of (invitations?.results ?? []) as InvitationRow[])
      if (!pending.has(row.customer_id)) pending.set(row.customer_id, row);
    const projects = new Map<string, CustomerAccessView[]>();
    for (const row of (access?.results ?? []) as AccessRow[]) {
      const list = projects.get(row.customer_id) ?? [];
      list.push(toAccess(row));
      projects.set(row.customer_id, list);
    }
    return rows.map((row) => {
      const invitation = pending.get(row.id);
      return {
        ...toCustomer(row),
        pendingInvitation:
          invitation === undefined ? null : { id: invitation.id, expiresAt: invitation.expires_at },
        projects: projects.get(row.id) ?? [],
      };
    });
  }

  async getCustomerView(id: string, now: string): Promise<CustomerView | null> {
    const row = await this.db
      .prepare(`SELECT ${CUSTOMER_COLUMNS} FROM customers WHERE id = ?`)
      .bind(id)
      .first<CustomerRow>();
    if (row === null) return null;
    return (await this.views([row], now))[0] ?? null;
  }

  async listCustomers(now: string): Promise<CustomerView[]> {
    const rows = await this.db
      .prepare(
        `SELECT ${CUSTOMER_COLUMNS} FROM customers ORDER BY state, display_name COLLATE NOCASE, id LIMIT ?`,
      )
      .bind(MAX_LIST)
      .all<CustomerRow>();
    return this.views(rows.results, now);
  }

  async createCustomer(
    actorId: string,
    customer: Customer,
    now: string,
  ): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO customers (id, display_name, email, state, version, created_by, created_at, updated_at)
             VALUES (?, ?, ?, 'active', 1, ?, ?, ?)`,
          )
          .bind(customer.id, customer.displayName, customer.email, actorId, now, now),
        this.auditAfterChange(actorId, 'customer.created', 'customer', customer.id, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async updateCustomer(
    actorId: string,
    id: string,
    patch: CustomerPatch,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [update] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE customers SET display_name = COALESCE(?, display_name), email = COALESCE(?, email),
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ? AND state = 'active'`,
        )
        .bind(patch.displayName ?? null, patch.email ?? null, now, id, expectedVersion),
      this.auditAfterChange(actorId, 'customer.updated', 'customer', id, now, {
        fields: Object.keys(patch).join(','),
      }),
    ]);
    return (update?.meta.changes ?? 0) === 1;
  }

  async deactivateCustomer(
    actorId: string,
    id: string,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [update] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE customers SET state = 'deactivated', deactivated_at = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ? AND state = 'active'`,
        )
        .bind(now, now, id, expectedVersion),
      this.auditAfterChange(actorId, 'customer.deactivated', 'customer', id, now),
      // Every session and pending invitation ends with the account, in the same batch.
      this.db
        .prepare(
          `UPDATE customer_sessions SET revoked_at = ?
           WHERE customer_id = ? AND revoked_at IS NULL
             AND EXISTS (SELECT 1 FROM customers WHERE id = ? AND state = 'deactivated')`,
        )
        .bind(now, id, id),
      this.db
        .prepare(
          `UPDATE customer_invitations SET state = 'revoked', updated_at = ?
           WHERE customer_id = ? AND state = 'pending'
             AND EXISTS (SELECT 1 FROM customers WHERE id = ? AND state = 'deactivated')`,
        )
        .bind(now, id, id),
    ]);
    return (update?.meta.changes ?? 0) === 1;
  }

  async createCustomerInvitation(
    actorId: string,
    invitation: CustomerInvitation,
    tokenHash: string,
  ): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `UPDATE customer_invitations SET state = 'revoked', updated_at = ?
           WHERE customer_id = ? AND state = 'pending'`,
        )
        .bind(invitation.createdAt, invitation.customerId),
      this.db
        .prepare(
          `INSERT INTO customer_invitations (id, customer_id, token_hash, state, expires_at, invited_by, created_at, updated_at)
           SELECT ?, ?, ?, 'pending', ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM customers WHERE id = ? AND state = 'active')`,
        )
        .bind(
          invitation.id,
          invitation.customerId,
          tokenHash,
          invitation.expiresAt,
          actorId,
          invitation.createdAt,
          invitation.createdAt,
          invitation.customerId,
        ),
      this.auditAfterChange(
        actorId,
        'customer-invitation.created',
        'customer-invitation',
        invitation.id,
        invitation.createdAt,
        { customerId: invitation.customerId },
      ),
    ]);
  }

  async findCustomerInvitationByTokenHash(tokenHash: string): Promise<CustomerInvitation | null> {
    const row = await this.db
      .prepare(`SELECT ${INVITATION_COLUMNS} FROM customer_invitations WHERE token_hash = ?`)
      .bind(tokenHash)
      .first<InvitationRow>();
    return row === null ? null : toInvitation(row);
  }

  async getCustomerInvitation(id: string): Promise<CustomerInvitation | null> {
    const row = await this.db
      .prepare(`SELECT ${INVITATION_COLUMNS} FROM customer_invitations WHERE id = ?`)
      .bind(id)
      .first<InvitationRow>();
    return row === null ? null : toInvitation(row);
  }

  async revokeCustomerInvitation(actorId: string, id: string, now: string): Promise<boolean> {
    const [update] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE customer_invitations SET state = 'revoked', updated_at = ?
           WHERE id = ? AND state = 'pending' AND expires_at > ?`,
        )
        .bind(now, id, now),
      this.auditAfterChange(actorId, 'customer-invitation.revoked', 'customer-invitation', id, now),
    ]);
    return (update?.meta.changes ?? 0) === 1;
  }

  async acceptCustomerInvitation(
    invitationId: string,
    issuer: string,
    subject: string,
    now: string,
  ): Promise<Customer | null> {
    let accepted: D1Result | undefined;
    try {
      [accepted] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE customer_invitations SET state = 'accepted', updated_at = ?1
             WHERE id = ?2 AND state = 'pending' AND expires_at > ?1
               AND EXISTS (SELECT 1 FROM customers c WHERE c.id = customer_invitations.customer_id
                 AND c.state = 'active'
                 AND (c.oidc_issuer IS NULL OR (c.oidc_issuer = ?3 AND c.oidc_subject = ?4)))`,
          )
          .bind(now, invitationId, issuer, subject),
        this.db
          .prepare(
            `UPDATE customers SET oidc_issuer = ?1, oidc_subject = ?2, updated_at = ?3
             WHERE id = (SELECT customer_id FROM customer_invitations WHERE id = ?4)
               AND changes() = 1`,
          )
          .bind(issuer, subject, now, invitationId),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, NULL, 'customer-invitation.accepted', 'customer-invitation', ?, ?,
               json_object('customerId', customer_id)
             FROM customer_invitations WHERE id = ? AND changes() = 1`,
          )
          .bind(this.newId(), invitationId, now, invitationId),
      ]);
    } catch (error: unknown) {
      // Another customer took this identity meanwhile: the unique index refuses the batch.
      if (isUniqueViolation(error)) return null;
      throw error;
    }
    if ((accepted?.meta.changes ?? 0) !== 1) return null;
    const invitation = await this.getCustomerInvitation(invitationId);
    return invitation === null ? null : this.getCustomer(invitation.customerId);
  }

  async getProjectState(id: string): Promise<'active' | 'archived' | null> {
    const row = await this.db
      .prepare('SELECT state FROM projects WHERE id = ?')
      .bind(id)
      .first<{ state: 'active' | 'archived' }>();
    return row?.state ?? null;
  }

  async getAccess(id: string): Promise<CustomerAccessView | null> {
    const row = await this.db
      .prepare(`${ACCESS_SELECT} WHERE a.id = ?`)
      .bind(id)
      .first<AccessRow>();
    return row === null ? null : toAccess(row);
  }

  async grantAccess(
    actorId: string,
    access: CustomerProjectAccess,
    now: string,
    reactivate: boolean,
  ): Promise<'created' | 'duplicate-id' | 'customer-inactive'> {
    const reactivation = reactivate
      ? [
          this.db
            .prepare(
              `UPDATE customers SET state = 'active', deactivated_at = NULL, version = version + 1, updated_at = ?
               WHERE id = ? AND state = 'deactivated' AND erased_at IS NULL`,
            )
            .bind(now, access.customerId),
          this.auditAfterChange(
            actorId,
            'customer.reactivated',
            'customer',
            access.customerId,
            now,
            {
              accessId: access.id,
            },
          ),
        ]
      : [];
    let inserted: D1Result | undefined;
    try {
      const results = await this.db.batch([
        ...reactivation,
        // Only for an active customer, so a deactivation meanwhile leaves no access behind.
        this.db
          .prepare(
            `INSERT INTO customer_project_access (id, customer_id, project_id, starts_on, ends_on, granted_by, version, created_at, updated_at)
             SELECT ?, ?, ?, ?, ?, ?, 1, ?, ?
             WHERE EXISTS (SELECT 1 FROM customers WHERE id = ? AND state = 'active')`,
          )
          .bind(
            access.id,
            access.customerId,
            access.projectId,
            access.startsOn,
            access.endsOn,
            actorId,
            now,
            now,
            access.customerId,
          ),
        this.auditAfterChange(
          actorId,
          'customer-access.granted',
          'customer-access',
          access.id,
          now,
          {
            customerId: access.customerId,
            projectId: access.projectId,
            startsOn: access.startsOn,
            endsOn: access.endsOn,
          },
        ),
      ]);
      inserted = results[reactivation.length];
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
    return changes(inserted) === 1 ? 'created' : 'customer-inactive';
  }

  async changeAccessEnd(
    actorId: string,
    id: string,
    endsOn: LocalDate | null,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [update] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE customer_project_access SET ends_on = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(endsOn, now, id, expectedVersion),
      this.auditAfterChange(actorId, 'customer-access.changed', 'customer-access', id, now, {
        endsOn,
      }),
    ]);
    return (update?.meta.changes ?? 0) === 1;
  }

  async listVisibleProjects(customerId: string, today: LocalDate): Promise<CustomerProject[]> {
    const rows = await this.db
      .prepare(
        `SELECT p.id, p.label FROM projects p
         WHERE p.state = 'active'
           AND EXISTS (SELECT 1 FROM customers c WHERE c.id = ?1 AND c.state = 'active')
           AND EXISTS (SELECT 1 FROM customer_project_access a
             WHERE a.customer_id = ?1 AND a.project_id = p.id
               AND a.starts_on <= ?2 AND (a.ends_on IS NULL OR a.ends_on >= ?2))
         ORDER BY p.label COLLATE NOCASE, p.id LIMIT ?3`,
      )
      .bind(customerId, today, MAX_LIST)
      .all<{ id: string; label: string }>();
    return rows.results.map((row) => ({ id: row.id, label: row.label }));
  }

  async customersWithoutAccess(
    today: LocalDate,
    limit: number,
  ): Promise<{ id: string; createdAt: string; access: AccessFact[] }[]> {
    const candidates = `SELECT c.id FROM customers c
      WHERE c.state = 'active' AND NOT ${ACCESS_LEFT.replaceAll('?2', '?1')}
      ORDER BY c.created_at, c.id LIMIT ?2`;
    const [customers, access] = await this.db.batch([
      this.db
        .prepare(
          `SELECT id, created_at FROM customers WHERE id IN (${candidates}) ORDER BY created_at, id`,
        )
        .bind(today, limit),
      this.db
        .prepare(
          `SELECT a.customer_id, a.starts_on, a.ends_on, p.state AS project_state
           FROM customer_project_access a JOIN projects p ON p.id = a.project_id
           WHERE a.customer_id IN (${candidates})`,
        )
        .bind(today, limit),
    ]);
    const facts = new Map<string, AccessFact[]>();
    for (const row of (access?.results ?? []) as {
      customer_id: string;
      starts_on: string;
      ends_on: string | null;
      project_state: string;
    }[]) {
      const list = facts.get(row.customer_id) ?? [];
      list.push({
        startsOn: row.starts_on,
        endsOn: row.ends_on,
        projectActive: row.project_state === 'active',
      });
      facts.set(row.customer_id, list);
    }
    return ((customers?.results ?? []) as { id: string; created_at: string }[]).map((row) => ({
      id: row.id,
      createdAt: row.created_at,
      access: facts.get(row.id) ?? [],
    }));
  }

  async deactivateWithoutAccess(id: string, today: LocalDate, now: string): Promise<boolean> {
    const [update] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE customers AS c SET state = 'deactivated', deactivated_at = ?3, version = version + 1, updated_at = ?3
           WHERE c.id = ?1 AND c.state = 'active' AND NOT ${ACCESS_LEFT}`,
        )
        .bind(id, today, now),
      // A system action: no member acted, and the reason says why.
      this.auditAfterChange(null, 'customer.deactivated', 'customer', id, now, {
        reason: 'no-access-left',
      }),
      this.db
        .prepare(
          `UPDATE customer_sessions SET revoked_at = ?
           WHERE customer_id = ? AND revoked_at IS NULL
             AND EXISTS (SELECT 1 FROM customers WHERE id = ? AND state = 'deactivated')`,
        )
        .bind(now, id, id),
      this.db
        .prepare(
          `UPDATE customer_invitations SET state = 'revoked', updated_at = ?
           WHERE customer_id = ? AND state = 'pending'
             AND EXISTS (SELECT 1 FROM customers WHERE id = ? AND state = 'deactivated')`,
        )
        .bind(now, id, id),
    ]);
    return changes(update) === 1;
  }
}
