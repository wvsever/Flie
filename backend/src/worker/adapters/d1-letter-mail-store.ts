import type {
  LetterFacts,
  LetterMail,
  LetterMailStore,
  LetterState,
  LetterSubject,
  StoredLetterMail,
} from '../../application/letter-mails';
import type { MailFailure } from '../../application/mail-ports';
import type { LocalDate } from '../../domain/dates';
import type { LetterKind } from '../../domain/letter-mails';
import { HELD_INVOICE_CENTS, OPEN_INVOICE_CENTS } from './d1-customer-payment-store';
import { UNANSWERED } from './d1-follow-up-store';

const COLUMN = {
  'street-invitation': 'worksite_id',
  'after-sales': 'file_id',
  'payment-reminder': 'invoice_id',
  'quotation-question': 'revision_id',
  'contract-renewal': 'contract_id',
  'late-claim': 'invoice_id',
  'access-notice': 'notice_id',
  'purchase-order': 'order_id',
  'snag-list': 'worksite_id',
  'company-snags': 'employer_id',
  quotation: 'revision_id',
} as const satisfies Record<LetterKind, string>;

const NO_INVOICE = '0 AS disputed, 0 AS askableCents, 0 AS entries';
/** Only the version that still waits for the customer's answer. */
const WAITING_QUOTATION = `SELECT NOT (r.state = 'in-review' AND ${UNANSWERED}) AS closed,
      ${NO_INVOICE} FROM quotation_revisions r WHERE r.id = ?`;
const FACTS: Readonly<Record<LetterKind, string>> = {
  'street-invitation': `SELECT s.state <> 'active' AS closed, ${NO_INVOICE}
    FROM worksites s WHERE s.id = ?`,
  'access-notice': `SELECT s.state <> 'active' AS closed, ${NO_INVOICE}
    FROM site_access_notices n JOIN worksites s ON s.id = n.worksite_id WHERE n.id = ?`,
  'purchase-order': `SELECT o.state <> 'ordered' AS closed, ${NO_INVOICE}
    FROM purchase_orders o WHERE o.id = ?`,
  // Only a company with snags on this site, or one that got a list before; never the own company.
  'snag-list': `SELECT s.state <> 'active' OR NOT EXISTS (SELECT 1 FROM snags n
        WHERE n.worksite_id = s.id AND n.responsible_employer_id = e.id AND n.state = 'open') AS closed,
      ${NO_INVOICE}
    FROM worksites s JOIN employers e ON e.id = ?2 AND e.own_company = 0
    WHERE s.id = ?1 AND (
      EXISTS (SELECT 1 FROM snags n WHERE n.worksite_id = s.id AND n.responsible_employer_id = e.id)
      OR EXISTS (SELECT 1 FROM letter_mails m WHERE m.employer_id = e.id AND m.worksite_id = s.id))`,
  // The same company, for its open snags on every active site.
  'company-snags': `SELECT NOT EXISTS (SELECT 1 FROM snags n
        JOIN worksites s ON s.id = n.worksite_id AND s.state = 'active'
        WHERE n.responsible_employer_id = e.id AND n.state = 'open') AS closed, ${NO_INVOICE}
    FROM employers e WHERE e.id = ?1 AND e.own_company = 0 AND (
      EXISTS (SELECT 1 FROM snags n WHERE n.responsible_employer_id = e.id)
      OR EXISTS (SELECT 1 FROM letter_mails m WHERE m.employer_id = e.id AND m.kind = 'company-snags'))`,
  'after-sales': `SELECT 0 AS closed, ${NO_INVOICE} FROM after_sales_files f WHERE f.id = ?`,
  'payment-reminder': `SELECT 0 AS closed,
      EXISTS (SELECT 1 FROM invoice_collections c
        WHERE c.invoice_id = i.id AND c.disputed_since IS NOT NULL) AS disputed,
      ${OPEN_INVOICE_CENTS} - ${HELD_INVOICE_CENTS} AS askableCents,
      (SELECT count(*) FROM invoice_payment_entries n WHERE n.invoice_id = i.id) AS entries
    FROM invoices i WHERE i.id = ? AND i.kind = 'invoice' AND i.state = 'issued'`,
  'quotation-question': WAITING_QUOTATION,
  quotation: WAITING_QUOTATION,
  // Only while it renews by itself and the customer can still object.
  'contract-renewal': `SELECT c.renewal_months IS NULL OR c.ended_on IS NOT NULL
      OR COALESCE(c.object_by, c.ends_on) < ?2 AS closed, ${NO_INVOICE}
    FROM maintenance_contracts c WHERE c.id = ?1`,
  // Not for an unknown kind of customer. A private person owes nothing before a first reminder and
  // its fourteen days, nor once all is paid (ADR 0177); the page works out the exact term.
  'late-claim': `SELECT CASE (SELECT c.customer_kind FROM invoice_collections c WHERE c.invoice_id = i.id)
        WHEN 'consumer' THEN ${OPEN_INVOICE_CENTS} - ${HELD_INVOICE_CENTS} <= 0
          OR NOT EXISTS (SELECT 1 FROM invoice_payment_entries n
            WHERE n.invoice_id = i.id AND n.kind = 'reminder' AND n.happened_on < date(?2, '-14 days'))
        WHEN 'business' THEN 0 WHEN 'authority' THEN 0 ELSE 1 END AS closed,
      EXISTS (SELECT 1 FROM invoice_collections c
        WHERE c.invoice_id = i.id AND c.disputed_since IS NOT NULL) AS disputed,
      0 AS askableCents, 0 AS entries
    FROM invoices i WHERE i.id = ?1 AND i.kind = 'invoice' AND i.state = 'issued'`,
};

const QUOTATION_PROJECT = `SELECT q.project_id FROM quotations q
    JOIN quotation_revisions r ON r.quotation_id = q.id WHERE r.id = ?1`;
/** The project of an invoice, a quotation version or a site's notice; only those have one customer. */
const PROJECT: Partial<Readonly<Record<LetterKind, string>>> = {
  'payment-reminder': 'SELECT project_id FROM invoices WHERE id = ?1',
  'late-claim': 'SELECT project_id FROM invoices WHERE id = ?1',
  'quotation-question': QUOTATION_PROJECT,
  quotation: QUOTATION_PROJECT,
  'access-notice': `SELECT s.project_id FROM site_access_notices n
    JOIN worksites s ON s.id = n.worksite_id WHERE n.id = ?1`,
};

interface Row {
  id: string;
  kind: LetterKind;
  worksite_id: string | null;
  file_id: string | null;
  invoice_id: string | null;
  revision_id: string | null;
  contract_id: string | null;
  notice_id: string | null;
  order_id: string | null;
  employer_id: string | null;
  recipient: string;
  copy_to: string | null;
  subject: string;
  body: string;
  written_on: string;
  provider: string;
  state: LetterState;
  failure: MailFailure | null;
  provider_message_id: string | null;
  created_at: string;
  updated_at: string;
}

const toMail = (row: Row): LetterMail => ({
  id: row.id,
  kind: row.kind,
  subjectId: row[COLUMN[row.kind]] ?? '',
  companyId: row.kind === 'snag-list' ? row.employer_id : null,
  recipient: row.recipient,
  copyTo: row.copy_to,
  subject: row.subject,
  text: row.body,
  writtenOn: row.written_on,
  provider: row.provider,
  state: row.state,
  failure: row.failure,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

/**
 * Letters e-mailed from Flie (ADR 0190). Each change is written with its audit event on the letter,
 * which holds its kind and state only: never the address or the text.
 */
export class D1LetterMailStore implements LetterMailStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async facts(about: LetterSubject, on: LocalDate): Promise<LetterFacts | null> {
    const { kind, subjectId, companyId } = about;
    const dated = kind === 'contract-renewal' || kind === 'late-claim';
    const values = dated
      ? [subjectId, on]
      : companyId === null
        ? [subjectId]
        : [subjectId, companyId];
    const row = await this.db
      .prepare(FACTS[kind])
      .bind(...values)
      .first<{
        closed: number;
        disputed: number;
        askableCents: number;
        entries: number;
      }>();
    return row === null ? null : { ...row, closed: row.closed === 1, disputed: row.disputed === 1 };
  }

  async suggested(about: LetterSubject, on: LocalDate): Promise<string | null> {
    const { kind, subjectId, companyId } = about;
    // The last address a list for the same company went to, whatever the site.
    if (kind === 'snag-list' || kind === 'company-snags') {
      const last = await this.db
        .prepare(
          `SELECT recipient FROM letter_mails WHERE employer_id = ? AND state = 'sent'
           ORDER BY created_at DESC LIMIT 1`,
        )
        .bind(companyId ?? subjectId)
        .first<{ recipient: string }>();
      return last?.recipient ?? null;
    }
    // A contract's customer is typed text, so only an earlier letter about it says the address.
    if (kind === 'contract-renewal') {
      const last = await this.db
        .prepare(
          `SELECT recipient FROM letter_mails WHERE contract_id = ? AND state = 'sent'
           ORDER BY created_at DESC LIMIT 1`,
        )
        .bind(subjectId)
        .first<{ recipient: string }>();
      return last?.recipient ?? null;
    }
    // The last address an order to the same supplier went to: by company number, or else by name.
    if (kind === 'purchase-order') {
      const last = await this.db
        .prepare(
          `SELECT m.recipient FROM purchase_orders o
             JOIN purchase_orders p ON CASE WHEN o.supplier_number IS NULL
               THEN p.supplier_number IS NULL AND lower(trim(p.supplier_name)) = lower(trim(o.supplier_name))
               ELSE p.supplier_number = o.supplier_number END
             JOIN letter_mails m ON m.order_id = p.id AND m.state = 'sent'
           WHERE o.id = ? ORDER BY m.created_at DESC LIMIT 1`,
        )
        .bind(subjectId)
        .first<{ recipient: string }>();
      return last?.recipient ?? null;
    }
    const project = PROJECT[kind];
    if (project === undefined) return null;
    // The last letter about the same project, or else its only customer with access today.
    const row = await this.db
      .prepare(
        `WITH project AS (${project})
         SELECT COALESCE(
           (SELECT m.recipient FROM letter_mails m
              LEFT JOIN invoices i ON i.id = m.invoice_id
              LEFT JOIN quotation_revisions v ON v.id = m.revision_id
              LEFT JOIN quotations q ON q.id = v.quotation_id
              LEFT JOIN site_access_notices n ON n.id = m.notice_id
              LEFT JOIN worksites s ON s.id = n.worksite_id
            WHERE m.state = 'sent'
              AND COALESCE(i.project_id, q.project_id, s.project_id) = (SELECT project_id FROM project)
            ORDER BY m.created_at DESC LIMIT 1),
           (SELECT CASE WHEN count(DISTINCT c.id) = 1 THEN min(c.email) END
            FROM customer_project_access a JOIN customers c ON c.id = a.customer_id
            WHERE a.project_id = (SELECT project_id FROM project) AND c.state = 'active'
              AND a.starts_on <= ?2 AND (a.ends_on IS NULL OR a.ends_on >= ?2))) AS address`,
      )
      .bind(subjectId, on)
      .first<{ address: string | null }>();
    return row?.address ?? null;
  }

  async list({ kind, subjectId, companyId }: LetterSubject): Promise<LetterMail[]> {
    const { results } = await this.db
      .prepare(
        `SELECT * FROM letter_mails WHERE ${COLUMN[kind]} = ?1 AND kind = ?2 AND (?3 IS NULL OR employer_id = ?3)
         ORDER BY created_at DESC, id LIMIT 100`,
      )
      .bind(subjectId, kind, companyId)
      .all<Row>();
    return results.map(toMail);
  }

  async get(id: string): Promise<StoredLetterMail | null> {
    const row = await this.db
      .prepare('SELECT * FROM letter_mails WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : { ...toMail(row), providerMessageId: row.provider_message_id };
  }

  async countSince(at: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM letter_mails WHERE created_at > ?')
      .bind(at)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  /** Written only when the statement before it changed a row, so a lost race leaves no event. */
  private audit(value: LetterMail, actorId: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, 'letter-mail.' || ?5, 'letter-mail', ?3, ?4, json_object('kind', ?6)
         WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, value.id, value.updatedAt, value.state, value.kind);
  }

  async add(value: StoredLetterMail, actorId: string): Promise<boolean> {
    // Only the snag list of a site is about two records.
    const about = [COLUMN[value.kind], ...(value.companyId === null ? [] : ['employer_id'])];
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO letter_mails (id, kind, ${about.join(', ')}, recipient, copy_to, subject, body,
               written_on, provider, state, created_at, updated_at)
             VALUES (?, ?, ${about.map(() => '?').join(', ')}, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.kind,
            value.subjectId,
            ...(value.companyId === null ? [] : [value.companyId]),
            value.recipient,
            value.copyTo,
            value.subject,
            value.text,
            value.writtenOn,
            value.provider,
            value.state,
            value.createdAt,
            value.updatedAt,
          ),
        this.audit(value, actorId),
      ]);
      return true;
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return false;
      throw error;
    }
  }

  async answer(value: StoredLetterMail, actorId: string): Promise<boolean> {
    const statements = [
      this.db
        .prepare(
          `UPDATE letter_mails SET state = ?, failure = ?, provider_message_id = ?, updated_at = ?
           WHERE id = ? AND state = 'unconfirmed'`,
        )
        .bind(value.state, value.failure, value.providerMessageId, value.updatedAt, value.id),
      this.audit(value, actorId),
    ];
    if (value.kind === 'payment-reminder' && value.state === 'sent')
      // Each acts only when the one before it did: the reminder is recorded once (BC66, ADR 0133).
      statements.push(
        this.db
          .prepare(
            `INSERT INTO invoice_payment_entries
               (id, invoice_id, kind, happened_on, amount_cents, channel, recorded_at)
             SELECT ?1, ?2, 'reminder', ?3, NULL, 'electronic', ?4
             WHERE changes() = 1 AND NOT EXISTS (SELECT 1 FROM invoice_payment_entries WHERE id = ?1)`,
          )
          .bind(value.id, value.subjectId, value.writtenOn, value.updatedAt),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?1, ?2, 'invoice.payment-entry-added', 'invoice', ?3, ?4,
               json_object('kind', 'reminder') WHERE changes() = 1`,
          )
          .bind(this.newId(), actorId, value.subjectId, value.updatedAt),
      );
    if (value.kind === 'contract-renewal' && value.state === 'sent')
      // The day the customer was reminded (BC76, ADR 0132); an earlier day stays, it counts first.
      statements.push(
        this.db
          .prepare(
            `UPDATE maintenance_contracts SET reminded_on = ?2, version = version + 1, updated_at = ?3
             WHERE changes() = 1 AND id = ?1 AND reminded_on IS NULL AND renewal_months IS NOT NULL`,
          )
          .bind(value.subjectId, value.writtenOn, value.updatedAt),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?1, ?2, 'maintenance-contract.updated', 'maintenance-contract', ?3, ?4, '{}'
             WHERE changes() = 1`,
          )
          .bind(this.newId(), actorId, value.subjectId, value.updatedAt),
      );
    const [result] = await this.db.batch(statements);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    const [, result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?1, ?2, 'letter-mail.removed', 'letter-mail', id, ?4, json_object('kind', kind)
           FROM letter_mails WHERE id = ?3`,
        )
        .bind(this.newId(), actorId, id, at),
      this.db.prepare('DELETE FROM letter_mails WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
