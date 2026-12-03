import type {
  CustomerDataExport,
  CustomerErasureSubject,
  CustomerPrivacyStore,
} from '../../application/privacy-ports';
import { ERASED_CUSTOMER_PREFIX, ERASED_EMAIL } from '../../domain/customers';

/**
 * What a customer's export holds (BC18, ADR 0029 amendment): explicit columns with camelCase
 * names, never a token hash, and no worker's name or time. ?1 is the customer id.
 */
const SECTIONS: readonly { readonly name: string; readonly sql: string }[] = [
  {
    name: 'customer',
    sql: `SELECT id, display_name AS displayName,
            CASE WHEN erased_at IS NULL THEN email END AS email, state,
            oidc_issuer AS signInIssuer, created_at AS createdAt, updated_at AS updatedAt,
            deactivated_at AS deactivatedAt, erased_at AS erasedAt
          FROM customers WHERE id = ?1`,
  },
  {
    name: 'projectAccess',
    sql: `SELECT a.id, a.project_id AS projectId, p.label AS project, a.starts_on AS startsOn,
            a.ends_on AS endsOn, a.created_at AS createdAt, a.updated_at AS updatedAt
          FROM customer_project_access a JOIN projects p ON p.id = a.project_id
          WHERE a.customer_id = ?1 ORDER BY a.starts_on, a.id`,
  },
  {
    name: 'invitations',
    sql: `SELECT id, state, expires_at AS expiresAt, created_at AS createdAt, updated_at AS updatedAt
          FROM customer_invitations WHERE customer_id = ?1 ORDER BY created_at`,
  },
  {
    name: 'sessions',
    sql: `SELECT created_at AS createdAt, expires_at AS expiresAt, revoked_at AS revokedAt
          FROM customer_sessions WHERE customer_id = ?1 ORDER BY created_at`,
  },
  {
    // The customer's "I can't be there" notes, with the visit they were about.
    name: 'visitFlags',
    sql: `SELECT f.id, f.visit_id AS visitId, p.label AS project, v.visit_date AS visitDate,
            v.time_window AS visitWindow, f.note, f.created_at AS createdAt, f.resolved_at AS resolvedAt
          FROM visit_flags f JOIN visits v ON v.id = f.visit_id JOIN projects p ON p.id = v.project_id
          WHERE f.customer_id = ?1 ORDER BY f.created_at`,
  },
  {
    name: 'rateLimitRefusals',
    sql: `SELECT minute FROM rate_limit_refusals
          WHERE kind = 'mutation' AND subject = 'customer:' || ?1 ORDER BY minute`,
  },
  {
    name: 'auditEvents',
    sql: `SELECT id, action, resource_type AS resourceType, resource_id AS resourceId,
            occurred_at AS occurredAt
          FROM audit_events
          WHERE (resource_type = 'customer' AND resource_id = ?1)
            OR (resource_type = 'customer-invitation'
              AND resource_id IN (SELECT id FROM customer_invitations WHERE customer_id = ?1))
            OR (resource_type = 'customer-access'
              AND resource_id IN (SELECT id FROM customer_project_access WHERE customer_id = ?1))
            OR (resource_type = 'visit-flag'
              AND resource_id IN (SELECT id FROM visit_flags WHERE customer_id = ?1))
            OR json_extract(metadata, '$.customerId') = ?1
          ORDER BY occurred_at LIMIT 10000`,
  },
];

/** D1 implementation of a customer's export and erasure. */
export class D1CustomerPrivacyStore implements CustomerPrivacyStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async customerSubject(customerId: string): Promise<CustomerErasureSubject | null> {
    const row = await this.db
      .prepare('SELECT id, display_name, state, erased_at FROM customers WHERE id = ?')
      .bind(customerId)
      .first<{
        id: string;
        display_name: string;
        state: 'active' | 'deactivated';
        erased_at: string | null;
      }>();
    return row === null
      ? null
      : {
          customerId: row.id,
          displayName: row.display_name,
          state: row.state,
          erased: row.erased_at !== null,
        };
  }

  async collectCustomer(customerId: string): Promise<CustomerDataExport['sections']> {
    const results = await this.db.batch(
      SECTIONS.map((section) => this.db.prepare(section.sql).bind(customerId)),
    );
    return Object.fromEntries(
      SECTIONS.map((section, index) => [
        section.name,
        (results[index]?.results ?? []) as Record<string, unknown>[],
      ]),
    );
  }

  async recordCustomerExport(actorId: string, customerId: string, at: string): Promise<void> {
    // A person event, kept like other exports and erasures (ADR 0012 audit amendment).
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, 'privacy.export-customer', 'person', ?, ?, json_object('customerId', ?))`,
      )
      .bind(this.newId(), actorId, customerId, at, customerId)
      .run();
  }

  async eraseCustomer(customerId: string, actorId: string, at: string): Promise<string | null> {
    // Statements after the first act only once the customer is erased, so a customer that
    // changed meanwhile keeps everything.
    const erased = 'EXISTS (SELECT 1 FROM customers WHERE id = ?1 AND erased_at IS NOT NULL)';
    const results = await this.db.batch([
      // The label number comes from a counter that never goes back (migration 0019, 0039).
      this.db
        .prepare(
          `INSERT INTO erasure_labels (kind, last_number)
           SELECT 'customer', 1 WHERE EXISTS (SELECT 1 FROM customers
             WHERE id = ?1 AND erased_at IS NULL AND state = 'deactivated')
           ON CONFLICT (kind) DO UPDATE SET last_number = last_number + 1`,
        )
        .bind(customerId),
      this.db
        .prepare(
          `UPDATE customers SET
             display_name = ?4 || (SELECT last_number FROM erasure_labels WHERE kind = 'customer'),
             email = ?3, oidc_issuer = NULL, oidc_subject = NULL, erased_at = ?2,
             version = version + 1, updated_at = ?2
           WHERE id = ?1 AND erased_at IS NULL AND state = 'deactivated'`,
        )
        .bind(customerId, at, ERASED_EMAIL, ERASED_CUSTOMER_PREFIX),
      ...[
        `DELETE FROM customer_sessions WHERE customer_id = ?1 AND ${erased}`,
        `DELETE FROM auth_flows WHERE customer_invitation_id IN
           (SELECT id FROM customer_invitations WHERE customer_id = ?1) AND ${erased}`,
        `DELETE FROM customer_invitations WHERE customer_id = ?1 AND ${erased}`,
        `DELETE FROM customer_project_access WHERE customer_id = ?1 AND ${erased}`,
        // Their own words: the visit and its history stay with the office's records.
        `DELETE FROM visit_flags WHERE customer_id = ?1 AND ${erased}`,
        `DELETE FROM rate_limit_refusals WHERE kind = 'mutation' AND subject = 'customer:' || ?1 AND ${erased}`,
      ].map((sql) => this.db.prepare(sql).bind(customerId)),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?2, ?3, 'privacy.erase-customer', 'person', ?1, ?4,
             json_object('customerId', ?1, 'customerLabel', display_name)
           FROM customers WHERE id = ?1 AND erased_at = ?4`,
        )
        .bind(customerId, this.newId(), actorId, at),
      this.db
        .prepare('SELECT display_name FROM customers WHERE id = ?1 AND erased_at = ?2')
        .bind(customerId, at),
    ]);
    const label = (results.at(-1)?.results[0] as { display_name: string } | undefined)
      ?.display_name;
    return label ?? null;
  }
}
