import type {
  CustomerDataExport,
  CustomerErasureSubject,
  CustomerPrivacyStore,
} from '../../application/privacy-ports';
import { RENOVATION_LOAN_SCOPE } from '../../application/renovation-loans';
import { SUPPLIED_PRODUCT_SCOPE } from '../../application/supplied-products';
import type { RecordSealer } from '../../application/sealed-records';
import { RECALL_NOTICE_SCOPE } from './d1-product-recall-store';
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
    // Extra work they approved or refused (BC10, ADR 0163).
    name: 'extraAnswers',
    sql: `SELECT p.label AS project, r.title, r.number AS version, a.answer,
            a.answered_on AS answeredOn, a.shown_digest AS shownDigest
          FROM quotation_answers a JOIN quotation_revisions r ON r.id = a.revision_id
            JOIN quotations q ON q.id = r.quotation_id JOIN projects p ON p.id = q.project_id
          WHERE a.customer_id = ?1 ORDER BY a.created_at`,
  },
  {
    // Quotations whose price only they are shown.
    name: 'extrasShown',
    sql: `SELECT p.label AS project, e.quotation_id AS quotationId, e.updated_at AS updatedAt
          FROM quotation_extras e JOIN quotations q ON q.id = e.quotation_id
            JOIN projects p ON p.id = q.project_id
          WHERE e.customer_id = ?1 ORDER BY e.updated_at`,
  },
  {
    // Signed copies of quotations for their projects (BC69, ADR 0067); the office gives the file.
    name: 'signedQuotations',
    sql: `SELECT p.label AS project, r.title, r.number AS version, s.size_bytes AS sizeBytes,
            s.created_at AS addedAt
          FROM quotation_signed_copies s JOIN quotation_revisions r ON r.id = s.revision_id
            JOIN quotations q ON q.id = r.quotation_id JOIN projects p ON p.id = q.project_id
          WHERE s.state = 'stored' AND p.id IN
            (SELECT a.project_id FROM customer_project_access a WHERE a.customer_id = ?1)
          ORDER BY s.created_at, s.id`,
  },
  {
    // Handover files they confirmed having received (BC40, ADR 0164).
    name: 'handoverReceipts',
    sql: `SELECT p.label AS project, s.number AS version, r.received_at AS receivedAt
          FROM handover_receipts r JOIN handover_shares s ON s.id = r.share_id
            JOIN projects p ON p.id = s.project_id
          WHERE r.customer_id = ?1 ORDER BY r.received_at`,
  },
  {
    // Defects they reported from their own area (BC64, ADR 0193).
    name: 'defectReports',
    sql: `SELECT r.file_id AS id, p.label AS project, s.label AS site, r.note, r.created_at AS createdAt,
            (SELECT count(*) FROM after_sales_photos ph
             WHERE ph.file_id = f.id AND ph.by_customer = 1) AS photos
          FROM customer_defect_reports r JOIN after_sales_files f ON f.id = r.file_id
            LEFT JOIN worksites s ON s.id = f.worksite_id LEFT JOIN projects p ON p.id = s.project_id
          WHERE r.customer_id = ?1 ORDER BY r.created_at`,
  },
  {
    // Letters e-mailed to the address they have now, also as a copy (ADR 0190).
    name: 'letterMails',
    sql: `SELECT m.id, m.kind, m.recipient, m.copy_to AS copyTo, m.subject, m.body, m.state, m.created_at AS createdAt
          FROM letter_mails m JOIN customers c ON lower(c.email) IN (m.recipient, m.copy_to)
          WHERE c.id = ?1 AND c.erased_at IS NULL ORDER BY m.created_at`,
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

/** Quotations of the projects the customer has or had access to. ?1 is the customer id. */
const THEIR_QUOTATIONS = `SELECT q.id FROM quotations q WHERE q.project_id IN
  (SELECT a.project_id FROM customer_project_access a WHERE a.customer_id = ?1)`;

/**
 * Complaint files about the customer: what they reported themselves, and those at the sites of the
 * projects they have or had access to. ?1 is the customer id.
 */
const THEIR_COMPLAINTS = `SELECT f.id FROM after_sales_files f WHERE f.id IN
    (SELECT r.file_id FROM customer_defect_reports r WHERE r.customer_id = ?1)
  OR f.worksite_id IN (SELECT s.id FROM worksites s
    JOIN customer_project_access a ON a.project_id = s.project_id WHERE a.customer_id = ?1)`;

/** Sites of those projects. */
const THEIR_SITES = `SELECT s.id FROM worksites s WHERE s.project_id IN
  (SELECT a.project_id FROM customer_project_access a WHERE a.customer_id = ?1)`;

/** D1 implementation of a customer's export and erasure. */
export class D1CustomerPrivacyStore implements CustomerPrivacyStore {
  constructor(
    private readonly db: D1Database,
    /** Opens encrypted records for the export; null when the installation has no key. */
    private readonly sealer: RecordSealer | null,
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
    const results = await this.db.batch([
      ...SECTIONS.map((section) => this.db.prepare(section.sql).bind(customerId)),
      this.db
        .prepare(
          `SELECT l.quotation_id AS quotationId, l.sealed, l.created_at AS createdAt,
             l.updated_at AS updatedAt
           FROM renovation_loans l WHERE l.quotation_id IN (${THEIR_QUOTATIONS})
           ORDER BY l.created_at, l.quotation_id`,
        )
        .bind(customerId),
      this.db
        .prepare(
          `SELECT p.file_id AS fileId, p.sealed, p.created_at AS createdAt, p.updated_at AS updatedAt
           FROM supplied_products p WHERE p.file_id IN (${THEIR_COMPLAINTS})
           ORDER BY p.created_at, p.file_id`,
        )
        .bind(customerId),
      this.db
        .prepare(
          `SELECT n.id, n.sealed, n.solved_on AS solvedOn, n.created_at AS createdAt
           FROM recall_notices n WHERE n.worksite_id IN (${THEIR_SITES}) ORDER BY n.created_at, n.id`,
        )
        .bind(customerId),
    ]);
    const notices = (results.at(-1)?.results ?? []) as { id: string; sealed: string }[];
    interface Sealed {
      readonly sealed: string;
      readonly createdAt: string;
      readonly updatedAt: string;
    }
    const loans = (results.at(-3)?.results ?? []) as (Sealed & { quotationId: string })[];
    const products = (results.at(-2)?.results ?? []) as (Sealed & { fileId: string })[];
    /** A record that does not open is named, never left out. */
    const open = async (
      scope: string,
      id: string,
      { sealed, ...row }: Sealed,
    ): Promise<Record<string, unknown>> => {
      const facts = await this.sealer?.open(scope, id, sealed);
      return typeof facts === 'object' && facts !== null
        ? { ...row, ...facts }
        : { ...row, unreadable: true };
    };
    return {
      ...Object.fromEntries(
        SECTIONS.map((section, index) => [
          section.name,
          (results[index]?.results ?? []) as Record<string, unknown>[],
        ]),
      ),
      recallNotices: await Promise.all(
        notices.map(async ({ sealed, ...row }) => {
          const facts = await this.sealer?.open(RECALL_NOTICE_SCOPE, row.id, sealed);
          return typeof facts === 'object' && facts !== null
            ? { ...row, ...facts }
            : { ...row, unreadable: true };
        }),
      ),
      renovationLoans: await Promise.all(
        loans.map((loan) => open(RENOVATION_LOAN_SCOPE, loan.quotationId, loan)),
      ),
      suppliedProducts: await Promise.all(
        products.map((product) => open(SUPPLIED_PRODUCT_SCOPE, product.fileId, product)),
      ),
    };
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
      // Letters to their address first: the next statements forget which address it was.
      this.db
        .prepare(
          `DELETE FROM letter_mails WHERE recipient = (SELECT lower(email) FROM customers
             WHERE id = ?1 AND erased_at IS NULL AND state = 'deactivated')`,
        )
        .bind(customerId),
      // A letter to somebody else stays; only the address its copy went to is forgotten.
      this.db
        .prepare(
          `UPDATE letter_mails SET copy_to = NULL WHERE copy_to = (SELECT lower(email) FROM customers
             WHERE id = ?1 AND erased_at IS NULL AND state = 'deactivated')`,
        )
        .bind(customerId),
      // The label number comes from a counter that never goes back (migration 0019, 0040).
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
        // Before the access rows: they say which quotations are the customer's.
        `DELETE FROM audit_events WHERE resource_type = 'quotation'
           AND action LIKE 'quotation.renovation-loan-%'
           AND resource_id IN (${THEIR_QUOTATIONS}) AND ${erased}`,
        `DELETE FROM renovation_loans WHERE quotation_id IN (${THEIR_QUOTATIONS}) AND ${erased}`,
        // Before the reports and the access rows: they say which complaints are the customer's.
        `DELETE FROM audit_events WHERE resource_type = 'after-sales-file'
           AND action LIKE 'after-sales-file.supplied-product-%'
           AND resource_id IN (${THEIR_COMPLAINTS}) AND ${erased}`,
        `DELETE FROM supplied_products WHERE file_id IN (${THEIR_COMPLAINTS}) AND ${erased}`,
        `DELETE FROM audit_events WHERE resource_type = 'recall-notice' AND resource_id IN
           (SELECT id FROM recall_notices WHERE worksite_id IN (${THEIR_SITES})) AND ${erased}`,
        `DELETE FROM recall_notices WHERE worksite_id IN (${THEIR_SITES}) AND ${erased}`,
        // Nobody can read a signed copy from here on; the nightly run deletes it (ADR 0067).
        `UPDATE quotation_signed_copies SET revision_id = NULL WHERE revision_id IN
           (SELECT r.id FROM quotation_revisions r WHERE r.quotation_id IN (${THEIR_QUOTATIONS}))
           AND ${erased}`,
        `DELETE FROM customer_project_access WHERE customer_id = ?1 AND ${erased}`,
        // Their own words: the visit and its history stay with the office's records.
        `DELETE FROM visit_flags WHERE customer_id = ?1 AND ${erased}`,
        `DELETE FROM customer_defect_reports WHERE customer_id = ?1 AND ${erased}`,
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
